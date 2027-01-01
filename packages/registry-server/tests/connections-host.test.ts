/** Host implementations through the connections API. */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { rulesConformance } from "@utdk/rules/conformance";
import { fixtureRules } from "../../contracts/rules/__tests__/fixture.js";
import { openConnections, type ChargedCall, type Connections, type HostAdapter, type HostImplementation, type OpenOptions } from "../src/connections/index.js";
import { resetCredentialCipher } from "../src/credentials/cipher.js";
import { llmVendor, serve } from "./contract-fixtures.js";

const me = { id: "user:me", member: true };
const open: Connections[] = [];
const fails = (p: Promise<unknown>) => p.then(() => { throw new Error("expected failure"); }, (e) => e);

beforeAll(() => {
  process.env.CREDENTIALS_CIPHER_SECRET = "c".repeat(32);
  resetCredentialCipher();
});
afterAll(async () => {
  for (const c of open) await c.close();
});

const store = new Map<string, unknown>();
const kv: HostImplementation = {
  interface: "keyvalue",
  provider: "aprovan",
  call: async (ctx, op, args, binding) => {
    const key = `${ctx.workspaceId}/${String(args["key"])}`;
    if (op === "set") {
      store.set(key, args["value"]);
      return { key: args["key"], updatedAt: "now" };
    }
    return { key: args["key"], found: store.has(key), value: store.get(key), caller: ctx.userId, options: binding.options };
  },
};
const rules: HostImplementation = { interface: "rules", provider: "aprovan", call: (_c, _op, args) => fixtureRules.run(args as never) };
const notes: HostImplementation = {
  interface: "notes",
  provider: "mine",
  tools: [{ operation: "peek", summary: "Peek", effect: "observation", inputSchema: { type: "object" } }],
  call: async (_c, _op, _args, binding) => ({ credential: binding.credential ?? null }),
};

async function start(extra: Partial<OpenOptions> = { hostImplementations: [kv, rules] }, host: Partial<HostAdapter> = {}) {
  const dir = extra.dir ?? mkdtempSync(join(tmpdir(), "conn-host-"));
  const all = await openConnections({ dir, host: { name: "Test", ...host }, ...extra });
  open.push(all);
  return { all, dir, t: all.tenant("a") };
}

