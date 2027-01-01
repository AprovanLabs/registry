/**
 * Connections: one credential, its profile, and its grant, managed together
 * for a host that signs people in itself. The host holds the admin role and
 * every call runs as a member, so the Dispatcher alone decides what may run.
 */
import { setTimeout as sleep } from "node:timers/promises";
import { llmToolDescriptors } from "@utdk/llm";
import { isProviderDefinition, type ProviderAuth, type ToolDescriptor } from "@utdk/protocol";
import { builtinContractDescriptors } from "../catalog/contracts.js";
import { defaultCatalog } from "../catalog/default.js";
import { HostImplementations } from "../catalog/host.js";
import { findInterface, findLlmAlias, type InterfaceCatalog } from "../catalog/types.js";
import type { CallContext, DispatchResult } from "../config/types.js";
import { getCredentialCipher } from "../credentials/cipher.js";
import type { OAuthAppConfig, OAuthProviderInfo, OAuthStartInput } from "../credentials/connect.js";
import type { CredentialPayload } from "../credentials/types.js";
import { toToolError } from "../dispatch/errors.js";
import { getRegistryProviders, type ProviderModule } from "../executor/index.js";
import type { McpSource, McpSourceInfo } from "../mcp-sources/service.js";
import { isMcpNamespace } from "../mcp-sources/tools.js";
import { resolveProfile, type ResolvedProfile } from "../profiles/resolve.js";
import { createRegistryServer } from "../server.js";
import { isGrantAccess } from "../storage/grant-access.js";
import type { GrantAccess, ProfileLimits, ProfileRow } from "../storage/types.js";
import { appOf, catalog as known, declared, type Declared } from "./catalog.js";
import { bad, ConnectionError, missing } from "./errors.js";
import { ADAPTERS, fromManifest, titleOf, words } from "./forms.js";
import { checkHosted, extendCatalog, hostedTools } from "./hosted.js";
import { answerMcp } from "./mcp.js";
import {
  STRICT_POLICY,
  type AddInput,
  type BindInput,
  type Caller,
  type CallResult,
  type Connectable,
  type ConnectField,
  type Connection,
  type ConnectionPolicy,
  type Connections,
  type OpenOptions,
  type ProviderInfo,
  type ServerTool,
  type TenantConnections,
} from "./types.js";

export * from "./types.js";
export { ConnectionError } from "./errors.js";
export { GROUPS, titleOf } from "./forms.js";
export { checkHostAdapter } from "./conformance.js";
export { appFor, appOf, oauthAppsFromEnv, type Apps } from "./catalog.js";

// Input arrives from outside and is checked field by field.
type Args = Record<string, any>;

const CACHED = 6;
const TENANTS = 200;
const IDEMPOTENCY = /^idempotency[-_]?key$/iu;
const LABEL = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/u;
/** Values a host parameter may take where it chooses the whole domain. */
const SITES: Record<string, Record<string, readonly string[]>> = {
  datadog: { site: ["datadoghq.com", "us3.datadoghq.com", "us5.datadoghq.com", "datadoghq.eu", "ap1.datadoghq.com", "ap2.datadoghq.com", "ddog-gov.com"] },
};

const isObj = (v: unknown): v is Args => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown, max = 200): string => (typeof v === "string" ? v.trim().slice(0, max) : "");
const obj = (v: unknown): Args => (isObj(v) ? v : {});

/** Every secret value in a credential, in the forms it may come back in. */
function secretsOf(p: CredentialPayload): string[] {
  const values: string[] = [];
  const add = (v: unknown): void => {
    if (typeof v === "string" && v.length >= 6) values.push(v);
  };
  if (p.type === "bearer_token") add(p.token);
  else if (p.type === "api_key") add(p.value);
  else if (p.type === "fields") {
    for (const [k, v] of Object.entries(p.fields)) if (!/^(user(name)?|email|account|region)$/iu.test(k)) add(v);
    const { username, password } = p.fields;
    if (username && password) add(Buffer.from(`${username}:${password}`).toString("base64"));
  } else {
    add(p.clientSecret);
    if (p.type === "oauth2_authcode") {
      add(p.accessToken);
      add(p.refreshToken);
    }
  }
  const out = new Set<string>();
  for (const v of values) {
    out.add(v);
    out.add(encodeURIComponent(v));
    out.add(Buffer.from(v).toString("base64"));
    // The password inside a connection string.
    const inner = /^[a-z+]+:\/\/[^:/@]*:([^@]+)@/iu.exec(v)?.[1];
    if (inner && inner.length >= 6) {
      out.add(inner);
      try {
        out.add(decodeURIComponent(inner));
      } catch {
        // Not percent-encoded.
      }
    }
  }
  return [...out];
}

function limitsOf(v: unknown, base: ProfileLimits): ProfileLimits {
  if (v === undefined) return base;
  if (!isObj(v)) throw bad("limits must be an object");
  const out = { ...base };
  for (const k of ["rps", "burst", "budget"] as const) {
    if (v[k] === undefined) continue;
    if (typeof v[k] !== "number" || !(v[k] > 0)) throw bad(`limits.${k} must be a positive number`);
    out[k] = v[k];
  }
  return out;
}

function accessOf(v: unknown, fallback?: GrantAccess): GrantAccess {
  if (v === undefined && fallback) return fallback;
  if (!isGrantAccess(v)) throw bad('access must be "read" or "all"');
  return v;
}

function payloadOf(a: Args, auth?: ProviderAuth): CredentialPayload {
  const host = isObj(a.hostParams) ? { hostParams: a.hostParams } : {};
  const token = text(a.token, 20_000);
  if (isObj(a.fields)) {
    const fields = a.fields as Record<string, string>;
    if (auth && auth.kind !== "none") {
      const allowed = [...auth.fields.map((f) => f.id), ...(auth.hostParams ?? [])];
      const extra = Object.keys(fields).find((k) => !allowed.includes(k));
      if (extra) throw bad(`Unknown field ${extra}. Use ${allowed.join(", ")}`);
      const lacking = auth.fields.filter((f) => !f.optional && !fields[f.id]);
      if (lacking.length) throw bad(`Missing ${lacking.map((f) => f.id).join(", ")}`);
    }
    return { type: "fields", fields, ...host };
  }
  if (!token) throw bad("A token is required");
  if (auth && auth.kind !== "none") {
    const needed = auth.fields.filter((f) => !f.optional);
    if (auth.kind === "basic" || needed.length > 1) throw bad(`Give fields: ${needed.map((f) => f.id).join(", ")}`);
    // `api_key` places the value where the provider declares it.
    if (auth.fields.length === 1 && auth.kind === "api_key") return { type: "api_key", value: token, ...host };
  }
  return { type: "bearer_token", token, ...host };
}

