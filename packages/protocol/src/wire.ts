import { fail, isRecord } from "./validate.js";
import type { ToolArgs, ToolDescriptor } from "./descriptor.js";

export const PROTOCOL_VERSION = 1;

/** Header naming the tenant a call runs in. */
export const TENANT_HEADER = "X-Registry-Tenant";
/** Header carrying source attribution for telemetry: a source type or a JSON object. */
export const SOURCE_HEADER = "X-Registry-Source";

export const TOOLS_PATH = "/tools";
export const NAMESPACES_PATH = "/tools/namespaces";
export const SEARCH_PATH = "/tools/search";

/** `POST` target for one call, relative to the gateway base URL. */
export function toolCallPath(namespace: string, operation: string): string {
  return `${TOOLS_PATH}/${encodeURIComponent(namespace)}/${encodeURIComponent(operation)}`;
}

/** Reserved name of the default namespace profile. */
export const DEFAULT_PROFILE_NAME = "default";

/** Transport configuration lives on the profile and is refused at the call site. */
export const TRANSPORT_OPTION_KEYS = ["baseUrl", "headers", "auth"] as const;

/** Call-site options merged over profile options. */
export type CallOptions = Record<string, unknown>;

/** Body of `POST /tools/{namespace}/{operation}`. */
export interface ToolCallRequest {
  args: ToolArgs;
  /** Profile name; omitted means `default`. */
  profile?: string;
  options?: CallOptions;
  stream?: boolean;
}

export interface ToolResultMeta {
  requestId: string;
  durationMs: number;
}

/** Success body. Streams bypass this envelope. */
export interface ToolResult<T = unknown> {
  data: T;
  meta: ToolResultMeta;
}

export function assertCallOptions(options: unknown): asserts options is CallOptions {
  if (!isRecord(options)) fail("options", "must be an object");
  for (const key of TRANSPORT_OPTION_KEYS) {
    if (key in options) {
      fail(`options.${key}`, "is transport configuration and belongs on the profile");
    }
  }
}

/** Validates a call body and returns it typed. */
export function parseToolCallRequest(value: unknown): ToolCallRequest {
  if (!isRecord(value)) fail("body", "must be an object");
  if (!isRecord(value.args)) fail("args", "must be an object");
  const request: ToolCallRequest = { args: value.args };
  if (value.profile !== undefined) {
    if (typeof value.profile !== "string" || value.profile === "")
      fail("profile", "must be a non-empty string");
    request.profile = value.profile;
  }
  if (value.options !== undefined) {
    assertCallOptions(value.options);
    request.options = value.options;
  }
  if (value.stream !== undefined) {
    if (typeof value.stream !== "boolean") fail("stream", "must be a boolean");
    request.stream = value.stream;
  }
  return request;
}

export function toolResult<T>(data: T, meta: ToolResultMeta): ToolResult<T> {
  // JSON drops `undefined`, which would break the two-key envelope.
  return { data: data === undefined ? (null as T) : data, meta };
}

/** True only for the two-key success envelope, so a result that has its own `data` key passes through. */
export function isToolResult(value: unknown): value is ToolResult {
  return isRecord(value) && "data" in value && "meta" in value && Object.keys(value).length === 2;
}

/** The operation's return value from a success body. */
export function unwrapToolResult(body: unknown): unknown {
  return isToolResult(body) ? body.data : body;
}

/** Query for `GET /tools` and `GET /tools/search`. */
export interface ToolListQuery {
  namespace?: string;
  /** Search text, for `GET /tools/search`. */
  q?: string;
  limit?: number;
  cursor?: string;
}

export interface ToolListResponse {
  tools: ToolDescriptor[];
  tenant_id?: string;
  nextCursor?: string;
}

export const DEFAULT_TOOL_LIST_LIMIT = 100;
export const MAX_TOOL_LIST_LIMIT = 1000;

/** Validates raw query-string values for `GET /tools` and `GET /tools/search`. */
export function parseToolListQuery(values: Record<string, string | undefined>): ToolListQuery {
  const query: ToolListQuery = {};
  if (values["namespace"]) query.namespace = values["namespace"];
  if (values["q"] !== undefined) query.q = values["q"];
  if (values["cursor"]) query.cursor = values["cursor"];
  const limit = values["limit"];
  if (limit !== undefined) {
    const parsed = Number(limit);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_TOOL_LIST_LIMIT) {
      fail("limit", `must be an integer between 1 and ${MAX_TOOL_LIST_LIMIT}`);
    }
    query.limit = parsed;
  }
  return query;
}

export function toolListPath(
  path: typeof TOOLS_PATH | typeof SEARCH_PATH,
  query: ToolListQuery = {}
): string {
  const params = Object.entries(query)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`);
  return params.length > 0 ? `${path}?${params.join("&")}` : path;
}

export type NamespaceKind = "core" | "interface" | "provider" | "llm-alias";

export interface NamespaceInfo {
  id: string;
  /** Canonical namespace key — same as `id`; stable for profiles, grants, credentials, dispatch. */
  name: string;
  /** camelCase `tools.` binding derived from {@link name}. */
  globalAlias: string;
  kind: NamespaceKind;
  label: string;
  description: string;
  icon?: string;
  /** Interfaces: the compatible implementations and which are connected. */
  compat?: Array<{ provider: string; label: string; connected: boolean }>;
  /** Profile names that exist for this target in the tenant. */
  profiles?: string[];
  /** Name of the stored default profile when one exists (typically `"default"`). */
  defaultProfile?: string;
  /** LLM aliases: the model used when a call names none. */
  defaultModel?: string;
}

export interface NamespaceListResponse {
  namespaces: NamespaceInfo[];
  tenant_id?: string;
}
