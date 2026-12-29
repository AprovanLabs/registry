/**
 * Every descriptor of a connected provider is listed by `GET /tools` and
 * dispatchable through MCP, across the full catalog with default config.
 */

import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  assertToolDescriptor,
  toolListPath,
  toolName,
  TOOLS_PATH,
  type ProviderDefinition,
  type ToolDescriptor,
  type ToolListResponse,
} from "@utdk/protocol";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ToolRuntimeMetadataMap } from "../../utdk/client.js";
import { defaultCatalog } from "../src/catalog/default.js";
import { getRegistryProviders, toClientFactoryName } from "../src/executor/index.js";
import { buildMcpServer } from "../src/mcp/server.js";
import { createRegistryServer } from "../src/server.js";
import { DEFAULT_TENANT_ID } from "../src/tenancy/index.js";
import { adminCtx } from "./helpers.js";
import type { RegistryServer } from "../src/config/types.js";

let server: RegistryServer | undefined;

afterEach(async () => {
  vi.unstubAllGlobals();
  await server?.close();
  server = undefined;
});

async function boot(): Promise<RegistryServer> {
  server = await createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: { mode: "none" },
    tenancy: { mode: "single" },
    catalog: defaultCatalog(),
  });
  return server;
}

async function connect(registry: RegistryServer, provider: string, required: string[] = [], token = "test"): Promise<void> {
  const hostParams = required.length ? { hostParams: Object.fromEntries(required.map((name) => [name, "acme"])) } : {};
  const res = await registry.router.request("/credentials", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ provider, payload: { type: "bearer_token", token, ...hostParams } }),
  });
  expect(res.status, provider).toBe(201);
}

async function listAll(registry: RegistryServer): Promise<ToolDescriptor[]> {
  const tools: ToolDescriptor[] = [];
  let cursor: string | undefined;
  do {
    const res = await registry.router.request(toolListPath(TOOLS_PATH, { limit: 1000, cursor }));
    expect(res.status).toBe(200);
    const body = (await res.json()) as ToolListResponse;
    tools.push(...body.tools);
    cursor = body.nextCursor;
  } while (cursor);
  return tools;
}

async function mcpCaller(registry: RegistryServer) {
  // Same shape an embedding host uses: no explicit discovery dependency.
  const mcp = await buildMcpServer(
    { dispatcher: registry.dispatcher, resolveDeps: registry.resolveDeps },
    adminCtx({ tenantId: DEFAULT_TENANT_ID, source: { type: "mcp" } }),
  );
  const handlers = (mcp as unknown as {
    _requestHandlers: Map<string, (req: unknown, extra: unknown) => Promise<unknown>>;
  })._requestHandlers;
  const handler = handlers.get("tools/call")!;
  return (name: string, args: Record<string, unknown>) =>
    handler(
      { method: "tools/call", params: { name, arguments: args } },
      { signal: new AbortController().signal },
    ) as Promise<{ content: Array<{ text: string }>; isError?: boolean }>;
}

const key = (tool: ToolDescriptor) => toolName(tool.namespace, tool.operation);

