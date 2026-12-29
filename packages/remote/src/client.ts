/**
 * The reference UTDK client: discovery, calls with retries, streams, and
 * descriptor-driven pagination against a registry server.
 */

import {
  isToolErrorResponse,
  isToolResult,
  MAX_TOOL_LIST_LIMIT,
  NAMESPACES_PATH,
  SEARCH_PATH,
  toolCallPath,
  toolError,
  toolListPath,
  TOOLS_PATH,
  toolResult,
  type NamespaceInfo,
  type NamespaceListResponse,
  type ToolArgs,
  type ToolDescriptor,
  type ToolListQuery,
  type ToolListResponse,
  type ToolResult,
  type ToolResultMeta,
} from "@utdk/protocol";
import { iteratePages, type PaginateOptions } from "./paginate.js";
import { withPolicy, type PolicyHooks } from "./policy.js";
import { createNamespaceProxy, createToolsGlobal, type NamespaceProxy, type ToolsGlobal } from "./proxy.js";
import {
  callBody,
  cancelledError,
  createRegistryTransport,
  isEventStream,
  registryRequester,
  type RegistryTransportOptions,
} from "./transport.js";
import { TransportError, type ManifestPolicy, type Transport, type TransportCallOptions } from "./types.js";

export interface RegistryClientOptions extends RegistryTransportOptions {
  /** Timeouts, retries, and rate limits. Observations retry up to 3 times by default. */
  policy?: ManifestPolicy;
  onRetry?: PolicyHooks["onRetry"];
}

export interface RemotePaginateOptions extends PaginateOptions {
  call?: TransportCallOptions;
}

export interface RegistryRequestInit {
  /** Defaults to `GET`, or `POST` when a body is given. */
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Sent as JSON. */
  body?: unknown;
  signal?: AbortSignal;
}

export interface RegistryClient {
  /** The policy-wrapped transport, for use with the proxy helpers. */
  readonly transport: Transport;
  /** Runs a call and returns its unwrapped result. */
  call<T = unknown>(namespace: string, operation: string, args?: ToolArgs, options?: TransportCallOptions): Promise<T>;
  /** Runs a call and returns the full result envelope. */
  callWithMeta<T = unknown>(
    namespace: string,
    operation: string,
    args?: ToolArgs,
    options?: TransportCallOptions,
  ): Promise<ToolResult<T>>;
  /** Runs a call as a stream and yields each server-sent event. */
  stream(namespace: string, operation: string, args?: ToolArgs, options?: TransportCallOptions): AsyncIterable<unknown>;
  /** Iterates items across pages using the descriptor's pagination metadata. */
  paginate<T = unknown>(
    namespace: string,
    operation: string,
    args?: ToolArgs,
    options?: RemotePaginateOptions,
  ): AsyncIterable<T>;
  /** One page of `GET /tools`. */
  listTools(query?: ToolListQuery, signal?: AbortSignal): Promise<ToolListResponse>;
  /** Every descriptor matching the query, following `nextCursor`. */
  allTools(query?: Omit<ToolListQuery, "cursor">, signal?: AbortSignal): Promise<ToolDescriptor[]>;
  searchTools(q: string, query?: Omit<ToolListQuery, "q">, signal?: AbortSignal): Promise<ToolListResponse>;
  namespaces(signal?: AbortSignal): Promise<NamespaceInfo[]>;
  /** The descriptor for one operation, cached per namespace. */
  describe(namespace: string, operation: string): Promise<ToolDescriptor | undefined>;
  namespace(namespace: string, options?: TransportCallOptions): NamespaceProxy;
  /** A `tools` global for every namespace the tenant can reach. */
  tools(): Promise<ToolsGlobal>;
  /**
   * Sends an authenticated JSON request to a management route of the same
   * server, such as `/credentials` or `/profiles`. Failures reject with a
   * `TransportError`; an empty response resolves to `undefined`.
   */
  request<T = unknown>(path: string, init?: RegistryRequestInit): Promise<T>;
  /** A client for another tenant on the same server. */
  withTenant(tenant: string): RegistryClient;
}

