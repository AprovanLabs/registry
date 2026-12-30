import { effectFromHttpMethod, type ToolEffect } from "@utdk/protocol";
import { compileGraphqlOperation } from "./graphql-operation.js";
import { stripProviderToolName, type RegistryProvider } from "./provider.js";
import { schemaToTypeScriptType } from "./schema.js";
import { deref, getRefTarget as resolveRefTarget, isObject, type SpecOperation } from "./spec.js";
import type { ProviderConfig } from "./provider-config.js";
import type { OpenAPIV3 } from "openapi-types";

export type ParameterEncoding = {
  style?: string;
  explode?: boolean;
  /** Encode the value as JSON, e.g. for parameters declared with `content`. */
  contentType?: string;
  /** A path value that spans several segments keeps its slashes. */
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
  effect: ToolEffect;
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
  /** `location:name` → non-default serialization. */
  encodings?: Record<string, ParameterEncoding>;
  bodyEncodings?: Record<string, ParameterEncoding>;
  /** A fixed GraphQL document this operation sends to `routeTemplate`. */
  graphql?: GraphqlBinding;
  /** Operation-level server, when it differs from the provider's. May keep `{hostParam}` placeholders. */
  baseUrl?: string;
  /** Host parameter → the value its placeholder in `baseUrl` takes for each configured value. */
  hostParamValues?: Record<string, Record<string, string>>;
  /** Header values filled when the caller omits them. */
  headerDefaults?: Record<string, string>;
};

export type ClientToolDefinition = {
  accessPath: string[];
  hasInput: boolean;
  inputOptional?: boolean;
  hasOptions: boolean;
  inputSchema?: OpenAPIV3.SchemaObject;
  /**
   * Input object schema with property `$ref`s preserved, for rendering
   * signatures that reference named component types instead of inlining.
   */
  rawInputSchema?: OpenAPIV3.SchemaObject;
  inputType: string;
  optionsOptional: boolean;
  optionsType: string;
  runtimeMetadata: ToolRuntimeMetadata;
};

type ParameterLocation = "cookie" | "header" | "path" | "query";

type ParameterDefinition = {
  description?: string;
  location: ParameterLocation;
  name: string;
  required: boolean;
  schema: OpenAPIV3.SchemaObject;
  /** Original parameter schema with `$ref`s preserved. */
  rawSchema?: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;
  encoding?: ParameterEncoding;
};

type RequestDefinition = {
  bodyRequired: boolean;
  bodySchema?: OpenAPIV3.SchemaObject;
  /** Original request body content schema with `$ref`s preserved. */
  rawBodySchema?: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;
  parameters: ParameterDefinition[];
  contentType?: string;
  bodyEncodings?: Record<string, ParameterEncoding>;
};

type AdditionalProperties = OpenAPIV3.SchemaObject["additionalProperties"];

function isReferenceObject(value: unknown): value is OpenAPIV3.ReferenceObject {
  return Boolean(value && typeof value === "object" && "$ref" in value);
}

const getRefTarget = resolveRefTarget;

