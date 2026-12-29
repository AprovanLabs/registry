import type { OpenAPIV3 } from "openapi-types";

export const OPERATION_METHODS = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "head",
  "options",
  "trace",
] as const;
export type OperationMethod = (typeof OPERATION_METHODS)[number];

/** One operation read straight from the specification. */
export type SpecOperation = {
  /** `{provider}.{operationId}`. */
  name: string;
  operationId: string;
  method: string;
  path: string;
  description?: string;
  tags: string[];
  operation: OpenAPIV3.OperationObject;
  pathItem: OpenAPIV3.PathItemObject;
};

type AnyObject = Record<string, any>;

export function isObject(value: unknown): value is AnyObject {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function getRefTarget(document: unknown, ref: string): unknown {
  if (!ref.startsWith("#/")) return undefined;
  return ref
    .slice(2)
    .split("/")
    .reduce<unknown>((current, part) => {
      if (!current || typeof current !== "object") return undefined;
      let key = part.replace(/~1/g, "/").replace(/~0/g, "~");
      try {
        key = decodeURIComponent(key);
      } catch {
        // Keep the raw segment.
      }
      const record = current as AnyObject;
      return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
    }, document);
}

export function deref<T>(document: unknown, value: unknown): T | undefined {
  const seen = new Set<string>();
  let current = value;
  while (isObject(current) && typeof current.$ref === "string") {
    if (seen.has(current.$ref)) return undefined;
    seen.add(current.$ref);
    current = getRefTarget(document, current.$ref);
  }
  return isObject(current) ? (current as T) : undefined;
}

/** Replaces non-standard `type: "file"` schemas with binary strings. */
export function sanitizeSchemaTypes(value: unknown): unknown {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitizeSchemaTypes);
  const result: AnyObject = {};
  for (const [key, val] of Object.entries(value)) {
    if (key === "type" && val === "file") {
      result[key] = "string";
      result.format ??= "binary";
    } else {
      result[key] = sanitizeSchemaTypes(val);
    }
  }
  return result;
}

/** Example: GET /auth/token/{grant_type} → "get_auth_token_grant_type". */
export function generateOperationId(method: string, path: string): string {
  return `${method}_${path}`
    .replace(/\{([^}]+)\}/g, (_, name: string) => name)
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

/** Adds `operationId` to any operation that lacks one. */
export function addMissingOperationIds(spec: OpenAPIV3.Document): OpenAPIV3.Document {
  if (!spec.paths) return spec;
  const usedIds = new Set<string>();
  for (const pathItem of Object.values(spec.paths)) {
    for (const method of OPERATION_METHODS) {
      const id = pathItem?.[method]?.operationId;
      if (id) usedIds.add(id);
    }
  }
  let changed = false;
  const newPaths: OpenAPIV3.PathsObject = {};
  for (const [route, pathItem] of Object.entries(spec.paths)) {
    if (!isObject(pathItem)) {
      newPaths[route] = pathItem;
      continue;
    }
    const next: OpenAPIV3.PathItemObject = { ...pathItem };
    for (const method of OPERATION_METHODS) {
      const op = pathItem[method];
      if (!isObject(op) || op.operationId) continue;
      const base = generateOperationId(method, route);
      let operationId = base;
      for (let counter = 2; usedIds.has(operationId); counter += 1)
        operationId = `${base}_${counter}`;
      usedIds.add(operationId);
      next[method] = { ...op, operationId };
      changed = true;
    }
    newPaths[route] = next;
  }
  return changed ? { ...spec, paths: newPaths } : spec;
}

const SWAGGER_SCHEMA_KEYS = [
  "type",
  "format",
  "items",
  "enum",
  "default",
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "minLength",
  "maxLength",
  "pattern",
  "minItems",
  "maxItems",
  "uniqueItems",
  "multipleOf",
];

function swaggerParamSchema(param: AnyObject): AnyObject {
  const schema = Object.fromEntries(
    SWAGGER_SCHEMA_KEYS.filter((k) => param[k] !== undefined).map((k) => [k, param[k]])
  );
  if (schema.type === undefined) schema.type = "string";
  return schema;
}

