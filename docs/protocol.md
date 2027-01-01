# UTDK protocol

The UTDK protocol describes how a caller discovers tools and calls them through
a gateway. `tools.<alias>.<operation>(args)` in code becomes
`POST /tools/{namespace}/{operation}` on the wire. The gateway authorizes the
call, attaches credentials, and runs it against a provider or a contract
implementation.

[`@utdk/protocol`](../packages/protocol) holds the TypeScript definitions and
validators. It has no dependencies. Protocol version: **1**.

## Naming

A **namespace** is the canonical name of a provider or contract. Generated
provider names are lowercase `[a-z0-9-]` segments joined by `/`, such as
`github` or `google/drive`. Dots are reserved for the operation path.

An **operation** is a dot-separated path inside a namespace, such as
`repos.get`. The qualified tool name is `{namespace}.{operation}`.

Code reaches a namespace through its **tools path**, one camelCase member per
`/` segment: `tools.aws.dynamodb.getItem(args)`. Every namespace is also bound
under its flat **global alias**, the camelCase form of the whole name.

| Namespace | Tools path | Global alias |
| --- | --- | --- |
| `github` | `github` | `github` |
| `aws/dynamodb` | `aws.dynamodb` | `awsDynamodb` |
| `google/drive` | `google.drive` | `googleDrive` |
| `google-cloud-run` | `googleCloudRun` | `googleCloudRun` |
| `synthetic.new` | `syntheticNew` | `syntheticNew` |

A namespace has no nested path, and keeps only its flat alias, when:

- a top-level namespace or flat alias already owns its first member, as
  `github` does for `github/vcs`;
- another namespace sits above or below the same path (`a/b` and `a/b/c`);
- a member would start with a digit or be a reserved name such as `client`
  or `then`.

`deriveToolsPath`, `nestedToolsPaths`, and `deriveGlobalAlias` are the only
implementations of these rules. Storage, authorization, and dispatch always
use the canonical namespace.

## Tool descriptors

A `ToolDescriptor` describes one callable operation.

| Field | Meaning |
| --- | --- |
| `namespace` | Canonical namespace. |
| `operation` | Operation path. |
| `summary` | One-line human summary. |
| `description` | Optional longer text. |
| `effect` | `observation` reads state; `action` changes it. |
| `inputSchema` | JSON Schema for `args`. |
| `outputSchema` | JSON Schema for the unwrapped result. |
| `pagination` | Optional paging metadata. |
| `streaming` | `response`, `session`, or `false` (default). |
| `deprecated` | Optional flag. |
| `claims` | Optional reviewed statements about behavior. See [Claims](claims.md). |

For HTTP operations, `GET` and `HEAD` are observations and every other method
is an action. An operation backed by a fixed GraphQL query is an observation.
A reviewed correction can mark a `GET` operation that changes state as an
action. An unknown effect is treated as an action.

`outputSchema` describes the value inside `data`, as
[ADR 0001](adr/0001-tool-response-envelope.md) requires. Streaming operations
carry no `outputSchema`.

Contracts describe their operations with the same descriptor. Each contract
package exports a `<contract>ToolDescriptors(namespace, …)` factory, built
with `contractDescriptors`, and hand-written adapter modules export its result
as `tools`. Host-registered native services declare descriptors without
`namespace`, which comes from the key they are registered under.

### Pagination

| Field | Meaning |
| --- | --- |
| `type` | `cursor`, `offset`, or `page`. |
| `cursorParam`, `offsetParam`, `pageParam` | Argument that selects the page. |
| `limitParam` | Argument that sets the page size. |
| `resultsKey` | Result field holding the items. |
| `nextCursorKey` | Result field holding the next cursor. |
| `linkHeader` | The next page comes from a `Link` response header and arrives in `meta.pagination`. |

### Streaming

- `response`: the call returns a byte stream.
- `session`: the call opens a session the caller writes to and reads from.

