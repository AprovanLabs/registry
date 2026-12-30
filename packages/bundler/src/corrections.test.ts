import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { compileProvider } from "./compile.js";
import { compiledProblems } from "./gate.js";
import { assertGraphqlOperations } from "./graphql-operation.js";
import { loadRegistryProviders, resolveProvider, resolveRepoPath } from "./provider.js";
import { loadProviderConfig } from "./provider-config.js";
import { renderProviderEntry, renderProviderMetadata } from "./render.js";
import { normalizeOpenApiDocument } from "./spec.js";
import type { ProviderConfig } from "./provider-config.js";
import type { OpenAPIV3 } from "openapi-types";

const provider = { name: "example", url: "https://api.acme-api.org/openapi.json" };
const json = (schema: unknown, type = "application/json") => ({ [type]: { schema } });
const object = (properties: Record<string, unknown>, required: string[] = []) => ({
  type: "object",
  properties,
  required,
});
const responses = {
  "200": { description: "ok", content: json(object({ id: { type: "string" } })) },
};
const server = (url: string, defaults: Record<string, string>) => ({
  servers: [
    {
      url,
      variables: Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, { default: v }])),
    },
  ],
});

function document(paths: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  return normalizeOpenApiDocument({
    openapi: "3.0.0",
    info: { title: "Example", version: "1.0.0" },
    servers: [{ url: "https://api.acme-api.org" }],
    paths,
    ...extra,
  } as unknown as OpenAPIV3.Document);
}

function meta(paths: Record<string, unknown>, extra = {}, config: ProviderConfig = {}) {
  const compiled = compileProvider(document(paths, extra), provider, config);
  return Object.fromEntries(
    [...compiled.clientToolMap].map(([name, tool]) => [name.split(".")[1], tool.runtimeMetadata])
  );
}

describe("action corrections", () => {
  it("classifies a listed GET operation as an action", () => {
    const paths = {
      "/revoke": { get: { operationId: "revoke", responses } },
      "/me": { get: { operationId: "me", responses } },
    };
    const result = meta(paths, {}, { actions: ["GET /revoke"] });
    expect(result.revoke!.effect).toBe("action");
    expect(result.me!.effect).toBe("observation");
    expect(() => meta(paths, {}, { actions: ["GET /gone"] })).toThrow(/unknown operation/u);
  });
});

describe("request content type corrections", () => {
  it("sends a corrected body as structured properties", () => {
    const requestBody = { content: json(object({ raw: { type: "string" } }), "message/cpim") };
    const paths = { "/send": { post: { operationId: "send", requestBody, responses } } };
    expect(meta(paths).send).toMatchObject({ bodyKind: "raw", contentType: "message/cpim" });
    expect(
      meta(paths, {}, { requestContentTypes: { send: "application/json" } }).send
    ).toMatchObject({
      bodyKind: "properties",
      contentType: "application/json",
      bodyPropertyKeys: ["raw"],
    });
  });
});

describe("operation servers", () => {
  const template = "https://{sub}.{site}";
  const root = server(template, { sub: "api", site: "acme-api.org" });
  const op = (operationId: string, own: object) => ({ get: { operationId, responses, ...own } });
  const paths = {
    "/a": op("same", root),
    "/b": op("intake", server(template, { sub: "intake", site: "acme-api.org" })),
    "/c": op("other", server("https://{site}", { site: "red.acme-api.org" })),
    "/d": op("sparse", { servers: [{ url: "https://sparse.{site}" }] }),
  };

  it("compares filled hosts and keeps shared variables configurable", () => {
    const result = meta(paths, root);
    expect(result.same!.baseUrl).toBeUndefined();
    expect(result.intake!.baseUrl).toBe("https://intake.{site}");
    expect(result.other!.baseUrl).toBe("https://red.acme-api.org");
    expect(result.sparse!.baseUrl).toBe("https://sparse.{site}");
  });

  it("maps a variable the operation server redefines", () => {
    const table = { "acme-api.org": "red.acme-api.org", "acme-api.net": "blue.acme-api.net" };
    const config = { operationHostParams: { site: { "red.acme-api.org": table } } };
    expect(meta(paths, root, config).other).toMatchObject({
      baseUrl: "https://{site}",
      hostParamValues: { site: table },
    });
    const compiled = compileProvider(document(paths, root), provider, {
      ...config,
      auth: { kind: "none", fields: [] },
    });
    expect(compiledProblems({ keyless: true }, compiled)).toEqual([]);
    expect(() =>
      meta(paths, root, { operationHostParams: { site: { "red.acme-api.org": {} } } })
    ).toThrow(/no value for the default/u);
  });
});

describe("GraphQL-backed operations", () => {
  const sdl =
    "type Thing { id: ID! } type Query { thing(id: ID!): Thing } type Mutation { drop(id: ID!): Thing }";
  const spec = (query: string, name = "id") =>
    document({
      "/graphql#getThing": {
        post: {
          operationId: "getThing",
          "x-graphql": { query },
          requestBody: { content: json(object({ [name]: { type: "string" } }, [name])) },
          responses,
        },
      },
    });
  const query = "query Get($id: ID!) { thing(id: $id) { id } }";

  it("routes to the shared endpoint and takes the effect from the document", () => {
    const compiled = compileProvider(spec(query), provider);
    expect(compiled.manifest.tools[0]!.effect).toBe("observation");
    expect(compiled.clientToolMap.get("example.getThing")!.runtimeMetadata).toMatchObject({
      method: "POST",
      routeTemplate: "/graphql",
      effect: "observation",
      graphql: { query, field: "thing" },
    });
    const mutation = compileProvider(spec("mutation($id: ID!) { drop(id: $id) { id } }"), provider);
    expect(mutation.manifest.tools[0]!.effect).toBe("action");
  });

  it("rejects documents that disagree with the arguments or the schema", () => {
    expect(() => assertGraphqlOperations("example", spec(query), sdl)).not.toThrow();
    expect(() => compileProvider(spec(query, "other"), provider)).toThrow(/has no argument/u);
    expect(() =>
      assertGraphqlOperations("example", spec("query($id: ID!) { gone(id: $id) { id } }"), sdl)
    ).toThrow(/gone/u);
    expect(() => assertGraphqlOperations("example", spec(query), undefined)).toThrow(/schema/u);
  });
});

describe("shipped corrections", () => {
  it.each(["google/gmail", "google/drive", "datadog", "linear", "salesforce"])(
    "%s regenerates to the client it ships",
    async (name) => {
      const read = (file: string) =>
        readFileSync(resolveRepoPath("packages", "utdk", name, file), "utf8");
      const entry = resolveProvider(await loadRegistryProviders(), name);
      const spec = normalizeOpenApiDocument(JSON.parse(read("openapi.json")));
      if (name === "linear") assertGraphqlOperations(name, spec, read("schema.graphql"));
      const { clientToolMap, transport } = compileProvider(
        spec,
        entry,
        await loadProviderConfig(name)
      );
      const client = `${"../".repeat(name.split("/").length)}client.js`;
      expect(renderProviderMetadata(entry, clientToolMap, client)).toBe(read("metadata.ts"));
      expect(renderProviderEntry(name, client, transport)).toBe(read("index.ts"));
    },
    60_000
  );
});
