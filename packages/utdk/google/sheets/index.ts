import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../../client.js";
import { createClient, createLazyClient, createProviderModule } from "../../client.js";
import type { GoogleSheetsClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://sheets.googleapis.com",
  "auth": {
    "kind": "oauth2",
    "fields": [
      {
        "id": "token",
        "label": "Token",
        "in": "header",
        "name": "Authorization",
        "prefix": "Bearer "
      }
    ]
  }
};

export function createGoogleSheetsClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<GoogleSheetsClient> {
  return createClient<GoogleSheetsClient>({
    ...options,
    name: "google/sheets",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createGoogleSheetsClient());

export default createProviderModule({
  name: "google/sheets",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
