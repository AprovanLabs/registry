import {
  defineProvider,
  parseRetryAfter,
  ToolCallError,
  toolError,
  upstreamToolError,
} from "@utdk/protocol";
import { configureTelemetry, injectTraceContext, withSpan } from "./common/telemetry.js";
import type { AuthProvider } from "./common/auth.js";
import type { TelemetryExporter } from "./common/telemetry.js";
import type {
  ProviderAuth,
  ProviderCallContext,
  ResponsePagination,
  ProviderClientOptions,
  ProviderDefinition,
  ProviderManifest,
  ToolEffect,
  ToolErrorCode,
} from "@utdk/protocol";

type OpenApiDocument = object;

/** A document, or a thunk that produces one. */
export type OpenApiDocumentSource =
  | OpenApiDocument
  | (() => OpenApiDocument | Promise<OpenApiDocument>);

/** Transport facts compiled into a generated provider module. */
export type ProviderTransport = {
  /** Base URL template, possibly with `{hostParam}` placeholders. */
  baseUrl?: string;
  hostDefaults?: Record<string, string>;
  auth?: ProviderAuth;
};

export type CreateClientOptions = {
  name: string;
  /** Only needed when `transport` is absent. */
  openApiDocument?: OpenApiDocumentSource;
  transport?: ProviderTransport;
  baseUrl?: string;
  headers?: Record<string, string>;
  toolMetadata?: ToolRuntimeMetadataMap;
  /** Optional auth provider applied to every request */
  auth?: AuthProvider;
  /** Values for the provider's `auth.fields`, keyed by field id. */
  credentials?: Record<string, string>;
  hostParams?: Record<string, string>;
  /** Cancels every request made by this client. */
  signal?: AbortSignal;
};

type ResolvedClientOptions = {
  options: CreateClientOptions;
  baseUrl: string;
  specBaseUrl?: string;
  hostValues: Record<string, string>;
  baseUrlOverridden: boolean;
};

export type ParameterEncoding = {
  style?: string;
  explode?: boolean;
  contentType?: string;
  multiSegment?: boolean;
};

export type GraphqlBinding = {
  /** Document whose variables are the operation's body properties. */
  query: string;
  /** Root field under `data` whose value is the result. */
  field: string;
};

export type ToolRuntimeMetadata = {
  accessPath: string[];
  bodyAllowsAdditionalProperties?: boolean;
  bodyKind: "none" | "properties" | "raw";
  bodyPropertyKeys: string[];
  contentType?: string;
  description?: string;
  effect?: ToolEffect;
  headerParameterKeys: string[];
  method: string;
  parameterDescriptions?: Record<string, string>;
  routeTemplate: string;
  pathConflictKeys: string[];
  pathParameterKeys: string[];
  queryConflictKeys: string[];
  queryParameterKeys: string[];
  cookieParameterKeys?: string[];
  /** `location:name` → the argument that carries it when names collide. */
  argumentNames?: Record<string, string>;
  encodings?: Record<string, ParameterEncoding>;
  bodyEncodings?: Record<string, ParameterEncoding>;
  /** A fixed GraphQL document this operation sends to `routeTemplate`. */
  graphql?: GraphqlBinding;
  /** Operation-level server, when it differs from the provider's. May keep `{hostParam}` placeholders. */
  baseUrl?: string;
  /** Host parameter → the value its placeholder in `baseUrl` takes for each configured value. */
  hostParamValues?: Record<string, Record<string, string>>;
  headerDefaults?: Record<string, string>;
};

export type ToolRuntimeMetadataMap = Record<string, ToolRuntimeMetadata>;

export type ToolTransportOverrides = {
  headers?: Record<string, unknown>;
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function hasOwn(value: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(value, key);
}

function extractPathParameters(pathTemplate: string): string[] {
  return [...pathTemplate.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]!);
}

export type AssembledRequest = {
  body?: unknown;
  headers: Record<string, unknown>;
  pathParams: Record<string, unknown>;
  queryParams: Record<string, unknown>;
  cookies?: Record<string, unknown>;
};

function declaredArguments(metadata: ToolRuntimeMetadata): Set<string> {
  const names = new Set<string>();
  const locations: Array<[string, string[] | undefined]> = [
    ["path", metadata.pathParameterKeys],
    ["query", metadata.queryParameterKeys],
    ["header", metadata.headerParameterKeys],
    ["cookie", metadata.cookieParameterKeys],
  ];
  for (const [location, keys] of locations) {
    for (const key of keys ?? []) names.add(metadata.argumentNames?.[`${location}:${key}`] ?? key);
  }
  for (const key of metadata.bodyPropertyKeys) names.add(key);
  return names;
}

/** Lifts `{ headers }`, `{ params }`, and `{ query }` wrappers out of the arguments. */
function splitInlineOverrides(
  metadata: ToolRuntimeMetadata,
  input: Record<string, unknown>
): { input: Record<string, unknown>; inline: ToolTransportOverrides } {
  if (!hasOwn(input, "headers") && !hasOwn(input, "params") && !hasOwn(input, "query")) {
    return { input, inline: {} };
  }
  const declared = declaredArguments(metadata);
  const locations = {
    headers: metadata.headerParameterKeys,
    params: metadata.pathParameterKeys,
    query: metadata.queryParameterKeys,
  } as const;
  const inline: ToolTransportOverrides = {};
  let rest = input;
  for (const key of ["headers", "params", "query"] as const) {
    const value = input[key];
    if (declared.has(key) || !isRecord(value)) continue;
    const keys = Object.keys(value);
    if (keys.length > 0 && keys.every((name) => locations[key].includes(name))) {
      inline[key] = value;
      if (rest === input) rest = { ...input };
      delete rest[key];
    }
  }
  return { input: rest, inline };
}

