/**
 * Public API of @utdk/mcp-core.
 *
 * Search and meta-tool handlers over `@utdk/protocol` tool descriptors,
 * consumed by the registry server's MCP surface. Nothing here depends on a
 * specific transport: tool execution is injected via the {@link Execute}
 * callback in {@link handleCallTool}.
 */
export * from "./search.js";
export * from "./schema.js";
export * from "./meta-tools.js";
export * from "./graphql-index.js";
