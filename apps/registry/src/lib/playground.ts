/**
 * Playground compilation glue: TypeScript source → sandbox-ready body +
 * runtime dependencies.
 *
 * `@utdk/remote` is compiler-agnostic; the app strips TS types with
 * sucrase (imports preserved), then hands the source to
 * `parseScriptDependencies` / `rewriteDefaultExport` from `@utdk/remote`.
 */

import { buildProviderAliasMap } from "@utdk/protocol";
import {
  parseScriptDependencies,
  rewriteDefaultExport,
  type RuntimeDependency,
} from "@utdk/remote";
import { transform } from "sucrase";
import type { ConnectionIndex } from "@/lib/flows";

export interface CompiledScript {
  /** Executable JS body: types stripped, imports removed, default export bound. */
  body: string;
  dependencies: RuntimeDependency[];
}

/** Dependencies from static tools.* access — cheap enough to run on every keystroke. */
/** Resolves `tools.<alias>` to the canonical namespace; unknown aliases pass through. */
export function aliasResolver(index: ConnectionIndex, extra: Iterable<string> = []) {
  const ids = [...HOST_LABELS.keys(), ...index.interfaces.map((i) => i.id), ...index.connections.map((c) => c.id), ...extra];
  const aliases = buildProviderAliasMap(ids);
  return (alias: string) => aliases.get(alias) ?? alias;
}

type Resolve = (alias: string) => string;
const resolveAll = (dependencies: RuntimeDependency[], resolve: Resolve) =>
  dependencies.map((d) => ({ ...d, provider: resolve(d.identifier) }));

export function detectDependencies(source: string, resolve: Resolve = (a) => a): {
  dependencies: RuntimeDependency[];
} {
  const javascript = transform(source, {
    transforms: ["typescript"],
    disableESTransforms: true,
  }).code;
  const parsed = parseScriptDependencies(javascript);
  return { dependencies: resolveAll(parsed.dependencies, resolve) };
}

export function compileScript(source: string, resolve: Resolve = (a) => a): CompiledScript {
  const javascript = transform(source, {
    transforms: ["typescript"],
    disableESTransforms: true,
  }).code;

  const { dependencies, body } = parseScriptDependencies(javascript);
  return { dependencies: resolveAll(dependencies, resolve), body: rewriteDefaultExport(body) };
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
