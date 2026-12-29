/**
 * Browser script sandbox for the registry playground.
 *
 * Every `service-call` from the iframe is handed to the injected
 * {@link Transport}. `lib/direct-dispatch.ts` decides where it executes.
 */

import { toolError, type ToolError } from "@utdk/protocol";
import { TransportError } from "@utdk/remote";
import type {
  RuntimeDependency,
  RuntimeEventListener,
  Transport,
} from "@utdk/remote";

import { toToolError } from "@/lib/errors";

interface ServiceCallMessage {
  type: "service-call";
  id: string;
  payload: {
    namespace: string;
    procedure: string;
    args: unknown[];
    profile?: string;
    options?: Record<string, unknown>;
  };
}

interface SandboxLogMessage {
  type: "sandbox-log";
  payload: {
    level: "log" | "info" | "warn" | "error" | "debug";
    message: string;
  };
}

interface SandboxDoneMessage {
  type: "sandbox-done";
  payload: { result?: unknown };
}

interface SandboxErrorMessage {
  type: "sandbox-error";
  payload: { error: string };
}

type SandboxMessage =
  | ServiceCallMessage
  | SandboxLogMessage
  | SandboxDoneMessage
  | SandboxErrorMessage;

/** Raised when a script run fails. */
export class ScriptError extends Error {
  /** True when the host ended the run, by cancellation or the run deadline. */
  constructor(message: string, readonly stopped?: ToolError) {
    super(message);
  }
}

/** JSON that is safe to inline inside a <script> element. */
function inlineJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/**
 * Bootstrap document for a script sandbox. Depth-0 invocation configures;
 * depth ≥ 1 dispatches through the service-call protocol.
 */
function buildSandboxDocument(
  body: string,
  dependencies: RuntimeDependency[],
  inputs: Record<string, unknown>,
  paths: Array<[string, string]>,
): string {
  const bootstrap = `
(function () {
  "use strict";
  var pending = new Map();
  var callSeq = 0;

  window.addEventListener("message", function (event) {
    var message = event.data;
    if (!message || message.type !== "service-result") return;
    var entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    if (message.payload && message.payload.error) {
      var detail = message.payload.detail || {};
      var failure = new Error(message.payload.error);
      failure.name = "TransportError";
      Object.assign(failure, detail, { error: detail });
      entry.reject(failure);
    } else {
      entry.resolve(message.payload ? message.payload.result : undefined);
    }
  });

  function serviceCall(namespace, procedure, args, profile, options) {
    return new Promise(function (resolve, reject) {
      callSeq += 1;
      var id = Date.now().toString(36) + "-" + callSeq;
      pending.set(id, { resolve: resolve, reject: reject });
      parent.postMessage(
        { type: "service-call", id: id, payload: { namespace: namespace, procedure: procedure, args: args, profile: profile, options: options } },
        "*"
      );
    });
  }

  function createNamespaceNode(namespace, pathPrefix, profile) {
    function nested(path, pinned, options) {
      var configure = function (config) {
        var next = pinned;
        var nextOptions = options;
        if (config && typeof config === "object") {
          if (typeof config.name === "string" && config.name) next = config.name;
          else if (typeof config.profile === "string" && config.profile) next = config.profile;
          if (config.options && typeof config.options === "object" && !Array.isArray(config.options)) {
            nextOptions = Object.assign({}, options || {}, config.options);
          }
        } else if (typeof config === "string" && config) {
          next = config;
        }
        return nested(pathPrefix || "", next, nextOptions);
      };
      var invoke = function () {
        var args = Array.prototype.slice.call(arguments);
        if (!path) return configure(args[0]);
        return serviceCall(namespace, path, args, pinned, options);
      };
      return new Proxy(invoke, {
        get: function (_t, property) {
          if (typeof property === "symbol") return undefined;
          if (property === "then" || property === "toJSON") return undefined;
          if (path === "" && property === "client") return configure;
          return nested(path ? path + "." + property : property, pinned, options);
        },
      });
    }
    return nested(pathPrefix || "", profile);
  }

  var tools = {};
  var nodes = {};
  ${inlineJson(dependencies.map((d) => [d.identifier, d.provider]))}.forEach(function (pair) {
    tools[pair[0]] = nodes[pair[1]] = createNamespaceNode(pair[1], "");
  });
  ${inlineJson(paths)}.forEach(function (pair) {
    var parts = pair[0].split(".");
    var group = tools;
    parts.slice(0, -1).forEach(function (part) {
      if (!Object.prototype.hasOwnProperty.call(group, part)) group[part] = {};
      group = group[part];
    });
    group[parts[parts.length - 1]] = nodes[pair[1]];
  });

  var LEVELS = ["log", "info", "warn", "error", "debug"];
  LEVELS.forEach(function (level) {
    var original = console[level].bind(console);
    console[level] = function () {
      var parts = Array.prototype.slice.call(arguments).map(function (value) {
        if (typeof value === "string") return value;
        try { return JSON.stringify(value); } catch (_e) { return String(value); }
      });
      parent.postMessage({ type: "sandbox-log", payload: { level: level, message: parts.join(" ") } }, "*");
      original.apply(null, arguments);
    };
  });

  var INPUTS = ${inlineJson(inputs)};
  var CODE = ${inlineJson(
    `${body}\n;return (typeof __default__ === "function") ? await __default__(inputs) : undefined;`,
  )};

  var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  var paramNames = ["tools", "inputs", "input"];
  var paramValues = [tools, INPUTS, INPUTS];

  Promise.resolve()
    .then(function () {
      var fn = AsyncFunction.apply(null, paramNames.concat([CODE]));
      return fn.apply(null, paramValues);
    })
    .then(function (result) {
      var safe;
      try { safe = result === undefined ? undefined : JSON.parse(JSON.stringify(result)); }
      catch (_e) { safe = String(result); }
      parent.postMessage({ type: "sandbox-done", payload: { result: safe } }, "*");
    })
    .catch(function (error) {
      parent.postMessage(
        { type: "sandbox-error", payload: { error: error && error.message ? error.message : String(error) } },
        "*"
      );
    });
})();
`;

  return `<!doctype html><html><head><meta charset="utf-8"></head><body><script>${bootstrap}</script></body></html>`;
}

