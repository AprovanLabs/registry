/**
 * Playground compilation glue: TypeScript source → sandbox-ready body +
 * runtime dependencies.
 *
 * `@utdk/remote` is compiler-agnostic; the app strips TS types with
 * sucrase (imports preserved), then hands the source to
 * `parseScriptDependencies` / `rewriteDefaultExport` from `@utdk/remote`.
 */

import { buildProviderAliasMap, nestedToolsPaths, type ProviderAliasMap } from "@utdk/protocol";
import {
  parseScriptDependencies,
  rewriteDefaultExport,
  type RuntimeDependency,
} from "@utdk/remote";
import { transform } from "sucrase";
import { namespacesNeedingCredentials } from "@/lib/credential-free";
import type { ConnectionIndex } from "@/lib/flows";

export interface CompiledScript {
  /** Executable JS body: types stripped, imports removed, default export bound. */
  body: string;
  /** One entry per namespace. */
  dependencies: RuntimeDependency[];
  /** Nested `tools` paths of those namespaces, such as `["aws.dynamodb", "aws/dynamodb"]`. */
  paths: Array<[string, string]>;
}

/** Flat `tools.<alias>` → canonical namespace for everything the playground knows. */
export function aliasMap(index: ConnectionIndex, extra: Iterable<string> = []): ProviderAliasMap {
  return buildProviderAliasMap([...HOST_LABELS.keys(), ...index.interfaces.map((i) => i.id), ...index.connections.map((c) => c.id), ...extra]);
}

/** Resolves flat aliases and nested paths. Unknown top-level names pass through. */
function resolveAll(source: string, scanned: RuntimeDependency[], known: ProviderAliasMap) {
  const aliases = new Map(known);
  const nested = nestedToolsPaths(known);
  const groups = new Set([...nested.keys()].map((path) => path.split(".")[0]!));
  for (const { identifier } of scanned) {
    if (!groups.has(identifier) && !aliases.has(identifier)) aliases.set(identifier, identifier);
  }
  // A script may use both spellings of one namespace.
  const found = new Map<string, RuntimeDependency>();
  for (const d of parseScriptDependencies(source, aliases).dependencies) {
    if (!found.has(d.provider)) found.set(d.provider, d);
  }
  const paths = [...nested].filter(([, id]) => found.has(id));
  return { dependencies: [...found.values()], paths };
}

const stripTypes = (source: string) =>
  transform(source, { transforms: ["typescript"], disableESTransforms: true }).code;

/** Dependencies from static tools.* access — cheap enough to run on every keystroke. */
export function detectDependencies(source: string, aliases: ProviderAliasMap): Omit<CompiledScript, "body"> {
  const javascript = stripTypes(source);
  return resolveAll(javascript, parseScriptDependencies(javascript).dependencies, aliases);
}

export function compileScript(source: string, aliases: ProviderAliasMap): CompiledScript {
  const javascript = stripTypes(source);
  const { dependencies, body } = parseScriptDependencies(javascript);
  return { ...resolveAll(javascript, dependencies, aliases), body: rewriteDefaultExport(body) };
}

/** Namespaces in a script that need a credential, each with the path the script wrote. */
export function credentialNeeds(
  source: string,
  { dependencies, paths }: Omit<CompiledScript, "body">,
  isCredentialFree: (provider: string, operation: string) => boolean,
): Map<string, string> {
  const written = new Map(dependencies.map((d) => [d.identifier, d]));
  const nested = new Map(paths);
  const canonical = (name: string) => nested.get(name) ?? written.get(name)?.provider ?? name;
  const needed = namespacesNeedingCredentials(
    source,
    (name, operation) => isCredentialFree(canonical(name), operation),
    dependencies.map((d) => d.specifier.slice("tools.".length)),
    [...nested.keys()],
  );
  return new Map(needed.map((name) => [canonical(name), name]));
}

const ERROR_SCRIPT = `export default async function inspect() {
  try {
    return await tools.github.repos.get({ owner: 'octocat', repo: 'this-repo-does-not-exist' });
  } catch (error: any) {
    // Failed calls carry the structured protocol error.
    console.warn(\`\${error.code}: \${error.message}\`);
    return { code: error.code, status: error.status, upstream: error.upstream?.status };
  }
}
`;

/**
 * Default editor contents — the north-star script, runnable as-is with no
 * credentials: GitHub's public endpoints work unauthenticated, and the
 * `{ chart }` return renders in the run view's viz runtime.
 */
export const SAMPLE_SCRIPT = `export default async function report({ username }) {
  // Public GitHub data — no credential needed
  const user = await tools.github.users.getByUsername({ username });
  const repos = await tools.github.repos.listForUser({
    username,
    per_page: 6,
    sort: 'updated',
  });

  console.log(\`\${user.login} has \${user.public_repos} public repos\`);

  // Returning { chart } renders as a live chart below the run
  return {
    chart: {
      type: 'bar',
      title: \`\${user.login} — stars on recently updated repos\`,
      labels: repos.map((r) => r.name),
      series: [{ label: 'stars', values: repos.map((r) => r.stargazers_count ?? 0) }],
    },
  };
}
`;

export const EXAMPLES: Array<{ label: string; script: string; inputs: string }> = [
  { label: "Public GitHub report", script: SAMPLE_SCRIPT, inputs: '{ "username": "octocat" }' },
  { label: "Handle an error", script: ERROR_SCRIPT, inputs: "{}" },
];

// Core services some gateways expose. Interfaces and providers come from the catalog index.
const HOST_NAMESPACES: Array<[id: string, label: string]> = [
  ["workflows", "Workflows"],
  ["sync", "Sync"],
  ["registry", "Registry"],
];

export const HOST_LABELS = new Map(HOST_NAMESPACES);

/** Ambient declarations for the globals the sandbox injects. */
export const EDITOR_GLOBALS: Record<string, string> = {
  "/utdk-tools.d.ts": "declare var tools: any;\ndeclare var inputs: any;\ndeclare var input: any;\n",
};
