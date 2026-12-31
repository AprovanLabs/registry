/**
 * Host session: a separate service owns sign-in, accounts, and connections.
 * The contract is "Website host" in `docs/protocol.md`. Requests carry the
 * host's cookie and no header other than `content-type`.
 */
import {
  DEFAULT_PROFILE_NAME,
  deriveGlobalAlias,
  toolError,
  type NamespaceInfo,
  type ToolArgs,
  type ToolErrorCode,
} from "@utdk/protocol";
import {
  createNamespaceProxy,
  createRegistryClient,
  createToolsGlobal,
  TransportError,
  type RegistryClient,
  type RemotePaginateOptions,
  type Transport,
  type TransportCallOptions,
} from "@utdk/remote";
import * as React from "react";
import { sessionClientOptions } from "./client";
import { safeUrl } from "./host-url";
import { hostOrigin } from "./index";
import type {
  CatalogSession,
  CatalogSessionState,
  HostConnection,
  HostedSession,
  SessionLink,
} from "./types";
import { accountHref, withBasePath } from "@/lib/site";

export const HOST_TIMEOUT_MS = 5000;
export const NO_STREAMING = "This site's host doesn't support streaming tools.";

export type HostSessionResponse =
  | { signedIn: false; signInUrl: string }
  | {
      signedIn: true;
      user: { name: string };
      signOutUrl: string;
      accountUrl: string;
      connectUrl: string;
      links: SessionLink[];
    };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isText = (value: unknown): value is string => typeof value === "string" && value !== "";

function fail(what: string): never {
  throw new Error(`The host sent an invalid ${what}.`);
}

/** Validates a `GET /session` answer. Throws on anything outside the contract. */
export function parseHostSession(body: unknown, origin: string): HostSessionResponse {
  if (!isRecord(body)) fail("session");
  const own = (key: string) => {
    const url = safeUrl(body[key]);
    return url && url.origin === origin ? url.href : fail(key);
  };
  if (body.signedIn === false) return { signedIn: false, signInUrl: own("signInUrl") };
  if (body.signedIn !== true) fail("session");
  const { user, links = [] } = body;
  if (!isRecord(user) || !isText(user.name)) fail("user");
  if (!Array.isArray(links)) fail("links");
  return {
    signedIn: true,
    user: { name: user.name },
    signOutUrl: own("signOutUrl"),
    accountUrl: own("accountUrl"),
    connectUrl: own("connectUrl"),
    links: links.map((link: unknown) => {
      const url = isRecord(link) ? safeUrl(link.href) : null;
      return isRecord(link) && isText(link.label) && url
        ? { label: link.label, href: url.href }
        : fail("link");
    }),
  };
}

/** Validates a `GET /connections` answer. */
export function parseHostConnections(body: unknown): HostConnection[] {
  if (!isRecord(body) || !Array.isArray(body.connections)) fail("connection list");
  return body.connections.map((entry: unknown) => {
    if (!isRecord(entry)) fail("connection");
    const { provider, namespace, name, access } = entry;
    if (!isText(provider) || !isText(namespace) || !isText(name)) fail("connection");
    if (access !== "read" && access !== "all") fail("connection");
    return { provider, namespace, name, access };
  });
}

function withQuery(base: string, params: Record<string, string>): string {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url.href;
}

export const hostSignInUrl = (signInUrl: string, returnTo: string) =>
  withQuery(signInUrl, { return: returnTo });

export const hostConnectUrl = (connectUrl: string, provider: string, returnTo: string) =>
  withQuery(connectUrl, { provider, return: returnTo });

/**
 * The connections that serve `id`, the one a plain call uses first. A
 * provider's own connections win; otherwise `id` names a shared namespace.
 */
export function connectionsFor(all: readonly HostConnection[], id: string): HostConnection[] {
  const own = all.filter((c) => c.provider === id);
  const found = own.length ? own : all.filter((c) => c.namespace === id);
  const first = found.find((c) => c.name === DEFAULT_PROFILE_NAME) ?? found[0];
  return first ? [first, ...found.filter((c) => c !== first)] : [];
}

/** Namespace and profile for a call. A profile is named whenever `default` would miss. */
export function hostTarget(
  all: readonly HostConnection[],
  id: string,
  profile?: string
): { namespace: string; profile?: string } {
  const found = connectionsFor(all, id);
  const chosen = (profile ? found.find((c) => c.name === profile) : found[0]) ?? found[0];
  if (!chosen) return { namespace: id, ...(profile ? { profile } : {}) };
  const name = profile ?? (chosen.name === DEFAULT_PROFILE_NAME ? undefined : chosen.name);
  return { namespace: chosen.namespace, ...(name ? { profile: name } : {}) };
}

const refusal = (code: ToolErrorCode, message: string) =>
  TransportError.fromToolError(toolError(code, message));

/** Sends one request with the host's cookie. Only a JSON body adds a header. */
function send(
  fetchImpl: typeof fetch,
  url: string,
  init: { body?: string; signal?: AbortSignal | null } = {}
): Promise<Response> {
  return fetchImpl(url, {
    method: init.body === undefined ? "GET" : "POST",
    credentials: "include",
    ...(init.body === undefined
      ? {}
      : { headers: { "content-type": "application/json" }, body: init.body }),
    signal: init.signal ?? null,
  });
}

