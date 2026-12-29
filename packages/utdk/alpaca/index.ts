import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { AlpacaClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://paper-api.alpaca.markets",
  "auth": {
    "kind": "fields",
    "fields": [
      {
        "id": "apcaApiKeyId",
        "label": "APCA-API-KEY-ID",
        "in": "header",
        "name": "APCA-API-KEY-ID"
      },
      {
        "id": "apcaApiSecretKey",
        "label": "APCA-API-SECRET-KEY",
        "in": "header",
        "name": "APCA-API-SECRET-KEY"
      }
    ]
  }
};

export function createAlpacaClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<AlpacaClient> {
  return createClient<AlpacaClient>({
    ...options,
    name: "alpaca",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createAlpacaClient());

export default createProviderModule({
  name: "alpaca",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