export function createRegistryClient(options: RegistryClientOptions): RegistryClient {
  const request = registryRequester(options);
  const descriptors = new Map<string, Promise<Map<string, ToolDescriptor>>>();
  const tenantKey = async (tenant?: string): Promise<string> =>
    tenant ?? (typeof options.tenant === "function" ? await options.tenant() : options.tenant) ?? "";

  async function get<T>(path: string, signal?: AbortSignal, tenant?: string): Promise<T> {
    const response = await request(path, {
      ...(signal ? { signal } : {}),
      ...(tenant ? { tenant } : {}),
    });
    return (await response.json()) as T;
  }

  async function manage<T>(path: string, init: RegistryRequestInit = {}): Promise<T> {
    if (!path.startsWith("/") || path.startsWith("//")) {
      throw TransportError.fromToolError(toolError("invalid_argument", `Request path must start with "/": ${path}`));
    }
    const response = await request(path, init);
    const text = await response.text();
    if (!text) return undefined as T;
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new TransportError(`Registry returned an unreadable response (${response.status})`, 502);
    }
  }

  const listTools = (query: ToolListQuery = {}, signal?: AbortSignal, tenant?: string) =>
    get<ToolListResponse>(toolListPath(TOOLS_PATH, query), signal, tenant);

  async function allTools(query: Omit<ToolListQuery, "cursor"> = {}, signal?: AbortSignal, tenant?: string) {
    const tools: ToolDescriptor[] = [];
    let cursor: string | undefined;
    do {
      const page = await listTools(
        { limit: MAX_TOOL_LIST_LIMIT, ...query, ...(cursor ? { cursor } : {}) },
        signal,
        tenant,
      );
      for (const tool of page.tools) tools.push(tool);
      cursor = page.nextCursor;
    } while (cursor);
    return tools;
  }

  async function describe(namespace: string, operation: string, tenant?: string) {
    const key = JSON.stringify([await tenantKey(tenant), namespace]);
    let pending = descriptors.get(key);
    if (!pending) {
      pending = allTools({ namespace }, undefined, tenant).then(
        (tools) => new Map(tools.map((tool) => [tool.operation, tool])),
      );
      descriptors.set(key, pending);
      pending.catch(() => descriptors.delete(key));
    }
    return (await pending).get(operation);
  }

  async function namespaces(signal?: AbortSignal) {
    return (await get<NamespaceListResponse>(NAMESPACES_PATH, signal)).namespaces;
  }

  const policy: ManifestPolicy = {
    ...options.policy,
    retry: { attempts: 3, ...options.policy?.retry },
  };
  const base = createRegistryTransport(options);
  const transport = withPolicy(base, policy, {
    effectOf: async (namespace, operation, callOptions) =>
      (await describe(namespace, operation, callOptions?.tenant))?.effect,
    ...(options.onRetry ? { onRetry: options.onRetry } : {}),
  });

  async function call<T = unknown>(
    namespace: string,
    operation: string,
    args: ToolArgs = {},
    callOptions?: TransportCallOptions,
  ): Promise<T> {
    return (await transport.call(namespace, operation, args, callOptions)) as T;
  }

  async function callWithMeta<T = unknown>(
    namespace: string,
    operation: string,
    args: ToolArgs = {},
    callOptions?: TransportCallOptions,
  ): Promise<ToolResult<T>> {
    let meta: ToolResultMeta = { requestId: "", durationMs: 0 };
    const data = await call<T>(namespace, operation, args, {
      ...callOptions,
      onMeta: (value) => {
        meta = value;
        callOptions?.onMeta?.(value);
      },
    });
    return toolResult(data, meta);
  }

  async function* stream(
    namespace: string,
    operation: string,
    args: ToolArgs = {},
    callOptions?: TransportCallOptions,
  ): AsyncGenerator<unknown, void, undefined> {
    const signal = callOptions?.signal;
    try {
      const response = await request(toolCallPath(namespace, operation), {
        body: { ...callBody(args, callOptions), stream: true },
        accept: "text/event-stream",
        ...(signal ? { signal } : {}),
        ...(callOptions?.tenant ? { tenant: callOptions.tenant } : {}),
      });
      if (!isEventStream(response)) {
        const body: unknown = await response.json();
        yield isToolResult(body) ? body.data : body;
        return;
      }
      if (!response.body) return;
      for await (const payload of eventPayloads(response.body)) {
        if (payload === "[DONE]") return;
        let event: unknown = payload;
        try {
          event = JSON.parse(payload);
        } catch {
          // Plain-text event.
        }
        if (isToolErrorResponse(event) && Object.keys(event as object).length === 1) {
          throw TransportError.fromToolError(event.error);
        }
        yield event;
      }
    } catch (error) {
      if (signal?.aborted && !(error instanceof TransportError)) throw cancelledError(signal.reason);
      throw error;
    }
  }

  async function* paginated<T>(
    namespace: string,
    operation: string,
    args: ToolArgs = {},
    pageOptions: RemotePaginateOptions = {},
  ): AsyncGenerator<T, void, undefined> {
    const { call: given, signal, ...rest } = pageOptions;
    const callOptions: TransportCallOptions = { ...given, ...(signal ? { signal } : {}) };
    const pagination = rest.pagination ?? (await describe(namespace, operation, callOptions.tenant));
    const hint = pagination && "inputSchema" in pagination ? pagination.pagination : pagination;
    if (!hint && !rest.nextArgs) {
      throw TransportError.fromToolError(
        toolError("invalid_argument", `${namespace}.${operation} has no pagination metadata`),
      );
    }
    const pages = iteratePages(
      async (next) => {
        const result = await callWithMeta(namespace, operation, next, callOptions);
        return { page: result.data, linked: result.meta.pagination };
      },
      args,
      { ...rest, ...(pagination ? { pagination } : {}), ...(signal ? { signal } : {}) },
    );
    for await (const item of pages) yield item as T;
  }

  return {
    transport,
    call,
    callWithMeta,
    stream,
    paginate: paginated,
    listTools: (query, signal) => listTools(query, signal),
    allTools: (query, signal) => allTools(query, signal),
    searchTools: (q, query = {}, signal) => get<ToolListResponse>(toolListPath(SEARCH_PATH, { ...query, q }), signal),
    namespaces,
    describe: (namespace, operation) => describe(namespace, operation),
    namespace: (namespace, callOptions) => createNamespaceProxy(namespace, transport, "", callOptions),
    tools: async () => {
      const listed = await namespaces();
      return createToolsGlobal(new Map(listed.map((info) => [info.globalAlias, info.name])), transport);
    },
    request: manage,
    withTenant: (tenant) => createRegistryClient({ ...options, tenant }),
  };
}

async function* eventPayloads(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let data: string[] = [];
  try {
    for (;;) {
      const { value, done } = await reader.read();
      buffer += done ? `${decoder.decode()}\n\n` : decoder.decode(value, { stream: true });
      let newline: number;
      while ((newline = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, newline).replace(/\r$/u, "");
        buffer = buffer.slice(newline + 1);
        if (line === "") {
          if (data.length > 0) yield data.join("\n");
          data = [];
        } else if (line.startsWith("data:")) {
          data.push(line.slice(5).replace(/^ /u, ""));
        }
      }
      if (done) return;
    }
  } finally {
    await reader.cancel().catch(() => undefined);
  }
}