export function assembleRequest(
  metadata: ToolRuntimeMetadata,
  input: Record<string, unknown> = {},
  overrides: ToolTransportOverrides = {}
): AssembledRequest {
  const { input: sourceInput, inline } = splitInlineOverrides(
    metadata,
    isRecord(input) ? input : {}
  );
  const paramsOverrides = {
    ...inline.params,
    ...(isRecord(overrides.params) ? overrides.params : {}),
  };
  const queryOverrides = { ...inline.query, ...(isRecord(overrides.query) ? overrides.query : {}) };
  const headerOverrides = {
    ...inline.headers,
    ...(isRecord(overrides.headers) ? overrides.headers : {}),
  };
  const consumedKeys = new Set<string>();
  const pathParams: Record<string, unknown> = {};
  const queryParams: Record<string, unknown> = {};
  const headers: Record<string, unknown> = {};
  const cookies: Record<string, unknown> = {};
  const bodyHasOwnBody = metadata.bodyPropertyKeys.includes("body");
  const paramNamedBody = [
    metadata.pathParameterKeys,
    metadata.queryParameterKeys,
    metadata.headerParameterKeys,
  ].some((keys) => keys.includes("body"));
  const hasExplicitBodyWrapper =
    hasOwn(sourceInput, "body") &&
    !bodyHasOwnBody &&
    (metadata.bodyKind === "raw" || (!paramNamedBody && metadata.bodyKind === "properties"));
  const aliases = metadata.argumentNames ?? {};
  const conflictKeys = new Set([...metadata.pathConflictKeys, ...metadata.queryConflictKeys]);
  let structuredBody: Record<string, unknown> | undefined =
    metadata.bodyKind === "properties"
      ? hasExplicitBodyWrapper && isRecord(sourceInput.body)
        ? { ...sourceInput.body }
        : {}
      : undefined;
  let body: unknown;

  if (metadata.bodyKind === "properties") {
    for (const key of metadata.bodyPropertyKeys) {
      if (hasOwn(sourceInput, key) && (!hasExplicitBodyWrapper || !conflictKeys.has(key))) {
        structuredBody ??= {};
        structuredBody[key] = sourceInput[key];
        consumedKeys.add(key);
      }
    }
    if (hasExplicitBodyWrapper) consumedKeys.add("body");
  } else if (metadata.bodyKind === "raw" && hasExplicitBodyWrapper) {
    body = sourceInput.body;
    consumedKeys.add("body");
  }

  const bodyKeys = new Set(metadata.bodyKind === "raw" ? ["body"] : metadata.bodyPropertyKeys);
  const take = (
    location: string,
    target: Record<string, unknown>,
    keys: string[],
    locationOverrides: Record<string, unknown>,
    legacyConflicts: string[]
  ): void => {
    for (const key of keys) {
      const alias = aliases[`${location}:${key}`];
      if (hasOwn(locationOverrides, key)) {
        target[key] = locationOverrides[key];
        if (alias) consumedKeys.add(alias);
        continue;
      }
      if (alias) {
        if (hasOwn(sourceInput, alias)) {
          target[key] = sourceInput[alias];
          consumedKeys.add(alias);
          if (hasExplicitBodyWrapper && hasOwn(sourceInput, key)) consumedKeys.add(key);
          continue;
        }
        if (
          hasExplicitBodyWrapper &&
          bodyKeys.has(key) &&
          key !== "body" &&
          hasOwn(sourceInput, key)
        ) {
          target[key] = sourceInput[key];
          consumedKeys.add(key);
        } else if (location === "path" && hasOwn(sourceInput, key) && key !== "body") {
          // A single shared value still identifies the resource.
          target[key] = sourceInput[key];
          consumedKeys.add(key);
        }
        continue;
      }
      if (legacyConflicts.includes(key) && !hasExplicitBodyWrapper) continue;
      if (hasOwn(sourceInput, key)) {
        target[key] = sourceInput[key];
        consumedKeys.add(key);
      }
    }
  };

  take("path", pathParams, metadata.pathParameterKeys, paramsOverrides, metadata.pathConflictKeys);
  take(
    "query",
    queryParams,
    metadata.queryParameterKeys,
    queryOverrides,
    metadata.queryConflictKeys
  );
  take("header", headers, metadata.headerParameterKeys, headerOverrides, []);
  take("cookie", cookies, metadata.cookieParameterKeys ?? [], {}, []);

  for (const [key, value] of Object.entries(sourceInput)) {
    if (!consumedKeys.has(key)) {
      if (metadata.bodyKind === "properties" && metadata.bodyAllowsAdditionalProperties) {
        structuredBody ??= {};
        structuredBody[key] = value;
        continue;
      }
      queryParams[key] = value;
    }
  }

  if (
    metadata.bodyKind === "properties" &&
    structuredBody &&
    Object.keys(structuredBody).length > 0
  ) {
    body = structuredBody;
  }

  return {
    ...(body !== undefined ? { body } : {}),
    headers,
    pathParams,
    queryParams,
    ...(Object.keys(cookies).length > 0 ? { cookies } : {}),
  };
}

