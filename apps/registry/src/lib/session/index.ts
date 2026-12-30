/**
 * Session mode resolution and shared session helpers for the catalog.
 */

import type { SessionMode } from "./types";

export type {
  AuthConfigResponse,
  CatalogSession,
  CatalogSessionState,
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
  throw new Error(`Unknown PUBLIC_SESSION_MODE "${mode}". Use "standalone" or "catalog".`);
}

/**
 * Whether this build offers sign-in and the account pages. Static pages ask
 * here; components in the browser follow the session state.
 */
export const offersSignIn = (): boolean => resolveSessionMode() !== "catalog";
