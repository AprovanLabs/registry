import { renderProviderDocs } from "@utdk/docs";
import type { ProviderManifest, ToolDescriptor } from "@utdk/protocol";
import { expect, it } from "vitest";
import { attachClaims, layoutLean, citation, claimsByAnchor, highlightLean } from "@/lib/claims";
import { renderDoc } from "@/lib/markdown";

it("adds an accessible details control only to claims with more than text", () => {
  const source = "https://docs.example.com/x";
  const tool: ToolDescriptor = {
    namespace: "acme",
    operation: "get",
    summary: "Get.",
    effect: "observation",
    inputSchema: { type: "object" },
    claims: [
      { id: "plain", summary: "Plain", text: "Just words." },
      { id: "tested", summary: "Fresh reads", text: `Reads are fresh. See [Acme guide](${source}).`, source, law: "A.tested" },
    ],
  };
  const manifest: ProviderManifest = { protocolVersion: 1, namespace: "acme", title: "Acme", tools: [tool] };
  const page = renderProviderDocs(manifest).pages.find((p) => p.path.startsWith("reference/"))!;
  const { html, claims } = attachClaims(renderDoc(page.markdown).html, claimsByAnchor([tool], {}));
  expect(html).toContain("<p>Just words.</p>");
  expect(html).toContain('aria-label="Details: Fresh reads"');
  expect(html).not.toContain("See ");
  expect(html).not.toContain("claim: ");
  expect(citation(claims![0]!)).toEqual({ vendor: "Acme", title: "Acme guide", href: source });
  expect(highlightLean('def x := "if"')).toBe('<span class="text-violet-700">def</span> x := "if"');
});

it("lays out Lean without changing its tokens", () => {
  const lean = '/-- @x a long comment that needs more than one line to read comfortably -/\ndef strongRead (input : GetItem.Input) (seen : ReadAfterWrite) : Bool :=\n  input.consistentRead != some true || seesLatestWrite seen\ndef expires (o : Expiry) : Bool := o.presentBefore && !o.presentAfter';
  const out = layoutLean(lean);
  expect(out.split(/\s+/)).toEqual(lean.split(/\s+/));
  expect(out.split("\n").every((line) => line.length <= 44)).toBe(true);
});

it("marks parameter tables for stacking", () => {
  const { html } = renderDoc("| Name | Type | Required | Description |\n| --- | --- | --- | --- |\n| `a` | `string` | Yes | Yes |\n| `b` | `string` | No | Yes |\n\n| K | V |\n| --- | --- |\n| 1 | 2 |");
  expect(html.match(/class="params"/g)).toHaveLength(1);
  expect(html.match(/class="req"/g)).toHaveLength(1);
  expect(html).toContain("<table>");
});
