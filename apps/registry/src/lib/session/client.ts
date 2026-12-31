/** Stored session and the one `@utdk/remote` client factory every flow on the site uses. */
import { TENANT_HEADER } from "@utdk/protocol";
import {
  createRegistryClient,
  type RegistryClient,
  type RegistryClientOptions,
} from "@utdk/remote";
import { gatewayBaseUrl } from "@/lib/site";

const TOKEN_KEY = "utdk_gateway_token";
const TENANT_KEY = "utdk_gateway_workspace";

/** Sentinel persisted when the server runs in auth `none` mode (no bearer token). */
export const LOCAL_AUTH_SENTINEL = "__local__";

const storage = () => (typeof sessionStorage !== "undefined" ? sessionStorage : undefined);

export function loadSession(): { token: string; tenantId: string } | null {
  const token = storage()?.getItem(TOKEN_KEY);
  const tenantId = storage()?.getItem(TENANT_KEY);
  return token && tenantId ? { token, tenantId } : null;
}

export function saveSession(token: string, tenantId: string): void {
  storage()?.setItem(TOKEN_KEY, token);
  storage()?.setItem(TENANT_KEY, tenantId);
}

export function clearSession(): void {
  storage()?.removeItem(TOKEN_KEY);
  storage()?.removeItem(TENANT_KEY);
}

/** Client settings for a registry server. */
export function sessionClientOptions(
  settings: Pick<RegistryClientOptions, "baseUrl" | "token" | "tenant" | "fetchImpl">
): RegistryClientOptions {
  return { ...settings, policy: { retry: { attempts: 1 } }, tenantHeader: TENANT_HEADER };
}

/** A registry client for an explicit token and tenant. */
export function createSessionClient(token?: string, tenant?: string): RegistryClient {
  return createRegistryClient(
    sessionClientOptions({
      baseUrl: gatewayBaseUrl(),
      ...(token ? { token } : {}),
      ...(tenant ? { tenant } : {}),
    })
  );
}
