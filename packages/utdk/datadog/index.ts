import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { DatadogClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://{subdomain}.{site}",
  "hostDefaults": {
    "subdomain": "api",
    "site": "datadoghq.com"
  },
  "auth": {
    "kind": "fields",
    "fields": [
      {
        "id": "ddApiKey",
        "label": "DD-API-KEY",
        "in": "header",
        "name": "DD-API-KEY"
      },
      {
        "id": "ddApplicationKey",
        "label": "DD-APPLICATION-KEY",
        "in": "header",
        "name": "DD-APPLICATION-KEY"
      },
      {
        "id": "authorization",
        "label": "Authorization",
        "in": "header",
        "name": "Authorization",
        "prefix": "Bearer ",
        "optional": true
      }
    ],
    "hostParams": [
      "subdomain",
      "site"
    ]
  }
};

export function createDatadogClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<DatadogClient> {
  return createClient<DatadogClient>({
    ...options,
    name: "datadog",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createDatadogClient());

export default createProviderModule({
  name: "datadog",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
