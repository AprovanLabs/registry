import { createHash } from "node:crypto";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { RegistryServer } from "../src/config/types.js";
import { buildMcpServer } from "../src/mcp/server.js";
import { describeTools, unwrapResult } from "../src/mcp-sources/tools.js";
import type { OutboundRequest } from "../src/net/outbound.js";
import { resolveProfile } from "../src/profiles/resolve.js";
import { admin, agents, failure, http, json, member, redirectUri, startServer } from "./connect-helpers.js";
import { adminCtx } from "./helpers.js";

const URL_ = "https://tools.example.com/mcp";
const schema = { type: "object" as const, properties: { q: { type: "string" } } };
const credential = { type: "bearer_token" as const, token: "tok" };

/** A remote MCP server built on the official SDK. */
function remote() {
  const state = {
    tools: [
      { name: "search", description: "Search things. Fast.", inputSchema: schema, annotations: { readOnlyHint: true } },
      { name: "delete-thing", description: "Delete a thing", inputSchema: schema },
      { name: "fail", inputSchema: schema },
      { name: "big", inputSchema: schema },
    ] as any[],
    calls: [] as Array<{ name: string; args: unknown; auth: string | null }>,
    token: "tok" as string | undefined,
    sessions: new Map<string, WebStandardStreamableHTTPServerTransport>(),
    opened: 0,
    challenge: 'Bearer realm="x"',
  };
  const build = (auth: () => string | null) => {
    const s = new Server({ name: "remote", version: "1" }, { capabilities: { tools: {} } });
    s.setRequestHandler(ListToolsRequestSchema, async (req) =>
      req.params?.cursor ? { tools: state.tools.slice(2) } : { tools: state.tools.slice(0, 2), nextCursor: "2" },
    );
    s.setRequestHandler(CallToolRequestSchema, async (req) => {
      const { name, arguments: args } = req.params;
      state.calls.push({ name, args, auth: auth() });
      if (name === "fail") return { isError: true, content: [{ type: "text", text: "nope" }] };
      if (name === "big") return { content: [{ type: "text", text: "x".repeat(50_000) }] };
      return { content: [{ type: "text", text: JSON.stringify({ name, args }) }] };
    });
    return s;
  };
  const handle = async (url: string, init: OutboundRequest = {}) => {
    const req = new Request(url, init);
    const auth = req.headers.get("authorization");
    if (state.token && auth !== `Bearer ${state.token}`) {
      return new Response("no", { status: 401, headers: { "www-authenticate": state.challenge } });
    }
    const id = req.headers.get("mcp-session-id");
    if (id) {
      const t = state.sessions.get(id);
      return t ? t.handleRequest(req) : new Response("gone", { status: 404 });
    }
    const t: WebStandardStreamableHTTPServerTransport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: () => crypto.randomUUID(),
      onsessioninitialized: (sid) => {
        state.opened++;
        state.sessions.set(sid, t);
      },
    });
    await build(() => auth).connect(t);
    return t.handleRequest(req);
  };
  return { state, handle };
}

let server: RegistryServer;
let mcp: ReturnType<typeof remote>;
const add = () => server.mcpSources.add(admin, { name: "acme", url: URL_, label: "Acme", credential });
const call = async (who = admin, op = "search", args: Record<string, unknown> = { q: "a" }) =>
  ((await server.dispatch(who, "mcp/acme", op, args)) as any).data;
const names = async (who = admin) => (await server.discovery.discover(who)).filter((t) => t.namespace === "mcp/acme").map((t) => t.operation);

beforeEach(async () => {
  mcp = remote();
  server = await startServer(undefined, { outbound: { fetch: mcp.handle, maxResponseBytes: 20_000 } });
});
afterEach(() => server.close());

