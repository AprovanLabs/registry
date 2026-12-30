import type { OperationClaim } from "./claims.js";
import { fail, isRecord } from "./validate.js";

/** A JSON Schema document. */
export type JsonSchema = Record<string, unknown>;

/** `observation` reads state; `action` changes it. Unknown effects are actions. */
export type ToolEffect = "observation" | "action";

/** GET and HEAD observe; every other method, including a missing one, acts. */
export function effectFromHttpMethod(method: string | undefined): ToolEffect {
  const normalized = method?.trim().toUpperCase();
  return normalized === "GET" || normalized === "HEAD" ? "observation" : "action";
}

/**
 * `response`: the call returns a byte stream.
 * `session`: the call opens a session the caller writes to and reads from.
 */
export type StreamingMode = "response" | "session" | false;

export interface PaginationHint {
  type: "cursor" | "offset" | "page";
  cursorParam?: string;
  limitParam?: string;
  offsetParam?: string;
  pageParam?: string;
  resultsKey?: string;
  nextCursorKey?: string;
  /** True when the next page is signalled by a `Link` response header. */
  linkHeader?: boolean;
}

/** One callable operation, described the same way for generated providers and contracts. */
export interface ToolDescriptor {
  /** Canonical namespace, e.g. `github` or `sql`. */
  namespace: string;
  /** Dot-separated operation path inside the namespace, e.g. `repos.get`. */
  operation: string;
  /** One-line human summary. */
  summary: string;
  description?: string;
  effect: ToolEffect;
  inputSchema: JsonSchema;
  /** Schema of the unwrapped result. Absent for streams. */
  outputSchema?: JsonSchema;
  pagination?: PaginationHint;
  streaming?: StreamingMode;
  deprecated?: boolean;
  /** Reviewed statements about behavior. See `docs/claims.md` in the repository. */
  claims?: OperationClaim[];
}

/** The first sentence of `text` on one line, for use as a descriptor `summary`. */
export function summarize(text: string): string {
  const line = text.replace(/\s+/gu, " ").trim();
  const end = line.search(/[.!?](?=\s|$)/u);
  return end === -1 ? line : line.slice(0, end + 1);
}

/** A hand-written contract operation: `summary` defaults to the first sentence of `description`. */
export type ContractDescriptorInput = Omit<ToolDescriptor, "namespace" | "summary"> & {
  description: string;
  summary?: string;
};

/** Builds the descriptors a contract advertises under `namespace`. */
export function contractDescriptors(
  namespace: string,
  tools: readonly ContractDescriptorInput[]
): ToolDescriptor[] {
  return tools.map(({ operation, summary, ...rest }) => ({
    namespace,
    operation,
    summary: summary ?? summarize(rest.description),
    ...rest,
  }));
}

/** Terse builders for contract schemas. */
export const schema = {
  string: { type: "string" } as JsonSchema,
  number: { type: "number" } as JsonSchema,
  boolean: { type: "boolean" } as JsonSchema,
  any: {} as JsonSchema,
  record: { type: "object" } as JsonSchema,
  oneOf: (...values: string[]): JsonSchema => ({ type: "string", enum: values }),
  array: (items: JsonSchema): JsonSchema => ({ type: "array", items }),
  nullable: (inner: JsonSchema): JsonSchema => ({ anyOf: [inner, { type: "null" }] }),
  /** An object; `required` lists the keys always present. */
  object: (properties: Record<string, JsonSchema>, required: string[] = []): JsonSchema => ({
    type: "object",
    properties,
    ...(required.length > 0 ? { required } : {}),
  }),
};

/**
 * How a gateway constructs a hand-written adapter. Adapter modules export
 * this as `adapter` beside their `create<Provider>Client` factory.
 */
export interface AdapterDeclaration {
  /**
   * Profile options forwarded to the client factory. Call-site options never
   * set these, so a caller cannot retarget a binding.
   */
  bindingOptions?: readonly string[];
  /**
   * Turns a `fields` credential into the one secret the adapter reads from
   * `Authorization: Bearer …`. Return undefined to refuse it.
   */
  secretFromFields?: (fields: Record<string, string>) => string | undefined;
  /** Builds the base URL from a credential's host parameters. */
  baseUrlFromHostParams?: (hostParams: Record<string, string>) => string | undefined;
}

