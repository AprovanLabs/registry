import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { BrevoClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.brevo.com/v3",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "apiKey",
        "label": "api-key",
        "in": "header",
        "name": "api-key"
      }
    ]
  }
};

export function createBrevoClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<BrevoClient> {
  return createClient<BrevoClient>({
    ...options,
    name: "brevo",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createBrevoClient());

export default createProviderModule({
  name: "brevo",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
