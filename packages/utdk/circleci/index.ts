import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { CircleciClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://circleci.com/api/v2",
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "circleToken",
        "label": "Circle-Token",
        "in": "header",
        "name": "Circle-Token"
      }
    ]
  }
};

export function createCircleciClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<CircleciClient> {
  return createClient<CircleciClient>({
    ...options,
    name: "circleci",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createCircleciClient());

export default createProviderModule({
  name: "circleci",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
