The Model Context Protocol (MCP) lets AI assistants discover and call tools. Registry serves its APIs over MCP, so an assistant can use the same operations your code does.

## Endpoint

<!-- host -->
If the service you sign in to offers MCP access, your [Account page](/account/) shows its address and how to connect. The rest of this page describes a self-hosted server.

<!-- end -->
A [self-hosted registry server](/docs/self-hosting/) serves MCP at `/mcp`, for example `http://localhost:4000/mcp`.

Add the URL as a remote MCP server in your client. The server exposes the tools of the providers you have connected.

## Tools

| Tool | What it does |
| --- | --- |
| `list_tools` | Lists available tool names, optionally for one `provider`. |
| `search_tools` | Finds tools that match a `query`. |
| `tool_info` | Returns the input schema for a `tool_name`. |
| `call_tool` | Runs a `tool_name` with `arguments`. |
| `run_script` | Runs a short script that calls several tools. Available when authentication is on. |
| `schema_lookup` | Looks up a GraphQL provider's schema. |

## Example call

```json
{ "name": "search_tools", "arguments": { "query": "create pull request", "provider": "github" } }
```

Use the `tool_name` that `search_tools` returns. It combines the provider and the operation:

```json
{
  "name": "call_tool",
  "arguments": { "tool_name": "github.users.getByUsername", "arguments": { "username": "octocat" } }
}
```

## Authentication

When your server has authentication on, clients send an API key or bearer token in the `Authorization` header: `Authorization: Bearer <token>`.

Calls go through the same permission checks as every other registry call. Administrators manage access with [profile grants](/docs/credentials/#share-a-profile).

## Connect another MCP server

A self-hosted server can add the tools of a remote MCP server that uses streamable HTTP. An admin connects it with `POST /mcp-sources` and `{ "name": "acme", "url": "https://…", "credential": { "type": "bearer_token", "token": "…" } }`, or with OAuth through `POST /oauth/start`. Its tools appear under `mcp/acme` and follow the same grants and limits as other providers.

Every tool counts as a write until an admin marks it read-only with `PATCH /mcp-sources/acme` and `{ "readOnly": ["search"] }`.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| 401 | The token is missing, revoked, or expired. Check the `Authorization` header your client sends. |
| 403 | You don't have access to that tool. Ask an administrator for a grant. |
| No tools listed | Connect a credential for the provider you want to use. |
