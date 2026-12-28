import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { FigmaClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.figma.com",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "xFigmaToken",
        "label": "X-Figma-Token",
        "in": "header",
        "name": "X-Figma-Token"
      }
    ]
  }
};

export function createFigmaClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<FigmaClient> {
  return createClient<FigmaClient>({
    ...options,
    name: "figma",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createFigmaClient());

export default createProviderModule({
  name: "figma",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
