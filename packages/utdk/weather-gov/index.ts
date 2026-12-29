import { readFile } from "node:fs/promises";
import type * as protocol from "@utdk/protocol";
import type * as runtime from "../client.js";
import { createClient, createLazyClient, createProviderModule } from "../client.js";
import type { WeatherGovClient } from "./types/index.js";
import { toolMetadata } from "./metadata.js";

export * from "./types/index.js";

const transport: runtime.ProviderTransport = {
  "baseUrl": "https://api.weather.gov",
  "auth": {
    "kind": "none",
    "fields": [],
    "defaultHeaders": {
      "User-Agent": "utdk-registry/1.0 (API catalog client)"
    }
  }
};

export function createWeatherGovClient(
  options: Omit<runtime.CreateClientOptions, "name" | "openApiDocument" | "toolMetadata" | "transport"> = {},
): Promise<WeatherGovClient> {
  return createClient<WeatherGovClient>({
    ...options,
    name: "weather-gov",
    transport,
    toolMetadata,
  });
}

const defaultClient = createLazyClient(() => createWeatherGovClient());

export default createProviderModule({
  name: "weather-gov",
  transport,
  toolMetadata,
  legacyClient: defaultClient,
  // Read from disk rather than imported, so the manifest is not pinned in
  // Node's module registry for the lifetime of the process.
  loadManifest: async () =>
    JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as protocol.ProviderManifest,
});
