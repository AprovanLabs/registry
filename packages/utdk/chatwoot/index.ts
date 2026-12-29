import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { ChatwootClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://app.chatwoot.com",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "apiAccessToken",
        "label": "api_access_token",
        "in": "header",
        "name": "api_access_token"
      }
    ]
  }
};

export function createChatwootClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<ChatwootClient> {
  return createClient<ChatwootClient>({
    ...options,
    name: "chatwoot",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createChatwootClient());

export default createProviderModule({
  name: "chatwoot",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
