import { toolError, type ToolErrorCode } from "@utdk/protocol";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CredentialFreeRoute } from "@/lib/credential-free";
import type { TryTool } from "@/lib/flows";
import type { CatalogSession, HostConnection } from "@/lib/session/types";
import { hostAccess, loadAllAccess, loadProviderAccess, tryClient } from "@/lib/access";
import { createRoutingTransport } from "@/lib/direct-dispatch";
import { toToolError } from "@/lib/errors";
import { buildsAccountPages, offersSignIn, resolveSessionMode } from "@/lib/session";
import {
  createHostClient,
  createHostSessionStore,
  hostConnectUrl,
  hostForwardTarget,
  hostSignInUrl,
  hostTarget,
  NO_STREAMING,
  parseHostConnections,
  parseHostSession,
} from "@/lib/session/host";
import { parseHostOrigin, safeUrl } from "@/lib/session/host-url";
import { connectHref } from "@/lib/site";
import { runTool } from "@/lib/try-it";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  vi.resetModules();
});

const HOST = "https://host.example";
const SITE = "https://site.example";
const HERE = `${SITE}/apis/github/try/?op=repos.get`;

const signedOut = { signedIn: false, signInUrl: `${HOST}/auth/login` };
const signedIn = {
  signedIn: true,
  user: { name: "ada@example.com" },
  signOutUrl: `${HOST}/auth/logout`,
  accountUrl: `${HOST}/account`,
  connectUrl: `${HOST}/account/connect`,
  links: [{ label: "Open Workspace", href: "https://workspace.example/" }],
};
const conn = (
  provider: string,
  name = "default",
  extra: Partial<HostConnection> = {}
): HostConnection => ({ provider, namespace: provider, name, access: "all", ...extra });

type Seen = { method: string; path: string; headers: string[]; body: unknown; init: RequestInit };

/** An in-memory host that follows the contract and records every request. */
function fakeHost(start: { signedIn?: boolean; connections?: HostConnection[] } = {}) {
  const seen: Seen[] = [];
  type Answer = (init: RequestInit) => Response | Promise<Response>;
  const host: {
    signedIn: boolean;
    connections: HostConnection[];
    overrides: Map<string, Answer>;
    seen: Seen[];
    calls: () => Seen[];
    fetch: typeof fetch;
  } = {
    signedIn: start.signedIn ?? true,
    connections: start.connections ?? [conn("github")],
    overrides: new Map(),
    seen,
    calls: () => seen.filter((s) => s.path.startsWith("/tools/")),
    fetch: (async (input, init = {}) => {
      const url = new URL(String(input));
      expect(url.origin).toBe(HOST);
      const method = init.method ?? "GET";
      const body = typeof init.body === "string" ? JSON.parse(init.body) : undefined;
      seen.push({
        method,
        path: url.pathname,
        headers: [...new Headers(init.headers).keys()],
        body,
        init,
      });
      const override = host.overrides.get(url.pathname);
      if (override) return override(init);
      const error = (code: ToolErrorCode) => {
        const e = toolError(code, code);
        return Response.json({ error: e }, { status: e.status });
      };
      if (url.pathname === "/session") return Response.json(host.signedIn ? signedIn : signedOut);
      if (url.pathname === "/auth/logout") {
        host.signedIn = false;
        return Response.json({});
      }
      if (!host.signedIn) return error("unauthenticated");
      if (url.pathname === "/connections") return Response.json({ connections: host.connections });
      const call = /^\/tools\/([^/]+)\/([^/]+)$/u.exec(url.pathname);
      if (!call || method !== "POST") return error("not_found");
      if (Object.keys(body).some((k) => k !== "args" && k !== "profile")) {
        return error("invalid_argument");
      }
      const namespace = decodeURIComponent(call[1]!);
      const profile = body.profile ?? "default";
      if (!host.connections.some((c) => c.namespace === namespace && c.name === profile)) {
        return error("not_connected");
      }
      return Response.json({
        data: { namespace, profile, items: [body.args.page ?? 1] },
        meta: { requestId: "r1", durationMs: 3 },
      });
    }) as typeof fetch,
  };
  return host;
}

function engine(host: ReturnType<typeof fakeHost>, timeoutMs?: number) {
  const page = { href: () => HERE, assign: vi.fn(), reload: vi.fn() };
  const store = createHostSessionStore(HOST, {
    fetchImpl: host.fetch,
    page,
    ...(timeoutMs ? { timeoutMs } : {}),
  });
  return { store, page };
}

