/** Reads the OAuth flow a provider's manifest declares, without loading its tools. */

import { open } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import type { HostParams, ProviderAuth, ProviderOAuth } from "@utdk/protocol";
import { getRegistryProviders } from "../executor/index.js";
import { ServiceError } from "../kernel/index.js";

export interface OAuthProviderManifest {
  title: string;
  auth?: ProviderAuth;
  oauth: ProviderOAuth;
}

export interface OAuthProviderSource {
  get(provider: string): Promise<OAuthProviderManifest | undefined>;
  list(): Promise<Map<string, OAuthProviderManifest>>;
}

type Header = { title?: string; auth?: ProviderAuth; oauth?: ProviderOAuth };

/** Generated manifests write one header field per line ahead of the tools. */
async function readHeader(file: string): Promise<Header | undefined> {
  const handle = await open(file, "r").catch(() => undefined);
  if (!handle) return undefined;
  try {
    let text = "";
    const buffer = Buffer.alloc(16 * 1024);
    const decoder = new TextDecoder();
    for (let at = 0; ; ) {
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, at);
      if (bytesRead === 0) return JSON.parse(text + decoder.decode()) as Header;
      at += bytesRead;
      text += decoder.decode(buffer.subarray(0, bytesRead), { stream: true });
      const end = text.indexOf(',\n"tools":[');
      if (end !== -1) return JSON.parse(`${text.slice(0, end)}}`) as Header;
    }
  } catch {
    return undefined;
  } finally {
    await handle.close();
  }
}

let shipped: Promise<Map<string, OAuthProviderManifest>> | undefined;

async function loadShipped(): Promise<Map<string, OAuthProviderManifest>> {
  const found = new Map<string, OAuthProviderManifest>();
  const providers = getRegistryProviders();
  if (providers.length === 0) return found;
  const root = dirname(createRequire(import.meta.url).resolve("@utdk/clients/registry.json"));
  for (const provider of providers) {
    const header = await readHeader(join(root, provider, "manifest.json"));
    if (!header?.oauth) continue;
    found.set(provider, {
      title: header.title ?? provider,
      ...(header.auth ? { auth: header.auth } : {}),
      oauth: header.oauth,
    });
  }
  return found;
}

/** The flows shipped in `@utdk/clients`, read once on first use. */
export const shippedOAuthProviders: OAuthProviderSource = {
  list: () => (shipped ??= loadShipped()),
  get: async (provider) => (await shippedOAuthProviders.list()).get(provider),
};

/** Fills `{hostParam}` placeholders in an OAuth endpoint. */
export function fillEndpoint(provider: string, template: string, hostParams: HostParams = {}): string {
  return template.replace(/\{([^}]+)\}/gu, (_match, name: string) => {
    const value = Object.hasOwn(hostParams, name) ? hostParams[name] : undefined;
    if (!value) throw new ServiceError(`${provider} needs hostParams.${name}`, 400);
    // One label only, so the value cannot move the endpoint to another domain.
    if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/u.test(value)) {
      throw new ServiceError(`hostParams.${name} must be a single host name label`, 400);
    }
    return value;
  });
}