describe("host implementations in connections", () => {
  it("stay out unless the host supplies them", async () => {
    const { all, t } = await start({});
    expect(all.namespaces).not.toContain("rules");
    expect((await fails(t.bind({ interface: "keyvalue", provider: "aprovan" }))).status).toBe(400);
  });

  it("bind idempotently and run through grants, limits, and quotas", async () => {
    const charged: ChargedCall[] = [];
    const { all, t } = await start(undefined, { charge: (c) => void charged.push(c), policy: () => ({ maxConnections: 0 }) });
    expect(all.namespaces).toContain("rules");
    expect((await fails(t.call(me, "keyvalue", "get", { key: "k" }))).code).toBe("not_connected");

    const c = await t.bind({ interface: "keyvalue", provider: "aprovan", options: { shelf: 1 } });
    expect(c).toMatchObject({ kind: "api", namespace: "keyvalue", provider: "aprovan", name: "default", access: "all" });
    await t.grant(c.id, "client:1", "read");
    const again = await t.bind({ interface: "keyvalue", provider: "aprovan", limits: { rps: 50 } });
    expect(again).toMatchObject({ id: c.id, access: "all", limits: { rps: 50 } });
    expect(await t.grants("client:1")).toEqual({ [c.id]: "read" });

    await t.call(me, "keyvalue", "set", { key: "k", value: 7 });
    expect((await t.call({ id: "client:1" }, "keyvalue", "get", { key: "k" })).data).toMatchObject({ value: 7, caller: "client:1", options: { shelf: 1 } });
    expect(charged[0]).toMatchObject({ tenant: "a", caller: "user:me", provider: "aprovan", namespace: "keyvalue", operation: "set" });

    expect((await fails(t.call({ id: "client:1" }, "keyvalue", "set", { key: "k", value: 8 }))).status).toBe(403);
    expect((await fails(t.call({ id: "client:2" }, "keyvalue", "get", { key: "k" }))).status).toBe(403);
    expect((await fails(t.call({ ...me, uses: [] }, "keyvalue", "get", { key: "k" }))).status).toBe(403);
    expect((await t.tools("keyvalue", { id: "client:1" })).map((x) => x.operation)).toEqual(["get", "list"]);
    expect(await t.reads(me, "keyvalue", "get")).toBe(true);

    const reply = await t.mcp({ id: "client:1" }, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "call_tool", arguments: { tool_name: "keyvalue.get", arguments: { key: "k" } } } });
    expect(reply.body).toContain("client:1");

    expect((await fails(all.tenant("b").call(me, "keyvalue", "get", { key: "k" }))).code).toBe("not_connected");
    await t.remove(c.id);
    expect(await t.list()).toEqual([]);
  });

  it("survive reopening", async () => {
    const first = await start();
    const c = await first.t.bind({ interface: "keyvalue", provider: "aprovan", access: "read" });
    open.splice(open.indexOf(first.all), 1);
    await first.all.close();
    const { t } = await start({ dir: first.dir, hostImplementations: [kv] });
    expect(await t.bind({ interface: "keyvalue", provider: "aprovan" })).toMatchObject({ id: c.id, access: "read" });
  });

  it("pass the rules conformance suite", async () => {
    const { t } = await start();
    await t.bind({ interface: "rules", provider: "aprovan", access: "read", limits: { rps: 100, burst: 100 } });
    for (const one of rulesConformance(() => ({ call: async (op, args) => (await t.call(me, "rules", op, args)).data }))) await one.run();
  });

  it("accept extra catalog entries, with credentials kept out of results", async () => {
    const { all, t } = await start({
      hostImplementations: [notes, { ...kv, provider: "other" }],
      interfaces: [
        { id: "notes", label: "Notes", compat: [{ provider: "mine", credentialless: false }] },
        { id: "keyvalue", compat: [{ provider: "other" }] },
      ],
    });
    expect(all.interfaceLabel("notes")).toBe("Notes");
    expect((await fails(t.bind({ interface: "notes", provider: "mine" }))).status).toBe(400);
    const c = await t.bind({ interface: "notes", provider: "mine", token: "first-secret" });
    expect((await t.call(me, "notes", "peek", {})).data).toEqual({ credential: { type: "bearer_token", token: "[redacted]" } });
    expect((await t.bind({ interface: "notes", provider: "mine", token: "second-secret" })).id).toBe(c.id);
    expect(await t.redact("first-secret second-secret")).toBe("first-secret [redacted]");
    expect((await t.tools("notes", me)).map((x) => x.operation)).toEqual(["peek"]);
    await t.bind({ interface: "keyvalue", provider: "other" });
    expect(await t.list()).toHaveLength(2);
  });

  it("refuse conflicting and unusable entries", async () => {
    const { t } = await start(
      { hostImplementations: [kv, { ...kv, provider: "github" }], interfaces: [{ id: "keyvalue", compat: [{ provider: "github" }] }] },
      { policy: () => ({ advanced: true }) },
    );
    await t.bind({ interface: "keyvalue", provider: "aprovan" });
    expect((await fails(t.bind({ interface: "keyvalue", provider: "github" }))).status).toBe(409);
    expect((await fails(t.add({ provider: "github", interface: "keyvalue", token: "x", name: "two" }))).status).toBe(400);

    const entry = (id: string, provider = "mine") => ({ id, compat: [{ provider }] });
    await expect(start({ interfaces: [entry("github")] })).rejects.toThrow(/already a provider/u);
    await expect(start({ interfaces: [entry("keyvalue", "aprovan")] })).rejects.toThrow(/already has/u);
    await expect(start({ interfaces: [entry("Bad id")] })).rejects.toThrow(/usable/u);
    await expect(start({ interfaces: [entry("notes")], hostImplementations: [{ interface: "notes", provider: "mine", call: async () => 1 }] })).rejects.toThrow(/needs tools/u);
    await expect(start({ hostImplementations: [notes] })).rejects.toThrow(/no host entry/u);
  });

  it("bind avian and reach xai through llm", async () => {
    const vendor = await serve(llmVendor);
    try {
      const { t } = await start(
        { hostImplementations: [{ interface: "agent", provider: "avian", call: async (_c, op) => ({ op }) }], baseUrls: { xai: `${vendor.url}/v1` } },
        { policy: () => ({ advanced: true }) },
      );
      await t.bind({ interface: "agent", provider: "avian" });
      expect((await t.call(me, "agent", "run", { input: "hi" })).data).toEqual({ op: "run" });
      await t.add({ provider: "xai", interface: "llm", token: "xai-secret", access: "all" });
      const out = await t.call(me, "llm", "createChatCompletion", { messages: [{ role: "user", content: "hi" }] });
      expect(out.data).toMatchObject({ model: "grok-4.7" });
      expect(vendor.requests[0]!.headers["authorization"]).toBe("Bearer xai-secret");
    } finally {
      await vendor.close();
    }
  });
});
