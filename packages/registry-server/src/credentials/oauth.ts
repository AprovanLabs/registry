/**
 * OAuth2 token service — turns stored OAuth credentials into live access
 * tokens.
 *
 * This is the "gateway pre-resolves OAuth2 tokens" step the isolate bridge
 * has always assumed:
 *
 *   - `oauth2_authcode`: the one-time authorization code is exchanged at
 *     credential-creation time (codes expire in minutes); the resulting
 *     access/refresh tokens are persisted back onto the payload. At call time
 *     an expired access token is refreshed with the refresh token.
 *   - `oauth2_client`: a client-credentials grant runs at call time, cached
 *     in memory until expiry.
 *
 * Providers disagree on how token endpoints authenticate (form-body
 * client_id/client_secret vs HTTP Basic — Figma, for example, requires
 * Basic). We try form-body first and retry with Basic on a 4xx.
 */

import type { OAuthTokenAuth } from "@utdk/protocol";
import { deadline, guardedFetch, readText, type OutboundFetch } from "../net/outbound.js";
import type {
  CredentialPayload,
  InjectableCredential,
  OAuth2AuthCodePayload,
  OAuth2ClientPayload,
} from "./types.js";

// ---------------------------------------------------------------------------
// Platform OAuth client resolution (platform-oauth-apps tech-plan D1/D4)
// ---------------------------------------------------------------------------

export interface OAuthClientResolution {
  clientId: string;
  clientSecret: string;
  origin: "tenant" | "platform";
}

export class OAuthClientResolutionError extends Error {
  readonly status = 400;
  constructor(provider: string) {
    super(
      `No OAuth client credentials are available for ${provider}. ` +
        `Register your own OAuth application (client ID and client secret) and connect with those credentials.`,
    );
    this.name = "OAuthClientResolutionError";
  }
}

export type PlatformOAuthCredentials = { clientId: string; clientSecret: string };

/**
 * Hosted platform-app secret lookup. Wired at startup from
 * `PLATFORM_OAUTH_*` env via `wirePlatformOAuthAtStartup` (§2). Tests inject
 * via `setPlatformOAuthLookup`.
 */
export type PlatformOAuthLookup = (provider: string) => PlatformOAuthCredentials | undefined;

let platformOAuthLookup: PlatformOAuthLookup = () => undefined;

export function setPlatformOAuthLookup(lookup: PlatformOAuthLookup): void {
  platformOAuthLookup = lookup;
}

export function resetPlatformOAuthLookup(): void {
  platformOAuthLookup = () => undefined;
}

function isNonEmpty(value: string | undefined): value is string {
  return typeof value === "string" && value.length > 0;
}

/** Tenant override → platform app → actionable 400 naming the provider. */
export function resolveOAuthClient(
  provider: string,
  tenantClientId: string | undefined,
  tenantClientSecret: string | undefined,
): OAuthClientResolution {
  if (isNonEmpty(tenantClientId) && isNonEmpty(tenantClientSecret)) {
    return {
      clientId: tenantClientId,
      clientSecret: tenantClientSecret,
      origin: "tenant",
    };
  }
  const platform = platformOAuthLookup(provider);
  if (platform) {
    return { ...platform, origin: "platform" };
  }
  throw new OAuthClientResolutionError(provider);
}

/** Strip platform secrets before any tenant-facing credential read (D4). */
export function redactTenantCredentialPayload(
  provider: string,
  payload: CredentialPayload,
): CredentialPayload {
  if (payload.type !== "oauth2_authcode" && payload.type !== "oauth2_client") {
    return payload;
  }
  const redacted = { ...payload };
  if (payload.clientOrigin === "platform") {
    redacted.clientSecret = "";
    if (!isNonEmpty(redacted.clientId)) redacted.clientId = "";
    return redacted;
  }
  const platform = platformOAuthLookup(provider);
  if (platform && payload.clientSecret === platform.clientSecret) {
    redacted.clientSecret = "";
  }
  return redacted;
}

function storageOAuthPayload<T extends OAuth2AuthCodePayload | OAuth2ClientPayload>(
  payload: T,
  resolution: OAuthClientResolution,
): T {
  return {
    ...payload,
    clientId: resolution.origin === "tenant" ? resolution.clientId : "",
    clientSecret: resolution.origin === "tenant" ? resolution.clientSecret : "",
    clientOrigin: resolution.origin,
  };
}

