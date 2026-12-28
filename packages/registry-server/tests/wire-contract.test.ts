/**
 * The call contract shared by HTTP, the script sandbox, `@utdk/remote`, and
 * MCP: one envelope, one set of error codes, and call options that reach
 * dispatch from every caller.
 */

import { serve } from "@hono/node-server";
import {
  isToolErrorResponse,
  toolCallPath,
  unwrapToolResult,
  type CallOptions,
  type ToolArgs,
  type ToolCallRequest,
  type ToolError,
  type ToolErrorResponse,
} from "@utdk/protocol";
import { createRegistryClient, type RegistryClient } from "@utdk/remote";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProviderExecutor } from "../src/executor/index.js";
import { buildMcpServer } from "../src/mcp/server.js";
import { createRegistryServer } from "../src/server.js";
import { DEFAULT_TENANT_ID } from "../src/tenancy/index.js";
import { adminCtx, fakeProviderModule, TEST_CATALOG } from "./helpers.js";
import type { AddressInfo } from "node:net";
import type { RegistryServer, RegistryServerOptions } from "../src/config/types.js";

let server: RegistryServer;
let upstream: (url: URL, init: RequestInit) => Response | Promise<Response>;
const requests: Array<{ url: URL; init: RequestInit }> = [];
const local = adminCtx({ tenantId: DEFAULT_TENANT_ID, principal: "local" });

async function boot(overrides: Partial<RegistryServerOptions> = {}): Promise<RegistryServer> {
  return createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: { mode: "none" },
    tenancy: { mode: "single" },
    catalog: TEST_CATALOG,
    ...overrides,
  });
}

async function connect(registry: RegistryServer, provider: string, tenant = DEFAULT_TENANT_ID) {
  const res = await registry.router.request("/credentials", {
    method: "POST",
    headers: { "content-type": "application/json", "x-registry-tenant": tenant },
    body: JSON.stringify({ provider, payload: { type: "bearer_token", token: "tok" } }),
  });
  expect(res.status).toBe(201);
}

function clientFor(registry: RegistryServer, options: Partial<Parameters<typeof createRegistryClient>[0]> = {}) {
  return createRegistryClient({
    baseUrl: "http://registry.test/",
    fetchImpl: ((input, init) => registry.router.fetch(new Request(input, init))) as typeof fetch,
    policy: { retry: { attempts: 1 } },
    ...options,
  });
}

async function post(body: unknown, operation = "repos.get", init: RequestInit = {}, registry = server) {
  return registry.router.request(toolCallPath("github", operation), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    ...init,
  });
}

type Outcome = { ok: true; data: unknown } | { ok: false; error: ToolError };
type Caller = (operation: string, args: ToolArgs, options?: CallOptions) => Promise<Outcome>;

const httpCaller: Caller = async (operation, args, options) => {
  const body: ToolCallRequest = { args, ...(options ? { options } : {}) };
  const res = await post(body, operation);
  const json: unknown = await res.json();
  if (res.ok) return { ok: true, data: unwrapToolResult(json) };
  expect(isToolErrorResponse(json)).toBe(true);
  const { error } = json as ToolErrorResponse;
  expect(error.status).toBe(res.status);
  return { ok: false, error };
};

const sandboxCaller: Caller = (operation, args, options) =>
  server.runScript(local, {
    input: { args, options: options ?? null },
    namespaces: ["github"],
    timeoutMs: 10_000,
    source: `
      export default async function run(input) {
        const github = input.options ? tools.github.client({ options: input.options }) : tools.github;
        try {
          return { ok: true, data: await github.${operation}(input.args) };
        } catch (err) {
          const { code, message, status, requestId, upstream, retryAfterMs } = err;
          return { ok: false, error: { code, message, status, requestId, upstream, retryAfterMs } };
        }
      }
    `,
  }) as Promise<Outcome>;

const remoteCaller: Caller = async (operation, args, options) => {
  const client: RegistryClient = clientFor(server);
  let node: any = client.namespace("github");
  if (options) node = node.client({ options });
  for (const part of operation.split(".")) node = node[part];
  try {
    return { ok: true, data: await node(args) };
  } catch (err) {
    return { ok: false, error: (err as { error: ToolError }).error };
  }
};

