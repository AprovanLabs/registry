/**
 * Catalog session contract — one state machine shared by every session engine.
 */

import type { RegistryClient } from "@utdk/remote";

export type SessionMode = "catalog" | "host" | "standalone";

export type SigninMethod =
  | { kind: "oidc-pkce"; issuer: string; clientId: string }
  /** Sign-in happens on another site. */
  | { kind: "redirect"; url: string }
  | { kind: "token" }
  | { kind: "none" };

export type CatalogSessionState =
  | { status: "loading" }
  /** This site has no server, or its host cannot be reached, so it offers no sign-in. */
  | { status: "unavailable" }
  | { status: "signin"; method: SigninMethod; error?: string }
  | {
      status: "ready";
      client: RegistryClient;
      /** True when the server runs without authentication. */
      local?: boolean;
      scope: { kind: "tenant"; id: string };
      identity: { principal: string; role: string };
      /**
       * Set when a host owns accounts and connections. Calls then carry only
       * arguments and a profile: no one-time credentials and no streams.
       */
      host?: HostedSession;
    }
  | { status: "error"; message: string };

export interface CatalogSession {
  state: CatalogSessionState;
  signIn(input?: { token?: string; tenant?: string }): Promise<void>;
  /** May reject when a server refuses to end the session. */
  signOut(): void | Promise<void>;
  retry(): void;
}

export type SessionLink = { label: string; href: string };

/** One entry of a host's `GET /connections`. */
export type HostConnection = {
  provider: string;
  /** Namespace that calls for this connection use. */
  namespace: string;
  /** Profile name. */
  name: string;
  access: "read" | "all";
};

export interface HostedSession {
  accountUrl: string;
  links: SessionLink[];
  /** The host's page for connecting a provider. Returns to the current page by default. */
  connectUrl(provider: string, returnTo?: string): string;
  /** The signed-in user's connections, fetched once per session. */
  connections(): Promise<HostConnection[]>;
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
