import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { TailscaleClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.tailscale.com/api/v2",
  "auth": {
    "kind": "bearer",
    "fields": [
      {
        "id": "token",
        "label": "Token",
        "in": "header",
        "name": "Authorization",
        "prefix": "Bearer "
      }
    ]
  }
};

export function createTailscaleClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<TailscaleClient> {
  return createClient<TailscaleClient>({
    ...options,
    name: "tailscale",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createTailscaleClient());

export default createProviderModule({
  name: "tailscale",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