const mcpCaller: Caller = async (operation, args, options) => {
  const mcp = await buildMcpServer(
    { dispatcher: server.dispatcher, resolveDeps: server.resolveDeps },
    { ...local, source: { type: "mcp" } },
  );
  const handlers = (mcp as unknown as {
    _requestHandlers: Map<string, (req: unknown, extra: unknown) => Promise<unknown>>;
  })._requestHandlers;
  const result = (await handlers.get("tools/call")!(
    {
      method: "tools/call",
      params: {
        name: "call_tool",
        arguments: { tool_name: `github.${operation}`, arguments: args, ...(options ? { options } : {}) },
      },
    },
    { signal: new AbortController().signal },
  )) as { content: Array<{ text: string }>; isError?: boolean };
  if (result.isError) {
    return { ok: false, error: (JSON.parse(result.content[1]!.text) as ToolErrorResponse).error };
  }
  return { ok: true, data: JSON.parse(result.content[0]!.text) };
};

beforeEach(async () => {
  requests.length = 0;
  upstream = (url) => Response.json({ path: url.pathname, query: Object.fromEntries(url.searchParams) });
  const realFetch = globalThis.fetch;
  vi.stubGlobal("fetch", async (input: string | URL | Request, init: RequestInit = {}) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.hostname === "127.0.0.1") return realFetch(input, init);
    requests.push({ url, init });
    return upstream(url, init);
  });
  server = await boot();
  await connect(server, "github");
});

afterEach(async () => {
  vi.unstubAllGlobals();
  await server.close();
});

const repo = { owner: "o", repo: "r" };

describe.each<[string, Caller]>([
  ["HTTP", httpCaller],
  ["sandbox", sandboxCaller],
  ["@utdk/remote", remoteCaller],
  ["MCP", mcpCaller],
])("%s caller", (name, call) => {
  it("returns the unwrapped result", async () => {
    expect(await call("repos.get", repo)).toEqual({ ok: true, data: { path: "/repos/o/r", query: {} } });
  });

  it("applies call options under explicit args", async () => {
    const outcome = await call("repos.listForUser", { username: "ann", per_page: 5 }, { sort: "updated", per_page: 50 });
    expect(outcome).toEqual({
      ok: true,
      data: { path: "/users/ann/repos", query: { sort: "updated", per_page: "5" } },
    });
  });

  it("refuses transport configuration in call options", async () => {
    await expect(call("repos.get", repo, { baseUrl: "https://evil.test" })).resolves.toMatchObject({
      ok: false,
      error: { code: "invalid_argument", status: 400 },
    });
    expect(requests).toHaveLength(0);
  });

  const cases: Array<[string, string, ToolArgs, Response | undefined, number]> = [
    ["invalid_argument", "repos.get", { owner: "o" }, undefined, 400],
    ["unauthenticated", "repos.get", repo, Response.json({ message: "Bad credentials" }, { status: 401 }), 401],
    ["rate_limited", "repos.get", repo, new Response("slow", { status: 429, headers: { "retry-after": "2" } }), 429],
    ["upstream_error", "repos.get", repo, new Response("oops", { status: 500 }), 502],
  ];
  // MCP refuses unknown tool names before dispatch.
  if (name !== "MCP") cases.push(["not_found", "repos.missing", {}, undefined, 404]);

  it.each(cases)("reports %s", async (code, operation, args, response, status) => {
    if (response) upstream = () => response.clone();
    const outcome = await call(operation, args);
    expect(outcome).toMatchObject({ ok: false, error: { code, status } });
    const error = (outcome as { error: ToolError }).error;
    expect(error.requestId).toBeTruthy();
    if (response) expect(error.upstream?.status).toBe(response.status);
    if (code === "rate_limited") expect(error.retryAfterMs).toBe(2000);
  });
});