function resolveSchema(
  document: OpenAPIV3.Document,
  schema: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject | undefined,
  seen: Set<string> = new Set(),
): OpenAPIV3.SchemaObject | undefined {
  if (!schema) {
    return undefined;
  }

  if (isReferenceObject(schema)) {
    if (seen.has(schema.$ref)) {
      return { type: "object", additionalProperties: true };
    }

    const target = getRefTarget(document, schema.$ref);

    if (!target || typeof target !== "object") {
      return undefined;
    }

    const nextSeen = new Set(seen);
    nextSeen.add(schema.$ref);
    return resolveSchema(document, target as OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject, nextSeen);
  }

  const resolved: OpenAPIV3.SchemaObject = { ...schema };

  if (schema.properties) {
    resolved.properties = Object.fromEntries(
      Object.entries(schema.properties).map(([key, value]) => [key, resolveSchema(document, value, seen) ?? { type: "object" }]),
    );
  }

  const arraySchema = schema as OpenAPIV3.ArraySchemaObject;

  if (arraySchema.items) {
    (resolved as OpenAPIV3.ArraySchemaObject).items = (Array.isArray(arraySchema.items)
      ? arraySchema.items.map((item) => resolveSchema(document, item, seen) ?? { type: "object" })
      : (resolveSchema(document, arraySchema.items, seen) ?? { type: "object" })) as OpenAPIV3.ReferenceObject | OpenAPIV3.SchemaObject;
  }

  if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
    resolved.additionalProperties = resolveSchema(document, schema.additionalProperties, seen);
  }

  if (schema.allOf) {
    resolved.allOf = schema.allOf
      .map((item) => resolveSchema(document, item, seen))
      .filter((item): item is OpenAPIV3.SchemaObject => Boolean(item));
  }

  if (schema.anyOf) {
    resolved.anyOf = schema.anyOf
      .map((item) => resolveSchema(document, item, seen))
      .filter((item): item is OpenAPIV3.SchemaObject => Boolean(item));
  }

  if (schema.oneOf) {
    resolved.oneOf = schema.oneOf
      .map((item) => resolveSchema(document, item, seen))
      .filter((item): item is OpenAPIV3.SchemaObject => Boolean(item));
  }

  return resolved;
}

/** Picks the request media type: JSON first, then form, multipart, and binary. */
export function selectMediaType(types: string[]): string | undefined {
  const valid = types.filter((type) => type.includes("/"));
  return (
    valid.find((type) => type === "application/json") ??
    valid.find((type) => /\bjson/.test(type)) ??
    valid.find((type) => type === "application/x-www-form-urlencoded") ??
    valid.find((type) => type === "multipart/form-data") ??
    valid.find((type) => type === "application/octet-stream") ??
    valid[0]
  );
}

function getPreferredContentEntry(
  content: Record<string, OpenAPIV3.MediaTypeObject> | undefined,
): OpenAPIV3.MediaTypeObject | undefined {
  if (!isObject(content)) {
    return undefined;
  }
  const mediaType = selectMediaType(Object.keys(content));
  return mediaType ? content[mediaType] : undefined;
}

/**
 * Follow top-level `$ref` chains without touching nested schemas, so property
 * and item refs stay intact for named-type rendering.
 */
function shallowResolveSchema(
  document: OpenAPIV3.Document,
  schema: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject | undefined,
): OpenAPIV3.SchemaObject | undefined {
  const seen = new Set<string>();
  let current = schema;

  while (current && isReferenceObject(current)) {
    if (seen.has(current.$ref)) {
      return undefined;
    }

    seen.add(current.$ref);
    const target = getRefTarget(document, current.$ref);

    if (!target || typeof target !== "object") {
      return undefined;
    }

    current = target as OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;
  }

  return current;
}

/**
 * Like `flattenObjectSchema`, but only resolves the top level (and `allOf`
 * member top levels) — property schemas keep their `$ref`s.
 */
function flattenRawObjectSchema(
  document: OpenAPIV3.Document,
  rawSchema: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject | undefined,
): {
  additionalProperties?: AdditionalProperties;
  properties: Record<string, OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject>;
  required: string[];
} | undefined {
  const schema = shallowResolveSchema(document, rawSchema);

  if (!schema || typeof schema !== "object") {
    return undefined;
  }

  const isObjectLike = schema.type === "object" || Boolean(schema.properties) || Boolean(schema.allOf);

  if (!isObjectLike || schema.anyOf || schema.oneOf) {
    return undefined;
  }

  const properties: Record<string, OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject> = {};
  const required = new Set<string>(Array.isArray(schema.required) ? schema.required : []);
  let additionalProperties = schema.additionalProperties;

  if (schema.properties) {
    Object.assign(properties, schema.properties);
  }

  for (const item of schema.allOf ?? []) {
    const flattenedItem = flattenRawObjectSchema(document, item);

    if (!flattenedItem) {
      return undefined;
    }

    Object.assign(properties, flattenedItem.properties);

    for (const key of flattenedItem.required) {
      required.add(key);
    }

    if (flattenedItem.additionalProperties !== undefined) {
      if (additionalProperties !== undefined) {
        return undefined;
      }

      additionalProperties = flattenedItem.additionalProperties;
    }
  }

  return Object.keys(properties).length > 0
    ? {
        ...(additionalProperties !== undefined ? { additionalProperties } : {}),
        properties,
        required: [...required],
      }
    : undefined;
}

