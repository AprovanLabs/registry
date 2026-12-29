import type { RegistryDocPage, RegistryEntry } from "@/lib/registry";
import { withBasePath } from "@/lib/site";

export function docSections(entry: RegistryEntry) {
  return [...new Set(entry.docs.map((doc) => doc.section))].map((section) => ({
    section,
    pages: entry.docs.filter((doc) => doc.section === section),
  }));
}

export function docHref(entry: RegistryEntry, doc: RegistryDocPage): string {
  return withBasePath(`/packages/${entry.providerPath}/docs/${doc.slug}`);
}

export function docLabel(doc: RegistryDocPage): string {
  if (doc.section === "Guides") return doc.title;
  if (doc.section === "Reference") return doc.title.slice(doc.title.indexOf(": ") + 2);
  return doc.section;
}
