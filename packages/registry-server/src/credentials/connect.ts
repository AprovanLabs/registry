/**
 * Server-side OAuth connect. `start` returns the address to send a person
 * to. The host owns the callback route and hands what it received to
 * `finish`, which exchanges the code and stores the credential.
 */

import { createHash, randomBytes } from "node:crypto";
import { parseStringMap, type HostParams, type ProviderOAuth } from "@utdk/protocol";
import type { CallContext } from "../config/types.js";
import { toServiceError } from "../dispatch/errors.js";
import { ServiceError } from "../kernel/index.js";
import { isRecord } from "../mcp-sources/client.js";
import { authMethodFor, discoverMcpAuth, mcpClientMetadata, registerMcpClient } from "../mcp-sources/oauth.js";
import { assertAdmin, managementError, type McpSource, type McpSourceInput, type McpSourceService } from "../mcp-sources/service.js";
import { isMcpNamespace, MCP_PREFIX } from "../mcp-sources/tools.js";
import { deadline, type Outbound } from "../net/outbound.js";
import type { CredentialRow, GrantAccess, ProfileRow } from "../storage/types.js";
import { placeCredential } from "./inject.js";
import { getPlatformOAuthSecretStore } from "./platform-secrets.js";
import { OAuthExchangeError, requestToken, resolveOAuthClient, type OAuthClient } from "./oauth.js";
import { fillEndpoint, shippedOAuthProviders, type OAuthProviderManifest, type OAuthProviderSource } from "./oauth-providers.js";
import type { CredentialService } from "./service.js";
import type { OAuth2AuthCodePayload } from "./types.js";

const FLOW_TTL_MS = 10 * 60_000;
const MAX_FLOWS = 200;
const MAX_FLOWS_PER_TENANT = 20;
const MAX_CONTEXT = 4096;
const DISCOVERY_TIMEOUT_MS = 20_000;
const DEFAULT_CLIENT_NAME = "UTDK Registry";
const NO_APP: OAuthAppConfig = { clientId: "" };

/** An OAuth app the operator of this server registered. */
export interface OAuthAppConfig {
  clientId: string;
  /** Omit for a public client, which relies on PKCE alone. */
  clientSecret?: string;
  /** Replaces the manifest's default scopes. */
  scopes?: string[];
  /** Replaces the manifest's read-only scopes. */
  readScopes?: string[];
}

export interface OAuthOptions {
  /** The host's callback URL, registered with every OAuth app. */
  redirectUri?: string;
  /** Apps by provider. A key such as `google` covers `google/gmail` and its siblings. */
  clients?: Record<string, OAuthAppConfig>;
  /** Finds the app for one tenant and provider. Replaces `clients` when set. */
  appFor?: (tenantId: string, provider: string) => OAuthAppConfig | undefined | Promise<OAuthAppConfig | undefined>;
  /** Name shown when registering automatically with an MCP server. */
  clientName?: string;
  /**
   * URL of a client ID metadata document the host serves. Used with MCP
   * authorization servers that support it.
   */
  clientMetadataUrl?: string;
}

export interface OAuthProviderInfo {
  provider: string;
  title: string;
  /** Whether this server has an app for the provider, so `start` needs no client. */
  configured: boolean;
  scopes: string[];
  defaultScopes: string[];
  readScopes?: string[];
  /** Host parameters `start` requires. */
  hostParams: string[];
}

export interface OAuthStartInput {
  /** A catalogue provider. Give this or `mcp`. */
  provider?: string;
  /** A remote MCP server to connect with its own OAuth sign-in. */
  mcp?: Omit<McpSourceInput, "credential">;
  /** Replaces the tokens of this existing OAuth credential. */
  credentialId?: string;
  /** Exact scopes to request. */
  scopes?: string[];
  /** `read` requests the read-only scopes when the provider has them. Grants are unaffected. */
  access?: GrantAccess;
  label?: string;
  /** Default `workspace-oauth`, shared by the tenant. */
  level?: "workspace-oauth" | "user-oauth";
  hostParams?: HostParams;
  /** The caller's own app, used ahead of a configured one. */
  client?: { clientId: string; clientSecret?: string };
  /** A value tied to the person's session. `finish` must repeat it. */
  binding?: string;
  /** Returned unchanged by `finish`. At most 4 KiB of JSON. */
  context?: Record<string, unknown>;
}

