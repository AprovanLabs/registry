import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { LinearClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.linear.app",
  "auth": {
    "kind": "bearer",
    "fields": [
      {
        "id": "token",
        "label": "Personal API key or OAuth access token",
        "in": "header",
        "name": "Authorization",
        "prefix": "Bearer ",
        "omitPrefixFor": [
          "lin_api_"
        ]
      }
    ]
  }
};

export function createLinearClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<LinearClient> {
  return createClient<LinearClient>({
    ...options,
    name: "linear",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createLinearClient());

export default createProviderModule({
  name: "linear",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