function toObjectSchema(
  properties: Record<string, OpenAPIV3.SchemaObject>,
  required: string[] = [],
  additionalProperties?: AdditionalProperties,
): OpenAPIV3.SchemaObject {
  return {
    type: "object",
    ...(Object.keys(properties).length > 0 ? { properties } : {}),
    ...(required.length > 0 ? { required } : {}),
    ...(additionalProperties !== undefined ? { additionalProperties } : {}),
  };
}

function sanitizeIdentifier(name: string): string {
  return name.replace(/[^a-zA-Z0-9_]/g, "_").replace(/^[0-9]/, "_$&");
}

function splitIdentifierWords(name: string): string[] {
  return name
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function toCamelCase(name: string): string {
  const cleaned = splitIdentifierWords(name);

  if (cleaned.length === 0) {
    return "_";
  }

  const [first = "_", ...rest] = cleaned;
  return sanitizeIdentifier(
    first.toLowerCase() + rest.map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase()).join(""),
  );
}

function hasPathConflict(candidate: string[], usedPaths: Set<string>): boolean {
  const key = candidate.join(".");

  for (const usedPath of usedPaths) {
    if (usedPath === key || usedPath.startsWith(`${key}.`) || key.startsWith(`${usedPath}.`)) {
      return true;
    }
  }

  return false;
}

function createUniqueAccessPath(rawToolName: string, usedPaths: Set<string>, separator: string | RegExp = "/"): string[] {
  const normalizedSegments = rawToolName
    .split(separator)
    .filter(Boolean)
    .map(toCamelCase);
  const basePath = normalizedSegments.length > 0 ? normalizedSegments : [toCamelCase(rawToolName)];

  if (basePath.length > 1 && basePath.at(-1) === basePath.at(-2)) {
    basePath[basePath.length - 1] = "call";
  }

  const baseLeaf = basePath[basePath.length - 1] ?? "_";
  let accessPath = [...basePath];
  let suffix = 2;

  while (hasPathConflict(accessPath, usedPaths)) {
    accessPath = [...basePath.slice(0, -1), `${baseLeaf}_${suffix}`];
    suffix += 1;
  }

  usedPaths.add(accessPath.join("."));
  return accessPath;
}

const HEADER_NAME_RE = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/u;

function parameterEncoding(parameter: OpenAPIV3.ParameterObject): ParameterEncoding | undefined {
  const location = parameter.in;
  const defaultStyle = location === "query" || location === "cookie" ? "form" : "simple";
  if (location === "path" && ((parameter as { "x-multi-segment"?: unknown })["x-multi-segment"] === true || parameter.allowReserved === true)) {
    return { multiSegment: true };
  }
  if (!parameter.schema && parameter.content) {
    const contentType = selectMediaType(Object.keys(parameter.content));
    return contentType ? { contentType } : undefined;
  }
  const style = parameter.style ?? defaultStyle;
  const defaultExplode = style === "form";
  const explode = parameter.explode ?? defaultExplode;
  const encoding: ParameterEncoding = {};
  if (style !== defaultStyle) encoding.style = style;
  if (explode !== defaultExplode || (style !== defaultStyle && parameter.explode !== undefined)) encoding.explode = explode;
  return Object.keys(encoding).length > 0 ? encoding : undefined;
}

