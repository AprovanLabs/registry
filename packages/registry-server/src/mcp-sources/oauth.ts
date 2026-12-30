/**
 * OAuth discovery and client registration for remote MCP servers, after the
 * MCP authorization spec: RFC 9728 protected resource metadata, RFC 8414 and
 * OpenID discovery, and RFC 7591 dynamic client registration.
 */

import type { OAuthTokenAuth } from "@utdk/protocol";
import { ServiceError } from "../kernel/index.js";
import { discard, readText, type Outbound } from "../net/outbound.js";
import { isRecord, type Json } from "./client.js";

const MAX_METADATA = 128 * 1024;

export interface McpAuthServer {
  issuer: string;
  authorizationUrl: string;
  tokenUrl: string;
  registrationUrl?: string;
  /** RFC 8707 resource indicator. */
  resource: string;
  scopes: string[];
  authMethods: string[];
  metadataDocuments: boolean;
  /** The server promises an `iss` parameter on the callback. */
  issRequired: boolean;
}

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string" && v.length > 0 && v.length <= 200).slice(0, 100) : [];
const str = (value: unknown): string | undefined => (typeof value === "string" && value ? value : undefined);
const trim = (url: string): string => url.replace(/\/+$/u, "");

/** Parameters of a `WWW-Authenticate: Bearer …` challenge. */
export function parseChallenge(header: string): Record<string, string> {
  const params: Record<string, string> = {};
  for (const [, key, quoted, bare] of header.slice(0, 4000).matchAll(/([A-Za-z_]+)\s*=\s*(?:"([^"]*)"|([^\s,]+))/gu)) {
    params[key!.toLowerCase()] ??= quoted ?? bare ?? "";
  }
  return params;
}

async function getJson(outbound: Outbound, url: string, signal: AbortSignal): Promise<Json | undefined> {
  outbound.check(url);
  let res: Response;
  try {
    res = await outbound.fetch(url, { headers: { accept: "application/json", "mcp-protocol-version": "2025-11-25" }, signal });
  } catch (err) {
    if ((err as { status?: number }).status === 400) throw err;
    throw new ServiceError(`Could not reach ${new URL(url).origin}: ${err instanceof Error ? err.message : String(err)}`, 503);
  }
  if (!res.ok) {
    await discard(res);
    return undefined;
  }
  try {
    const body: unknown = JSON.parse(await readText(res, MAX_METADATA));
    return isRecord(body) ? body : undefined;
  } catch {
    return undefined;
  }
}

async function first(outbound: Outbound, urls: string[], signal: AbortSignal): Promise<Json | undefined> {
  for (const url of new Set(urls)) {
    const found = await getJson(outbound, url, signal);
    if (found) return found;
  }
  return undefined;
}

/** Whether `resource` names the server at `target` or a parent of it. */
function covers(resource: string, target: URL): boolean {
  let url: URL;
  try {
    url = new URL(resource);
  } catch {
    return false;
  }
  if (url.origin !== target.origin) return false;
  const base = trim(url.pathname);
  const path = trim(target.pathname);
  return path === base || path.startsWith(`${base}/`);
}

function metadataUrls(issuer: URL): string[] {
  const path = trim(issuer.pathname);
  const at = (p: string) => `${issuer.origin}${p}`;
  if (!path) return [at("/.well-known/oauth-authorization-server"), at("/.well-known/openid-configuration")];
  return [
    at(`/.well-known/oauth-authorization-server${path}`),
    at(`/.well-known/openid-configuration${path}`),
    at(`${path}/.well-known/openid-configuration`),
  ];
}