async function withTimeout<T>(ms: number, run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expired = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("The host took too long to answer."));
      controller.abort();
    }, ms);
  });
  try {
    return await Promise.race([run(controller.signal), expired]);
  } finally {
    clearTimeout(timer);
  }
}

/** The reference client, limited to the routes and call fields a host accepts. */
export function createHostClient(
  origin: string,
  fetchImpl: typeof fetch = (input, init) => fetch(input, init),
  timeoutMs = HOST_TIMEOUT_MS
): { client: RegistryClient; connections: () => Promise<HostConnection[]> } {
  const guarded: typeof fetch = async (input, init) => {
    const url = new URL(String(input));
    const method = init?.method ?? "GET";
    const allowed =
      url.origin === origin &&
      !url.search &&
      ((method === "GET" && url.pathname === "/connections") ||
        (method === "POST" && /^\/tools\/[^/]+\/[^/]+$/u.test(url.pathname)));
    if (!allowed) {
      const error = toolError("not_found", `This site's host doesn't offer ${url.pathname}.`);
      return Response.json({ error }, { status: error.status });
    }
    return send(fetchImpl, url.href, {
      ...(typeof init?.body === "string" ? { body: init.body } : {}),
      signal: init?.signal ?? null,
    });
  };
  const inner = createRegistryClient(sessionClientOptions({ baseUrl: origin, fetchImpl: guarded }));

  let listed: Promise<HostConnection[]> | undefined;
  const connections = () => {
    listed ??= withTimeout(timeoutMs, async (signal) =>
      parseHostConnections(await inner.request("/connections", { signal }))
    ).catch((error: unknown) => {
      listed = undefined;
      throw error;
    });
    return listed;
  };

  async function route(id: string, options: TransportCallOptions = {}) {
    if (options.credential) {
      throw refusal("invalid_argument", "This site's host doesn't accept one-time credentials.");
    }
    // Without the list the host still decides, and answers for an unknown provider itself.
    const known = await connections().catch(() => []);
    const { namespace, profile } = hostTarget(known, id, options.profile);
    const { signal, effect, onMeta, callSiteOptions } = options;
    const call: TransportCallOptions = {
      ...(profile ? { profile } : {}),
      ...(signal ? { signal } : {}),
      ...(effect ? { effect } : {}),
      ...(onMeta ? { onMeta } : {}),
      // The host refuses call-site options, which tells the script's author.
      ...(callSiteOptions && Object.keys(callSiteOptions).length ? { callSiteOptions } : {}),
    };
    return { namespace, call };
  }

  const transport: Transport = {
    async call(id, operation, args, options) {
      const target = await route(id, options);
      return inner.transport.call(target.namespace, operation, args, target.call);
    },
  };

  async function namespaces(): Promise<NamespaceInfo[]> {
    const ids = new Set((await connections()).map((c) => c.namespace));
    return [...ids].map((id) => ({
      id,
      name: id,
      globalAlias: deriveGlobalAlias(id),
      kind: "provider",
      label: id,
      description: "",
    }));
  }

  const client: RegistryClient = {
    ...inner,
    transport,
    async call<T>(
      id: string,
      operation: string,
      args: ToolArgs = {},
      options?: TransportCallOptions
    ) {
      return (await transport.call(id, operation, args, options)) as T;
    },
    async callWithMeta<T>(
      id: string,
      operation: string,
      args: ToolArgs = {},
      options?: TransportCallOptions
    ) {
      const target = await route(id, options);
      return inner.callWithMeta<T>(target.namespace, operation, args, target.call);
    },
    stream: () => ({
      [Symbol.asyncIterator]: () => ({
        next: () => Promise.reject(refusal("invalid_argument", NO_STREAMING)),
      }),
    }),
    async *paginate<T>(
      id: string,
      operation: string,
      args: ToolArgs = {},
      options: RemotePaginateOptions = {}
    ) {
      if (!options.pagination && !options.nextArgs) {
        throw refusal("invalid_argument", `${id}.${operation} has no pagination metadata`);
      }
      const target = await route(id, options.call);
      yield* inner.paginate<T>(target.namespace, operation, args, {
        ...options,
        call: target.call,
      });
    },
    namespaces,
    namespace: (id, options) => createNamespaceProxy(id, transport, "", options),
    tools: async () =>
      createToolsGlobal(
        new Map((await namespaces()).map((n) => [n.globalAlias, n.name])),
        transport
      ),
    withTenant: () => client,
  };
  return { client, connections };
}

/** The parts of `window` the engine uses. */
export type HostPage = {
  href(): string;
  assign(url: string): void;
  reload(): void;
};

const browserPage: HostPage = {
  href: () => window.location.href,
  assign: (url) => window.location.assign(url),
  reload: () => window.location.reload(),
};

export type HostSessionStore = {
  /** The current session. The first read starts the one `GET /session` request. */
  get(): CatalogSession;
  subscribe(listener: () => void): () => void;
  /** Resolves once the session is known. */
  settled(): Promise<CatalogSession>;
  /** Asks the host again. */
  refresh(): Promise<void>;
};

