/** The services Registry knows, read from disk without loading Registry. */
import {
  closeSync,
  existsSync,
  openSync,
  readFileSync,
  readSync,
} from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { deriveGlobalAlias, type ProviderAuth } from '@utdk/protocol';
import type { OAuthAppConfig } from '../credentials/connect.js';

/** The built client, or its source in a checkout. */
const sourceOf = (dir: string): string =>
  existsSync(join(dir, 'index.js')) ? join(dir, 'index.js') : join(dir, 'index.ts');

export interface Catalog {
  /** Services that can be connected. */
  providers: string[];
  /** Leading parts of nested names, such as `google`. */
  groups: string[];
}

export function catalog(): Catalog {
  const file = createRequire(import.meta.url).resolve(
    '@utdk/clients/registry.json',
  );
  const all = Object.keys(
    (JSON.parse(readFileSync(file, 'utf8')) as { providers: object }).providers,
  );
  const dist = dirname(file);
  const has = (p: string, f: string): boolean => existsSync(join(dist, p, f));
  const parents = new Set(
    all.filter((p) => p.includes('/')).map((p) => p.split('/')[0]!),
  );
  // `google` only groups others, and `github/vcs` only backs an interface.
  const providers = all.filter((p) => {
    if (has(p, 'manifest.json')) return true;
    if (parents.has(p)) return false;
    return has(p, 'package.json');
  });
  const groups = new Set(
    providers
      .filter((p) => p.includes('/'))
      .map((p) => deriveGlobalAlias(p.split('/')[0]!)),
  );
  return { providers, groups: [...groups].sort() };
}

/** What a provider's manifest says about connecting to it. */
export interface Declared {
  title: string;
  description: string;
  auth?: ProviderAuth;
  hostDefaults: Record<string, string>;
  /** The address template, when host parameters fill it. */
  baseUrl: string;
  readable: boolean;
}

/** Reads one manifest. Undefined for a hand-written adapter. */
export async function declared(
  provider: string,
): Promise<Declared | undefined> {
  const dir = join(
    dirname(
      createRequire(import.meta.url).resolve('@utdk/clients/registry.json'),
    ),
    provider,
  );
  const file = join(dir, 'manifest.json');
  if (!existsSync(file)) return undefined;
  const raw = await readFile(file, 'utf8');
  // The head comes before the tools, which can be megabytes.
  const cut = raw.indexOf(',\n"tools":');
  const m = JSON.parse(cut > 0 ? `${raw.slice(0, cut)}}` : raw) as {
    title?: string;
    description?: string;
    auth?: ProviderAuth;
  };
  let hostDefaults: Record<string, string> = {};
  let baseUrl = '';
  if (m.auth?.hostParams?.length) {
    const source = await readFile(sourceOf(dir), 'utf8');
    baseUrl = /"baseUrl":\s*"([^"]*)"/u.exec(raw.slice(0, cut > 0 ? cut : 65536))?.[1] ?? /"baseUrl":\s*"([^"]*)"/u.exec(source)?.[1] ?? '';
    const found = /"hostDefaults":\s*(\{[^}]*\})/u.exec(source)?.[1];
    if (found) hostDefaults = JSON.parse(found) as Record<string, string>;
  }
  return {
    title: m.title ?? '',
    description: m.description ?? '',
    ...(m.auth ? { auth: m.auth } : {}),
    hostDefaults,
    baseUrl,
    readable: /"effect":\s*"observation"/u.test(raw),
  };
}

/** Whether a provider's manifest declares OAuth. Reads only its head. */
export function signsIn(provider: string): boolean {
  const file = join(
    dirname(
      createRequire(import.meta.url).resolve('@utdk/clients/registry.json'),
    ),
    provider,
    'manifest.json',
  );
  if (!existsSync(file)) return false;
  const fd = openSync(file, 'r');
  const head = Buffer.alloc(64 * 1024);
  let text: string;
  try {
    text = head.toString('utf8', 0, readSync(fd, head));
  } finally {
    closeSync(fd);
  }
  const cut = text.indexOf(',\n"tools":');
  const raw = cut > 0 ? `${text.slice(0, cut)}}` : readFileSync(file, 'utf8');
  return Boolean((JSON.parse(raw) as { oauth?: unknown }).oauth);
}

