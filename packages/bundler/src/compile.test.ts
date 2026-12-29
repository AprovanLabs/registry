import { validateSchema } from "@utdk/docs";
import { assertProviderManifest } from "@utdk/protocol";
import { describe, expect, it } from "vitest";
import { compileProvider } from "./compile.js";
import { addMissingOperationIds, normalizeOpenApiDocument } from "./spec.js";
import type { OpenAPIV3 } from "openapi-types";

const provider = { name: "example", url: "https://api.example.com/openapi.json" };
const ok = {
  "200": {
    description: "ok",
    content: {
      "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } },
    },
  },
};

function compile(paths: Record<string, unknown>, extra: Record<string, unknown> = {}, config = {}) {
  const document = normalizeOpenApiDocument({
    openapi: "3.0.0",
    info: { title: "Example", version: "1.0.0" },
    servers: [{ url: "https://api.example.com/v1" }],
    paths,
    ...extra,
  } as unknown as OpenAPIV3.Document);
  return compileProvider(document, provider, config);
}

describe("compileProvider", () => {
  describe("additionalProperties: false beside a composition", () => {
    const closed = (name: string) => ({
      type: "object",
      properties: { [name]: { type: "string" } },
      required: [name],
      additionalProperties: false,
    });
    const inputFor = (schema: unknown) =>
      compile({
        "/items": {
          post: {
            operationId: "create",
            responses: ok,
            requestBody: { required: true, content: { "application/json": { schema } } },
          },
        },
      }).manifest.tools[0]!.inputSchema;

    it("merges closed allOf parts that forbid each other's properties", () => {
      const input = inputFor({
        type: "object",
        additionalProperties: false,
        allOf: [closed("url"), closed("model")],
      });
      expect(validateSchema(input, { body: { url: "u", model: "m" } })).toEqual([]);
      expect(validateSchema(input, { body: { url: "u", model: "m", extra: 1 } })).toHaveLength(1);
      expect(validateSchema(input, { body: { url: "u" } })).toHaveLength(1);
    });

    it("moves the closure onto oneOf options it would otherwise reject", () => {
      const { additionalProperties: _open, ...byId } = closed("id");
      const input = inputFor({
        type: "object",
        properties: { owner: { additionalProperties: false, oneOf: [byId, closed("slug")] } },
      });
      expect(validateSchema(input, { owner: { id: "1" } })).toEqual([]);
      expect(validateSchema(input, { owner: { slug: "s" } })).toEqual([]);
      expect(validateSchema(input, { owner: { id: "1", extra: 1 } })).toHaveLength(1);
    });

    it("leaves satisfiable compositions unchanged", () => {
      const owner = {
        type: "object",
        properties: { id: { type: "string" } },
        additionalProperties: false,
        oneOf: [{ required: ["id"] }, { required: ["slug"] }],
      };
      const input = inputFor({ type: "object", properties: { owner } });
      expect((input.properties as Record<string, unknown>).owner).toEqual(owner);
    });
  });

  it("keeps multi-segment path values and rewrites relocated paths", () => {
    const { clientToolMap } = compile(
      {
        "/refs/{ref}/{name}": {
          get: {
            operationId: "get",
            responses: ok,
            parameters: [
              { in: "path", name: "ref", "x-multi-segment": true, schema: { type: "string" } },
              { in: "path", name: "name", schema: { type: "string" } },
            ],
          },
        },
      },
      {},
      { multiSegmentParams: ["name"], pathPrefixes: { "/refs": "/new/refs" } },
    );
    const meta = clientToolMap.get("example.get")!.runtimeMetadata;
    expect(meta.encodings).toEqual({ "path:ref": { multiSegment: true }, "path:name": { multiSegment: true } });
    expect(meta.routeTemplate).toBe("/v1/new/refs/{ref}/{name}");
  });

  it("drops undeclared required inputs and marks configured outputs nullable", () => {
    const { manifest } = compile(
      {
        "/items": {
          post: {
            operationId: "create",
            responses: ok,
            requestBody: {
              content: {
                "application/json": {
                  schema: { type: "object", properties: { name: { type: "string" } }, required: ["name", "gone"] },
                },
              },
            },
          },
        },
      },
      {},
      { nullableOutputs: ["id"] },
    );
    const tool = manifest.tools[0]!;
    expect(tool.inputSchema.required).toEqual(["name"]);
    expect((tool.outputSchema!.properties as Record<string, { type: unknown }>).id!.type).toEqual(["string", "null"]);
  });

  it("keeps parameters on routes that end in a slash", () => {
    const { clientToolMap } = compile({
      "/items/{id}/": {
        get: {
          operationId: "getItem",
          responses: ok,
          parameters: [{ in: "path", name: "id", schema: { type: "string" } }],
        },
      },
    });
    const meta = clientToolMap.get("example.getItem")!.runtimeMetadata;
    expect(meta.pathParameterKeys).toEqual(["id"]);
    expect(meta.routeTemplate).toBe("/v1/items/{id}/");
  });

  it("records the spec's body media type and query encodings", () => {
    const { clientToolMap } = compile({
      "/items": {
        post: {
          operationId: "create",
          responses: ok,
          parameters: [
            { in: "query", name: "filter", style: "deepObject", schema: { type: "object" } },
          ],
          requestBody: {
            content: {
              "application/x-www-form-urlencoded": {
                schema: { type: "object", properties: { name: { type: "string" } } },
              },
            },
          },
        },
      },
    });
    const meta = clientToolMap.get("example.create")!.runtimeMetadata;
    expect(meta.contentType).toBe("application/x-www-form-urlencoded");
    expect(meta.encodings?.["query:filter"]).toEqual({ style: "deepObject" });
  });

  it("gives headers and colliding parameters a place in the input", () => {
    const { clientToolMap, manifest } = compile({
      "/items/{id}": {
        put: {
          operationId: "update",
          responses: ok,
          parameters: [
            { in: "path", name: "id", schema: { type: "string" } },
            { in: "header", name: "X-Trace", schema: { type: "string" } },
          ],
          requestBody: {
            content: {
              "application/json": {
                schema: { type: "object", properties: { id: { type: "string" } } },
              },
            },
          },
        },
      },
    });
    expect(clientToolMap.get("example.update")!.runtimeMetadata.argumentNames).toEqual({
      "path:id": "pathId",
    });
    expect(Object.keys(manifest.tools[0]!.inputSchema.properties as object)).toEqual([
      "id",
      "pathId",
      "X-Trace",
    ]);
  });

  it("emits a valid manifest with auth, host params, and pagination", () => {
    const { manifest, transport } = compile(
      {
        "/items": {
          get: {
            operationId: "list",
            summary: "List items",
            responses: ok,
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "per_page", schema: { type: "integer" } },
            ],
          },
        },
      },
      {
        servers: [{ url: "https://{site}.example.com", variables: { site: { default: "us" } } }],
        components: { securitySchemes: { key: { type: "apiKey", in: "query", name: "api_key" } } },
      },
      { defaultHeaders: { "X-Version": "2" } }
    );
    assertProviderManifest(manifest);
    expect(manifest.baseUrl).toBe("https://{site}.example.com");
    expect(transport.hostDefaults).toEqual({ site: "us" });
    expect(manifest.auth).toEqual({
      kind: "api_key",
      fields: [{ id: "apiKey", label: "api_key", in: "query", name: "api_key" }],
      defaultHeaders: { "X-Version": "2" },
      hostParams: ["site"],
    });
    expect(manifest.tools[0]).toMatchObject({
      namespace: "example",
      operation: "list",
      summary: "List items",
      effect: "observation",
      pagination: { type: "page", pageParam: "page", limitParam: "per_page" },
      outputSchema: { type: "object" },
    });
  });

  it("applies grouping, renames, and exclusions from the provider config", () => {
    const { manifest } = compile(
      {
        "/customers": {
          get: { operationId: "GetCustomers", responses: ok },
          post: { operationId: "PostCustomers", responses: ok },
        },
        "/customers/{id}": { get: { operationId: "GetCustomer", responses: ok } },
        "/internal": { get: { operationId: "internal", responses: ok } },
      },
      {},
      {
        grouping: "resource",
        operations: { PostCustomers: "customers.open" },
        exclude: ["GET /internal"],
      }
    );
    expect(manifest.tools.map((t) => t.operation)).toEqual([
      "customers.list",
      "customers.open",
      "customers.get",
    ]);
  });

  it("compiles Swagger 2.0 documents", () => {
    const document = normalizeOpenApiDocument({
      swagger: "2.0",
      info: { title: "Legacy", version: "1" },
      host: "legacy.example.com",
      basePath: "/api",
      schemes: ["https"],
      definitions: { Item: { type: "object", properties: { id: { type: "string" } } } },
      parameters: { limit: { in: "query", name: "limit", type: "integer" } },
      securityDefinitions: { basic: { type: "basic" } },
      paths: {
        "/items": {
          get: {
            operationId: "list",
            parameters: [
              { $ref: "#/parameters/limit" },
              { in: "query", name: "tags", type: "array", items: { type: "string" } },
            ],
            responses: { "200": { description: "ok", schema: { $ref: "#/definitions/Item" } } },
          },
        },
        "/upload": {
          post: {
            operationId: "upload",
            parameters: [{ in: "formData", name: "file", type: "file" }],
            responses: { "204": { description: "ok" } },
          },
        },
      },
    } as unknown as OpenAPIV3.Document);
    const { clientToolMap, manifest } = compileProvider(document, provider);
    const list = clientToolMap.get("example.list")!.runtimeMetadata;
    expect(manifest.baseUrl).toBe("https://legacy.example.com/api");
    expect(manifest.auth?.kind).toBe("basic");
    expect(list.queryParameterKeys).toEqual(["limit", "tags"]);
    expect(list.encodings?.["query:tags"]).toEqual({ explode: false });
    expect(manifest.tools[0]!.outputSchema).toMatchObject({
      properties: { id: { type: "string" } },
    });
    expect(clientToolMap.get("example.upload")!.runtimeMetadata.contentType).toBe(
      "multipart/form-data"
    );
  });

  it("assigns missing operation IDs", () => {
    const document = addMissingOperationIds({
      paths: { "/auth/{id}": { get: { responses: {} } } },
    } as unknown as OpenAPIV3.Document);
    expect(document.paths?.["/auth/{id}"]?.get?.operationId).toBe("get_auth_id");
  });
});