/** `secretFromFields` that encodes the named fields as one JSON secret. */
export function jsonSecretFromFields(
  required: readonly string[],
  optional: readonly string[] = [],
): (fields: Record<string, string>) => string | undefined {
  const known = new Set([...required, ...optional]);
  return (fields) =>
    required.every((key) => Object.hasOwn(fields, key) && fields[key]) &&
    Object.keys(fields).every((key) => known.has(key))
      ? JSON.stringify(fields)
      : undefined;
}

/** The standalone descriptor manifest each provider ships. */
export interface ProviderManifest {
  protocolVersion: 1;
  namespace: string;
  title: string;
  description?: string;
  version?: string;
  /** Default upstream base URL; may contain `{hostParam}` placeholders. */
  baseUrl?: string;
  auth?: ProviderAuth;
  /** How a gateway obtains an access token by sending a person to sign in. */
  oauth?: ProviderOAuth;
  tools: ToolDescriptor[];
}

/** How a client authenticates at the token endpoint. */
export type OAuthTokenAuth = "client_secret_post" | "client_secret_basic" | "none";

/**
 * An OAuth 2.0 authorization-code flow. The access token it yields is sent as
 * `Authorization: Bearer …`. URLs may contain `{hostParam}` placeholders.
 */
export interface ProviderOAuth {
  authorizationUrl: string;
  tokenUrl: string;
  /** Where refresh tokens are exchanged, when that differs from `tokenUrl`. */
  refreshUrl?: string;
  /** Scopes the provider declares. */
  scopes: string[];
  /** Scopes requested when the caller names none. */
  defaultScopes?: string[];
  /** Scopes requested for read-only access. Absent when none are known. */
  readScopes?: string[];
  /** Joins scopes in the authorization request. Default is a space. */
  scopeSeparator?: string;
  /** Extra query parameters of the authorization request. */
  authorizationParams?: Record<string, string>;
  /** Absent, the gateway tries the form body and then HTTP Basic. */
  tokenAuth?: OAuthTokenAuth;
  /** `json` when the token endpoint reads a JSON body. Default is a form. */
  tokenFormat?: "json";
  /** `false` for providers that reject PKCE. */
  pkce?: false;
  /**
   * A host parameter taken from a URL in the token response, such as
   * Salesforce's `instance_url`. The value is the part of that URL's host in
   * front of `suffix`.
   */
  hostParamFromToken?: { param: string; field: string; suffix: string };
}

/**
 * `path` fills a `{name}` placeholder in the path of the provider base URL.
 * `signature` is used by the provider client to sign each request, and the
 * signature goes in the named header.
 */
export type AuthFieldLocation = "header" | "query" | "path" | "signature";

export interface AuthField {
  /** Credential field name, e.g. `token` or `applicationKey`. */
  id: string;
  label: string;
  in: AuthFieldLocation;
  /** Header, query parameter, or base-URL path placeholder name. */
  name: string;
  /** Prefixed to the value, e.g. `Bearer `. */
  prefix?: string;
  /**
   * Values that start with one of these are sent without `prefix`, including
   * when a gateway already added it. Linear's `lin_api_` keys work this way.
   */
  omitPrefixFor?: string[];
  optional?: boolean;
}

export interface ProviderAuth {
  kind: "none" | "bearer" | "api_key" | "basic" | "fields" | "oauth2";
  fields: AuthField[];
  /** Headers sent on every call, e.g. an API version header. */
  defaultHeaders?: Record<string, string>;
  /** Named base-URL parameters a credential or profile may supply, e.g. `subdomain`. */
  hostParams?: string[];
  /**
   * Host parameters that name one tenant. The provider's default is only a
   * placeholder, so a gateway refuses a credentialed call without them.
   */
  requiredHostParams?: string[];
}

export type ToolArgs = Record<string, unknown>;

/** Host-supplied transport configuration, built from the profile and credential. */
export interface ProviderClientOptions {
  /** Named credential values keyed by {@link AuthField.id}. */
  credentials?: Record<string, string>;
  hostParams?: Record<string, string>;
  baseUrl?: string;
  headers?: Record<string, string>;
}

/** Structural stand-in for `AbortSignal`, so the package needs no DOM or Node types. */
export interface AbortSignalLike {
  readonly aborted: boolean;
  readonly reason?: unknown;
  addEventListener(type: "abort", listener: () => void, options?: { once?: boolean }): void;
  removeEventListener(type: "abort", listener: () => void): void;
}

