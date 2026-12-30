/**
 * A small client for the streamable HTTP transport of MCP. It speaks the
 * stateless 2026-07-28 revision and falls back to the handshake of earlier
 * ones. It lists and calls tools, holds no connection open between calls, and
 * compiles none of the server's schemas.
 */

import { createHash } from "node:crypto";
import { parseRetryAfter, ToolCallError, toolError, upstreamToolError, type ToolErrorCode } from "@utdk/protocol";
import { BlockedAddressError, discard, readChunks, readText, ResponseTooLargeError, type Outbound } from "../net/outbound.js";

const STATELESS = "2026-07-28";
const CLIENT_INFO = { name: "utdk-registry", version: "1" };
const PROTOCOL_VERSION = "2025-11-25";
const SUPPORTED = new Set([PROTOCOL_VERSION, "2025-06-18", "2025-03-26"]);
const MAX_SESSIONS = 32;
const SESSION_IDLE_MS = 10 * 60_000;
const MAX_PAGES = 20;

export type Json = Record<string, unknown>;
export const isRecord = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const refusal = (code: ToolErrorCode, message: string): ToolCallError => new ToolCallError(toolError(code, message));

/** The server answered 401. `challenge` is its WWW-Authenticate header. */
export class McpUnauthorized extends ToolCallError {
  constructor(readonly challenge: string) {
    super(upstreamToolError(401, "The MCP server refused the credential or requires one"));
  }
}

class SessionGone extends Error {}

/** A tool argument mirrored into an `Mcp-Param-*` header. */
export interface HeaderParam {
  header: string;
  path: string[];
}

function headerValue(value: string): string {
  const plain = /^[\x21-\x7e](?:[\x20-\x7e\t]*[\x21-\x7e])?$/u.test(value) && !(value.startsWith("=?base64?") && value.endsWith("?="));
  return plain ? value : `=?base64?${Buffer.from(value).toString("base64")}?=`;
}

function paramHeaders(params: HeaderParam[], args: Json): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const { header, path } of params) {
    let value: unknown = args;
    for (const key of path) value = isRecord(value) && Object.hasOwn(value, key) ? value[key] : undefined;
    if (typeof value === "string" || typeof value === "boolean" || Number.isSafeInteger(value)) {
      headers[`mcp-param-${header.toLowerCase()}`] = headerValue(String(value));
    }
  }
  return headers;
}

function rpcError(error: Json): ToolCallError {
  const text = typeof error["message"] === "string" ? error["message"].slice(0, 1000) : "unknown error";
  const hint = error["code"] === -32020 ? ". Refresh the server's tool list." : "";
  return refusal(error["code"] === -32602 ? "invalid_argument" : "upstream_error", `MCP error: ${text}${hint}`);
}

interface Session {
  id?: string;
  version: string;
  url: string;
  usedAt: number;
}

export interface McpTarget {
  /** Distinguishes tenants and sources in the session cache. */
  owner: string;
  url: string;
  headers: Record<string, string>;
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw refusal("upstream_error", "The MCP server sent invalid JSON");
  }
}

const answers = (message: unknown, id: number): message is Json =>
  isRecord(message) && message["id"] === id && message["method"] === undefined;

export class McpClient {
  private readonly sessions = new Map<string, Session>();
  private nextId = 1;

  constructor(private readonly outbound: Outbound) {}

  private key(target: McpTarget): string {
    return createHash("sha256").update(JSON.stringify([target.owner, target.url, target.headers])).digest("base64url");
  }

  private async post(target: McpTarget, url: string, message: Json, session: Session | undefined, signal: AbortSignal, extra: Record<string, string> = {}) {
    const headers: Record<string, string> = {
      ...target.headers,
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(session ? { "mcp-protocol-version": session.version } : {}),
      ...(session?.id ? { "mcp-session-id": session.id } : {}),
      ...extra,
    };
    const body = JSON.stringify({ jsonrpc: "2.0", ...message });
    for (let hops = 0; ; hops++) {
      let res: Response;
      try {
        res = await this.outbound.fetch(url, { method: "POST", headers, body, signal });
      } catch (err) {
        if (signal.aborted) throw signal.reason ?? err;
        if (err instanceof BlockedAddressError) throw err;
        throw refusal("unavailable", `Could not reach the MCP server: ${err instanceof Error ? err.message : String(err)}`);
      }
      const location = res.headers.get("location");
      if (res.status < 300 || res.status > 399 || !location) return { res, url };
      await discard(res);
      // Credentials stay on the origin they were given for.
      const next = new URL(location, url);
      if (hops >= 2 || next.origin !== new URL(url).origin || (res.status !== 307 && res.status !== 308)) {
        throw refusal("upstream_error", `The MCP server redirected to ${next.origin}${next.pathname}. Use that address.`);
      }
      url = next.href;
    }
  }