function swaggerStyle(param: AnyObject): AnyObject {
  if (param.type !== "array") return {};
  switch (param.collectionFormat) {
    case "multi":
      return { style: "form", explode: true };
    case "ssv":
      return { style: "spaceDelimited", explode: false };
    case "pipes":
      return { style: "pipeDelimited", explode: false };
    default:
      return param.in === "query" || param.in === "formData"
        ? { style: "form", explode: false }
        : {};
  }
}

function rewriteSwaggerRefs(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(rewriteSwaggerRefs);
  if (!isObject(value)) return value;
  const out: AnyObject = {};
  for (const [key, val] of Object.entries(value)) {
    out[key] =
      key === "$ref" && typeof val === "string"
        ? val.replace(/^#\/definitions\//u, "#/components/schemas/")
        : rewriteSwaggerRefs(val);
  }
  return out;
}

/** Converts a Swagger 2.0 document into the equivalent OpenAPI 3 document. */
export function convertSwagger2(source: AnyObject): OpenAPIV3.Document {
  const doc = rewriteSwaggerRefs(source) as AnyObject;
  const resolveParam = (p: unknown) => {
    if (isObject(p) && typeof p.$ref === "string")
      return getRefTarget(doc, p.$ref) as AnyObject | undefined;
    return p as AnyObject | undefined;
  };
  const consumes: string[] = doc.consumes?.length ? doc.consumes : ["application/json"];
  const produces: string[] = doc.produces?.length ? doc.produces : ["application/json"];
  const paths: AnyObject = {};

  for (const [route, rawItem] of Object.entries<AnyObject>(doc.paths ?? {})) {
    const item = (rawItem?.$ref ? getRefTarget(doc, rawItem.$ref) : rawItem) as
      | AnyObject
      | undefined;
    if (!isObject(item)) continue;
    const nextItem: AnyObject = {};
    for (const method of OPERATION_METHODS) {
      const op = item[method];
      if (!isObject(op)) continue;
      const merged = new Map<string, AnyObject>();
      for (const raw of [...(item.parameters ?? []), ...(op.parameters ?? [])]) {
        const p = resolveParam(raw);
        if (isObject(p)) merged.set(`${p.in}:${p.name}`, p);
      }
      const parameters: AnyObject[] = [];
      const form: AnyObject[] = [];
      let body: AnyObject | undefined;
      for (const p of merged.values()) {
        if (p.in === "body") body = p;
        else if (p.in === "formData") form.push(p);
        else {
          parameters.push({
            name: p.name,
            in: p.in,
            ...(p.description ? { description: p.description } : {}),
            required: Boolean(p.required) || p.in === "path",
            schema: swaggerParamSchema(p),
            ...swaggerStyle(p),
          });
        }
      }
      const types: string[] = op.consumes?.length ? op.consumes : consumes;
      let requestBody: AnyObject | undefined;
      if (body) {
        requestBody = {
          required: Boolean(body.required),
          ...(body.description ? { description: body.description } : {}),
          content: Object.fromEntries(types.map((t) => [t, { schema: body!.schema ?? {} }])),
        };
      } else if (form.length > 0) {
        const hasFile = form.some((p) => p.type === "file");
        const formTypes = types.filter((t) => t.includes("form"));
        const chosen =
          hasFile && !formTypes.includes("multipart/form-data")
            ? ["multipart/form-data"]
            : formTypes.length
              ? formTypes
              : ["application/x-www-form-urlencoded"];
        const required = form.filter((p) => p.required).map((p) => p.name);
        const schema = {
          type: "object",
          properties: Object.fromEntries(
            form.map((p) => [
              p.name,
              {
                ...swaggerParamSchema(p),
                ...(p.description ? { description: p.description } : {}),
              },
            ])
          ),
          ...(required.length ? { required } : {}),
        };
        const encoding = Object.fromEntries(
          form.filter((p) => p.type === "array").map((p) => [p.name, swaggerStyle(p)])
        );
        requestBody = {
          required: required.length > 0,
          content: Object.fromEntries(
            chosen.map((t) => [
              t,
              { schema, ...(Object.keys(encoding).length ? { encoding } : {}) },
            ])
          ),
        };
      }
      const produced: string[] = op.produces?.length ? op.produces : produces;
      const responses = Object.fromEntries(
        Object.entries<AnyObject>(op.responses ?? {}).map(([code, raw]) => {
          const r = (raw?.$ref ? getRefTarget(doc, raw.$ref) : raw) as AnyObject | undefined;
          const headers = r?.headers
            ? Object.fromEntries(
                Object.entries<AnyObject>(r.headers).map(([n, h]) => [
                  n,
                  { schema: swaggerParamSchema(h) },
                ])
              )
            : undefined;
          return [
            code,
            {
              description: r?.description ?? "",
              ...(r?.schema
                ? { content: Object.fromEntries(produced.map((t) => [t, { schema: r.schema }])) }
                : {}),
              ...(headers ? { headers } : {}),
            },
          ];
        })
      );
      const { consumes: _c, produces: _p, schemes: _s, ...rest } = op;
      nextItem[method] = {
        ...rest,
        parameters,
        ...(requestBody ? { requestBody } : {}),
        responses,
      };
    }
    paths[route] = nextItem;
  }

  const securitySchemes = Object.fromEntries(
    Object.entries<AnyObject>(doc.securityDefinitions ?? {}).map(([id, s]) => {
      if (s.type === "basic")
        return [
          id,
          {
            type: "http",
            scheme: "basic",
            ...(s.description ? { description: s.description } : {}),
          },
        ];
      if (s.type === "oauth2") {
        const flow =
          {
            implicit: "implicit",
            password: "password",
            application: "clientCredentials",
            accessCode: "authorizationCode",
          }[s.flow as string] ?? "implicit";
        return [
          id,
          {
            type: "oauth2",
            flows: {
              [flow]: {
                authorizationUrl: s.authorizationUrl,
                tokenUrl: s.tokenUrl,
                scopes: s.scopes ?? {},
              },
            },
          },
        ];
      }
      return [id, s];
    })
  );

  const scheme = doc.schemes?.includes("https") ? "https" : (doc.schemes?.[0] ?? "https");
  const basePath = doc.basePath ?? "";
  const {
    swagger: _v,
    host,
    schemes: _h,
    basePath: _b,
    consumes: _c,
    produces: _p,
    definitions,
    parameters: _pp,
    responses: _r,
    securityDefinitions: _sd,
    ...rest
  } = doc;
  return {
    ...rest,
    openapi: "3.0.3",
    servers: host
      ? [{ url: `${scheme}://${host}${basePath}` }]
      : basePath
        ? [{ url: basePath }]
        : [],
    paths,
    components: {
      ...(definitions ? { schemas: definitions } : {}),
      ...(Object.keys(securitySchemes).length ? { securitySchemes } : {}),
    },
  } as unknown as OpenAPIV3.Document;
}

/** Brings OpenAPI 3.x and Swagger 2.0 documents to one OpenAPI 3 shape. Idempotent. */
export function normalizeOpenApiDocument(spec: OpenAPIV3.Document): OpenAPIV3.Document {
  const source = (spec as AnyObject).swagger !== undefined ? convertSwagger2(spec) : spec;
  return sanitizeSchemaTypes(addMissingOperationIds(source)) as OpenAPIV3.Document;
}

/** Walks every path and method of a normalized document. */
export function listSpecOperations(
  document: OpenAPIV3.Document,
  providerName: string
): SpecOperation[] {
  const operations: SpecOperation[] = [];
  const names = new Set<string>();
  for (const [route, rawItem] of Object.entries(document.paths ?? {})) {
    if (route.startsWith("x-")) continue;
    const pathItem = deref<OpenAPIV3.PathItemObject>(document, rawItem);
    if (!pathItem) continue;
    for (const method of OPERATION_METHODS) {
      const operation = deref<OpenAPIV3.OperationObject>(document, pathItem[method]);
      if (!operation) continue;
      const base =
        typeof operation.operationId === "string" && operation.operationId.trim()
          ? operation.operationId
          : generateOperationId(method, route);
      let operationId = base;
      for (let n = 2; names.has(operationId); n += 1) operationId = `${base}_${n}`;
      names.add(operationId);
      operations.push({
        name: `${providerName}.${operationId}`,
        operationId,
        method: method.toUpperCase(),
        // GraphQL-backed operations share an endpoint under `<endpoint>#<name>`.
        path: (operation as { "x-graphql"?: unknown })["x-graphql"] !== undefined
          ? route.split("#")[0]!
          : route,
        description: operation.description || operation.summary || undefined,
        tags: Array.isArray(operation.tags) ? operation.tags : [],
        operation,
        pathItem,
      });
    }
  }
  return operations;
}
