/**
 * Script dependency parsing — derive a {@link RuntimeManifest} dependency list
 * from `tools.<namespace>` member access in source, and strip legacy import
 * statements so the remaining body can run in a sandbox where `tools` is
 * injected as a global.
 *
 * The scan is a **type-loading hint**, not a security boundary: it tells the
 * editor which provider `.d.ts` files to fetch lazily. Dynamic `tools[expr]`
 * access is rejected at parse time ({@link DynamicToolsAccessError}).
 * Enforcement of which providers a script may call lives at `resolveProfile`
 * (see grant-enforcement) — do not treat this dependency list as a scope gate.
 *
 * Transport-specific namespace segments (`gql`, `mcp`) were considered and
 * rejected: GraphQL and MCP are reached through normal operations on the base
 * provider, not via dotted transport segments in the `tools.` namespace.
 */

import type { RuntimeDependency } from "./types.js";
import { AliasResolutionError } from "./types.js";
import { scanToolsAccess } from "./tools-scan.js";
import { deriveGlobalAlias, nestedToolsPaths, type ProviderAliasMap } from "@utdk/protocol";

export { AliasResolutionError, DynamicToolsAccessError } from "./types.js";

const IMPORT_PATTERN =
  /import\s+(?:([A-Za-z_$][\w$]*)|\*\s+as\s+([A-Za-z_$][\w$]*)|\{([^}]*)\})?\s*(?:,\s*\{([^}]*)\})?\s*(?:from\s*)?["']([^"']+)["']\s*;?/g;

export interface ParsedScript {
  dependencies: RuntimeDependency[];
  /** Source with import statements removed (line structure preserved). */
  body: string;
}

const dependency = (specifier: string, provider: string): RuntimeDependency => ({
  // `createRuntimeGlobals` binds this, so it has to be one identifier.
  identifier: specifier.includes(".") ? deriveGlobalAlias(provider) : specifier,
  specifier: `tools.${specifier}`,
  provider,
  path: "",
});

/**
 * Resolves scanned chains against an alias map. A flat alias is one
 * dependency; a nested path (`aws.dynamodb`) is another, named by that path.
 * A group read without a member depends on every namespace inside it.
 */
function resolveDependencies(
  namespaces: string[],
  paths: string[][],
  aliases?: ProviderAliasMap,
): RuntimeDependency[] {
  if (!aliases) return namespaces.map((namespace) => dependency(namespace, namespace));
  const nested = nestedToolsPaths(aliases);
  const found = new Map<string, string>();
  for (const namespace of namespaces) {
    const direct = aliases.get(namespace);
    if (direct !== undefined) {
      found.set(namespace, direct);
      continue;
    }
    if (![...nested.keys()].some((path) => path.startsWith(`${namespace}.`))) {
      throw new AliasResolutionError(namespace);
    }
    for (const chain of paths.filter((one) => one[0] === namespace)) {
      for (let depth = 2; ; depth++) {
        const path = chain.slice(0, depth).join(".");
        const exact = depth <= chain.length ? nested.get(path) : undefined;
        const inside = [...nested].filter(([one]) => one.startsWith(`${path}.`));
        if (exact !== undefined) found.set(path, exact);
        else if (inside.length === 0) throw new AliasResolutionError(path);
        else if (depth < chain.length) continue;
        else for (const [one, provider] of inside) found.set(one, provider);
        break;
      }
    }
  }
  return [...found].sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, provider]) => dependency(path, provider));
}

/** Parse a script's `tools.` accesses into runtime dependencies and strip imports. */
export function parseScriptDependencies(
  source: string,
  aliases?: ProviderAliasMap,
): ParsedScript {
  const { namespaces, paths } = scanToolsAccess(source);
  const dependencies = resolveDependencies(namespaces, paths, aliases);

  const body = source.replace(
    IMPORT_PATTERN,
    (match) => match.replace(/[^\n]/g, ""),
  );

  return { dependencies, body };
}

/**
 * Prepare a script body for sandbox execution: after import stripping, rewrite
 * `export default <fn>` into a binding the sandbox harness invokes with the
 * script's inputs. Scripts without a default export run top-to-bottom.
 */
export function rewriteDefaultExport(body: string, binding = "__default__"): string {
  return body.replace(/export\s+default\s+/, `const ${binding} = `);
}

export { scanToolsAccess, type ToolsAccessScan } from "./tools-scan.js";
