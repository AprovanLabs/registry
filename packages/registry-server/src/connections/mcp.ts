/** Answers one MCP request from an outside client through the connections API. */
import { searchTools } from "@utdk/mcp-core";
import type { ToolDescriptor } from "@utdk/protocol";
import type { CallContext, DispatchResult, McpExtensions } from "../config/types.js";
import type { Dispatcher } from "../dispatch/index.js";
import { ServiceError } from "../kernel/index.js";
import { createMcpHandler } from "../mcp/server.js";
import { bad, ConnectionError } from "./errors.js";

type Args = Record<string, unknown>;
const META = new Set(["list_tools", "search_tools", "tool_info", "call_tool"]);
const isObj = (v: unknown): v is Args => typeof v === "object" && v !== null && !Array.isArray(v);

export interface OutsideDeps {
  name: string;
  dispatcher: Dispatcher;
  /** Namespaces the client holds a grant in, with the profile to use. */
  spaces: Map<string, string>;
  tools(ns: string): Promise<ToolDescriptor[]>;
  run(ns: string, op: string, args: Args, profile: string): Promise<DispatchResult>;
}

/** Only what this request needs, so few namespaces stay in memory. */
async function discover(d: OutsideDeps, tool: string, args: Args): Promise<ToolDescriptor[]> {
  let spaces = [...d.spaces.keys()];
  if (tool === "tool_info" || tool === "call_tool") {
    const name = typeof args.tool_name === "string" ? args.tool_name : "";
    spaces = spaces.filter((ns) => name.startsWith(`${ns}.`));
  } else if (typeof args.provider === "string" && args.provider) {
    spaces = spaces.filter((ns) => ns === args.provider);
  }
  const q = tool === "search_tools" && typeof args.query === "string" && !args.property && spaces.length > 1 ? args.query : "";
  const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 100);
  const out: ToolDescriptor[] = [];
  for (const ns of spaces) {
    const tools = await d.tools(ns);
    if (q) out.push(...searchTools(tools, q, undefined, limit));
    // Listing shows names only.
    else if (tool === "list_tools")
      out.push(...tools.map(({ namespace, operation, effect }) => ({ namespace, operation, effect, summary: "", inputSchema: {} })));
    else for (const t of tools) out.push(t);
  }
  return out;
}

export async function answerMcp(
  d: OutsideDeps,
  ctx: CallContext,
  body: Args,
  version: string | undefined,
  extensions: McpExtensions | undefined,
): Promise<{ status: number; body: string }> {
  const params = isObj(body.params) ? body.params : {};
  const tool = body.method === "tools/call" && typeof params.name === "string" ? params.name : "";
  const args = isObj(params.arguments) ? params.arguments : {};
  if (tool === "search_tools" && Number(args.limit) > 100) args.limit = 100;

  // The same Dispatcher. Only arguments and a profile reach it.
  const dispatcher = {
    discovery: d.dispatcher.discovery,
    async dispatch(_ctx: CallContext, ns: string, op: string, given: Args, opts: { profile?: string } = {}): Promise<DispatchResult> {
      try {
        if (!isObj(given)) throw bad("arguments must be an object");
        const profile = (typeof opts.profile === "string" && opts.profile.slice(0, 200)) || d.spaces.get(ns) || "default";
        return await d.run(ns, op, given, profile);
      } catch (e) {
        if (e instanceof ConnectionError)
          throw new ServiceError(e.message, e.status, { code: e.code as ServiceError["error"]["code"] });
        throw e;
      }
    },
  } as unknown as Dispatcher;

  const handle = createMcpHandler({
    dispatcher,
    serverName: d.name,
    discovery: { discover: () => discover(d, tool, args) },
    ...(extensions ? { extensions: { ...extensions, tools: (extensions.tools ?? []).filter((t) => !META.has(t.name)) } } : {}),
  });
  const res = await handle(
    ctx,
    new Request("http://localhost/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        ...(version ? { "mcp-protocol-version": version } : {}),
      },
      body: JSON.stringify(body),
    }),
  );
  return { status: res.status, body: await res.text() };
}
