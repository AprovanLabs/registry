/**
 * Both ends of `@utdk/agent` over HTTP. Any server that speaks these routes
 * works with `createRemoteAgentClient`, and `createAgentHandler` serves them
 * for any driver. See "Remote agents" in docs/protocol.md.
 */

import {
  AgentError,
  assertRunSupported,
  NO_AGENT_CAPABILITIES,
  runTimeout,
  validateRunArgs,
  type AgentCapabilities,
  type AgentClientOptions,
  type AgentDriver,
  type AgentRun,
  type AgentRunArgs,
} from "./index.js";

const DEFAULT_TIMEOUT_MS = 60_000;
const MAX_RESPONSE_CHARS = 16_000_000;
const MAX_REQUEST_CHARS = 20_000_000;

type Body = Record<string, unknown>;
const isObj = (v: unknown): v is Body => typeof v === "object" && v !== null && !Array.isArray(v);

function requireId(args: { id?: unknown } | undefined, operation: string): string {
  const id = args?.id;
  if (typeof id !== "string" || !id || id === "." || id === "..") throw new AgentError(`${operation} requires { id }`, 400);
  return encodeURIComponent(id);
}

function asRun(value: unknown): AgentRun {
  if (!isObj(value) || typeof value["id"] !== "string" || !value["id"] || typeof value["status"] !== "string") {
    throw new AgentError("The agent server returned no run", 502);
  }
  return value as unknown as AgentRun;
}

/** Reads a body, giving up past `max` characters. */
async function readBody(body: ReadableStream<Uint8Array> | null, max: number, tooLarge: () => Error): Promise<string> {
  if (!body) return "";
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    text += decoder.decode(value, { stream: true });
    if (text.length > max) {
      await reader.cancel().catch(() => undefined);
      throw tooLarge();
    }
  }
}

export interface RemoteAgentOptions extends AgentClientOptions {
  signal?: AbortSignal;
  /** Deadline for each request. A blocking `run` gets its wall-clock budget. */
  timeoutMs?: number;
}

/** A driver for an agent server at `baseUrl`. Reads its capabilities once. */
export async function createRemoteAgentClient(options: RemoteAgentOptions): Promise<AgentDriver> {
  if (!options.baseUrl) throw new AgentError("A remote agent needs a baseUrl", 400);
  const root = options.baseUrl.replace(/\/+$/u, "");
  const fetchImpl = options.fetchImpl ?? fetch;
  const usual = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const request = async (method: string, path: string, body?: unknown, timeoutMs = usual): Promise<unknown> => {
    const timeout = AbortSignal.timeout(timeoutMs);
    let response: Response;
    let text: string;
    try {
      response = await fetchImpl(`${root}${path}`, {
        method,
        // Credentials go only to the configured address.
        redirect: "manual",
        headers: {
          accept: "application/json",
          ...options.headers,
          ...(body !== undefined ? { "content-type": "application/json" } : {}),
        },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
      });
      text = await readBody(response.body, MAX_RESPONSE_CHARS, () => new AgentError("The agent server's response is too large", 502));
    } catch (err) {
      if (err instanceof AgentError) throw err;
      if (options.signal?.aborted) throw new AgentError("The request to the agent server was cancelled", 499);
      if (timeout.aborted) throw new AgentError("The agent server took too long to answer", 504);
      throw new AgentError("The agent server could not be reached", 502);
    }
    let parsed: unknown;
    try {
      parsed = text ? JSON.parse(text) : undefined;
    } catch {
      parsed = undefined;
    }
    if (response.status < 200 || response.status > 299) {
      const error = isObj(parsed) ? parsed["error"] : undefined;
      const said = isObj(error) && typeof error["message"] === "string" ? error["message"].slice(0, 1000) : "";
      const status = response.status >= 400 && response.status <= 599 ? response.status : 502;
      throw new AgentError(said || `The agent server responded ${response.status}`, status);
    }
    if (parsed === undefined) throw new AgentError("The agent server returned no JSON", 502);
    return parsed;
  };

  const declared = await request("GET", "/capabilities");
  if (!isObj(declared)) throw new AgentError("The agent server returned no capabilities", 502);
  const capabilities: AgentCapabilities = {
    ...NO_AGENT_CAPABILITIES,
    ...(declared as Partial<AgentCapabilities>),
    locality: "remote",
    streaming: false,
  };
  const query = (path: unknown) => (typeof path === "string" && path ? `?path=${encodeURIComponent(path)}` : "");

  return {
    capabilities,
    async run(args) {
      validateRunArgs(args);
      assertRunSupported(capabilities, "This agent", args);
      return asRun(await request("POST", "/runs", args, args.background ? usual : Math.max(usual, runTimeout(args))));
    },
    async get(args) {
      const id = requireId(args, "get");
      try {
        const run = await request("GET", `/runs/${id}`);
        return run === null ? undefined : asRun(run);
      } catch (err) {
        if (err instanceof AgentError && err.status === 404) return undefined;
        throw err;
      }
    },
    async cancel(args) {
      const out = await request("POST", `/runs/${requireId(args, "cancel")}/cancel`, {});
      return { cancelled: isObj(out) && out["cancelled"] === true };
    },
    ...(capabilities.toolTransport === "yield"
      ? {
          submitToolResults: async (args: { id: string; results: unknown }) =>
            asRun(await request("POST", `/runs/${requireId(args, "submitToolResults")}/results`, { results: args.results }, Math.max(usual, runTimeout({ input: "" })))),
        }
      : {}),
    ...(capabilities.filesystem
      ? ({
          readFile: async (args) => request("GET", `/runs/${requireId(args, "readFile")}/file${query(args.path)}`),
          writeFile: async ({ id, path, content, encoding }) =>
            request("PUT", `/runs/${requireId({ id }, "writeFile")}/file`, { path, content, ...(encoding ? { encoding } : {}) }),
          listFiles: async (args) => request("GET", `/runs/${requireId(args, "listFiles")}/files${query(args.path)}`),
        } as Pick<AgentDriver, "readFile" | "writeFile" | "listFiles">)
      : {}),
  };
}

