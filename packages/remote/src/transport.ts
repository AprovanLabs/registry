/**
 * Transports — where namespaced calls actually execute.
 *
 * `createRegistryTransport` speaks the UTDK protocol to a registry server:
 * every call becomes `POST /tools/{namespace}/{operation}`.
 *
 * `instrument` wraps any transport with the {@link RuntimeEvent} feed that
 * powers live execution views.
 */

import {
  isToolErrorResponse,
  isToolResult,
  parseRetryAfter,
  parseToolCallRequest,
  SOURCE_HEADER,
  TENANT_HEADER,
  toolCallPath,
  toolError,
  unwrapToolResult,
  type ToolCallRequest,
} from "@utdk/protocol";
import {
  TransportError,
  type RuntimeEventListener,
  type Transport,
  type TransportCallOptions,
} from "./types.js";

type Supplied = string | (() => string | undefined | Promise<string | undefined>);

export interface RegistryTransportOptions {
  /** Registry server base URL, e.g. "http://localhost:4000". */
  baseUrl: string;
  /** Bearer token or API key, or a supplier of one. */
  token?: Supplied;
  /** Tenant the calls run in, or a supplier of one. */
  tenant?: Supplied;
  /** Telemetry attribution sent as `X-Registry-Source`. */
  source?: string | { type: string; [key: string]: unknown };
  /** Header carrying the bearer token. Defaults to `Authorization`. */
  authHeader?: string;
  /** Header carrying the tenant. Defaults to `X-Registry-Tenant`. */
  tenantHeader?: string;
  /** Extra headers sent on every request. */
  headers?: Record<string, string>;
  /** Override fetch; defaults to global fetch. */
  fetchImpl?: typeof fetch;
}

async function supply(value: Supplied | undefined): Promise<string | undefined> {
  return typeof value === "function" ? value() : value;
}

export function cancelledError(reason?: unknown): TransportError {
  const message = reason instanceof Error && reason.name !== "AbortError" ? reason.message : "Call was cancelled";
  return TransportError.fromToolError(toolError("cancelled", message));
}

/** Shared request plumbing for the registry transport and client. */
export function registryRequester(options: RegistryTransportOptions) {
  const baseUrl = options.baseUrl.replace(/\/+$/, "");
  const fetchImpl: typeof fetch = options.fetchImpl ?? ((input, init) => fetch(input, init));
  const source =
    options.source === undefined
      ? undefined
      : typeof options.source === "string"
        ? options.source
        : JSON.stringify(options.source);

  return async (
    path: string,
    init: { method?: string; body?: unknown; accept?: string; signal?: AbortSignal; tenant?: string } = {},
  ): Promise<Response> => {
    const headers = new Headers(options.headers);
    if (init.body !== undefined) headers.set("Content-Type", "application/json");
    if (init.accept) headers.set("Accept", init.accept);
    const token = await supply(options.token);
    if (token) headers.set(options.authHeader ?? "Authorization", `Bearer ${token}`);
    const tenant = init.tenant ?? (await supply(options.tenant));
    if (tenant) headers.set(options.tenantHeader ?? TENANT_HEADER, tenant);
    if (source) headers.set(SOURCE_HEADER, source);

    if (init.signal?.aborted) throw cancelledError(init.signal.reason);
    let response: Response;
    try {
      response = await fetchImpl(`${baseUrl}${path}`, {
        method: init.method ?? (init.body === undefined ? "GET" : "POST"),
        headers,
        ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
        signal: init.signal ?? null,
      });
    } catch (error) {
      if (init.signal?.aborted) throw cancelledError(init.signal.reason);
      throw new TransportError(error instanceof Error ? error.message : String(error));
    }

    if (!response.ok) throw await responseError(response);
    return response;
  };
}

async function responseError(response: Response): Promise<TransportError> {
  const headerRetry = parseRetryAfter(response.headers.get("retry-after"));
  const text = await response.text().catch(() => "");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    body = undefined;
  }
  if (isToolErrorResponse(body)) {
    const error =
      body.error.retryAfterMs === undefined && headerRetry !== undefined
        ? { ...body.error, retryAfterMs: headerRetry }
        : body.error;
    return TransportError.fromToolError(error);
  }
  // Hosts that predate the structured shape answer `{ error: "<message>" }`.
  const legacy = (body as { error?: unknown } | undefined)?.error;
  const message =
    typeof legacy === "string" && legacy ? legacy : `Registry request failed (${response.status})`;
  return new TransportError(message, response.status, headerRetry);
}

export function callBody(args: ToolCallRequest["args"], options?: TransportCallOptions): ToolCallRequest {
  return parseToolCallRequest({
    args,
    profile: options?.profile,
    options: options?.callSiteOptions,
    credential: options?.credential,
  });
}

export function isEventStream(response: Response): boolean {
  return (response.headers.get("content-type") ?? "").includes("text/event-stream");
}

export function createRegistryTransport(options: RegistryTransportOptions): Transport {
  const request = registryRequester(options);

  return {
    async call(provider, operation, args, callOptions?: TransportCallOptions) {
      const response = await request(toolCallPath(provider, operation), {
        body: callBody(args, callOptions),
        ...(callOptions?.signal ? { signal: callOptions.signal } : {}),
        ...(callOptions?.tenant ? { tenant: callOptions.tenant } : {}),
      });

      // Streams bypass the success envelope.
      if (isEventStream(response)) return response.body;

      let body: unknown;
      try {
        body = await response.json();
      } catch {
        if (callOptions?.signal?.aborted) throw cancelledError(callOptions.signal.reason);
        throw new TransportError(`Registry returned an unreadable response (${response.status})`, 502);
      }
      if (isToolResult(body)) callOptions?.onMeta?.(body.meta);
      return unwrapToolResult(body);
    },
  };
}

// ---------------------------------------------------------------------------
// Instrumentation
// ---------------------------------------------------------------------------

let callCounter = 0;
function nextCallId(): string {
  callCounter += 1;
  return `call-${Date.now().toString(36)}-${callCounter}`;
}

/** Emit call:start / call:end events around every transport call. */
export function instrument(transport: Transport, emit: RuntimeEventListener): Transport {
  return {
    async call(provider, operation, args, options?: TransportCallOptions) {
      const callId = options?.callId ?? nextCallId();
      const startedAt = Date.now();
      emit({ type: "call:start", callId, provider, operation, args, ts: startedAt });

      try {
        const result = await transport.call(provider, operation, args, {
          ...options,
          callId,
        });
        emit({
          type: "call:end",
          callId,
          provider,
          operation,
          ok: true,
          durationMs: Date.now() - startedAt,
          result,
          ts: Date.now(),
        });
        return result;
      } catch (error) {
        emit({
          type: "call:end",
          callId,
          provider,
          operation,
          ok: false,
          durationMs: Date.now() - startedAt,
          error: error instanceof Error ? error.message : String(error),
          ts: Date.now(),
        });
        throw error;
      }
    },
  };
}