export interface OAuthStarted {
  authorizationUrl: string;
  state: string;
  /** ISO time after which the flow can no longer finish. */
  expiresAt: string;
  provider: string;
  scopes: string[];
}

export interface OAuthFinishInput {
  state: string;
  code?: string;
  /** The `error` and `error_description` a provider sends instead of a code. */
  error?: string;
  errorDescription?: string;
  /** RFC 9207 issuer, when the callback carries one. */
  iss?: string;
  binding?: string;
}

export interface OAuthFinished {
  provider: string;
  credential: CredentialRow;
  /** The default profile bound to the credential, when there is one. */
  profile?: ProfileRow;
  source?: McpSource;
  scopes: string[];
  context?: Record<string, unknown>;
}

interface Flow {
  tenantId: string;
  principal: string;
  binding?: string;
  expiresAt: number;
  provider: string;
  client: OAuthClient;
  verifier?: string;
  payload: OAuth2AuthCodePayload;
  scopes: string[];
  level: "workspace-oauth" | "user-oauth";
  label?: string;
  credentialId?: string;
  context?: Record<string, unknown>;
  fromToken?: ProviderOAuth["hostParamFromToken"];
  mcp?: { name: string; url: string; label?: string };
  issuer?: string;
  issRequired?: boolean;
}

export interface OAuthConnectDeps {
  options: OAuthOptions;
  outbound: Outbound;
  credentials: CredentialService;
  mcpSources: McpSourceService;
  authMode: "oidc" | "api-key" | "none";
  changed: (tenantId: string) => void;
  source?: OAuthProviderSource;
}

const digest = (value: string): string => createHash("sha256").update(value).digest("base64url");
const isObject = (value: unknown): boolean => isRecord(value);
const bad = (message: string): ServiceError => new ServiceError(message, 400);

function optionalText(value: unknown, field: string, max: number): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || value.length > max) throw bad(`${field} must be text of up to ${max} characters`);
  return value;
}

function scopeList(value: unknown): string[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > 200 || value.some((s) => typeof s !== "string" || !/^\S{1,300}$/u.test(s))) {
    throw bad("scopes must be a list of scope names");
  }
  return [...new Set(value as string[])];
}

function checkRedirect(raw: string): string {
  const url = new URL(raw);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) || url.hash) {
    throw new Error("oauth.redirectUri must be an https URL, or http on localhost, without a fragment");
  }
  return raw;
}

function appFor(clients: Record<string, OAuthAppConfig>, provider: string): OAuthAppConfig | undefined {
  for (let key = provider; ; key = key.slice(0, key.lastIndexOf("/"))) {
    if (Object.hasOwn(clients, key)) return clients[key];
    if (!key.includes("/")) return undefined;
  }
}

/** Resolves configured apps for refresh, only toward the endpoints the manifest names. */
export function hostClientResolver(
  clients: Record<string, OAuthAppConfig>,
  source: OAuthProviderSource = shippedOAuthProviders,
  lookup?: OAuthOptions["appFor"],
) {
  return async (provider: string, payload: OAuth2AuthCodePayload, tenantId?: string): Promise<OAuthClient | undefined> => {
    const app = lookup ? (tenantId === undefined ? undefined : await lookup(tenantId, provider)) : appFor(clients, provider);
    if (!app || app.clientId !== payload.clientId) return undefined;
    const manifest = await source.get(provider);
    if (!manifest) return undefined;
    try {
      const tokenUrl = fillEndpoint(provider, manifest.oauth.tokenUrl, payload.hostParams);
      const refreshUrl = manifest.oauth.refreshUrl && fillEndpoint(provider, manifest.oauth.refreshUrl, payload.hostParams);
      if (payload.tokenUrl !== tokenUrl || payload.refreshUrl !== refreshUrl) return undefined;
    } catch {
      return undefined;
    }
    return { clientId: app.clientId, ...(app.clientSecret ? { clientSecret: app.clientSecret } : {}) };
  };
}

function neededHostParams({ auth, oauth }: OAuthProviderManifest): string[] {
  const inUrls = [...`${oauth.authorizationUrl} ${oauth.tokenUrl} ${oauth.refreshUrl ?? ""}`.matchAll(/\{([^}]+)\}/gu)].map((m) => m[1]!);
  const required = (auth?.requiredHostParams ?? []).filter((name) => name !== oauth.hostParamFromToken?.param);
  return [...new Set([...inUrls, ...required])];
}

