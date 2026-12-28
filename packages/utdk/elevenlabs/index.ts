import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { ElevenlabsClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.elevenlabs.io",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xiApiKey",
        "label": "xi-api-key",
        "in": "header",
        "name": "xi-api-key"
      }
    ]
  }
};

export function createElevenlabsClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<ElevenlabsClient> {
  return createClient<ElevenlabsClient>({
    ...options,
    name: "elevenlabs",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createElevenlabsClient());

export default createProviderModule({
  name: "elevenlabs",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
