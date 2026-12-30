/** Grant access levels, empty narrowing, filtered discovery, and admin-only credential writes. */

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { defaultCatalog } from "../src/catalog/default.js";
import { buildMcpServer } from "../src/mcp/server.js";
import { createRegistryServer } from "../src/server.js";
import { SCHEMA_DDL } from "../src/storage/schema.js";
import { createSqliteClient } from "../src/storage/sql-client.js";
import { createSqlStorage } from "../src/storage/sql-storage.js";
import { adminCtx, ctx, fakeProviderModule, TEST_CATALOG } from "./helpers.js";
import type { CallContext, RegistryServer, RegistryServerOptions } from "../src/config/types.js";
import type { GrantAccess } from "../src/storage/types.js";

const admin = adminCtx({ principal: "admin" });
const member = ctx({ groupIds: ["agents"] });
const agents = { kind: "group" as const, id: "agents" };
const bearer = { type: "bearer_token" as const, token: "secret" };

let server: RegistryServer;
let calls: ReturnType<typeof fakeProviderModule>["calls"];
let profileId: string;

async function start(overrides: Partial<RegistryServerOptions> = {}) {
  server = await createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    // The bearer token names the caller: "admin" or a member.
    auth: {
      mode: "api-key",
      init: async () => undefined,
      authenticate: async (req) => ({ sub: req.header("authorization") ?? "", claims: {} }),
    },
    tenancy: {
      mode: "external",
      resolve: async ({ sub }) => ({
        tenantId: "t1",
        role: sub === "admin" ? "admin" : "member",
        groupIds: sub === "admin" ? [] : ["agents"],
      }),
    },
    catalog: TEST_CATALOG,
    ...overrides,
  });
  const fake = fakeProviderModule("createGithubClient");
  calls = fake.calls;
  server.executor.setModuleForTesting("@utdk/clients/github", fake.mod);
  server.executor.setModuleForTesting("@utdk/clients/slack", fakeProviderModule("createSlackClient").mod);
  await server.resolveDeps.credentials.create("t1", "admin", { provider: "github", payload: bearer });
  profileId = (await server.stores.profiles.getByName("t1", "provider", "github", "default"))!.id;
}

const grant = (access?: GrantAccess, id = profileId) =>
  server.resolveDeps.profileService.grant(admin, id, agents, access);