function hostParamFrom(rule: NonNullable<ProviderOAuth["hostParamFromToken"]>, response: Record<string, unknown>): string {
  let host = "";
  try {
    host = new URL(String(response[rule.field])).hostname;
  } catch {
    // Reported below.
  }
  const value = host.endsWith(rule.suffix) ? host.slice(0, -rule.suffix.length) : "";
  if (!/^[a-z0-9.-]+$/u.test(value)) throw new ServiceError(`The token response has no usable ${rule.field}`, 502);
  return value;
}

export class OAuthConnectService {
  private readonly flows = new Map<string, Flow>();
  private readonly redirectUri: string | undefined;
  private readonly clients: Record<string, OAuthAppConfig>;
  private readonly source: OAuthProviderSource;

  constructor(private readonly deps: OAuthConnectDeps) {
    this.redirectUri = deps.options.redirectUri ? checkRedirect(deps.options.redirectUri) : undefined;
    this.clients = deps.options.clients ?? {};
    this.source = deps.source ?? shippedOAuthProviders;
    const doc = deps.options.clientMetadataUrl;
    if (doc && (new URL(doc).protocol !== "https:" || new URL(doc).pathname === "/")) {
      throw new Error("oauth.clientMetadataUrl must be an https URL with a path");
    }
    for (const [key, app] of Object.entries(this.clients)) {
      if (!app?.clientId) throw new Error(`oauth.clients["${key}"] needs a clientId`);
    }
  }

  private async app(tenantId: string | undefined, provider: string): Promise<OAuthAppConfig | undefined> {
    const lookup = this.deps.options.appFor;
    if (!lookup) return appFor(this.clients, provider);
    return tenantId === undefined ? undefined : lookup(tenantId, provider);
  }

  private describe(provider: string, manifest: OAuthProviderManifest, app = appFor(this.clients, provider)): OAuthProviderInfo {
    const readScopes = app?.readScopes ?? manifest.oauth.readScopes;
    return {
      provider,
      title: manifest.title,
      configured: Boolean(this.redirectUri) && ((app !== undefined && app !== NO_APP) || getPlatformOAuthSecretStore().has(provider)),
      scopes: manifest.oauth.scopes,
      defaultScopes: app?.scopes ?? manifest.oauth.defaultScopes ?? [],
      ...(readScopes ? { readScopes } : {}),
      hostParams: neededHostParams(manifest),
    };
  }

  /** Catalogue providers that can be connected with OAuth. */
  async providers(): Promise<OAuthProviderInfo[]> {
    return [...(await this.source.list())].map(([provider, manifest]) => this.describe(provider, manifest));
  }

  async provider(provider: string, tenantId?: string): Promise<OAuthProviderInfo | undefined> {
    const manifest = await this.source.get(provider);
    return manifest && this.describe(provider, manifest, (await this.app(tenantId, provider)) ?? NO_APP);
  }

  /** The document the host serves at `oauth.clientMetadataUrl`. */
  clientMetadata(): Record<string, unknown> | undefined {
    const { clientMetadataUrl, clientName } = this.deps.options;
    if (!clientMetadataUrl || !this.redirectUri) return undefined;
    return { client_id: clientMetadataUrl, ...mcpClientMetadata(clientName ?? DEFAULT_CLIENT_NAME, this.redirectUri) };
  }

  async start(ctx: CallContext, input: OAuthStartInput): Promise<OAuthStarted> {
    assertAdmin(this.deps.authMode, ctx);
    try {
      return await this.begin(ctx, input);
    } catch (err) {
      throw toServiceError(err);
    }
  }

