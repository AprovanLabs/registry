import { beforeAll, describe, expect, it } from "vitest";
import { getApis, getApiEntries, operationIndex } from "@/lib/apis";
import {
  filterApis,
  prepareIndex,
  searchOperations,
  type ApiCardData,
  type BrowseFilters,
} from "@/lib/browse";
import { brandIcon } from "@/lib/brand-icons";
import { CATALOG_VERSION } from "@/lib/catalog";
import { CATEGORIES, displayFor, shortSummary } from "@/lib/categories";
import { plainText, renderDoc } from "@/lib/markdown";
import type { RegistryEntry } from "@/lib/registry";
import { isTryable } from "@/lib/flow-data";
import { docHref, operationAnchor, tryHref } from "@/lib/site";
import { GET as indexFeed } from "@/pages/catalog/index.json";
import { GET as opsFeed } from "@/pages/catalog/ops.json";
import {
  GET as providerFeed,
  getStaticPaths as providerPaths,
} from "@/pages/catalog/p/[...path].json";
import { GET as providersFeed } from "@/pages/catalog/providers.json";
import {
  GET as typesFeed,
  getStaticPaths as typesPaths,
} from "@/pages/catalog/types/[...provider].json";

const all: BrowseFilters = {
  query: "",
  category: "all",
  auth: "all",
  status: "all",
  guides: false,
};
let apis: ApiCardData[];
let entries: RegistryEntry[];

beforeAll(async () => {
  [apis, entries] = await Promise.all([getApis(), getApiEntries()]);
});

describe("API browsing", () => {
  it("lists real APIs with readable summaries", () => {
    const ids = apis.map((api) => api.id);
    expect(ids).toContain("github");
    expect(ids).toContain("google/docs");
    expect(ids).toContain("postgres");
    expect(ids).toContain("deepgram");
    expect(ids).not.toContain("common");
    for (const api of apis) {
      expect(api.operations).toBeGreaterThan(0);
      expect(api.summary).not.toMatch(/^Generated UTDK/);
    }
  });

  it("uses local brand icons and falls back when none exists", () => {
    expect(apis.find((api) => api.id === "github")?.icon).toBe("/brand/github.svg");
    expect(brandIcon("google/drive")).toBe("/brand/google/drive.svg");
    expect(brandIcon("no-such-provider")).toBeNull();
    expect(apis.filter((api) => !api.icon).map((api) => api.id)).toEqual([]);
  });

  it("covers the catalog categories", () => {
    const used = new Set(apis.map((api) => api.category));
    for (const category of CATEGORIES)
      expect(used.has(category.id), category.id).toBe(category.id !== "other");
  });

  it("filters by name, category, and guides", () => {
    expect(filterApis(apis, { ...all, query: "github" })[0]?.id).toBe("github");
    expect(
      filterApis(apis, { ...all, category: "payments" }).every((api) => api.category === "payments")
    ).toBe(true);
    expect(filterApis(apis, { ...all, guides: true }).every((api) => api.guides > 0)).toBe(true);
  });

  it("finds operations and links to their reference anchors", () => {
    const names = new Map(apis.map((api) => [api.id, api.name]));
    const index = prepareIndex(operationIndex(entries), names);
    const [hit] = searchOperations(index, "figma get me", new Set(names.keys()));
    expect(hit?.id).toBe("figma");
    const page = entries
      .find((e) => e.providerPath === hit!.id)!
      .docs.find((d) => d.slug === `reference/${hit!.slug}`)!;
    expect(page.html).toContain(`id="${operationAnchor(hit!.operation)}"`);
    expect(page.html).toContain(tryHref(hit!.id, hit!.operation));
  });

  it("cleans generated descriptions and classifies new providers", () => {
    expect(
      shortSummary(
        "acme",
        "Acme API",
        "Generated UTDK provider client for Acme API. Manage your widgets easily. More."
      )
    ).toBe("Manage your widgets easily.");
    expect(displayFor("newpay", "NewPay API", "Accept payments online.").category).toBe("payments");
  });
});

describe("provider documentation", () => {
  it("uses the docs pipeline sections and links only to existing pages", () => {
    const known = new Set(
      entries.flatMap((entry) => [
        ...entry.docs.map((doc) => docHref(entry.providerPath, doc.slug)),
        ...(isTryable(entry)
          ? entry.api.operations.map(([op]) => tryHref(entry.providerPath, op))
          : []),
      ])
    );
    for (const entry of entries) {
      if (!entry.docs.length) continue;
      const sections = new Set(entry.docs.map((doc) => doc.section));
      for (const required of [
        "Overview",
        "Quickstart",
        "Authentication",
        "Concepts",
        "Reference",
      ]) {
        expect(sections.has(required)).toBe(true);
      }
      const operations = new Set(entry.api.groups.flatMap((group) => group.operations));
      expect(operations.size).toBe(entry.api.toolCount);
      for (const doc of entry.docs) {
        for (const [, href] of doc.html.matchAll(/href="(\/apis\/[^"#]+)"/g))
          expect(known.has(href!)).toBe(true);
        expect(doc.html.length).toBeLessThan(260_000);
      }
    }
  });

  it("renders headings with unique anchors", () => {
    const { headings } = renderDoc("## One\n\ntext\n\n## One");
    expect(headings.map((h) => h.id)).toEqual(["one", "one-2"]);
    expect(plainText("Use `file_key` with **Figma** & co")).toBe("Use file_key with Figma & co");
  });
});

describe("catalog JSON", () => {
  const call = async (route: unknown, params: Record<string, string> = {}) =>
    (
      await (route as (ctx: { params: Record<string, string> }) => Promise<Response>)({ params })
    ).json();

  it("keeps the fields consumers read and declares a version", async () => {
    const providers = await call(providersFeed);
    expect(providers.schemaVersion).toBe(CATALOG_VERSION);
    const github = providers.providers.find((p: { id: string }) => p.id === "github");
    for (const key of ["id", "title", "description", "packageName", "icon", "auth"])
      expect(github).toHaveProperty(key);

    const ops = await call(opsFeed);
    expect(ops.schemaVersion).toBe(CATALOG_VERSION);
    for (const key of [
      "providerPath",
      "providerTitle",
      "operationId",
      "sdkPath",
      "method",
      "path",
      "summary",
    ]) {
      expect(ops.operations[0]).toHaveProperty(key);
    }

    expect((await call(indexFeed)).schemaVersion).toBe(CATALOG_VERSION);

    expect((await providerPaths()).some((p) => p.params.path === "figma")).toBe(true);
    const detail = await call(providerFeed, { path: "figma" });
    expect(detail.schemaVersion).toBe(CATALOG_VERSION);
    for (const key of [
      "sdkPath",
      "httpMethod",
      "summary",
      "description",
      "parameters",
      "requestBodyFields",
      "outputs",
      "responseUnknown",
    ]) {
      expect(detail.operations[0]).toHaveProperty(key);
    }

    expect((await typesPaths({} as never)).length).toBeGreaterThan(0);
    const types = await call(typesFeed, { provider: "figma" });
    expect(types.schemaVersion).toBe(CATALOG_VERSION);
    expect(types).toHaveProperty("module");
    expect(types).toHaveProperty("files");
  });
});