function readParameters(document: OpenAPIV3.Document, tool: SpecOperation): ParameterDefinition[] {
  const parameterMap = new Map<string, ParameterDefinition>();
  const parameterValues = [...(tool.pathItem.parameters ?? []), ...(tool.operation.parameters ?? [])];
  for (const parameterValue of parameterValues) {
    const parameter = deref<OpenAPIV3.ParameterObject>(document, parameterValue);
    if (!parameter?.name || !["cookie", "header", "path", "query"].includes(parameter.in)) continue;
    if (parameter.in === "header" && !HEADER_NAME_RE.test(parameter.name)) continue;
    const rawSchema = parameter.schema ?? getPreferredContentEntry(parameter.content)?.schema;
    const schema = resolveSchema(document, rawSchema) ?? { type: "string" };
    const encoding = parameterEncoding(parameter);
    parameterMap.set(`${parameter.in}:${parameter.name}`, {
      description: parameter.description,
      location: parameter.in as ParameterLocation,
      name: parameter.name,
      required: parameter.in === "path" ? true : Boolean(parameter.required),
      schema,
      rawSchema: rawSchema ?? schema,
      ...(encoding ? { encoding } : {}),
    });
  }
  for (const [, name] of tool.path.matchAll(/\{([^}]+)\}/gu)) {
    if (name && !parameterMap.has(`path:${name}`)) {
      parameterMap.set(`path:${name}`, {
        location: "path",
        name,
        required: true,
        schema: { type: "string" },
        rawSchema: { type: "string" },
      });
    }
  }
  return [...parameterMap.values()];
}

function buildRequestDefinition(
  document: OpenAPIV3.Document,
  tool: SpecOperation,
  correctedContentType?: string,
): RequestDefinition {
  const parameters = readParameters(document, tool);
  const requestBody = deref<OpenAPIV3.RequestBodyObject>(document, tool.operation.requestBody);
  const declared = isObject(requestBody?.content) ? selectMediaType(Object.keys(requestBody.content)) : undefined;
  const media = declared ? (requestBody?.content[correctedContentType ?? ""] ?? requestBody?.content[declared]) : undefined;
  const contentType = declared ? (correctedContentType ?? declared) : undefined;
  if (!requestBody || !contentType || !isObject(media)) {
    return { bodyRequired: false, parameters };
  }
  const rawBodySchema = (media.schema ?? { type: "string" }) as OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;
  const bodySchema = resolveSchema(document, rawBodySchema) ?? ({} as OpenAPIV3.SchemaObject);
  const bodyEncodings: Record<string, ParameterEncoding> = {};
  for (const [key, value] of Object.entries(media.encoding ?? {})) {
    if (!isObject(value)) continue;
    const encoding: ParameterEncoding = {
      ...(value.style ? { style: value.style } : {}),
      ...(value.explode !== undefined ? { explode: value.explode } : {}),
      ...(value.contentType ? { contentType: value.contentType } : {}),
    };
    if (Object.keys(encoding).length > 0) bodyEncodings[key] = encoding;
  }

  // Fetch refuses bodies on GET and HEAD, so their fields travel as query parameters.
  if (tool.method === "GET" || tool.method === "HEAD") {
    const flattened = flattenObjectSchema(bodySchema);
    const rawProperties = flattenRawObjectSchema(document, rawBodySchema)?.properties;
    const taken = new Set(parameters.filter((p) => p.location === "query").map((p) => p.name));
    for (const [name, schema] of Object.entries(flattened?.properties ?? {})) {
      if (taken.has(name)) continue;
      const encoding = bodyEncodings[name];
      parameters.push({
        location: "query",
        name,
        required: flattened!.required.includes(name),
        schema,
        rawSchema: rawProperties?.[name] ?? schema,
        ...(encoding ? { encoding } : {}),
      });
    }
    return { bodyRequired: false, parameters };
  }

  return {
    bodyRequired: Boolean(requestBody.required),
    bodySchema,
    rawBodySchema,
    contentType: contentType === "*/*"
      ? bodySchema.properties || bodySchema.type === "object" ? "application/json" : "application/octet-stream"
      : contentType,
    ...(Object.keys(bodyEncodings).length > 0 ? { bodyEncodings } : {}),
    parameters,
  };
}

