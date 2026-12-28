import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { PlaidClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://production.plaid.com",
  "auth": {
    "kind": "fields",
    "fields": [
      {
        "id": "clientId",
        "label": "Client ID",
        "in": "header",
        "name": "PLAID-CLIENT-ID"
      },
      {
        "id": "secret",
        "label": "Secret",
        "in": "header",
        "name": "PLAID-SECRET"
      }
    ]
  }
};

export function createPlaidClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<PlaidClient> {
  return createClient<PlaidClient>({
    ...options,
    name: "plaid",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createPlaidClient());

export default createProviderModule({
  name: "plaid",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
