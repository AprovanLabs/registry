import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { LangfuseClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://cloud.langfuse.com",
  "auth": {
    "kind": "basic",
    "fields": [
      {
        "id": "username",
        "label": "Username",
        "in": "header",
        "name": "Authorization",
        "prefix": "Basic "
      },
      {
        "id": "password",
        "label": "Password",
        "in": "header",
        "name": "Authorization",
        "prefix": "Basic "
      }
    ]
  }
};

export function createLangfuseClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<LangfuseClient> {
  return createClient<LangfuseClient>({
    ...options,
    name: "langfuse",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createLangfuseClient());

export default createProviderModule({
  name: "langfuse",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