## Provider modules

Every provider module default-exports a `ProviderDefinition` created with
`defineProvider`:

```ts
export default defineProvider({
  namespace: "github",
  manifest: () => import("./manifest.json", { with: { type: "json" } }).then((m) => m.default),
  createClient: async (options) => ({ call: (operation, args, context) => run(operation, args, options, context) }),
});
```

`manifest()` returns a `ProviderManifest`, stored as a standalone JSON file so
the runtime never needs to parse the source API specification. It holds
`protocolVersion`, `namespace`, `title`, optional `baseUrl`, `auth`, and
`oauth`, and the
list of `tools`. Each tool's `namespace` matches the manifest's, and each
`operation` is unique.

`auth` describes what a credential must contain: a `kind` (`none`, `bearer`,
`api_key`, `basic`, `fields`, `oauth2`), named `fields` placed in a header,
query parameter or a base-URL path placeholder, or used by the client to
sign requests (`signature`), optional `defaultHeaders`, and `hostParams` that fill
placeholders in `baseUrl`. `basic` combines its two fields, username and
password, into an `Authorization: Basic` header. `requiredHostParams` lists
the host parameters a gateway must receive before it sends a credential.
`defaultHeaders` go on every request, and a declared header argument can
override one. `ProviderDefinition.auth` may expose the same `auth` without
reading the manifest.

The gateway builds `ProviderClientOptions` from the selected profile and
credential. `ProviderClient.call` returns the unwrapped value and honors
`context.signal`. It reports header-borne paging through
`context.onPagination` and fails with a `ToolCallError` carrying a `ToolError`.

Hand-written adapters export a `create<Provider>Client` factory and `tools`.
An optional `adapter: AdapterDeclaration` export names the profile options
forwarded to that factory and how a `fields` credential becomes its secret.
An error an adapter throws with a `status` is classified by that status.

## Discovery

| Route | Response |
| --- | --- |
| `GET /tools` | `ToolListResponse` |
| `GET /tools/namespaces` | `NamespaceListResponse` |
| `GET /tools/search?q=…` | `ToolListResponse` |

`/tools` and `/tools/search` accept `namespace`, `limit`, `cursor`, `property`,
and `lean` query parameters, and `/tools/search` accepts `q`. When more results remain, the
response carries `nextCursor`, which the caller sends back as `cursor`. `limit`
defaults to 100 and accepts at most 1000.

Search returns the descriptors whose name, summary, and description together
match every word of `q`, most relevant first. Plurals and common synonyms
match, and short, everyday operations rank above specialized ones. When fewer
than three tools match every word, tools matching most words follow. With no `q` it lists tools as
`/tools` does.

`property` keeps only tools that have a current claim promising that property.
Tools left out make no claim either way. Claims omit their Lean source unless
`lean=true`. Claims describe behavior and never affect authorization.

Discovery is scoped to a tenant and lists:

- native services registered by the host;
- interfaces that resolve to an implementation, using the contract
  descriptors of that implementation under the interface namespace;
- each provider the tenant holds a credential for, using every tool in its
  `ProviderManifest` or its `tools` export;
- each remote MCP server the tenant connected, as `mcp/<name>`;
- LLM aliases. An alias that is also a catalogue provider (`openai`,
  `anthropic`, `gemini`) lists that provider's manifest and dispatches its own
  operations there. It also lists `createChatCompletion` when the manifest
  lacks it. Other aliases list and run only the chat operations.

