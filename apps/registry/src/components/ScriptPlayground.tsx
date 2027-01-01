/**
 * ScriptPlayground — write a script against `tools.*` and run it in a
 * sandboxed iframe. Public reads run from the browser; every other call goes
 * through the `@utdk/remote` client.
 */

import { CodeEditor } from "@aprovan/editor";
import {
  INITIAL_RUN,
  reduceRunEvent,
  RunView,
  runViewFromRuntimeEvents,
  type RunState,
} from "@aprovan/registry-ui/run-view";
import { StateEffect } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { effectFromHttpMethod, toolError, type ToolEffect, type ToolError } from "@utdk/protocol";
import {
  instrument,
  TransportError,
  withPolicy,
  type RuntimeEvent,
  type Transport,
} from "@utdk/remote";
import { PlayIcon, SquareIcon } from "lucide-react";
import * as React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { ErrorPanel } from "@/components/ErrorPanel";
import { inviteNote, SignInAction } from "@/components/SignInAction";
import { Button } from "@/components/ui/button";
import { loadAllAccess, sessionConnectHref } from "@/lib/access";
import { routeKey } from "@/lib/credential-free";
import {
  createRoutingTransport,
  fetchCredentialFreeRoutes,
  type CredentialFreeRoutes,
} from "@/lib/direct-dispatch";
import { errorHeadline, toToolError } from "@/lib/errors";
import { fetchConnections, fetchToolFeed, type ConnectionIndex } from "@/lib/flows";
import { takeHandoff } from "@/lib/handoff";
import {
  aliasMap,
  credentialNeeds,
  EDITOR_GLOBALS,
  HOST_LABELS,
  compileScript,
  detectDependencies,
  EXAMPLES,
} from "@/lib/playground";
import { runScriptInSandbox, ScriptError, type SandboxRun } from "@/lib/sandbox";
import { parseArgs } from "@/lib/schema-form";
import { useCatalogSession } from "@/lib/session/use-session";
import { apiHref, withBasePath } from "@/lib/site";

const EMPTY: ConnectionIndex = { connections: [], interfaces: [] };
type Failure = { call?: string; namespace?: string; error: ToolError };

// Effects for retry decisions come from the static descriptors, the same ones try-it uses.
const effects = new Map<string, Promise<Map<string, ToolEffect>>>();
async function knownEffect(provider: string, operation: string): Promise<ToolEffect | undefined> {
  let known = effects.get(provider);
  if (!known) {
    known = fetchToolFeed(provider).then(
      (feed) => new Map(feed.tools.map((t) => [t.operation, t.effect])),
      () => new Map()
    );
    effects.set(provider, known);
  }
  return (await known).get(operation);
}

/**
 * Turn on soft wrapping in whichever CodeMirror editor mounts inside `host`.
 *
 * `TsScriptEditor` ships its extension list inside `@aprovan/registry-ui` and
 * exposes no hook for adding to it, so the extension is appended from here
 * once the view exists. Without it a long line makes `.cm-content` wider than
 * its container — at 375px the sample script measured 802px, overflowing the
 * gutter and scrolling the page sideways. Re-applies whenever the editor
 * remounts (e.g. the Suspense fallback swapping for the real editor).
 */
