import { fail, isRecord } from "./validate.js";
import type { ResponsePagination, ToolArgs, ToolDescriptor } from "./descriptor.js";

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
export const TRANSPORT_OPTION_KEYS = [
  "baseUrl",
  "headers",
  "auth",
  "credentials",
  "hostParams",
] as const;

/**
 * Apply call-site options over the profile's resolved options. The result
 * never gains transport configuration from the call site.
 */
export function mergeCallOptions(
  profileOptions: Record<string, unknown>,
  callOptions: CallOptions | undefined
): Record<string, unknown> {
  if (callOptions === undefined) return profileOptions;
  assertCallOptions(callOptions);
  return { ...profileOptions, ...callOptions };
}

/** Call-site options merged over profile options. */
export type CallOptions = Record<string, unknown>;

/** Values for a provider's `auth.hostParams`, keyed by parameter name. */
export type HostParams = Record<string, string>;

/** A one-off provider credential used for a single call and never stored. */
export type CallCredential = { hostParams?: HostParams } & (
  | { type: "bearer_token"; token: string }
  | {
      type: "api_key";
      value: string;
      /** Header name. Omitted, the provider's declared auth field is used. */
      name?: string;
    }
  | {
      type: "fields";
      /** Values keyed by the provider's `AuthField.id`s. */
      fields: Record<string, string>;
    }
);

/** Body of `POST /tools/{namespace}/{operation}`. */
export interface ToolCallRequest {
  args: ToolArgs;
  /** Profile name; omitted means `default`. */
  profile?: string;
  options?: CallOptions;
  stream?: boolean;
  credential?: CallCredential;
}

export interface ToolResultMeta {
  requestId: string;
  durationMs: number;
  /** Present when the provider described the next page in a `Link` header. */
  pagination?: ResponsePagination;
}

/** Success body. Streams bypass this envelope. */
export interface ToolResult<T = unknown> {
  data: T;
  meta: ToolResultMeta;
}

export function assertCallOptions(options: unknown): asserts options is CallOptions {
  if (!isRecord(options)) fail("options", "must be an object");
  for (const key of TRANSPORT_OPTION_KEYS) {
    if (Object.prototype.hasOwnProperty.call(options, key)) {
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
  if (value.credential !== undefined && value.credential !== null) {
    request.credential = parseCallCredential(value.credential);
  }
  return request;
}

/**
 * Validates a map of named, non-empty strings such as credential fields or
 * host parameters. Returns a copy.
 */
export function parseStringMap(value: unknown, field: string): Record<string, string> {
  if (!isRecord(value)) fail(field, "must be an object");
  const entries = Object.entries(value);
  for (const [key, item] of entries) {
    if (key === "") fail(field, "names must be non-empty");
    if (typeof item !== "string" || item === "")
      fail(`${field}.${key}`, "must be a non-empty string");
  }
  return Object.fromEntries(entries) as Record<string, string>;
}

function parseCallCredential(value: unknown): CallCredential {
  if (!isRecord(value)) fail("credential", "must be an object");
  const host =
    value.hostParams !== undefined
      ? { hostParams: parseStringMap(value.hostParams, "credential.hostParams") }
      : {};
  if (value.type === "bearer_token") {
    if (typeof value.token !== "string" || value.token === "")
      fail("credential.token", "must be a non-empty string");
    return { type: "bearer_token", token: value.token, ...host };
  }
  if (value.type === "fields") {
    const fields = parseStringMap(value.fields, "credential.fields");
    if (Object.keys(fields).length === 0) fail("credential.fields", "must name at least one field");
    return { type: "fields", fields, ...host };
  }
  if (value.type === "api_key") {
    if (typeof value.value !== "string" || value.value === "")
      fail("credential.value", "must be a non-empty string");
    if (value.name !== undefined && (typeof value.name !== "string" || value.name === ""))
      fail("credential.name", "must be a non-empty string");
    return {
      type: "api_key",
      value: value.value,
      ...(value.name !== undefined ? { name: value.name as string } : {}),
      ...host,
    };
  }
  return fail("credential.type", 'must be "bearer_token", "api_key", or "fields"');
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
  /** Only tools with a current claim that promises this property. */
  property?: string;
  /** Include the Lean source of claims. */
  lean?: boolean;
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
  if (values["property"]) query.property = values["property"];
  if (values["lean"] === "true") query.lean = true;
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
  compat?: Array<{ provider: string; label: string; connected: boolean; unavailable?: string }>;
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
