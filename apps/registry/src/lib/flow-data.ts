/** Build-time sources for verification status, connections, and try-it feeds. */
import path from "node:path";
import { callRank, cleanText, requiredKeys, titleize } from "@utdk/docs";
import { loadBindingOptions } from "@utdk/docs/node";
import { buildProviderAliasMap, deriveGlobalAlias, nestedToolsPaths } from "@utdk/protocol";
import { getApiEntries } from "@/lib/apis";
import { brandIcon } from "@/lib/brand-icons";
import type { ProviderAuthInfo } from "@/lib/catalog";
import { getContracts } from "@/lib/contracts";
import type { Connection, ConnectionIndex, ToolFeed, TryTool } from "@/lib/flows";
import { PUBLIC_EXAMPLES } from "@/lib/credential-free";
import { loadProviderOperations } from "@/lib/openapi";
import { workspaceRoot, type RegistryEntry } from "@/lib/registry";

import { operationVerification } from "@/lib/verification-report";

export const isTryable = (entry: RegistryEntry) =>
  Boolean(entry.tools && !entry.tools.adapter && entry.tools.manifest.tools.length);

const BEARER: ProviderAuthInfo = {
  methods: ["bearer_token"],
  declared: true,
  apiKeyHeader: null,
  oauth: null,
};

const readable = (text: string, limit: number) => {
  const plain = cleanText(text.split(/\n\s*>/u)[0])
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/[*`]/gu, "")
    .replace(/&lt;/gu, "<")
    .replace(/&amp;/gu, "&")
    .replace(/\s+/gu, " ")
    .trim();
  return plain.length > limit ? `${plain.slice(0, limit - 1).trimEnd()}…` : plain;
};

let indexPromise: Promise<ConnectionIndex> | undefined;
export function getConnectionIndex(): Promise<ConnectionIndex> {
  indexPromise ??= buildIndex();
  return indexPromise;
}

async function buildIndex(): Promise<ConnectionIndex> {
  const [entries, contracts] = await Promise.all([getApiEntries(), getContracts()]);
  const chat = new Set(
    contracts.flatMap((c) =>
      c.compatSource === "chat-provider-registry"
        ? c.compat.filter((e) => e.baseUrl).map((e) => e.provider)
        : []
    )
  );
  const connections = new Map<string, Connection>();
  for (const entry of entries) {
    if (entry.kind !== "provider" || !entry.tools) continue;
    const { manifest, adapter, hostDefaults } = entry.tools;
    const id = entry.providerPath;
    connections.set(id, {
      id,
      page: id,
      alias: deriveGlobalAlias(id),
      name: entry.api.name,
      summary: entry.api.summary,
      icon: brandIcon(id),
      auth: manifest.auth ?? null,
      baseUrl: manifest.baseUrl ?? null,
      hostDefaults: Object.fromEntries(
        Object.entries(hostDefaults).filter(([key]) => manifest.auth?.hostParams?.includes(key))
      ),
      legacyAuth: adapter ? BEARER : entry.auth,
      hint: adapter?.credential ? adapter.credential.replace(/`/gu, "") : null,
      tryable: isTryable(entry),
      chat: chat.has(id),
    });
  }
  for (const contract of contracts) {
    if (contract.compatSource !== "chat-provider-registry") continue;
    for (const compat of contract.compat) {
      if (!compat.available || compat.host || compat.credentialless || !compat.baseUrl) continue;
      if (connections.has(compat.provider)) continue;
      connections.set(compat.provider, {
        id: compat.provider,
        page: null,
        alias: deriveGlobalAlias(compat.provider),
        name: compat.label || titleize(compat.provider),
        summary: "Chat models through the OpenAI-compatible API.",
        icon: brandIcon(compat.provider),
        auth: null,
        baseUrl: compat.baseUrl,
        hostDefaults: {},
        legacyAuth: BEARER,
        hint: null,
        tryable: false,
        chat: true,
      });
    }
  }
  const clientsDist = path.join(workspaceRoot, "packages", "utdk", "dist");
  const bindingOptions = new Map<string, string[]>();
  await Promise.all(
    contracts
      .flatMap((contract) => contract.compat)
      .filter((compat) => compat.available && !compat.host)
      .map(async ({ module }) =>
        bindingOptions.set(module, await loadBindingOptions(clientsDist, module))
      )
  );
  const index: ConnectionIndex = {
    connections: [...connections.values()].sort((a, b) => a.name.localeCompare(b.name, "en")),
    interfaces: contracts.map((contract) => ({
      id: contract.id,
      alias: deriveGlobalAlias(contract.id),
      label: contract.label,
      providers: contract.compat
        .filter((compat) => compat.available)
        .map((compat) => ({
          id: compat.provider,
          label: compat.label || compat.provider,
          credentialless: Boolean(compat.credentialless),
          host: Boolean(compat.host),
          options: bindingOptions.get(compat.module) ?? [],
        })),
    })),
  };
  const all = [...index.connections, ...index.interfaces];
  const nested = nestedToolsPaths(buildProviderAliasMap(all.map((n) => n.id)));
  const pathOf = new Map([...nested].map(([tools, id]) => [id, tools]));
  for (const n of all) n.alias = pathOf.get(n.id) ?? n.alias;
  return index;
}

