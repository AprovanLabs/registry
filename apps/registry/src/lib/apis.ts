import type { ApiCardData, OperationIndex } from "@/lib/browse";
import { brandIcon } from "@/lib/brand-icons";
import { getProviderImplementsIndex } from "@/lib/contracts";
import { verificationFor } from "@/lib/verification-report";
import { getRegistryCatalog, type RegistryEntry } from "@/lib/registry";

/** Every browsable API: generated providers and contract adapters that expose operations. */
let apisPromise: Promise<ApiCardData[]> | undefined;
export function getApis(): Promise<ApiCardData[]> {
  apisPromise ??= buildApis();
  return apisPromise;
}

async function buildApis(): Promise<ApiCardData[]> {
  const [catalog, implementsIndex] = await Promise.all([
    getRegistryCatalog(),
    getProviderImplementsIndex(),
  ]);
  const apis: ApiCardData[] = [];
  for (const entry of catalog.entries) {
    if (entry.kind !== "provider" || !hasApiPage(entry)) continue;
    const interfaces = [
      ...new Set(
        (implementsIndex.get(entry.providerPath) ?? [])
          .filter((row) => row.entry.available)
          .map((row) => row.contractId)
      ),
    ];
    const operations = entry.api.toolCount;
    if (!operations) continue;
    apis.push({
      id: entry.providerPath,
      name: entry.api.name,
      summary: entry.api.summary,
      category: entry.api.category,
      operations,
      auth: entry.api.authKind,
      status: verificationFor(entry.providerPath).status,
      guides: entry.api.guides.length,
      icon: brandIcon(entry.providerPath),
      interfaces,
    });
  }
  return apis.sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export const hasApiPage = (entry: RegistryEntry) => entry.providerPath !== "common";

export async function getApiEntries(): Promise<RegistryEntry[]> {
  const catalog = await getRegistryCatalog();
  return catalog.entries.filter(hasApiPage);
}

export function operationIndex(entries: RegistryEntry[]): OperationIndex {
  return entries
    .filter((entry) => entry.api.groups.length)
    .map((entry) => {
      const summaries = new Map(entry.api.operations);
      return {
        id: entry.providerPath,
        groups: entry.api.groups.map((group) => [
          group.slug.slice("reference/".length),
          group.operations.map((operation): [string, string] => [
            operation,
            summaries.get(operation) ?? "",
          ]),
        ]),
      };
    });
}

export const FEATURED = [
  "github",
  "figma",
  "stripe",
  "slack",
  "openai",
  "google/calendar",
  "notion",
  "hubspot",
];