  private async begin(ctx: CallContext, input: OAuthStartInput): Promise<OAuthStarted> {
    const redirectUri = this.redirectUri;
    if (!redirectUri) throw new ServiceError("OAuth connect is off. Set oauth.redirectUri or REGISTRY_OAUTH_REDIRECT_URI.", 501);
    if (!isObject(input)) throw bad("Expected { provider } or { mcp: { name, url } }");

    const scopes = scopeList(input.scopes);
    if (input.access !== undefined && input.access !== "read" && input.access !== "all") throw bad('access must be "read" or "all"');
    const label = optionalText(input.label, "label", 100);
    const binding = optionalText(input.binding, "binding", 512);
    let level = input.level ?? "workspace-oauth";
    if (level !== "workspace-oauth" && level !== "user-oauth") throw bad('level must be "workspace-oauth" or "user-oauth"');
    let context: Record<string, unknown> | undefined;
    if (input.context !== undefined) {
      const json = isObject(input.context) ? JSON.stringify(input.context) : undefined;
      if (!json || json.length > MAX_CONTEXT) throw bad("context must be an object of at most 4 KiB");
      context = JSON.parse(json) as Record<string, unknown>;
    }
    let own: OAuthClient | undefined;
    if (input.client !== undefined) {
      const clientId = isObject(input.client) ? optionalText(input.client.clientId, "client.clientId", 1024) : undefined;
      if (!clientId) throw bad("client.clientId is required");
      const clientSecret = optionalText(input.client.clientSecret, "client.clientSecret", 4096);
      own = { clientId, ...(clientSecret ? { clientSecret } : {}) };
    }

    let provider = optionalText(input.provider, "provider", 200);
    let mcp = input.mcp;
    const credentialId = optionalText(input.credentialId, "credentialId", 200);
    let previous: OAuth2AuthCodePayload | undefined;
    if (credentialId) {
      const row = await this.deps.credentials.get(ctx.tenantId, credentialId);
      if (!row) throw new ServiceError("No such credential", 404);
      const stored = await this.deps.credentials.getPayload(ctx.tenantId, credentialId);
      if (stored?.type !== "oauth2_authcode") throw bad("Only an OAuth sign-in credential can be reconnected");
      if (row.level === "user-oauth" && row.createdBy !== ctx.principal) throw new ServiceError("That credential belongs to someone else", 403);
      if ((provider && provider !== row.provider) || mcp) throw bad("Give credentialId alone to reconnect");
      provider = row.provider;
      previous = stored;
      level = row.level === "user-oauth" ? "user-oauth" : "workspace-oauth";
      if (isMcpNamespace(provider)) {
        const source = await this.deps.mcpSources.get(ctx, provider.slice(MCP_PREFIX.length));
        mcp = { name: source.name, url: source.url };
      }
    } else if (Boolean(provider) === Boolean(mcp)) {
      throw bad("Give either provider or mcp");
    }

    let flow: Omit<Flow, "tenantId" | "principal" | "expiresAt" | "level" | "verifier">;
    let authorization: URL;
    let separator = " ";
    let pkce = true;
    const base = { type: "oauth2_authcode" as const, code: "", redirectUri };

    if (mcp) {
      if (level !== "workspace-oauth") throw bad("MCP servers connect as shared credentials");
      const target = credentialId ? { name: mcp.name, url: mcp.url } : await this.deps.mcpSources.prepare(ctx, mcp);
      const signal = deadline(DISCOVERY_TIMEOUT_MS);
      const { outbound } = this.deps;
      const server = await discoverMcpAuth(outbound, target.url, await this.deps.mcpSources.probe(target.url, signal), signal);
      const chosen = scopes ?? server.scopes;
      const { clientMetadataUrl, clientName } = this.deps.options;
      let client: OAuthClient;
      let tokenAuth: OAuth2AuthCodePayload["tokenAuth"];
      if (own) {
        client = own;
        tokenAuth = authMethodFor(server, Boolean(own.clientSecret));
      } else if (previous?.clientId && previous.issuer === server.issuer) {
        client = { clientId: previous.clientId, ...(previous.clientSecret ? { clientSecret: previous.clientSecret } : {}) };
        tokenAuth = previous.tokenAuth ?? authMethodFor(server, Boolean(previous.clientSecret));
      } else if (clientMetadataUrl && server.metadataDocuments) {
        client = { clientId: clientMetadataUrl };
        tokenAuth = "none";
      } else {
        ({ tokenAuth, ...client } = await registerMcpClient(outbound, server, { name: clientName ?? DEFAULT_CLIENT_NAME, redirectUri, scopes: chosen }, signal));
      }
      authorization = new URL(server.authorizationUrl);
      authorization.searchParams.set("resource", server.resource);
      flow = {
        provider: `${MCP_PREFIX}${target.name}`,
        client,
        scopes: chosen,
        payload: { ...base, ...client, clientOrigin: "tenant", tokenUrl: server.tokenUrl, tokenAuth, issuer: server.issuer, resource: server.resource },
        ...(credentialId ? {} : { mcp: target }),
        issuer: server.issuer,
        issRequired: server.issRequired,
        ...(target.label ? { label: target.label } : {}),
      };
    } else {
      const manifest = await this.source.get(provider!);
      if (!manifest) throw new ServiceError(`${provider} has no OAuth sign-in`, 404);
      const { oauth, auth } = manifest;
      const given = input.hostParams !== undefined ? parseStringMap(input.hostParams, "hostParams") : (previous?.hostParams ?? {});
      const missing = neededHostParams(manifest).filter((name) => !Object.hasOwn(given, name));
      if (missing.length) throw bad(`${provider} needs hostParams: ${missing.join(", ")}`);
      // The same checks a call applies, before anyone is sent away.
      placeCredential(provider!, auth, { type: "bearer_token", token: "-", hostParams: given }, { baseUrl: "-" });

      const app = await this.app(ctx.tenantId, provider!);
      let client: OAuthClient;
      let stored: Pick<OAuth2AuthCodePayload, "clientId" | "clientSecret" | "clientOrigin">;
      if (own) {
        client = own;
        stored = { ...own, clientOrigin: "tenant" };
      } else if (app) {
        client = { clientId: app.clientId, ...(app.clientSecret ? { clientSecret: app.clientSecret } : {}) };
        stored = { clientId: app.clientId, clientOrigin: "host" };
      } else if (previous?.clientOrigin === "tenant" && previous.clientId) {
        client = { clientId: previous.clientId, ...(previous.clientSecret ? { clientSecret: previous.clientSecret } : {}) };
        stored = { ...client, clientOrigin: "tenant" };
      } else {
        const platform = resolveOAuthClient(provider!, undefined, undefined);
        client = { clientId: platform.clientId, clientSecret: platform.clientSecret };
        stored = { clientId: "", clientSecret: "", clientOrigin: "platform" };
      }
      pkce = oauth.pkce !== false;
      if (!client.clientSecret && !pkce) throw bad(`${provider} requires a client secret`);

      const info = this.describe(provider!, manifest, app ?? NO_APP);
      const chosen = scopes ?? (input.access === "read" ? info.readScopes : undefined) ?? info.defaultScopes;
      authorization = new URL(fillEndpoint(provider!, oauth.authorizationUrl, given));
      for (const [key, value] of Object.entries(oauth.authorizationParams ?? {})) authorization.searchParams.set(key, value);
      separator = oauth.scopeSeparator ?? " ";
      const tokenAuth = client.clientSecret ? oauth.tokenAuth : "none";
      flow = {
        provider: provider!,
        client,
        scopes: chosen,
        payload: {
          ...base,
          ...stored,
          tokenUrl: fillEndpoint(provider!, oauth.tokenUrl, given),
          ...(oauth.refreshUrl ? { refreshUrl: fillEndpoint(provider!, oauth.refreshUrl, given) } : {}),
          ...(tokenAuth ? { tokenAuth } : {}),
          ...(oauth.tokenFormat ? { tokenFormat: oauth.tokenFormat } : {}),
          ...(Object.keys(given).length ? { hostParams: given } : {}),
        },
        ...(oauth.hostParamFromToken ? { fromToken: oauth.hostParamFromToken } : {}),
      };
    }

    const state = randomBytes(32).toString("base64url");
    const verifier = pkce ? randomBytes(32).toString("base64url") : undefined;
    const query = authorization.searchParams;
    query.set("response_type", "code");
    query.set("client_id", flow.client.clientId);
    query.set("redirect_uri", redirectUri);
    query.set("state", state);
    if (flow.scopes.length) query.set("scope", flow.scopes.join(separator));
    if (verifier) {
      query.set("code_challenge", digest(verifier));
      query.set("code_challenge_method", "S256");
    }

    const expiresAt = Date.now() + FLOW_TTL_MS;
    this.remember(digest(state), {
      ...flow,
      tenantId: ctx.tenantId,
      principal: ctx.principal,
      expiresAt,
      level,
      ...(verifier ? { verifier } : {}),
      ...(binding ? { binding: digest(binding) } : {}),
      ...(label ? { label } : {}),
      ...(credentialId ? { credentialId } : {}),
      ...(context ? { context } : {}),
    });
    return { authorizationUrl: authorization.href.replace(/\+/gu, "%20"), state, expiresAt: new Date(expiresAt).toISOString(), provider: flow.provider, scopes: flow.scopes };
  }

