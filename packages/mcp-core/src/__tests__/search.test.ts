import { describe, expect, it } from "vitest";
import type { ToolDescriptor } from "@utdk/protocol";
import { buildTfIdf, descriptorName, groupTools, searchTools, tokenize } from "../search.js";

function makeTool(
  namespace: string,
  operation: string,
  summary: string,
  extra: Partial<ToolDescriptor> = {}
): ToolDescriptor {
  return {
    namespace,
    operation,
    summary,
    effect: "observation",
    inputSchema: { type: "object" },
    ...extra,
  };
}

const reposTool = makeTool("github", "repos.listForUser", "List repositories for a user.");
const issuesTool = makeTool(
  "github",
  "issues.list",
  "List issues assigned to the authenticated user."
);
const prTool = makeTool("github", "pulls.list", "List pull requests in a repository.");
const slackTool = makeTool("slack", "chat.postMessage", "Send a message.", {
  description: "Posts to a Slack channel.",
  effect: "action",
});
const ALL_TOOLS = [reposTool, issuesTool, prTool, slackTool];

describe("tokenize", () => {
  it("lowercases and splits on separators and camelCase", () => {
    expect(tokenize("github.repos.listForUser")).toEqual([
      "github",
      "repos",
      "list",
      "for",
      "user",
    ]);
    expect(tokenize("listV2Items")).toEqual(["list", "v2", "items"]);
    expect(tokenize("  ")).toEqual([]);
  });
});

describe("buildTfIdf", () => {
  it("returns zero for an empty corpus", () => {
    expect(buildTfIdf([])(reposTool, ["repos"])).toBe(0);
  });

  it("scores rare terms above common ones", () => {
    const score = buildTfIdf([reposTool, issuesTool, prTool]);
    expect(score(prTool, ["pull"])).toBeGreaterThan(score(prTool, ["list"]));
  });
});

describe("searchTools", () => {
  const names = (query: string, ns?: string) =>
    searchTools(ALL_TOOLS, query, ns).map(descriptorName);

  it("returns nothing for a blank query", () => {
    expect(names("   ")).toEqual([]);
  });

  it("matches name, summary, and description", () => {
    expect(names("issues")).toEqual(["github.issues.list"]);
    expect(names("request")).toEqual(["github.pulls.list"]);
    expect(names("channel")).toEqual(["slack.chat.postMessage"]);
  });

  it("puts full matches first and falls back to partial ones", () => {
    expect(names("list issues")).toEqual(["github.issues.list"]);
    expect(names("issues today")).toEqual(["github.issues.list"]);
    expect(names("delete nothing")).toEqual([]);
  });

  it("matches plurals and synonyms", () => {
    expect(names("pull request")[0]).toBe("github.pulls.list");
    expect(names("repositories")).toEqual(["github.repos.listForUser", "github.pulls.list"]);
    expect(names("post messages")).toEqual(["slack.chat.postMessage"]);
  });

  it("ranks everyday operations above specialized ones", () => {
    const tools = [
      makeTool("github", "reactions.listForIssueComment", "List reactions for an issue comment."),
      makeTool("github", "issues.reprioritizeSubIssue", "Reprioritize sub-issue.", { effect: "action" }),
      makeTool("github", "issues.listForRepo", "List repository issues."),
    ];
    expect(searchTools(tools, "issue")[0]!.operation).toBe("issues.listForRepo");
    expect(searchTools(tools, "github.issues.reprioritizeSubIssue")[0]!.operation).toBe("issues.reprioritizeSubIssue");
  });

  it("filters by namespace and limits results", () => {
    expect(names("list", "slack")).toEqual([]);
    expect(searchTools(ALL_TOOLS, "list", undefined, 2)).toHaveLength(2);
  });

  it("ranks name matches above summary-only matches", () => {
    const other = makeTool("github", "orgs.something", "Access repos for any organization.");
    expect(searchTools([other, reposTool], "repos")[0]).toBe(reposTool);
  });
});

describe("groupTools", () => {
  it("groups by namespace", () => {
    expect(Object.keys(groupTools(ALL_TOOLS, "provider"))).toEqual(["github", "slack"]);
  });

  it("groups by resource and falls back to the namespace", () => {
    const flat = makeTool("openai", "listModels", "List models.");
    expect(groupTools([reposTool, flat], "resource")).toEqual({
      "github.repos": ["github.repos.listForUser"],
      openai: ["openai.listModels"],
    });
  });
});
