/**
 * MCP surface tests (registry-server spec MCP scenarios): call_tool executes
 * through the shared dispatch pipeline (profiles, grants, audit, spans),
 * permission-filtered listings, host extension hook.
 */

import { afterEach, describe, expect, it } from "vitest";
import type { ToolDescriptor } from "@utdk/protocol";
import { buildMcpServer, REGISTRY_META_TOOLS } from "../src/mcp/server.js";
import {
  adminCtx,
  ctx,
  fakeProviderModule,
  makeDispatchEnv,
  type DispatchEnv,
} from "./helpers.js";
import type { CallContext } from "../src/config/types.js";

let env: DispatchEnv;

afterEach(async () => {
  await env?.close();
});

const bearer = (token: string) => ({ type: "bearer_token" as const, token });

const sqlTool: ToolDescriptor = {
  namespace: "sql",
  operation: "query",
  summary: "Run a query",
  effect: "action",
  inputSchema: { type: "object", properties: {} },
};
const githubTool: ToolDescriptor = {
  namespace: "github",
  operation: "repos.get",
  summary: "Get a repository",
  effect: "observation",
  inputSchema: { type: "object", properties: {} },
};

/** Drive a Server's request handler directly (no transport round-trip). */
async function callServerTool(
  server: Awaited<ReturnType<typeof buildMcpServer>>,
  name: string,
  args: Record<string, unknown>,
) {
  const internals = server as unknown as {
    _requestHandlers: Map<string, (req: unknown, extra: unknown) => Promise<unknown>>;
  };
  const handler = internals._requestHandlers.get("tools/call")!;
  return handler(
    { method: "tools/call", params: { name, arguments: args } },
    { signal: new AbortController().signal },
  ) as Promise<{ content: Array<{ type: string; text: string }>; isError?: boolean }>;
}

async function listServerTools(server: Awaited<ReturnType<typeof buildMcpServer>>) {
  const internals = server as unknown as {
    _requestHandlers: Map<string, (req: unknown, extra: unknown) => Promise<unknown>>;
  };
  const handler = internals._requestHandlers.get("tools/list")!;
  return handler({ method: "tools/list", params: {} }, { signal: new AbortController().signal }) as Promise<{
    tools: Array<{ name: string }>;
  }>;
}

function makeServer(
  callerCtx: CallContext,
  extra?: Parameters<typeof buildMcpServer>[0]["extensions"],
  fixed?: ToolDescriptor[],
) {
  return buildMcpServer(
    {
      dispatcher: env.dispatcher,
      resolveDeps: env.deps,
      ...(fixed ? { discovery: { discover: async () => fixed } } : {}),
      ...(extra ? { extensions: extra } : {}),
    },
    callerCtx,
  );
}