export function prepareOAuthPayloadForStorage(
  provider: string,
  payload: OAuth2AuthCodePayload | OAuth2ClientPayload,
): { resolution: OAuthClientResolution; payload: typeof payload } {
  const resolution = resolveOAuthClient(provider, payload.clientId, payload.clientSecret);
  return { resolution, payload: storageOAuthPayload(payload, resolution) };
}

export interface OAuthTokenSet {
  accessToken: string;
  refreshToken?: string;
  /** Epoch ms; undefined when the provider returns no expiry. */
  expiresAt?: number;
}

/** Extra fields persisted on OAuth payloads once tokens are obtained. */
export interface ResolvedOAuthFields {
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
}

export class OAuthExchangeError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    /** True when only a new sign-in can help. */
    public readonly reauthorize = false,
  ) {
    super(message);
    this.name = "OAuthExchangeError";
  }
}

interface TokenEndpointResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number | string;
  expires_at?: number | string;
  error?: string;
  error_description?: string;
  [key: string]: unknown;
}

/** Safety margin so we refresh before the provider-side expiry. */
const EXPIRY_SKEW_MS = 60_000;
const TOKEN_TIMEOUT_MS = 15_000;
const MAX_TOKEN_RESPONSE = 256 * 1024;

/** How one server reaches token endpoints and finds its configured apps. */
export interface OAuthTransport {
  fetch?: OutboundFetch;
  /** The configured app for a `host`-origin credential, or undefined when it may not be used. */
  hostClient?: (provider: string, payload: OAuth2AuthCodePayload, tenantId?: string) => Promise<OAuthClient | undefined>;
  /** The tenant whose credential is being resolved. */
  tenantId?: string;
}

export interface OAuthClient {
  clientId: string;
  clientSecret?: string;
}

type TokenStyle = Pick<OAuth2AuthCodePayload, "tokenAuth" | "tokenFormat" | "resource">;

function expiryOf(parsed: TokenEndpointResponse): number | undefined {
  const seconds = Number(parsed.expires_in);
  if (parsed.expires_in !== undefined && parsed.expires_in !== null && Number.isFinite(seconds)) {
    return Date.now() + seconds * 1000;
  }
  const at = parsed.expires_at;
  if (typeof at === "number" && at > 0) return at < 1e12 ? at * 1000 : at;
  if (typeof at === "string") {
    const parsedAt = Date.parse(at);
    if (!Number.isNaN(parsedAt)) return parsedAt;
  }
  return undefined;
}