describe("HTTP envelope", () => {
  it("answers malformed bodies with invalid_argument", async () => {
    for (const body of ["{", "[]", '{"args":{},"credential":{"type":"other"}}']) {
      const res = await post({}, "repos.get", { body });
      expect(res.status).toBe(400);
      expect(((await res.json()) as ToolErrorResponse).error.code).toBe("invalid_argument");
    }
  });

  it("uses the same error shape on other routes", async () => {
    const res = await server.router.request("/profiles/missing");
    expect(((await res.json()) as ToolErrorResponse).error.code).toBe("not_found");
  });

  it("overrides profile options with call options on defaultsFor operations", async () => {
    const { mod, calls } = fakeProviderModule("createPostgresClient");
    server.executor.setModuleForTesting("@utdk/clients/postgres", mod);
    await connect(server, "postgres");
    await server.resolveDeps.profileService.create(local, {
      name: "docs",
      target: { kind: "interface", interface: "sql" },
      provider: "postgres",
      options: { database: "docs", schema: "public" },
    });
    await server.dispatch(local, "sql", "query", { sql: "select 1" }, { profile: "docs", options: { database: "ops" } });
    expect(calls[0]?.args).toEqual({ database: "ops", schema: "public", sql: "select 1" });
  });

  it("sends stream failures in-band in the error shape", async () => {
    const client = clientFor(server);
    const events: unknown[] = [];
    for await (const event of client.stream("github", "repos.get", repo)) events.push(event);
    expect(events).toEqual([{ path: "/repos/o/r", query: { stream: "true" } }]);
    upstream = () => new Response("nope", { status: 403 });
    const failing = client.stream("github", "repos.get", repo)[Symbol.asyncIterator]();
    await expect(failing.next()).rejects.toMatchObject({ code: "permission_denied" });
  });
});

describe("cancellation", () => {
  function hang() {
    let seen!: (signal: AbortSignal) => void;
    const started = new Promise<AbortSignal>((resolve) => (seen = resolve));
    upstream = (_url, init) =>
      new Promise<Response>((_, reject) => {
        seen(init.signal!);
        init.signal!.addEventListener("abort", () => reject(init.signal!.reason));
      });
    return started;
  }
  const aborted = (signal: AbortSignal) =>
    signal.aborted ? Promise.resolve() : new Promise<void>((resolve) => signal.addEventListener("abort", () => resolve()));

  /**
   * Runs `start` with its deadlines held back until the upstream request is in
   * flight, so a loaded machine cannot expire them first.
   */
  async function expireInFlight<T>(start: () => Promise<T>, timeoutMs: number): Promise<{ signal: AbortSignal; outcome: Promise<T> }> {
    const started = hang();
    const realSetTimeout = globalThis.setTimeout;
    const held: Array<() => void> = [];
    let holding = true;
    const spy = vi.spyOn(globalThis, "setTimeout").mockImplementation(((fn: () => void, ms?: number, ...rest: unknown[]) => {
      if (holding && ms !== undefined && ms > 50) {
        const handle = realSetTimeout(() => {}, 2 ** 30);
        held.push(() => {
          clearTimeout(handle);
          fn();
        });
        return handle;
      }
      return realSetTimeout(fn, ms, ...rest);
    }) as unknown as typeof setTimeout);
    const clock = vi.spyOn(Date, "now");
    const now = Date.now();
    clock.mockReturnValue(now);
    const outcome = start();
    outcome.catch(() => {});
    try {
      const signal = await Promise.race([started, outcome.then(() => Promise.reject(new Error("finished before upstream")))]);
      holding = false;
      clock.mockReturnValue(now + timeoutMs + 1);
      for (const fire of held) fire();
      await outcome.catch(() => {});
      return { signal, outcome };
    } finally {
      spy.mockRestore();
      clock.mockRestore();
    }
  }

  it("a timeout aborts the upstream request", async () => {
    const { signal, outcome } = await expireInFlight(
      () => new ProviderExecutor().execute({ provider: "github", operation: "repos.get", args: repo, timeout: 100 }),
      100,
    );
    expect(signal.aborted).toBe(true);
    expect((await outcome).detail).toMatchObject({ code: "timeout", status: 504 });
  });

  it("cancelling a remote call over a real socket aborts the upstream request", async () => {
    const started = hang();
    const http = serve({ fetch: server.router.fetch, port: 0, hostname: "127.0.0.1" });
    await new Promise((resolve) => http.once("listening", resolve));
    try {
      const client = createRegistryClient({ baseUrl: `http://127.0.0.1:${(http.address() as AddressInfo).port}` });
      const controller = new AbortController();
      const pending = client.call("github", "repos.get", repo, { signal: controller.signal });
      const signal = await started;
      controller.abort();
      await expect(pending).rejects.toMatchObject({ code: "cancelled" });
      await aborted(signal);
      expect(signal.aborted).toBe(true);
    } finally {
      http.close();
    }
  });

  it("the sandbox deadline and run cancellation abort the upstream request", async () => {
    const source = "return await tools.github.repos.get({ owner: 'o', repo: 'r' });";
    const expired = await expireInFlight(
      () => server.runScript(local, { source, namespaces: ["github"], timeoutMs: 300 }),
      300,
    );
    await expect(expired.outcome).rejects.toMatchObject({ status: 504 });
    expect(expired.signal.aborted).toBe(true);

    const started = hang();
    const controller = new AbortController();
    const run = server.runScript(local, { source, namespaces: ["github"], signal: controller.signal });
    const signal = await started;
    controller.abort();
    await expect(run).rejects.toMatchObject({ status: 499 });
    expect(signal.aborted).toBe(true);
  });

  it("a client-side timeout cancels the server's upstream request", async () => {
    const client = clientFor(server, { policy: { timeoutMs: 100, retry: { attempts: 1 } } });
    const { signal, outcome } = await expireInFlight(() => client.call("github", "repos.get", repo), 100);
    await expect(outcome).rejects.toMatchObject({ error: { code: "timeout" } });
    await aborted(signal);
  });
});

