import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { PipedriveClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.pipedrive.com/v1",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "apiToken",
        "label": "api_token",
        "in": "query",
        "name": "api_token"
      }
    ]
  }
};

export function createPipedriveClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<PipedriveClient> {
  return createClient<PipedriveClient>({
    ...options,
    name: "pipedrive",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createPipedriveClient());

export default createProviderModule({
  name: "pipedrive",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