export interface RunScriptOptions {
  /**
   * Executable script body: imports already stripped
   * (`parseScriptDependencies`) and `export default` rewritten to
   * `__default__` (`rewriteDefaultExport`). Must be plain JS — hosts strip
   * TypeScript types before calling (the registry app uses sucrase).
   */
  body: string;
  dependencies: RuntimeDependency[];
  /** Where proxied calls go; wrap with `withPolicy`/`instrument` as needed. */
  transport: Transport;
  /** Arguments object passed to the script's default export. */
  inputs?: Record<string, unknown>;
  onEvent?: RuntimeEventListener;
  /** Wall-clock limit for the whole run (default 120_000). */
  timeoutMs?: number;
  /** Nested `tools` paths for dependencies, such as `["aws.dynamodb", "aws/dynamodb"]`. */
  paths?: Array<[string, string]>;
  /** Element to attach the (invisible) iframe to; defaults to document.body. */
  container?: HTMLElement;
}

export interface SandboxRun {
  /** Resolves with the script's return value; rejects on error/timeout. */
  result: Promise<unknown>;
  /** Tear down the iframe and listeners; rejects the run if still pending. */
  dispose: () => void;
}

/** Execute a script in a sandboxed iframe, proxying calls to the transport. */
export function runScriptInSandbox(options: RunScriptOptions): SandboxRun {
  const {
    body,
    dependencies,
    paths = [],
    transport,
    inputs = {},
    onEvent,
    timeoutMs = 120_000,
    container = document.body,
  } = options;

  const iframe = document.createElement("iframe");
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.style.display = "none";
  iframe.srcdoc = buildSandboxDocument(body, dependencies, inputs, paths);

  const startedAt = Date.now();
  const calls = new AbortController();
  let settled = false;

  let resolveRun!: (value: unknown) => void;
  let rejectRun!: (error: Error) => void;
  const result = new Promise<unknown>((resolve, reject) => {
    resolveRun = resolve;
    rejectRun = reject;
  });

  const settle = (
    outcome: { ok: true; value: unknown } | { ok: false; error: Error },
  ) => {
    if (settled) return;
    settled = true;
    onEvent?.({
      type: "script:end",
      ok: outcome.ok,
      durationMs: Date.now() - startedAt,
      ...(outcome.ok
        ? { result: outcome.value }
        : { error: outcome.error.message }),
      ts: Date.now(),
    });
    cleanup();
    if (outcome.ok) resolveRun(outcome.value);
    else rejectRun(outcome.error);
  };

  const onMessage = (event: MessageEvent) => {
    if (event.source !== iframe.contentWindow) return;
    const message = event.data as SandboxMessage;
    if (!message || typeof message !== "object") return;

    switch (message.type) {
      case "service-call": {
        const { namespace, procedure, args, profile, options: callSiteOptions } = message.payload;
        // Only namespaces the script named statically may be called.
        const allowed = dependencies.some((d) => d.provider === namespace);
        const callArgs =
          args[0] && typeof args[0] === "object" && !Array.isArray(args[0])
            ? (args[0] as Record<string, unknown>)
            : {};
        void (async () => !allowed ? Promise.reject(new TransportError(`${namespace} is not declared in this script.`, 403)) : transport
          .call(namespace, procedure, callArgs, {
            signal: calls.signal,
            ...(profile ? { profile } : {}),
            ...(callSiteOptions ? { callSiteOptions } : {}),
          }))()
          .then((value) => {
            iframe.contentWindow?.postMessage(
              {
                type: "service-result",
                id: message.id,
                payload: { result: value },
              },
              "*",
            );
          })
          .catch((error: unknown) => {
            iframe.contentWindow?.postMessage(
              {
                type: "service-result",
                id: message.id,
                payload: { error: toToolError(error).message, detail: toToolError(error) },
              },
              "*",
            );
          });
        break;
      }
      case "sandbox-log":
        onEvent?.({
          type: "log",
          level: message.payload.level,
          message: message.payload.message,
          ts: Date.now(),
        });
        break;
      case "sandbox-done":
        settle({ ok: true, value: message.payload.result });
        break;
      case "sandbox-error":
        settle({ ok: false, error: new ScriptError(message.payload.error) });
        break;
    }
  };

  const timer = setTimeout(() => {
    settle({
      ok: false,
      error: new ScriptError(`Script timed out after ${timeoutMs}ms`, toolError("timeout", `Script timed out after ${timeoutMs / 1000}s.`)),
    });
  }, timeoutMs);

  function cleanup(): void {
    calls.abort();
    clearTimeout(timer);
    window.removeEventListener("message", onMessage);
    iframe.remove();
  }

  window.addEventListener("message", onMessage);
  onEvent?.({ type: "script:start", ts: startedAt });
  container.appendChild(iframe);

  return {
    result,
    dispose: () => settle({ ok: false, error: new ScriptError("Script stopped.", toolError("cancelled", "You stopped the script.")) }),
  };
}
