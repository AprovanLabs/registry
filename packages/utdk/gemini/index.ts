import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { GeminiClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://generativelanguage.googleapis.com",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xGoogApiKey",
        "label": "x-goog-api-key",
        "in": "header",
        "name": "x-goog-api-key"
      }
    ]
  }
};

export function createGeminiClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<GeminiClient> {
  return createClient<GeminiClient>({
    ...options,
    name: "gemini",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createGeminiClient());

export default createProviderModule({
  name: "gemini",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
