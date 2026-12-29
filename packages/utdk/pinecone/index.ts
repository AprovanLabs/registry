import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { PineconeClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.pinecone.io",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "apiKey",
        "label": "Api-Key",
        "in": "header",
        "name": "Api-Key"
      }
    ],
    "defaultHeaders": {
      "X-Pinecone-Api-Version": "2026-10"
    }
  }
};

export function createPineconeClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<PineconeClient> {
  return createClient<PineconeClient>({
    ...options,
    name: "pinecone",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createPineconeClient());

export default createProviderModule({
  name: "pinecone",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
