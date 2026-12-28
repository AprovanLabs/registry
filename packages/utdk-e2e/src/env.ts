/** Test credential loading for live checks. */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PACKAGE_ROOT, REPO_ROOT } from "./catalog.js";
import {
  credentialVars,
  optionalVars,
  PLANS,
  requiredVars,
  type Env,
  type ProviderPlan,
} from "./matrix.js";
import type { BearerTokenPayload, FieldsPayload } from "@aprovan/registry-server";
import type { ProviderAuth } from "@utdk/protocol";

const envFiles = (): string[] =>
  [
    process.env["UTDK_E2E_ENV_FILE"],
    join(PACKAGE_ROOT, ".env"),
    join(REPO_ROOT, ".env.e2e"),
  ].filter((path): path is string => typeof path === "string" && path.length > 0);

/**
 * Minimal dotenv parser: `KEY=value`, `#` comments, optional surrounding
 * quotes, and `\n` escapes inside double quotes (needed for PEM-style keys).
 */
export function parseDotenv(source: string): Record<string, string> {
  const values: Record<string, string> = {};

  for (const rawLine of source.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const separator = line.indexOf("=");
    if (separator === -1) continue;

    const key = line
      .slice(0, separator)
      .trim()
      .replace(/^export\s+/, "");
    let value = line.slice(separator + 1).trim();

    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1).replace(/\\n/g, "\n");
    } else if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
      value = value.slice(1, -1);
    }

    values[key] = value;
  }

  return values;
}

export function envFileInUse(): string | undefined {
  return envFiles().find((path) => existsSync(path));
}

/** Every variable the matrix reads. */
export const declaredVars = (): string[] => [
  ...new Set(PLANS.flatMap((plan) => [...requiredVars(plan), ...optionalVars(plan)])),
];

const PLACEHOLDER = /^(<.*>|changeme|todo|placeholder|x+)$/iu;

/**
 * Reads the variables the matrix declares. A credential file wins over the
 * process environment and is the only source when there is one, so ambient
 * credentials never mix with declared test credentials. Otherwise declared
 * variables come from the process environment.
 */
export function loadEnv(): Env {
  const file = envFileInUse();
  const source: Record<string, string | undefined> = file
    ? parseDotenv(readFileSync(file, "utf8"))
    : process.env;
  const env: Env = {};
  for (const name of declaredVars()) {
    const value = source[name]?.trim();
    if (value && !PLACEHOLDER.test(value)) env[name] = value;
  }
  return env;
}

export const missingVars = (plan: ProviderPlan, env: Env): string[] =>
  requiredVars(plan).filter((name) => !env[name]);

const tokens = new Map<string, Promise<string>>();

function refreshAccessToken(
  tokenUrl: string,
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string> {
  const cacheKey = `${tokenUrl} ${clientId}`;
  let pending = tokens.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      const response = await fetch(tokenUrl, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          client_id: clientId,
          client_secret: clientSecret,
          refresh_token: refreshToken,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok)
        throw new Error(`Refresh-token exchange failed with HTTP ${response.status}`);
      const body = (await response.json()) as { access_token?: string };
      if (!body.access_token) throw new Error("Refresh-token exchange returned no access token");
      return body.access_token;
    })();
    tokens.set(cacheKey, pending);
  }
  return pending;
}

export type TestCredential = BearerTokenPayload | FieldsPayload;

/** Builds the credential registry-server stores for one provider. */
export async function resolveCredential(
  plan: ProviderPlan,
  env: Env,
  auth: ProviderAuth | undefined
): Promise<TestCredential> {
  const source = plan.credential;
  const hostParams = Object.fromEntries(
    Object.entries(plan.hostParams ?? {}).map(([name, variable]) => [name, env[variable]!])
  );
  const host = Object.keys(hostParams).length ? { hostParams } : {};
  const field = (id: string, value: string): FieldsPayload => ({
    type: "fields",
    fields: { [id]: value },
    ...host,
  });
  switch (source.kind) {
    case "secret": {
      const value = env[source.env]!;
      if (source.allow && !source.allow.test(value))
        throw new Error(`${source.env} does not look like a test credential`);
      if (source.field) return field(source.field, value);
      const only = auth?.fields.length === 1 ? auth.fields[0] : undefined;
      return only ? field(only.id, value) : { type: "bearer_token", token: value, ...host };
    }
    case "fields":
      return {
        type: "fields",
        fields: Object.fromEntries(
          Object.entries(source.fields).map(([id, variable]) => [id, env[variable]!])
        ),
        ...host,
      };
    case "refresh": {
      const accessToken = await refreshAccessToken(
        source.tokenUrl,
        env[source.clientId]!,
        env[source.clientSecret]!,
        env[source.refreshToken]!
      );
      return field("token", accessToken);
    }
    case "none":
      throw new Error(`${plan.id} has no credential`);
  }
}

/** Removes secret values from text before it is logged or recorded. */
export function redactor(secrets: Iterable<string>): (text: string) => string {
  const values = new Set<string>();
  for (const secret of secrets) {
    if (secret.length < 4) continue;
    values.add(secret);
    values.add(encodeURIComponent(secret));
  }
  const ordered = [...values].sort((a, b) => b.length - a.length);
  return (text) => ordered.reduce((out, secret) => out.split(secret).join("[redacted]"), text);
}

export function secretsOf(plan: ProviderPlan, env: Env, credential?: TestCredential): string[] {
  const secretNames = [
    ...credentialVars(plan.credential),
    ...optionalVars(plan).filter((name) => /TOKEN|SECRET|KEY/u.test(name)),
  ];
  const values = secretNames.map((name) => env[name]).filter((v): v is string => Boolean(v));
  if (credential?.type === "bearer_token") values.push(credential.token);
  if (credential?.type === "fields") values.push(...Object.values(credential.fields));
  return values;
}