  private async check(res: Response, session: Session | undefined): Promise<void> {
    if (res.ok) return;
    if (res.status === 401) {
      await discard(res);
      throw new McpUnauthorized(res.headers.get("www-authenticate") ?? "");
    }
    if (res.status === 404 && session?.id) {
      await discard(res);
      throw new SessionGone();
    }
    const raw = await readText(res, 16 * 1024).catch(() => "");
    if (session?.version === STATELESS) {
      let body: unknown;
      try {
        body = JSON.parse(raw);
      } catch {
        // Not a JSON-RPC error.
      }
      if (isRecord(body) && isRecord(body["error"])) throw rpcError(body["error"]);
    }
    const text = raw.replace(/\s+/gu, " ").trim().slice(0, 300);
    const error = upstreamToolError(res.status, `The MCP server answered ${res.status}${text ? `: ${text}` : ""}`);
    const retryAfterMs = parseRetryAfter(res.headers.get("retry-after"));
    throw new ToolCallError(retryAfterMs === undefined ? error : { ...error, retryAfterMs });
  }

  private async read(res: Response, id: number, limit: number): Promise<Json> {
    const type = (res.headers.get("content-type") ?? "").toLowerCase();
    if (type.includes("text/event-stream")) {
      let buffer = "";
      let data: string[] = [];
      const take = (): Json | undefined => {
        const text = data.join("\n");
        data = [];
        if (!text.trim()) return undefined;
        const message = parse(text);
        return answers(message, id) ? message : undefined;
      };
      for await (const chunk of readChunks(res, limit)) {
        buffer += chunk;
        for (;;) {
          const end = buffer.search(/[\r\n]/u);
          // A trailing \r may be half of \r\n.
          if (end === -1 || (end === buffer.length - 1 && buffer[end] === "\r")) break;
          const line = buffer.slice(0, end);
          buffer = buffer.slice(end + (buffer.startsWith("\r\n", end) ? 2 : 1));
          if (line === "") {
            const found = take();
            if (found) return found;
          } else if (line.startsWith("data:")) data.push(line.slice(line[5] === " " ? 6 : 5));
        }
      }
      if (buffer.startsWith("data:")) data.push(buffer.slice(5).replace(/^ /u, "").trimEnd());
      const found = take();
      if (found) return found;
      throw refusal("upstream_error", "The MCP server closed the stream without an answer");
    }
    if (!type.includes("json")) {
      await discard(res);
      throw refusal("upstream_error", "That address did not answer as a streamable HTTP MCP server");
    }
    const body = parse(await readText(res, limit));
    const found = (Array.isArray(body) ? body : [body]).find((message) => answers(message, id));
    if (!found) throw refusal("upstream_error", "The MCP server sent no answer to the request");
    return found;
  }

  private send(target: McpTarget, session: Session | undefined, id: number, method: string, params: Json, signal: AbortSignal, extra?: Record<string, string>) {
    if (session?.version !== STATELESS) return this.post(target, session?.url ?? target.url, { id, method, params }, session, signal);
    const _meta = {
      "io.modelcontextprotocol/protocolVersion": STATELESS,
      "io.modelcontextprotocol/clientInfo": CLIENT_INFO,
      "io.modelcontextprotocol/clientCapabilities": {},
    };
    return this.post(target, session.url, { id, method, params: { ...params, _meta } }, session, signal, {
      ...extra,
      "mcp-method": method,
      ...(typeof params["name"] === "string" ? { "mcp-name": headerValue(params["name"]) } : {}),
    });
  }

  private async request(target: McpTarget, session: Session | undefined, method: string, params: Json, signal: AbortSignal, extra?: Record<string, string>) {
    const id = this.nextId++;
    const { res, url } = await this.send(target, session, id, method, params, signal, extra);
    await this.check(res, session);
    const message = await this.read(res, id, this.outbound.maxResponseBytes);
    if (isRecord(message["error"])) throw rpcError(message["error"]);
    const result = message["result"];
    if (!isRecord(result)) throw refusal("upstream_error", "The MCP server sent an empty result");
    const kind = result["resultType"];
    if (kind === "input_required") throw refusal("upstream_error", "The MCP tool asked for interactive input, which is not supported");
    if (kind !== undefined && kind !== "complete") throw refusal("upstream_error", "The MCP server sent an unsupported kind of result");
    return { result, res, url };
  }

  /** Whether the server speaks the stateless revision. */
  private async stateless(target: McpTarget, signal: AbortSignal): Promise<Session | undefined> {
    const session: Session = { version: STATELESS, url: target.url, usedAt: Date.now() };
    const id = this.nextId++;
    const { res, url } = await this.send(target, session, id, "server/discover", {}, signal);
    if (res.status === 401 || res.status === 403 || res.status === 429 || res.status >= 500) await this.check(res, undefined);
    let message: unknown;
    try {
      message = res.ok ? await this.read(res, id, this.outbound.maxResponseBytes) : JSON.parse(await readText(res, 16 * 1024));
    } catch (err) {
      if (signal.aborted) throw err;
      return undefined;
    }
    if (!isRecord(message)) return undefined;
    const result = message["result"];
    const error = isRecord(message["error"]) ? message["error"] : undefined;
    const code = error?.["code"];
    const modernError = typeof code === "number" && code <= -32020 && code >= -32099;
    const listed = isRecord(result) ? result["supportedVersions"] : isRecord(error?.["data"]) ? error["data"]["supported"] : undefined;
    const versions = Array.isArray(listed) ? listed : [];
    if (versions.includes(STATELESS) && (res.ok || modernError)) return { ...session, url };
    if (modernError && !versions.some((v) => SUPPORTED.has(v as string))) throw rpcError(error!);
    return undefined;
  }

