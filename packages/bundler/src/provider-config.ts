import { readFile } from "node:fs/promises";
import path from "node:path";
import { resolveRepoPath, splitProviderName } from "./provider.js";
import type { PaginationHint, ProviderAuth } from "@utdk/protocol";
import type { OAuthConfig } from "./oauth.js";

/**
 * Reviewed, per-provider corrections applied by the compiler.
 * Stored at `data/providers/<provider>.json`.
 */
export type ProviderConfig = {
  /** Upstream base URL. May contain `{hostParam}` placeholders. */
  baseUrl?: string;
  /** Defaults for `{hostParam}` placeholders in the base URL. */
  hostParams?: Record<string, string>;
  /** Host parameters a credential or profile must supply for a credentialed gateway call. */
  requiredHostParams?: string[];
  /** Headers sent on every request. */
  defaultHeaders?: Record<string, string>;
  auth?: Pick<ProviderAuth, "kind" | "fields">;
  /** Corrections to the OAuth flow read from the spec, or `false` to leave it out. */
  oauth?: OAuthConfig;
  /**
   * `operationId` (default) keeps the names derived from operation IDs.
   * `resource` groups operations by their path resource, e.g. `customers.list`.
   */
  grouping?: "operationId" | "resource";
  /** operationId or `METHOD /path` → dotted operation path. */
  operations?: Record<string, string>;
  /** operationIds or `METHOD /path` entries to leave out. */
  exclude?: string[];
  /**
   * operationIds or `METHOD /path` entries for GET operations that change
   * state or hand out access to do so. They are classified as actions.
   */
  actions?: string[];
  /** Spec path prefix → the prefix the host serves it under, for relocated endpoints. */
  pathPrefixes?: Record<string, string>;
  /** Path parameter names whose values span several segments, such as Google resource names. */
  multiSegmentParams?: string[];
  /** operationId or `METHOD /path` → the media type the API reads that request body as. */
  requestContentTypes?: Record<string, string>;
  /**
   * Translates a provider host parameter into the value an operation-level
   * server expects under the same name, keyed by that server's default value.
   * `{ site: { "navy.example.com": { "example.eu": "beige.example.eu" } } }`.
   */
  operationHostParams?: Record<string, Record<string, Record<string, string>>>;
  /** Top-level response fields the API returns as null even where the spec types them otherwise. */
  nullableOutputs?: string[];
  /** operationId or `*` → pagination hint. */
  pagination?: Record<string, PaginationHint>;
};

export function providerConfigPath(
  provider: string,
  root = resolveRepoPath("data", "providers")
): string {
  const segments = splitProviderName(provider);
  return path.join(root, ...segments.slice(0, -1), `${segments.at(-1)}.json`);
}

export async function loadProviderConfig(provider: string, root?: string): Promise<ProviderConfig> {
  const file = providerConfigPath(provider, root);
  let raw: string;
  try {
    raw = await readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
  try {
    return JSON.parse(raw) as ProviderConfig;
  } catch (error) {
    throw new Error(`Invalid provider config ${file}: ${(error as Error).message}`);
  }
}
