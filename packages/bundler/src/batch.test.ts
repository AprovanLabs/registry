import { existsSync, readdirSync, readFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { catalogSummary, runBatch, type BatchHooks } from "./batch.js";
import { compileProvider } from "./compile.js";
import {
  allowlistProblems,
  CATALOG_CATEGORIES,
  compiledProblems,
  gateProblems,
  hostProblem,
} from "./gate.js";
import {
  extractEmbedded,
  groupedOperationId,
  mergeDocuments,
  prepareDocument,
  serializeCompact,
} from "./ingest.js";
import {
  DEFAULT_OUTPUT_ROOT,
  loadRegistryProviders,
  resolveProviderOutputDir,
  resolveRepoPath,
} from "./provider.js";
import { normalizeOpenApiDocument } from "./spec.js";
import type { RegistryProvider } from "./provider.js";
import type { OpenAPIV3 } from "openapi-types";

const ok = { "200": { description: "ok" } };
const bearer = { key: { type: "http", scheme: "bearer" } };

function spec(overrides: Record<string, unknown> = {}): OpenAPIV3.Document {
  return {
    openapi: "3.0.0",
    info: { title: "Fixture", version: "1.0.0" },
    servers: [{ url: "https://api.acme.dev" }],
    paths: { "/orders": { get: { operationId: "listOrders", responses: ok } } },
    components: { securitySchemes: bearer },
    ...overrides,
  } as unknown as OpenAPIV3.Document;
}

const compiled = (document: OpenAPIV3.Document) =>
  compileProvider(normalizeOpenApiDocument(document), { name: "acme", url: "" });

describe("curated allowlist", () => {
  it("holds reviewed entries across every category", async () => {
    const providers = await loadRegistryProviders();
    for (const provider of providers)
      expect(allowlistProblems(provider), provider.name).toEqual([]);
    expect(new Set(providers.map((p) => p.metadata?.category))).toEqual(
      new Set(CATALOG_CATEGORIES)
    );
    const summary = await catalogSummary();
    expect(summary.missing).toEqual([]);
    expect(summary.keyless.length).toBeGreaterThanOrEqual(4);
  });

  it("lists every generated provider", async () => {
    const listed = new Set((await loadRegistryProviders()).map((p) => p.name));
    const catalog = JSON.parse(
      readFileSync(path.join(DEFAULT_OUTPUT_ROOT, "registry.json"), "utf8")
    );
    const unlisted = Object.keys(catalog.providers).filter(
      (id) => existsSync(path.join(DEFAULT_OUTPUT_ROOT, id, "metadata.ts")) && !listed.has(id)
    );
    expect(unlisted).toEqual([]);
    expect(
      readdirSync(resolveRepoPath("data", "providers")).filter(
        (f) => f.endsWith(".json") && !listed.has(f.slice(0, -5))
      )
    ).toEqual([]);
  });

  it("ships no provider below the quality gate", async () => {
    const failures: string[] = [];
    for (const provider of await loadRegistryProviders()) {
      const dir = resolveProviderOutputDir(provider.name, DEFAULT_OUTPUT_ROOT);
      const entry = readFileSync(path.join(dir, "index.ts"), "utf8");
      const transport = JSON.parse(
        /const transport: runtime\.ProviderTransport = (\{[\s\S]*?\n\});/u.exec(entry)![1]!
      );
      const { tools } = JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8"));
      for (const problem of gateProblems(provider, transport, tools.length))
        failures.push(`${provider.name}: ${problem}`);
    }
    expect(failures).toEqual([]);
  });
});

describe("quality gate", () => {
  it("accepts a usable spec", () => {
    expect(compiledProblems({}, compiled(spec()))).toEqual([]);
  });

  it("rejects empty specs, unusable hosts, and undeclared auth", () => {
    expect(compiledProblems({}, compiled(spec({ paths: {} })))).toEqual(["spec has no operations"]);
    expect(compiledProblems({}, compiled(spec({ servers: [] })))[0]).toMatch(/no base URL/u);
    expect(
      compiledProblems({}, compiled(spec({ servers: [{ url: "https://example.com" }] })))[0]
    ).toMatch(/not a real upstream/u);
    expect(hostProblem("http://localhost:8080")).toMatch(/https/u);
    expect(hostProblem("https://{tenant}.acme.dev")).toMatch(/placeholder/u);
    expect(compiledProblems({}, compiled(spec({ components: {} })))[0]).toMatch(/no auth/u);
    expect(compiledProblems({ keyless: true }, compiled(spec()))[0]).toMatch(/keyless/u);
  });
});

describe("spec preparation", () => {
  it("selects operations and strips unused weight", () => {
    const doc: any = prepareDocument(
      [
        spec({
          "x-vendor": true,
          webhooks: { a: {} },
          paths: {
            "/orders": {
              get: {
                operationId: "list",
                responses: { ...ok, "404": { description: "no", content: {} } },
              },
              post: {
                operationId: "create",
                requestBody: {
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Order" },
                      example: {},
                    },
                  },
                },
                responses: ok,
              },
              delete: { operationId: "old", deprecated: true, responses: ok },
            },
            "/internal": { get: { operationId: "internal", responses: ok } },
          },
          components: {
            schemas: {
              Order: { type: "object", properties: { example: { type: "string", example: "x" } } },
              Unused: { type: "object" },
            },
          },
        }),
      ],
      { include: [" /orders"], exclude: ["^GET"] }
    );
    expect(Object.keys(doc.paths)).toEqual(["/orders"]);
    expect(Object.keys(doc.paths["/orders"])).toEqual(["post"]);
    expect(doc.components).toEqual({
      schemas: { Order: { type: "object", properties: { example: { type: "string" } } } },
    });
    expect(doc.webhooks ?? doc["x-vendor"]).toBeUndefined();
    expect(JSON.parse(serializeCompact(doc))).toEqual(doc);
  });

  it("merges documents without mixing up their components", () => {
    const part = (route: string, type: string) => ({
      openapi: "3.0.0",
      paths: { [route]: { get: { parameters: [{ $ref: "#/components/parameters/p" }] } } },
      components: { parameters: { p: { name: type, in: "query" } } },
    });
    const merged = mergeDocuments([part("/a", "a"), part("/b", "b")]);
    expect(merged.components.parameters.p.name).toBe("a");
    expect(merged.paths["/b"].get.parameters[0].$ref).toBe("#/components/parameters/part2_p");
    expect(merged.components.parameters.part2_p.name).toBe("b");
  });

  it("names operations by resource", () => {
    expect(groupedOperationId("get", "/v1/customers")).toBe("customers/list");
    expect(groupedOperationId("get", "/v1/customers/{id}/invoices")).toBe("customers/listInvoices");
    expect(groupedOperationId("post", "/v1/orders/{id}/cancel")).toBe("orders/cancel");
    expect(groupedOperationId("post", "/crm/v3/objects/deals/batch/read", ["crm", "objects"])).toBe(
      "deals/batchRead"
    );
  });

  it("repairs references and records configured names", () => {
    const doc: any = prepareDocument(
      [
        spec({
          paths: {
            "/a": {
              get: {
                operationId: "a",
                parameters: [{ name: "q", in: "query", schema: { type: "string" } }],
                responses: ok,
              },
            },
            "/b": {
              get: {
                operationId: "b",
                parameters: [{ $ref: "#/paths/~1a/get/parameters/0" }],
                responses: ok,
              },
            },
          },
        }),
      ],
      { include: [" /b"] },
      { b: "things.list" }
    );
    expect(doc.paths["/b"].get.operationId).toBe("things/list");
    expect(doc.paths["/b"].get.parameters[0].name).toBe("q");
  });

  it("reads a spec embedded in a page", () => {
    const html = `<script>window.a = 1</script><script nonce="n">window.initData = ${JSON.stringify({ spec: spec() })}</script>`;
    expect(extractEmbedded(html, "spec").info.title).toBe("Fixture");
  });
});

