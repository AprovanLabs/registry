import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { TrelloClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.trello.com/1",
  "auth": {
    "kind": "fields",
    "fields": [
      {
        "id": "key",
        "label": "key",
        "in": "query",
        "name": "key"
      },
      {
        "id": "token",
        "label": "token",
        "in": "query",
        "name": "token"
      }
    ]
  }
};

export function createTrelloClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<TrelloClient> {
  return createClient<TrelloClient>({
    ...options,
    name: "trello",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createTrelloClient());

export default createProviderModule({
  name: "trello",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
