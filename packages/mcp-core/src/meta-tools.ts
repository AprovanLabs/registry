import {
  claimsProperty,
  discoverableClaims,
  type ToolArgs,
  type ToolDescriptor,
  type ToolError,
} from "@utdk/protocol";
import { descriptorName, groupTools, searchTools } from "./search.js";

/** A text content block, structurally compatible with the MCP SDK. */
export interface TextContent {
  type: "text";
  text: string;
}

/**
 * Result of a tools/call handler, structurally compatible with the MCP SDK's
 * `CallToolResult`. mcp-core does not depend on `@modelcontextprotocol/sdk`;
 * handlers return fresh object literals so they stay assignable to it.
 */
export interface CallToolResult {
  content: TextContent[];
  isError?: boolean;
}

/** Index descriptors by their `{namespace}.{operation}` name. */
export function indexTools(tools: readonly ToolDescriptor[]): Map<string, ToolDescriptor> {
  return new Map(tools.map((tool) => [descriptorName(tool), tool]));
}

const PROVIDER_FILTER = {
  type: "string",
  description: "Restrict results to this namespace (e.g. 'github' or 'google/drive')",
};

export const META_TOOLS = [
  {
    name: "list_tools",
    description:
      "List available tool names without full schemas. Pass an optional provider to filter results, or group_by to organize them.",
    inputSchema: {
      type: "object" as const,
      properties: {
        provider: PROVIDER_FILTER,
        group_by: {
          type: "string",
          enum: ["provider", "resource"],
          description:
            "Group results by 'provider' (namespace) or by 'resource' (e.g. 'github.repos'). When omitted, returns a flat list of names.",
        },
      },
    },
  },
  {
    name: "search_tools",
    description:
      "Find tools by keyword. Searches tool names, summaries, and descriptions using TF-IDF relevance ranking so the LLM can locate relevant tools without browsing the full catalog.",
    inputSchema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description:
            "Natural language or keyword search (all words must appear in name, summary, or description)",
        },
        provider: PROVIDER_FILTER,
        property: {
          type: "string",
          description:
            "Only tools with a claim promising this property (e.g. 'sees-latest-write'). Their claims are included. A missing claim means unknown.",
        },
        limit: {
          type: "number",
          description: "Maximum number of results to return (default 10)",
        },
      },
    },
  },
  {
    name: "tool_info",
    description:
      "Get the full schema and metadata for a specific tool by name. Use this after list_tools or search_tools to retrieve the complete input schema before calling the tool.",
    inputSchema: {
      type: "object" as const,
      properties: {
        tool_name: {
          type: "string",
          description: "The tool name (e.g. 'github.repos.listForUser')",
        },
        include_lean: {
          type: "boolean",
          description: "Include the Lean source behind each claim that has a law",
        },
      },
      required: ["tool_name"],
    },
  },
  {
    name: "call_tool",
    description:
      "Execute any registered tool by name with the provided arguments. Use tool_info first to get the correct argument schema.",
    inputSchema: {
      type: "object" as const,
      properties: {
        tool_name: {
          type: "string",
          description: "The tool name to execute (e.g. 'github.repos.listForUser')",
        },
        arguments: {
          type: "object",
          description: "Arguments to pass to the tool",
        },
      },
      required: ["tool_name", "arguments"],
    },
  },
];

const json = (value: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
});

const stringArg = (args: Record<string, unknown>, key: string): string | undefined => {
  const value = args[key];
  return typeof value === "string" && value !== "" ? value : undefined;
};

export function handleListTools(tools: readonly ToolDescriptor[], args: Record<string, unknown>) {
  const provider = stringArg(args, "provider");
  const filtered = provider ? tools.filter((tool) => tool.namespace === provider) : tools;
  const groupBy = args["group_by"];
  if (groupBy === "provider" || groupBy === "resource") return json(groupTools(filtered, groupBy));
  return json(filtered.map(descriptorName));
}

export function handleSearchTools(tools: readonly ToolDescriptor[], args: Record<string, unknown>) {
  const query = stringArg(args, "query") ?? "";
  const limit =
    typeof args["limit"] === "number" && args["limit"] > 0 ? Math.floor(args["limit"]) : 10;
  const property = stringArg(args, "property");
  const provider = stringArg(args, "provider");
  if (property === undefined) {
    return json(
      searchTools(tools, query, provider, limit).map((tool) => ({
        name: descriptorName(tool),
        summary: tool.summary,
        effect: tool.effect,
      }))
    );
  }
  const promising = tools.filter(
    (tool) => claimsProperty(tool, property) && (!provider || tool.namespace === provider)
  );
  const results = query
    ? searchTools(promising, query, provider, limit)
    : promising.slice(0, limit);
  return json(
    results.map((tool) => ({
      name: descriptorName(tool),
      summary: tool.summary,
      effect: tool.effect,
      claims: discoverableClaims(tool).claims!.filter(
        (claim) => claim.property === property && !claim.stale
      ),
    }))
  );
}

export function handleToolInfo(
  toolMap: ReadonlyMap<string, ToolDescriptor>,
  args: Record<string, unknown>
) {
  const requestedName = stringArg(args, "tool_name") ?? "";
  const tool = toolMap.get(requestedName);
  if (!tool) {
    return {
      isError: true,
      content: [{ type: "text" as const, text: `Unknown tool: ${requestedName}` }],
    };
  }
  return json({ name: requestedName, ...discoverableClaims(tool, args["include_lean"] === true) });
}

/** The resolved descriptor plus the arguments from the `call_tool` meta-tool. */
export interface ExecuteInput {
  tool: ToolDescriptor;
  args: ToolArgs;
}

/** Transport-agnostic result of executing a tool. */
export type ExecuteResult =
  | { ok: true; data: unknown }
  | { ok: false; error: string; detail?: ToolError };

/** Performs the actual tool execution. */
export type Execute = (input: ExecuteInput) => Promise<ExecuteResult>;

/** Handle a `call_tool` invocation for an already resolved descriptor. */
export async function handleCallTool(
  tool: ToolDescriptor | undefined,
  args: Record<string, unknown>,
  execute: Execute
) {
  const requestedName = stringArg(args, "tool_name") ?? "";
  if (!tool) {
    return {
      isError: true,
      content: [{ type: "text" as const, text: `Unknown tool: ${requestedName}` }],
    };
  }
  const raw = args["arguments"];
  const toolArgs = typeof raw === "object" && raw !== null ? (raw as ToolArgs) : {};
  const result = await execute({ tool, args: toolArgs });
  if (!result.ok) {
    return {
      isError: true,
      content: [
        { type: "text" as const, text: `Error calling ${descriptorName(tool)}: ${result.error}` },
        ...(result.detail
          ? [{ type: "text" as const, text: JSON.stringify({ error: result.detail }) }]
          : []),
      ],
    };
  }
  // An undefined result (e.g. HTTP 204) still needs a text block.
  const text =
    typeof result.data === "string" ? result.data : JSON.stringify(result.data ?? null, null, 2);
  return { content: [{ type: "text" as const, text }] };
}
