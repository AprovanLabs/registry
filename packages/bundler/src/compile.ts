import {
  assertProviderManifest,
  type AuthField,
  type JsonSchema,
  type ProviderAuth,
  type ProviderManifest,
  type ToolDescriptor,
} from "@utdk/protocol";
import { buildClientToolMap, type ClientToolDefinition, type ToolRuntimeMetadata } from "./client-api.js";
import { compileOAuth } from "./oauth.js";
import { extractResponse } from "./openapi.js";
import { detectOperationPaginationHint } from "./pagination.js";
import {
  getProviderAuthOptions,
  getPrimaryProviderAuthOption,
  type RegistryProvider,
} from "./provider.js";
import { deref, isObject, listSpecOperations, type SpecOperation } from "./spec.js";
import type { ProviderConfig } from "./provider-config.js";
import type { OpenAPIV3 } from "openapi-types";

/** Runtime transport facts baked into each generated provider module. */
export type ProviderTransport = {
  /** Base URL template, possibly with `{hostParam}` placeholders. */
  baseUrl?: string;
  hostDefaults?: Record<string, string>;
  auth?: ProviderAuth;
};

export type CompiledProvider = {
  tools: SpecOperation[];
  clientToolMap: Map<string, ClientToolDefinition>;
  transport: ProviderTransport;
  manifest: ProviderManifest;
};

const PLACEHOLDER_RE = /\{([^}]+)\}/gu;

function placeholders(template: string): string[] {
  return [...new Set([...template.matchAll(PLACEHOLDER_RE)].map((match) => match[1]!))];
}

export function fillHostParams(template: string, values: Record<string, string>): string {
  return template.replace(PLACEHOLDER_RE, (match, name: string) => values[name] ?? match);
}

