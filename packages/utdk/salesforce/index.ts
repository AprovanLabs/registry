import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { SalesforceClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://{instance}.salesforce.com/services/data/v58.0",
  "hostDefaults": {
    "instance": "your-instance"
  },
  "auth": {
    "kind": "oauth2",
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
      "instance"
    ],
    "requiredHostParams": [
      "instance"
    ]
  }
};

export function createSalesforceClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<SalesforceClient> {
  return createClient<SalesforceClient>({
    ...options,
    name: "salesforce",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createSalesforceClient());

export default createProviderModule({
  name: "salesforce",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
