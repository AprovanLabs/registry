import { describe, expect, it } from "vitest";
import type { ToolDescriptor } from "@utdk/protocol";
import {
  handleCallTool,
  handleListTools,
  handleSearchTools,
  handleToolInfo,
  indexTools,
} from "../meta-tools.js";

const repos: ToolDescriptor = {
  namespace: "github",
  operation: "repos.get",
  summary: "Get a repository",
  effect: "observation",
  inputSchema: {
    type: "object",
    properties: { repo: { $ref: "#/$defs/repo" } },
    $defs: { repo: { type: "string" } },
  },
  outputSchema: { anyOf: [{ type: "object" }, { type: "null" }] },
};
const chat: ToolDescriptor = {
  namespace: "synthetic.new",
  operation: "createChatCompletion",
  summary: "Chat completion",
  effect: "action",
  inputSchema: { type: "object" },
};
const tools = [repos, chat];
const parse = (result: { content: Array<{ text: string }> }) => JSON.parse(result.content[0]!.text);

describe("meta-tools", () => {
  it("lists qualified tool names", () => {
    expect(parse(handleListTools(tools, {}))).toEqual([
      "github.repos.get",
      "synthetic.new.createChatCompletion",
    ]);
    expect(parse(handleListTools(tools, { provider: "github" }))).toEqual(["github.repos.get"]);
    expect(parse(handleListTools(tools, { group_by: "resource" }))).toEqual({
      "github.repos": ["github.repos.get"],
      "synthetic.new": ["synthetic.new.createChatCompletion"],
    });
  });

  it("searches and summarizes matches", () => {
    expect(parse(handleSearchTools(tools, { query: "chat" }))).toEqual([
      { name: "synthetic.new.createChatCompletion", summary: "Chat completion", effect: "action" },
    ]);
  });

  it("returns the full descriptor from tool_info", () => {
    const map = indexTools(tools);
    expect(parse(handleToolInfo(map, { tool_name: "github.repos.get" }))).toEqual({
      name: "github.repos.get",
      ...repos,
    });
    expect(handleToolInfo(map, { tool_name: "nope.x" }).isError).toBe(true);
  });

  it("executes and wraps results and failures", async () => {
    const ok = await handleCallTool(
      repos,
      { arguments: { repo: "r" } },
      async ({ tool, args }) => ({
        ok: true,
        data: { op: tool.operation, args },
      })
    );
    expect(parse(ok)).toEqual({ op: "repos.get", args: { repo: "r" } });

    const empty = await handleCallTool(repos, {}, async () => ({ ok: true, data: undefined }));
    expect(empty.content[0]!.text).toBe("null");

    const failed = await handleCallTool(repos, {}, async () => ({ ok: false, error: "boom" }));
    expect(failed).toEqual({
      isError: true,
      content: [{ type: "text", text: "Error calling github.repos.get: boom" }],
    });
    expect((await handleCallTool(undefined, {}, async () => ({ ok: true, data: 1 }))).isError).toBe(
      true
    );
  });
});
