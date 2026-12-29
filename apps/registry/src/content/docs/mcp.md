The Model Context Protocol (MCP) lets AI assistants discover and call tools. Registry serves its APIs over MCP, so an assistant can use the same operations your code does.

## Endpoint

| Where | URL |
| --- | --- |
| Hosted registry | `HOSTED_MCP` |
| Your own server | `http://localhost:4000/mcp` |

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

Use the `tool_name` that `search_tools` returns. On a registry server it combines the provider and the operation:

```json
{
  "name": "call_tool",
  "arguments": { "tool_name": "github.users.getByUsername", "arguments": { "username": "octocat" } }
}
```

## Authentication

The hosted endpoint supports OAuth discovery. Clients that support MCP OAuth open a sign-in page automatically. Other clients send a token in the `Authorization` header.

Calls go through the same permission checks as every other registry call. Administrators manage access on the [Permissions page](/admin/permissions/).

## Troubleshooting

| Problem | What to check |
| --- | --- |
| 401 | The token is missing or expired. Sign in again from your client. |
| 403 | You don't have access to that tool. Ask an administrator for a grant. |
| No tools listed | Connect a credential for the provider you want to use. |
