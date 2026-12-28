/**
 * Public API of @utdk/mcp-core.
 *
 * Tool catalog + meta-tool handlers consumed by the registry server's MCP
 * surface. Nothing here depends on a specific transport: tool execution is
 * injected via the {@link Execute} callback in {@link handleCallTool}.
 */
export * from "./loader.js";
export * from "./search.js";
export * from "./meta-tools.js";
export * from "./graphql-index.js";