/** Keeps the declared values of a form and refuses anything else. */
function filled(v: unknown, spec: ConnectField[]): Record<string, string> {
  const given = v ?? {};
  if (!isObj(given)) throw bad("Expected named values");
  const extra = Object.keys(given).find((k) => !spec.some((f) => f.id === k));
  if (extra) throw bad(`Unknown field ${extra.slice(0, 60)}`);
  const out: Record<string, string> = {};
  for (const f of spec) {
    const value = given[f.id] ?? "";
    if (typeof value !== "string" || value.length > 20_000) throw bad(`${f.label} is not usable`);
    if (value.trim()) out[f.id] = value.trim();
    else if (!f.optional) throw bad(`${f.label} is required`);
  }
  return out;
}

/**
 * Host parameters fill a template. Where a fixed domain follows the
 * parameter, dotted names stay inside that domain. Where nothing follows, the
 * value must be one the provider is known to use.
 */
export function checkHostParams(provider: string, baseUrl: string, values: Record<string, string>, labels: Record<string, string> = {}): void {
  const host = /^[a-z]+:\/\/([^/]*)/iu.exec(baseUrl)?.[1] ?? "";
  for (const [k, v] of Object.entries(values)) {
    const label = labels[k] ?? words(k);
    const sites = SITES[provider]?.[k];
    if (sites) {
      if (!sites.includes(v.toLowerCase())) throw bad(`${label} must be one of ${sites.join(", ")}`);
      continue;
    }
    const at = host.indexOf(`{${k}}`);
    const after = at < 0 ? "" : host.slice(at + k.length + 2);
    const fixed = /\.[a-z0-9-]+\.[a-z]+$/iu.test(after);
    const ok = LABEL.test(v) || (fixed && v.length <= 200 && v.split(".").every((l) => LABEL.test(l)));
    if (!ok) throw bad(`${label} takes only the name, such as example`);
  }
}

function clientInput(a: Args): { clientId: string; clientSecret?: string } {
  const clientId = typeof a.clientId === "string" ? a.clientId.trim() : "";
  const clientSecret = typeof a.clientSecret === "string" ? a.clientSecret.trim() : "";
  if (!clientId || clientId.length > 1000 || /\s/u.test(clientId)) throw bad("Enter the client ID");
  if (clientSecret.length > 4000) throw bad("That client secret is too long");
  return { clientId, ...(clientSecret ? { clientSecret } : {}) };
}

const scrub = (s: string, keys: string[]): string => keys.reduce((t, k) => t.split(k).join("[redacted]"), s);
const escaped = (keys: string[]): string[] => keys.map((k) => JSON.stringify(k).slice(1, -1));

async function moduleTools(mod: ProviderModule): Promise<ToolDescriptor[]> {
  const def = mod.default;
  if (isProviderDefinition(def)) return (await def.manifest()).tools;
  return Array.isArray(mod.tools) ? (mod.tools as ToolDescriptor[]) : [];
}

function remember<K, V>(map: Map<K, V>, key: K, value: V, max: number): V {
  map.delete(key);
  map.set(key, value);
  while (map.size > max) map.delete(map.keys().next().value!);
  return value;
}

interface Offer {
  base: Connectable;
  declared?: Declared;
  /** Services that normally use sign-in. */
  native: boolean;
  oauth?: OAuthProviderInfo;
}

