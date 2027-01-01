import { describe, expect, it } from "vitest";
import { getToolFeed } from "@/lib/flow-data";
import { ACCESS_EXAMPLES, CALL_EXAMPLES, CLAIM_EXAMPLE, getHome } from "@/lib/home";
import { highlight, highlightDoc, renderDoc } from "@/lib/markdown";

describe("home page", () => {
  it("shows only real operations with arguments they accept", async () => {
    for (const example of CALL_EXAMPLES) {
      const feed = await getToolFeed(example.id);
      const tool = feed?.tools.find((t) => t.operation === example.operation);
      expect(tool, `${example.id}.${example.operation}`).toBeDefined();
      const schema = tool!.inputSchema as { properties?: object; required?: string[] };
      for (const key of Object.keys(example.args))
        expect(Object.keys(schema.properties ?? {})).toContain(key);
      for (const key of schema.required ?? []) expect(example.args).toHaveProperty(key);
    }
    const home = await getHome();
    expect(home.calls).toHaveLength(CALL_EXAMPLES.length);
    expect(home.calls[0]?.tryHref).toContain("/apis/github/try/");
  });

  it("derives access, evidence, and counts from the catalog", async () => {
    const home = await getHome();
    expect(home.access?.rows).toHaveLength(ACCESS_EXAMPLES.operations.length);
    expect(home.access?.rows.find((r) => r.operation === "repos.delete")?.read).toBe(false);
    expect(home.claim?.claim.id).toBe(CLAIM_EXAMPLE.claim);
    expect(home.claim?.text).not.toContain("](http");
    expect(home.statuses.reduce((sum, s) => sum + s.count, 0)).toBe(home.apis);
    expect(home.categories.reduce((sum, c) => sum + c.count, 0)).toBe(home.apis);
    expect(home.interfaces.map((i) => i.id)).toContain("sql");
  });
});

describe("highlighting", () => {
  it("escapes code and keeps its text", () => {
    const html = highlight('const a = "<b>"; // see https://x.y\nawait tools.a.b({ n: 2 });');
    expect(html).toContain('<span class="s">"&lt;b&gt;"</span>');
    expect(html).toContain('<span class="c">// see https://x.y</span>');
    expect(html).toContain('<span class="f">tools.a.b</span>');
    expect(html).toContain('<span class="n">2</span>');
  });

  it("highlights TypeScript blocks in docs", () => {
    const { html } = highlightDoc(renderDoc('```ts\nconst a = "<x>";\n```'));
    expect(html).toContain('<span class="k">const</span> a = <span class="s">"&lt;x&gt;"</span>');
  });
});