function flattenObjectSchema(
  schema: OpenAPIV3.SchemaObject | undefined,
): {
  additionalProperties?: AdditionalProperties;
  properties: Record<string, OpenAPIV3.SchemaObject>;
  required: string[];
} | undefined {
  if (!schema || typeof schema !== "object") {
    return undefined;
  }

  const isObjectLike = schema.type === "object" || Boolean(schema.properties) || Boolean(schema.allOf);

  if (!isObjectLike) {
    return undefined;
  }

  if (schema.anyOf || schema.oneOf) {
    return undefined;
  }

  const properties: Record<string, OpenAPIV3.SchemaObject> = {};
  const required = new Set<string>(Array.isArray(schema.required) ? schema.required : []);
  let additionalProperties = schema.additionalProperties;

  if (schema.properties) {
    Object.assign(
      properties,
      Object.fromEntries(
        Object.entries(schema.properties).map(([key, value]) => [key, value as OpenAPIV3.SchemaObject]),
      ),
    );
  }

  for (const item of schema.allOf ?? []) {
    const flattenedItem = flattenObjectSchema(item as OpenAPIV3.SchemaObject);

    if (!flattenedItem) {
      return undefined;
    }

    Object.assign(properties, flattenedItem.properties);

    for (const key of flattenedItem.required) {
      required.add(key);
    }

    if (flattenedItem.additionalProperties !== undefined) {
      if (additionalProperties !== undefined) {
        return undefined;
      }

      additionalProperties = flattenedItem.additionalProperties;
    }
  }

  return Object.keys(properties).length > 0
    ? {
        ...(additionalProperties !== undefined ? { additionalProperties } : {}),
        properties,
        required: [...required],
      }
    : undefined;
}

function isStructuredMedia(contentType: string | undefined): boolean {
  if (!contentType) return true;
  return !/^(text|image|audio|video|message)\//u.test(contentType) && contentType !== "application/octet-stream";
}

function aliasFor(location: ParameterLocation, name: string, taken: Set<string>): string {
  const camel = toCamelCase(name);
  const base = `${location}${camel.charAt(0).toUpperCase()}${camel.slice(1)}`;
  let alias = base;
  for (let n = 2; taken.has(alias); n += 1) alias = `${base}${n}`;
  taken.add(alias);
  return alias;
}

