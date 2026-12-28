/**
 * Startup wiring for provider API-version metadata (graphql-schema-surface
 * §5), read from the metadata shipped with this package.
 */

import { buildProviderVersioningLookup, type GetProviderVersioning } from "../profiles/versioning.js";
import { PROVIDER_METADATA } from "./provider-metadata.js";

let cached: GetProviderVersioning | undefined;

/** Build the lookup over the shipped version metadata once and cache it. */
export async function loadProviderVersioning(): Promise<GetProviderVersioning> {
  cached ??= buildProviderVersioningLookup(PROVIDER_METADATA);
  return cached;
}
