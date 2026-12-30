/** The connections API: tenancy, policy, quotas, redaction, and deletion. */
import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  appFor,
  checkHostAdapter,
  checkHostParams,
  oauthAppsFromEnv,
  openConnections,
  type ChargedCall,
  type Connections,
  type HostAdapter,
  type OpenOptions,
} from "../src/connections/index.js";
import { resetCredentialCipher } from "../src/credentials/cipher.js";
import { createStorage } from "../src/storage/index.js";

const me = { id: "user:me", member: true };
const form = (token: string, more: object = {}) => ({ provider: "github", form: { fields: { [field]: token } }, ...more });
let field = "";
let upstream: Server;
let url = "";
const open: Connections[] = [];

beforeAll(async () => {
  process.env.CREDENTIALS_CIPHER_SECRET = "c".repeat(32);
  resetCredentialCipher();
  upstream = createServer((req, res) => {
    res.setHeader("content-type", "application/json");
    if (req.url === "/user") return res.end(JSON.stringify({ login: "octo", echo: req.headers.authorization }));
    if (req.url === "/repos/o/big") {
      res.write('{"x":"');
      res.write("y".repeat(20_000));
      return res.end('"}');
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ message: `nope ${req.headers.authorization}` }));
  });
  await new Promise<void>((r) => upstream.listen(0, "127.0.0.1", r));
  url = `http://127.0.0.1:${(upstream.address() as AddressInfo).port}`;
  const { t } = await start();
  field = (await t.catalog()).find((c) => c.id === "github")!.fields[0]!.id;
});
afterAll(async () => {
  for (const c of open) await c.close();
  upstream.close();
});

async function start(host: Partial<HostAdapter> = {}, extra: Partial<OpenOptions> = {}) {
  const dir = mkdtempSync(join(tmpdir(), "conn-"));
  const all = await openConnections({ dir, host: { name: "Test", ...host }, baseUrls: { github: url }, ...extra });
  open.push(all);
  return { all, dir, t: all.tenant("a") };
}
const fails = (p: Promise<unknown>) => p.then(() => { throw new Error("expected failure"); }, (e) => e);