export async function discoverMcpAuth(outbound: Outbound, serverUrl: string, challenge: string, signal: AbortSignal): Promise<McpAuthServer> {
  const target = new URL(serverUrl);
  const params = parseChallenge(challenge);
  const path = trim(target.pathname);
  const wellKnown = `${target.origin}/.well-known/oauth-protected-resource`;
  const resourceInfo = await first(
    outbound,
    params["resource_metadata"] ? [params["resource_metadata"]] : [`${wellKnown}${path}`, wellKnown],
    signal,
  );

  let resource = `${target.origin}${path}${target.search}`;
  let issuerUrl = target.origin;
  if (resourceInfo) {
    const named = str(resourceInfo["resource"]);
    if (named) {
      if (!covers(named, target)) throw new ServiceError("The MCP server's OAuth metadata describes another server", 502);
      resource = named;
    }
    issuerUrl = strings(resourceInfo["authorization_servers"])[0] ?? issuerUrl;
  }
  const issuer = outbound.check(issuerUrl);
  let meta = await first(outbound, metadataUrls(issuer), signal);
  if (meta) {
    if (trim(str(meta["issuer"]) ?? "") !== trim(issuerUrl)) {
      throw new ServiceError("The authorization server's metadata names another issuer", 502);
    }
    const methods = meta["code_challenge_methods_supported"];
    if (Array.isArray(methods) && !methods.includes("S256")) {
      throw new ServiceError("The authorization server does not support PKCE with S256", 400);
    }
  } else if (resourceInfo) {
    throw new ServiceError(`${issuer.origin} publishes no OAuth metadata`, 502);
  } else {
    // Servers from the 2025-03-26 spec may rely on these default paths.
    meta = {
      issuer: issuerUrl,
      authorization_endpoint: `${target.origin}/authorize`,
      token_endpoint: `${target.origin}/token`,
      registration_endpoint: `${target.origin}/register`,
    };
  }
  const authorizationUrl = str(meta["authorization_endpoint"]);
  const tokenUrl = str(meta["token_endpoint"]);
  if (!authorizationUrl || !tokenUrl) throw new ServiceError("The authorization server's metadata lacks endpoints", 502);
  outbound.check(authorizationUrl);
  outbound.check(tokenUrl);
  const registrationUrl = str(meta["registration_endpoint"]);
  if (registrationUrl) outbound.check(registrationUrl);

  const asked = params["scope"]?.split(/\s+/u).filter(Boolean);
  const scopes = asked?.length ? strings(asked) : strings(resourceInfo?.["scopes_supported"]);
  // Ask for a refresh token where the server offers one that way.
  if (scopes.length && !scopes.includes("offline_access") && strings(meta["scopes_supported"]).includes("offline_access")) {
    scopes.push("offline_access");
  }
  return {
    issuer: str(meta["issuer"]) ?? issuerUrl,
    authorizationUrl,
    tokenUrl,
    ...(registrationUrl ? { registrationUrl } : {}),
    resource,
    scopes,
    authMethods: strings(meta["token_endpoint_auth_methods_supported"]),
    metadataDocuments: meta["client_id_metadata_document_supported"] === true,
    issRequired: meta["authorization_response_iss_parameter_supported"] === true,
  };
}

export function authMethodFor(server: McpAuthServer, hasSecret: boolean, given?: unknown): OAuthTokenAuth {
  if (!hasSecret) return "none";
  if (given === "client_secret_basic" || given === "client_secret_post") return given;
  if (server.authMethods.includes("client_secret_post") && !server.authMethods.includes("client_secret_basic")) {
    return "client_secret_post";
  }
  return "client_secret_basic";
}

/** Client metadata for registration or a client ID metadata document. */
export function mcpClientMetadata(name: string, redirectUri: string, tokenAuth: OAuthTokenAuth = "none"): Json {
  return {
    client_name: name,
    redirect_uris: [redirectUri],
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: tokenAuth,
    application_type: redirectUri.startsWith("http:") ? "native" : "web",
  };
}

export async function registerMcpClient(
  outbound: Outbound,
  server: McpAuthServer,
  client: { name: string; redirectUri: string; scopes: string[] },
  signal: AbortSignal,
): Promise<{ clientId: string; clientSecret?: string; tokenAuth: OAuthTokenAuth }> {
  if (!server.registrationUrl) {
    throw new ServiceError(`${server.issuer} does not register clients automatically. Supply a clientId.`, 400);
  }
  const wanted: OAuthTokenAuth =
    server.authMethods.length === 0 || server.authMethods.includes("none") ? "none" : authMethodFor(server, true);
  let res: Response;
  try {
    res = await outbound.fetch(server.registrationUrl, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        ...mcpClientMetadata(client.name, client.redirectUri, wanted),
        ...(client.scopes.length ? { scope: client.scopes.join(" ") } : {}),
      }),
      signal,
    });
  } catch (err) {
    throw new ServiceError(`Could not register with ${server.issuer}: ${err instanceof Error ? err.message : String(err)}`, 503);
  }
  const raw = await readText(res, MAX_METADATA).catch(() => "");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    body = undefined;
  }
  const clientId = isRecord(body) ? str(body["client_id"]) : undefined;
  if (!res.ok || !isRecord(body) || !clientId) {
    throw new ServiceError(
      `${server.issuer} refused to register a client (${res.status}). Supply a clientId. ${raw.slice(0, 200)}`.trim(),
      res.status >= 500 ? 502 : 400,
    );
  }
  const clientSecret = str(body["client_secret"]);
  return {
    clientId,
    ...(clientSecret ? { clientSecret } : {}),
    tokenAuth: authMethodFor(server, Boolean(clientSecret), body["token_endpoint_auth_method"]),
  };
}
