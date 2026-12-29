/**
 * Session storage and the one `@utdk/remote` client factory every flow on the
 * site uses. The session mode picks the header names and error translation.
 */

import {
  clearStoredSession,
  DEFAULT_AUTH_HEADER,
  loadStoredSession,
  saveStoredSession,
  type SessionStoreKeys,
} from "@aprovan/ui/gateway";
import { TENANT_HEADER } from "@utdk/protocol";
import {
  createRegistryClient,
  type ManifestPolicy,
  type RegistryClient,
  type RegistryClientOptions,
} from "@utdk/remote";
import { legacyGatewayFetch } from "@/lib/errors";
import { resolveSessionMode } from "@/lib/session";
import type { SessionMode } from "@/lib/session/types";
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

// The hosted gateway's workspace header shares its prefix with the auth header.
const HOSTED_SCOPE_HEADER = DEFAULT_AUTH_HEADER.replace(/Authorization$/u, "Workspace");

type Supplied = string | (() => string | undefined | Promise<string | undefined>);

/** Client settings for one session mode. */
export function gatewayClientOptions(
  mode: SessionMode,
  settings: {
    baseUrl: string;
    token?: Supplied;
    tenant?: Supplied;
    policy?: ManifestPolicy;
    fetchImpl?: typeof fetch;
  }
): RegistryClientOptions {
  const { fetchImpl, ...rest } = settings;
  const base: RegistryClientOptions = {
    ...rest,
    policy: settings.policy ?? { retry: { attempts: 1 } },
  };
  if (mode === "hosted") {
    return {
      ...base,
      authHeader: DEFAULT_AUTH_HEADER,
      tenantHeader: HOSTED_SCOPE_HEADER,
      fetchImpl: legacyGatewayFetch(fetchImpl),
    };
  }
  return { ...base, tenantHeader: TENANT_HEADER, ...(fetchImpl ? { fetchImpl } : {}) };
}

/** A registry client for an explicit token and tenant. */
export function createSessionClient(token?: Supplied, tenant?: Supplied): RegistryClient {
  return createRegistryClient(
    gatewayClientOptions(resolveSessionMode(), {
      baseUrl: gatewayBaseUrl(),
      ...(token ? { token } : {}),
      ...(tenant ? { tenant } : {}),
    })
  );
}