export function createHostSessionStore(
  origin: string,
  {
    fetchImpl = (input, init) => fetch(input, init),
    page = browserPage,
    timeoutMs = HOST_TIMEOUT_MS,
  }: { fetchImpl?: typeof fetch; page?: HostPage; timeoutMs?: number } = {}
): HostSessionStore {
  const listeners = new Set<() => void>();
  let pending: Promise<void> | undefined;
  let leaving: Promise<void> | undefined;
  let current: HostSessionResponse | null = null;

  async function load(): Promise<void> {
    try {
      current = await withTimeout(timeoutMs, async (signal) => {
        const response = await send(fetchImpl, `${origin}/session`, { signal });
        if (response.status !== 200) throw new Error(`The host answered ${response.status}.`);
        return parseHostSession(await response.json(), origin);
      });
    } catch {
      current = null;
    }
    set(stateOf(current));
  }

  function stateOf(session: HostSessionResponse | null): CatalogSessionState {
    if (!session) return { status: "unavailable" };
    if (!session.signedIn) {
      return { status: "signin", method: { kind: "redirect", url: session.signInUrl } };
    }
    const { client, connections } = createHostClient(origin, fetchImpl, timeoutMs);
    const host: HostedSession = {
      accountUrl: session.accountUrl,
      links: session.links,
      connectUrl: (provider, returnTo = page.href()) =>
        hostConnectUrl(session.connectUrl, provider, returnTo),
      connections,
    };
    return {
      status: "ready",
      client,
      scope: { kind: "tenant", id: session.user.name },
      identity: { principal: session.user.name, role: "member" },
      host,
    };
  }

  async function leave(signOutUrl: string): Promise<void> {
    const text = await withTimeout(timeoutMs, async (signal) => {
      const response = await send(fetchImpl, signOutUrl, { body: "{}", signal });
      if (!response.ok) throw new Error(`The host answered ${response.status}.`);
      return response.text();
    });
    let next: URL | null = null;
    try {
      const body: unknown = JSON.parse(text);
      if (isRecord(body)) next = safeUrl(body.next);
    } catch {
      // The session ended; an unreadable answer only loses the next page.
    }
    if (next) page.assign(next.href);
    else page.reload();
  }

  const actions: Omit<CatalogSession, "state"> = {
    async signIn() {
      if (current && !current.signedIn) page.assign(hostSignInUrl(current.signInUrl, page.href()));
    },
    signOut() {
      if (!current?.signedIn) return;
      leaving ??= leave(current.signOutUrl).finally(() => (leaving = undefined));
      return leaving;
    },
    retry() {
      set({ status: "loading" });
      void refresh();
    },
  };
  let snapshot: CatalogSession = { ...actions, state: { status: "loading" } };

  function set(state: CatalogSessionState) {
    snapshot = { ...actions, state };
    for (const listener of listeners) listener();
  }
  function refresh() {
    pending = load();
    return pending;
  }
  const start = () => (pending ??= load());

  return {
    get() {
      void start();
      return snapshot;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    async settled() {
      await start();
      return snapshot;
    },
    refresh,
  };
}

let shared: HostSessionStore | undefined;

/** The one host session every component on this page shares. */
export function sharedHostSession(): HostSessionStore {
  if (!shared) {
    const store = createHostSessionStore(hostOrigin());
    // A page restored by the Back button may predate a sign-in or a new connection.
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) void store.refresh();
    });
    shared = store;
  }
  return shared;
}

export function useHostSession(): CatalogSession {
  const store = sharedHostSession();
  return React.useSyncExternalStore(store.subscribe, store.get, store.get);
}

/**
 * Where the `/account/` forwarding page sends a visitor. `return` may be a
 * path or a URL on this site; without one, a connection returns to the page
 * the visitor came from.
 */
export function hostForwardTarget(
  state: CatalogSessionState,
  here: string,
  referrer = ""
): string | null {
  const page = new URL(here);
  const onSite = (value: string | null): string | null => {
    if (!value) return null;
    try {
      const url = new URL(value, page);
      const forwarding = url.pathname.replace(/\/?$/u, "/") === accountHref();
      return url.origin === page.origin && !forwarding ? url.href : null;
    } catch {
      return null;
    }
  };
  const provider = page.searchParams.get("provider");
  const returnTo =
    onSite(page.searchParams.get("return")) ??
    onSite(referrer) ??
    new URL(withBasePath("/"), page).href;

  switch (state.status) {
    case "unavailable":
      return new URL(withBasePath("/apis/"), page).href;
    case "signin": {
      if (state.method.kind !== "redirect") return null;
      // Come back here after signing in, so this page can forward again.
      const again = new URL(accountHref(), page);
      if (provider) {
        again.searchParams.set("provider", provider);
        again.searchParams.set("return", returnTo);
      }
      return hostSignInUrl(state.method.url, again.href);
    }
    case "ready":
      if (!state.host) return null;
      return provider ? state.host.connectUrl(provider, returnTo) : state.host.accountUrl;
    default:
      return null;
  }
}