  private remember(key: string, flow: Flow): void {
    const now = Date.now();
    const mine: string[] = [];
    for (const [k, f] of this.flows) {
      if (f.expiresAt <= now) this.flows.delete(k);
      else if (f.tenantId === flow.tenantId) mine.push(k);
    }
    if (mine.length >= MAX_FLOWS_PER_TENANT) this.flows.delete(mine[0]!);
    if (this.flows.size >= MAX_FLOWS) this.flows.delete(this.flows.keys().next().value!);
    this.flows.set(key, flow);
  }

  /** Drops a tenant's unfinished flows. */
  forget(tenantId: string): void {
    for (const [k, f] of this.flows) if (f.tenantId === tenantId) this.flows.delete(k);
  }

  /** Completes a flow. Each state works once, whether or not this succeeds. */
  async finish(ctx: CallContext, input: OAuthFinishInput): Promise<OAuthFinished> {
    assertAdmin(this.deps.authMode, ctx);
    try {
      return await this.complete(ctx, input);
    } catch (err) {
      if (err instanceof OAuthExchangeError) throw new ServiceError(err.message, 502);
      throw toServiceError(err);
    }
  }

  private async complete(ctx: CallContext, input: OAuthFinishInput): Promise<OAuthFinished> {
    const state = isObject(input) ? optionalText(input.state, "state", 200) : undefined;
    if (!state) throw bad("state is required");
    const key = digest(state);
    const flow = this.flows.get(key);
    this.flows.delete(key);
    const binding = typeof input.binding === "string" && input.binding ? digest(input.binding) : undefined;
    if (!flow || flow.expiresAt <= Date.now() || flow.tenantId !== ctx.tenantId || flow.principal !== ctx.principal || flow.binding !== binding) {
      throw bad("This sign-in expired or was already used. Start again.");
    }
    const iss = optionalText(input.iss, "iss", 2048);
    if (flow.issuer && (iss ? iss !== flow.issuer : flow.issRequired)) {
      throw bad("The sign-in response came from an unexpected issuer");
    }
    const error = optionalText(input.error, "error", 200);
    if (error) {
      const detail = typeof input.errorDescription === "string" ? `: ${input.errorDescription.slice(0, 300)}` : "";
      throw new ServiceError(`${flow.provider} sign-in failed (${error})${detail}`, error === "access_denied" ? 403 : 400);
    }
    const code = optionalText(input.code, "code", 8192);
    if (!code) throw bad("code is required");

    const { tokens, response } = await requestToken(
      flow.payload.tokenUrl,
      {
        grant_type: "authorization_code",
        code,
        redirect_uri: flow.payload.redirectUri,
        ...(flow.verifier ? { code_verifier: flow.verifier } : {}),
      },
      flow.client,
      flow.payload,
      { fetch: this.deps.outbound.fetch },
    );
    const hostParams = flow.fromToken
      ? { ...flow.payload.hostParams, [flow.fromToken.param]: hostParamFrom(flow.fromToken, response) }
      : flow.payload.hostParams;
    const payload: OAuth2AuthCodePayload = {
      ...flow.payload,
      ...(flow.scopes.length ? { scopes: flow.scopes } : {}),
      ...(hostParams ? { hostParams } : {}),
      accessToken: tokens.accessToken,
      ...(tokens.refreshToken ? { refreshToken: tokens.refreshToken } : {}),
      ...(tokens.expiresAt !== undefined ? { expiresAt: tokens.expiresAt } : {}),
    };
    const done = { provider: flow.provider, scopes: flow.scopes, ...(flow.context ? { context: flow.context } : {}) };

    if (flow.mcp) {
      try {
        const added = await this.deps.mcpSources.connect(ctx, flow.mcp, { Authorization: `Bearer ${tokens.accessToken}` }, payload);
        return { ...done, credential: added.credential!, profile: added.profile, source: added.source };
      } catch (err) {
        throw managementError(err);
      }
    }
    const { credentials } = this.deps;
    if (flow.credentialId) {
      if (!(await credentials.get(ctx.tenantId, flow.credentialId))) throw new ServiceError("That credential was removed", 404);
      await credentials.updatePayload(ctx.tenantId, flow.credentialId, payload);
      this.deps.changed(ctx.tenantId);
      return { ...done, credential: (await credentials.get(ctx.tenantId, flow.credentialId))! };
    }
    const { credential, defaultProfile } = await credentials.storeConnected(ctx.tenantId, ctx.principal, {
      provider: flow.provider,
      ...(flow.label ? { label: flow.label } : {}),
      payload,
      level: flow.level,
    });
    this.deps.changed(ctx.tenantId);
    return { ...done, credential, ...(defaultProfile ? { profile: defaultProfile } : {}) };
  }
}
