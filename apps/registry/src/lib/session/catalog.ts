/** Catalog-only session: no server and no sign-in. It reads no storage and makes no requests. */
import type { CatalogSession } from "./types";

const CATALOG_SESSION: CatalogSession = {
  state: { status: "unavailable" },
  signIn: async () => {},
  signOut: () => {},
  retry: () => {},
};

export function useCatalogOnlySession(): CatalogSession {
  return CATALOG_SESSION;
}
