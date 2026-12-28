import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { TelegramClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.telegram.org/bot{token}",
  "hostDefaults": {
    "token": "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
  },
  "auth": {
    "kind": "api_key",
    "fields": [
      {
        "id": "token",
        "label": "Bot token",
        "in": "path",
        "name": "token"
      }
    ]
  }
};

export function createTelegramClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<TelegramClient> {
  return createClient<TelegramClient>({
    ...options,
    name: "telegram",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createTelegramClient());

export default createProviderModule({
  name: "telegram",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
