import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { FrankfurterClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.frankfurter.dev/v2",
  "auth": {
    "kind": "none",
    "fields": []
  }
};

export function createFrankfurterClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<FrankfurterClient> {
  return createClient<FrankfurterClient>({
    ...options,
    name: "frankfurter",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createFrankfurterClient());

export default createProviderModule({
  name: "frankfurter",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