describe("catalog discovery", () => {
  it("lists and dispatches every descriptor of every connected provider", async () => {
    let requests = 0;
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      new Request(url, init);
      requests++;
      if (String(url).endsWith("/graphql")) {
        // GraphQL-backed operations read their root field.
        const query = String(JSON.parse(String(init.body)).query);
        const field = /\{\s*(\w+)/u.exec(query)?.[1] ?? "";
        return Response.json({ data: { [field]: {} } });
      }
      return Response.json({});
    });

    const registry = await boot();
    const sourceRoot = fileURLToPath(new URL("../../utdk/", import.meta.url));
    const providers = getRegistryProviders();
    expect(providers.length).toBeGreaterThan(40);

    const generated: Array<{ provider: string; tools: ToolDescriptor[] }> = [];
    const handwritten: Array<{ provider: string; tools: ToolDescriptor[] }> = [];
    for (const provider of providers) {
      const mod = (await registry.executor.getModule(provider)) as {
        default?: ProviderDefinition;
        tools?: ToolDescriptor[];
      };
      const required = existsSync(`${sourceRoot}${provider}/manifest.json`)
        ? mod.default?.auth?.requiredHostParams
        : undefined;
      // Providers that sign requests need a key pair.
      const signed = existsSync(`${sourceRoot}${provider}/manifest.json`) && mod.default?.auth?.fields.some((field) => field.in === "signature");
      await connect(registry, provider, required, signed ? JSON.stringify({ accessKeyId: "test", secretAccessKey: "test" }) : undefined);
      if (existsSync(`${sourceRoot}${provider}/manifest.json`)) {
        generated.push({ provider, tools: (await mod.default!.manifest()).tools });
      } else if (mod.tools) {
        handwritten.push({ provider, tools: mod.tools.map((tool) => ({ ...tool, namespace: provider })) });
      }
    }
    expect(generated.length).toBeGreaterThan(40);
    expect(handwritten.length).toBeGreaterThan(5);

    const listed = await listAll(registry);
    for (const tool of listed) assertToolDescriptor(tool);
    const listedByName = new Map(listed.map((tool) => [key(tool), tool]));

    const mcp = await mcpCaller(registry);
    const mcpNames = new Set<string>(JSON.parse((await mcp("list_tools", {})).content[0]!.text));

    const missing: string[] = [];
    for (const { tools } of [...generated, ...handwritten]) {
      for (const tool of tools) {
        const found = listedByName.get(key(tool));
        if (!found) missing.push(`GET /tools: ${key(tool)}`);
        if (!mcpNames.has(key(tool))) missing.push(`MCP: ${key(tool)}`);
      }
    }
    expect(missing.slice(0, 10)).toEqual([]);

    const failures: string[] = [];
    for (const { provider, tools } of generated) {
      if (!existsSync(`${sourceRoot}${provider}/metadata.ts`)) {
        for (const tool of tools) {
          const before = requests;
          const result = await mcp("call_tool", { tool_name: key(tool), arguments: {} });
          if (result.isError || requests === before) failures.push(`${key(tool)}: ${result.content[0]!.text}`);
        }
        continue;
      }
      const { toolMetadata } = (await import(
        /* @vite-ignore */ pathToFileURL(`${sourceRoot}${provider}/metadata.ts`).href
      )) as { toolMetadata: ToolRuntimeMetadataMap };
      for (const meta of Object.values(toolMetadata)) {
        const args: Record<string, unknown> = {};
        for (const name of meta.pathParameterKeys) args[meta.argumentNames?.[`path:${name}`] ?? name] = "x";
        if (meta.bodyKind === "properties") args[meta.bodyPropertyKeys[0]!] ??= "x";
        if (meta.bodyKind === "raw") args["body"] = "x";
        const name = toolName(provider, meta.accessPath.join("."));
        const before = requests;
        const result = await mcp("call_tool", { tool_name: name, arguments: args });
        if (result.isError || requests === before) failures.push(`${name}: ${result.content[0]!.text}`);
      }
    }

    // Hand-written adapters open real connections, so record the operation
    // the dispatcher hands them instead.
    for (const { provider, tools } of handwritten) {
      const calls: string[] = [];
      const client: Record<string, unknown> = {};
      for (const tool of tools) {
        const parts = tool.operation.split(".");
        let node = client;
        for (const part of parts.slice(0, -1)) node = (node[part] ??= {}) as Record<string, unknown>;
        node[parts.at(-1)!] = async () => calls.push(tool.operation);
      }
      registry.executor.setModuleForTesting(`@utdk/clients/${provider}`, {
        [toClientFactoryName(provider)]: async () => client,
      });
      for (const tool of tools) {
        const result = await mcp("call_tool", { tool_name: key(tool), arguments: {} });
        if (result.isError) failures.push(`${key(tool)}: ${result.content[0]!.text}`);
      }
      expect(calls, provider).toEqual(tools.map((tool) => tool.operation));
    }

    expect(failures.slice(0, 10)).toEqual([]);
  }, 300_000);

  it("lists an LLM alias's own operations beside the chat operation", async () => {
    const registry = await boot();
    await connect(registry, "anthropic");
    const res = await registry.router.request(`${TOOLS_PATH}?namespace=anthropic`);
    const { tools } = (await res.json()) as ToolListResponse;
    expect(tools.map(key)).toEqual(expect.arrayContaining(["anthropic.createMessage", "anthropic.countTokens", "anthropic.listModels", "anthropic.getModel", "anthropic.createChatCompletion"]));
  });
});