/** Wraps assembled arguments as the variables of a fixed GraphQL document. */
function graphqlRequest(
  binding: GraphqlBinding,
  metadata: ToolRuntimeMetadata,
  request: AssembledRequest
): AssembledRequest {
  const unknown = Object.keys(request.queryParams);
  if (unknown.length > 0) {
    throw new ToolCallError(
      toolError(
        "invalid_argument",
        `Unknown argument ${unknown.join(", ")}. Accepted: ${metadata.bodyPropertyKeys.join(", ")}`
      )
    );
  }
  const variables = isRecord(request.body) ? request.body : {};
  return { ...request, body: { query: binding.query, variables } };
}

const GRAPHQL_ERRORS: Array<[RegExp, ToolErrorCode]> = [
  [/RATE_?LIMIT|THROTTL/u, "rate_limited"],
  [/UNAUTHENTICATED|AUTHENTICATION|UNAUTHORI[SZ]ED/u, "unauthenticated"],
  [/FORBIDDEN|PERMISSION/u, "permission_denied"],
  [/NOT_FOUND/u, "not_found"],
  [/CONFLICT/u, "conflict"],
  [/INVALID|BAD_USER_INPUT|BAD_REQUEST|VALIDATION|PARSE_FAILED/u, "invalid_argument"],
];

/** Unwraps the result of a fixed GraphQL document, or throws its errors. */
function graphqlResult(binding: GraphqlBinding, status: number, result: unknown): unknown {
  const envelope = isRecord(result) ? result : {};
  const upstream = { status, body: upstreamBody(JSON.stringify(result ?? null)) };
  const errors = Array.isArray(envelope.errors) ? envelope.errors.filter(isRecord) : [];
  if (errors.length > 0) {
    const extensions = isRecord(errors[0]!.extensions) ? errors[0]!.extensions : {};
    const kind = `${String(extensions.code ?? "")} ${String(extensions.type ?? "")}`
      .toUpperCase()
      .replace(/\s+/gu, "_");
    const code = GRAPHQL_ERRORS.find(([pattern]) => pattern.test(kind))?.[1] ?? "upstream_error";
    const text = (error: Record<string, unknown>) => {
      const ext = isRecord(error.extensions) ? error.extensions : {};
      const message = String(error.message ?? "GraphQL error");
      const detail = ext.userPresentableMessage;
      return typeof detail === "string" && detail !== message ? `${message}: ${detail}` : message;
    };
    throw new ToolCallError(
      toolError(code, `GraphQL request failed: ${[...new Set(errors.map(text))].join("; ")}`, {
        upstream,
      })
    );
  }
  if (!isRecord(envelope.data) || !hasOwn(envelope.data, binding.field)) {
    throw new ToolCallError(
      toolError("upstream_error", `GraphQL response has no ${binding.field} result`, { upstream })
    );
  }
  return envelope.data[binding.field];
}

type LooseDocument = {
  paths?: Record<string, Record<string, any>>;
  servers?: Array<{ url?: string; variables?: Record<string, { default?: string }> }>;
  schemes?: string[];
  host?: string;
  basePath?: string;
};

function getFallbackBaseUrl(openApiDocument: OpenApiDocument | undefined): string {
  const document = (openApiDocument ?? {}) as LooseDocument;
  const server = document.servers?.find((entry) => typeof entry.url === "string");

  if (server?.url) {
    return fillPlaceholders(
      server.url,
      Object.fromEntries(
        Object.entries(server.variables ?? {}).map(([key, value]) => [
          key,
          String(value?.default ?? ""),
        ])
      )
    );
  }

  if (document.host) {
    const scheme = document.schemes?.[0] ?? "https";
    const basePath = document.basePath ?? "";
    return `${scheme}://${document.host}${basePath}`;
  }

  return "https://example.com";
}

function fillPlaceholders(
  template: string,
  values: Record<string, string>,
  encode = (value: string) => value
): string {
  return template.replace(/\{([^}]+)\}/gu, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? encode(values[key]!) : match
  );
}

function encodeHostParam(value: string): string {
  return encodeURIComponent(value).replace(/%3A/giu, ":");
}

function deriveBasePath(baseUrl: string): string {
  return baseUrl.replace(/^[a-z]+:\/\/[^/]*/iu, "").replace(/\/+$/u, "");
}

function toCamelCase(name: string): string {
  const words = name
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const [first = "_", ...rest] = words;
  return (
    first.toLowerCase() +
    rest.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("")
  ).replace(/^[0-9]/, "_$&");
}

/** Minimal metadata for callers that pass only an OpenAPI 3 document. */
function deriveMetadata(openApiDocument: OpenApiDocument): ToolRuntimeMetadataMap {
  const document = openApiDocument as LooseDocument;
  const resolve = (value: any): any => {
    for (let i = 0; value?.$ref && i < 20; i += 1) {
      value = String(value.$ref)
        .slice(2)
        .split("/")
        .reduce<any>(
          (node, part) => node?.[part.replace(/~1/g, "/").replace(/~0/g, "~")],
          document
        );
    }
    return value;
  };
  const baseUrl = getFallbackBaseUrl(openApiDocument);
  const basePath = /^https?:/u.test(baseUrl) ? deriveBasePath(baseUrl) : "";
  const result: ToolRuntimeMetadataMap = {};
  for (const [route, rawItem] of Object.entries(document.paths ?? {})) {
    const item = resolve(rawItem) ?? {};
    for (const method of ["get", "post", "put", "patch", "delete", "head", "options"]) {
      const operation = item[method];
      if (!operation) continue;
      const id: string = operation.operationId ?? `${method}_${route}`;
      const params = [...(item.parameters ?? []), ...(operation.parameters ?? [])]
        .map(resolve)
        .filter(Boolean);
      const keys = (location: string) => [
        ...new Set(params.filter((p: any) => p.in === location).map((p: any) => String(p.name))),
      ];
      const content = resolve(operation.requestBody)?.content ?? {};
      const types = Object.keys(content);
      const contentType = types.find((t) => t.includes("json")) ?? types[0];
      const schema = contentType ? resolve(content[contentType]?.schema) : undefined;
      const bodyKeys = Object.keys(schema?.properties ?? {});
      result[id] = {
        accessPath: id.split("/").filter(Boolean).map(toCamelCase),
        bodyKind:
          !contentType || method === "get" || method === "head"
            ? "none"
            : bodyKeys.length
              ? "properties"
              : "raw",
        bodyPropertyKeys: bodyKeys,
        ...(contentType ? { contentType } : {}),
        headerParameterKeys: keys("header"),
        method: method.toUpperCase(),
        routeTemplate: `${basePath}${route}`,
        pathConflictKeys: [],
        pathParameterKeys: extractPathParameters(route),
        queryConflictKeys: [],
        queryParameterKeys: keys("query"),
      };
    }
  }
  return result;
}

