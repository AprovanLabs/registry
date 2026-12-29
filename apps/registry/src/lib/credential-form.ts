/** Decides which credential inputs a provider needs and how they are stored in each mode. */
import type { AuthField, CallCredential, HostParams } from "@utdk/protocol";
import type { Connection } from "@/lib/flows";
import type { SessionMode } from "@/lib/session/types";

export type CredentialMethod =
  | "declared"
  | "bearer_token"
  | "api_key"
  | "oauth2_client"
  | "oauth2_authcode";

export const METHOD_LABELS: Record<CredentialMethod, string> = {
  declared: "API credentials",
  bearer_token: "Bearer token",
  api_key: "API key in a header",
  oauth2_client: "OAuth client credentials",
  oauth2_authcode: "Sign in with OAuth",
};

export type HostInput = { id: string; required: boolean; placeholder?: string };

export type CredentialPlan = {
  methods: CredentialMethod[];
  fields: AuthField[];
  hostParams: HostInput[];
  /** Why the declared credentials cannot be stored in this mode. */
  notice: string | null;
  oauth: { authUrl: string; tokenUrl: string; scopes: string[] };
};

export type SecretInput = {
  values: Record<string, string>;
  host: Record<string, string>;
  header?: string;
};

const nonEmpty = (values: Record<string, string>, keys: string[]) =>
  Object.fromEntries(
    keys.flatMap((key) => (values[key]?.trim() ? [[key, values[key]!.trim()]] : []))
  );

