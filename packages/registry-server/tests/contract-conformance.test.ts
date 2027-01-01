/**
 * Every implementation the default catalog can run passes its contract's
 * conformance suite through `POST /tools`, against a local vendor fixture.
 */

import { readdirSync } from "node:fs";
import { agentConformance } from "@utdk/agent/conformance";
import { OPENAI_AGENT_CAPABILITIES } from "@utdk/agent/openai";
import { eventsConformance } from "@utdk/events/conformance";
import { keyvalueConformance } from "@utdk/keyvalue/conformance";
import { llmConformance } from "@utdk/llm/conformance";
import { toolCallPath, type ToolErrorResponse, type ToolListResponse } from "@utdk/protocol";
import { assertContractDescriptors, registerConformance, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { rulesConformance } from "@utdk/rules/conformance";
import { sandboxConformance } from "@utdk/sandbox/conformance";
import { sqlConformance } from "@utdk/sql/conformance";
import { sttConformance } from "@utdk/stt/conformance";
import { telemetryConformance } from "@utdk/telemetry/conformance";
import { vcsConformance } from "@utdk/vcs/conformance";
import { vfsConformance } from "@utdk/vfs/conformance";
import { describe, expect, it } from "vitest";
import { CLOUDFLARE_CAPABILITIES } from "../../utdk/cloudflare/sandbox/index.js";
import { DEEPGRAM_CAPABILITIES } from "../../utdk/deepgram/index.js";
import { FLY_SPRITES_CAPABILITIES } from "../../utdk/fly/sprites/index.js";
import { BUILTIN_CONTRACTS, builtinContractDescriptors } from "../src/catalog/contracts.js";
import { defaultCatalog } from "../src/catalog/default.js";
import { getRegistryProviders, ProviderExecutor, toClientFactoryName } from "../src/executor/index.js";
import { createRegistryServer } from "../src/server.js";
import {
  deepgramVendor,
  dynamoVendor,
  githubVendor,
  llmVendor,
  postgresVendor,
  responsesVendor,
  s3Vendor,
  sandboxRpcVendor,
  serve,
  spritesVendor,
  sqsVendor,
  type FixtureServer,
} from "./contract-fixtures.js";
import type { RegistryServer } from "../src/config/types.js";
import type { InterfaceCompat } from "../src/catalog/types.js";

type Credential = { type: "bearer_token"; token: string } | { type: "fields"; fields: Record<string, string>; hostParams?: Record<string, string> };

interface Fixture {
  vendor: () => Promise<FixtureServer>;
  credential?: (vendor: FixtureServer) => Credential;
  options: (vendor: FixtureServer) => Record<string, unknown>;
  verify?: (vendor: FixtureServer) => void;
}

interface Suite {
  fixtures: (entry: InterfaceCompat) => Fixture | undefined;
  cases: (factory: ConformanceFactory, entry: InterfaceCompat) => ConformanceCase[];
}

const aws: Credential = { type: "fields", fields: { accessKeyId: "AKID", secretAccessKey: "secret" } };
const table = (fixtures: Record<string, Fixture>) => (entry: InterfaceCompat) => fixtures[entry.provider];
const baseUrl = (vendor: FixtureServer) => ({ baseUrl: vendor.url });

const SUITES: Record<string, Suite> = {
  agent: {
    fixtures: table({ openai: { vendor: () => serve(responsesVendor()), options: baseUrl } }),
    cases: (factory) => agentConformance(factory, { capabilities: OPENAI_AGENT_CAPABILITIES }),
  },
  events: {
    fixtures: table({
      sqs: { vendor: () => serve(sqsVendor()), credential: () => aws, options: (v) => ({ endpoint: v.url, queue_url: `${v.url}/123/queue` }) },
    }),
    cases: (factory) => eventsConformance(factory),
  },
  keyvalue: {
    fixtures: table({
      "aws/dynamodb": { vendor: () => serve(dynamoVendor()), credential: () => aws, options: (v) => ({ endpoint: v.url, tableName: "kv" }) },
    }),
    cases: (factory) => keyvalueConformance(factory),
  },
  llm: {
    fixtures: () => ({ vendor: () => serve(llmVendor), options: (v) => ({ baseUrl: `${v.url}/v1` }) }),
    cases: (factory) => llmConformance(factory),
  },
  // Only hosts implement rules. contract-bindings and the package cover it.
  rules: { fixtures: table({}), cases: (factory) => rulesConformance(factory) },
  sandbox: {
    fixtures: table({
      "fly/sprites": { vendor: () => serve(spritesVendor()), options: baseUrl },
      "cloudflare/sandbox": { vendor: () => serve(sandboxRpcVendor()), options: baseUrl },
    }),
    cases: (factory, entry) =>
      sandboxConformance(factory, { capabilities: entry.provider === "fly/sprites" ? FLY_SPRITES_CAPABILITIES : CLOUDFLARE_CAPABILITIES }),
  },
  sql: {
    fixtures: table({
      postgres: { vendor: postgresVendor, credential: (v) => ({ type: "bearer_token", token: v.url }), options: () => ({}) },
      snowflake: {
        vendor: () => serve(() => ({ body: { resultSetMetaData: { numRows: 1, rowType: [{ name: "VALUE", type: "fixed" }] }, data: [["1"]] } })),
        options: (v) => ({ baseUrl: v.url, database: "DB" }),
      },
      databricks: {
        vendor: () =>
          serve(() => ({
            body: { status: { state: "SUCCEEDED" }, manifest: { total_row_count: 1, schema: { columns: [{ name: "value", type_name: "INT" }] } }, result: { data_array: [["1"]] } },
          })),
        options: (v) => ({ host: v.url, warehouse_id: "wh" }),
      },
    }),
    cases: (factory) => sqlConformance(factory),
  },
  stt: {
    fixtures: table({ deepgram: { vendor: deepgramVendor, options: baseUrl } }),
    cases: (factory) => sttConformance(factory, { capabilities: DEEPGRAM_CAPABILITIES }),
  },
  telemetry: {
    fixtures: table({
      datadog: {
        vendor: () => serve(() => ({ body: {} })),
        credential: () => ({ type: "fields", fields: { ddApiKey: "dd-key", ddApplicationKey: "app" }, hostParams: { site: "datadoghq.eu" } }),
        options: baseUrl,
        verify: (v) => {
          for (const req of v.requests) expect(req.headers["dd-api-key"]).toBe("dd-key");
        },
      },
    }),
    cases: (factory) => telemetryConformance(factory),
  },
  vcs: {
    fixtures: table({ github: { vendor: () => serve(githubVendor()), options: baseUrl } }),
    cases: (factory) => vcsConformance(factory, { owner: "acme", repo: "app", pullRequest: 1, file: "README.md", headBranch: "feature" }),
  },
  vfs: {
    fixtures: table({
      s3: { vendor: () => serve(s3Vendor()), credential: () => aws, options: (v) => ({ bucket: "bucket", prefix: "root", endpoint: v.url }) },
    }),
    cases: (factory) => vfsConformance(factory),
  },
};

const post = (server: RegistryServer, path: string, body: unknown) =>
  server.router.request(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

async function boot(): Promise<RegistryServer> {
  return createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: { mode: "none" },
    tenancy: { mode: "single" },
    catalog: defaultCatalog(),
    runAvailabilityProbe: async () => ({ state: "available" }),
    limits: { defaultRps: 1000, defaultBurst: 1000 },
  });
}