function scalar(value: unknown): string {
  return value instanceof Date
    ? value.toISOString()
    : isRecord(value) || Array.isArray(value)
      ? JSON.stringify(value)
      : String(value);
}

/** Serializes one query or form field following OpenAPI parameter styles. */
function appendField(
  out: Array<[string, string]>,
  key: string,
  value: unknown,
  encoding: ParameterEncoding | undefined,
  fallbackObjectStyle: "form" | "deepObject"
): void {
  if (value === undefined) return;
  if (encoding?.contentType?.includes("json")) {
    out.push([key, typeof value === "string" ? value : JSON.stringify(value)]);
    return;
  }
  const style = encoding?.style ?? (isRecord(value) ? fallbackObjectStyle : "form");
  const explode = encoding?.explode ?? style === "form";

  if (Array.isArray(value)) {
    if (style === "deepObject") {
      value.forEach((item, index) =>
        appendField(out, `${key}[${index}]`, item, { style: "deepObject" }, "deepObject")
      );
    } else if (explode && style === "form") {
      for (const item of value) {
        if (isRecord(item))
          appendField(
            out,
            key,
            item,
            undefined,
            fallbackObjectStyle === "deepObject" ? "deepObject" : "form"
          );
        else out.push([key, scalar(item)]);
      }
    } else {
      const separator = style === "spaceDelimited" ? " " : style === "pipeDelimited" ? "|" : ",";
      out.push([key, value.map(scalar).join(separator)]);
    }
    return;
  }

  if (isRecord(value)) {
    const entries = Object.entries(value).filter(([, item]) => item !== undefined);
    if (style === "deepObject") {
      for (const [name, item] of entries)
        appendField(out, `${key}[${name}]`, item, { style: "deepObject" }, "deepObject");
    } else if (explode) {
      for (const [name, item] of entries) out.push([name, scalar(item)]);
    } else {
      out.push([key, entries.flatMap(([name, item]) => [name, scalar(item)]).join(",")]);
    }
    return;
  }

  out.push([key, scalar(value)]);
}

function simpleValue(value: unknown, encode: (v: string) => string = (v) => v): string {
  if (Array.isArray(value)) return value.map((item) => encode(scalar(item))).join(",");
  if (isRecord(value))
    return Object.entries(value)
      .flatMap(([k, v]) => [encode(k), encode(scalar(v))])
      .join(",");
  return encode(scalar(value));
}

function methodAcceptsInput(metadata: ToolRuntimeMetadata): boolean {
  return (
    metadata.bodyKind !== "none" ||
    metadata.pathParameterKeys.length > 0 ||
    metadata.queryParameterKeys.length > 0 ||
    metadata.headerParameterKeys.length > 0 ||
    (metadata.cookieParameterKeys?.length ?? 0) > 0
  );
}