async function ready(host: ReturnType<typeof fakeHost>) {
  const { state } = await engine(host).store.settled();
  if (state.status !== "ready") throw new Error(`Expected ready, got ${state.status}`);
  return state;
}

const codeOf = (promise: Promise<unknown>) =>
  promise.then(
    () => "ok",
    (error: unknown) => toToolError(error).code
  );

describe("host configuration", () => {
  it("accepts an https origin or http on this machine", () => {
    expect(parseHostOrigin("https://host.example")).toBe(HOST);
    expect(parseHostOrigin("https://host.example/")).toBe(HOST);
    expect(parseHostOrigin("http://localhost:4000")).toBe("http://localhost:4000");
    expect(parseHostOrigin("http://127.0.0.1:4000")).toBe("http://127.0.0.1:4000");
  });

  it.each([
    undefined,
    "",
    "host.example",
    "/api",
    "http://host.example",
    "http://localhost.evil.example",
    "https://host.example/api",
    "https://host.example/?a=1",
    "https://host.example/#a",
    "https://user:pw@host.example",
    "javascript:alert(1)",
  ])("refuses %s", (value) => {
    expect(() => parseHostOrigin(value)).toThrow(/PUBLIC_HOST_URL/u);
  });

  it("offers sign-in without building account pages", () => {
    vi.stubEnv("PUBLIC_SESSION_MODE", "host");
    vi.stubEnv("PUBLIC_HOST_URL", "");
    expect(() => resolveSessionMode()).toThrow(/PUBLIC_HOST_URL/u);
    vi.stubEnv("PUBLIC_HOST_URL", HOST);
    expect(resolveSessionMode()).toBe("host");
    expect(offersSignIn()).toBe(true);
    expect(buildsAccountPages()).toBe(false);
    vi.stubEnv("PUBLIC_SESSION_MODE", "standalone");
    expect(buildsAccountPages()).toBe(true);
  });

  it("registers the engine and shares one session request across components", async () => {
    const host = fakeHost();
    vi.stubEnv("PUBLIC_SESSION_MODE", "host");
    vi.stubEnv("PUBLIC_HOST_URL", HOST);
    vi.stubGlobal("fetch", host.fetch);
    vi.stubGlobal("window", { addEventListener: () => {} });
    vi.resetModules();
    const { useCatalogSession } = await import("@/lib/session/use-session");
    const { sharedHostSession } = await import("@/lib/session/host");
    const Probe = () => createElement("i", null, useCatalogSession().state.status);
    const render = () =>
      renderToStaticMarkup(createElement("p", null, createElement(Probe), createElement(Probe)));
    expect(render()).toBe("<p><i>loading</i><i>loading</i></p>");
    await sharedHostSession().settled();
    expect(render()).toBe("<p><i>ready</i><i>ready</i></p>");
    expect(host.seen.map((s) => s.path)).toEqual(["/session"]);
  });
});

describe("host contract", () => {
  it("reads both session shapes", () => {
    expect(parseHostSession(signedOut, HOST)).toEqual(signedOut);
    expect(parseHostSession(signedIn, HOST)).toEqual(signedIn);
    const { links: _, ...plain } = signedIn;
    expect(parseHostSession(plain, HOST)).toEqual({ ...plain, links: [] });
  });

  it.each([
    null,
    [],
    {},
    { signedIn: "true" },
    { signedIn: false },
    { ...signedOut, signInUrl: "https://evil.example/login" },
    { ...signedIn, user: {} },
    { ...signedIn, signOutUrl: "https://evil.example/logout" },
    { ...signedIn, accountUrl: "https://host.example:444/account" },
    { ...signedIn, connectUrl: "javascript:alert(1)" },
    { ...signedIn, links: "x" },
    { ...signedIn, links: [{ label: "x", href: "http://workspace.example/" }] },
    { ...signedIn, links: [{ label: "x", href: "javascript:alert(1)" }] },
  ])("refuses the session %j", (body) => {
    expect(() => parseHostSession(body, HOST)).toThrow(/invalid/u);
  });

  it("refuses malformed connections", () => {
    expect(parseHostConnections({ connections: [conn("github")] })).toEqual([conn("github")]);
    expect(() => parseHostConnections({})).toThrow();
    expect(() =>
      parseHostConnections({ connections: [{ ...conn("github"), access: "admin" }] })
    ).toThrow();
  });

  it("adds return and provider to the host's URLs", () => {
    const signIn = new URL(hostSignInUrl(`${HOST}/auth/login?app=1`, HERE));
    expect(Object.fromEntries(signIn.searchParams)).toEqual({ app: "1", return: HERE });
    const connect = new URL(hostConnectUrl(signedIn.connectUrl, "google/drive", HERE));
    expect(Object.fromEntries(connect.searchParams)).toEqual({
      provider: "google/drive",
      return: HERE,
    });
    expect(safeUrl("http://localhost:3000/x")?.href).toBe("http://localhost:3000/x");
  });
});