describe("connections", () => {
  it("connects read-only, redacts secrets, and keeps tenants apart", async () => {
    const { all, dir, t } = await start();
    const c = await t.add(form("secret-token-a"));
    expect(c).toMatchObject({ namespace: "github", name: "default", access: "read" });
    const out = await t.call(me, "github", "users.getAuthenticated", {});
    expect(out.data).toEqual({ login: "octo", echo: "Bearer [redacted]" });
    const err = await fails(t.call(me, "github", "repos.get", { owner: "o", repo: "r" }));
    expect(err.message).not.toContain("secret-token-a");
    expect(JSON.stringify(err.toToolError())).not.toContain("secret-token-a");
    expect((await fails(t.call(me, "github", "issues.create", { owner: "o", repo: "r", title: "x" }))).status).toBe(403);
    expect((await t.calls(c.id)).length).toBeGreaterThan(0);

    const other = all.tenant("b");
    expect(await other.list()).toEqual([]);
    expect((await fails(other.call(me, "github", "users.getAuthenticated", {}))).code).toBe("not_connected");
    expect((await fails(other.remove(c.id))).status).toBe(404);
    expect((await fails(other.grant(c.id, "x", "all"))).status).toBe(404);
    for (const f of readdirSync(dir)) expect(readFileSync(join(dir, f)).includes("secret-token-a")).toBe(false);

    await t.remove(c.id);
    expect(await t.list()).toEqual([]);
  });

  it("enforces the host's policy", async () => {
    const { t } = await start({ policy: () => ({ maxConnections: 1 }), offers: (p) => p.id === "github" });
    expect((await t.catalog()).map((c) => c.id)).toEqual(["github"]);
    expect((await fails(t.add({ provider: "github", token: "x" }))).status).toBe(400);
    expect((await fails(t.add({ provider: "linear", form: {} }))).status).toBe(404);
    expect((await fails(t.servers.add({ name: "x", url: "https://x.example.com/mcp" }))).status).toBe(403);
    const c = await t.add({ ...form("secret-token-a"), options: { baseUrl: "http://evil" } });
    expect((await t.call(me, "github", "users.getAuthenticated", {})).data).toMatchObject({ login: "octo" });
    expect((await fails(t.update(c.id, { limits: { rps: 100 } }))).status).toBe(400);
    expect((await fails(t.add(form("secret-token-b")))).status).toBe(409);
    expect((await fails(t.call({ id: "host", member: true }, "github", "users.getAuthenticated", {}))).status).toBe(400);
  });

  it("leaves hand-written adapters out by default", async () => {
    const { t } = await start();
    const ids = (await t.catalog()).map((c) => c.id);
    expect(ids).toContain("github");
    expect(ids).not.toContain("postgres");
  });

  it("charges the host's quota inside dispatch, after grants", async () => {
    const charged: ChargedCall[] = [];
    const { t } = await start({
      charge: (call) => {
        if (charged.length) throw new Error("Daily limit reached");
        charged.push(call);
      },
    });
    const c = await t.add(form("secret-token-a"));
    await fails(t.call({ id: "stranger" }, "github", "users.getAuthenticated", {}));
    expect(charged).toHaveLength(0);
    await t.call(me, "github", "users.getAuthenticated", {});
    expect(charged[0]).toMatchObject({ tenant: "a", caller: "user:me", provider: "github" });
    const err = await fails(t.call(me, "github", "users.getAuthenticated", {}));
    expect(err).toMatchObject({ status: 429, code: "rate_limited", message: "Daily limit reached" });

    await t.setGrants("client:1", { [c.id]: "read" });
    const reply = await t.mcp({ id: "client:1" }, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "call_tool", arguments: { tool_name: "github.users.getAuthenticated", arguments: {} } } });
    expect(reply.body).toContain("Daily limit reached");
  });

  it("serves MCP only within a caller's grants", async () => {
    const { t } = await start();
    const c = await t.add(form("secret-token-a"));
    const ask = async () =>
      (await t.mcp({ id: "client:1" }, { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "call_tool", arguments: { tool_name: "github.users.getAuthenticated", arguments: {} } } })).body;
    expect(await ask()).toContain("forbidden");
    await t.grant(c.id, "client:1", "read");
    expect(await t.allGrants()).toEqual([{ caller: "client:1", id: c.id, access: "read" }]);
    expect(await ask()).toContain("octo");
    await t.revoke("client:1");
    expect(await t.grants("client:1")).toEqual({});
  });

  it("stops reading oversized responses", async () => {
    const { t } = await start({}, { maxResponseBytes: 5000 });
    await t.add(form("secret-token-a"));
    const err = await fails(t.call(me, "github", "repos.get", { owner: "o", repo: "big" }));
    expect(err.status).toBe(413);
  });

  it("checks host parameters", () => {
    expect(() => checkHostParams("jira", "https://{site}.atlassian.net", { site: "acme" })).not.toThrow();
    expect(() => checkHostParams("salesforce", "https://{instance}.salesforce.com/x", { instance: "acme.my" })).not.toThrow();
    expect(() => checkHostParams("jira", "https://{site}.atlassian.net", { site: "a:80" })).toThrow();
    expect(() => checkHostParams("datadog", "https://{subdomain}.{site}", { site: "datadoghq.eu" })).not.toThrow();
    expect(() => checkHostParams("datadog", "https://{subdomain}.{site}", { site: "evil.example" })).toThrow();
    expect(() => checkHostParams("x", "https://{host}", { host: "evil.example" })).toThrow();
  });

  it("uses each tenant's own OAuth app", async () => {
    const sent: string[] = [];
    const { all, t } = await start(
      { oauthApp: (tenant, p) => (tenant === "a" && p === "github" ? { clientId: "app-a", clientSecret: "app-secret-a" } : undefined) },
      {
        callbackUrl: "https://host.example.com/connect/callback",
        outbound: {
          fetch: async (_u, init) => {
            sent.push(String(init?.body));
            return Response.json({ access_token: "oauth-access-1", token_type: "bearer" });
          },
        },
      },
    );
    const offer = async (x = t) => (await x.catalog()).find((c) => c.id === "github")!.oauth!;
    expect((await offer()).configured).toBe(true);
    expect((await offer(all.tenant("b"))).configured).toBe(false);
    const { url: to } = await t.startOAuth({ provider: "github", binding: "b1", back: "/x" });
    const q = new URL(to).searchParams;
    expect(q.get("client_id")).toBe("app-a");
    const done = await t.finishOAuth({ binding: "b1", state: q.get("state")!, code: "c" });
    expect(done.back).toBe("/x");
    expect(sent[0]).toContain("app-secret-a");
    expect((await t.call(me, "github", "users.getAuthenticated", {})).data).toMatchObject({ echo: "Bearer [redacted]" });
  });

  it("forgets a tenant and prunes history", async () => {
    const { all, dir, t } = await start();
    const other = all.tenant("b");
    await t.add(form("secret-token-a"));
    await other.add(form("secret-token-b"));
    await t.call(me, "github", "users.getAuthenticated", {});
    await other.call(me, "github", "users.getAuthenticated", {});
    await t.forget();
    const store = await createStorage({ driver: "sqlite", dir });
    expect(await store.tenants.get("a")).toBeUndefined();
    expect(await store.credentials.list("a")).toEqual([]);
    expect(await store.audit.query("a")).toEqual([]);
    expect(await other.list()).toHaveLength(1);
    expect(await all.prune(1)).toBe(0);
    expect(await all.prune(-1)).toBe(1);
    await store.close();
    await t.add(form("secret-token-c"));
    expect(await t.list()).toHaveLength(1);
  });

  it("reads OAuth apps from the environment and checks adapters", async () => {
    const apps = oauthAppsFromEnv({ REGISTRY_OAUTH_GOOGLE_CLIENT_ID: "g", REGISTRY_OAUTH_GOOGLE_CLIENT_SECRET: "s", REGISTRY_OAUTH_REDIRECT_URI: "x" });
    expect(appFor(apps, "google/drive")?.clientId).toBe("g");
    expect(() => oauthAppsFromEnv({ REGISTRY_OAUTH_GITHUB_CLIENT_ID: "g" })).toThrow(/CLIENT_SECRET/);
    expect(await checkHostAdapter({ name: "ok" })).toEqual([]);
    expect(await checkHostAdapter({ name: "", policy: () => ({ maxConnections: 0 }) })).toHaveLength(2);
  });
});
