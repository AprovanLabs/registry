import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { AnthropicClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.anthropic.com",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xApiKey",
        "label": "x-api-key",
        "in": "header",
        "name": "x-api-key"
      }
    ],
    "defaultHeaders": {
      "anthropic-version": "2023-06-01"
    }
  }
};

export function createAnthropicClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<AnthropicClient> {
  return createClient<AnthropicClient>({
    ...options,
    name: "anthropic",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createAnthropicClient());

export default createProviderModule({
  name: "anthropic",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
