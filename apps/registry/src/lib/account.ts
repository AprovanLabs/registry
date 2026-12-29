/**
 * Credential, profile, and admin requests over `@utdk/remote`. This is the one
 * place that knows how the hosted gateway's management routes differ.
 */
import type { CallCredential, HostParams } from "@utdk/protocol";
import type { RegistryClient } from "@utdk/remote";
import type { SessionMode } from "@/lib/session/types";

export type OAuthPayload = {
  hostParams?: HostParams;
  clientId: string;
  clientSecret: string;
  tokenUrl: string;
  scopes?: string[];
} & ({ type: "oauth2_client" } | { type: "oauth2_authcode"; code: string; redirectUri: string });

export type CredentialPayload = CallCredential | OAuthPayload;

export type CredentialInput = { provider: string; label?: string; payload: CredentialPayload };

export type CredentialRecord = {
  id: string;
  provider: string;
  label?: string;
  type: CredentialPayload["type"];
  createdAt: string;
};

export type ProfileLimits = { rps?: number; burst?: number; budget?: number };

export type ProfileRecord = {
  id: string;
  name: string;
  targetKind: "provider" | "interface" | "path";
  targetId: string;
  provider?: string;
  credentialId?: string;
  credentialLabel?: string;
  options?: Record<string, unknown>;
  limits?: ProfileLimits;
};

export type ProfileInput = {
  name: string;
  targetKind: "provider" | "interface";
  targetId: string;
  provider?: string;
  credentialId?: string;
  options?: Record<string, unknown>;
  limits?: ProfileLimits;
};

export type ProfilePatch = {
  name?: string;
  provider?: string;
  credentialId?: string | null;
  options?: Record<string, unknown>;
  limits?: ProfileLimits | null;
};

export type GrantKind = "user" | "group" | "app" | "workflow" | "agent";
export type GrantRecord = { subjectKind: GrantKind; subjectId: string; grantedBy: string };
export type ApiKeyRecord = { id: string; label?: string; createdAt: string; revokedAt?: string };
export type AuditRecord = {
  requestId: string;
  principal: string;
  namespace: string;
  operation: string;
  status: number;
  durationMs?: number;
  createdAt: string;
};

const seg = encodeURIComponent;

/** The body `POST /credentials` expects in each mode. */
export function credentialBody({ provider, label, payload }: CredentialInput, mode: SessionMode) {
  let wire: Record<string, unknown>;
  if (payload.type === "api_key") {
    const { name, ...rest } = payload;
    wire = { ...rest, ...(name ? { headerName: name } : {}) };
  } else {
    wire = { ...payload };
  }
  if (mode === "hosted") {
    if (payload.type === "fields")
      throw new Error("The hosted gateway does not accept multi-field credentials.");
    delete wire.hostParams;
  }
  return { provider, ...(label ? { label } : {}), payload: wire };
}

/** The body `POST /profiles` expects: flat in hosted mode, nested otherwise. */
export function profileBody(input: ProfileInput, mode: SessionMode) {
  if (mode === "hosted") return input;
  const { targetKind, targetId, ...rest } = input;
  return {
    ...rest,
    target:
      targetKind === "interface"
        ? { kind: "interface", interface: targetId }
        : { kind: "provider", provider: targetId },
  };
}

