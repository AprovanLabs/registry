import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { OpenrouteserviceClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.openrouteservice.org",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "authorization",
        "label": "Authorization",
        "in": "header",
        "name": "Authorization"
      }
    ]
  }
};

export function createOpenrouteserviceClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<OpenrouteserviceClient> {
  return createClient<OpenrouteserviceClient>({
    ...options,
    name: "openrouteservice",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createOpenrouteserviceClient());

export default createProviderModule({
  name: "openrouteservice",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