describe("host session", () => {
  it("fetches once with credentials and no headers", async () => {
    const host = fakeHost({ signedIn: false });
    const { store, page } = engine(host);
    const heard: string[] = [];
    store.subscribe(() => heard.push(store.get().state.status));
    expect(store.get().state.status).toBe("loading");
    store.get();
    const session = await store.settled();
    expect(heard).toEqual(["signin"]);
    expect(host.seen).toHaveLength(1);
    expect(host.seen[0]).toMatchObject({ method: "GET", path: "/session", headers: [] });
    expect(host.seen[0]!.init.credentials).toBe("include");
    await session.signIn();
    expect(page.assign).toHaveBeenCalledWith(hostSignInUrl(signedOut.signInUrl, HERE));
  });

  it("exposes the user, account, and links", async () => {
    const state = await ready(fakeHost());
    expect(state.identity.principal).toBe("ada@example.com");
    expect(state.host?.accountUrl).toBe(signedIn.accountUrl);
    expect(state.host?.links).toEqual(signedIn.links);
    expect(state.host?.connectUrl("github")).toBe(
      hostConnectUrl(signedIn.connectUrl, "github", HERE)
    );
  });

  it.each<[string, () => Response | Promise<Response>]>([
    ["is unreachable", () => Promise.reject(new TypeError("Failed to fetch"))],
    ["fails", () => new Response("down", { status: 502 })],
    ["answers HTML", () => new Response("<html></html>")],
    ["answers garbage", () => Response.json({ hello: 1 })],
    ["hangs", () => new Promise<Response>(() => {})],
  ])("is unavailable when the host %s", async (_, answer) => {
    const host = fakeHost();
    host.overrides.set("/session", answer);
    expect((await engine(host, 20).store.settled()).state).toEqual({ status: "unavailable" });
  });

  it("gives up after five seconds", async () => {
    vi.useFakeTimers();
    const host = fakeHost();
    host.overrides.set("/session", () => new Promise<Response>(() => {}));
    const { store } = engine(host);
    store.get();
    await vi.advanceTimersByTimeAsync(4999);
    expect(store.get().state.status).toBe("loading");
    await vi.advanceTimersByTimeAsync(1);
    expect(store.get().state.status).toBe("unavailable");
    expect(host.seen[0]!.init.signal?.aborted).toBe(true);
  });

  it("recovers on retry", async () => {
    const host = fakeHost();
    host.overrides.set("/session", () => new Response("", { status: 503 }));
    const { store } = engine(host);
    const session = await store.settled();
    host.overrides.clear();
    session.retry();
    expect(store.get().state.status).toBe("loading");
    expect((await store.settled()).state.status).toBe("ready");
  });

  it("signs out with an empty JSON body and reloads", async () => {
    const host = fakeHost();
    const { store, page } = engine(host);
    await (await store.settled()).signOut();
    expect(host.seen[1]).toMatchObject({
      method: "POST",
      path: "/auth/logout",
      headers: ["content-type"],
      body: {},
    });
    expect(host.seen[1]!.init.credentials).toBe("include");
    expect(page.reload).toHaveBeenCalledOnce();
  });

  it("follows a safe next URL after signing out", async () => {
    const after = async (answer: Response) => {
      const host = fakeHost();
      host.overrides.set("/auth/logout", () => answer);
      const { store, page } = engine(host);
      await (await store.settled()).signOut();
      return page;
    };
    const next = "https://idp.example/logout?client=1";
    expect((await after(Response.json({ next }))).assign).toHaveBeenCalledWith(next);
    for (const answer of [
      Response.json({ next: "javascript:alert(1)" }),
      Response.json({ next: "http://idp.example/" }),
      new Response(null, { status: 204 }),
    ]) {
      const page = await after(answer);
      expect(page.assign).not.toHaveBeenCalled();
      expect(page.reload).toHaveBeenCalledOnce();
    }
    await expect(after(new Response("", { status: 500 }))).rejects.toThrow();
  });
});