export type Apps = Record<string, OAuthAppConfig>;

/** The app a provider signs in with. `google` covers `google/gmail`. */
export const appOf = (provider: string): string => provider.split('/')[0]!;

const PREFIX = 'REGISTRY_OAUTH_';
const RESERVED = new Set(['REGISTRY_OAUTH_REDIRECT_URI', 'REGISTRY_OAUTH_CLIENT_METADATA_URL']);
const SETTING =
  /^REGISTRY_OAUTH_([A-Z0-9_]+?)_(CLIENT_ID|CLIENT_SECRET|READ_SCOPES|SCOPES)$/u;
const keyOf = (name: string): string =>
  name.toUpperCase().replace(/[^A-Z0-9]/gu, '_');
const scopesIn = (v = ''): string[] | undefined => {
  const all = v.split(/[\s,]+/u).filter(Boolean);
  return all.length ? all : undefined;
};

/**
 * The apps this deployment provides, under the names Registry gives them.
 * `REGISTRY_OAUTH_GOOGLE_CLIENT_ID` serves every Google service and
 * `REGISTRY_OAUTH_GOOGLE_GMAIL_CLIENT_ID` only Gmail. A mistake throws and
 * names the setting, never its value.
 */
export function oauthAppsFromEnv(
  env: Record<string, string | undefined> = process.env,
): Apps {
  const given = new Map<string, Record<string, string>>();
  for (const [k, raw] of Object.entries(env)) {
    const v = raw?.trim();
    if (!k.startsWith(PREFIX) || !v || RESERVED.has(k)) continue;
    const m = SETTING.exec(k);
    if (!m)
      throw new Error(
        `${k} is not an OAuth setting. Use ${PREFIX}<SERVICE>_CLIENT_ID, _CLIENT_SECRET, _SCOPES, or _READ_SCOPES.`,
      );
    given.set(m[1]!, { ...given.get(m[1]!), [m[2]!]: v });
  }
  const apps: Apps = Object.create(null);
  if (!given.size) return apps;
  const { providers } = catalog();
  for (const [k, s] of given) {
    const at = `${PREFIX}${k}`;
    const one = providers.find((p) => keyOf(p) === k);
    const served = (
      one ? [one] : providers.filter((p) => keyOf(appOf(p)) === k)
    ).find(signsIn);
    if (!served) throw new Error(`${at}: no such service offers sign-in`);
    const clientId = s.CLIENT_ID;
    const clientSecret = s.CLIENT_SECRET;
    if (!clientId) throw new Error(`Set ${at}_CLIENT_ID`);
    if (!clientSecret) throw new Error(`Set ${at}_CLIENT_SECRET`);
    const scopes = scopesIn(s.SCOPES);
    // Permissions chosen here hold for read-only sign-ins too.
    const readScopes = scopesIn(s.READ_SCOPES) ?? scopes;
    if (readScopes && !one)
      throw new Error(
        `${at}: set scopes for each service, such as ${PREFIX}${keyOf(served)}_SCOPES`,
      );
    apps[one ?? appOf(served)] = {
      clientId,
      clientSecret,
      ...(scopes ? { scopes } : {}),
      ...(readScopes ? { readScopes } : {}),
    };
  }
  return apps;
}

/** The app for a provider: its own, or that of the nearest group. */
export function appFor(apps: Apps, provider: string): OAuthAppConfig | undefined {
  for (let key = provider; ; key = key.slice(0, key.lastIndexOf('/'))) {
    if (Object.hasOwn(apps, key)) return apps[key];
    if (!key.includes('/')) return undefined;
  }
}
