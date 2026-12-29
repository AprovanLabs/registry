import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  summarize,
  type AdapterDeclaration,
  type ClaimsIndex,
  type ProviderManifest,
  type ToolDescriptor,
} from "@utdk/protocol";
import type { ContractBinding, DocsContext } from "./render.js";

type Compat = {
  interface: { id: string; label: string; description?: string };
  compatSource?: string;
  compat?: Array<{
    provider: string;
    module: string;
    host?: boolean;
    unavailable?: string;
    credentialless?: boolean;
  }>;
};

export type ContractIndex = Map<string, ContractBinding[]>;

const importBuilt = async (file: string): Promise<Record<string, any> | undefined> =>
  existsSync(file) ? import(/* @vite-ignore */ pathToFileURL(file).href) : undefined;

/** Contract implementations per provider, from each contract's compat.json. */
export async function loadContractIndex(contractsRoot: string): Promise<ContractIndex> {
  const index: ContractIndex = new Map();
  if (!existsSync(contractsRoot)) return index;
  for (const dir of readdirSync(contractsRoot).sort()) {
    const file = path.join(contractsRoot, dir, "compat.json");
    if (!existsSync(file)) continue;
    const compat = JSON.parse(readFileSync(file, "utf8")) as Compat;
    let providers = (compat.compat ?? [])
      .filter((entry) => !entry.host && entry.unavailable === undefined && !entry.credentialless)
      .map((entry) => entry.provider);
    if (compat.compatSource === "chat-provider-registry") {
      const chat = await importBuilt(path.join(contractsRoot, dir, "dist", "providers.js"));
      providers = (chat?.listChatProviders?.() ?? []).map(
        (provider: { id: string }) => provider.id
      );
    }
    for (const provider of new Set(providers)) {
      index.set(provider, [
        ...(index.get(provider) ?? []),
        { id: compat.interface.id, label: compat.interface.label },
      ]);
    }
  }
  return index;
}

export function contractContext(index: ContractIndex, namespace: string): DocsContext {
  const contracts = index.get(namespace);
  return contracts ? { contracts } : {};
}

/** Profile options an adapter module declares, including adapters inside a native provider. */
export async function loadBindingOptions(clientsDist: string, module: string): Promise<string[]> {
  const built = await importBuilt(path.join(clientsDist, ...module.split("/"), "index.js"));
  const adapter = built?.adapter as AdapterDeclaration | undefined;
  return [...(adapter?.bindingOptions ?? [])];
}

/** Documentation inputs for a hand-written adapter, read from its built module. */
export async function loadAdapterDocs(
  clientsDist: string,
  module: string,
  manifest: {
    utdk?: { provider?: string; handwritten?: boolean; interface?: string; auth?: unknown };
    description?: string;
  },
  contracts: ContractIndex,
  title: string
): Promise<{ manifest: ProviderManifest; context: DocsContext } | undefined> {
  const utdk = manifest.utdk;
  if (!utdk?.handwritten) return undefined;
  const built = await importBuilt(path.join(clientsDist, ...module.split("/"), "index.js"));
  const tools = built?.tools as ToolDescriptor[] | undefined;
  if (!Array.isArray(tools) || !tools.length) return undefined;
  const provider = utdk.provider ?? module;
  // Adapters are called through the contract namespace their profile binds.
  const namespace = utdk.interface ?? provider;
  const adapter = built?.adapter as AdapterDeclaration | undefined;
  const auth = utdk.auth as { schemes?: Array<{ description?: string }> } | undefined;
  const credential = auth?.schemes
    ?.map((scheme) => scheme.description)
    .filter(Boolean)
    .join(" ");
  return {
    manifest: {
      protocolVersion: 1,
      namespace,
      title,
      ...(manifest.description ? { description: summarize(manifest.description) } : {}),
      tools: tools.map((tool) => ({ ...tool, namespace })),
    },
    context: {
      contracts: contracts.get(provider) ?? [],
      adapter: {
        provider,
        ...(credential ? { credential } : {}),
        bindingOptions: adapter?.bindingOptions ?? [],
      },
    },
  };
}

function readIndex(clientsRoot: string, module: string): ClaimsIndex | undefined {
  const file = path.join(clientsRoot, ...module.split("/"), "spec", "claims.index.json");
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as ClaimsIndex) : undefined;
}

/** Generated claims of a module, or with `adapters` those of the adapters nested inside it. */
export function loadClaims(clientsRoot: string, module: string): ClaimsIndex | undefined;
export function loadClaims(clientsRoot: string, module: string, adapters: true): Pick<DocsContext, "adapterClaims">;
export function loadClaims(clientsRoot: string, module: string, adapters?: true) {
  if (!adapters) return readIndex(clientsRoot, module);
  const dir = path.join(clientsRoot, ...module.split("/"));
  if (!existsSync(dir)) return {};
  const adapterClaims = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !existsSync(path.join(dir, entry.name, "manifest.json")))
    .map((entry) => ({ contract: entry.name, operations: readIndex(clientsRoot, `${module}/${entry.name}`)?.operations }))
    .filter((one): one is NonNullable<DocsContext["adapterClaims"]>[number] => one.operations !== undefined)
    .sort((a, b) => a.contract.localeCompare(b.contract));
  return adapterClaims.length ? { adapterClaims } : {};
}
