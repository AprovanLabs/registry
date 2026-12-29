/**
 * Provider naming. Provider names are lowercase `[a-z0-9-]` segments joined
 * by `/`. Dots belong to the operation path (`repos.get`).
 */

const PROVIDER_NAME_RE = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/u;
const JS_IDENTIFIER_RE = /^[A-Za-z_$][\w$]*$/u;

export function isValidProviderName(name: string): boolean {
  return PROVIDER_NAME_RE.test(name);
}

/** Throws unless the name is lowercase, dash/slash-only, and dot-free. */
export function assertValidProviderName(name: string): void {
  if (!isValidProviderName(name)) {
    throw new Error(
      `Invalid provider name "${name}". Provider names are lowercase ` +
        `[a-z0-9-] segments separated by "/" only — never "." ` +
        `(pattern: ${PROVIDER_NAME_RE}).`
    );
  }
}

/**
 * The camelCase `tools.<alias>` binding for a namespace.
 * `google/drive` → `googleDrive`, `google-cloud-run` → `googleCloudRun`.
 */
export function deriveGlobalAlias(name: string): string {
  return name
    .split("/")
    .map((segment, index) =>
      segment
        .split(/[^A-Za-z0-9]+/u)
        .filter(Boolean)
        .map((part, partIndex) => {
          const lower = part.toLowerCase();
          return index === 0 && partIndex === 0
            ? lower
            : lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join("")
    )
    .join("");
}

/**
 * Throws when two provider names derive the same alias (case-insensitive) or
 * when a derived alias is not a valid JavaScript identifier.
 */
export function assertUniqueGlobalAliases(providerNames: readonly string[]): void {
  const aliasOwners = new Map<string, string[]>();

  for (const name of providerNames) {
    const alias = deriveGlobalAlias(name);
    if (!JS_IDENTIFIER_RE.test(alias)) {
      throw new Error(
        `Provider "${name}" derives global alias "${alias}" which is not a valid JavaScript identifier.`
      );
    }
    const key = alias.toLowerCase();
    const owners = aliasOwners.get(key) ?? [];
    owners.push(name);
    aliasOwners.set(key, owners);
  }

  for (const owners of aliasOwners.values()) {
    if (owners.length > 1) {
      throw new Error(
        `Duplicate global alias derived from provider names: ${owners.map((owner) => `"${owner}"`).join(" and ")}.`
      );
    }
  }
}

/** Alias → canonical provider name, e.g. `"googleDrive"` → `"google/drive"`. */
export type ProviderAliasMap = ReadonlyMap<string, string>;

export function buildProviderAliasMap(providerNames: readonly string[]): ProviderAliasMap {
  return new Map(providerNames.map((provider) => [deriveGlobalAlias(provider), provider]));
}

/** The `name` and `globalAlias` fields every namespace listing carries. */
export function namespaceAliasFields(id: string): { name: string; globalAlias: string } {
  return { name: id, globalAlias: deriveGlobalAlias(id) };
}

/** Fully qualified tool name, e.g. `github.repos.get`. */
export function toolName(namespace: string, operation: string): string {
  return `${namespace}.${operation}`;
}

/** Members a namespace node or group already answers to. */
const RESERVED_MEMBERS = new Set(["then", "client", "toJSON", "constructor", "__proto__", "prototype"]);

function pathSegments(name: string): string[] | undefined {
  const segments = name.split("/").map(deriveGlobalAlias);
  if (segments.some((segment) => !JS_IDENTIFIER_RE.test(segment))) return undefined;
  return segments.slice(1).some((segment) => RESERVED_MEMBERS.has(segment)) ? undefined : segments;
}

/**
 * The member path under `tools` for a namespace: `aws/dynamodb` →
 * `aws.dynamodb`. A name whose nested form cannot be written keeps its flat
 * alias. Runtimes accept the flat alias for every namespace.
 */
export function deriveToolsPath(name: string): string {
  return (name.includes("/") ? pathSegments(name)?.join(".") : undefined) ?? deriveGlobalAlias(name);
}

/**
 * Nested `tools` paths (`"aws.dynamodb"` → `"aws/dynamodb"`) that can sit
 * beside the flat aliases. Flat aliases and top-level namespaces always win,
 * and a path two namespaces would share is bound to neither.
 */
export function nestedToolsPaths(aliases: ProviderAliasMap): Map<string, string> {
  const candidates = new Map<string, string[]>();
  for (const name of new Set(aliases.values())) {
    if (!name.includes("/")) continue;
    const segments = pathSegments(name);
    if (!segments || aliases.has(segments[0]!) || RESERVED_MEMBERS.has(segments[0]!)) continue;
    const path = segments.join(".");
    candidates.set(path, [...(candidates.get(path) ?? []), name]);
  }
  const groups = new Set<string>();
  for (const path of candidates.keys()) {
    const segments = path.split(".");
    for (let i = 2; i < segments.length; i++) groups.add(segments.slice(0, i).join("."));
  }
  const bound = new Map<string, string>();
  // `a/b` and `a/b/c` cannot share `a.b`, so both stay flat, with everything below.
  const blocked = [...groups].filter((group) => candidates.has(group));
  for (const [path, names] of candidates) {
    if (names.length !== 1 || blocked.some((group) => path === group || path.startsWith(`${group}.`))) continue;
    bound.set(path, names[0]!);
  }
  return bound;
}

