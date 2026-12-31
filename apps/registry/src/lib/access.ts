/** What a signed-in session has saved, whether a registry server or a host keeps it. */
import type { CatalogSessionState, HostConnection } from "@/lib/session/types";
import type { RegistryClient } from "@utdk/remote";
import { createAccountApi } from "@/lib/account";
import { connectionsFor } from "@/lib/session/host";
import { connectHref } from "@/lib/site";

type Ready = Extract<CatalogSessionState, { status: "ready" }>;

/** Saved access to one provider. */
export type ProviderAccess = {
  /** Null when it could not be determined. */
  connected: boolean | null;
  /** Profiles to choose besides the one a plain call uses. */
  profiles: string[];
  /** Name of the profile a plain call uses, when it is not `default`. */
  primary?: string;
  /** Whether the chosen profile, or the plain one, allows only reads. */
  readOnly?: (profile?: string) => boolean;
};

export const UNKNOWN_ACCESS: ProviderAccess = { connected: null, profiles: [] };

export function hostAccess(all: readonly HostConnection[], id: string): ProviderAccess {
  const [primary, ...rest] = connectionsFor(all, id);
  if (!primary) return { connected: false, profiles: [] };
  return {
    connected: true,
    profiles: rest.map((c) => c.name),
    ...(primary.name === "default" ? {} : { primary: primary.name }),
    readOnly: (profile) =>
      ((profile ? [primary, ...rest].find((c) => c.name === profile) : primary) ?? primary)
        .access === "read",
  };
}

export async function loadProviderAccess(session: Ready, id: string): Promise<ProviderAccess> {
  try {
    if (session.host) return hostAccess(await session.host.connections(), id);
    const api = createAccountApi(session.client);
    const [credentials, profiles] = await Promise.all([
      api.listCredentials(),
      api.listProfiles().catch(() => []),
    ]);
    const mine = profiles.filter((p) => p.targetKind === "provider" && p.targetId === id);
    return {
      connected: credentials.some((c) => c.provider === id) || mine.some((p) => p.credentialId),
      profiles: mine.map((p) => p.name).filter((name) => name !== "default"),
    };
  } catch {
    return UNKNOWN_ACCESS;
  }
}

/** Every connected provider and the namespaces the server adds. Either is null when unknown. */
export async function loadAllAccess(
  session: Ready
): Promise<{ connected: Set<string> | null; namespaces: string[] }> {
  if (session.host) {
    const all = await session.host.connections().catch(() => null);
    if (!all) return { connected: null, namespaces: [] };
    const namespaces = [...new Set(all.map((c) => c.namespace))];
    return { connected: new Set([...all.map((c) => c.provider), ...namespaces]), namespaces };
  }
  const [namespaces, connected] = await Promise.all([
    session.client.namespaces().then(
      (list) => list.map((n) => n.id),
      () => []
    ),
    createAccountApi(session.client)
      .listCredentials()
      .then(
        (list) => new Set(list.map((c) => c.provider)),
        () => null
      ),
  ]);
  return { connected, namespaces };
}

/**
 * The client for one try-it call, or null to run it from the browser. A host
 * serves only connected providers, so other public reads stay in the browser.
 */
export function tryClient(
  session: Ready | null,
  access: ProviderAccess,
  isPublic: boolean
): RegistryClient | null {
  if (!session) return null;
  return session.host && isPublic && access.connected !== true ? null : session.client;
}

/** Where to connect a provider from the current page. */
export function sessionConnectHref(
  state: CatalogSessionState,
  id: string,
  returnTo?: string
): string {
  if (state.status === "ready" && state.host) {
    return state.host.connectUrl(id, returnTo && new URL(returnTo, window.location.href).href);
  }
  return connectHref(id, returnTo);
}