describe("GET /tools paging and search", () => {
  it("pages, filters by namespace, and searches descriptors", async () => {
    const registry = await boot();
    await connect(registry, "petstore");
    const get = async (path: string) => {
      const res = await registry.router.request(path);
      return { status: res.status, body: (await res.json()) as ToolListResponse };
    };

    const first = await get("/tools?namespace=petstore&limit=5");
    expect(first.body.tools).toHaveLength(5);
    expect(first.body.tenant_id).toBe(DEFAULT_TENANT_ID);
    expect(first.body.tools.every((tool) => tool.namespace === "petstore")).toBe(true);
    const second = await get(`/tools?namespace=petstore&limit=5&cursor=${first.body.nextCursor}`);
    expect(second.body.tools[0]!.operation).not.toBe(first.body.tools[0]!.operation);

    const search = await get("/tools/search?namespace=petstore&q=pet&limit=2");
    expect(search.body.tools).toHaveLength(2);
    assertToolDescriptor(search.body.tools[0]);
    expect(search.body.nextCursor).toBeDefined();

    expect((await get("/tools?limit=0")).status).toBe(400);
    expect((await get("/tools?cursor=%21%21")).status).toBe(400);
  });
});

describe("claim discovery", () => {
  it("finds tools by promised property and withholds Lean unless asked", async () => {
    const registry = await boot();
    await connect(registry, "aws/dynamodb");
    const get = async (path: string) => ((await (await registry.router.request(path)).json()) as ToolListResponse).tools;
    const [tool, ...rest] = await get("/tools?namespace=aws/dynamodb&property=sees-latest-write");
    expect(rest).toEqual([]);
    const claim = tool!.claims!.find((c) => c.property === "sees-latest-write")!;
    expect(claim.when).toEqual({ ConsistentRead: true });
    expect(claim.lean).toBeUndefined();
    const listed = await get("/tools/search?property=sees-latest-write&lean=true");
    // The key-value adapter reports its own claim, attributed to its implementation.
    expect(listed.map((one) => [key(one), one.claims!.find((c) => c.lean)!.implementation])).toEqual([["keyvalue.get", "aws/dynamodb"], ["aws/dynamodb.getItem", undefined]]);
    const withLean = listed[1];
    expect(withLean!.claims!.some((c) => c.lean?.includes("def strongRead"))).toBe(true);
    expect(await get("/tools?property=no-such-property")).toEqual([]);

    const mcp = await mcpCaller(registry);
    const call = async (name: string, args: Record<string, unknown>) => JSON.parse((await mcp(name, args)).content[0]!.text);
    const found = await call("search_tools", { property: "all-or-nothing", provider: "aws/dynamodb" });
    expect(found.map((one: { name: string }) => one.name)).toEqual(["aws/dynamodb.transactWriteItems"]);
    expect(found[0].claims[0].property).toBe("all-or-nothing");
    const info = await call("tool_info", { tool_name: "aws/dynamodb.getItem" });
    expect(info.claims[1].lean).toBeUndefined();
    const full = await call("tool_info", { tool_name: "aws/dynamodb.getItem", include_lean: true });
    expect(full.claims[1].lean).toContain("seesLatestWrite");
  });
});
