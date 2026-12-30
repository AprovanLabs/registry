# @utdk/mcp-core

## 0.3.0

- `searchTools` matches plurals and common synonyms, ranks everyday operations
  first, and adds partial matches when few tools match every word.
- `compactSchema` trims a large JSON Schema for a model's context.

## 0.2.1

- `search_tools` accepts `property` and returns matching claims. `tool_info` includes Lean source with `include_lean`.
- A failed `ExecuteResult` may include a `detail` `ToolError`, which
  `handleCallTool` appends as a `{ error }` content block.

## 0.2.0

- The handlers work on `ToolDescriptor` lists from `@utdk/protocol`. MCP tool
  names are the qualified `{namespace}.{operation}` form.
- Removed UTCP loading: `ProviderTool`, `loadProviders`, `loadProviderPackage`,
  `parseProviderNames`, `AuthFactory`, `UtdkAuthConfig`,
  `outputSchemaFromOutputs`, `normalizeInputSchema`, and `normalizeOutputSchema`.
- `searchTools` returns descriptors. `groupTools` groups by `provider` or
  `resource` instead of tag. `tool_info` returns the full descriptor.
- Added `indexTools` and `descriptorName`.
- `getProviderImportBase` always returns `@utdk/clients/{provider}`.