function buildInputSchema(document: OpenAPIV3.Document, request: RequestDefinition): {
  hasInput: boolean;
  headerOnly: boolean;
  schema: OpenAPIV3.SchemaObject;
  rawSchema: OpenAPIV3.SchemaObject;
  runtimeMetadata: ToolRuntimeMetadata;
} {
  let flattenedBodySchema = isStructuredMedia(request.contentType) ? flattenObjectSchema(request.bodySchema) : undefined;
  if (flattenedBodySchema) {
    const writable = Object.entries(flattenedBodySchema.properties).filter(([, s]) => !s?.readOnly);
    flattenedBodySchema = writable.length === 0
      ? undefined
      : {
          ...flattenedBodySchema,
          properties: Object.fromEntries(writable),
          // Specs sometimes require fields they never declare. Only an open
          // object can carry such a field.
          required: flattenedBodySchema.required.filter((key) => {
            const property = flattenedBodySchema!.properties[key];
            return property ? !property.readOnly : Boolean(flattenedBodySchema!.additionalProperties);
          }),
        };
  }
  const bodyPropertySchemas = flattenedBodySchema?.properties;
  const bodyAdditionalProperties = flattenedBodySchema?.additionalProperties;
  const bodyPropertyKeys = bodyPropertySchemas ? Object.keys(bodyPropertySchemas) : [];
  const pathParameters = request.parameters.filter((parameter) => parameter.location === "path");
  const queryParameters = request.parameters.filter((parameter) => parameter.location === "query");
  const headerParameters = request.parameters.filter((parameter) => parameter.location === "header");
  const cookieParameters = request.parameters.filter((parameter) => parameter.location === "cookie");
  const bodyPropertyKeySet = new Set(bodyPropertyKeys);
  if (request.bodySchema && !bodyPropertySchemas) bodyPropertyKeySet.add("body");
  const pathConflictKeys = pathParameters
    .filter((parameter) => bodyPropertyKeySet.has(parameter.name))
    .map((parameter) => parameter.name);
  const queryConflictKeys = queryParameters
    .filter((parameter) => bodyPropertyKeySet.has(parameter.name))
    .map((parameter) => parameter.name);
  const properties: Record<string, OpenAPIV3.SchemaObject> = {};
  const rawProperties: Record<string, OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject> = {};
  const required = new Set<string>();

  if (bodyPropertySchemas) {
    Object.assign(properties, bodyPropertySchemas);

    const rawBodyProperties = flattenRawObjectSchema(document, request.rawBodySchema)?.properties;

    for (const key of bodyPropertyKeys) {
      rawProperties[key] = rawBodyProperties?.[key] ?? bodyPropertySchemas[key]!;
    }

    for (const key of flattenedBodySchema?.required ?? []) {
      required.add(key);
    }
  } else if (request.bodySchema) {
    properties.body = request.bodySchema;
    rawProperties.body = request.rawBodySchema ?? request.bodySchema;

    if (request.bodyRequired) {
      required.add("body");
    }
  }

  const ordered = [...pathParameters, ...queryParameters, ...headerParameters, ...cookieParameters];
  const taken = new Set([...Object.keys(properties), ...ordered.map((p) => p.name)]);
  const argumentNames: Record<string, string> = {};
  const encodings: Record<string, ParameterEncoding> = {};

  for (const parameter of ordered) {
    const id = `${parameter.location}:${parameter.name}`;
    const argument = Object.prototype.hasOwnProperty.call(properties, parameter.name)
      ? (argumentNames[id] = aliasFor(parameter.location, parameter.name, taken))
      : parameter.name;
    if (parameter.encoding) encodings[id] = parameter.encoding;

    properties[argument] = parameter.description
      ? { ...parameter.schema, description: parameter.description }
      : parameter.schema;

    const rawParameterSchema = parameter.rawSchema ?? parameter.schema;
    rawProperties[argument] =
      parameter.description && !isReferenceObject(rawParameterSchema)
        ? { ...rawParameterSchema, description: parameter.description }
        : rawParameterSchema;

    // Headers are often filled by the credential or provider defaults.
    if (parameter.required && parameter.location !== "header") {
      required.add(argument);
    }
  }

  const meta: ToolRuntimeMetadata = {
    accessPath: [],
    bodyAllowsAdditionalProperties: Boolean(bodyPropertySchemas && bodyAdditionalProperties),
    bodyKind: bodyPropertySchemas ? "properties" : request.bodySchema ? "raw" : "none",
    bodyPropertyKeys,
    contentType: request.bodySchema ? request.contentType : undefined,
    effect: effectFromHttpMethod("GET"),
    headerParameterKeys: headerParameters.map((parameter) => parameter.name),
    method: "GET",
    routeTemplate: "/",
    pathConflictKeys,
    pathParameterKeys: pathParameters.map((parameter) => parameter.name),
    queryConflictKeys,
    queryParameterKeys: queryParameters.map((parameter) => parameter.name),
    ...(cookieParameters.length > 0 ? { cookieParameterKeys: cookieParameters.map((p) => p.name) } : {}),
    ...(Object.keys(argumentNames).length > 0 ? { argumentNames } : {}),
    ...(Object.keys(encodings).length > 0 ? { encodings } : {}),
    ...(request.bodyEncodings ? { bodyEncodings: request.bodyEncodings } : {}),
  };

  const headerDefaults: Record<string, string> = {};
  for (const header of headerParameters) {
    if (!header.required) continue;
    const values = header.schema.enum;
    const fallback = header.schema.default ?? (Array.isArray(values) && values.length === 1 ? values[0] : undefined);
    if (typeof fallback === "string" || typeof fallback === "number" || typeof fallback === "boolean") {
      headerDefaults[header.name] = String(fallback);
    }
  }
  if (Object.keys(headerDefaults).length > 0) meta.headerDefaults = headerDefaults;

  return {
    hasInput: Object.keys(properties).length > 0,
    headerOnly: !request.bodySchema && ordered.length > 0 && ordered.every((p) => p.location === "header"),
    schema: toObjectSchema(properties, [...required], bodyPropertySchemas ? bodyAdditionalProperties : undefined),
    rawSchema: toObjectSchema(
      rawProperties as Record<string, OpenAPIV3.SchemaObject>,
      [...required],
      bodyPropertySchemas ? bodyAdditionalProperties : undefined,
    ),
    runtimeMetadata: meta,
  };
}

