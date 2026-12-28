/**
 * Gateway session storage + clients for catalog playground / try-it surfaces.
 *
 * Account pages use `lib/session/*` engines; this module keeps the shared
 * sessionStorage keys and playground clients. Mode selects transport headers.
 */

import { GatewayClient } from "@aprovan/registry-main";
import {
  clearStoredSession,
  createGatewayClient,
  DEFAULT_AUTH_HEADER,
  loadStoredSession,
  saveStoredSession,
  type GatewayClient as UiGatewayClient,
  type SessionStoreKeys,
} from "@aprovan/ui/gateway";
import { isToolErrorResponse, TENANT_HEADER } from "@utdk/protocol";
import { createRegistryClient, type RegistryClient } from "@utdk/remote";
import { resolveSessionMode } from "@/lib/session";
import { gatewayBaseUrl } from "@/lib/site";

export const SESSION_KEYS: SessionStoreKeys = {
  token: "utdk_gateway_token",
  workspace: "utdk_gateway_workspace",
};

/** Sentinel persisted when the gateway runs in auth `none` mode (no bearer token). */
export const LOCAL_AUTH_SENTINEL = "__local__";

export function loadSession(): { token: string; workspaceId: string } | null {
  return loadStoredSession(SESSION_KEYS);
}

export function saveSession(token: string, workspaceId: string): void {
  saveStoredSession(SESSION_KEYS, { token, workspaceId });
}

export function clearSession(): void {
  clearStoredSession(SESSION_KEYS);
}

function resolveToken(): string | undefined {
  const stored = loadSession();
  if (!stored?.token || stored.token === LOCAL_AUTH_SENTINEL) return undefined;
  return stored.token;
}

function resolveWorkspaceId(workspaceId?: string): string | undefined {
  return workspaceId ?? loadSession()?.workspaceId;
}

function modeClientOptions(workspaceId?: string) {
  const mode = resolveSessionMode();
  if (mode === "hosted") {
    return {
      baseUrl: gatewayBaseUrl(),
      getToken: async () => resolveToken(),
      getWorkspaceId: () => resolveWorkspaceId(workspaceId),
      authHeader: "X-Aprovan-Authorization" as const,
    };
  }
  return {
    baseUrl: gatewayBaseUrl(),
    getToken: async () => resolveToken(),
    getWorkspaceId: () => resolveWorkspaceId(workspaceId),
    scopeHeader: TENANT_HEADER,
  };
}

/** Gateway client for catalog playground / try-it surfaces. */
export function createPlaygroundGatewayClient(): GatewayClient {
  return new ProtocolGatewayClient(modeClientOptions());
}

/** UI gateway client for session/workspace endpoints (hosted CloudFront headers). */
export function createSessionGatewayClient(): UiGatewayClient {
  return createGatewayClient({
    baseUrl: gatewayBaseUrl(),
    getToken: async () => resolveToken() ?? null,
  });
}

/** Registry-main client for ad-hoc use outside the session gate. */
export function createWidgetGatewayClient(
  workspaceId?: string,
): GatewayClient {
  return new ProtocolGatewayClient(modeClientOptions(workspaceId));
}

// The hosted gateway's workspace header shares its prefix with the auth header.
const HOSTED_SCOPE_HEADER = DEFAULT_AUTH_HEADER.replace(/Authorization$/u, "Workspace");

/** Reference UTDK client for the playground, configured for the session mode. */
export function createPlaygroundRegistryClient(): RegistryClient {
  const { baseUrl, getToken, getWorkspaceId, ...headers } = modeClientOptions() as GatewayClientOptions;
  return createRegistryClient({
    baseUrl,
    token: getToken,
    tenant: getWorkspaceId,
    policy: { retry: { attempts: 1 } },
    ...(headers.authHeader ? { authHeader: headers.authHeader } : {}),
    tenantHeader: headers.scopeHeader ?? HOSTED_SCOPE_HEADER,
  });
}

type GatewayClientOptions = ConstructorParameters<typeof GatewayClient>[0];

/** A GatewayClient that reports structured protocol errors. */
export class ProtocolGatewayClient extends GatewayClient {
  private readonly settings: GatewayClientOptions;

  constructor(options: GatewayClientOptions) {
    super(options);
    this.settings = options;
  }

  override async request<T>(path: string, authenticated = true, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set("Content-Type", "application/json");
    if (authenticated) {
      const token = await this.settings.getToken?.();
      if (token) headers.set(this.settings.authHeader ?? "Authorization", `Bearer ${token}`);
      const scope = this.settings.getWorkspaceId?.();
      if (scope) headers.set(this.settings.scopeHeader ?? HOSTED_SCOPE_HEADER, scope);
    }
    const response = await fetch(`${this.settings.baseUrl.replace(/\/$/, "")}${path}`, { ...init, headers });
    const body: unknown = await response.json().catch(() => undefined);
    if (!response.ok) {
      const legacy = (body as { error?: unknown } | undefined)?.error;
      const detail = isToolErrorResponse(body) ? body.error.message : typeof legacy === "string" ? legacy : "";
      throw new Error(`Gateway request failed (${response.status})${detail ? `: ${detail}` : ""}`);
    }
    return body as T;
  }
}
