import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { ZendeskClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://{subdomain}.zendesk.com/api/v2",
  "hostDefaults": {
    "subdomain": "example"
  },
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
    ],
    "hostParams": [
      "subdomain"
    ],
    "requiredHostParams": [
      "subdomain"
    ]
  }
};

export function createZendeskClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<ZendeskClient> {
  return createClient<ZendeskClient>({
    ...options,
    name: "zendesk",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createZendeskClient());

export default createProviderModule({
  name: "zendesk",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