function parseTokenResponse(raw: string, contentType: string | null): TokenEndpointResponse {
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? (parsed as TokenEndpointResponse) : {};
  } catch {
    if (contentType?.includes("x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(raw));
    return {};
  }
}

/** Calls a token endpoint. `extra` receives the whole response. */
export async function requestToken(
  tokenUrl: string,
  params: Record<string, string>,
  client: OAuthClient,
  style: TokenStyle = {},
  transport: OAuthTransport = {},
): Promise<{ tokens: OAuthTokenSet; response: Record<string, unknown> }> {
  const send = transport.fetch ?? guardedFetch;
  const secret = client.clientSecret ?? "";
  const attempt = async (method: OAuthTokenAuth): Promise<{ status: number; ok: boolean; raw: string; parsed: TokenEndpointResponse; statusText: string }> => {
    const fields: Record<string, string> = { ...params };
    if (style.resource) fields["resource"] = style.resource;
    const json = style.tokenFormat === "json";
    const headers: Record<string, string> = {
      "Content-Type": json ? "application/json" : "application/x-www-form-urlencoded",
      Accept: "application/json",
    };
    if (method === "client_secret_basic") {
      headers["Authorization"] = `Basic ${Buffer.from(`${client.clientId}:${secret}`).toString("base64")}`;
    } else {
      fields["client_id"] = client.clientId;
      if (method === "client_secret_post") fields["client_secret"] = secret;
    }
    try {
      const response = await send(tokenUrl, {
        method: "POST",
        headers,
        body: json ? JSON.stringify(fields) : new URLSearchParams(fields).toString(),
        signal: deadline(TOKEN_TIMEOUT_MS),
      });
      const raw = await readText(response, MAX_TOKEN_RESPONSE);
      return {
        status: response.status,
        ok: response.ok,
        raw,
        parsed: parseTokenResponse(raw, response.headers.get("content-type")),
        statusText: response.statusText,
      };
    } catch (err) {
      throw new OAuthExchangeError(
        `Token endpoint ${tokenUrl} could not be reached: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  };

  const fixed = !secret ? "none" : style.tokenAuth;
  let result = await attempt(fixed ?? "client_secret_post");
  if (!fixed && !result.ok && result.status >= 400 && result.status < 500) {
    const first = result;
    result = await attempt("client_secret_basic");
    // Keep the more telling of the two refusals.
    if (!result.ok && first.parsed.error === "invalid_grant") result = first;
  }

  const { parsed, raw, status } = result;
  if (!result.ok || typeof parsed.access_token !== "string" || !parsed.access_token) {
    const said = [parsed.error_description, parsed.error].find((v) => typeof v === "string" && v);
    const detail = said ?? (raw.length > 0 && !parsed.access_token ? raw.slice(0, 300) : result.statusText);
    const refreshing = params["grant_type"] === "refresh_token";
    const reauthorize =
      refreshing && (parsed.error === "invalid_grant" || parsed.error === "invalid_refresh_token" || parsed.error === "bad_refresh_token");
    throw new OAuthExchangeError(
      `Token endpoint ${tokenUrl} rejected the request (${status}): ${String(detail).slice(0, 300)}`,
      status,
      reauthorize,
    );
  }

  return {
    tokens: {
      accessToken: parsed.access_token,
      refreshToken: typeof parsed.refresh_token === "string" && parsed.refresh_token ? parsed.refresh_token : undefined,
      expiresAt: expiryOf(parsed),
    },
    response: parsed,
  };
}

async function postTokenRequest(
  tokenUrl: string,
  params: Record<string, string>,
  client: OAuthClient,
  style?: TokenStyle,
  transport?: OAuthTransport,
): Promise<OAuthTokenSet> {
  return (await requestToken(tokenUrl, params, client, style, transport)).tokens;
}

async function clientFor(
  provider: string,
  payload: OAuth2AuthCodePayload,
  transport: OAuthTransport | undefined,
): Promise<OAuthClient> {
  if (payload.clientOrigin === "host") {
    const client = await transport?.hostClient?.(provider, payload, transport.tenantId);
    if (!client) throw new OAuthExchangeError(`The OAuth app for ${provider} is no longer configured on this server.`);
    return client;
  }
  if (payload.tokenAuth === "none" && isNonEmpty(payload.clientId)) return { clientId: payload.clientId };
  return resolveOAuthClient(provider, payload.clientId, payload.clientSecret);
}

/** Exchange a one-time authorization code. Call at credential creation. */
export async function exchangeAuthorizationCode(
  provider: string,
  payload: OAuth2AuthCodePayload,
  transport?: OAuthTransport,
): Promise<OAuthTokenSet> {
  const client = await clientFor(provider, payload, transport);
  const params: Record<string, string> = {
    grant_type: "authorization_code",
    code: payload.code,
    redirect_uri: payload.redirectUri,
  };
  if (payload.codeVerifier) params["code_verifier"] = payload.codeVerifier;
  return postTokenRequest(payload.tokenUrl, params, client, payload, transport);
}

/** Refresh an expired access token. */
export async function refreshAccessToken(
  provider: string,
  payload: OAuth2AuthCodePayload & ResolvedOAuthFields,
  transport?: OAuthTransport,
): Promise<OAuthTokenSet> {
  if (!payload.refreshToken) {
    throw new OAuthExchangeError(
      "Access token expired and no refresh token is stored — re-authorize the provider.",
      undefined,
      true,
    );
  }
  const client = await clientFor(provider, payload, transport);
  return postTokenRequest(
    payload.refreshUrl ?? payload.tokenUrl,
    { grant_type: "refresh_token", refresh_token: payload.refreshToken },
    client,
    payload,
    transport,
  );
}

/** Run a client-credentials grant. */
export async function clientCredentialsGrant(
  provider: string,
  payload: OAuth2ClientPayload,
  transport?: OAuthTransport,
): Promise<OAuthTokenSet> {
  const client = resolveOAuthClient(provider, payload.clientId, payload.clientSecret);
  const params: Record<string, string> = { grant_type: "client_credentials" };
  if (payload.scopes && payload.scopes.length > 0) {
    params["scope"] = payload.scopes.join(" ");
  }
  return postTokenRequest(payload.tokenUrl, params, client, {}, transport);
}

// ---------------------------------------------------------------------------
// Call-time resolution
// ---------------------------------------------------------------------------

export function isFresh(expiresAt: number | undefined): boolean {
  return expiresAt === undefined || Date.now() < expiresAt - EXPIRY_SKEW_MS;
}

/**
 * In-memory client-credentials token cache. Keys are
 * `tenant:provider:credentialId` — tenant-scoped by construction
 * (multi-tenancy spec "Caches are tenant-keyed"). Instance-scoped: each
 * server owns its own cache; the module default exists for direct callers.
 */
export type OAuthTokenCache = Map<string, OAuthTokenSet>;

export function createOAuthTokenCache(): OAuthTokenCache {
  return new Map();
}

const MAX_CACHED_TOKENS = 500;

const defaultTokenCache: OAuthTokenCache = createOAuthTokenCache();

/** Clear the default client-credentials cache (used in tests). */
export function resetOAuthTokenCache(): void {
  defaultTokenCache.clear();
}

export interface ResolveOAuthOptions {
  /** Provider namespace — used to resolve platform vs tenant OAuth clients. */
  provider: string;
  /** `tenant:provider:credentialId`. */
  cacheKey: string;
  /** Persist updated tokens back to the credential store. */
  persist?: (payload: CredentialPayload) => Promise<void>;
  /** Reads the stored payload again before a refresh, in case another call renewed it. */
  reload?: () => Promise<CredentialPayload | undefined>;
  /** Renew the token even if it has not expired, after the provider refused it. */
  force?: boolean;
  /** Server-instance cache; defaults to a module-level map. */
  cache?: OAuthTokenCache;
  transport?: OAuthTransport;
}

/** Refreshes under way, so concurrent calls spend a rotating refresh token once. */
const refreshing = new WeakMap<OAuthTokenCache, Map<string, Promise<string>>>();

async function renew(payload: OAuth2AuthCodePayload, options: ResolveOAuthOptions): Promise<string> {
  let current = payload;
  const stored = await options.reload?.();
  if (stored?.type === "oauth2_authcode") {
    if (stored.accessToken && stored.accessToken !== payload.accessToken && isFresh(stored.expiresAt)) {
      return stored.accessToken;
    }
    current = stored;
  }
  const tokens = current.accessToken
    ? await refreshAccessToken(options.provider, current, options.transport)
    : // Legacy record that still carries an (expired) one-time code — the
      // exchange will fail with the provider's error, which is clearer than
      // calling the API unauthenticated.
      await exchangeAuthorizationCode(options.provider, current, options.transport);

  const updated: CredentialPayload = {
    ...current,
    code: "", // one-time code is spent; never reuse it
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken ?? current.refreshToken,
    expiresAt: tokens.expiresAt,
  } as CredentialPayload;
  await options.persist?.(updated);
  return tokens.accessToken;
}

/**
 * Resolve any credential payload into one the executor can inject directly.
 * Non-OAuth payloads pass through; OAuth payloads become bearer tokens,
 * refreshing/exchanging as needed.
 */
export async function resolveToInjectable(
  payload: CredentialPayload,
  options: ResolveOAuthOptions,
): Promise<InjectableCredential> {
  if (payload.type === "bearer_token" || payload.type === "api_key" || payload.type === "fields") {
    return payload;
  }
  const bearer = (token: string): InjectableCredential => ({
    type: "bearer_token",
    token,
    ...(payload.hostParams ? { hostParams: payload.hostParams } : {}),
  });
  const cache = options.cache ?? defaultTokenCache;

  if (payload.type === "oauth2_client") {
    const cached = cache.get(options.cacheKey);
    if (cached && !options.force && isFresh(cached.expiresAt)) {
      return bearer(cached.accessToken);
    }
    const tokens = await clientCredentialsGrant(options.provider, payload, options.transport);
    cache.delete(options.cacheKey);
    cache.set(options.cacheKey, tokens);
    if (cache.size > MAX_CACHED_TOKENS) cache.delete(cache.keys().next().value!);
    return bearer(tokens.accessToken);
  }

  // oauth2_authcode — tokens live on the stored payload.
  if (payload.accessToken && !options.force && isFresh(payload.expiresAt)) {
    return bearer(payload.accessToken);
  }

  let pending = refreshing.get(cache);
  if (!pending) refreshing.set(cache, (pending = new Map()));
  let renewal = pending.get(options.cacheKey);
  if (!renewal) {
    const map = pending;
    renewal = renew(payload, options).finally(() => map.delete(options.cacheKey));
    map.set(options.cacheKey, renewal);
  }
  return bearer(await renewal);
}