function base64(text: string): string {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** How a gateway without multi-field support can carry a provider's declared fields. */
function legacyShape(connection: Connection): "bearer" | "header" | "basic" | null {
  const auth = connection.auth;
  if (!auth || auth.kind === "none" || !auth.fields.length) return null;
  if (connection.chat) return "bearer";
  if (auth.kind === "basic") return auth.fields.length >= 2 ? "basic" : null;
  const required = auth.fields.filter((f) => !f.optional);
  const field = required[0];
  if (required.length !== 1 || !field || field.in !== "header") return null;
  const prefixed = field.prefix ?? "";
  if (field.name.toLowerCase() === "authorization" && prefixed.toLowerCase() === "bearer ")
    return "bearer";
  return "header";
}

export function credentialPlan(
  connection: Connection | undefined,
  mode: SessionMode
): CredentialPlan {
  const legacy = connection?.legacyAuth;
  const oauth = {
    authUrl: legacy?.oauth?.authUrl ?? "",
    tokenUrl: legacy?.oauth?.tokenUrl ?? "",
    scopes: Object.keys(legacy?.oauth?.scopes ?? {}),
  };
  if (!connection || !legacy) {
    return {
      methods: ["bearer_token", "api_key", "oauth2_client", "oauth2_authcode"],
      fields: [],
      hostParams: [],
      notice: null,
      oauth,
    };
  }
  const oauthMethods = (legacy.declared ? legacy.methods : []).filter(
    (m): m is "oauth2_client" | "oauth2_authcode" =>
      m === "oauth2_client" || m === "oauth2_authcode"
  );
  const fallback: CredentialMethod[] = legacy.declared
    ? [...legacy.methods]
    : ["bearer_token", "api_key", "oauth2_client", "oauth2_authcode"];
  // Prefer a pasted token over configuring an OAuth app.
  fallback.sort((a, b) => Number(a.startsWith("oauth")) - Number(b.startsWith("oauth")));
  const auth = connection.auth;
  if (!auth || auth.kind === "none" || !auth.fields.length) {
    return { methods: fallback, fields: [], hostParams: [], notice: null, oauth };
  }

  if (mode === "standalone") {
    const required = new Set(auth.requiredHostParams ?? []);
    return {
      methods: ["declared", ...oauthMethods],
      fields: auth.fields,
      hostParams: (auth.hostParams ?? []).map((id) => ({
        id,
        required: required.has(id),
        ...(connection.hostDefaults[id] ? { placeholder: connection.hostDefaults[id] } : {}),
      })),
      notice: null,
      oauth,
    };
  }

  const shape = legacyShape(connection);
  const needsHost = (auth.requiredHostParams ?? []).length > 0;
  const hostNotice = needsHost
    ? `${connection.name} needs an account-specific address (${auth.requiredHostParams!.join(", ")}). The hosted gateway can't store that on a credential yet.`
    : null;
  if (!shape) {
    const what =
      auth.fields.filter((f) => !f.optional).length > 1
        ? "several keys at once"
        : "a key outside a request header";
    return {
      methods: fallback,
      fields: [],
      hostParams: [],
      notice: `${connection.name} sends ${what}. The hosted gateway stores only one token or header key, so calls may fail until it supports this.`,
      oauth,
    };
  }
  return {
    methods: ["declared", ...oauthMethods],
    fields:
      shape === "basic"
        ? auth.fields.slice(0, 2)
        : auth.fields.filter((f) => !f.optional).slice(0, 1),
    hostParams: [],
    notice: hostNotice,
    oauth,
  };
}

export function declaredLabel(connection: Connection | undefined): string {
  switch (connection?.auth?.kind) {
    case "basic":
      return "Username and password";
    case "fields":
      return "API keys";
    case "api_key":
      return "API key";
    default:
      return "Access token";
  }
}

export function hostValues(
  plan: CredentialPlan,
  host: Record<string, string>
): { hostParams?: HostParams } {
  const values = nonEmpty(
    host,
    plan.hostParams.map((p) => p.id)
  );
  for (const param of plan.hostParams) {
    if (param.required && !values[param.id]) throw new Error(`Enter ${param.id}.`);
    if (values[param.id] && !/^[A-Za-z0-9._~:-]+$/u.test(values[param.id]!)) {
      throw new Error(`${param.id} must be a plain hostname part, without https:// or slashes.`);
    }
  }
  return Object.keys(values).length ? { hostParams: values } : {};
}

/** Builds the credential for a secret-based method, or throws a readable message. */
export function buildSecret(
  method: "declared" | "bearer_token" | "api_key",
  plan: CredentialPlan,
  connection: Connection | undefined,
  mode: SessionMode,
  input: SecretInput
): CallCredential {
  const host = hostValues(plan, input.host);
  if (method !== "declared") {
    const secret = input.values.secret?.trim();
    if (!secret)
      throw new Error(method === "bearer_token" ? "Enter a token." : "Enter an API key.");
    if (method === "bearer_token") return { type: "bearer_token", token: secret, ...host };
    const header = input.header?.trim();
    return { type: "api_key", value: secret, ...(header ? { name: header } : {}), ...host };
  }
  const fields = nonEmpty(
    input.values,
    plan.fields.map((f) => f.id)
  );
  const missing = plan.fields.find((f) => !f.optional && !fields[f.id]);
  if (missing) throw new Error(`Enter ${fieldLabel(plan, missing)}.`);
  if (!Object.keys(fields).length) throw new Error("Enter at least one value.");
  if (mode === "standalone" || !connection) return { type: "fields", fields, ...host };

  const shape = legacyShape(connection);
  const [first, second] = plan.fields;
  if (shape === "basic" && first && second) {
    return {
      type: "api_key",
      name: "Authorization",
      value: `Basic ${base64(`${fields[first.id]}:${fields[second.id] ?? ""}`)}`,
    };
  }
  if (!first || !shape) throw new Error("This credential type is not supported here.");
  const secret = fields[first.id]!;
  if (shape === "bearer") return { type: "bearer_token", token: secret };
  const prefix = first.prefix ?? "";
  return {
    type: "api_key",
    name: first.name,
    value: prefix && !secret.startsWith(prefix) ? prefix + secret : secret,
  };
}

export function fieldLabel(plan: CredentialPlan, field: AuthField): string {
  return plan.fields.length === 1 && /^token$/iu.test(field.label) ? "Access token" : field.label;
}

export function fieldHint(field: AuthField, method: string | undefined): string {
  if (method === "basic") return "Sent with HTTP basic authentication.";
  if (field.in === "signature") return `Used to sign requests in the ${field.name} header.`;
  if (field.in === "query") return `Sent as the ${field.name} query parameter.`;
  if (field.in === "path") return "Sent in the request path.";
  const prefix = field.prefix?.trim();
  if (prefix && field.omitPrefixFor?.length)
    return `Sent in the ${field.name} header. Values starting with ${field.omitPrefixFor.join(" or ")} go as entered, and others as ${prefix} ….`;
  return `Sent in the ${field.name} header${prefix ? ` as ${prefix} …` : ""}.`;
}
