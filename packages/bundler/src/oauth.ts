import type { ProviderAuth, ProviderOAuth } from "@utdk/protocol";
import type { OpenAPIV3 } from "openapi-types";
import { getProviderAuthOptions, type RegistryProvider } from "./provider.js";
import { deref } from "./spec.js";

/** Corrections to the flow derived from the spec. `false` leaves OAuth out. */
export type OAuthConfig = Partial<ProviderOAuth> | false;

const GOOGLE_AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN = "https://oauth2.googleapis.com/token";

const text = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

/** An absolute https URL, resolving a path against the origin of the base URL. */
function endpoint(raw: unknown, baseUrl: string | undefined): string | undefined {
  let url = text(raw);
  if (!url) return undefined;
  if (url.startsWith("/") && !url.startsWith("//")) {
    const origin = baseUrl && /^https:\/\/[^/]+/u.exec(baseUrl)?.[0];
    if (!origin) return undefined;
    url = origin + url;
  }
  if (!/^https:\/\/[^/\s]+/u.test(url)) return undefined;
  try {
    new URL(url.replace(/\{[^}]+\}/gu, "x"));
    return url;
  } catch {
    return undefined;
  }
}

function specFlow(document: OpenAPIV3.Document): OpenAPIV3.OAuth2SecurityScheme["flows"]["authorizationCode"] {
  for (const raw of Object.values(document.components?.securitySchemes ?? {})) {
    const scheme = deref<OpenAPIV3.SecuritySchemeObject>(document, raw);
    if (scheme?.type !== "oauth2") continue;
    const flow = scheme.flows?.authorizationCode;
    if (flow?.authorizationUrl && flow.tokenUrl) return flow;
  }
  return undefined;
}

/**
 * The authorization-code flow of a provider. Reviewed config wins over
 * `data/registry.json`, which wins over the spec. A flow found only in the
 * spec counts when the provider takes a bearer token, since an access token
 * cannot stand in for other kinds of credential.
 */
export function compileOAuth(
  document: OpenAPIV3.Document,
  provider: Pick<RegistryProvider, "name" | "options">,
  auth: ProviderAuth,
  baseUrl: string | undefined,
  config: OAuthConfig | undefined
): ProviderOAuth | undefined {
  if (config === false) return undefined;
  if (!config && auth.kind !== "oauth2" && auth.kind !== "bearer") return undefined;

  const listed = getProviderAuthOptions(provider.options).find((o) => o.auth_type === "oauth2") ?? {};
  const flow = specFlow(document);
  let authorizationUrl = endpoint(config?.authorizationUrl ?? listed.authorization_url ?? flow?.authorizationUrl, baseUrl);
  let tokenUrl = endpoint(config?.tokenUrl ?? listed.token_url ?? flow?.tokenUrl, baseUrl);
  if (!authorizationUrl || !tokenUrl) {
    if (config) throw new Error(`${provider.name}: oauth needs https authorizationUrl and tokenUrl`);
    return undefined;
  }

  const known = new Set(auth.hostParams ?? []);
  let refreshUrl = endpoint(config?.refreshUrl ?? (listed.token_url ? undefined : flow?.refreshUrl), baseUrl);
  for (const url of [authorizationUrl, tokenUrl, refreshUrl ?? ""]) {
    for (const [, name] of url.matchAll(/\{([^}]+)\}/gu)) {
      if (known.has(name!)) continue;
      if (config) throw new Error(`${provider.name}: oauth names unknown host parameter "${name}"`);
      return undefined;
    }
  }

  let authorizationParams = config?.authorizationParams;
  if (new URL(authorizationUrl.replace(/\{[^}]+\}/gu, "x")).hostname === "accounts.google.com") {
    authorizationUrl = GOOGLE_AUTHORIZE;
    tokenUrl = GOOGLE_TOKEN;
    refreshUrl = undefined;
    // Google issues a refresh token only when asked for offline access.
    authorizationParams ??= { access_type: "offline", prompt: "consent" };
  }

  const scopes = config?.scopes ?? Object.keys(flow?.scopes ?? {}).filter(Boolean);
  const listedScopes = text(listed.scope)?.split(/[\s,]+/u).filter(Boolean);
  const defaultScopes = config?.defaultScopes ?? listedScopes ?? (scopes.length === 1 ? scopes : undefined);
  const fromToken = config?.hostParamFromToken;
  if (fromToken && !known.has(fromToken.param)) {
    throw new Error(`${provider.name}: oauth names unknown host parameter "${fromToken.param}"`);
  }

  return {
    authorizationUrl,
    tokenUrl,
    ...(refreshUrl && refreshUrl !== tokenUrl ? { refreshUrl } : {}),
    scopes,
    ...(defaultScopes?.length ? { defaultScopes } : {}),
    ...(config?.readScopes?.length ? { readScopes: config.readScopes } : {}),
    ...(config?.scopeSeparator ? { scopeSeparator: config.scopeSeparator } : {}),
    ...(authorizationParams ? { authorizationParams } : {}),
    ...(config?.tokenAuth ? { tokenAuth: config.tokenAuth } : {}),
    ...(config?.tokenFormat ? { tokenFormat: config.tokenFormat } : {}),
    ...(config?.pkce === false ? { pkce: false as const } : {}),
    ...(fromToken ? { hostParamFromToken: fromToken } : {}),
  };
}