function buildOptionsSchema(request: RequestDefinition, runtimeMetadata: ToolRuntimeMetadata): {
  hasOptions: boolean;
  optional: boolean;
  schema: OpenAPIV3.SchemaObject;
} {
  const pathParameterMap = new Map(request.parameters.filter((parameter) => parameter.location === "path").map((parameter) => [parameter.name, parameter]));
  const queryParameterMap = new Map(request.parameters.filter((parameter) => parameter.location === "query").map((parameter) => [parameter.name, parameter]));
  const headerParameterMap = new Map(request.parameters.filter((parameter) => parameter.location === "header").map((parameter) => [parameter.name, parameter]));
  const properties: Record<string, OpenAPIV3.SchemaObject> = {};
  const required: string[] = [];

  if (runtimeMetadata.pathConflictKeys.length > 0) {
    const paramsRequired = runtimeMetadata.pathConflictKeys.filter((key) => pathParameterMap.get(key)?.required);
    properties.params = toObjectSchema(
      Object.fromEntries(runtimeMetadata.pathConflictKeys.map((key) => [key, pathParameterMap.get(key)?.schema ?? { type: "object" }])),
      paramsRequired,
    );

    if (paramsRequired.length > 0) {
      required.push("params");
    }
  }

  if (runtimeMetadata.queryConflictKeys.length > 0) {
    const queryRequired = runtimeMetadata.queryConflictKeys.filter((key) => queryParameterMap.get(key)?.required);
    properties.query = toObjectSchema(
      Object.fromEntries(runtimeMetadata.queryConflictKeys.map((key) => [key, queryParameterMap.get(key)?.schema ?? { type: "object" }])),
      queryRequired,
    );

    if (queryRequired.length > 0) {
      required.push("query");
    }
  }

  if (headerParameterMap.size > 0) {
    const headerRequired = [...headerParameterMap.values()].filter((parameter) => parameter.required).map((parameter) => parameter.name);
    properties.headers = toObjectSchema(
      Object.fromEntries([...headerParameterMap.entries()].map(([key, parameter]) => [key, parameter.schema])),
      headerRequired,
    );

    if (headerRequired.length > 0) {
      required.push("headers");
    }
  }

  return {
    hasOptions: Object.keys(properties).length > 0,
    optional: required.length === 0,
    schema: toObjectSchema(properties, required),
  };
}

const VERSION_SEGMENT_RE = /^(api|v\d+(\.\d+)*|\d+(\.\d+)+|v\d+(alpha|beta)\d*)$/iu;

/** Derives `resource.action` from the method and path. */
export function resourceOperationName(method: string, route: string): string {
  const segments = route.split("/").filter((s) => s && !VERSION_SEGMENT_RE.test(s));
  const literal = segments.map((s) => s.replace(/\{[^}]+\}/gu, "").replace(/^[:._-]+|[:._-]+$/gu, ""));
  const last = segments.at(-1) ?? "";
  const lastIsId = /^\{[^}]+\}$/u.test(last);
  let index = segments.length - 1;
  while (index >= 0 && !literal[index]) index -= 1;
  const resource = literal[index] ?? "root";
  const group = toCamelCase(resource);
  const verbs: Record<string, [string, string]> = {
    GET: ["list", "get"],
    POST: ["create", "update"],
    PUT: ["replace", "replace"],
    PATCH: ["update", "update"],
    DELETE: ["clear", "delete"],
  };
  const [collection = method.toLowerCase(), member = method.toLowerCase()] = verbs[method] ?? [];
  return `${group}.${lastIsId ? member : collection}`;
}

function rewritePrefix(route: string, prefixes: Record<string, string> = {}): string {
  for (const [from, to] of Object.entries(prefixes)) {
    if (route === from || route.startsWith(`${from}/`)) return `${to}${route.slice(from.length)}`;
  }
  return route;
}

