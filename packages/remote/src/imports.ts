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
import type { ProviderAliasMap } from "@utdk/protocol";

export { AliasResolutionError, DynamicToolsAccessError } from "./types.js";

const IMPORT_PATTERN =
  /import\s+(?:([A-Za-z_$][\w$]*)|\*\s+as\s+([A-Za-z_$][\w$]*)|\{([^}]*)\})?\s*(?:,\s*\{([^}]*)\})?\s*(?:from\s*)?["']([^"']+)["']\s*;?/g;

export interface ParsedScript {
  dependencies: RuntimeDependency[];
  /** Source with import statements removed (line structure preserved). */
  body: string;
}

function resolveScannedAlias(alias: string, aliases?: ProviderAliasMap): string {
  if (!aliases) return alias;
  const provider = aliases.get(alias);
  if (provider === undefined) {
    throw new AliasResolutionError(alias);
  }
  return provider;
}

function namespacesToDependencies(
  namespaces: string[],
  aliases?: ProviderAliasMap,
): RuntimeDependency[] {
  return namespaces.map((namespace) => ({
    identifier: namespace,
    specifier: `tools.${namespace}`,
    provider: resolveScannedAlias(namespace, aliases),
    path: "",
  }));
}

/** Parse a script's `tools.` accesses into runtime dependencies and strip imports. */
export function parseScriptDependencies(
  source: string,
  aliases?: ProviderAliasMap,
): ParsedScript {
  const { namespaces } = scanToolsAccess(source);
  const dependencies = namespacesToDependencies(namespaces, aliases);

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