function absolute(url: string): URL | undefined {
  if (!/^https?:\/\/[^/]+/u.test(url)) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.hostname && !/[{}]|%7B/iu.test(parsed.href) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function specOrigin(provider: Pick<RegistryProvider, "url" | "provenance">): string | undefined {
  for (const candidate of [provider.url, provider.provenance?.originSpecUrl]) {
    const parsed = candidate ? absolute(candidate) : undefined;
    if (parsed && !/(^|\.)(apis\.guru|githubusercontent\.com|github\.com)$/u.test(parsed.hostname))
      return parsed.origin;
  }
  return undefined;
}

function resolveServerTemplate(
  server: OpenAPIV3.ServerObject | undefined,
  provider: Pick<RegistryProvider, "url" | "provenance">
): string | undefined {
  const url = typeof server?.url === "string" ? server.url.trim() : "";
  if (!url) return undefined;
  if (/^[a-z]+:\/\//iu.test(url) || url.startsWith("{")) return url;
  const origin = specOrigin(provider);
  if (!origin) return undefined;
  return url.startsWith("//")
    ? `https:${url}`
    : `${origin}${url.startsWith("/") ? url : `/${url}`}`;
}

function serverDefaults(server: OpenAPIV3.ServerObject | undefined): Record<string, string> {
  return Object.fromEntries(
    Object.entries(server?.variables ?? {})
      .filter(([, v]) => typeof v?.default === "string" || typeof v?.default === "number")
      .map(([k, v]) => [k, String(v.default)])
  );
}

function pathOf(url: string): string {
  const rest = url.replace(/^[a-z]+:\/\/[^/]*/iu, "");
  return rest.replace(/[?#].*$/u, "").replace(/\/+$/u, "");
}

const bearer = (prefix = "Bearer "): AuthField => ({
  id: "token",
  label: "Token",
  in: "header",
  name: "Authorization",
  prefix,
});

function camel(name: string): string {
  const [first = "value", ...rest] = name.split(/[^A-Za-z0-9]+/u).filter(Boolean);
  return (
    first.toLowerCase() +
    rest.map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join("")
  );
}

function keyField(name: string, location: string, prefix = ""): AuthField {
  return {
    id: camel(name),
    label: name,
    in: location === "query" ? "query" : "header",
    name,
    ...(prefix ? { prefix } : {}),
  };
}

function basicAuth(): Pick<ProviderAuth, "kind" | "fields"> {
  return {
    kind: "basic",
    fields: [
      { id: "username", label: "Username", in: "header", name: "Authorization", prefix: "Basic " },
      { id: "password", label: "Password", in: "header", name: "Authorization", prefix: "Basic " },
    ],
  };
}

function registryAuth(
  provider: Pick<RegistryProvider, "options">
): Pick<ProviderAuth, "kind" | "fields"> | undefined {
  const primary = getPrimaryProviderAuthOption(provider.options);
  if (!primary) return undefined;
  switch (primary.auth_type) {
    case "basic":
      return basicAuth();
    case "oauth2":
      return { kind: "oauth2", fields: [bearer()] };
    case "api_key": {
      const fields = getProviderAuthOptions(provider.options)
        .filter((o) => o.auth_type === "api_key" && typeof o.var_name === "string")
        .map((o) => {
          const prefix = typeof o.api_key === "string" ? (o.api_key.split("${")[0] ?? "") : "";
          return keyField(String(o.var_name), String(o.location ?? "header"), prefix);
        });
      if (fields.length === 0) return undefined;
      if (fields.length > 1) return { kind: "fields", fields };
      const [field] = fields as [AuthField];
      if (
        field.name.toLowerCase() === "authorization" &&
        field.prefix?.toLowerCase() === "bearer "
      ) {
        return { kind: "bearer", fields: [bearer()] };
      }
      return { kind: "api_key", fields: [field] };
    }
    default:
      return undefined;
  }
}

function specAuth(document: OpenAPIV3.Document): Pick<ProviderAuth, "kind" | "fields"> {
  const schemes = document.components?.securitySchemes ?? {};
  const requirement = document.security?.find((r) => Object.keys(r).length > 0);
  const ids = requirement ? Object.keys(requirement) : Object.keys(schemes);
  const resolved = ids
    .map((id) => deref<OpenAPIV3.SecuritySchemeObject>(document, schemes[id]))
    .filter((s): s is OpenAPIV3.SecuritySchemeObject => Boolean(s));
  if (requirement && resolved.length > 1 && resolved.every((s) => s.type === "apiKey")) {
    return {
      kind: "fields",
      fields: resolved.map((s) =>
        keyField(
          (s as OpenAPIV3.ApiKeySecurityScheme).name,
          (s as OpenAPIV3.ApiKeySecurityScheme).in
        )
      ),
    };
  }
  for (const scheme of resolved) {
    if (scheme.type === "http") {
      const kind = scheme.scheme?.toLowerCase();
      if (kind === "basic") return basicAuth();
      return { kind: "bearer", fields: [bearer()] };
    }
    if (scheme.type === "apiKey")
      return { kind: "api_key", fields: [keyField(scheme.name, scheme.in)] };
    if (scheme.type === "oauth2" || scheme.type === "openIdConnect")
      return { kind: "oauth2", fields: [bearer()] };
  }
  return { kind: "none", fields: [] };
}

function oneLine(text: string): string {
  return text.replace(/\s+/gu, " ").trim();
}

function summarize(tool: SpecOperation, operation: string): string {
  const source = oneLine(tool.operation.summary || "");
  if (source) return source;
  const description = oneLine(
    (tool.operation.description ?? tool.description ?? "").replace(/<[^>]+>/gu, " ")
  );
  if (description) {
    const sentence = description.split(/(?<=[.!?])\s/u)[0] ?? description;
    return sentence.length > 200 ? `${sentence.slice(0, 197)}...` : sentence;
  }
  return `${tool.method} ${tool.path}` || operation;
}

const SCHEMA_KEYS = [
  "type",
  "format",
  "enum",
  "const",
  "required",
  "description",
  "default",
  "nullable",
];

const schemaParts = (schema: JsonSchema, key: "allOf" | "anyOf" | "oneOf"): JsonSchema[] => {
  const parts = schema[key];
  return Array.isArray(parts) ? parts.filter(isObject) : [];
};
const declaredProps = (schema: JsonSchema): Record<string, unknown> =>
  isObject(schema.properties) ? schema.properties : {};
const requiredProps = (schema: JsonSchema): string[] =>
  Array.isArray(schema.required) ? schema.required.map(String) : [];
const MERGEABLE_KEYS = new Set([
  "type",
  "description",
  "properties",
  "required",
  "additionalProperties",
]);

/**
 * Some specs write `additionalProperties: false` alongside a composition whose
 * parts require properties that flag forbids. Read literally, no value is
 * valid, so the closure moves to where the composition can honor it. Schemas
 * that some value can satisfy are left alone.
 */
function reconcileClosedComposition(schema: JsonSchema): JsonSchema {
  const forbids = (owner: JsonSchema, other: JsonSchema) =>
    owner.additionalProperties === false &&
    [...requiredProps(other), ...schemaParts(other, "allOf").flatMap(requiredProps)].some(
      (name) => !Object.hasOwn(declaredProps(owner), name)
    );

  for (const key of ["oneOf", "anyOf"] as const) {
    const options = schemaParts(schema, key);
    if (!options.length || !options.every((option) => forbids(schema, option))) continue;
    delete schema.additionalProperties;
    if (Object.keys(declaredProps(schema)).length) continue;
    for (const option of options) {
      if (option.additionalProperties === undefined && isObject(option.properties))
        option.additionalProperties = false;
    }
  }

  const parts = schemaParts(schema, "allOf");
  const all = [schema, ...parts];
  if (!parts.length || !all.some((a) => all.some((b) => a !== b && forbids(a, b)))) return schema;
  const mergeable =
    parts.every((part) => Object.keys(part).every((key) => MERGEABLE_KEYS.has(key))) &&
    all.every(
      (part) =>
        (part.type === undefined || part.type === "object") &&
        (part.additionalProperties === undefined || part.additionalProperties === false)
    );
  if (!mergeable) {
    // Shapes that can't be merged safely only lose the conflicting closure.
    const conflicting = all.filter((a) => all.some((b) => a !== b && forbids(a, b)));
    for (const part of conflicting) delete part.additionalProperties;
    return schema;
  }
  const properties: Record<string, unknown> = { ...declaredProps(schema) };
  for (const part of parts) {
    for (const [name, value] of Object.entries(declaredProps(part))) {
      const current = properties[name];
      properties[name] =
        current === undefined || JSON.stringify(current) === JSON.stringify(value)
          ? value
          : { allOf: [current, value] };
    }
  }
  const { allOf: _allOf, ...rest } = schema;
  return {
    type: "object",
    ...rest,
    required: [...new Set(all.flatMap(requiredProps))],
    properties,
    additionalProperties: false,
  };
}

/**
 * Copies a schema into a self-contained JSON Schema. Refs are expanded within a
 * fixed depth and node budget so large, cyclic models stay bounded.
 */
function compactSchema(
  document: OpenAPIV3.Document,
  source: unknown,
  maxDepth: number,
  budgetNodes: number,
  describe = true,
  repairCompositions = false
): JsonSchema {
  let budget = budgetNodes;
  const visit = (raw: unknown, depth: number, refs: Set<string>): JsonSchema => {
    let node = raw;
    let seen = refs;
    if (isObject(node) && typeof node.$ref === "string") {
      const ref = node.$ref;
      const target = deref<JsonSchema>(document, node);
      if (!target) return {};
      if (refs.has(ref) || depth >= maxDepth) {
        return { type: target.type ?? (target.items ? "array" : "object") };
      }
      seen = new Set(refs).add(ref);
      node = target;
    }
    if (!isObject(node)) return {};
    budget -= 1;
    const out: JsonSchema = {};
    for (const key of SCHEMA_KEYS) {
      const value = node[key];
      if (value === undefined) continue;
      if (key === "description" && (depth !== 1 || !describe || typeof value !== "string"))
        continue;
      out[key] = key === "description" ? String(value).slice(0, 300) : value;
    }
    if (out.nullable === true && typeof out.type === "string") out.type = [out.type, "null"];
    delete out.nullable;
    if (depth >= maxDepth || budget <= 0) {
      delete out.required;
      if (!out.type && node.properties) out.type = "object";
      return out;
    }
    if (isObject(node.properties)) {
      out.properties = Object.fromEntries(
        Object.entries(node.properties).map(([k, v]) => [k, visit(v, depth + 1, seen)])
      );
      if (!out.type) out.type = "object";
    }
    if (Array.isArray(node.items))
      out.prefixItems = node.items.map((v) => visit(v, depth + 1, seen));
    else if (isObject(node.items)) out.items = visit(node.items, depth + 1, seen);
    if (typeof node.additionalProperties === "boolean")
      out.additionalProperties = node.additionalProperties;
    else if (isObject(node.additionalProperties))
      out.additionalProperties = visit(node.additionalProperties, depth + 1, seen);
    for (const key of ["allOf", "anyOf", "oneOf"] as const) {
      if (Array.isArray(node[key]))
        out[key] = node[key].map((v: unknown) => visit(v, depth + 1, seen));
    }
    return repairCompositions ? reconcileClosedComposition(out) : out;
  };
  return visit(source, 0, new Set());
}

function buildDescriptor(
  document: OpenAPIV3.Document,
  namespace: string,
  tool: SpecOperation,
  definition: ClientToolDefinition,
  config: ProviderConfig
): ToolDescriptor {
  const operation = definition.accessPath.join(".");
  const summary = summarize(tool, operation);
  const description = tool.operation.description?.trim();
  let response = extractResponse(document, tool.operation, { dereference: false });
  if (response.kind === "streaming") {
    // Operations that answer with JSON unless asked to stream keep their output schema.
    for (const code of Object.keys(tool.operation.responses ?? {})
      .filter((c) => c.startsWith("2"))
      .sort()) {
      const content =
        deref<OpenAPIV3.ResponseObject>(document, tool.operation.responses![code])?.content ?? {};
      const json = Object.keys(content).find(
        (t) => /\bjson/.test(t) && !t.includes("ndjson") && content[t]?.schema
      );
      if (json) {
        const schema = content[json]!.schema!;
        response = { kind: "schema", schema, rawSchema: schema };
        break;
      }
    }
  }
  let pagination =
    config.pagination?.[tool.operationId] ??
    (tool.method === "GET" || tool.method === "POST"
      ? detectOperationPaginationHint(tool.operation, document, tool.pathItem.parameters)
      : undefined);
  if (
    pagination &&
    !config.pagination?.[tool.operationId] &&
    tool.method === "POST" &&
    !pagination.cursorParam &&
    !pagination.offsetParam &&
    !pagination.pageParam
  ) {
    pagination = undefined;
  }
  const fallback = config.pagination?.["*"];
  if (
    pagination &&
    fallback &&
    !config.pagination?.[tool.operationId] &&
    fallback.type === pagination.type
  ) {
    pagination = { ...pagination, ...fallback };
  }
  if (pagination) {
    const aliases = definition.runtimeMetadata.argumentNames ?? {};
    pagination = { ...pagination };
    for (const key of ["cursorParam", "offsetParam", "pageParam", "limitParam"] as const) {
      const value = pagination[key];
      if (value && aliases[`query:${value}`]) pagination[key] = aliases[`query:${value}`];
    }
  }
  const outputSchema = response.kind === "schema" ? compactSchema(document, response.rawSchema, 2, 80, false) : undefined;
  const fields = outputSchema?.properties;
  if (isObject(fields)) {
    for (const name of config.nullableOutputs ?? []) {
      const field = fields[name];
      if (isObject(field) && typeof field.type === "string") {
        field.type = [field.type, "null"];
        if (Array.isArray(field.enum) && !field.enum.includes(null)) field.enum = [...field.enum, null];
      }
    }
  }
  return {
    namespace,
    operation,
    summary,
    ...(description && oneLine(description) !== summary
      ? { description: description.slice(0, 1000) }
      : {}),
    effect: definition.runtimeMetadata.effect,
    inputSchema: definition.rawInputSchema
      ? compactSchema(document, definition.rawInputSchema, 3, 200, true, true)
      : { type: "object", properties: {} },
    ...(outputSchema ? { outputSchema } : {}),
    ...(response.kind === "streaming" ? { streaming: "response" as const } : {}),
    ...(pagination ? { pagination } : {}),
    ...(tool.operation.deprecated ? { deprecated: true } : {}),
  };
}

/** Compiles a normalized OpenAPI document into client metadata and a manifest. */
export function compileProvider(
  document: OpenAPIV3.Document,
  provider: Pick<RegistryProvider, "name" | "url" | "options" | "provenance">,
  config: ProviderConfig = {}
): CompiledProvider {
  const excluded = new Set(config.exclude ?? []);
  const tools = listSpecOperations(document, provider.name).filter(
    (tool) => !excluded.has(tool.operationId) && !excluded.has(`${tool.method} ${tool.path}`)
  );
  for (const action of config.actions ?? []) {
    if (!tools.some((tool) => action === tool.operationId || action === `${tool.method} ${tool.path}`)) {
      throw new Error(`${provider.name}: actions names unknown operation "${action}"`);
    }
  }

  const server = document.servers?.[0];
  const template = (config.baseUrl ?? resolveServerTemplate(server, provider))?.replace(
    /\/+$/u,
    ""
  );
  const defaults = { ...serverDefaults(server), ...config.hostParams };
  const hostParams = template ? placeholders(template) : [];
  const hostDefaults = Object.fromEntries(
    hostParams.filter((p) => defaults[p] !== undefined).map((p) => [p, defaults[p]!])
  );
  const credential = config.auth ?? registryAuth(provider) ?? specAuth(document);
  const pathFields = new Set(credential.fields.filter((f) => f.in === "path").map((f) => f.name));
  const basePathTemplate = template ? pathOf(template) : "";
  for (const name of pathFields) {
    if (!basePathTemplate.includes(`{${name}}`)) {
      throw new Error(`${provider.name}: path auth field "${name}" is not a placeholder in the base URL path`);
    }
  }
  const hosts = hostParams.filter((param) => !pathFields.has(param));
  const requiredHostParams = config.requiredHostParams ?? [];
  for (const param of requiredHostParams) {
    if (!hosts.includes(param)) {
      throw new Error(`${provider.name}: requiredHostParams names unknown host parameter "${param}"`);
    }
  }
  const auth: ProviderAuth = {
    ...credential,
    ...(config.defaultHeaders && Object.keys(config.defaultHeaders).length
      ? { defaultHeaders: config.defaultHeaders }
      : {}),
    ...(hosts.length ? { hostParams: hosts } : {}),
    ...(requiredHostParams.length ? { requiredHostParams } : {}),
  };
  const transport: ProviderTransport = {
    ...(template ? { baseUrl: template } : {}),
    ...(Object.keys(hostDefaults).length ? { hostDefaults } : {}),
    auth,
  };

  // Placeholders stay in route templates so the client can fill host parameters.
  const basePath = template ? pathOf(template) : "";
  const resolvedBase = template ? fillHostParams(template, hostDefaults) : undefined;

  const specDefaults = serverDefaults(server);
  const operationBaseUrl = (
    tool: SpecOperation
  ): Pick<ToolRuntimeMetadata, "baseUrl" | "hostParamValues"> | undefined => {
    const own = (tool.operation.servers ?? tool.pathItem.servers)?.[0];
    if (!own?.url) return undefined;
    const candidate = resolveServerTemplate(own, provider)?.replace(/\/+$/u, "");
    if (!candidate) return undefined;
    const ownDefaults = serverDefaults(own);
    // The same template can name another host through different defaults, so
    // compare filled-in URLs. A variable the operation leaves at the
    // provider's default stays configurable.
    const fixed: Record<string, string> = {};
    const values: Record<string, string> = {};
    const hostParamValues: Record<string, Record<string, string>> = {};
    for (const param of placeholders(candidate)) {
      const shared = hosts.includes(param) && hostDefaults[param] !== undefined;
      const mine = ownDefaults[param];
      if (shared && (mine === undefined || mine === hostDefaults[param] || mine === specDefaults[param])) {
        values[param] = hostDefaults[param]!;
        continue;
      }
      if (mine === undefined) continue;
      const mapped = shared ? config.operationHostParams?.[param]?.[mine] : undefined;
      if (mapped) {
        if (mapped[hostDefaults[param]!] === undefined) {
          throw new Error(
            `${provider.name}: operationHostParams.${param}["${mine}"] has no value for the default "${hostDefaults[param]}"`
          );
        }
        hostParamValues[param] = mapped;
        values[param] = mapped[hostDefaults[param]!]!;
        continue;
      }
      fixed[param] = mine;
      values[param] = mine;
    }
    const filled = fillHostParams(candidate, values);
    if (!absolute(filled) || filled === resolvedBase) return undefined;
    return {
      baseUrl: fillHostParams(candidate, fixed),
      ...(Object.keys(hostParamValues).length ? { hostParamValues } : {}),
    };
  };

  const clientToolMap = buildClientToolMap(document, tools, provider, {
    config,
    basePath,
    operationBaseUrl,
  });

  const oauth = compileOAuth(document, provider, auth, template, config.oauth);

  const manifest: ProviderManifest = {
    protocolVersion: 1,
    namespace: provider.name,
    title: document.info?.title?.trim() || provider.name,
    ...(document.info?.description?.trim()
      ? { description: document.info.description.trim().slice(0, 4000) }
      : {}),
    ...(document.info?.version ? { version: String(document.info.version) } : {}),
    ...(template ? { baseUrl: template } : {}),
    auth,
    ...(oauth ? { oauth } : {}),
    tools: tools.map((tool) =>
      buildDescriptor(document, provider.name, tool, clientToolMap.get(tool.name)!, config)
    ),
  };
  assertProviderManifest(manifest);
  return { tools, clientToolMap, transport, manifest };
}