A caller limited by [profile grants](#profile-grants) sees only the namespaces
in which it holds a grant and, under `read` access, only observations. When
the caller holds grants on several profiles of one namespace, the widest
access decides what is listed, and each call is still checked against its own
profile. `NamespaceInfo.profiles` names only the profiles the caller may use.

Each `NamespaceInfo` has the canonical `id` and `name`, the `globalAlias`, a
`kind` (`core`, `interface`, `provider`, `llm-alias`), a label and description,
and the profiles available to the tenant.

## Contracts

A contract is a namespace such as `sql` or `vfs` that several providers
implement. Its package's `compat.json` lists those implementations, and a
profile binds the namespace to one of them.

- Every contract operation declares an `outputSchema` or a stream.
- `@utdk/<contract>/conformance` exports `<contract>Conformance`, cases built
  on `@utdk/protocol/conformance`. They call the contract by operation path
  and check each result against its output schema, so one suite runs against
  a client in-process or through a gateway.
- An implementation that runs in an embedding host declares `"host": true`.
  The host supplies it in `hostImplementations` when it creates a registry
  server, as a `call` function or an adapter `module`. `call` receives the
  resolved binding, options, and credential.
- Without a default profile, an ungoverned server picks the first available
  credentialless implementation, then the first available one with a
  credential. Host entries with no host implementation and entries whose
  availability probe fails are skipped. `GET /tools/namespaces` marks them
  `unavailable`. When nothing remains, the call fails with `not_connected`, or
  with `unavailable` if no implementation can run on this server.
- `llm` runs every chat provider through `@utdk/llm/adapter`.
- `stt.open` starts a session and returns `sessionId`. The same caller then
  uses `stt.push` to send audio and collect events, and `stt.close` for the
  final transcript. Sessions live in the server process that opened them.
- Adapter binding options, such as an S3 `bucket`, come only from the profile.

### Agent runs

`agent.run` takes three optional fields. A runtime declares support in its
capabilities and refuses a field it lacks with 501. Only a runtime that
supports a field lists it in its input schema.

| Field | Capability | Meaning |
| --- | --- | --- |
| `background` | `background` | Return once the run is accepted. Follow it with `get`. |
| `idempotencyKey` | `idempotent` | 1 to 200 characters. Repeating it for the same caller returns the existing run and starts nothing. |
| `mcp` | `mcp` | Up to 8 `{ name, url, token?, expiresAt? }` servers lent to this run. The token is sent as a bearer token and never appears in a run or an error. |

### Remote agents

`@utdk/agent/remote` carries the agent contract over HTTP.
`createRemoteAgentClient` is the client and `createAgentHandler` serves any
driver. The serving host authenticates requests.

| Request | Body | Response |
| --- | --- | --- |
| `GET /capabilities` | | `AgentCapabilities` |
| `POST /runs` | `AgentRunArgs` | `AgentRun` |
| `GET /runs/:id` | | `AgentRun`, or 404 |
| `POST /runs/:id/cancel` | `{}` | `{ cancelled }` |
| `POST /runs/:id/results` | `{ results }` | `AgentRun` |
| `GET /runs/:id/files?path=` | | `AgentFileEntry[]` |
| `GET /runs/:id/file?path=` | | `AgentFileBody` |
| `PUT /runs/:id/file` | `{ path, content, encoding? }` | `AgentFileEntry` |

Bodies are JSON. A failure has a 4xx or 5xx status and
`{ "error": { "message": "…" } }`. Run ids are percent-encoded in paths. The
client follows no redirects.

## Calls

```http
POST /tools/google%2Fdrive/files.list
Authorization: Bearer <token>
X-Registry-Tenant: <tenant>
Content-Type: application/json

{ "args": { "pageSize": 10 }, "profile": "work", "options": {} }
```

Both path segments are percent-encoded. The body is a `ToolCallRequest`:

| Field | Meaning |
| --- | --- |
| `args` | Operation arguments. Required object. |
| `profile` | Profile name. Omitted means `default`. |
| `options` | Call-site options that override the profile's options. |
| `stream` | When `true`, ask for a streamed response. |
| `credential` | Optional one-off provider credential, never stored. |

Options resolve as call-site options over profile options over implementation
defaults. On the operations a contract marks to receive defaults, the merged
options fill any unset `args`. On every other operation, the call-site options
alone fill unset `args`. An explicit argument always wins over an option.

`baseUrl`, `headers`, `auth`, `credentials`, and `hostParams` are transport
configuration. They belong on the profile and are rejected in `options`.

`credential` is `{ "type": "bearer_token", "token": "…" }`,
`{ "type": "api_key", "value": "…", "name"?: "X-Header" }`, or
`{ "type": "fields", "fields": { "username": "…", "password": "…" } }`. Each
form may add `hostParams`. It replaces the profile's credential for that call
and does not change authorization. A server started with
`GATEWAY_EPHEMERAL_CREDENTIALS=0` refuses it.

In code, `tools.github.client("work")` pins a profile and
`tools.github.client({ name: "work", options })` also pins call options for
later calls on the returned handle.

### Headers

| Header | Purpose |
| --- | --- |
| `Authorization` | Caller's bearer token or API key. |
| `X-Registry-Tenant` | Tenant the request runs in. |
| `X-Registry-Source` | Telemetry source: a type name or a JSON object. |

Omitting `X-Registry-Tenant` uses the caller's default tenant. A request that
names a tenant runs in that tenant or is refused with `permission_denied`.

### Cancellation and timeouts

Closing the connection before the response arrives cancels the call and aborts
the upstream request. Exceeding the call's timeout also aborts it and answers
`timeout`. In-process callers pass an `AbortSignal`.

### Cross-origin access

A separately hosted browser app needs its origin allowed on the server with
`REGISTRY_CORS_ORIGINS` (comma-separated, or `*`) or the `cors` option of
`createRegistryServer`. Cross-origin access is off by default. Preflight
requests are answered before authentication.

## Credentials

The dispatcher selects a credential from the resolved profile and builds the
provider's transport options from it and the provider's `auth`:

| Credential | Placement |
| --- | --- |
| `fields` | Each value fills the `AuthField` with the same `id`. A key that names a host parameter fills that parameter. Missing required or unknown fields fail with `invalid_argument`. |
| `bearer_token` | `Authorization: Bearer …` |
| `api_key` | The named header when one is given. Otherwise the provider's only auth field, or `X-Api-Key`. |
| OAuth | Exchanged for an access token and sent as a bearer token. |

When a provider's only secret sits in the path of its base URL, as Telegram's
bot token does, that secret is a `path` auth field rather than a host
parameter. A `bearer_token` or unnamed `api_key` fills it too.

An auth field's `prefix` goes before its value. A value that starts with an
entry of `omitPrefixFor` is sent bare, whichever credential type carried it.

For a host parameter, the credential's `hostParams` value wins, followed by
the profile's `options.hostParams` value and then the provider default. Values are plain hostname or
path segments. Credentials a caller names as arguments never replace the
injected ones.

### OAuth connect

A manifest's optional `oauth` describes an authorization-code flow:
`authorizationUrl`, `tokenUrl`, the declared `scopes`, and optionally
`defaultScopes`, `readScopes`, and provider quirks. The server runs that flow
when it has a redirect URI (`REGISTRY_OAUTH_REDIRECT_URI` or
`oauth.redirectUri`). The host serves that URI.

| Route | Body | Response |
| --- | --- | --- |
| `GET /oauth/providers` | | `{ providers }`, each with `configured`, `scopes`, `defaultScopes`, `readScopes`, and required `hostParams` |
| `POST /oauth/start` | `{ provider }` or `{ mcp: { name, url } }` or `{ credentialId }` | `{ authorizationUrl, state, expiresAt, provider, scopes }` |
| `POST /oauth/finish` | `{ state, code }` or `{ state, error }` | `{ provider, credential, profile?, source?, scopes, context? }` |

`start` also takes `scopes`, `access` (`read` picks the read-only scopes and
changes no grant), `label`, `level`, `hostParams`, `client`, `binding`, and
`context`. `finish` takes the callback's `iss` and `errorDescription` and must
repeat `binding`. A state works once, for the caller who started it, within
ten minutes. Credentials default to `workspace-oauth`. `credentialId` replaces
the tokens of an existing credential and keeps its profiles and grants.

The Dispatcher renews an expired token, and renews once more when a provider
answers 401. When only a new sign-in can help, the call fails with
`not_connected`.

### Remote MCP servers

An admin connects a streamable HTTP MCP server (revisions 2025-03-26 through
2026-07-28) as the provider `mcp/<name>`.

| Route | Body | Response |
| --- | --- | --- |
| `GET /mcp-sources` | | `{ sources }` |
| `POST /mcp-sources` | `{ name, url, label?, credential? }` | `{ source, credential?, profile }` |
| `GET /mcp-sources/{name}` | | `{ source }` with its tools |
| `PATCH /mcp-sources/{name}` | `{ readOnly: [operation] }` | `{ source }` |
| `POST /mcp-sources/{name}/refresh` | | `{ source }` |
| `DELETE /mcp-sources/{name}` | | `{ ok: true }` |

`credential` is a `bearer_token` or an `api_key` with an optional
`headerName`. Servers that use OAuth connect through `POST /oauth/start`.
Connecting creates the `default` profile and grants it to the caller. Removing
a source removes its profiles, grants, and credentials.

Tool names become identifiers, so `get-issue` is called as `get_issue`. Every
tool is an `action` until an admin lists it in `readOnly`.
`suggestedReadOnly` reports the server's unverified hint. A refresh keeps the
mark only on tools that did not change.

A result is the tool's `structuredContent`, else its text, parsed when it is
one JSON object or array, else `{ content }`. A tool error fails with
`upstream_error`, as does a tool that asks for interactive input. Responses over 2 MiB fail for observations and return
`{ truncated: true, note }` for actions. Calls time out after 60 seconds.

OAuth and MCP requests reach public https addresses only.

## Results

Success returns a `ToolResult`:

```json
{ "data": { "files": [] }, "meta": { "requestId": "…", "durationMs": 42 } }
```

An absent result is sent as `null` so both keys are always present. Clients
unwrap a body only when `data` and `meta` are its sole keys;
`unwrapToolResult` does this.

When a provider sends a `Link` header, `meta.pagination` holds
`{ "next": { "<param>": "<value>" } }`, the query parameters of the next
page, or `{ "next": null }` on the last page.

Streams bypass the envelope. A call with `stream: true` answers with
`text/event-stream` right away. A failure after that point arrives as an event
whose data is a `ToolErrorResponse`. A provider that streams on its own
answers with its byte stream.

## Errors

Failures use a non-2xx status and a `ToolErrorResponse`:

```json
{
  "error": {
    "code": "not_found",
    "message": "Repository not found",
    "status": 404,
    "requestId": "…",
    "upstream": { "status": 404, "body": { "message": "Not Found" } }
  }
}
```

| Code | Default status |
| --- | --- |
| `invalid_argument` | 400 |
| `unauthenticated` | 401 |
| `permission_denied` | 403 |
| `not_found` | 404 |
| `conflict` | 409 |
| `not_connected` | 412 |
| `rate_limited` | 429 |
| `cancelled` | 499 |
| `internal` | 500 |
| `upstream_error` | 502 |
| `unavailable` | 503 |
| `timeout` | 504 |

Every route on the registry server uses this shape. `rate_limited` may include
`retryAfterMs`, repeated in seconds as a `Retry-After` header. Validation
failures, including a missing path parameter, are `invalid_argument`. Unknown
namespaces and operations are `not_found`. A missing user connection is
`not_connected`; a status other than the default is possible when the server
reports the underlying condition. Provider 4xx responses keep their status and
are classified by it, with the provider's answer in `upstream`. A network
failure reaching the provider is `unavailable`.
Provider 5xx responses become `upstream_error` (502), except where the status
names a retryable condition such as 503 or 504.

Only `observation` calls should be retried automatically, and only for
`rate_limited`, `unavailable`, and `timeout`.

## Transports

HTTP, MCP, the script sandbox, and embedded hosts are front ends to the same
protocol. Each resolves a call to `(namespace, operation, args, profile,
options)` and hands it to the one gateway `Dispatcher`, which applies profile
grants, resource grants, limits, call options, and cancellation.

### Profile grants

A member needs a grant on the profile a call resolves to. Each grant has an
`access` level. `all` admits every operation. `read` admits operations whose
`effect` is `observation` and refuses the rest, including operations with no
descriptor, with `permission_denied`. Admins set the level with
`POST /profiles/{id}/grants` and `{ "subject": { "kind", "id" }, "access" }`.

Embedded hosts and the `run_script` tool can narrow a run to some providers
with `narrowedTo`. An empty list allows none. Native services registered by a
host have no profiles, so neither grants nor narrowing apply to them.

### Resource grants

When the caller holds resource grants for a capability (`namespace.operation`,
`namespace.*`, or `*`), the Dispatcher checks the call's resource against
them. That resource is `args.resource`, else `args.to`, else `args.url`, after
options are applied. Embedded hosts may pass `resource` to `dispatch` directly.

### MCP

The streamable-HTTP `/mcp` endpoint serves four meta-tools over the same
descriptors discovery lists:

| Meta-tool | Purpose |
| --- | --- |
| `list_tools` | Qualified tool names, optionally filtered by namespace or grouped. |
| `search_tools` | The same search as `GET /tools/search`, returning name, summary, and effect. With `property`, `query` is optional and matching claims are included. |
| `tool_info` | The full `ToolDescriptor` for one tool. `include_lean` adds the Lean source of its claims. |
| `call_tool` | Dispatches one tool with `arguments` and optional `profile` and `options`. |

`tool_name` is the qualified `{namespace}.{operation}` name.

A failed `call_tool` includes a `ToolErrorResponse` as its last content block.

### Script sandbox

The sandbox binds the same `tools` global. `.client(…)` carries the profile
and options to dispatch outside `args`. A failed call rejects with an `Error`
that has the `ToolError` fields, so `err.code` and `err.status` are available
in scripts. The run deadline or cancellation aborts the in-flight call.

### Reference client

[`@utdk/remote`](../packages/remote) is the reference client.

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({
  baseUrl: "http://localhost:4000",
  token: "apr_…",
  tenant: "default",
});

const repo = await registry.call("github", "repos.get", { owner: "o", repo: "r" });
for await (const item of registry.paginate("github", "repos.listForUser", { username: "o" })) {
  console.log(item);
}
for await (const chunk of registry.stream("openai", "createChatCompletion", { messages: [] })) {
  console.log(chunk);
}
```

- Failures reject with a `TransportError` whose `error` is the `ToolError`.
- Observations retry up to three times on retryable codes. The client looks
  up the effect from discovery the first time a call fails. Actions are never
  retried.
- Timeouts default to 30 seconds and abort the request. Per-call settings are
  `profile`, `callSiteOptions` (sent as `options`), `tenant`, `credential`,
  `signal`, and `policy`.
- `paginate` follows the descriptor's pagination metadata, including
  `meta.pagination` for `linkHeader` operations.
- `allTools`, `searchTools`, `namespaces`, and `tools()` cover discovery.
  `withTenant` returns a client for another tenant.
- `request(path, { method, body })` sends management requests, such as
  `GET /profiles` or `POST /credentials`, with the same headers and errors.

#### Calling a host gateway

A host that embeds registry-server can serve the same routes under its own
base URL and read the caller's token and tenant from its own headers. Point
the client at that URL and name the headers the host reads:

```ts
const gateway = createRegistryClient({
  baseUrl: "https://host.example/registry-api",
  token: () => getAccessToken(),
  tenant: tenantId,
  authHeader: hostAuthHeader,
  tenantHeader: hostTenantHeader,
});
```

The client sends `Bearer <token>` in `authHeader`. Both options default to the
[standard headers](#headers).

## Website host

The Registry website built with `PUBLIC_SESSION_MODE=host` gets sign-in,
connections, and tool calls from a separate service, the **host**, at the
origin in `PUBLIC_HOST_URL`. The host owns identity, accounts, and stored
credentials. The website keeps no token and builds no account pages.

### Requests

The website sends every request with `credentials: "include"`, so the host
identifies the caller by its cookie. The host allows CORS with credentials for
the website's origin, the methods `GET` and `POST`, and the request header
`content-type` only. The website sends no `Authorization`, `X-Registry-Tenant`,
or `X-Registry-Source` header. Every `POST` has a JSON body and
`content-type: application/json`.

Because the cookie travels with cross-origin requests, serve the host on the
same site as the website, such as a subdomain of it.

### Session

`GET /session` always answers 200. Signed out:

```json
{ "signedIn": false, "signInUrl": "https://host.example/auth/login" }
```

Signed in:

```json
{
  "signedIn": true,
  "user": { "name": "ada@example.com" },
  "signOutUrl": "https://host.example/auth/logout",
  "accountUrl": "https://host.example/account",
  "connectUrl": "https://host.example/account/connect",
  "links": [{ "label": "Open Workspace", "href": "https://workspace.example/" }]
}
```

`links` is optional. Its entries appear in the account menu after **Account**.

All URLs are absolute. `signInUrl`, `signOutUrl`, `accountUrl`, and
`connectUrl` must be on the host's origin. A link's `href` must use https, or
http on `localhost` or `127.0.0.1`. The website asks once per page. When the
host is unreachable, takes longer than five seconds, or sends an answer that
breaks these rules, the website behaves as a catalog without sign-in.

- **Sign in.** The browser navigates to `signInUrl` with the query parameter
  `return`, the absolute URL of the current page.
- **Connect.** The browser navigates to `connectUrl` with `provider`, a
  provider id such as `github` or `google/drive`, and `return`.
- **Sign out.** The website sends `POST signOutUrl` with the body `{}`. The
  host answers `{ "next"?: "<url>" }`. The browser navigates to `next`, which
  may be on another origin, such as an identity provider's, under the same
  rule as link hrefs. Without a usable `next`, the page reloads.

The host should check that `return` points at the website before following it.

### Connections

`GET /connections` lists the caller's connections and answers 401 when nobody
is signed in.

```json
{
  "connections": [
    { "provider": "github", "namespace": "github", "name": "default", "access": "read" }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `provider` | Provider id, as passed to `connectUrl`. |
| `namespace` | Namespace that calls for this connection use. It differs from `provider` when the provider is reached through a contract. |
| `name` | Profile name. |
| `access` | `read` or `all`, as in [profile grants](#profile-grants). |

The website matches a provider by `provider`, and falls back to `namespace`
when no connection has that provider. A call without a chosen profile uses the
connection named `default`. When none of the matches has that name, the
website sends the first match's `name` as `profile`.

### Host calls

`POST /tools/{namespace}/{operation}` uses the [call](#calls),
[result](#results), and [error](#errors) formats above. The host accepts only
`args` and `profile` and refuses `options`, `credential`, and `stream`. A call
to a provider without a connection fails with 412 `not_connected`.

The website sends only those two fields, except that it passes on non-empty
call-site `options` from a playground script for the host to refuse. It does
not run streaming tools or offer one-time credentials. Public reads of
providers without a connection go from the browser straight to the provider.
The website uses no other route of the host.

## Implementation status

The server and client implement this document. One older surface remains:
generated providers still export their `create<Provider>Client` factories,
and their default export also forwards calls to a lazy client.