describe("MCP sources", () => {
  it("connects and calls tools over a reused session", async () => {
    const { source, profile, credential: row } = await add();
    expect(source.namespace).toBe("mcp/acme");
    expect(source.tools.map((t) => t.operation)).toEqual(["search", "delete_thing", "fail", "big"]);
    expect(source.tools[0]).toMatchObject({ readOnly: false, suggestedReadOnly: true, summary: "Search things." });
    expect(profile.credentialId).toBe(row!.id);
    expect(JSON.stringify(await server.mcpSources.list(admin))).not.toContain('"tok"');

    const opened = mcp.state.opened;
    expect(await call()).toEqual({ name: "search", args: { q: "a" } });
    expect(await call(admin, "delete_thing")).toMatchObject({ name: "delete-thing" });
    expect(mcp.state.opened).toBe(opened + 1);
    mcp.state.sessions.clear();
    expect(await call()).toMatchObject({ name: "search" });
    expect(mcp.state.opened).toBe(opened + 2);

    expect((await failure(call(admin, "fail"))).message).toBe("nope");
    expect((await failure(call(admin, "missing"))).status).toBe(404);
    const ns = (await server.discovery.namespaces(admin)).filter((n) => n.id === "mcp/acme");
    expect(ns).toMatchObject([{ label: "Acme", kind: "provider", defaultProfile: "default" }]);
  });

  it("applies grants, access, narrowing, resource grants, limits, and audit", async () => {
    const { profile } = await add();
    expect((await failure(call(member))).status).toBe(403);
    expect(await names(member)).toEqual([]);
    expect((await failure(server.dispatch(adminCtx({ tenantId: "t2" }), "mcp/acme", "search", {}))).status).toBe(403);

    await server.resolveDeps.profileService.grant(admin, profile.id, agents, "read");
    expect((await failure(call(member))).status).toBe(403);
    expect(await names(member)).toEqual([]);

    await server.mcpSources.setReadOnly(admin, "acme", ["search"]);
    expect(await names(member)).toEqual(["search"]);
    expect(await call(member)).toMatchObject({ name: "search" });
    expect((await failure(call(member, "delete_thing"))).status).toBe(403);
    const resolved = await resolveProfile(server.resolveDeps, member, "mcp/acme");
    expect(await server.discovery.effectOf(resolved, "search")).toBe("observation");
    expect((await failure(call({ ...member, narrowedTo: [] }))).status).toBe(403);

    await server.stores.resourceGrants.create("t1", {
      subject: { kind: "group", id: "agents" },
      capability: "mcp/acme.*",
      resourcePattern: "https://ok.example/*",
      credentialLevel: "workspace-token",
      grantedBy: "admin",
    });
    expect((await failure(call(member, "search", { url: "https://bad.example/x" }))).status).toBe(403);

    await server.resolveDeps.profileService.update(admin, profile.id, { limits: { budget: 1 } });
    await call();
    expect((await failure(call())).error.code).toBe("rate_limited");
    expect(mcp.state.calls).toHaveLength(2);
    const audit = await server.stores.audit.query("t1");
    expect(audit.some((a) => a.namespace === "mcp/acme" && a.status === 403)).toBe(true);
  });

  it("is reachable through the served MCP endpoint", async () => {
    await add();
    const built = await buildMcpServer({ dispatcher: server.dispatcher }, admin);
    const handler = (built as any)._requestHandlers.get("tools/call");
    const out = await handler(
      { method: "tools/call", params: { name: "call_tool", arguments: { tool_name: "mcp/acme.search", arguments: {} } } },
      { signal: new AbortController().signal },
    );
    expect(out.isError).toBeFalsy();
    expect(mcp.state.calls).toHaveLength(1);
  });

  it("ignores a profile baseUrl", async () => {
    const { profile } = await add();
    await server.resolveDeps.profileService.update(admin, profile.id, { options: { baseUrl: "https://evil.example" } });
    expect((await resolveProfile(server.resolveDeps, admin, "mcp/acme")).baseUrl).toBeUndefined();
  });

  it("refreshes tools and keeps marks only on unchanged ones", async () => {
    await add();
    await server.mcpSources.setReadOnly(admin, "acme", ["search", "delete_thing"]);
    mcp.state.tools[1].description = "Delete everything";
    mcp.state.tools.push({ name: "extra", inputSchema: schema });
    const next = await server.mcpSources.refresh(admin, "acme");
    expect(next.tools.filter((t) => t.readOnly).map((t) => t.operation)).toEqual(["search"]);
    expect(await names()).toContain("extra");
    expect((await server.stores.audit.query("t1")).some((a) => a.operation === "tools/list")).toBe(true);
  });

  it("bounds results", async () => {
    await add();
    expect(await call(admin, "big")).toMatchObject({ truncated: true });
    await server.mcpSources.setReadOnly(admin, "acme", ["big"]);
    expect((await failure(call(admin, "big"))).status).toBe(400);
  });

  it("cancels a call", async () => {
    await add();
    const controller = new AbortController();
    const pending = failure(server.dispatch(admin, "mcp/acme", "search", {}, { signal: controller.signal }));
    controller.abort();
    expect((await pending).error.code).toBe("cancelled");
  });

  it("manages sources over HTTP as admin only", async () => {
    const body = { name: "acme", url: URL_, credential };
    expect((await http(server, "member", "POST", "/mcp-sources", body)).status).toBe(403);
    expect((await http(server, "member", "GET", "/mcp-sources")).status).toBe(403);
    const anon = await http(server, "admin", "POST", "/mcp-sources", { name: "acme", url: URL_ });
    expect(anon).toMatchObject({ status: 400, body: { error: { code: "not_connected" } } });
    expect((await http(server, "admin", "POST", "/mcp-sources", { ...body, name: "Bad Name" })).status).toBe(400);
    const hostHeader = { type: "api_key", value: "v", headerName: "Host" };
    expect((await http(server, "admin", "POST", "/mcp-sources", { ...body, credential: hostHeader })).status).toBe(400);
    expect((await http(server, "admin", "POST", "/mcp-sources", body)).status).toBe(201);
    expect((await http(server, "admin", "POST", "/mcp-sources", body)).status).toBe(409);
    expect((await http(server, "other", "GET", "/mcp-sources/acme")).status).toBe(404);
    expect((await http(server, "admin", "PATCH", "/mcp-sources/acme", { readOnly: ["zzz"] })).status).toBe(400);
    expect((await http(server, "admin", "PATCH", "/mcp-sources/acme", { readOnly: ["search"] })).status).toBe(200);
    expect((await http(server, "admin", "POST", "/tools/mcp%2Facme/search", { args: {} })).status).toBe(200);
    expect((await http(server, "admin", "DELETE", "/mcp-sources/acme")).status).toBe(200);
    expect(await server.stores.profiles.list("t1")).toEqual([]);
    expect(await server.stores.credentials.list("t1")).toEqual([]);
    expect((await failure(call())).status).toBe(403);
  });

  it("connects a server without a credential", async () => {
    mcp.state.token = undefined;
    const { credential: row, profile } = await server.mcpSources.add(admin, { name: "acme", url: URL_ });
    expect(row).toBeUndefined();
    expect(await server.resolveDeps.profileService.listGrants(admin, profile.id)).toHaveLength(1);
    expect(await names()).toHaveLength(4);
    expect(await call()).toMatchObject({ name: "search" });
  });

  it("refuses private addresses by default", async () => {
    const guarded = await startServer(undefined);
    for (const url of ["https://127.0.0.1/mcp", "https://169.254.169.254/", "http://tools.example.com/mcp"]) {
      expect((await failure(guarded.mcpSources.add(admin, { name: "x", url }))).status).toBe(400);
    }
    await guarded.close();
  });
});

