import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { CoingeckoClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.coingecko.com/api/v3",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xCgDemoApiKey",
        "label": "x-cg-demo-api-key",
        "in": "header",
        "name": "x-cg-demo-api-key"
      }
    ]
  }
};

export function createCoingeckoClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<CoingeckoClient> {
  return createClient<CoingeckoClient>({
    ...options,
    name: "coingecko",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createCoingeckoClient());

export default createProviderModule({
  name: "coingecko",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
