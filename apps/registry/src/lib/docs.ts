import { renderDoc, type DocNavSection, type RenderedMarkdown } from "@/lib/markdown";
import { withBasePath } from "@/lib/site";
import { HOSTED_MCP_URL, REPO_URL } from "@/lib/links";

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

export function renderSiteDoc(slug: string): RenderedMarkdown {
  const source = sources[`../content/docs/${slug}.md`];
  if (!source) throw new Error(`Missing site doc ${slug}`);
  return renderDoc(
    source
      .replace("REPO_URL", REPO_URL)
      .replace("HOSTED_MCP", HOSTED_MCP_URL)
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