describe("reference client against the server", () => {
  it("retries observations and leaves actions alone", async () => {
    const client = clientFor(server, { policy: { retry: { attempts: 3, baseDelayMs: 1 } } });
    let failures = 2;
    upstream = () => (failures-- > 0 ? new Response("busy", { status: 503 }) : Response.json({ ok: true }));
    expect(await client.call("github", "repos.get", repo)).toEqual({ ok: true });
    expect(requests).toHaveLength(3);

    requests.length = 0;
    failures = 2;
    await expect(client.call("github", "repos.delete", repo)).rejects.toMatchObject({ code: "unavailable" });
    expect(requests).toHaveLength(1);
  });

  it("follows Link-header pagination from the descriptor", async () => {
    upstream = (url) => {
      const page = Number(url.searchParams.get("page") ?? "1");
      const link =
        page < 3 ? `<${url.origin}${url.pathname}?per_page=2&page=${page + 1}>; rel="next", ` : "";
      return Response.json([page, page * 10], {
        headers: { link: `${link}<${url.origin}${url.pathname}?page=1>; rel="first"` },
      });
    };
    const items: unknown[] = [];
    for await (const item of clientFor(server).paginate("github", "repos.listForUser", { username: "ann" })) {
      items.push(item);
    }
    expect(items).toEqual([1, 10, 2, 20, 3, 30]);
    expect(requests.map((r) => r.url.searchParams.get("page"))).toEqual([null, "2", "3"]);
  });

  it("discovers descriptors and binds a tools global", async () => {
    const client = clientFor(server, { tenant: DEFAULT_TENANT_ID });
    expect((await client.describe("github", "repos.get"))?.effect).toBe("observation");
    expect((await client.searchTools("repository", { limit: 2 })).tools).toHaveLength(2);
    const tools = await client.tools();
      expect(await (tools["github"] as any).repos.get(repo)).toMatchObject({ path: "/repos/o/r" });
  });
});