export async function getToolFeed(id: string): Promise<ToolFeed | undefined> {
  const connection = (await getConnectionIndex()).connections.find((c) => c.id === id);
  const entry = (await getApiEntries()).find((e) => e.providerPath === id);
  if (!connection?.tryable || !entry?.tools) return undefined;
  const { manifest, examples } = entry.tools;
  const operations = entry.operations.length ? await loadProviderOperations(id) : [];
  const http = new Map(
    operations.map((op) => [op.sdkPath, `${op.httpMethod.toUpperCase()} ${op.httpPath}`])
  );
  const verified = operationVerification(id);
  const curatedFirst = entry.api.example;
  // A public read with real arguments comes first, so visitors without an account can run it.
  const first = PUBLIC_EXAMPLES[id] ?? curatedFirst;

  const tools = manifest.tools.map((tool): TryTool => {
    const { namespace: _namespace, outputSchema: _output, ...descriptor } = tool;
    const curated = examples.get(tool.operation);
    const summary =
      readable(curated?.summary || tool.summary || tool.operation, 200) || tool.operation;
    const description = tool.description ? readable(tool.description, 400) : "";
    const { description: _raw, ...rest } = descriptor;
    const route = http.get(tool.operation);
    const verification = verified[tool.operation];
    const example =
      first?.operation === tool.operation
        ? first.args
        : curatedFirst?.operation === tool.operation
          ? curatedFirst.args
          : curated?.args;
    return {
      ...rest,
      summary,
      ...(description && !summary.includes(description.replace(/\W+$/u, ""))
        ? { description }
        : {}),
      ...(route ? { http: route } : {}),
      ...(example && Object.keys(example).length ? { example } : {}),
      ...(verification ? { verification } : {}),
    };
  });

  const known = new Set(tools.map((tool) => tool.operation));
  const groups = entry.api.groups.map((group) => ({
    title: group.title,
    operations: group.operations,
  }));
  // Prefer calls about the caller or the account, which most credentials can make.
  const rank = (t: (typeof manifest.tools)[number]) =>
    callRank(t) -
    (/^(get|list|retrieve)?(me|self|current|whoami|account|models|authTest|viewer)/iu.test(
      t.operation
    )
      ? 1
      : 0) +
    (/admin/iu.test(t.operation) ? 1 : 0);
  const ranked = [...manifest.tools].sort((a, b) => rank(a) - rank(b));
  const proven =
    entry.docsGenerated || PUBLIC_EXAMPLES[id]
      ? undefined
      : ranked.find(
          (t) => verified[t.operation] === "live-verified" && !requiredKeys(t.inputSchema).length
        );
  return {
    connection,
    defaultOperation:
      proven?.operation ??
      (first && (entry.docsGenerated || PUBLIC_EXAMPLES[id]) && known.has(first.operation)
        ? first.operation
        : ranked[0]!.operation),
    groups: groups.length ? groups : [{ title: "Operations", operations: [...known] }],
    tools,
  };
}