export function createAccountApi(client: RegistryClient, mode: SessionMode) {
  const send = (method: "DELETE" | "PATCH" | "POST", path: string, body?: unknown) =>
    client.request(path, { method, ...(body === undefined ? {} : { body }) });
  return {
    client,
    mode,
    listCredentials: async () =>
      (await client.request<{ credentials: CredentialRecord[] }>("/credentials")).credentials,
    async createCredential(input: CredentialInput): Promise<CredentialRecord> {
      const body = await client.request<CredentialRecord | { credential: CredentialRecord }>(
        "/credentials",
        {
          method: "POST",
          body: credentialBody(input, mode),
        }
      );
      return "credential" in body ? body.credential : body;
    },
    deleteCredential: async (id: string) => void (await send("DELETE", `/credentials/${seg(id)}`)),

    listProfiles: async () =>
      (await client.request<{ profiles: ProfileRecord[] }>("/profiles")).profiles,
    createProfile: async (input: ProfileInput) =>
      (
        await client.request<{ profile: ProfileRecord }>("/profiles", {
          method: "POST",
          body: profileBody(input, mode),
        })
      ).profile,
    updateProfile: async (id: string, patch: ProfilePatch) =>
      (
        await client.request<{ profile: ProfileRecord }>(`/profiles/${seg(id)}`, {
          method: "PATCH",
          body: patch,
        })
      ).profile,
    deleteProfile: async (id: string) => void (await send("DELETE", `/profiles/${seg(id)}`)),

    listGrants: async (id: string) =>
      (await client.request<{ grants: GrantRecord[] }>(`/profiles/${seg(id)}/grants`)).grants,
    addGrant: async (id: string, kind: GrantKind, subject: string) =>
      void (await send("POST", `/profiles/${seg(id)}/grants`, { subject: { kind, id: subject } })),
    removeGrant: async (id: string, kind: GrantKind, subject: string) =>
      void (await send("DELETE", `/profiles/${seg(id)}/grants`, {
        subject: { kind, id: subject },
      })),

    listApiKeys: async () => (await client.request<{ keys: ApiKeyRecord[] }>("/api-keys")).keys,
    createApiKey: (label: string) =>
      client.request<{ key: ApiKeyRecord; plaintext: string }>("/api-keys", {
        method: "POST",
        body: label ? { label } : {},
      }),
    revokeApiKey: async (id: string) => void (await send("DELETE", `/api-keys/${seg(id)}`)),
    listAudit: async () =>
      (await client.request<{ audit: AuditRecord[] }>("/audit?limit=50")).audit,
  };
}

export type AccountApi = ReturnType<typeof createAccountApi>;

/** The provider whose credentials a profile can use. */
export const profileProvider = (
  profile: Pick<ProfileRecord, "targetKind" | "targetId" | "provider">
) => (profile.targetKind === "interface" ? (profile.provider ?? "") : profile.targetId);

/**
 * The server never repoints a default profile, even when its credential was
 * deleted. Returns that profile so a newly saved credential can take its place.
 */
export function orphanedDefault(
  profiles: ProfileRecord[],
  credentials: CredentialRecord[],
  provider: string
): ProfileRecord | undefined {
  return profiles.find(
    (p) =>
      p.name === "default" &&
      p.targetKind === "provider" &&
      p.targetId === provider &&
      p.credentialId &&
      !credentials.some((c) => c.id === p.credentialId)
  );
}

export type PendingOAuth = {
  provider: string;
  label?: string;
  clientId: string;
  clientSecret: string;
  tokenUrl: string;
  redirectUri: string;
  scopes?: string[];
  hostParams?: HostParams;
  returnTo?: string;
  state: string;
};

const PENDING_KEY = "utdk_oauth_pending";

export function startOAuth(authorizationUrl: string, pending: Omit<PendingOAuth, "state">): void {
  const state = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
  const url = new URL(authorizationUrl);
  if (url.protocol !== "https:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    throw new Error("The authorization URL must use https.");
  }
  url.searchParams.set("client_id", pending.clientId);
  url.searchParams.set("redirect_uri", pending.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("state", state);
  if (pending.scopes?.length) url.searchParams.set("scope", pending.scopes.join(" "));
  sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...pending, state }));
  window.location.assign(url.toString());
}

export function takePendingOAuth(): PendingOAuth | null {
  const raw = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  try {
    return raw ? (JSON.parse(raw) as PendingOAuth) : null;
  } catch {
    return null;
  }
}

/** A same-site path to return to after connecting, or null. */
export function safeReturn(value: string | null | undefined): string | null {
  return value && /^\/(?![/\\])[^\\\s]*$/u.test(value) ? value : null;
}

/** Saves a credential and points a default profile whose credential is gone at it. */
export async function saveCredential(api: AccountApi, input: CredentialInput, canRelink: boolean) {
  const created = await api.createCredential(input);
  if (canRelink && api.mode === "standalone") {
    try {
      const [profiles, credentials] = await Promise.all([
        api.listProfiles(),
        api.listCredentials(),
      ]);
      const orphan = orphanedDefault(profiles, credentials, input.provider);
      if (orphan) await api.updateProfile(orphan.id, { credentialId: created.id });
    } catch {
      // The credential is saved; the Profiles tab still shows the missing link.
    }
  }
  return created;
}
