/**
 * Session mode resolution and shared session helpers for the catalog.
 */

import { parseHostOrigin } from "./host-url";
import type { SessionMode } from "./types";

export type {
  AuthConfigResponse,
  CatalogSession,
  CatalogSessionState,
  HostConnection,
  HostedSession,
  SessionLink,
  SessionMode,
  SigninMethod,
  WhoamiResponse,
} from "./types";

export {
  clearStandaloneOidcPending,
  loadStandaloneOidcPending,
  saveStandaloneOidcPending,
  STANDALONE_OIDC_PENDING_KEY,
  type StandaloneOidcPending,
} from "./oidc-pending";

/**
 * Build-time session mode, set only by `PUBLIC_SESSION_MODE`. Unset means
 * `standalone`. An unknown value fails the build, so a retired or mistyped
 * mode never ships a site that looks for a server.
 */
export function resolveSessionMode(): SessionMode {
  const mode = import.meta.env.PUBLIC_SESSION_MODE as string | undefined;
  if (!mode) return "standalone";
  if (mode === "standalone" || mode === "catalog") return mode;
  if (mode === "host") {
    hostOrigin();
    return mode;
  }
  throw new Error(
    `Unknown PUBLIC_SESSION_MODE "${mode}". Use "standalone", "host", or "catalog".`
  );
}

/** Origin of the host in `host` mode. A missing or invalid `PUBLIC_HOST_URL` fails the build. */
export const hostOrigin = (): string =>
  parseHostOrigin(import.meta.env.PUBLIC_HOST_URL as string | undefined);

/**
 * Whether this build offers sign-in and account links. Static pages ask
 * here; components in the browser follow the session state.
 */
export const offersSignIn = (): boolean => resolveSessionMode() !== "catalog";

/** Whether this build includes the site's own account and sign-in pages. */
export const buildsAccountPages = (): boolean => resolveSessionMode() === "standalone";

/**
 * Whether the host admits only invited accounts, set by
 * `PUBLIC_HOST_INVITE_ONLY=1`. The site then says so wherever it offers sign-in.
 */
export const isInviteOnly = (): boolean =>
  resolveSessionMode() === "host" && import.meta.env.PUBLIC_HOST_INVITE_ONLY === "1";