const reply = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const refuse = (status: number, message: string): Response => reply({ error: { message } }, status);

/**
 * Serves a driver over HTTP. The host authenticates each request before
 * passing it on, and gives each caller a driver that sees only its runs.
 */
export function createAgentHandler(driver: AgentDriver, options: { basePath?: string } = {}): (request: Request) => Promise<Response> {
  const base = (options.basePath ?? "").replace(/\/+$/u, "");

  const body = async (request: Request): Promise<Body> => {
    const text = await readBody(request.body, MAX_REQUEST_CHARS, () => new AgentError("The request is too large", 413));
    if (!text) return {};
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new AgentError("Send JSON", 400);
    }
    if (!isObj(parsed)) throw new AgentError("Send a JSON object", 400);
    return parsed;
  };
  const unsupported = (what: string) => new AgentError(`This agent does not support ${what}`, 501);

  const route = async (request: Request): Promise<Response> => {
    const url = new URL(request.url);
    if (base && !url.pathname.startsWith(`${base}/`)) return refuse(404, "Not found");
    const parts = url.pathname.slice(base.length).split("/").slice(1);
    const method = request.method.toUpperCase();
    const [head, rawId, action, ...rest] = parts;
    if (head === "capabilities" && parts.length === 1 && method === "GET") return reply(driver.capabilities);
    if (head !== "runs" || rest.length) return refuse(404, "Not found");
    if (parts.length === 1) {
      if (method !== "POST") return refuse(405, "Method not allowed");
      const args = (await body(request)) as AgentRunArgs;
      validateRunArgs(args);
      assertRunSupported(driver.capabilities, "This agent", args);
      return reply(await driver.run(args));
    }
    let id: string;
    try {
      id = decodeURIComponent(rawId ?? "");
    } catch {
      return refuse(400, "Malformed run id");
    }
    if (!id) return refuse(404, "Not found");
    const path = url.searchParams.get("path") ?? undefined;
    switch (`${method} ${action ?? ""}`) {
      case "GET ": {
        const run = await driver.get({ id });
        return run ? reply(run) : refuse(404, "No such run");
      }
      case "POST cancel":
        return reply(await driver.cancel({ id }));
      case "POST results": {
        if (!driver.submitToolResults) throw unsupported("submitToolResults");
        const { results } = await body(request);
        if (!Array.isArray(results)) throw new AgentError("submitToolResults requires { results }", 400);
        return reply(await driver.submitToolResults({ id, results }));
      }
      case "GET files":
        if (!driver.listFiles) throw unsupported("listFiles");
        return reply(await driver.listFiles({ id, ...(path !== undefined ? { path } : {}) }));
      case "GET file":
        if (!driver.readFile) throw unsupported("readFile");
        if (!path) throw new AgentError("readFile requires path", 400);
        return reply(await driver.readFile({ id, path }));
      case "PUT file": {
        if (!driver.writeFile) throw unsupported("writeFile");
        const given = await body(request);
        if (typeof given["path"] !== "string" || typeof given["content"] !== "string") {
          throw new AgentError("writeFile requires { path, content }", 400);
        }
        return reply(
          await driver.writeFile({
            id,
            path: given["path"],
            content: given["content"],
            ...(given["encoding"] === "base64" || given["encoding"] === "utf8" ? { encoding: given["encoding"] } : {}),
          }),
        );
      }
      default:
        return refuse(404, "Not found");
    }
  };

  return async (request) => {
    try {
      return await route(request);
    } catch (err) {
      const status = (err as { status?: unknown } | null)?.status;
      // Only deliberate failures are shown to the caller.
      if (typeof status === "number" && status >= 400 && status <= 599 && err instanceof Error) return refuse(status, err.message);
      return refuse(500, "The agent server failed");
    }
  };
}
