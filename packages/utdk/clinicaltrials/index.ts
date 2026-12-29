import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { ClinicaltrialsClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://clinicaltrials.gov/api/v2",
  "auth": {
    "kind": "none",
    "fields": []
  }
};

export function createClinicaltrialsClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<ClinicaltrialsClient> {
  return createClient<ClinicaltrialsClient>({
    ...options,
    name: "clinicaltrials",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createClinicaltrialsClient());

export default createProviderModule({
  name: "clinicaltrials",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
