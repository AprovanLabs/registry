import { effectiveContent, validateProviderContent } from "./content.js";
import { renderDocs, type DocsContext, type RenderedDocs } from "./render.js";
import { toolReferences, validateUnit, validationContext } from "./validate.js";
import type { DocsContentFile, DocsOverridesFile, UnitContent } from "./types.js";
import type { ProviderManifest } from "@utdk/protocol";

export * from "./content.js";
export * from "./contract.js";
export * from "./grouping.js";
export * from "./paths.js";
export * from "./render.js";
export * from "./schema.js";
export * from "./types.js";
export * from "./validate.js";

/** Renders with valid units only, so a stale or broken unit falls back to the manifest. */
export function renderProviderDocs(
  manifest: ProviderManifest,
  content?: DocsContentFile,
  overrides?: DocsOverridesFile,
  docsContext: DocsContext = {}
): RenderedDocs {
  const context = validationContext(manifest);
  const valid = new Map<string, UnitContent>();
  for (const [id, unit] of effectiveContent(content, overrides)) {
    if (validateUnit(context, id, unit).length === 0) valid.set(id, unit);
  }
  return renderDocs(manifest, valid, docsContext);
}

/** Validates stored content and the pages it renders. */
export function validateProviderDocs(
  manifest: ProviderManifest,
  content?: DocsContentFile,
  overrides?: DocsOverridesFile
): { errors: string[]; pages: number } {
  const { errors: contentErrors, missing } = validateProviderContent(manifest, content, overrides);
  const errors = [
    ...contentErrors,
    ...missing.map((id) => `${id}: missing required section or unit`),
  ];
  const docs = renderProviderDocs(manifest, content, overrides);
  const context = validationContext(manifest);
  for (const page of docs.pages) {
    for (const operation of toolReferences(page.markdown, context.alias)) {
      if (!context.tools.has(operation) && !operation.startsWith("client")) {
        errors.push(`${page.path}: unknown operation ${operation}`);
      }
    }
  }
  return { errors, pages: docs.pages.length };
}
