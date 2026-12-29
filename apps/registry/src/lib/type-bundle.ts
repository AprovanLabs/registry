/**
 * Thin mirror of `@aprovan/patchwork/namespace-types` type-bundle helpers.
 *
 * The registry workspace cannot depend on `@aprovan/patchwork` (that package
 * lives in the aprovan monorepo and is pinned via `workspace:*` there). Keep
 * this file byte-equivalent to:
 *   packages/compiler/src/transforms/{identifier-case,provider-types-bundle}.ts
 * in the aprovan editor-consolidation worktree.
 */

function sanitizeIdentifier(name: string): string {
  return name.replace(/[^a-zA-Z0-9_]/g, "_").replace(/^[0-9]/, "_$&");
}

function splitIdentifierWords(name: string): string[] {
  return name
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/** `github` → `Github`, `google/books` → `GoogleBooks` — single derivation. */
export function toPascalCase(name: string): string {
  return sanitizeIdentifier(
    splitIdentifierWords(name)
      .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
      .join(""),
  );
}

export interface ProviderTypesBundle {
  module: string;
  files: Record<string, string>;
}

export function emitProviderModuleIndex(
  providerPath: string,
  typesImportPath: string,
): string {
  const pascal = toPascalCase(providerPath);
  const clientTypeName = `${pascal}Client`;
  return [
    `import type { ${clientTypeName} } from "${typesImportPath}";`,
    `export * from "${typesImportPath}";`,
    `export declare function create${pascal}Client(`,
    `  options?: Record<string, unknown>,`,
    `): Promise<${clientTypeName}>;`,
    `declare const defaultClient: ${clientTypeName};`,
    `export default defaultClient;`,
    ``,
  ].join("\n");
}

export function providerModuleName(providerPath: string): string {
  return `@utdk/${providerPath}`;
}
