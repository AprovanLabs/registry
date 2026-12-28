import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { PetstoreClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://petstore3.swagger.io/api/v3",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "apiKey",
        "label": "api_key",
        "in": "header",
        "name": "api_key"
      }
    ]
  }
};

export function createPetstoreClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<PetstoreClient> {
  return createClient<PetstoreClient>({
    ...options,
    name: "petstore",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createPetstoreClient());

export default createProviderModule({
  name: "petstore",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
