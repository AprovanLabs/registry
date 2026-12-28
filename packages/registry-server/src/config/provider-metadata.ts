/**
 * Platform-OAuth and API-version metadata shipped inside this package.
 *
 * These entries mirror the same fields in the repository's
 * `data/registry.json`, and a test keeps the two in step. The server never
 * reads that file at runtime.
 */

export interface ProviderMetadata {
  name: string;
  platformApp?: boolean;
  apiVersions?: string[];
  defaultVersion?: string;
  versionedBaseUrl?: string;
}

export const PROVIDER_METADATA: readonly ProviderMetadata[] = [
  { name: "github", platformApp: true },
  { name: "slack", platformApp: true },
];