async function http(who: string, method: string, path: string, body?: unknown) {
  const res = await server.router.request(path, {
    method,
    headers: { authorization: who, "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: res.status, body: (await res.json()) as any };
}

const listed = async (who: CallContext) =>
  (await server.discovery.discover(who)).map((tool) => `${tool.namespace}.${tool.operation}`);

async function mcp(who: CallContext, name: string, args: Record<string, unknown> = {}) {
  const built = await buildMcpServer({ dispatcher: server.dispatcher }, who);
  const handler = (built as any)._requestHandlers.get("tools/call");
  return (await handler(
    { method: "tools/call", params: { name, arguments: args } },
    { signal: new AbortController().signal },
  )) as { content: Array<{ text: string }>; isError?: boolean };
}

describe("grant access", () => {
  beforeEach(() => start());
  afterEach(() => server.close());

  it("a read grant admits observations and refuses actions on every surface", async () => {
    await grant("read");
    await expect(server.dispatch(member, "github", "repos.get", {})).resolves.toMatchObject({ kind: "json" });
    expect((await http("user-1", "POST", "/tools/github/repos.get", { args: {} })).status).toBe(200);

    await expect(server.dispatch(member, "github", "query", {})).rejects.toMatchObject({
      status: 403,
      error: { code: "permission_denied" },
    });
    expect((await http("user-1", "POST", "/tools/github/query", { args: {} })).status).toBe(403);
    await expect(
      server.runScript(member, { source: "return await tools.github.query({});", namespaces: ["github"] }),
    ).rejects.toThrow(/read-only/u);
    expect((await mcp(member, "call_tool", { tool_name: "github.query", arguments: {} })).isError).toBe(true);

    expect(calls).toHaveLength(2);
    const refused = (await server.stores.audit.query("t1")).filter((row) => row.status === 403);
    expect(refused.length).toBeGreaterThanOrEqual(3);
  });

  it("treats an undescribed operation as an action", async () => {
    await grant("read");
    await expect(server.dispatch(member, "github", "createChatCompletion", {})).rejects.toMatchObject({
      status: 403,
    });
    expect(calls).toHaveLength(0);
  });

  it("defaults to full access and changes it in place", async () => {
    expect((await grant()).access).toBe("all");
    expect((await grant("read")).access).toBe("read");
    // Granting again without a level never widens.
    expect((await grant()).access).toBe("read");
    await expect(server.dispatch(member, "github", "query", {})).rejects.toMatchObject({ status: 403 });
    await grant("all");
    await expect(server.dispatch(member, "github", "query", {})).resolves.toBeDefined();
  });

  it("uses the widest grant the caller holds", async () => {
    await grant("read");
    await server.resolveDeps.profileService.grant(admin, profileId, { kind: "user", id: "user-1" }, "all");
    await expect(server.dispatch(member, "github", "query", {})).resolves.toBeDefined();
    await expect(server.dispatch({ ...member, principal: "user-2" }, "github", "query", {})).rejects.toMatchObject({
      status: 403,
    });
  });

  it("accepts access over HTTP and rejects unknown levels", async () => {
    const path = `/profiles/${profileId}/grants`;
    const made = await http("admin", "POST", path, { subject: agents, access: "read" });
    expect(made.status).toBe(201);
    expect(made.body.grant.access).toBe("read");
    expect((await http("admin", "POST", path, { subject: agents, access: "write" })).status).toBe(400);
    expect((await http("admin", "POST", path, { subject: agents, access: null })).status).toBe(400);
    expect((await http("user-1", "POST", path, { subject: agents, access: "all" })).status).toBe(403);
    const { grants } = (await http("admin", "GET", path)).body;
    expect(grants.find((g: any) => g.subjectId === "agents").access).toBe("read");
  });

  it("judges each profile separately", async () => {
    const other = await server.resolveDeps.profileService.create(admin, {
      name: "work",
      target: { kind: "provider", provider: "github" },
    });
    await grant("read");
    await grant("all", other.id);
    expect(await listed(member)).toContain("github.query");
    await expect(server.dispatch(member, "github", "query", {})).rejects.toMatchObject({ status: 403 });
    await expect(server.dispatch(member, "github", "query", {}, { profile: "work" })).resolves.toBeDefined();
  });
});

describe("grant access on interfaces and LLM aliases", () => {
  afterEach(() => server.close());

  it("reads effects from the contract for a host implementation", async () => {
    await start({
      hostImplementations: [{ interface: "agent", provider: "native", call: async (_c, op) => ({ op }) }],
    });
    const profile = await server.resolveDeps.profileService.create(admin, {
      name: "default",
      target: { kind: "interface", interface: "agent" },
      provider: "native",
    });
    await grant("read", profile.id);
    await expect(server.dispatch(member, "agent", "get", {})).resolves.toMatchObject({ data: { op: "get" } });
    await expect(server.dispatch(member, "agent", "run", {})).rejects.toMatchObject({ status: 403 });
  });

  it("reads effects from the module an alias dispatches to", async () => {
    const catalog = defaultCatalog();
    const alias = catalog.llmAliases.find((a) => a.id === "anthropic")!;
    await start({ catalog });
    const chat = {
      tools: [{ namespace: "llm", operation: "listModels", summary: "Models", effect: "observation", inputSchema: { type: "object" } }],
      createLlmAdapterClient: async () => ({ listModels: async () => ["m"], createChatCompletion: async () => ({}) }),
    };
    server.executor.setModuleForTesting(alias.moduleSpecifier!, chat);
    server.executor.setModuleForTesting("@utdk/clients/anthropic", fakeProviderModule("createAnthropicClient").mod);
    await server.resolveDeps.credentials.create("t1", "admin", { provider: "anthropic", payload: bearer });
    const profile = (await server.stores.profiles.getByName("t1", "provider", "anthropic", "default"))!;
    await grant("read", profile.id);
    await expect(server.dispatch(member, "anthropic", "listModels", {})).resolves.toMatchObject({ data: ["m"] });
    await expect(server.dispatch(member, "anthropic", "repos.get", {})).resolves.toBeDefined();
    await expect(server.dispatch(member, "anthropic", "query", {})).rejects.toMatchObject({ status: 403 });
    await expect(server.dispatch(member, "anthropic", "createChatCompletion", {})).rejects.toMatchObject({
      status: 403,
    });
  });

  it("enforces the effects in a generated manifest", async () => {
    await start({ catalog: defaultCatalog() });
    await grant("read");
    server.executor.reset();
    await expect(
      server.dispatch(member, "github", "issues.create", { owner: "o", repo: "r", title: "t" }),
    ).rejects.toMatchObject({ status: 403 });
    const tools = await server.discovery.discover(member);
    expect(tools.length).toBeGreaterThan(0);
    expect(tools.every((tool) => tool.effect === "observation")).toBe(true);
  });
});

describe("discovery follows grants", () => {
  beforeEach(() =>
    start({
      nativeServices: {
        notes: {
          meta: { label: "Notes", blurb: "", icon: "" },
          tools: [{ operation: "add", summary: "Add a note", effect: "action", inputSchema: { type: "object" } }],
          call: async () => null,
        },
      },
    }),
  );
  afterEach(() => server.close());

  const names = (body: any) => body.tools.map((t: any) => `${t.namespace}.${t.operation}`);

  it("hides what the caller cannot use, without waiting for the cache", async () => {
    expect(names((await http("admin", "GET", "/tools")).body)).toContain("github.query");
    expect(names((await http("user-1", "GET", "/tools")).body)).toEqual(["notes.add"]);
    expect(names((await http("user-1", "GET", "/tools/search?q=repository")).body)).toEqual([]);
    expect((await http("user-1", "GET", "/tools/namespaces")).body.namespaces.map((n: any) => n.id)).toEqual(["notes"]);

    await grant("read");
    expect(names((await http("user-1", "GET", "/tools")).body)).toEqual(["notes.add", "github.repos.get"]);
    const text = (await mcp(member, "list_tools")).content[0]!.text;
    expect(text).toContain("github.repos.get");
    expect(text).not.toContain("github.query");

    await server.resolveDeps.profileService.revoke(admin, profileId, agents);
    expect(names((await http("user-1", "GET", "/tools")).body)).toEqual(["notes.add"]);
  });

  it("lists only the profiles the caller holds", async () => {
    const other = await server.resolveDeps.profileService.create(admin, {
      name: "work",
      target: { kind: "provider", provider: "github" },
    });
    await grant("read", other.id);
    const github = (await server.discovery.namespaces(member)).find((n) => n.id === "github");
    expect(github?.profiles).toEqual(["work"]);
    expect(github?.defaultProfile).toBeUndefined();
    const result = await mcp(member, "call_tool", { tool_name: "github.repos.get", profile: "work", arguments: {} });
    expect(result.isError).toBeFalsy();
  });
});

describe("narrowing", () => {
  beforeEach(() => start());
  afterEach(() => server.close());

  it("an empty list allows no provider", async () => {
    await grant("all");
    for (const who of [member, admin]) {
      const none = { ...who, narrowedTo: [] };
      await expect(server.dispatch(none, "github", "repos.get", {})).rejects.toThrow(/narrowed scope/u);
      await expect(
        server.runScript(none, { source: "return await tools.github.repos.get({});", namespaces: ["github"] }),
      ).rejects.toThrow(/narrowed scope/u);
      expect(await listed(none)).toEqual([]);
      expect(await server.discovery.namespaces(none)).toEqual([]);
    }
    expect(calls).toHaveLength(0);
  });

  it("limits discovery to the narrowed providers", async () => {
    await server.resolveDeps.credentials.create("t1", "admin", { provider: "slack", payload: bearer });
    expect(await listed({ ...admin, narrowedTo: ["slack"] })).toEqual(["slack.repos.get", "slack.query"]);
    expect(await listed(admin)).toContain("github.query");
  });
});

describe("credential writes", () => {
  beforeEach(() => start());
  afterEach(() => server.close());

  it("are for admins only", async () => {
    const [existing] = await server.stores.credentials.list("t1");
    expect((await http("user-1", "POST", "/credentials", { provider: "slack", payload: bearer })).status).toBe(403);
    expect((await http("user-1", "DELETE", `/credentials/${existing!.id}`)).status).toBe(403);
    expect(await server.stores.credentials.list("t1")).toHaveLength(1);

    const made = await http("admin", "POST", "/credentials", { provider: "slack", payload: bearer });
    expect(made.status).toBe(201);
    expect((await http("admin", "DELETE", `/credentials/${made.body.credential.id}`)).status).toBe(200);
  });
});

describe("stored grants", () => {
  it("keep full access when the database predates access levels", async () => {
    const db = createSqliteClient({ url: "file::memory:" });
    await db.exec(SCHEMA_DDL.replace(/\n\s*access\s+TEXT,/u, ""));
    await db.run("INSERT INTO profile_grants VALUES ('t1', 'p1', 'group', 'agents', 'admin', '2026-01-01')");
    const storage = await createSqlStorage(db);
    expect((await storage.grants.grantedAccess("t1", [agents])).get("p1")).toBe("all");
    await storage.grants.grant("t1", "p1", agents, "admin", "read");
    await createSqlStorage(db);
    expect((await storage.grants.grantedAccess("t1", [agents])).get("p1")).toBe("read");
    await db.run("UPDATE profile_grants SET access = 'mystery'");
    expect((await storage.grants.grantedAccess("t1", [agents])).get("p1")).toBe("read");
    await storage.close();
  });
});
