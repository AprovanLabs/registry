import { isRecord } from "./schema.js";
import {
  kindOf,
  operationUnitId,
  SECTION_KINDS,
  type DocsContentFile,
  type DocsOverridesFile,
  type UnitContent,
} from "./types.js";
import { validateUnit, validationContext } from "./validate.js";
import type { ProviderManifest } from "@utdk/protocol";

/** Merges a human override over generated content. Arrays and `args` are replaced whole. */
export function mergeOverride(base: unknown, override: unknown): unknown {
  if (!isRecord(base) || !isRecord(override)) return override ?? base;
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (value === null) delete out[key];
    else
      out[key] =
        key !== "args" && isRecord(out[key]) && isRecord(value)
          ? mergeOverride(out[key], value)
          : value;
  }
  return out;
}

export function effectiveContent(
  content: DocsContentFile | undefined,
  overrides: DocsOverridesFile | undefined
): Map<string, UnitContent> {
  const ids = new Set([
    ...Object.keys(content?.units ?? {}),
    ...Object.keys(overrides?.units ?? {}),
  ]);
  const merged = new Map<string, UnitContent>();
  for (const id of [...ids].sort()) {
    const base = content?.units[id]?.content;
    const override = overrides?.units[id];
    merged.set(
      id,
      (override ? (base ? mergeOverride(base, override) : override) : base) as UnitContent
    );
  }
  return merged;
}

export type ProviderValidation = { errors: string[]; missing: string[] };

/**
 * Validates every stored unit. Once a provider has generated content, every
 * required section and operation is required too.
 */
export function validateProviderContent(
  manifest: ProviderManifest,
  content: DocsContentFile | undefined,
  overrides: DocsOverridesFile | undefined
): ProviderValidation {
  const context = validationContext(manifest);
  const effective = effectiveContent(content, overrides);
  const errors: string[] = [];
  if (content && (content.schemaVersion !== 1 || content.provider !== manifest.namespace)) {
    errors.push("content.json: unexpected schemaVersion or provider");
  }
  if (overrides && !isRecord(overrides.units)) errors.push("overrides.json: missing units object");
  for (const [id, unit] of effective) {
    if (!kindOf(id)) errors.push(`${id}: unknown unit`);
    else errors.push(...validateUnit(context, id, unit));
  }
  const required = content
    ? [...SECTION_KINDS, ...manifest.tools.map((tool) => operationUnitId(tool.operation))]
    : [];
  return { errors, missing: required.filter((id) => !effective.has(id)) };
}