function useEditorLineWrapping(host: React.RefObject<HTMLElement | null>): void {
  React.useEffect(() => {
    const node = host.current;
    if (!node) return;

    const applied = new WeakSet<EditorView>();
    const apply = () => {
      for (const element of node.querySelectorAll<HTMLElement>(".cm-editor")) {
        const view = EditorView.findFromDOM(element);
        if (!view || applied.has(view)) continue;
        applied.add(view);
        view.dispatch({
          effects: StateEffect.appendConfig.of([
            EditorView.lineWrapping,
            EditorView.contentAttributes.of({ "aria-label": "Script source", tabindex: "0" }),
          ]),
        });
      }
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(node, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [host]);
}

/**
 * The TypeScript-aware editor pulls the `typescript` package into the page;
 * lazy-load it and keep the lightweight highlighted textarea as the fallback
 * so the playground is usable immediately.
 */
const TsScriptEditor = React.lazy(() =>
  import("@aprovan/registry-ui/editor").then((module) => ({
    default: module.TsScriptEditor,
  }))
);

function initialScript() {
  const handed = takeHandoff();
  return handed ? { label: "Try-it call", script: handed, inputs: "{}" } : EXAMPLES[0]!;
}

export function ScriptPlayground() {
  const session = useCatalogSession();
  const { state } = session;
  const ready = state.status === "ready" ? state : null;
  const client = ready?.client ?? null;
  const hosted = Boolean(ready?.host);
  const noServer = state.status === "unavailable";

  const [initial] = React.useState(initialScript);
  const examples = React.useMemo(
    () => (EXAMPLES.includes(initial) ? EXAMPLES : [initial, ...EXAMPLES]),
    [initial]
  );
  const [example, setExample] = React.useState(initial.label);
  const [source, setSource] = React.useState(initial.script);
  const [inputsJson, setInputsJson] = React.useState(initial.inputs);
  const [run, setRun] = React.useState<RunState>(INITIAL_RUN);
  const [blocked, setBlocked] = React.useState<{ error: ToolError; needsSession?: boolean } | null>(
    null
  );
  const [failures, setFailures] = React.useState<Failure[]>([]);
  const [index, setIndex] = React.useState<ConnectionIndex>(EMPTY);
  const [serverNamespaces, setServerNamespaces] = React.useState<string[]>([]);
  const [connected, setConnected] = React.useState<Set<string> | null>(null);
  const access = React.useMemo(() => (ready ? loadAllAccess(ready) : null), [ready]);
  const [routes, setRoutes] = React.useState<CredentialFreeRoutes>(new Map());
  const sandboxRef = React.useRef<SandboxRun | null>(null);
  const [routesPromise] = React.useState(() => fetchCredentialFreeRoutes());
  const [indexPromise] = React.useState(() => fetchConnections().catch(() => EMPTY));
  const editorHostRef = React.useRef<HTMLDivElement | null>(null);
  useEditorLineWrapping(editorHostRef);

  React.useEffect(() => {
    void routesPromise.then(setRoutes);
    void indexPromise.then(setIndex);
    return () => sandboxRef.current?.dispose();
  }, [routesPromise, indexPromise]);

  React.useEffect(() => {
    if (!access) return;
    let stale = false;
    void access.then((loaded) => {
      if (stale) return;
      setServerNamespaces(loaded.namespaces);
      setConnected(loaded.connected);
    });
    return () => {
      stale = true;
    };
  }, [access]);

  const aliases = React.useMemo(() => aliasMap(index, serverNamespaces), [index, serverNamespaces]);
  const detected = React.useMemo(() => {
    try {
      return detectDependencies(source, aliases);
    } catch {
      return { dependencies: [], paths: [] };
    }
  }, [source, aliases]);
  const { dependencies } = detected;

  function sessionProblem(aliases: string[]): string | null {
    if (!aliases.length || client) return null;
    const names = aliases.map((a) => `tools.${a}`).join(", ");
    if (state.status === "error")
      return `${names} runs through the registry gateway. ${state.message}`;
    if (noServer)
      return `This call to ${names} needs a self-hosted registry server. Only public reads run here.`;
    return `${names} needs a saved credential. Sign in to run this script.${inviteNote()}`;
  }

  const lookup = (id: string) => index.connections.find((c) => c.id === id);

  const start = async () => {
    const [activeRoutes, loaded, saved] = await Promise.all([
      routesPromise,
      indexPromise,
      hosted ? access : null,
    ]);
    const canonical = aliasMap(loaded, saved?.namespaces ?? serverNamespaces);
    setFailures([]);
    setRun(INITIAL_RUN);
    let compiled;
    try {
      compiled = compileScript(source, canonical);
    } catch (error) {
      setBlocked({ error: toToolError(error, "invalid_argument") });
      return;
    }
    const parsed = parseArgs(inputsJson);
    if (!parsed.ok) {
      setBlocked({ error: toolError("invalid_argument", `Inputs: ${parsed.error}`) });
      return;
    }
    const needed = [
      ...credentialNeeds(compiled.body, compiled, (id, op) =>
        activeRoutes.has(routeKey(id, op))
      ).values(),
    ];
    const problem = sessionProblem(needed);
    if (problem) {
      setBlocked({
        error: toolError(
          state.status === "error" || noServer ? "unavailable" : "unauthenticated",
          problem
        ),
        needsSession: true,
      });
      return;
    }
    setBlocked(null);
    setRun({ events: [], running: true, startTs: Date.now() });
    const known = new Map<string, string>();
    const onEvent = (event: RuntimeEvent) => {
      // The error panel carries the full detail, so the timeline keeps the short form.
      const brief =
        "error" in event && event.error
          ? { ...event, error: known.get(event.error) ?? event.error }
          : event;
      setRun((previous) => reduceRunEvent(previous, brief));
    };
    const gatewayTransport: Transport = client?.transport ?? {
      call: async () => {
        throw new TransportError("Sign in to call this API.", 401);
      },
    };

    const retried = withPolicy(
      createRoutingTransport({
        routes: activeRoutes,
        gateway: gatewayTransport,
        ...(saved ? { viaGateway: (provider: string) => Boolean(saved.connected?.has(provider)) } : {}),
        credentialGuard: (provider) => sessionProblem([provider]),
      }),
      { retry: { attempts: 3 } },
      {
        effectOf: async (provider, operation) => {
          const route = activeRoutes.get(routeKey(provider, operation));
          if (route) return effectFromHttpMethod(route.method);
          return loaded.connections.some((c) => c.id === provider && c.tryable)
            ? knownEffect(provider, operation)
            : undefined;
        },
        onRetry: (info) =>
          onEvent({
            type: "call:retry",
            callId: info.callId ?? "",
            provider: info.provider,
            operation: info.operation,
            attempt: info.attempt,
            delayMs: info.delayMs,
            reason: info.reason,
            ts: Date.now(),
          }),
      }
    );

    const recorded: Transport = {
      async call(provider, operation, args, options) {
        try {
          return await retried.call(provider, operation, args, options);
        } catch (error) {
          const detail = toToolError(error);
          known.set(detail.message, `${detail.code}: ${errorHeadline(detail)}`);
          if (detail.code !== "cancelled") {
            setFailures((previous) => [
              ...previous.slice(-4),
              { call: `${provider}.${operation}`, namespace: provider, error: detail },
            ]);
          }
          throw error;
        }
      },
    };
    const transport = instrument(recorded, onEvent);
    const inputs = parsed.value;
    const sandbox = runScriptInSandbox({
      body: compiled.body,
      dependencies: compiled.dependencies,
      paths: compiled.paths,
      transport,
      inputs,
      onEvent,
    });
    sandboxRef.current = sandbox;
    sandbox.result.catch((error: unknown) => {
      const stopped = error instanceof ScriptError ? error.stopped : undefined;
      if (stopped) setFailures((previous) => [...previous, { error: stopped }]);
    });
  };

  const credentialed = credentialNeeds(source, detected, (id, op) => routes.has(routeKey(id, op)));

  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-2">
      <section aria-labelledby="script-title" className="panel flex flex-col">
        <div className="panel-head max-sm:flex-nowrap max-sm:gap-2">
          <h2 className="sr-only" id="script-title">
            Script
          </h2>
          <select
            aria-label="Example script"
            className="field w-auto! max-w-full max-sm:flex-1"
            onChange={(e) => {
              const next = examples.find((x) => x.label === e.target.value);
              if (!next) return;
              setExample(next.label);
              setSource(next.script);
              setInputsJson(next.inputs);
            }}
            value={example}
          >
            {examples.map((x) => (
              <option key={x.label}>{x.label}</option>
            ))}
          </select>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="site-btn site-btn-primary site-btn-sm"
              disabled={run.running || state.status === "loading"}
              onClick={() => void start()}
              type="button"
            >
              <PlayIcon aria-hidden="true" className="size-4" />
              {run.running ? "Running…" : "Run script"}
            </button>
            {run.running ? (
              <Button
                onClick={() => sandboxRef.current?.dispose()}
                size="lg"
                type="button"
                variant="outline"
              >
                <SquareIcon className="size-3" /> Stop
              </Button>
            ) : null}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
          <p className="text-sm leading-6 text-muted-foreground">
            Call APIs with <code className="text-[13px] text-foreground">tools.&lt;name&gt;</code>.{" "}
            {hosted
              ? "Calls run through your connections. Public reads of APIs you haven't connected run in your browser."
              : `Public reads run in your browser. ${
                  noServer
                    ? "Everything else needs a self-hosted registry server."
                    : "Everything else runs on the server with your saved credentials."
                }`}
          </p>
          {dependencies.length ? (
            <ul aria-label="APIs used" className="flex flex-col gap-1.5">
              {dependencies.map((d) => {
                const connection = lookup(d.provider);
                const iface = index.interfaces.find((i) => i.id === d.provider);
                const name =
                  connection?.name ?? iface?.label ?? HOST_LABELS.get(d.provider) ?? d.provider;
                const known = Boolean(
                  connection ||
                  iface ||
                  HOST_LABELS.has(d.provider) ||
                  serverNamespaces.includes(d.provider)
                );
                const href = connection?.page
                  ? apiHref(connection.page)
                  : iface
                    ? withBasePath(`/interfaces/${iface.id}/`)
                    : null;
                const open =
                  !(hosted && connected?.has(d.provider)) &&
                  (!credentialed.has(d.provider) ||
                    (!noServer && connection?.auth?.kind === "none"));
                return (
                  <li
                    className="flex min-w-0 flex-wrap items-center gap-2 text-sm"
                    key={d.identifier}
                  >
                    <BrandLogo icon={connection?.icon ?? null} id={d.provider} name={name} small />
                    {href ? (
                      <a className="font-medium hover:underline" href={href}>
                        {name}
                      </a>
                    ) : (
                      <span className="font-medium">{name}</span>
                    )}
                    <code className="text-xs wrap-anywhere text-muted-foreground">
                      tools.{d.identifier}
                    </code>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {open ? (
                        "Public"
                      ) : !known && index !== EMPTY ? (
                        "Unknown API"
                      ) : iface && hosted && connected?.has(iface.id) ? (
                        "Connected"
                      ) : connection && connected ? (
                        connected.has(connection.id) ? (
                          "Connected"
                        ) : (
                          <a className="text-link" href={sessionConnectHref(state, connection.id)}>
                            Connect
                          </a>
                        )
                      ) : client ? (
                        hosted ? "Via host" : "Via gateway"
                      ) : noServer ? (
                        "Needs a server"
                      ) : (
                        "Needs sign-in"
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <div
            className="min-w-0 [&_.cm-editor]:max-h-[28rem] [&_.cm-scroller]:overflow-auto"
            ref={editorHostRef}
          >
            <React.Suspense
              fallback={<CodeEditor ariaLabel="Script source" onChange={setSource} value={source} />}
            >
              <TsScriptEditor
                ariaLabel="Script source"
                className="w-full overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50"
                extraFiles={EDITOR_GLOBALS}
                onChange={setSource}
                value={source}
              />
            </React.Suspense>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">
              Inputs{" "}
              <span className="font-normal text-muted-foreground">
                (JSON passed to the default export)
              </span>
            </span>
            <textarea
              className="field"
              onChange={(e) => setInputsJson(e.target.value)}
              rows={2}
              spellCheck={false}
              value={inputsJson}
            />
          </label>
          {blocked ? (
            <ErrorPanel
              compact
              error={blocked.error}
              title={noServer && blocked.needsSession ? "Needs a self-hosted server" : undefined}
            >
              {blocked.needsSession ? <SignInAction session={session} /> : null}
            </ErrorPanel>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="run-title" className="panel flex flex-col">
        <div className="panel-head">
          <h2 className="flex items-center gap-2 text-sm font-medium" id="run-title">
            Output
            {run.running ? (
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-syntax-fn" />
            ) : null}
          </h2>
          <p className="text-[13px] text-muted-foreground">
            Each call's timing, your logs, and the result.
          </p>
        </div>
        <div className="flex min-h-40 min-w-0 flex-col gap-4 p-4 sm:p-5">
          {failures.map((failure, i) => {
            const connection = failure.namespace ? lookup(failure.namespace) : undefined;
            const needsCredential =
              connection &&
              client &&
              connected &&
              !connected.has(connection.id) &&
              (failure.error.code === "not_connected" ||
                (failure.error.code === "unauthenticated" && failure.error.upstream));
            const needsServer =
              noServer &&
              failure.namespace &&
              failure.error.code === "unauthenticated" &&
              !failure.error.upstream;
            return (
              <ErrorPanel
                compact={Boolean(needsServer)}
                context={failure.call}
                error={failure.error}
                key={i}
                title={needsServer ? "Needs a self-hosted server" : undefined}
              >
                {needsServer ? <SignInAction session={session} /> : null}
                {needsCredential ? (
                  <a
                    className="site-btn site-btn-secondary site-btn-sm"
                    href={sessionConnectHref(state, connection.id)}
                  >
                    Connect {connection.name}
                  </a>
                ) : null}
              </ErrorPanel>
            );
          })}
          <div className="min-w-0">
            <RunView model={runViewFromRuntimeEvents(run)} />
          </div>
        </div>
      </section>
    </div>
  );
}
