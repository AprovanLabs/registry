import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  getRegistryProviders,
  toClientFactoryName,
  type ProviderModule,
} from "@aprovan/registry-server";
import {
  isProviderDefinition,
  type ProviderDefinition,
  type ProviderManifest,
  type ToolDescriptor,
} from "@utdk/protocol";

/** Walk up to the repository root, from either `src/` or `dist/src/`. */
function findRepoRoot(): string {
  let dir = dirname(fileURLToPath(import.meta.url));
  while (!existsSync(join(dir, "pnpm-workspace.yaml"))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error("Could not find the repository root");
    dir = parent;
  }
  return dir;
}

export const REPO_ROOT = findRepoRoot();
export const PACKAGE_ROOT = join(REPO_ROOT, "packages", "utdk-e2e");
export const CLIENTS_ROOT = join(REPO_ROOT, "packages", "utdk");
export const REPORT_PATH = join(REPO_ROOT, "data", "verification.json");

export interface ParameterEncoding {
  style?: string;
  explode?: boolean;
  contentType?: string;
  multiSegment?: boolean;
}

/** The runtime facts a generated provider compiles each operation into. */
export interface OperationMetadata {
  accessPath: string[];
  bodyKind: "none" | "properties" | "raw";
  bodyPropertyKeys: string[];
  contentType?: string;
  headerParameterKeys: string[];
  method: string;
  routeTemplate: string;
  pathParameterKeys: string[];
  queryParameterKeys: string[];
  cookieParameterKeys?: string[];
  argumentNames?: Record<string, string>;
  encodings?: Record<string, ParameterEncoding>;
  bodyEncodings?: Record<string, ParameterEncoding>;
  graphql?: { query: string; field: string };
  baseUrl?: string;
  hostParamValues?: Record<string, Record<string, string>>;
  headerDefaults?: Record<string, string>;
}

interface ProviderBase {
  id: string;
  module: ProviderModule;
  tools: ToolDescriptor[];
}

export interface GeneratedProvider extends ProviderBase {
  kind: "generated";
  definition: ProviderDefinition;
  manifest: ProviderManifest;
  operations: Map<string, OperationMetadata>;
  specPath: string;
  /** A signed JSON RPC API (AWS): no OpenAPI document and no per-operation metadata. */
  rpc?: boolean;
}

export interface AdapterProvider extends ProviderBase {
  kind: "adapter";
  factoryName: string;
}

export interface SuiteProvider extends ProviderBase {
  kind: "suite";
  children: string[];
}

export type CatalogProvider = GeneratedProvider | AdapterProvider | SuiteProvider;

export const argName = (meta: OperationMetadata, location: string, key: string): string =>
  meta.argumentNames?.[`${location}:${key}`] ?? key;

export function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(file, "utf8")) as T;
}

export async function loadProvider(
  id: string,
  ids: readonly string[] = getRegistryProviders()
): Promise<CatalogProvider> {
  const dir = join(CLIENTS_ROOT, "dist", id);
  if (!existsSync(join(dir, "index.js")))
    throw new Error(`${id} is not built; run pnpm build first`);
  const module = (await import(
    /* @vite-ignore */ pathToFileURL(join(dir, "index.js")).href
  )) as ProviderModule;
  const definition = module["default"];
  if (isProviderDefinition(definition)) {
    const manifest = await definition.manifest();
    const rpc = Boolean(manifest.auth?.fields.some((field) => field.in === "signature"));
    const { toolMetadata } = rpc
      ? { toolMetadata: {} }
      : ((await import(/* @vite-ignore */ pathToFileURL(join(dir, "metadata.js")).href)) as {
          toolMetadata: Record<string, OperationMetadata>;
        });
    const operations = new Map(
      Object.values(toolMetadata).map((meta) => [meta.accessPath.join("."), meta])
    );
    return {
      id,
      kind: "generated",
      module,
      definition,
      manifest,
      tools: manifest.tools,
      operations,
      specPath: resolve(CLIENTS_ROOT, id, "openapi.json"),
      ...(rpc ? { rpc } : {}),
    };
  }
  const factoryName = toClientFactoryName(id);
  if (typeof module[factoryName] === "function") {
    const tools = Array.isArray(module["tools"]) ? (module["tools"] as ToolDescriptor[]) : [];
    return {
      id,
      kind: "adapter",
      module,
      factoryName,
      tools: tools.map((tool) => ({ ...tool, namespace: id })),
    };
  }
  return {
    id,
    kind: "suite",
    module,
    tools: [],
    children: ids.filter((other) => other.startsWith(`${id}/`)),
  };
}

export async function loadCatalog(): Promise<CatalogProvider[]> {
  const ids = [...getRegistryProviders()].sort();
  if (ids.length === 0) throw new Error("@utdk/clients is not built; run pnpm build first");
  const providers: CatalogProvider[] = [];
  for (const id of ids) providers.push(await loadProvider(id, ids));
  return providers;
}

/** Generated provider directories that `registry.json` does not register. */
export function unregisteredProviders(): string[] {
  const registered = new Set(getRegistryProviders());
  const found: string[] = [];
  const skip = new Set(["dist", "node_modules", "types", "docs", "__tests__", "common", ".turbo"]);
  const walk = (relative: string): void => {
    for (const entry of readdirSync(join(CLIENTS_ROOT, relative), { withFileTypes: true })) {
      if (!entry.isDirectory() || skip.has(entry.name)) continue;
      const id = relative ? `${relative}/${entry.name}` : entry.name;
      if (existsSync(join(CLIENTS_ROOT, id, "manifest.json")) && !registered.has(id))
        found.push(id);
      walk(id);
    }
  };
  walk("");
  return found.sort();
}