describe("account forwarding", () => {
  const at = (path: string) => `${SITE}${path}`;
  const state = async (host = fakeHost()): Promise<CatalogSession["state"]> =>
    (await engine(host).store.settled()).state;

  it("sends a signed-in visitor to the host", async () => {
    const s = await state();
    expect(hostForwardTarget(s, at("/account/?tab=profiles"))).toBe(signedIn.accountUrl);
    const expected = hostConnectUrl(signedIn.connectUrl, "google/drive", HERE);
    const path = "/apis/github/try/?op=repos.get";
    expect(hostForwardTarget(s, at(connectHref("google/drive", path)))).toBe(expected);
    expect(hostForwardTarget(s, at(connectHref("google/drive", HERE)))).toBe(expected);
    expect(hostForwardTarget(s, at(connectHref("google/drive")), HERE)).toBe(expected);
  });

  it("returns only to this site", async () => {
    const s = await state();
    const home = hostConnectUrl(signedIn.connectUrl, "github", `${SITE}/`);
    for (const bad of [
      "https://evil.example/",
      "//evil.example/",
      "javascript:alert(1)",
      "/account/",
    ]) {
      expect(hostForwardTarget(s, at(connectHref("github", bad)), "https://evil.example/")).toBe(
        home
      );
    }
  });

  it("signs in first and comes back to forward again", async () => {
    const s = await state(fakeHost({ signedIn: false }));
    const target = new URL(hostForwardTarget(s, at(connectHref("github")), HERE)!);
    expect(target.origin + target.pathname).toBe(signedOut.signInUrl);
    const back = target.searchParams.get("return")!;
    expect(hostForwardTarget(await state(), back)).toBe(
      hostConnectUrl(signedIn.connectUrl, "github", HERE)
    );
  });

  it("falls back to the catalog", () => {
    expect(hostForwardTarget({ status: "unavailable" }, at("/account/"))).toBe(at("/apis/"));
    expect(hostForwardTarget({ status: "loading" }, at("/account/"))).toBeNull();
  });
});