describe("MCP OAuth", () => {
  let grants: URLSearchParams[];
  let registered: any;
  let meta: Record<string, unknown>;
  let resource: string;

  beforeEach(async () => {
    await server.close();
    grants = [];
    registered = undefined;
    resource = URL_;
    mcp.state.challenge = 'Bearer resource_metadata="https://tools.example.com/meta", scope="read write"';
    meta = {
      issuer: "https://auth.example.com/t",
      authorization_endpoint: "https://auth.example.com/authorize",
      token_endpoint: "https://auth.example.com/token",
      registration_endpoint: "https://auth.example.com/register",
      code_challenge_methods_supported: ["S256"],
      authorization_response_iss_parameter_supported: true,
    };
    let n = 0;
    server = await startServer(
      async (url, init = {}) => {
        if (url === URL_) return mcp.handle(url, init);
        if (url === "https://tools.example.com/meta") return json({ resource, authorization_servers: ["https://auth.example.com/t"] });
        if (url === "https://auth.example.com/.well-known/oauth-authorization-server/t") return json(meta);
        if (url === "https://auth.example.com/register") {
          registered = JSON.parse(init.body!);
          return json({ client_id: "dyn" }, 201);
        }
        if (url === "https://auth.example.com/token") {
          grants.push(new URLSearchParams(init.body));
          mcp.state.token = `oat-${++n}`;
          return json({ access_token: mcp.state.token, refresh_token: `r-${n}`, expires_in: 3600 });
        }
        return new Response("", { status: 404 });
      },
      { oauth: { redirectUri, clientName: "Test" } },
    );
  });
  const start = () => server.oauth.start(admin, { mcp: { name: "acme", url: URL_ } });

  it("discovers, registers, connects, and refreshes", async () => {
    const started = await start();
    const q = new URL(started.authorizationUrl).searchParams;
    expect(registered).toMatchObject({ client_name: "Test", redirect_uris: [redirectUri], token_endpoint_auth_method: "none" });
    expect(q.get("resource")).toBe(URL_);
    expect(q.get("scope")).toBe("read write");
    expect(await server.mcpSources.list(admin)).toEqual([]);

    const done = await server.oauth.finish(admin, { state: started.state, code: "c", iss: "https://auth.example.com/t" });
    expect(done.source?.namespace).toBe("mcp/acme");
    expect(done.credential.level).toBe("workspace-oauth");
    expect(grants[0]!.get("client_id")).toBe("dyn");
    expect(grants[0]!.has("client_secret")).toBe(false);
    expect(grants[0]!.get("resource")).toBe(URL_);
    expect(createHash("sha256").update(grants[0]!.get("code_verifier")!).digest("base64url")).toBe(q.get("code_challenge"));

    await call();
    mcp.state.token = "revoked";
    await call();
    expect(grants[1]!.get("grant_type")).toBe("refresh_token");
    expect(grants[1]!.get("resource")).toBe(URL_);
    expect(mcp.state.calls.map((c) => c.auth)).toEqual(["Bearer oat-1", "Bearer oat-2"]);

    registered = undefined;
    await server.oauth.start(admin, { credentialId: done.credential.id });
    expect(registered).toBeUndefined();
  });

  it("refuses mismatched metadata and issuers", async () => {
    const started = await start();
    expect((await failure(server.oauth.finish(admin, { state: started.state, code: "c" }))).status).toBe(400);
    expect(grants).toHaveLength(0);
    resource = "https://other.example.com/mcp";
    expect((await failure(start())).status).toBe(502);
    resource = URL_;
    meta["issuer"] = "https://other.example.com";
    expect((await failure(start())).status).toBe(502);
    meta["issuer"] = "https://auth.example.com/t";
    delete meta["registration_endpoint"];
    expect((await failure(start())).message).toMatch(/clientId/u);
    const own = await server.oauth.start(admin, { mcp: { name: "acme", url: URL_ }, client: { clientId: "pre" } });
    expect(new URL(own.authorizationUrl).searchParams.get("client_id")).toBe("pre");
  });
});

