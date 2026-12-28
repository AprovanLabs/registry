/** Standalone default bindings, host implementations, and LLM alias dispatch. */

import { toolCallPath, type NamespaceListResponse, type ToolErrorResponse, type ToolListResponse } from "@utdk/protocol";
import { createFakeSttDriver } from "@utdk/stt/conformance";
import { afterEach, describe, expect, it, vi } from "vitest";
import { builtinContractDescriptors } from "../src/catalog/contracts.js";
import { defaultCatalog } from "../src/catalog/default.js";
import { createRegistryServer } from "../src/server.js";
import { llmVendor, serve } from "./contract-fixtures.js";
import { adminCtx } from "./helpers.js";
import type { RegistryServer, RegistryServerOptions } from "../src/config/types.js";
import { DEFAULT_TENANT_ID } from "../src/tenancy/index.js";

let server: RegistryServer | undefined;
afterEach(async () => {
  vi.unstubAllGlobals();
  await server?.close();
  server = undefined;
});

async function boot(options: Partial<RegistryServerOptions> = {}): Promise<RegistryServer> {
  server = await createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: { mode: "none" },
    tenancy: { mode: "single" },
    catalog: defaultCatalog(),
    ...options,
  });
  return server;
}

const post = (s: RegistryServer, path: string, body: unknown) =>
  s.router.request(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

const connect = async (s: RegistryServer, provider: string, payload: unknown = { type: "bearer_token", token: "k" }) =>
  expect((await post(s, "/credentials", { provider, payload })).status).toBe(201);

const invoke = (s: RegistryServer, ns: string, op: string, args: Record<string, unknown> = {}) =>
  post(s, toolCallPath(ns, op), { args });

function stubFetch(body: (url: URL, init?: RequestInit) => unknown = () => ({})) {
  const sent: Array<{ url: URL; headers: Headers }> = [];
  vi.stubGlobal("fetch", async (input: string, init?: RequestInit) => {
    const url = new URL(input);
    sent.push({ url, headers: new Headers(init?.headers) });
    return Response.json(body(url, init));
  });
  return sent;
}

describe("standalone default bindings", () => {
  it("answer every contract with a clear unavailable error on a fresh server", async () => {
    const s = await boot();
    for (const def of defaultCatalog().interfaces) {
      const operation = builtinContractDescriptors(def.id)[0]!.operation;
      const res = await invoke(s, def.id, operation);
      const { error } = (await res.json()) as ToolErrorResponse;
      expect(["not_connected", "unavailable"], def.id).toContain(error.code);
      expect(error.message).toContain(`Interface ${def.id} has no available default implementation`);
      for (const entry of def.compat.filter((one) => one.host)) expect(error.message).toContain(`${entry.provider} (needs a host implementation)`);
    }
    const res = await s.router.request("/tools/namespaces");
    const { namespaces } = (await res.json()) as NamespaceListResponse;
    expect(namespaces.filter((ns) => ns.kind === "interface")).toEqual([]);
  });

  it("binds llm to a connected provider and reports on-device as unavailable", async () => {
    const vendor = await serve(llmVendor);
    vi.stubEnv("LLM_OPENAI_BASE_URL", `${vendor.url}/v1`);
    try {
      const s = await boot();
      await connect(s, "openai");
      const res = await invoke(s, "llm", "createChatCompletion", { messages: [{ role: "user", content: "hi" }] });
      expect(res.status).toBe(200);
      expect(((await res.json()) as { data: { object: string } }).data.object).toBe("chat.completion");
      expect(vendor.requests[0]!.headers["authorization"]).toBe("Bearer k");
      const ns = (await (await s.router.request("/tools/namespaces")).json()) as NamespaceListResponse;
      const llm = ns.namespaces.find((one) => one.id === "llm")!;
      expect(llm.compat!.find((entry) => entry.provider === "apple")).toMatchObject({ connected: false, unavailable: expect.any(String) });
    } finally {
      vi.unstubAllEnvs();
      await vendor.close();
    }
  });

  it("skips host entries when a vendor credential is connected", async () => {
    const s = await boot();
    stubFetch(() => ({ name: "app", full_name: "acme/app", owner: { login: "acme" } }));
    await connect(s, "github");
    const res = await invoke(s, "vcs", "repos.get", { owner: "acme", repo: "app" });
    expect(res.status).toBe(200);
  });
});

describe("host implementations", () => {
  it("run in-process hosts with the resolved binding and advertise their tools", async () => {
    const seen: unknown[] = [];
    const s = await boot({
      hostImplementations: [
        { interface: "vfs", provider: "local-directory", call: async (_ctx, op, args, binding) => (seen.push([op, args, binding]), { path: args["path"] }) },
        {
          interface: "vcs",
          provider: defaultCatalog().interfaces.find((d) => d.id === "vcs")!.compat[0]!.provider,
          call: async () => [],
          tools: [{ operation: "log", summary: "Log", effect: "observation", inputSchema: { type: "object" }, outputSchema: { type: "array" } }],
        },
      ],
    });
    await post(s, "/profiles", { name: "default", target: { kind: "interface", interface: "vfs" }, provider: "local-directory", options: { root: "/srv" } });
    const result = await s.dispatch(adminCtx({ tenantId: DEFAULT_TENANT_ID }), "vfs", "stat", { path: "a" });
    expect(result).toMatchObject({ data: { path: "a" } });
    expect(seen).toEqual([["stat", { path: "a" }, { interface: "vfs", provider: "local-directory", profile: "default", options: { root: "/srv" } }]]);
    const tools = ((await (await s.router.request("/tools")).json()) as ToolListResponse).tools;
    expect(tools.filter((t) => t.namespace === "vfs")).toHaveLength(5);
    expect(tools.filter((t) => t.namespace === "vcs").map((t) => t.operation)).toEqual(["log"]);
  });

  it("run adapter modules a host supplies", async () => {
    const s = await boot({
      hostImplementations: [{ interface: "stt", provider: "local", module: { createLocalClient: async () => createFakeSttDriver() } }],
    });
    const opened = (await (await invoke(s, "stt", "open")).json()) as { data: { sessionId: string } };
    const { sessionId } = opened.data;
    const pushed = (await (await invoke(s, "stt", "push", { sessionId, audio: "AAAA", seq: 0 })).json()) as { data: { events: unknown[] } };
    expect(pushed.data.events).toHaveLength(2);
    await expect(s.dispatch(adminCtx({ tenantId: DEFAULT_TENANT_ID, principal: "other" }), "stt", "close", { sessionId })).rejects.toMatchObject({ status: 404 });
    const closed = (await (await invoke(s, "stt", "close", { sessionId })).json()) as { data: { text: string } };
    expect(closed.data.text).toBe("hello");
  });

  it("reject implementations of entries that are not host entries", async () => {
    await expect(boot({ hostImplementations: [{ interface: "sql", provider: "postgres", call: async () => null }] })).rejects.toThrow(/no host entry/u);
  });
});

describe("LLM aliases with their own provider", () => {
  it.each([
    ["anthropic", "createMessage", "api.anthropic.com", "x-api-key", "https://api.anthropic.com/v1"],
    ["gemini", "listModels", "generativelanguage.googleapis.com", "x-goog-api-key", "https://generativelanguage.googleapis.com/v1beta/openai"],
  ])("%s dispatches its own operations and the chat operation", async (id, own, host, header, chatRoot) => {
    const s = await boot();
    await connect(s, id);
    const sent = stubFetch((url) =>
      url.pathname.endsWith("/chat/completions")
        ? { id: "1", created: 1, model: "m", choices: [{ index: 0, message: { role: "assistant", content: "x" }, finish_reason: "stop" }] }
        : {},
    );
    const tools = ((await (await s.router.request(`/tools?namespace=${id}`)).json()) as ToolListResponse).tools;
    const operations = tools.map((tool) => tool.operation);
    expect(operations).toContain(own);
    expect(operations).toContain("createChatCompletion");

    expect((await invoke(s, id, "listModels")).status).toBe(200);
    expect(sent[0]!.url.host).toBe(host);
    expect(sent[0]!.headers.get(header)).toBe("k");
    expect(sent[0]!.headers.get("authorization")).toBeNull();
    expect(sent[0]!.url.pathname).not.toContain("openai");

    expect((await invoke(s, id, "createChatCompletion", { messages: [{ role: "user", content: "hi" }] })).status).toBe(200);
    expect(sent[1]!.url.href).toBe(`${chatRoot}/chat/completions`);
    expect(sent[1]!.headers.get("authorization")).toBe("Bearer k");
  });

  it("runs chat-only aliases on the llm adapter", async () => {
    const s = await boot();
    await connect(s, "openrouter", { type: "api_key", value: "k2" });
    const sent = stubFetch(() => ({ data: [{ id: "m" }] }));
    expect((await invoke(s, "openrouter", "listModels")).status).toBe(200);
    expect(sent[0]!.url.href).toBe("https://openrouter.ai/api/v1/models");
    expect(sent[0]!.headers.get("authorization")).toBe("Bearer k2");
  });
});