/** Next-page information a provider sends in response headers. */
export interface ResponsePagination {
  /** Query parameters of the `rel="next"` URL; `null` when there is no next page. */
  next: Record<string, string> | null;
}

export interface ProviderCallContext {
  signal?: AbortSignalLike;
  /** Receives header-borne pagination before `call` resolves. */
  onPagination?: (pagination: ResponsePagination) => void;
}

export interface ProviderClient {
  call(operation: string, args: ToolArgs, context?: ProviderCallContext): Promise<unknown>;
}

/** What every provider module exports as its default. */
export interface ProviderDefinition {
  readonly namespace: string;
  /** The manifest's `auth`, available without reading the manifest. */
  readonly auth?: ProviderAuth;
  /** Loads the descriptor manifest on demand. */
  manifest(): Promise<ProviderManifest>;
  createClient(options?: ProviderClientOptions): Promise<ProviderClient>;
}

export function defineProvider(definition: ProviderDefinition): ProviderDefinition {
  if (!definition.namespace) fail("namespace", "a provider definition needs a namespace");
  return definition;
}

export function isProviderDefinition(value: unknown): value is ProviderDefinition {
  return (
    isRecord(value) &&
    typeof value.namespace === "string" &&
    typeof value.manifest === "function" &&
    typeof value.createClient === "function"
  );
}

/** Throws a ProtocolValidationError unless `value` is a well-formed descriptor. */
export function assertToolDescriptor(value: unknown): asserts value is ToolDescriptor {
  if (!isRecord(value)) fail("descriptor", "must be an object");
  for (const key of ["namespace", "operation", "summary"] as const) {
    const field = value[key];
    if (typeof field !== "string" || field.trim() === "") fail(key, "must be a non-empty string");
  }
  if (value.effect !== "observation" && value.effect !== "action") {
    fail("effect", 'must be "observation" or "action"');
  }
  if (!isRecord(value.inputSchema)) fail("inputSchema", "must be a JSON Schema object");
  if (value.outputSchema !== undefined && !isRecord(value.outputSchema)) {
    fail("outputSchema", "must be a JSON Schema object");
  }
  const streaming = value.streaming;
  if (
    streaming !== undefined &&
    streaming !== false &&
    streaming !== "response" &&
    streaming !== "session"
  ) {
    fail("streaming", 'must be "response", "session", or false');
  }
  if (streaming && value.outputSchema !== undefined) {
    fail("outputSchema", "streaming operations carry no output schema");
  }
  if (value.claims !== undefined) {
    if (!Array.isArray(value.claims)) fail("claims", "must be an array");
    for (const claim of value.claims) {
      if (!isRecord(claim) || !["id", "summary", "text"].every((key) => typeof claim[key] === "string" && claim[key]))
        fail("claims", "each claim needs id, summary, and text");
    }
  }
  if (value.pagination !== undefined) {
    const pagination = value.pagination;
    if (!isRecord(pagination) || !["cursor", "offset", "page"].includes(String(pagination.type))) {
      fail("pagination.type", 'must be "cursor", "offset", or "page"');
    }
  }
}

/** Throws unless the manifest is well formed and every tool belongs to its namespace. */
export function assertProviderManifest(value: unknown): asserts value is ProviderManifest {
  if (!isRecord(value)) fail("manifest", "must be an object");
  if (value.protocolVersion !== 1) fail("protocolVersion", "must be 1");
  if (typeof value.namespace !== "string" || value.namespace === "")
    fail("namespace", "must be a non-empty string");
  if (typeof value.title !== "string" || value.title === "")
    fail("title", "must be a non-empty string");
  if (value.oauth !== undefined) {
    const oauth = value.oauth;
    if (!isRecord(oauth)) fail("oauth", "must be an object");
    for (const key of ["authorizationUrl", "tokenUrl"] as const) {
      if (typeof oauth[key] !== "string" || oauth[key] === "") fail(`oauth.${key}`, "must be a URL");
    }
    if (!Array.isArray(oauth.scopes)) fail("oauth.scopes", "must be an array");
  }
  if (!Array.isArray(value.tools)) fail("tools", "must be an array");
  const seen = new Set<string>();
  for (const tool of value.tools) {
    assertToolDescriptor(tool);
    if (tool.namespace !== value.namespace)
      fail("tools", `${tool.operation} belongs to ${tool.namespace}`);
    if (seen.has(tool.operation)) fail("tools", `duplicate operation ${tool.operation}`);
    seen.add(tool.operation);
  }
}