describe("MCP tool mapping", () => {
  it("gives every tool a distinct, safe operation", () => {
    const tools = describeTools(["a-b", "a_b", "a.b", "then", "__proto__", "1x", "!!"].map((name) => ({ name })));
    expect(tools.map((t) => t.operation)).toEqual(["a_b_2", "a_b", "a_b_3", "then_", "__proto___", "_1x", "tool"]);
  });

  it("keeps stored schemas small", () => {
    const properties = Object.fromEntries(Array.from({ length: 100 }, (_, i) => [`p${i}`, { type: "string", description: "d".repeat(200) }]));
    const tools = describeTools(Array.from({ length: 200 }, (_, i) => ({ name: `t${i}`, inputSchema: { type: "object", properties } })));
    expect(JSON.stringify(tools).length).toBeLessThan(256 * 1024);
  });

  it("unwraps results", () => {
    expect(unwrapResult({ structuredContent: { a: 1 }, content: [] })).toEqual({ a: 1 });
    expect(unwrapResult({ content: [{ type: "text", text: "hello" }] })).toBe("hello");
    expect(unwrapResult({ content: [{ type: "text", text: "[1]" }] })).toEqual([1]);
    expect(unwrapResult({ content: [] })).toBeNull();
    const image = { type: "image", data: "AA", mimeType: "image/png" };
    expect(unwrapResult({ content: [image] })).toEqual({ content: [image] });
  });
});

describe("stateless MCP", () => {
  it("speaks 2026-07-28 with mirrored headers", async () => {
    await server.close();
    const seen: Array<{ method: string; headers: Record<string, string> }> = [];
    server = await startServer(async (_url, init = {}) => {
      const { id, method, params } = JSON.parse(init.body!);
      const headers = init.headers!;
      seen.push({ method, headers });
      expect(headers["mcp-protocol-version"]).toBe("2026-07-28");
      expect(headers["mcp-method"]).toBe(method);
      expect(params._meta["io.modelcontextprotocol/protocolVersion"]).toBe("2026-07-28");
      const reply = (result: object) => json({ jsonrpc: "2.0", id, result: { resultType: "complete", ...result } });
      if (method === "server/discover") return reply({ supportedVersions: ["2026-07-28"], capabilities: {} });
      if (method === "tools/list") {
        return reply({
          tools: [
            { name: "q", inputSchema: { type: "object", properties: { o: { type: "object", properties: { r: { type: "string", "x-mcp-header": "Region" } } } } } },
            { name: "ask", inputSchema: schema },
            { name: "broken", inputSchema: { type: "object", properties: { n: { type: "number", "x-mcp-header": "N" } } } },
          ],
        });
      }
      if (params.name === "ask") return reply({ resultType: "input_required", inputRequests: {} });
      return reply({ structuredContent: [1, 2], content: [] });
    });
    const { source } = await add();
    expect(source.tools.map((t) => t.name)).toEqual(["q", "ask"]);
    expect(await call(admin, "q", { o: { r: "é" } })).toEqual([1, 2]);
    expect(seen.at(-1)!.headers).toMatchObject({ "mcp-name": "q", "mcp-param-region": "=?base64?w6k=?=" });
    expect((await failure(call(admin, "ask"))).message).toMatch(/interactive input/u);
  });
});
