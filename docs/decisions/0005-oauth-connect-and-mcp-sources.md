# 0005. OAuth connect and remote MCP servers

- **Status**: accepted
- **Date**: 2026-12-29

## Context

Registry could exchange and refresh OAuth tokens, but every host had to build
the sign-in flow and find the endpoints in each provider's `package.json`.
Many hosted services now offer their tools only as MCP servers.

## Decision

1. A provider's manifest carries its authorization-code flow in `oauth`. The
   compiler derives it from the spec, `data/registry.json`, and reviewed
   corrections in `data/providers/<provider>.json`. A flow found only in the
   spec is kept when the provider takes a bearer token.
2. Registry runs the flow. The host owns the callback route and passes its
   parameters to `finish`. State is single use, lives ten minutes in memory,
   and is bound to the tenant, the principal, and an optional session value.
   PKCE is on unless a provider's reviewed config turns it off.
3. Apps configured in `oauth.clients` belong to the operator. Their secrets
   stay out of storage and go only to the endpoints in the manifest. They do
   not use the platform quota.
4. The flow stores `workspace-oauth` credentials by default, so calls with no
   person behind them work.
5. A remote MCP server is a provider named `mcp/<name>`. It uses the same
   credentials, profiles, grants, and `Dispatcher` path as any provider.
   Resolution loads one snapshot of its tools, and both the access check and
   the call use that snapshot.
6. Every MCP tool is an action until an admin marks it read-only. The server's
   `readOnlyHint` is only a suggestion. A refresh drops the mark from a tool
   whose description, input schema, or hint changed.
7. Tool lists are stored when a server is connected or refreshed. Discovery
   makes no network requests.
8. OAuth and MCP requests go only to public https addresses. The check runs
   when the socket connects, and redirects to another origin are refused.
9. The MCP client is a small implementation of streamable HTTP for revisions
   2025-03-26 through 2026-07-28. It keeps no
   connection open and compiles no schemas from outside servers.

## Consequences

- Pending sign-ins do not survive a restart or span several instances.
- A source's URL cannot change. Moving to another server means connecting
  again, which starts without grants.
- Providers that answer 401 to an OAuth token get one retry with a renewed
  token. A refresh token the provider rejects fails with `not_connected`.
- OAuth credentials posted to `/credentials` can no longer reach private or
  plain http token endpoints. The transport ignores `HTTPS_PROXY` and fails
  on networks whose DNS maps public names to reserved ranges. An embedding
  host can supply its own `outbound.fetch` there.
- Storage without an `mcpSources` store, such as the interim DynamoDB store,
  cannot connect MCP servers.