describe("host calls", () => {
  const tool: TryTool = {
    operation: "repos.get",
    summary: "Get",
    effect: "observation",
    inputSchema: { type: "object" },
  };
  const route: CredentialFreeRoute = {
    provider: "github",
    operation: "repos.get",
    method: "GET",
    baseUrl: "https://api.example",
    path: "/repo",
    parameters: [],
    bodyFields: [],
  };
  const routes = new Map([["github.repos.get", route]]);

  it("sends only args and profile, with credentials and content-type", async () => {
    const host = fakeHost({ connections: [conn("google/drive"), conn("google/drive", "work")] });
    const { client } = await ready(host);
    const run = (profile?: string) =>
      runTool({
        client,
        routes,
        namespace: "google/drive",
        tool,
        args: { a: 1 },
        options: profile ? { profile } : {},
      });
    expect(await run()).toMatchObject({ ok: true, via: "gateway", requestId: "r1" });
    await run("work");
    await client.withTenant("other").call("google/drive", "repos.get", {}, { tenant: "other" });
    expect(host.calls().map((c) => c.body)).toEqual([
      { args: { a: 1 } },
      { args: { a: 1 }, profile: "work" },
      { args: {} },
    ]);
    for (const call of host.calls()) {
      expect(call).toMatchObject({
        method: "POST",
        path: "/tools/google%2Fdrive/repos.get",
        headers: ["content-type"],
      });
      expect(call.init.credentials).toBe("include");
    }
    expect(host.seen.filter((s) => s.path === "/connections")).toHaveLength(1);
  });

  it("calls the connection's namespace", async () => {
    const all = [
      conn("neon", "default", { namespace: "sql" }),
      conn("pg", "pg", { namespace: "sql" }),
    ];
    expect(hostTarget(all, "neon")).toEqual({ namespace: "sql" });
    expect(hostTarget(all, "pg")).toEqual({ namespace: "sql", profile: "pg" });
    expect(hostTarget(all, "sql")).toEqual({ namespace: "sql" });
    expect(hostTarget(all, "sql", "pg")).toEqual({ namespace: "sql", profile: "pg" });
    expect(hostTarget(all, "github")).toEqual({ namespace: "github" });
    const { client } = await ready(fakeHost({ connections: all }));
    expect(await client.call("pg", "query")).toMatchObject({ namespace: "sql", profile: "pg" });
  });

  it("paginates through the same route", async () => {
    const host = fakeHost({ connections: [conn("pg", "pg", { namespace: "sql" })] });
    const { client } = await ready(host);
    const outcome = await runTool({
      client,
      routes,
      namespace: "pg",
      tool: {
        ...tool,
        pagination: { type: "page", pageParam: "page", resultsKey: "items" },
      },
      args: {},
      mode: "pages",
    });
    expect(outcome).toMatchObject({ ok: true, via: "gateway" });
    expect(host.calls().length).toBeGreaterThan(0);
    expect(host.calls().every((c) => c.path === "/tools/sql/repos.get")).toBe(true);
  });

  it("passes on the host's errors and lets it refuse call-site options", async () => {
    const host = fakeHost();
    const { client } = await ready(host);
    await expect(client.call("linear", "me")).rejects.toMatchObject({
      code: "not_connected",
      status: 412,
    });
    expect(
      await codeOf(client.transport.call("github", "me", {}, { callSiteOptions: { a: 1 } }))
    ).toBe("invalid_argument");
    expect(host.calls()[1]!.body).toEqual({ args: {}, options: { a: 1 } });
    await client.transport.call("github", "me", {}, { callSiteOptions: {} });
    expect(host.calls()[2]!.body).toEqual({ args: {} });
  });

  it("never sends streams, one-time credentials, or other routes", async () => {
    const host = fakeHost();
    const { client } = createHostClient(HOST, host.fetch);
    const outcome = await runTool({
      client,
      routes,
      namespace: "github",
      tool: { ...tool, streaming: "response" },
      args: {},
    });
    expect(outcome).toMatchObject({ ok: false, error: { message: NO_STREAMING } });
    expect(
      await codeOf(
        client.call("github", "me", {}, { credential: { type: "bearer_token", token: "t" } })
      )
    ).toBe("invalid_argument");
    expect(await codeOf(client.request("/credentials"))).toBe("not_found");
    expect(await codeOf(client.request("/profiles", { method: "POST", body: {} }))).toBe(
      "not_found"
    );
    expect(await codeOf(client.listTools())).toBe("not_found");
    expect(await codeOf(client.searchTools("x"))).toBe("not_found");
    expect(await codeOf(client.describe("github", "me"))).toBe("not_found");
    expect(host.seen).toEqual([]);
    expect((await client.namespaces()).map((n) => n.id)).toEqual(["github"]);
  });

  it("derives access from connections", async () => {
    const host = fakeHost({
      connections: [conn("github", "work", { access: "read" }), conn("github")],
    });
    const state = await ready(host);
    const access = await loadProviderAccess(state, "github");
    expect(access).toMatchObject({ connected: true, profiles: ["work"] });
    expect(access.readOnly?.()).toBe(false);
    expect(access.readOnly?.("work")).toBe(true);
    expect(await loadProviderAccess(state, "linear")).toEqual({ connected: false, profiles: [] });
    expect(hostAccess([conn("github", "work")], "github")).toMatchObject({
      primary: "work",
      profiles: [],
    });
    expect(await loadAllAccess(state)).toEqual({
      connected: new Set(["github"]),
      namespaces: ["github"],
    });
    expect(new Set(host.seen.map((s) => s.path))).toEqual(new Set(["/session", "/connections"]));
  });

  it("still calls the host when connections can't be listed", async () => {
    const host = fakeHost();
    host.overrides.set("/connections", () => new Response("", { status: 500 }));
    const state = await ready(host);
    const access = await loadProviderAccess(state, "github");
    expect(access.connected).toBeNull();
    expect(tryClient(state, access, true)).toBeNull();
    expect(await loadAllAccess(state)).toEqual({ connected: null, namespaces: [] });
    expect(await codeOf(state.client.call("github", "me"))).toBe("ok");
  });

  it("keeps public reads of unconnected providers in the browser", async () => {
    const direct = vi.fn(async () => Response.json({ from: "browser" }));
    vi.stubGlobal("fetch", direct);
    const host = fakeHost({ connections: [] });
    const state = await ready(host);
    const client = tryClient(state, await loadProviderAccess(state, "github"), true);
    expect(client).toBeNull();
    expect(tryClient(state, { connected: false, profiles: [] }, false)).toBe(state.client);
    expect(await runTool({ client, routes, namespace: "github", tool, args: {} })).toMatchObject({
      via: "browser",
    });

    const connected = await ready(fakeHost());
    expect(tryClient(connected, await loadProviderAccess(connected, "github"), true)).toBe(
      connected.client
    );
    const router = (via: boolean) =>
      createRoutingTransport({
        routes,
        gateway: connected.client.transport,
        viaGateway: () => via,
      });
    expect(await router(false).call("github", "repos.get", {})).toEqual({ from: "browser" });
    expect(await router(true).call("github", "repos.get", {})).toMatchObject({
      namespace: "github",
    });
    expect(direct).toHaveBeenCalledTimes(2);
  });
});