function buildUrl(
  baseUrl: string,
  routeTemplate: string,
  request: AssembledRequest,
  metadata: ToolRuntimeMetadata,
  specBaseUrl: string | undefined,
  extraQuery: Array<[string, string]>
): string {
  const { pathParams, queryParams } = request;
  let pathname = routeTemplate.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    if (!(key in pathParams) || pathParams[key] === undefined || pathParams[key] === null) {
      throw new ToolCallError(
        toolError("invalid_argument", `Missing required path parameter: ${key}`)
      );
    }
    if (metadata.encodings?.[`path:${key}`]?.multiSegment && typeof pathParams[key] === "string") {
      const segments = pathParams[key].split("/");
      if (segments.some((segment) => segment === "." || segment === "..")) {
        throw new ToolCallError(toolError("invalid_argument", `Path parameter ${key} contains a relative segment`));
      }
      return segments.map(encodeURIComponent).join("/");
    }
    return simpleValue(pathParams[key], encodeURIComponent);
  });

  // Route templates carry the spec server's base path (e.g. "/v1/chat/completions"
  // for a server of "https://api.openai.com/v1"). When the caller overrides
  // `baseUrl`, treat it as the API root the spec server would have been —
  // strip the spec base path from the route and resolve the remainder under
  // the override's full path.
  if (specBaseUrl) {
    let specPath = "/";
    try {
      specPath = new URL(specBaseUrl).pathname;
    } catch {
      // Unparseable spec server URL — keep the route template as-is.
    }
    const trimmedSpecPath = specPath.replace(/\/+$/u, "");
    if (
      trimmedSpecPath &&
      (pathname === trimmedSpecPath || pathname.startsWith(`${trimmedSpecPath}/`))
    ) {
      pathname = pathname.slice(trimmedSpecPath.length) || "/";
    }
    const overrideBase = new URL(baseUrl);
    const overridePath = overrideBase.pathname.replace(/\/+$/u, "");
    pathname = `${overridePath}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
    baseUrl = overrideBase.origin;
  }

  const url = new URL(pathname, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  const fields: Array<[string, string]> = [];
  for (const [key, value] of Object.entries(queryParams)) {
    appendField(fields, key, value, metadata.encodings?.[`query:${key}`], "form");
  }
  const credentialKeys = new Set(extraQuery.map(([key]) => key));
  for (const [key, value] of fields) {
    if (!credentialKeys.has(key)) url.searchParams.append(key, value);
  }
  for (const [key, value] of extraQuery) url.searchParams.append(key, value);
  return url.toString();
}

function toBlobPart(value: unknown, filename: string): [Blob | string, string?] {
  if (value instanceof Blob) return [value];
  if (value instanceof ArrayBuffer || ArrayBuffer.isView(value))
    return [new Blob([value as ArrayBuffer]), filename];
  if (isRecord(value) && (value.data !== undefined || value.content !== undefined)) {
    const data = value.data ?? value.content;
    const type =
      typeof value.contentType === "string"
        ? value.contentType
        : typeof value.type === "string"
          ? value.type
          : "";
    const blob = new Blob([data instanceof Blob ? data : (data as ArrayBuffer | string)], { type });
    return [
      blob,
      typeof value.filename === "string"
        ? value.filename
        : typeof value.name === "string"
          ? value.name
          : filename,
    ];
  }
  return [scalar(value)];
}

function toBodyInit(body: unknown, metadata: ToolRuntimeMetadata): BodyInit | undefined {
  if (body === undefined) {
    return undefined;
  }

  if (
    body instanceof ArrayBuffer ||
    ArrayBuffer.isView(body) ||
    body instanceof Blob ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof ReadableStream
  ) {
    return body as BodyInit;
  }

  const mediaType = metadata.contentType?.split(";")[0]?.trim().toLowerCase() ?? "";

  if (mediaType === "application/x-www-form-urlencoded" && isRecord(body)) {
    const fields: Array<[string, string]> = [];
    for (const [key, value] of Object.entries(body)) {
      appendField(fields, key, value, metadata.bodyEncodings?.[key], "deepObject");
    }
    return new URLSearchParams(fields);
  }

  if (mediaType === "multipart/form-data" && (isRecord(body) || Array.isArray(body))) {
    const form = new FormData();
    const entries = Array.isArray(body) ? [["file", body] as const] : Object.entries(body);
    for (const [key, value] of entries) {
      if (value === undefined || value === null) continue;
      const encoding = metadata.bodyEncodings?.[key];
      for (const item of Array.isArray(value) ? value : [value]) {
        if (encoding?.contentType?.includes("json")) {
          const json = typeof item === "string" ? item : JSON.stringify(item);
          form.append(key, new Blob([json], { type: encoding.contentType }));
          continue;
        }
        const [part, filename] = toBlobPart(item, key);
        if (filename) form.append(key, part as Blob, filename);
        else form.append(key, part);
      }
    }
    return form;
  }

  if (mediaType.includes("json")) {
    // Strings pass through as already-encoded JSON for body parameters.
    return typeof body === "string" ? body : JSON.stringify(body);
  }

  if (typeof body === "string") {
    return body;
  }

  return typeof body === "object" && body !== null ? JSON.stringify(body) : String(body);
}

const MAX_UPSTREAM_BODY = 16_384;

function upstreamBody(text: string): unknown {
  if (!text) return undefined;
  if (text.length <= MAX_UPSTREAM_BODY) {
    try {
      return JSON.parse(text) as unknown;
    } catch {
      // Plain-text failure.
    }
  }
  return text.slice(0, MAX_UPSTREAM_BODY);
}

/** The query parameters a `Link: <…>; rel="next"` header names for the next page. */
export function linkPagination(
  header: string | null,
  url: string,
  metadata: ToolRuntimeMetadata,
  secretKeys: ReadonlySet<string> = new Set()
): ResponsePagination | undefined {
  if (!header) return undefined;
  for (const link of header.split(/,(?=\s*<)/u)) {
    const match = /<([^>]*)>\s*;(.*)/u.exec(link);
    if (!match || !/\brel\s*=\s*"?(?:[^";]*\s)?next\b/iu.test(match[2]!)) continue;
    let target: URL;
    try {
      target = new URL(match[1]!, url);
    } catch {
      return undefined;
    }
    const next: Record<string, string> = {};
    for (const key of metadata.queryParameterKeys) {
      if (secretKeys.has(key)) continue;
      const value = target.searchParams.get(key);
      if (value !== null) next[metadata.argumentNames?.[`query:${key}`] ?? key] = value;
    }
    return { next };
  }
  return { next: null };
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return undefined;
  }

  const contentType = response.headers.get("content-type") ?? "";

  // Server-sent event bodies (streaming chat completions) must reach the
  // caller incrementally — hand back the raw byte stream instead of buffering.
  if (contentType.includes("text/event-stream")) {
    return response.body;
  }

  if (contentType.includes("json")) {
    return response.json();
  }

  if (
    contentType.startsWith("text/") ||
    contentType.includes("xml") ||
    contentType.includes("yaml")
  ) {
    return response.text();
  }

  const text = await response.text();
  return text ? text : undefined;
}

// ---------------------------------------------------------------------------
// Telemetry auto-initialization from UTDK_OTEL_EXPORTER env var
// ---------------------------------------------------------------------------

let _telemetryInitialized = false;

async function ensureTelemetryInit(): Promise<void> {
  if (_telemetryInitialized) return;
  _telemetryInitialized = true;

  try {
    const exporter: string | undefined =
      typeof process !== "undefined" && process.env ? process.env["UTDK_OTEL_EXPORTER"] : undefined;

    if (exporter === "otlp" || exporter === "console") {
      await configureTelemetry({ enabled: true, exporter: exporter as TelemetryExporter });
    }
    // "noop" or absent env var: telemetry stays disabled (default)
  } catch {
    // Silently ignore any errors reading env or configuring telemetry
  }
}

// ---------------------------------------------------------------------------
// HTTP execution with telemetry
// ---------------------------------------------------------------------------

function setHeader(headers: Record<string, string>, key: string, value: string): void {
  const lower = key.toLowerCase();
  for (const existing of Object.keys(headers)) {
    if (existing !== key && existing.toLowerCase() === lower) delete headers[existing];
  }
  headers[key] = value;
}

function hasHeader(headers: Record<string, string>, key: string): boolean {
  const lower = key.toLowerCase();
  return Object.keys(headers).some((existing) => existing.toLowerCase() === lower);
}

function basicCredentials(value: string): string {
  let binary = "";
  for (const byte of new TextEncoder().encode(value)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function applyCredentials(
  auth: ProviderAuth | undefined,
  credentials: Record<string, string> | undefined,
  headers: Record<string, string>,
  query: Array<[string, string]>
): void {
  if (!auth || !credentials) return;
  if (auth.kind === "basic") {
    const [user, pass] = auth.fields.map((field) => credentials[field.id]);
    if (user !== undefined)
      setHeader(headers, "Authorization", `Basic ${basicCredentials(`${user}:${pass ?? ""}`)}`);
    return;
  }
  for (const field of auth.fields) {
    const value = credentials[field.id];
    if (value === undefined) continue;
    const rendered = `${field.prefix ?? ""}${value}`;
    if (field.in === "path" || field.in === "signature") continue;
    if (field.in === "query") query.push([field.name, rendered]);
    else setHeader(headers, field.name, rendered);
  }
}

/** Drops a field's prefix from values the API expects bare. */
function omitPrefix(auth: ProviderAuth | undefined, headers: Record<string, string>): void {
  for (const field of auth?.fields ?? []) {
    const prefix = field.prefix;
    if (field.in !== "header" || !prefix || !field.omitPrefixFor?.length) continue;
    for (const [key, sent] of Object.entries(headers)) {
      if (key.toLowerCase() !== field.name.toLowerCase()) continue;
      if (sent.slice(0, prefix.length).toLowerCase() !== prefix.toLowerCase()) continue;
      const value = sent.slice(prefix.length);
      if (field.omitPrefixFor.some((start) => value.startsWith(start))) headers[key] = value;
    }
  }
}

function operationBaseUrl(metadata: ToolRuntimeMetadata, hostValues: Record<string, string>) {
  if (!metadata.baseUrl) return undefined;
  const values = { ...hostValues };
  for (const [param, table] of Object.entries(metadata.hostParamValues ?? {})) {
    const value = hostValues[param] ?? "";
    // Falling back to the default host would send credentials to another region.
    if (!hasOwn(table, value)) {
      throw new ToolCallError(
        toolError(
          "invalid_argument",
          `${metadata.accessPath.join(".")} is not available for ${param} "${value}". Supported: ${Object.keys(table).join(", ")}`
        )
      );
    }
    values[param] = table[value]!;
  }
  return fillPlaceholders(metadata.baseUrl, values, encodeHostParam);
}

/** The request URL without the credential values it carries in the query or path. */
function redactUrl(
  url: string,
  resolved: ResolvedClientOptions,
  hasCredentialQuery: boolean
): string {
  let safe = hasCredentialQuery ? url.split("?")[0]! : url;
  for (const field of resolved.options.transport?.auth?.fields ?? []) {
    if (field.in !== "path") continue;
    const value = resolved.hostValues[field.name];
    if (value) safe = safe.split(encodeHostParam(value)).join("REDACTED");
  }
  return safe;
}

async function executeRequest(
  metadata: ToolRuntimeMetadata,
  resolved: ResolvedClientOptions,
  input: Record<string, unknown>,
  overrides?: ToolTransportOverrides,
  context?: ProviderCallContext
): Promise<unknown> {
  await ensureTelemetryInit();

  const { options } = resolved;
  const provider = options.name;
  const operation = metadata.accessPath.join(".");

  return withSpan({ provider, operation, spanName: "utdk.request" }, async (span) => {
    const assembled = assembleRequest(metadata, input, overrides);
    const request = metadata.graphql
      ? graphqlRequest(metadata.graphql, metadata, assembled)
      : assembled;
    const auth = options.transport?.auth;
    const requestHeaders: Record<string, string> = {};
    for (const source of [auth?.defaultHeaders, metadata.headerDefaults, options.headers]) {
      for (const [key, value] of Object.entries(source ?? {}))
        setHeader(requestHeaders, key, value);
    }
    const protectedHeaders = new Set([
      "authorization",
      ...(auth?.fields ?? []).filter((f) => f.in === "header").map((f) => f.name.toLowerCase()),
    ]);
    const ownHeaders = new Set(Object.keys(options.headers ?? {}).map((key) => key.toLowerCase()));
    for (const [key, value] of Object.entries(request.headers)) {
      if (value === undefined || value === null) continue;
      const lower = key.toLowerCase();
      // Call arguments never replace the credentials the client was built with.
      if (ownHeaders.has(lower) && protectedHeaders.has(lower)) continue;
      setHeader(requestHeaders, key, simpleValue(value));
    }
    if (request.cookies) {
      setHeader(
        requestHeaders,
        "Cookie",
        Object.entries(request.cookies)
          .map(([key, value]) => `${key}=${simpleValue(value, encodeURIComponent)}`)
          .join("; ")
      );
    }
    const credentialQuery: Array<[string, string]> = [];
    applyCredentials(auth, options.credentials, requestHeaders, credentialQuery);

    if (options.auth) {
      await options.auth.authenticate(requestHeaders);
    }
    omitPrefix(auth, requestHeaders);

    const body = toBodyInit(request.body, metadata);

    if (body instanceof FormData) {
      // fetch adds the multipart boundary.
      for (const key of Object.keys(requestHeaders))
        if (key.toLowerCase() === "content-type") delete requestHeaders[key];
    } else if (metadata.graphql && !hasHeader(requestHeaders, "content-type")) {
      requestHeaders["Content-Type"] = "application/json";
    } else if (
      body !== undefined &&
      metadata.contentType &&
      !hasHeader(requestHeaders, "content-type")
    ) {
      requestHeaders["Content-Type"] = metadata.contentType;
    }

    const routeTemplate = metadata.routeTemplate.includes("{")
      ? metadata.routeTemplate.replace(/\{([^}]+)\}/gu, (match, key: string) =>
          !metadata.pathParameterKeys.includes(key) && hasOwn(resolved.hostValues, key)
            ? encodeHostParam(resolved.hostValues[key]!)
            : match
        )
      : metadata.routeTemplate;

    const operationBase =
      resolved.baseUrlOverridden ? undefined : operationBaseUrl(metadata, resolved.hostValues);
    const url = buildUrl(
      operationBase ?? resolved.baseUrl,
      routeTemplate,
      request,
      metadata,
      operationBase
        ? (resolved.specBaseUrl ?? resolved.baseUrl)
        : resolved.baseUrlOverridden
          ? resolved.specBaseUrl
          : undefined,
      credentialQuery
    );

    // Set UTDK-specific span attributes
    span.setAttribute("utdk.provider", provider);
    span.setAttribute("utdk.operation", operation);
    span.setAttribute("http.method", metadata.method);
    span.setAttribute("http.url", redactUrl(url, resolved, credentialQuery.length > 0));

    // Propagate W3C trace context (traceparent / tracestate) into outgoing headers
    injectTraceContext(requestHeaders);

    const abortSignal = (context?.signal as AbortSignal | undefined) ?? options.signal;
    const response = await fetch(url, {
      body,
      headers: requestHeaders,
      method: metadata.method,
      ...(abortSignal ? { signal: abortSignal } : {}),
    });

    span.setAttribute("http.status_code", response.status);

    if (!response.ok) {
      const errorBody = await response.text();
      const message = `Request failed: ${response.status} ${response.statusText}${errorBody ? `\n${errorBody}` : ""}`;
      span.setAttribute("error.message", message);
      const error = upstreamToolError(response.status, message, upstreamBody(errorBody));
      const retryAfterMs = parseRetryAfter(response.headers.get("retry-after"));
      throw new ToolCallError(retryAfterMs === undefined ? error : { ...error, retryAfterMs });
    }

    if (context?.onPagination) {
      const secretKeys = new Set(credentialQuery.map(([key]) => key));
      for (const field of auth?.fields ?? []) if (field.in === "query") secretKeys.add(field.name);
      const pagination = linkPagination(response.headers.get("link"), url, metadata, secretKeys);
      if (pagination) context.onPagination(pagination);
    }

    const result = await parseResponse(response);
    if (!metadata.graphql) return result;
    try {
      return graphqlResult(metadata.graphql, response.status, result);
    } catch (error) {
      span.setAttribute("error.message", (error as Error).message);
      throw error;
    }
  });
}

function setPath(target: Record<string, unknown>, path: string[], entry: unknown): void {
  let current = target;
  for (let i = 0; i < path.length - 1; i += 1) {
    const segment = path[i]!;
    const next = current[segment];
    if (isRecord(next)) {
      current = next;
    } else {
      const child: Record<string, unknown> = {};
      current[segment] = child;
      current = child;
    }
  }
  const leaf = path[path.length - 1];
  if (leaf) current[leaf] = entry;
}

function buildClientFromMethods<TClient extends object>(
  methods: ToolRuntimeMetadata[],
  resolved: ResolvedClientOptions
): TClient {
  const value: Record<string, unknown> = {};

  for (const metadata of methods) {
    const acceptsInput = methodAcceptsInput(metadata);
    setPath(
      value,
      metadata.accessPath,
      async (firstArg?: Record<string, unknown>, secondArg?: ToolTransportOverrides) =>
        executeRequest(
          metadata,
          resolved,
          acceptsInput && isRecord(firstArg) ? firstArg : {},
          acceptsInput
            ? secondArg
            : isRecord(secondArg)
              ? secondArg
              : isRecord(firstArg)
                ? (firstArg as ToolTransportOverrides)
                : undefined
        )
    );
  }

  return value as TClient;
}

async function resolveClientOptions(
  options: CreateClientOptions
): Promise<{ resolved: ResolvedClientOptions; methods: ToolRuntimeMetadata[] }> {
  let methods = Object.values(options.toolMetadata ?? {});
  const hostValues: Record<string, string> = { ...options.transport?.hostDefaults };
  for (const param of options.transport?.auth?.hostParams ?? []) {
    const value = options.credentials?.[param];
    if (value !== undefined) hostValues[param] = value;
  }
  Object.assign(hostValues, options.hostParams);
  for (const field of options.transport?.auth?.fields ?? []) {
    if (field.in !== "path") continue;
    const value = options.credentials?.[field.id];
    if (value !== undefined) hostValues[field.name] = `${field.prefix ?? ""}${value}`;
    // Only the credential may set a secret path segment.
    else if (options.transport?.hostDefaults?.[field.name] !== undefined)
      hostValues[field.name] = options.transport.hostDefaults[field.name]!;
    else delete hostValues[field.name];
  }

  if (options.transport) {
    const template = options.transport.baseUrl ?? "https://example.com";
    const specBaseUrl = fillPlaceholders(template, hostValues, encodeHostParam);
    return {
      methods,
      resolved: {
        options,
        baseUrl: options.baseUrl
          ? fillPlaceholders(options.baseUrl, hostValues, encodeHostParam)
          : specBaseUrl,
        specBaseUrl,
        hostValues,
        baseUrlOverridden: Boolean(options.baseUrl),
      },
    };
  }

  const source = options.openApiDocument;
  const document = typeof source === "function" ? await source() : source;
  if (methods.length === 0 && document) methods = Object.values(deriveMetadata(document));
  const specBaseUrl = getFallbackBaseUrl(document);
  return {
    methods,
    resolved: {
      options,
      baseUrl: options.baseUrl ?? specBaseUrl,
      specBaseUrl,
      hostValues,
      baseUrlOverridden: Boolean(options.baseUrl),
    },
  };
}

export async function createClient<TClient extends object>(
  options: CreateClientOptions
): Promise<TClient> {
  const { resolved, methods } = await resolveClientOptions(options);
  return buildClientFromMethods<TClient>(methods, resolved);
}

const operationIndexes = new WeakMap<ToolRuntimeMetadataMap, Map<string, ToolRuntimeMetadata>>();

function operationIndex(toolMetadata: ToolRuntimeMetadataMap): Map<string, ToolRuntimeMetadata> {
  let index = operationIndexes.get(toolMetadata);
  if (!index) {
    index = new Map(
      Object.values(toolMetadata).map((metadata) => [metadata.accessPath.join("."), metadata])
    );
    operationIndexes.set(toolMetadata, index);
  }
  return index;
}

/**
 * The default export of a generated provider: a `ProviderDefinition` that
 * also forwards operation calls to the provider's lazy default client.
 */
export function createProviderModule<TClient extends object>(config: {
  name: string;
  transport: ProviderTransport;
  toolMetadata: ToolRuntimeMetadataMap;
  legacyClient: TClient;
  loadManifest: () => Promise<ProviderManifest>;
}): TClient & ProviderDefinition {
  // A root operation named `auth` keeps the name on the legacy client.
  const authIsOperation = Object.values(config.toolMetadata).some(
    (m) => m.accessPath[0] === "auth"
  );
  const definition = defineProvider({
    namespace: config.name,
    ...(authIsOperation ? {} : { auth: config.transport.auth ?? { kind: "none", fields: [] } }),
    manifest: () => config.loadManifest(),
    createClient: async (clientOptions: ProviderClientOptions = {}) => {
      const { resolved } = await resolveClientOptions({
        name: config.name,
        transport: config.transport,
        toolMetadata: {},
        ...clientOptions,
      });
      const index = operationIndex(config.toolMetadata);
      return {
        async call(operation, args, context) {
          const metadata = index.get(operation);
          if (!metadata)
            throw new ToolCallError(
              toolError("not_found", `Unknown operation "${operation}" on provider "${config.name}"`)
            );
          const input = args ?? {};
          return methodAcceptsInput(metadata)
            ? executeRequest(metadata, resolved, input, undefined, context)
            : executeRequest(metadata, resolved, {}, input, context);
        },
      };
    },
  });
  return new Proxy(definition, {
    get(target, property, receiver) {
      if (Object.prototype.hasOwnProperty.call(target, property))
        return Reflect.get(target, property, receiver);
      return Reflect.get(config.legacyClient, property);
    },
  }) as unknown as TClient & ProviderDefinition;
}

function getPathValue(value: unknown, path: readonly PropertyKey[]): unknown {
  return path.reduce<unknown>((current, key) => {
    if (!current || (typeof current !== "object" && typeof current !== "function")) {
      return undefined;
    }

    return Reflect.get(current, key);
  }, value);
}

export function createLazyClient<TClient extends object>(factory: () => Promise<TClient>): TClient {
  let clientPromise: Promise<TClient> | undefined;

  function loadClient(): Promise<TClient> {
    clientPromise ??= factory();
    return clientPromise;
  }

  function createProxy(path: readonly PropertyKey[]): unknown {
    return new Proxy(function lazyClientMethod() {}, {
      get(_target, property) {
        if (property === "then") {
          return undefined;
        }

        return createProxy([...path, property]);
      },
      apply(_target, _thisArg, args) {
        return loadClient().then((client) => {
          const value = getPathValue(client, path);

          if (typeof value !== "function") {
            throw new Error(`Lazy client target ${path.map(String).join(".")} is not callable.`);
          }

          return value(...args);
        });
      },
    });
  }

  return createProxy([]) as TClient;
}