function routeTemplateFor(basePath: string, route: string, pathNames: string[]): string {
  let normalized = route.startsWith("/") ? route : `/${route}`;
  if (!normalized.includes("/:")) return `${basePath}${normalized}`;
  for (const name of pathNames) {
    normalized = normalized.replace(new RegExp(`/:${name.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}(?=/|$)`, "u"), `/{${name}}`);
  }
  return `${basePath}${normalized}`;
}

export type CompileOptions = {
  config?: ProviderConfig;
  /** Path prefix of the provider's base URL, prepended to every route. */
  basePath?: string;
  /** Resolves an operation-level server to the base URL that operation uses. */
  operationBaseUrl?: (tool: SpecOperation) => Pick<ToolRuntimeMetadata, "baseUrl" | "hostParamValues"> | undefined;
};

export function buildClientToolMap(
  document: OpenAPIV3.Document,
  tools: SpecOperation[],
  provider: Pick<RegistryProvider, "name" | "options">,
  options: CompileOptions = {},
): Map<string, ClientToolDefinition> {
  const usedPaths = new Set<string>();
  const config = options.config ?? {};

  return new Map(
    tools.map((tool) => {
      const rawToolName = stripProviderToolName(tool.name, provider);
      const key = `${tool.method} ${tool.path}`;
      const request = buildRequestDefinition(
        document,
        tool,
        config.requestContentTypes?.[tool.operationId] ?? config.requestContentTypes?.[key],
      );
      const { hasInput, headerOnly, schema: inputSchema, rawSchema: rawInputSchema, runtimeMetadata } = buildInputSchema(document, request);
      const { schema: optionsSchema, hasOptions } = buildOptionsSchema(request, runtimeMetadata);
      const renamed = config.operations?.[tool.operationId] ?? config.operations?.[key];
      const graphql = compileGraphqlOperation(tool, runtimeMetadata);
      const accessPath = renamed
        ? createUniqueAccessPath(renamed, usedPaths, /[./]/u)
        : config.grouping === "resource"
          ? createUniqueAccessPath(resourceOperationName(tool.method, tool.path), usedPaths, ".")
          : createUniqueAccessPath(rawToolName, usedPaths);
      const parameterDescriptions = Object.fromEntries(
        request.parameters.filter((p) => p.description).map((p) => [p.name, p.description!]),
      );
      const operationDescription = tool.operation.summary ?? tool.operation.description ?? tool.description;
      const operationBaseUrl = options.operationBaseUrl?.(tool);
      const spanning = runtimeMetadata.pathParameterKeys.filter((name) => config.multiSegmentParams?.includes(name));
      if (spanning.length > 0) {
        runtimeMetadata.encodings = {
          ...runtimeMetadata.encodings,
          ...Object.fromEntries(spanning.map((name) => [`path:${name}`, { multiSegment: true }])),
        };
      }

      return [
        tool.name,
        {
          accessPath,
          hasInput,
          ...(headerOnly ? { inputOptional: true } : {}),
          hasOptions,
          inputSchema: hasInput ? inputSchema : undefined,
          rawInputSchema: hasInput ? rawInputSchema : undefined,
          inputType: schemaToTypeScriptType(inputSchema),
          optionsOptional: true,
          optionsType: schemaToTypeScriptType(optionsSchema),
          runtimeMetadata: {
            ...runtimeMetadata,
            accessPath,
            description: operationDescription || undefined,
            effect:
              config.actions?.includes(tool.operationId) || config.actions?.includes(key)
                ? "action"
                : (graphql?.effect ?? effectFromHttpMethod(tool.method)),
            method: tool.method,
            parameterDescriptions: Object.keys(parameterDescriptions).length > 0 ? parameterDescriptions : undefined,
            routeTemplate: routeTemplateFor(options.basePath ?? "", rewritePrefix(tool.path, config.pathPrefixes), runtimeMetadata.pathParameterKeys),
            ...(graphql ? { graphql: graphql.binding } : {}),
            ...operationBaseUrl,
          },
        },
      ];
    }),
  );
}
