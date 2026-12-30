/**
 * Catalog session contract — one state machine shared by every session engine.
 */

import type { RegistryClient } from "@utdk/remote";

export type SessionMode = "catalog" | "standalone";

export type SigninMethod =
  | { kind: "oidc-pkce"; issuer: string; clientId: string }
  | { kind: "token" }
  | { kind: "none" };

export type CatalogSessionState =
  | { status: "loading" }
  /** This site has no server and offers no sign-in. */
  | { status: "unavailable" }
  | { status: "signin"; method: SigninMethod; error?: string }
  | {
      status: "ready";
      client: RegistryClient;
      /** True when the server runs without authentication. */
      local?: boolean;
      scope: { kind: "tenant"; id: string };
      identity: { principal: string; role: string };
    }
  | { status: "error"; message: string };

export interface CatalogSession {
  state: CatalogSessionState;
  signIn(input?: { token?: string; tenant?: string }): Promise<void>;
  signOut(): void;
  retry(): void;
}

/** Public GET /auth/config shape (registry-server). */
export type AuthConfigResponse = {
  mode: "oidc" | "api-key" | "none";
  oidc?: { issuer: string; audience: string; browserClientId?: string };
};

/** Authenticated GET /whoami shape (registry-server). */
export type WhoamiResponse = {
  principal: string;
  tenantId: string;
  role: "admin" | "member";
  groupIds: string[];
  mode: "oidc" | "api-key" | "none";
};