async function bind(server: RegistryServer, id: string, entry: InterfaceCompat, fixture: Fixture, vendor: FixtureServer) {
  if (!entry.credentialless) {
    const res = await post(server, "/credentials", {
      provider: entry.provider,
      payload: fixture.credential?.(vendor) ?? { type: "bearer_token", token: "fixture-key" },
    });
    expect(res.status, await res.text()).toBe(201);
  }
  const res = await post(server, "/profiles", {
    name: "default",
    target: { kind: "interface", interface: id },
    provider: entry.provider,
    options: fixture.options(vendor),
  });
  expect(res.status, await res.text()).toBe(201);
}

async function call(server: RegistryServer, namespace: string, operation: string, args: Record<string, unknown>, options?: Record<string, unknown>) {
  const res = await post(server, toolCallPath(namespace, operation), { args, ...(options ? { options } : {}) });
  if (!res.ok) {
    const { error } = (await res.json()) as ToolErrorResponse;
    throw Object.assign(new Error(error.message), error);
  }
  return ((await res.json()) as { data: unknown }).data;
}

describe("contract catalog", () => {
  const catalog = defaultCatalog();

  it("ships every contract package", () => {
    const onDisk = readdirSync(new URL("../../contracts", import.meta.url)).sort();
    expect([...BUILTIN_CONTRACTS].sort()).toEqual(onDisk);
    expect(catalog.interfaces.map((def) => def.id).sort()).toEqual(onDisk);
  });

  it.each(BUILTIN_CONTRACTS)("%s declares output schemas and a conformance suite", (id) => {
    assertContractDescriptors(builtinContractDescriptors(id));
    expect(SUITES[id], `conformance suite for ${id}`).toBeDefined();
  });

  it("registers every non-host implementation and advertises none that are only planned", async () => {
    const executor = new ProviderExecutor();
    const providers = getRegistryProviders();
    for (const def of catalog.interfaces) {
      for (const entry of def.compat) {
        const label = `${def.id}/${entry.provider}`;
        expect(entry.unavailable, label).toBeUndefined();
        if (entry.host) continue;
        if (!entry.moduleSpecifier) expect(providers, label).toContain(entry.module);
        const mod = await executor.getModule(entry.module, entry.moduleSpecifier);
        expect(typeof mod[toClientFactoryName(entry.module)], label).toBe("function");
        assertContractDescriptors(mod["tools"] as never);
        expect(SUITES[def.id]!.fixtures(entry), `fixture for ${label}`).toBeDefined();
      }
    }
  });

  it("advertises the bound implementation's operations", async () => {
    const server = await boot();
    const vendor = await serve(s3Vendor());
    try {
      const entry = catalog.interfaces.find((def) => def.id === "vfs")!.compat.find((one) => one.provider === "s3")!;
      await bind(server, "vfs", entry, SUITES["vfs"]!.fixtures(entry)!, vendor);
      const res = await server.router.request("/tools?namespace=vfs");
      const { tools } = (await res.json()) as ToolListResponse;
      expect(tools.map((tool) => tool.operation)).toEqual(["read", "write", "delete", "list", "stat"]);
      assertContractDescriptors(tools);
    } finally {
      await server.close();
      await vendor.close();
    }
  });

  it("does not let call-site options retarget an adapter binding", async () => {
    const server = await boot();
    const vendor = await serve(dynamoVendor());
    try {
      const entry = catalog.interfaces.find((def) => def.id === "keyvalue")!.compat.find((one) => one.provider === "aws/dynamodb")!;
      await bind(server, "keyvalue", entry, SUITES["keyvalue"]!.fixtures(entry)!, vendor);
      await call(server, "keyvalue", "set", { key: "k", value: 1 }, { tableName: "other" });
      expect(vendor.requests[0]!.json()["TableName"]).toBe("kv");
    } finally {
      await server.close();
      await vendor.close();
    }
  });
});

for (const def of defaultCatalog().interfaces) {
  const suite = SUITES[def.id]!;
  for (const entry of def.compat) {
    if (entry.host) continue;
    const fixture = suite.fixtures(entry);
    if (!fixture) continue;
    registerConformance(
      { describe, it },
      `${def.id}/${entry.provider}`,
      suite.cases(async () => {
        const vendor = await fixture.vendor();
        const server = await boot();
        await bind(server, def.id, entry, fixture, vendor);
        return {
          call: (operation, args) => call(server, def.id, operation, args),
          dispose: async () => {
            await server.close();
            await vendor.close();
            fixture.verify?.(vendor);
          },
        };
      }, entry),
    );
  }
}