  private async open(target: McpTarget, signal: AbortSignal): Promise<Session> {
    const modern = await this.stateless(target, signal);
    if (modern) return modern;
    const { result, res, url } = await this.request(
      target,
      undefined,
      "initialize",
      { protocolVersion: PROTOCOL_VERSION, capabilities: {}, clientInfo: CLIENT_INFO },
      signal,
    );
    const version = result["protocolVersion"];
    if (typeof version !== "string" || !SUPPORTED.has(version)) {
      throw refusal("upstream_error", `Unsupported MCP protocol version ${String(version).slice(0, 40)}`);
    }
    const id = res.headers.get("mcp-session-id");
    if (id && !/^[\x21-\x7e]{1,1024}$/u.test(id)) throw refusal("upstream_error", "The MCP server sent an invalid session id");
    const session: Session = { ...(id ? { id } : {}), version, url, usedAt: Date.now() };
    const ack = await this.post(target, url, { method: "notifications/initialized" }, session, signal);
    await this.check(ack.res, session);
    await discard(ack.res);
    return session;
  }

  private end(target: McpTarget, session: Session): void {
    if (!session.id) return;
    void this.outbound
      .fetch(session.url, {
        method: "DELETE",
        headers: { ...target.headers, "mcp-session-id": session.id, "mcp-protocol-version": session.version },
        signal: AbortSignal.timeout(5_000),
      })
      .then(discard, () => undefined);
  }

  /** Runs `work` in a session, opening a new one once if the cached one expired. */
  private async withSession<T>(target: McpTarget, signal: AbortSignal, work: (session: Session) => Promise<T>): Promise<T> {
    const key = this.key(target);
    let session = this.sessions.get(key);
    this.sessions.delete(key);
    if (session && Date.now() - session.usedAt > SESSION_IDLE_MS) session = undefined;
    const cached = session !== undefined;
    try {
      session ??= await this.open(target, signal);
      let value: T;
      try {
        value = await work(session);
      } catch (err) {
        // A 404 for an expired session means the request did not run.
        if (!(err instanceof SessionGone) || !cached) throw err;
        session = await this.open(target, signal);
        value = await work(session);
      }
      session.usedAt = Date.now();
      this.keep(key, session);
      return value;
    } catch (err) {
      if (err instanceof SessionGone) throw refusal("unavailable", "The MCP server ended the session");
      if (session && !(err instanceof McpUnauthorized)) this.keep(key, session);
      throw err;
    }
  }

  private keep(key: string, session: Session): void {
    this.sessions.set(key, session);
    if (this.sessions.size > MAX_SESSIONS) this.sessions.delete(this.sessions.keys().next().value!);
  }

  async callTool(target: McpTarget, name: string, args: Json, signal: AbortSignal, headers: HeaderParam[] = []): Promise<Json> {
    return this.withSession(target, signal, async (session) =>
      (await this.request(target, session, "tools/call", { name, arguments: args }, signal, paramHeaders(headers, args))).result,
    );
  }

  /** Every tool the server lists, up to `max`. Uses a session of its own. */
  async listTools(target: McpTarget, max: number, signal: AbortSignal): Promise<Json[]> {
    let session: Session | undefined;
    try {
      session = await this.open(target, signal);
      const tools: Json[] = [];
      const seen = new Set<string>();
      let cursor: string | undefined;
      for (let page = 0; page < MAX_PAGES; page++) {
        const { result } = await this.request(target, session, "tools/list", cursor !== undefined ? { cursor } : {}, signal);
        if (!Array.isArray(result["tools"])) throw refusal("upstream_error", "The MCP server sent no tool list");
        for (const tool of result["tools"]) {
          if (isRecord(tool)) tools.push(tool);
          if (tools.length > max) throw refusal("invalid_argument", `The MCP server lists more than ${max} tools`);
        }
        const next = result["nextCursor"];
        if (typeof next !== "string" || seen.has(next)) return tools;
        seen.add(next);
        cursor = next;
      }
      throw refusal("invalid_argument", `The MCP server's tool list has more than ${MAX_PAGES} pages`);
    } catch (err) {
      if (err instanceof SessionGone) throw refusal("unavailable", "The MCP server ended the session");
      if (err instanceof ResponseTooLargeError) throw refusal("invalid_argument", `The MCP server's tool list is too large. ${err.message}`);
      throw err;
    } finally {
      if (session) this.end(target, session);
    }
  }
}
