import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { ApolloClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.apollo.io/api/v1",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xApiKey",
        "label": "x-api-key",
        "in": "header",
        "name": "x-api-key"
      }
    ]
  }
};

export function createApolloClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<ApolloClient> {
  return createClient<ApolloClient>({
    ...options,
    name: "apollo",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createApolloClient());

export default createProviderModule({
  name: "apollo",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