describe("CORS", () => {
  it("answers preflight for allowed origins before auth and is off by default", async () => {
    expect((await server.router.request("/healthz", { headers: { origin: "https://site.test" } })).headers.get("access-control-allow-origin")).toBeNull();

    const cors = await boot({ auth: { mode: "api-key" }, cors: { origins: ["https://site.test"] } });
    try {
      const preflight = await cors.router.request(toolCallPath("github", "repos.get"), {
        method: "OPTIONS",
        headers: {
          origin: "https://site.test",
          "access-control-request-method": "POST",
          "access-control-request-headers": "authorization,x-registry-tenant",
        },
      });
      expect(preflight.status).toBe(204);
      expect(preflight.headers.get("access-control-allow-origin")).toBe("https://site.test");
      expect(preflight.headers.get("access-control-allow-headers")).toMatch(/X-Registry-Tenant/iu);

      const denied = await post({ args: repo }, "repos.get", { headers: { origin: "https://site.test" } }, cors);
      expect(denied.status).toBe(401);
      expect(denied.headers.get("access-control-allow-origin")).toBe("https://site.test");
      expect(((await denied.json()) as ToolErrorResponse).error.code).toBe("unauthenticated");

      const other = await cors.router.request("/healthz", { headers: { origin: "https://other.test" } });
      expect(other.headers.get("access-control-allow-origin")).toBeNull();
    } finally {
      await cors.close();
    }
  });

  it("keeps CORS headers on errors raised by dispatch", async () => {
    const cors = await boot({ cors: { origins: ["*"] } });
    try {
      await connect(cors, "github");
      const res = await post({ args: {} }, "repos.get", { headers: { origin: "https://a.test" } }, cors);
      expect(res.status).toBe(400);
      expect(res.headers.get("access-control-allow-origin")).toBe("*");
    } finally {
      await cors.close();
    }
  });
});

describe("tenant scoping and resource grants", () => {
  const adapter = {
    mode: "api-key" as const,
    init: async () => undefined,
    authenticate: async () => ({ sub: "user-1", claims: {} }),
  };

  it("scopes each remote call to its tenant and refuses another tenant's credentials", async () => {
    const multi = await boot({
      auth: adapter,
      tenancy: {
        mode: "external",
        resolve: async (_authn, requested) => ({ tenantId: requested ?? "a", role: "admin", groupIds: [] }),
      },
    });
    try {
      await connect(multi, "github", "a");
      const client = clientFor(multi, { tenant: "a" });
      expect(await client.describe("github", "repos.get")).toBeDefined();
      expect(await client.withTenant("b").describe("github", "repos.get")).toBeUndefined();
      await expect(client.call("github", "repos.get", repo)).resolves.toMatchObject({ path: "/repos/o/r" });
      await expect(client.call("github", "repos.get", repo, { tenant: "b" })).rejects.toMatchObject({
        code: "permission_denied",
      });
    } finally {
      await multi.close();
    }

    const fixed = await boot({
      auth: adapter,
      tenancy: { mode: "external", resolve: async () => ({ tenantId: "a", role: "admin", groupIds: [] }) },
    });
    try {
      await expect(clientFor(fixed, { tenant: "b" }).namespaces()).rejects.toMatchObject({ code: "permission_denied" });
    } finally {
      await fixed.close();
    }
  });

  it("createRegistryServer enforces stored resource grants on every surface", async () => {
    const guarded = await boot({ auth: adapter });
    try {
      await connect(guarded, "github");
      await guarded.stores.resourceGrants.create(DEFAULT_TENANT_ID, {
        subject: { kind: "user", id: "user-1" },
        capability: "github.repos.*",
        resourcePattern: "https://example.test/ok/**",
        credentialLevel: "workspace-token",
        grantedBy: "admin",
      });
      const client = clientFor(guarded);
      const bad = "https://example.test/nope/x";
      const good = "https://example.test/ok/x";
      await expect(client.call("github", "repos.get", { ...repo, resource: bad })).rejects.toMatchObject({
        code: "permission_denied",
      });
      // A call option cannot slip past the check.
      await expect(
        client.call("github", "repos.get", repo, { callSiteOptions: { resource: bad } }),
      ).rejects.toMatchObject({ code: "permission_denied" });
      expect(requests).toHaveLength(0);
      await expect(client.call("github", "repos.get", { ...repo, resource: good })).resolves.toBeDefined();

      const ctx = adminCtx({ tenantId: DEFAULT_TENANT_ID, principal: "user-1" });
      await expect(
        guarded.runScript(ctx, {
          namespaces: ["github"],
          source: `return await tools.github.repos.get({ owner: "o", repo: "r", resource: "${bad}" });`,
        }),
      ).rejects.toThrow(/outside the granted patterns/u);
      await expect(guarded.dispatch(ctx, "github", "repos.get", repo, { resource: good })).resolves.toBeDefined();
    } finally {
      await guarded.close();
    }
  });
});