describe("runBatch", () => {
  let outputRoot: string;
  const provider = "replicate";
  const hooks = (document: OpenAPIV3.Document, problems?: string[]): BatchHooks => ({
    fetch: async (_: RegistryProvider) => document,
    verify: async (ids) => new Map(problems ? ids.map((id) => [id, problems]) : []),
    runner: { runTsc: pass, runImports: pass, runCircularDeps: pass, runEslint: pass },
  });
  const pass = async () => ({ success: true, output: "" });
  const catalogued = () => {
    const file = path.join(outputRoot, "registry.json");
    return existsSync(file) ? Object.keys(JSON.parse(readFileSync(file, "utf8")).providers) : [];
  };

  beforeEach(async () => {
    outputRoot = await mkdtemp(path.join(tmpdir(), "utdk-batch-test-"));
  });
  afterEach(() => rm(outputRoot, { recursive: true, force: true }));

  it("generates, skips unchanged sources, and rolls back a failed refresh", async () => {
    expect(
      await runBatch({ mode: "generate", providers: [provider], outputRoot, hooks: hooks(spec()) })
    ).toEqual([{ provider, status: "generated", operations: 1 }]);
    expect(catalogued()).toEqual([provider]);
    expect((await runBatch({ mode: "refresh", outputRoot, hooks: hooks(spec()) }))[0]!.status).toBe(
      "unchanged"
    );

    const changed = spec({
      paths: { "/items": { get: { operationId: "listItems", responses: ok } } },
    });
    expect(
      await runBatch({ mode: "refresh", outputRoot, hooks: hooks(changed, ["listItems: broken"]) })
    ).toEqual([{ provider, status: "rejected", problems: ["listItems: broken"] }]);
    expect(readFileSync(path.join(outputRoot, provider, "manifest.json"), "utf8")).toContain(
      "listOrders"
    );
    expect(catalogued()).toEqual([provider]);
  }, 120_000);

  it("leaves nothing behind when a new provider is rejected", async () => {
    const [result] = await runBatch({
      mode: "generate",
      providers: [provider],
      outputRoot,
      hooks: hooks(spec(), ["broken"]),
    });
    expect(result).toEqual({ provider, status: "rejected", problems: ["broken"] });
    expect(existsSync(path.join(outputRoot, provider))).toBe(false);
    expect(catalogued()).toEqual([]);
  }, 120_000);
});
