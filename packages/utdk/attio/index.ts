import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { AttioClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.attio.com",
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

export function createAttioClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<AttioClient> {
  return createClient<AttioClient>({
    ...options,
    name: "attio",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createAttioClient());

export default createProviderModule({
  name: "attio",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