export async function openConnections(o: OpenOptions): Promise<Connections> {
  const { host } = o;
  if (!host?.name) throw new Error("openConnections needs a host with a name");
  getCredentialCipher({ requireEncryption: true });
  const group = { kind: "group", id: host.group ?? "connections" } as const;
  const appFor = async (tenant: string, provider: string): Promise<OAuthAppConfig | undefined> => host.oauthApp?.(tenant, provider);

  // What a stored credential reaches, and what this host implements itself.
  const listed = new Set(getRegistryProviders());
  const implementations = o.hostImplementations ?? [];
  const full = o.interfaces?.length ? extendCatalog(defaultCatalog(), o.interfaces, new Set([...listed, ...known().providers])) : defaultCatalog();
  const hosted = new HostImplementations(full, implementations);
  checkHosted(full, implementations);
  const usable = (e: { host?: boolean; credentialless?: boolean; availabilityProbe?: unknown; unavailable?: unknown }): boolean =>
    !e.host && !e.credentialless && !e.availabilityProbe && !e.unavailable;
  const catalog: InterfaceCatalog = {
    interfaces: full.interfaces
      .map((i) => ({ ...i, compat: i.compat.filter((c) => usable(c) || (c.host && !c.unavailable && hosted.get(i.id, c.provider))) }))
      .filter((i) => i.compat.length),
    llmAliases: full.llmAliases.filter(usable),
  };
  const server = await createRegistryServer({
    storage: { driver: "sqlite", dir: o.dir },
    // Grants apply. The HTTP surface is never served.
    auth: { mode: "api-key" },
    tenancy: {
      mode: "external",
      resolve: async () => {
        throw new Error("The connections API serves no HTTP");
      },
    },
    catalog,
    ...(implementations.length ? { hostImplementations: implementations } : {}),
    executor: { cacheSize: CACHED, ...(o.maxResponseBytes ? { maxResponseBytes: o.maxResponseBytes } : {}) },
    ...(host.charge ? { limits: { charge: (call) => host.charge!(call) } } : {}),
    oauth: {
      appFor,
      clientName: host.name,
      ...(o.callbackUrl ? { redirectUri: o.callbackUrl } : {}),
      ...(o.callbackUrl && o.clientMetadataUrl ? { clientMetadataUrl: o.clientMetadataUrl } : {}),
    },
    ...(o.outbound ? { outbound: o.outbound } : {}),
  });
  const deps = server.resolveDeps;
  const sources = server.mcpSources;
  const { credentials, profileService: profiles } = deps;

  const providers = [...new Set([...known().providers, ...catalog.llmAliases.map((a) => a.id)])];
  const providerSet = new Set(providers);
  const namespaces = [...catalog.interfaces.map((i) => i.id), ...providers];
  const viaOf = (provider: string): string | undefined => catalog.interfaces.find((i) => i.compat.some((c) => !c.host && c.provider === provider))?.id;

  // ---- What can be connected ----
  const describe = async (id: string): Promise<Offer | undefined> => {
    const alias = findLlmAlias(catalog, id);
    let info: ProviderInfo;
    let offer: Offer;
    if (!listed.has(id)) {
      if (!alias) return undefined;
      info = { id, kind: "model", open: false };
      offer = {
        native: false,
        base: {
          id,
          name: alias.label || titleOf(id),
          summary: "Chat models through the OpenAI-compatible API.",
          namespace: id,
          methods: ["key"],
          fields: [{ id: "token", label: "API key" }],
          settings: [],
          readable: true,
        },
      };
    } else {
      const d = await declared(id);
      if (d) {
        const oauth = await server.oauth.provider(id);
        info = { id, kind: "api", open: d.auth?.kind === "none" };
        offer = { base: fromManifest(id, d), declared: d, native: Boolean(oauth) && d.auth?.kind === "oauth2", ...(oauth ? { oauth } : {}) };
      } else {
        const via = viaOf(id);
        // Adapters left out here only stream, which is not supported.
        const form = Object.hasOwn(ADAPTERS, id) ? ADAPTERS[id] : undefined;
        if (!via || !form) return undefined;
        const compat = findInterface(catalog, via)!.compat.find((c) => c.provider === id);
        info = { id, kind: "adapter", open: false };
        offer = {
          native: false,
          base: {
            id,
            name: compat?.label || titleOf(id),
            namespace: via,
            methods: ["key"],
            ...form,
            readable: builtinContractDescriptors(via).some((t) => t.effect === "observation" && !t.streaming),
          },
        };
      }
    }
    return (host.offers ? host.offers(info) : info.kind !== "adapter") ? offer : undefined;
  };
  let offers: Promise<Map<string, Offer>> | undefined;
  const offered = (): Promise<Map<string, Offer>> => {
    offers ??= (async () => {
      const all = new Map<string, Offer>();
      for (const p of providers) {
        const c = await describe(p);
        if (c) all.set(p, c);
      }
      return all;
    })();
    offers.catch(() => (offers = undefined));
    return offers;
  };

  // ---- Descriptors, one namespace at a time ----
  const described = new Map<string, Promise<Map<string, ToolDescriptor>>>();
  const load = async (ns: string, tenant: string, via?: string): Promise<ToolDescriptor[]> => {
    if (isMcpNamespace(ns)) return sources.descriptors(tenant, ns);
    const def = findInterface(catalog, ns);
    let tools: ToolDescriptor[];
    if (def) {
      const compat = def.compat.find((c) => c.provider === via);
      const own = compat?.host ? hosted.get(ns, compat.provider) : undefined;
      if (own) tools = hostedTools(own);
      else tools = ns !== "llm" && compat ? await moduleTools(await server.executor.getModule(compat.module, compat.moduleSpecifier)) : [];
      if (!tools.length) tools = builtinContractDescriptors(ns);
    } else {
      const alias = findLlmAlias(catalog, ns);
      tools = listed.has(ns) ? await moduleTools(await server.executor.getModule(ns)) : [];
      if (alias) {
        const chat = llmToolDescriptors(ns, { label: alias.label, defaultModel: alias.defaultModel });
        const own = new Set(chat.map((t) => t.operation));
        tools = [...chat, ...tools.filter((t) => !own.has(t.operation))];
      }
    }
    return tools.filter((t) => !t.streaming).map((t) => (t.namespace === ns ? t : { ...t, namespace: ns }));
  };

  const tenants = new Map<string, { api: TenantConnections; busy: () => boolean }>();
  const expired = new Set<string>();

  function open(TENANT: string): { api: TenantConnections; busy: () => boolean } {
    /** Owns credentials. No call ever runs as this principal. */
    const HOST: CallContext = { tenantId: TENANT, principal: "host", source: { type: "system" }, role: "admin", groupIds: [] };
    const policy = (): ConnectionPolicy => ({ ...STRICT_POLICY, ...host.policy?.(TENANT) });
    const usual = (): ProfileLimits => ({ ...policy().limits });
    const say = (reason: "not_connected" | "expired", namespace: string, fallback: string, caller?: Caller): string =>
      host.message?.(reason, { namespace, ...(caller ? { caller } : {}) }) ?? fallback;
    const unconnected = (ns: string, caller?: Caller): ConnectionError =>
      new ConnectionError(412, "not_connected", say("not_connected", ns, `${ns} is not connected.`, caller));

    let servers = new Map<string, McpSourceInfo>();
    let learned: Promise<void> | undefined;
    const learn = async (): Promise<void> => {
      servers = new Map((await sources.list(HOST)).map((s) => [s.namespace, s]));
    };
    const ready = (): Promise<void> =>
      (learned ??= (async () => {
        await server.stores.tenants.ensure(TENANT);
        await learn();
      })().catch((e) => {
        learned = undefined;
        throw e;
      }));
    const serverName = (ns: string): string => ns.slice("mcp/".length);
    const serverTitle = (ns: string): string => servers.get(ns)?.label || titleOf(serverName(ns));

    const rows = (): Promise<ProfileRow[]> => profiles.list(HOST);
    const providerOf = (r: ProfileRow): string => r.provider ?? r.targetId;
    const accessFor = async (id: string): Promise<GrantAccess | undefined> =>
      (await profiles.listGrants(HOST, id)).find((g) => g.subjectKind === group.kind && g.subjectId === group.id)?.access;
    const signInOf = async (id: string, provider: string, access: GrantAccess): Promise<Connection["oauth"]> => {
      const p = await credentials.getPayload(TENANT, id);
      if (p?.type !== "oauth2_authcode") return {};
      const gone = expired.has(id) || (p.clientOrigin === "host" && (await appFor(TENANT, provider))?.clientId !== p.clientId);
      const info = access === "all" && p.scopes ? await server.oauth.provider(provider, TENANT) : undefined;
      const narrow = info?.readScopes && info.readScopes.join(" ") === p.scopes!.join(" ") && info.defaultScopes.some((s) => !p.scopes!.includes(s));
      return { ...(gone ? { expired: true } : {}), ...(narrow ? { narrow: true } : {}) };
    };
    const show = async (r: ProfileRow): Promise<Connection | undefined> => {
      const access = await accessFor(r.id);
      if (!access) return undefined;
      const held = r.credentialId ? await credentials.get(TENANT, r.credentialId) : undefined;
      const remote = servers.get(r.targetId);
      const label = remote ? undefined : held?.label;
      return {
        id: r.id,
        kind: remote ? "mcp" : "api",
        namespace: r.targetId,
        provider: providerOf(r),
        name: r.name,
        ...(label ? { label } : {}),
        // Some servers keep a secret in the path.
        ...(remote ? { server: { title: serverTitle(r.targetId), host: new URL(remote.url).host } } : {}),
        ...(held?.type === "oauth2_authcode" ? { oauth: await signInOf(held.id, held.provider, access) } : {}),
        access,
        limits: r.limits ?? {},
        createdAt: r.createdAt,
      };
    };
    const connections = async (): Promise<Connection[]> =>
      (await Promise.all((await rows()).map(show))).filter((c): c is Connection => Boolean(c));
    const row = async (id: unknown): Promise<ProfileRow> => {
      const r = await profiles.get(HOST, text(id));
      if (!r) throw missing("No such connection");
      return r;
    };
    const isConnected = async (ns: string): Promise<boolean> => (await connections()).some((c) => c.namespace === ns);
    const room = async (): Promise<void> => {
      const max = policy().maxConnections;
      if (Number.isFinite(max) && (await connections()).filter((c) => !hosted.get(c.namespace, c.provider)).length >= max)
        throw new ConnectionError(409, "conflict", `You can keep up to ${max} connections. Disconnect one first.`);
    };

    // ---- Redaction ----
    let secrets: string[] | undefined;
    let seen = -1;
    const loadSecrets = async (): Promise<string[]> => {
      // Tokens are renewed during calls.
      const now = credentials.revision;
      if (secrets && seen === now) return secrets;
      const all = new Set<string>();
      const apps: OAuthAppConfig[] = [...((await host.oauthApps?.(TENANT)) ?? [])];
      for (const c of await credentials.list(TENANT)) {
        const p = await credentials.getPayload(TENANT, c.id);
        if (p) for (const s of secretsOf(p)) all.add(s);
        if (p?.type === "oauth2_authcode" && p.clientOrigin === "host") {
          const app = await appFor(TENANT, c.provider);
          if (app) apps.push(app);
        }
      }
      for (const { clientId, clientSecret } of apps)
        if (clientSecret && clientSecret.length >= 6) {
          all.add(clientSecret);
          all.add(encodeURIComponent(clientSecret));
          all.add(Buffer.from(`${clientId}:${clientSecret}`).toString("base64"));
        }
      seen = now;
      return (secrets = [...all].sort((a, b) => b.length - a.length));
    };
    const changed = (): void => {
      secrets = undefined;
      for (const k of described.keys()) if (k.startsWith(`${TENANT}\0`)) described.delete(k);
      server.discovery.invalidate(TENANT);
    };

    const descriptors = async (ns: string): Promise<Map<string, ToolDescriptor>> => {
      let key = ns;
      let via: string | undefined;
      if (isMcpNamespace(ns)) key = `${TENANT}\0${ns}`;
      else if (findInterface(catalog, ns)) {
        const bound = await profiles.list(HOST, { targetKind: "interface", targetId: ns });
        via = ((implementations.length ? bound.find((r) => r.name === "default") : undefined) ?? bound[0])?.provider;
        key = `${ns}\0${via ?? ""}`;
      }
      let found = described.get(key);
      if (!found) {
        found = load(ns, TENANT, via).then((tools) => new Map(tools.map((t) => [t.operation, t])));
        found.catch(() => described.delete(key));
      }
      return remember(described, key, found, CACHED);
    };

    // ---- Callers ----
    const callerId = (id: unknown): string => {
      if (typeof id !== "string" || !id || id.length > 250 || id === HOST.principal) throw bad("Unknown caller");
      return id;
    };
    const subject = (id: string) => ({ kind: "user", id: callerId(id) }) as const;
    const contextOf = async (c: Caller): Promise<CallContext> => {
      const ctx: CallContext = {
        tenantId: TENANT,
        principal: callerId(c?.id),
        source: c.source ?? { type: "tool" },
        role: "member",
        groupIds: c.member ? [group.id] : [],
      };
      if (c.uses === undefined) return ctx;
      if (!Array.isArray(c.uses)) throw bad("uses must be a list");
      // Names that are not connected drop out, so the list can only narrow.
      const wanted = new Set(c.uses);
      const narrowedTo = (await connections()).filter((k) => wanted.has(k.namespace) || wanted.has(k.provider)).map((k) => k.provider);
      return { ...ctx, narrowedTo: [...new Set(narrowedTo)] };
    };
    const reachable = async (ctx: CallContext): Promise<Connection[]> => {
      const granted = await profiles.resolveGrantedAccess(ctx);
      return (await connections()).filter((c) => granted.has(c.id) && (!ctx.narrowedTo || ctx.narrowedTo.includes(c.provider)));
    };

    /** Turns a failure into one that is safe to show. */
    const failure = async (e: unknown, ns?: string, caller?: Caller): Promise<ConnectionError> => {
      if (e instanceof ConnectionError) return e;
      const err = toToolError(e);
      // Registry refuses a call with no profile. Say what is missing.
      if (ns && err.code === "permission_denied" && !(await isConnected(ns))) return unconnected(ns, caller);
      return new ConnectionError(err.status, err.code, scrub(err.message, await loadSecrets()).slice(0, 1000), err);
    };

    const dispatch = async (ctx: CallContext, ns: string, op: string, args: Args, opts: { profile?: string; signal?: AbortSignal }): Promise<DispatchResult> => {
      for (let tries = 0; ; tries++) {
        try {
          return await server.dispatch(ctx, ns, op, args, opts);
        } catch (e) {
          const err = toToolError(e);
          // Registry's own limiter refuses before anything is sent.
          if (err.code !== "rate_limited" || err.upstream || tries >= 5 || !err.retryAfterMs || err.retryAfterMs > 2000) throw e;
          await sleep(err.retryAfterMs, undefined, { signal: opts.signal }).catch(() => {
            throw e;
          });
        }
      }
    };
    const resolve = (ctx: CallContext, ns: string, profile?: string): Promise<ResolvedProfile> => resolveProfile(deps, ctx, ns, profile);
    const effectOf = (r: ResolvedProfile, op: string): Promise<string | undefined> => server.discovery.effectOf(r, op);

    /** Fills the idempotency key a write declares, unless the caller gave one. */
    const keyed = async (ns: string, op: string, args: Args, key: string): Promise<Args> => {
      const t = (await descriptors(ns).catch(() => undefined))?.get(op);
      const props = t?.inputSchema?.properties;
      if (!t || t.effect === "observation" || !isObj(props)) return args;
      const name = Object.keys(props).find((k) => IDEMPOTENCY.test(k));
      if (!name || (args[name] !== undefined && args[name] !== "")) return args;
      const max = isObj(props[name]) ? Number(props[name].maxLength) : NaN;
      return { ...args, [name]: max > 0 ? key.slice(0, max) : key };
    };

    /** Runs a call and returns its result with secrets removed. */
    const invoke = async (caller: Caller, ctx: CallContext, ns: string, op: string, args: Args, opts: { profile?: string; signal?: AbortSignal }): Promise<CallResult> => {
      let result: DispatchResult;
      try {
        result = await dispatch(ctx, ns, op, args, opts);
      } catch (e) {
        const err = await failure(e, ns, caller);
        if (err.code === "not_connected") {
          const r = await resolve(ctx, ns, opts.profile).catch(() => undefined);
          if (r?.credential?.payload.type === "oauth2_authcode") {
            expired.add(r.credential.id);
            throw new ConnectionError(412, "not_connected", say("expired", ns, `The sign-in for ${ns} expired. Sign in again.`, caller));
          }
        }
        throw err;
      }
      if (expired.size) {
        const r = await resolve(ctx, ns, opts.profile).catch(() => undefined);
        if (r?.credential) expired.delete(r.credential.id);
      }
      if (result.kind === "stream") {
        await result.stream.cancel().catch(() => undefined);
        throw new ConnectionError(422, "invalid_argument", `${ns}.${op} streams its result, which is not supported here`);
      }
      const meta = { requestId: result.requestId, durationMs: result.durationMs };
      const keys = escaped(await loadSecrets());
      const json = scrub(JSON.stringify(result.data ?? null), keys);
      const max = policy().maxResultBytes;
      if (json.length > max) {
        const r = await resolve(ctx, ns, opts.profile);
        const size = `${Math.ceil(json.length / 1000)} KB`;
        if ((await effectOf(r, op)) === "observation")
          throw new ConnectionError(413, "invalid_argument", `${ns}.${op} returned ${size}, more than the ${Math.floor(max / 1000)} KB limit. Ask for less, such as a smaller page.`);
        // The action happened, so it must not look like a failure.
        return { ...meta, truncated: true, data: { truncated: true, note: `${ns}.${op} succeeded. Its ${size} result was too large to return.` } };
      }
      return {
        ...meta,
        data: JSON.parse(json),
        ...(result.pagination ? { pagination: JSON.parse(scrub(JSON.stringify(result.pagination), keys)) } : {}),
      };
    };
    const permitted = async (ctx: CallContext, ns: string): Promise<ToolDescriptor[]> =>
      server.discovery.permitted(ctx, [...(await descriptors(ns)).values()]);

    const guard =
      <A extends unknown[], R>(run: (...a: A) => Promise<R>) =>
      async (...a: A): Promise<R> => {
        try {
          await ready();
          return await run(...a);
        } catch (e) {
          throw await failure(e);
        }
      };
    // Changes to one tenant's connections happen one at a time.
    let queue: Promise<unknown> = Promise.resolve();
    let pending = 0;
    const serial = <A extends unknown[], R>(run: (...a: A) => Promise<R>) =>
      guard((...a: A): Promise<R> => {
        pending++;
        const next = queue
          .then(() => run(...a))
          .finally(async () => {
            pending--;
            changed();
            await learn();
          });
        queue = next.catch(() => undefined);
        return next;
      });

    const current = async (c: Offer): Promise<Connectable> => {
      if (!c.oauth) return c.base;
      const info = (await server.oauth.provider(c.base.id, TENANT))!;
      const configured = Boolean(await appFor(TENANT, c.base.id));
      return {
        ...c.base,
        methods: configured || c.native ? ["oauth", "key"] : ["key", "oauth"],
        oauth: {
          app: appOf(c.base.id),
          configured,
          settings: info.hostParams.map((k) => ({ ...(c.base.settings.find((f) => f.id === k) ?? { id: k, label: words(k) }), optional: false })),
          scopes: { read: info.readScopes ?? info.defaultScopes, all: info.defaultScopes },
        },
      };
    };
    const hostNames = (c: Offer, spec: ConnectField[], settings: Record<string, string>): Record<string, string> => {
      if (policy().advanced) {
        for (const f of spec) {
          const v = settings[f.id];
          if (v && (!/^[A-Za-z0-9._~:-]+$/u.test(v) || /^\.+$/u.test(v))) throw bad(`${f.label} takes only the name, such as ${f.placeholder ?? "example"}`);
        }
      } else checkHostParams(c.base.id, c.declared?.baseUrl ?? "", settings, Object.fromEntries(spec.map((f) => [f.id, f.label])));
      return settings;
    };

    /** `default`, or a name of its own for a further account. */
    const freeName = async (c: Connectable, label: string): Promise<string> => {
      const taken = new Set((await connections()).filter((k) => k.namespace === c.namespace).map((k) => k.name));
      let name = "default";
      if (taken.has(name)) {
        const base =
          (label || (c.namespace === c.id ? "" : c.id))
            .toLowerCase()
            .replace(/[^\w-]+/gu, "-")
            .replace(/^-+|-+$/gu, "")
            .slice(0, 32) || "account";
        name = base === "account" ? "account-2" : base;
        for (let i = base === "account" ? 3 : 2; taken.has(name); i++) name = `${base}-${i}`;
      }
      return name;
    };

    /** Turns what a person filled in into raw input. */
    const fromForm = async (a: Args): Promise<Args> => {
      const offer = (await offered()).get(text(a.provider));
      if (!offer) throw missing("No such service to connect");
      const c = offer.base;
      const fields = filled(a.form.fields, c.fields);
      const settings = filled(a.form.settings, c.settings);
      if (c.namespace === c.id) hostNames(offer, c.settings, settings);
      const label = text(a.label, 80);
      const name = await freeName(c, label);
      const [only] = c.fields;
      return {
        provider: c.id,
        access: a.access,
        name,
        label,
        ...(c.fields.length > 1 ? { fields } : only ? { token: fields[only.id] } : {}),
        ...(Object.keys(settings).length ? (c.namespace === c.id ? { hostParams: settings } : { options: settings }) : {}),
      };
    };
    const optionsFor = (provider: string, options: Args): Args => {
      const baseUrl = o.baseUrls && Object.hasOwn(o.baseUrls, provider) ? o.baseUrls[provider] : undefined;
      return baseUrl ? { ...options, baseUrl } : options;
    };

    /** Gives the group a new connection, and nobody else. */
    const share = async (made: ProfileRow, access: GrantAccess): Promise<Connection> => {
      for (const g of await profiles.listGrants(HOST, made.id)) await profiles.revoke(HOST, made.id, { kind: g.subjectKind, id: g.subjectId });
      await profiles.grant(HOST, made.id, group, access);
      return (await show(made))!;
    };

    const add = async (given: AddInput): Promise<Connection> => {
      const input = obj(given);
      const rules = policy();
      if (!isObj(input.form) && !rules.advanced) throw bad("Fill in the connection form");
      const a = isObj(input.form) ? await fromForm(input) : input;
      const provider = text(a.provider);
      if (!providerSet.has(provider)) throw bad(`${provider} is not a service that can be connected`);
      const access = accessOf(a.access, "read");
      if (a.limits !== undefined && !rules.editableLimits) throw bad("Limits can't be changed here");
      const limits = limitsOf(a.limits, usual());
      const name = text(a.name, 40) || "default";
      if (!/^[\w-]+$/u.test(name)) throw bad("A connection name uses letters, digits, - and _");
      if (a.options !== undefined && !isObj(a.options)) throw bad("options must be an object");
      const options = optionsFor(provider, a.options ?? {});

      const mod = listed.has(provider) ? await server.executor.getModule(provider) : undefined;
      const def = isProviderDefinition(mod?.default) ? mod.default : undefined;
      if (host.offers && !isObj(input.form)) {
        const info: ProviderInfo = { id: provider, kind: !mod ? "model" : def ? "api" : "adapter", open: def?.auth?.kind === "none" };
        if (!host.offers(info)) throw bad(`${provider} is not a service that can be connected`);
      }
      // Hand-written adapters run through the interface they implement.
      const via = text(a.interface) || (mod && !def ? viaOf(provider) : "");
      if (via && !findInterface(catalog, via)) throw bad(`No interface ${via}`);
      if (via && hosted.get(via, provider)) throw bad(`${provider} can't be connected to ${via} here`);
      const kind = via ? "interface" : "provider";
      const target = via || provider;
      const taken = await server.stores.profiles.getByName(TENANT, kind, target, name);
      if (taken && (await accessFor(taken.id)))
        throw new ConnectionError(409, "conflict", `${target} already has a connection named ${name}. Give this one another name.`);
      await room();
      if (taken) await profiles.delete(HOST, taken.id);

      const auth = def ? (def.auth ?? (await def.manifest()).auth) : undefined;
      const open = auth?.kind === "none";
      const lacking = (auth?.requiredHostParams ?? []).filter((k) => !a.hostParams?.[k] && !a.fields?.[k] && !options.baseUrl);
      if (lacking.length) throw bad(`Give hostParams: ${lacking.join(", ")}`);

      let credentialId: string | undefined;
      let made: ProfileRow | undefined;
      try {
        if (!open) {
          const label = text(a.label, 80);
          credentialId = (await credentials.create(TENANT, HOST.principal, { provider, ...(label ? { label } : {}), payload: payloadOf(a, auth) })).id;
        }
        // Creating a credential also creates a `default` provider profile.
        const auto = await server.stores.profiles.getByName(TENANT, "provider", provider, "default");
        const mine = auto && credentialId && auto.credentialId === credentialId;
        if (mine && !via && name === "default") made = await profiles.update(HOST, auto.id, { options, limits });
        else {
          if (mine) await profiles.delete(HOST, auto.id);
          made = await profiles.create(HOST, {
            name,
            target: via ? { kind: "interface", interface: via } : { kind: "provider", provider },
            ...(via ? { provider } : {}),
            ...(credentialId ? { credentialId } : {}),
            options,
            limits,
          });
        }
        return await share(made, access);
      } catch (e) {
        for (const r of await rows()) if (r.id === made?.id || (credentialId && r.credentialId === credentialId)) await profiles.delete(HOST, r.id);
        if (credentialId) await credentials.delete(TENANT, credentialId);
        throw e;
      }
    };

    const bind = async (given: BindInput): Promise<Connection> => {
      const a = obj(given);
      const via = text(a.interface);
      const provider = text(a.provider);
      const compat = findInterface(catalog, via)?.compat.find((c) => c.provider === provider && c.host);
      if (!compat) throw bad(`This host has no ${provider} implementation of ${via}`);
      const name = text(a.name, 40) || "default";
      if (!/^[\w-]+$/u.test(name)) throw bad("A connection name uses letters, digits, - and _");
      if (a.options !== undefined && !isObj(a.options)) throw bad("options must be an object");
      const access = a.access === undefined ? undefined : accessOf(a.access);
      const limits = a.limits === undefined ? undefined : limitsOf(a.limits, usual());
      const payload = !compat.credentialless && a.token !== undefined ? payloadOf({ token: a.token }) : undefined;

      const had = await server.stores.profiles.getByName(TENANT, "interface", via, name);
      const held = had && (await accessFor(had.id));
      if (had && held && had.provider !== provider)
        throw new ConnectionError(409, "conflict", `${via} already has a connection named ${name}. Give this one another name.`);
      const kept = had && held ? had : undefined;
      if (!compat.credentialless && !payload && !kept?.credentialId) throw bad("A token is required");
      if (had && !kept) await profiles.delete(HOST, had.id);

      let credentialId: string | undefined;
      try {
        if (payload) {
          credentialId = (await credentials.create(TENANT, HOST.principal, { provider, payload })).id;
          // Creating a credential also creates a `default` provider profile.
          const auto = await server.stores.profiles.getByName(TENANT, "provider", provider, "default");
          if (auto?.credentialId === credentialId) await profiles.delete(HOST, auto.id);
        }
        if (kept) {
          const next = await profiles.update(HOST, kept.id, {
            ...(a.options !== undefined ? { options: a.options } : {}),
            ...(limits ? { limits } : {}),
            ...(credentialId ? { credentialId } : {}),
          });
          if (credentialId && kept.credentialId) await credentials.delete(TENANT, kept.credentialId).catch(() => undefined);
          if (access) await profiles.grant(HOST, next.id, group, access);
          return (await show(next))!;
        }
        const made = await profiles.create(HOST, {
          name,
          target: { kind: "interface", interface: via },
          provider,
          ...(credentialId ? { credentialId } : {}),
          options: a.options ?? {},
          limits: limits ?? usual(),
        });
        return await share(made, access ?? "all");
      } catch (e) {
        if (credentialId) await credentials.delete(TENANT, credentialId);
        throw e;
      }
    };

    /** Finishes connecting an MCP server that Registry just stored. */
    const adopt = async (source: McpSource, profile: ProfileRow, access: GrantAccess): Promise<Connection> => {
      try {
        await room();
        await learn();
        return await share(await profiles.update(HOST, profile.id, { limits: usual() }), access);
      } catch (e) {
        await sources.remove(HOST, source.name);
        throw e;
      }
    };
    const toolsOf = (s: McpSource): ServerTool[] =>
      s.tools.map((t) => ({ operation: t.operation, name: t.name, summary: t.summary, readOnly: t.readOnly, suggested: t.suggestedReadOnly }));
    const sourceOf = async (id: unknown): Promise<string> => {
      const r = await row(id);
      if (!servers.has(r.targetId)) throw missing("No such MCP server");
      return serverName(r.targetId);
    };

    const begin = async (a: Args, input: OAuthStartInput, context: Args): Promise<{ url: string }> => {
      if (!o.callbackUrl) throw bad("Sign-in is not available here");
      const binding = text(a.binding, 200);
      if (!binding) throw bad("A sign-in needs a browser to return to");
      const back = text(a.back, 1000);
      const started = await server.oauth.start(HOST, { ...input, binding, context: { ...context, ...(back ? { back } : {}) } });
      return { url: started.authorizationUrl };
    };

    const granted = async (id: string): Promise<Record<string, GrantAccess>> =>
      Object.fromEntries(await profiles.resolveGrantedAccess(await contextOf({ id })));

    const api: TenantConnections = {
      tenant: TENANT,
      catalog: guard(async () => Promise.all([...(await offered()).values()].map(current))),
      list: guard(connections),
      add: serial(add),
      bind: serial(bind),
      update: serial(async (id, change) => {
        const a = obj(change);
        let r = await row(id);
        const access = a.access === undefined ? undefined : accessOf(a.access);
        if (a.limits !== undefined) {
          if (!policy().editableLimits) throw bad("Limits can't be changed here");
          r = await profiles.update(HOST, r.id, { limits: limitsOf(a.limits, r.limits ?? usual()) });
        }
        if (access) await profiles.grant(HOST, r.id, group, access);
        return show(r);
      }),
      remove: serial(async (id) => {
        const r = await row(id);
        if (r.credentialId) expired.delete(r.credentialId);
        if (servers.has(r.targetId)) {
          await sources.remove(HOST, serverName(r.targetId));
          return;
        }
        await profiles.delete(HOST, r.id);
        if (r.credentialId && !(await rows()).some((x) => x.credentialId === r.credentialId)) await credentials.delete(TENANT, r.credentialId);
      }),
      calls: guard(async (id) => {
        const r = await row(id);
        const log = await server.stores.audit.query(TENANT, { since: r.createdAt, limit: 1000 });
        return log
          .filter((e) => e.profileId === r.id && e.operation !== "tools/list")
          .slice(0, 20)
          .map((e) => ({ operation: e.operation, status: e.status, ...(e.durationMs === undefined ? {} : { ms: e.durationMs }), at: Date.parse(e.createdAt) }));
      }),
      changed: serial(async () => undefined),

      startOAuth: guard(async (input) => {
        const a = obj(input);
        if (a.id !== undefined) {
          const r = await row(a.id);
          const access = (await accessFor(r.id)) ?? "read";
          if (!r.credentialId) throw bad("This connection has no sign-in");
          const provider = providerOf(r);
          if (!servers.has(provider) && !(await appFor(TENANT, provider))) throw bad("Enter the OAuth app for this service first");
          return begin(a, { credentialId: r.credentialId, access }, { id: r.id });
        }
        const offer = (await offered()).get(text(a.provider));
        if (!offer?.oauth) throw missing("No sign-in for that service");
        const c = await current(offer);
        if (!c.oauth!.configured) throw bad("Enter the OAuth app for this service first");
        const access = accessOf(a.access, "read");
        const label = text(a.label, 80);
        const hostParams = hostNames(offer, c.oauth!.settings, filled(a.settings, c.oauth!.settings));
        await room();
        return begin(
          a,
          { provider: c.id, access, ...(label ? { label } : {}), ...(Object.keys(hostParams).length ? { hostParams } : {}) },
          { access, label },
        );
      }),
      finishOAuth: serial(async (input) => {
        const a = obj(input);
        const binding = text(a.binding, 200);
        if (!binding) throw bad("This sign-in expired. Start again.");
        const given = (k: string, max: number): Args => (typeof a[k] === "string" && a[k] ? { [k]: a[k].slice(0, max) } : {});
        const done = await server.oauth.finish(HOST, {
          state: text(a.state),
          binding,
          ...given("code", 8192),
          ...given("error", 200),
          ...given("errorDescription", 300),
          ...given("iss", 2048),
        });
        const ctx = done.context ?? {};
        const back = typeof ctx.back === "string" ? { back: ctx.back } : {};
        const id = done.credential.id;
        if (typeof ctx.id === "string") {
          expired.delete(id);
          const connection = await show(await row(ctx.id));
          if (!connection) throw missing("No such connection");
          return { connection, ...back };
        }
        const access = accessOf(ctx.access, "read");
        if (done.source) return { connection: await adopt(done.source, done.profile!, access), ...back };
        try {
          const c = (await offered()).get(done.provider)?.base;
          if (!c) throw missing("No such service to connect");
          await room();
          const name = await freeName(c, text(ctx.label, 80));
          const options = optionsFor(done.provider, {});
          const extra = Object.keys(options).length ? { options } : {};
          let made = done.profile;
          if (made && name === "default") made = await profiles.update(HOST, made.id, { limits: usual(), ...extra });
          else {
            if (made) await profiles.delete(HOST, made.id);
            const stale = await server.stores.profiles.getByName(TENANT, "provider", done.provider, name);
            if (stale) await profiles.delete(HOST, stale.id);
            made = await profiles.create(HOST, { name, target: { kind: "provider", provider: done.provider }, credentialId: id, limits: usual(), ...extra });
          }
          return { connection: await share(made, access), ...back };
        } catch (e) {
          for (const r of await rows()) if (r.credentialId === id) await profiles.delete(HOST, r.id);
          await credentials.delete(TENANT, id);
          throw e;
        }
      }),

      servers: {
        list: guard(async () => [...servers.keys()].map((namespace) => ({ namespace, title: serverTitle(namespace) }))),
        add: serial(async (input): Promise<Connection | { url: string }> => {
          if (!policy().servers) throw new ConnectionError(403, "permission_denied", "MCP servers can't be connected here");
          const a = obj(input);
          const access = accessOf(a.access, "read");
          const label = text(a.label, 80);
          const target = { name: text(a.name, 60), url: text(a.url, 2048), ...(label ? { label } : {}) };
          const token = typeof a.token === "string" ? a.token.trim() : "";
          const header = text(a.header, 64);
          const own = a.clientId ? clientInput(a) : undefined;
          const signIn = () => begin(a, { mcp: target, ...(own ? { client: own } : {}) }, { access });
          await room();
          if (own) return signIn();
          let added;
          try {
            added = await sources.add(HOST, {
              ...target,
              ...(token ? { credential: header ? { type: "api_key" as const, value: token, headerName: header } : { type: "bearer_token" as const, token } } : {}),
            });
          } catch (e) {
            if (toToolError(e).code !== "not_connected") throw e;
            if (token) throw bad("The server refused that token");
            // The server wants a credential, so try its sign-in.
            try {
              return await signIn();
            } catch (err) {
              const why = scrub(toToolError(err).message, await loadSecrets()).replace(/\s*Supply a clientId\./u, "").slice(0, 250);
              throw new ConnectionError(400, "needs_token", `This server needs a token or its own OAuth client. ${why}`);
            }
          }
          return adopt(added.source, added.profile, access);
        }),
        tools: guard(async (id) => toolsOf(await sources.get(HOST, await sourceOf(id)))),
        change: serial(async (id, change) => {
          const name = await sourceOf(id);
          const a = obj(change);
          return toolsOf(a.refresh === true ? await sources.refresh(HOST, name) : await sources.setReadOnly(HOST, name, a.readOnly));
        }),
      },

      grants: guard(granted),
      setGrants: serial(async (caller, grants) => {
        const who = subject(caller);
        if (!isObj(grants)) throw bad("grants must be an object");
        const wanted = new Map<string, GrantAccess>();
        for (const [id, access] of Object.entries(grants)) {
          const r = await row(id);
          if (!(await accessFor(r.id))) throw missing("No such connection");
          wanted.set(r.id, accessOf(access));
        }
        for (const id of Object.keys(await granted(caller))) if (!wanted.has(id)) await profiles.revoke(HOST, id, who);
        for (const [id, access] of wanted) await profiles.grant(HOST, id, who, access);
      }),
      grant: serial(async (id, caller, access) => {
        const who = subject(caller);
        const level = accessOf(access);
        const r = await row(id);
        if (!(await accessFor(r.id))) throw missing("No such connection");
        await profiles.grant(HOST, r.id, who, level);
      }),
      revoke: serial(async (caller, id) => {
        const who = subject(caller);
        const ids = id === undefined ? Object.keys(await granted(caller)) : [text(id)];
        for (const one of ids) await profiles.revoke(HOST, one, who);
      }),
      allGrants: guard(async () => {
        const out: { caller: string; id: string; access: GrantAccess }[] = [];
        for (const c of await connections())
          for (const g of await profiles.listGrants(HOST, c.id)) if (g.subjectKind === "user") out.push({ caller: g.subjectId, id: c.id, access: g.access });
        return out;
      }),

      reachable: guard(async (caller) => {
        const ctx = await contextOf(caller);
        return { connections: await reachable(ctx), ...(ctx.narrowedTo ? { narrowedTo: ctx.narrowedTo } : {}) };
      }),
      tools: guard(async (ns, caller) => (caller ? permitted(await contextOf(caller), ns) : [...(await descriptors(ns)).values()])),
      permitted: guard(async (caller, tools) => server.discovery.permitted(await contextOf(caller), tools)),
      reads: guard(async (caller, ns, op, profile) => {
        const ctx = await contextOf(caller);
        const r = await resolve(ctx, ns, text(profile) || undefined).catch(async (e: unknown) => {
          throw await failure(e, ns, caller);
        });
        return (await effectOf(r, op)) === "observation";
      }),
      call: guard(async (caller, ns, op, args, options = {}) => {
        const ctx = await contextOf(caller);
        const given = args ?? {};
        if (!isObj(given)) throw bad(`${ns}.${op} takes one object argument`);
        const profile = text(options.profile) || undefined;
        const key = text(options.idempotencyKey);
        const sent = key ? await keyed(ns, op, given, key) : given;
        // Only the arguments and the profile cross over.
        return invoke(caller, ctx, ns, op, sent, { ...(profile ? { profile } : {}), ...(options.signal ? { signal: options.signal } : {}) });
      }),
      redact: guard(async (value) => JSON.parse(scrub(JSON.stringify(value), escaped(await loadSecrets())))),
      mcp: guard(async (caller, body, options = {}) => {
        const ctx = await contextOf({ ...caller, source: caller.source ?? { type: "mcp" } });
        if (!isObj(body)) throw bad("Send one JSON-RPC message");
        const spaces = new Map<string, string>();
        for (const c of await reachable(ctx)) if (!spaces.has(c.namespace) || c.name === "default") spaces.set(c.namespace, c.name);
        return answerMcp(
          {
            name: host.name,
            dispatcher: server.dispatcher,
            spaces,
            tools: (ns) => permitted(ctx, ns),
            run: async (ns, op, args, profile) => {
              const { data, requestId, durationMs, pagination } = await invoke(caller, ctx, ns, op, args, {
                profile,
                ...(options.signal ? { signal: options.signal } : {}),
              }).catch((e: ConnectionError) => {
                // Names of other accounts stay private.
                if (e.code === "not_found" && / profile named /u.test(e.message)) throw missing(`No ${ns} profile named "${profile}"`);
                throw e;
              });
              return { kind: "json", data, requestId, durationMs, ...(pagination ? { pagination } : {}) };
            },
          },
          ctx,
          body,
          text(options.version, 40) || undefined,
          options.extensions,
        );
      }),
      forget: serial(async () => {
        if (!server.stores.tenants.delete) throw new Error("This storage cannot delete tenants");
        for (const c of await credentials.list(TENANT)) expired.delete(c.id);
        server.oauth.forget(TENANT);
        await server.stores.tenants.delete(TENANT);
        credentials.touch();
        learned = undefined;
      }),
    };
    return { api, busy: () => pending > 0 };
  }

  return {
    namespaces,
    interfaceLabel: (id) => findInterface(catalog, id)?.label,
    clientMetadata: () => server.oauth.clientMetadata() ?? null,
    prune: async (days) => (await server.stores.audit.prune?.(new Date(Date.now() - days * 86_400_000).toISOString())) ?? 0,
    tenant(id) {
      if (typeof id !== "string" || !id || id.length > 200 || id.includes("\0")) throw bad("Unknown tenant");
      let t = tenants.get(id);
      if (t) tenants.delete(id);
      else t = open(id);
      tenants.set(id, t);
      if (tenants.size > TENANTS)
        for (const [k, v] of tenants) {
          if (tenants.size <= TENANTS) break;
          if (k !== id && !v.busy()) tenants.delete(k);
        }
      return t.api;
    },
    close: () => server.close(),
  };
}