describe("mcp surface", () => {
  it("call_tool executes through dispatch — profile resolution, credential, audit, span", async () => {
    env = await makeDispatchEnv();
    const { mod, calls } = fakeProviderModule("createGithubClient");
    env.executor.setModuleForTesting("@utdk/clients/github", mod);
    // Connecting the credential provisions the granted `default` profile
    // (grant-enforcement §3) — no separate profiles.create step needed.
    await env.credentials.create("t1", "user-1", { provider: "github", payload: bearer("gh") });

    const server = await makeServer(adminCtx({ source: { type: "mcp" } }));
    const result = await callServerTool(server, "call_tool", {
      tool_name: "github.repos.get",
      arguments: { owner: "o", repo: "r" },
    });
    expect(result.isError).toBeFalsy();
    expect(calls[0]?.headers).toEqual({ Authorization: "Bearer gh" });

    // The shared pipeline audited and attributed the call as source=mcp.
    const audit = await env.storage.audit.query("t1");
    expect(audit).toHaveLength(1);
    expect(audit[0]?.namespace).toBe("github");
    const span = env.exporter.getFinishedSpans()[0]!;
    expect(span.attributes["aprovan.source.type"]).toBe("mcp");
  });

  it("an ungranted caller receives the same 403 the HTTP surface returns", async () => {
    env = await makeDispatchEnv();
    const { mod } = fakeProviderModule("createGithubClient");
    env.executor.setModuleForTesting("@utdk/clients/github", mod);
    // Connecting the credential provisions a `default` profile granted to
    // "admin" (the connecting principal) — the member below is NOT granted.
    await env.credentials.create("t1", "admin", { provider: "github", payload: bearer("gh") });

    // Listing filters the namespace for the ungranted member...
    const memberServer = await makeServer(ctx({ source: { type: "mcp" } }));
    const listed = await callServerTool(memberServer, "list_tools", {});
    expect(listed.content[0]?.text ?? "").not.toContain("github");

    // ...and a forced call_tool is refused.
    const refused = await callServerTool(memberServer, "call_tool", {
      tool_name: "github.repos.get",
      arguments: {},
    });
    expect(refused.isError).toBe(true);
    expect(refused.content[0]?.text).toMatch(/forbidden/iu);
  });

  it("permission filtering hides namespaces with a credential but no granted profile", async () => {
    env = await makeDispatchEnv();
    // github: stored default profile, not granted to member.
    await env.profiles.create(adminCtx(), {
      name: "default",
      target: { kind: "provider", provider: "github" },
    });
    // sql: connected credential, no profile row — previously visible via step 5.
    await env.credentials.create("t1", "admin", {
      provider: "postgres",
      payload: bearer("pg"),
    });

    const fixed = [githubTool, sqlTool];
    const memberServer = await makeServer(ctx({ source: { type: "mcp" } }), undefined, fixed);
    const listed = await callServerTool(memberServer, "list_tools", {});
    const text = listed.content.map((c) => c.text).join("\n");
    expect(text).not.toContain("github.repos.get");
    expect(text).not.toContain("sql.query");

    const adminServer = await makeServer(adminCtx({ source: { type: "mcp" } }), undefined, fixed);
    const adminListed = await callServerTool(adminServer, "list_tools", {});
    expect(adminListed.content.map((c) => c.text).join("\n")).toContain("github.repos.get");
    expect(adminListed.content.map((c) => c.text).join("\n")).toContain("sql.query");
  });

  it("host extensions appear alongside meta-tools and dispatch through the hook", async () => {
    env = await makeDispatchEnv();
    const handled: string[] = [];
    const server = await makeServer(adminCtx({ source: { type: "mcp" } }), {
      tools: [{ name: "fs_read", description: "Read a file", inputSchema: { type: "object" } }],
      handleTool: async (_ctx, name, args) => {
        handled.push(name);
        return { content: [{ type: "text", text: JSON.stringify({ name, args }) }] };
      },
    });
    const listed = await listServerTools(server);
    const names = listed.tools.map((t) => t.name);
    expect(names).toContain("fs_read");
    expect(names).toContain("list_tools");
    expect(names).toContain("call_tool");

    const result = await callServerTool(server, "fs_read", { path: "a.txt" });
    expect(handled).toEqual(["fs_read"]);
    expect(result.content[0]?.text).toContain("a.txt");
  });

  it("the standalone surface (no extensions) serves meta-tools only", async () => {
    env = await makeDispatchEnv();
    const server = await makeServer(adminCtx({ source: { type: "mcp" } }));
    const listed = await listServerTools(server);
    expect(listed.tools.map((t) => t.name)).toEqual([
      "list_tools",
      "search_tools",
      "tool_info",
      "call_tool",
    ]);
  });

  it("call_tool schema documents an optional profile defaulting to implicit default", () => {
    const callTool = REGISTRY_META_TOOLS.find((tool) => tool.name === "call_tool");
    expect(callTool).toBeDefined();
    const profile = callTool!.inputSchema.properties?.["profile"] as
      | { description?: string; default?: string }
      | undefined;
    expect(profile?.default).toBe("default");
    expect(profile?.description).toMatch(/implicit default profile/iu);
  });

  it("call_tool forwards profile to dispatch", async () => {
    env = await makeDispatchEnv({ authMode: "none" });
    const { mod, calls } = fakeProviderModule("createGithubClient");
    env.executor.setModuleForTesting("@utdk/clients/github", mod);
    await env.credentials.create("t1", "user-1", { provider: "github", payload: bearer("gh-default") });
    const stagingCred = await env.credentials.create("t1", "user-1", {
      provider: "github",
      payload: bearer("gh-staging"),
    });
    await env.profiles.create(adminCtx(), {
      name: "staging",
      target: { kind: "provider", provider: "github" },
      credentialId: stagingCred.id,
    });

    const server = await makeServer(adminCtx({ source: { type: "mcp" } }));
    const result = await callServerTool(server, "call_tool", {
      tool_name: "github.repos.get",
      profile: "staging",
      arguments: { owner: "o", repo: "r" },
    });
    expect(result.isError).toBeFalsy();
    expect(calls[0]?.headers).toEqual({ Authorization: "Bearer gh-staging" });
  });
});
