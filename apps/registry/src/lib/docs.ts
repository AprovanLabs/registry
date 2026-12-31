import { renderDoc, type DocNavSection, type RenderedMarkdown } from "@/lib/markdown";
import { withBasePath } from "@/lib/site";
import { REPO_URL } from "@/lib/links";
import { resolveSessionMode, type SessionMode } from "@/lib/session";

const sources = import.meta.glob<string>("../content/docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export type SiteDoc = {
  slug: string;
  title: string;
  summary: string;
  section: string;
  href: string;
};

const DOCS: Array<[slug: string, section: string, title: string, summary: string]> = [
  ["getting-started", "Get started", "Get started", "Make your first call with the registry."],
  [
    "credentials",
    "Guides",
    "Credentials and profiles",
    "Save credentials and choose which account or provider a call uses.",
  ],
  [
    "errors",
    "Guides",
    "Errors and retries",
    "Handle failed calls and add retries, timeouts, and rate limits.",
  ],
  ["pagination", "Guides", "Pagination", "Walk through long result lists one page at a time."],
  ["mcp", "Connect", "MCP", "Let an AI assistant discover and call your APIs."],
  ["self-hosting", "Connect", "Self-hosting", "Run your own registry server and website."],
];

export const SITE_DOCS: SiteDoc[] = DOCS.map(([slug, section, title, summary]) => ({
  slug,
  title,
  summary,
  section,
  href: withBasePath(slug === "getting-started" ? "/docs/" : `/docs/${slug}/`),
}));

const BLOCKS: Record<SessionMode, string> = {
  standalone: "account",
  host: "host",
  catalog: "catalog",
};

/**
 * Keeps the text for one kind of site. A block between `<!-- account -->`,
 * `<!-- host -->`, or `<!-- catalog -->` and an `<!-- end -->` line appears
 * only in standalone, host, or catalog mode.
 */
export function selectDocBlocks(source: string, mode: SessionMode): string {
  const wanted = BLOCKS[mode];
  return source.replace(
    /^<!-- (account|host|catalog) -->\n([\s\S]*?)^<!-- end -->\n?/gmu,
    (_, kind: string, body: string) => (kind === wanted ? body : "")
  );
}

export function renderSiteDoc(slug: string, mode = resolveSessionMode()): RenderedMarkdown {
  const source = sources[`../content/docs/${slug}.md`];
  if (!source) throw new Error(`Missing site doc ${slug}`);
  return renderDoc(
    selectDocBlocks(source, mode)
      .replace("REPO_URL", REPO_URL)
      .replace(/\]\((\/[^)]*)\)/g, (_, href: string) => `](${withBasePath(href)})`)
  );
}

export function siteNav(current: string): DocNavSection[] {
  const sections = [...new Set(SITE_DOCS.map((doc) => doc.section))].map((section) => ({
    title: section,
    links: SITE_DOCS.filter((doc) => doc.section === section).map((doc) => ({
      label: doc.title,
      href: doc.href,
      current: doc.slug === current,
    })),
  }));
  sections.push({
    title: "Reference",
    links: [
      { label: "Protocol", href: withBasePath("/protocol/"), current: current === "protocol" },
    ],
  });
  return sections;
}
