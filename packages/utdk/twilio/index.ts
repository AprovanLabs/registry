import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { TwilioClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.twilio.com",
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

export function createTwilioClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<TwilioClient> {
  return createClient<TwilioClient>({
    ...options,
    name: "twilio",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createTwilioClient());

export default createProviderModule({
  name: "twilio",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
