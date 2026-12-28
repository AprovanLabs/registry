/**
 * Turns a resolved credential into the transport options of one provider
 * client, following the provider's auth description. Dispatch alone decides
 * which credential is used; this module only places it.
 */

import { ProtocolValidationError } from "@utdk/protocol";
import type { HostParams, ProviderAuth, ProviderClientOptions } from "@utdk/protocol";
import type { InjectableCredential } from "./types.js";

type Placement = Pick<ProviderClientOptions, "credentials" | "headers" | "hostParams">;

function invalid(message: string): never {
  throw new ProtocolValidationError("credential", message);
}

const has = (values: Record<string, string>, key: string): boolean => Object.hasOwn(values, key);

function checkHostParam(name: string, value: string): string {
  if (typeof value !== "string" || !/^[A-Za-z0-9._~:-]+$/u.test(value) || /^\.+$/u.test(value)) {
    throw new ProtocolValidationError(`hostParams.${name}`, "must be a plain hostname or path segment");
  }
  return value;
}

/** The one value a single-secret credential supplies, when the provider names where it goes. */
function singleSlot(auth: ProviderAuth | undefined): string | undefined {
  if (!auth || auth.kind === "none" || auth.kind === "basic") return undefined;
  return auth.fields.length === 1 ? auth.fields[0]!.id : undefined;
}

function adapterFields(provider: string, fields: Record<string, string>): Record<string, string> {
  const names = Object.keys(fields).sort();
  if (names.length === 2 && has(fields, "username") && has(fields, "password")) {
    const encoded = Buffer.from(`${fields["username"]}:${fields["password"]}`, "utf8").toString("base64");
    return { Authorization: `Basic ${encoded}` };
  }
  if (names.length === 1) return { Authorization: `Bearer ${fields[names[0]!]}` };
  return invalid(
    `Provider "${provider}" declares no multi-field auth; store a bearer_token or api_key instead.`,
  );
}

export function placeCredential(
  provider: string,
  auth: ProviderAuth | undefined,
  credential: InjectableCredential | undefined,
  options: { profileHostParams?: HostParams; baseUrl?: string; adapter?: boolean } = {},
): Placement {
  const hostNames = new Set(auth?.hostParams ?? []);
  const hostParams: Record<string, string> = {
    ...options.profileHostParams,
    ...(credential?.hostParams ?? {}),
  };
  const headers: Record<string, string> = {};
  const credentials: Record<string, string> = {};


  switch (credential?.type) {
    case undefined:
      break;
    case "bearer_token": {
      const slot = singleSlot(auth);
      if (slot !== undefined && auth?.fields[0]?.in === "path") credentials[slot] = credential.token;
      else headers["Authorization"] = `Bearer ${credential.token}`;
      break;
    }
    case "api_key": {
      const headerName = credential.headerName;
      const slot = headerName ? undefined : singleSlot(auth);
      if (slot !== undefined) credentials[slot] = credential.value;
      else headers[headerName || "X-Api-Key"] = credential.value;
      break;
    }
    case "fields": {
      if (options.adapter) {
        Object.assign(headers, adapterFields(provider, credential.fields));
        break;
      }
      const fields = auth?.kind === "none" ? [] : (auth?.fields ?? []);
      const ids = new Set(fields.map((field) => field.id));
      if (ids.size === 0) {
        invalid(`Provider "${provider}" declares no credential fields.`);
      }
      for (const [name, value] of Object.entries(credential.fields)) {
        if (ids.has(name)) credentials[name] = value;
        else if (hostNames.has(name)) hostParams[name] = credential.hostParams?.[name] ?? value;
        else {
          const known = [...ids, ...hostNames].join(", ");
          invalid(`Provider "${provider}" has no credential field "${name}". Accepted fields: ${known}.`);
        }
      }
      const missing = fields.filter((field) => !field.optional && !has(credentials, field.id)).map((f) => f.id);
      if (missing.length > 0) {
        invalid(`Provider "${provider}" credential is missing field${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}.`);
      }
      if (auth?.kind === "basic" && fields[0] && !has(credentials, fields[0].id)) {
        invalid(`Provider "${provider}" credential is missing field: ${fields[0].id}.`);
      }
      break;
    }
  }

  for (const field of auth?.fields ?? []) {
    if (field.in !== "path") continue;
    const value = credentials[field.id];
    if (value !== undefined) {
      if (!/^[A-Za-z0-9._~:-]+$/u.test(value) || /^\.+$/u.test(value)) {
        invalid(`Field "${field.id}" of provider "${provider}" is not a valid path segment.`);
      }
    } else if (credential && !field.optional) {
      // Never fall back to the placeholder value in the provider's spec.
      invalid(`Provider "${provider}" credential is missing field: ${field.id}.`);
    }
  }

  for (const [name, value] of Object.entries(hostParams)) {
    if (!options.adapter && auth && !hostNames.has(name)) {
      const known = hostNames.size > 0 ? `Accepted: ${[...hostNames].join(", ")}.` : "It declares none.";
      throw new ProtocolValidationError(`hostParams.${name}`, `is not a host parameter of "${provider}". ${known}`);
    }
    checkHostParam(name, value);
  }

  if (credential && !options.baseUrl) {
    const missing = (auth?.requiredHostParams ?? []).filter((name) => !has(hostParams, name));
    if (missing.length > 0) {
      throw new ProtocolValidationError(
        "hostParams",
        `Provider "${provider}" needs ${missing.join(", ")}. Set hostParams on the credential or the profile's options.`,
      );
    }
  }

  return {
    headers,
    ...(Object.keys(credentials).length > 0 ? { credentials } : {}),
    ...(Object.keys(hostParams).length > 0 ? { hostParams } : {}),
  };
}
