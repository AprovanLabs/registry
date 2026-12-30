/**
 * MCP surface (tech-plan D10): a thin adapter over the dispatch pipeline.
 *
 * Built per request from @utdk/mcp-core meta-tools (list/search/info/call)
 * over the same tenant-scoped descriptors `GET /tools` lists. `call_tool`
 * executes through `dispatch()` — gaining Profiles, grants, limits, audit,
 * and attribution — which closes the old MCP drift (first-credential
 * resolution, no interface routing).
 *
 * Product-plane features (workspace fs tools, prompts, artifacts) do NOT
 * live here; the host re-attaches them via the `mcp.extensions` hook.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  CallToolRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import {
  handleCallTool,
  handleListTools,
  handleSearchTools,
  handleToolInfo,
  indexTools,
  META_TOOLS,
  type Execute,
} from "@utdk/mcp-core";
import type { CallOptions, ToolDescriptor } from "@utdk/protocol";
import { toToolError } from "../dispatch/errors.js";
import type { CallContext, McpExtensions } from "../config/types.js";
import type { Dispatcher } from "../dispatch/index.js";

/** Registry MCP meta-tools: augments `call_tool` with optional `profile` and `options`. */
export const REGISTRY_META_TOOLS = META_TOOLS.map((tool) => {
  if (tool.name !== "call_tool") return tool;
  return {
    ...tool,
    description:
      `${tool.description} Pass an optional profile to select a named credential profile for the tool's namespace; omit for the implicit default.`,
    inputSchema: {
      ...tool.inputSchema,
      properties: {
        ...tool.inputSchema.properties,
        profile: {
          type: "string",
          description:
            'Profile name for the tool\'s namespace. Omit to use the implicit default profile (stored "default" profile, or zero-config fallback when none exists).',
          default: "default",
        },
        options: {
          type: "object",
          description:
            "Call-site options applied over the profile's options. They fill arguments the call leaves unset.",
        },
      },
    },
  };
});

/** Where MCP reads the descriptors a caller can use. */
export interface McpToolSource {
  discover(ctx: CallContext): Promise<ToolDescriptor[]>;
}

/** Name lookups reused for as long as discovery hands back the same list. */
const indexes = new WeakMap<ToolDescriptor[], Map<string, ToolDescriptor>>();

// ---------------------------------------------------------------------------
// Server factory
// ---------------------------------------------------------------------------

export interface McpDeps {
  dispatcher: Dispatcher;
  /** Defaults to `dispatcher.discovery`. A custom source is filtered by the caller's grants too. */
  discovery?: McpToolSource;
  extensions?: McpExtensions;
  serverName?: string;
}

export async function buildMcpServer(deps: McpDeps, ctx: CallContext): Promise<Server> {
  const { discovery } = deps.dispatcher;
  const source = deps.discovery ?? discovery;
  const loadTools = async () => {
    const tools = await source.discover(ctx);
    return source === discovery ? tools : discovery.permitted(ctx, tools);
  };
  const loadIndex = async () => {
    const tools = await loadTools();
    let index = indexes.get(tools);
    if (!index) {
      index = indexTools(tools);
      indexes.set(tools, index);
    }
    return index;
  };
  const extensions = deps.extensions;
  const extensionTools = extensions?.tools ?? [];
  const extensionToolNames = new Set(extensionTools.map((t) => t.name));

  const server = new Server(
    { name: deps.serverName ?? "@aprovan/registry-server", version: "0.1.0" },
    {
      capabilities: {
        tools: { listChanged: false },
        prompts: { listChanged: false },
        resources: { listChanged: false },
      },
    },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [...extensionTools, ...REGISTRY_META_TOOLS],
  }));

  const makeExecute = (profile?: string, options?: CallOptions, signal?: AbortSignal): Execute => async (input) => {
    const { namespace, operation } = input.tool;
    try {
      const result = await deps.dispatcher.dispatch(ctx, namespace, operation, input.args, {
        ...(profile !== undefined ? { profile } : {}),
        ...(options !== undefined ? { options } : {}),
        ...(signal ? { signal } : {}),
      });
      if (result.kind === "stream") {
        // MCP tool results are buffered text: drain the stream.
        const text = await new Response(result.stream).text();
        return { ok: true as const, data: text };
      }
      return { ok: true as const, data: result.data };
    } catch (err) {
      const detail = toToolError(err);
      return { ok: false as const, error: detail.message, detail };
    }
  };

  server.setRequestHandler(CallToolRequestSchema, async (request, extra) => {
    const toolName = request.params.name;
    const args = (request.params.arguments ?? {}) as Record<string, unknown>;

    if (extensionToolNames.has(toolName) && extensions?.handleTool) {
      return extensions.handleTool(ctx, toolName, args);
    }
    if (toolName === "list_tools") return handleListTools(await loadTools(), args);
    if (toolName === "search_tools") return handleSearchTools(await loadTools(), args);
    if (toolName === "tool_info") return handleToolInfo(await loadIndex(), args);
    if (toolName === "call_tool") {
      const requestedName = typeof args["tool_name"] === "string" ? args["tool_name"] : "";
      const tool = (await loadIndex()).get(requestedName);
      if (!tool) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: `forbidden: caller does not have permission for ${requestedName}`,
            },
          ],
        };
      }
      const profile = typeof args["profile"] === "string" ? args["profile"] : undefined;
      // The Dispatcher validates options and reports a bad shape as invalid_argument.
      const options = args["options"] as CallOptions | undefined;
      return handleCallTool(tool, args, makeExecute(profile, options, extra?.signal));
    }
    return {
      isError: true,
      content: [
        {
          type: "text" as const,
          text: `Unknown tool: ${toolName}. Use list_tools or search_tools to discover tools, then call_tool to execute them.`,
        },
      ],
    };
  });

  server.setRequestHandler(ListPromptsRequestSchema, async () => ({
    prompts: extensions?.listPrompts ? await extensions.listPrompts(ctx) : [],
  }));
  server.setRequestHandler(GetPromptRequestSchema, async (request) => {
    if (!extensions?.getPrompt) throw new Error(`Prompt not found: ${request.params.name}`);
    return extensions.getPrompt(ctx, request.params.name);
  });
  server.setRequestHandler(ListResourcesRequestSchema, async () => ({
    resources: extensions?.listResources ? await extensions.listResources(ctx) : [],
  }));
  server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    if (!extensions?.readResource) {
      throw new Error(`Resource not found: ${request.params.uri}`);
    }
    return extensions.readResource(ctx, request.params.uri);
  });

  return server;
}

/** The per-request streamable-HTTP handler wired into ALL /mcp. */
export function createMcpHandler(deps: McpDeps): (ctx: CallContext, request: Request) => Promise<Response> {
  return async (ctx, request) => {
    const { WebStandardStreamableHTTPServerTransport } = await import(
      "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js"
    );
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    const server = await buildMcpServer(deps, ctx);
    await server.connect(transport);
    return transport.handleRequest(request);
  };
}
