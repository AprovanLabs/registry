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

The **global alias** is the JavaScript identifier bound under `tools`. It is
the camelCase form of the namespace, split on `/` and any other
non-alphanumeric character:

| Namespace | Global alias |
| --- | --- |
| `github` | `github` |
| `google/drive` | `googleDrive` |
| `google-cloud-run` | `googleCloudRun` |
| `synthetic.new` | `syntheticNew` |

`deriveGlobalAlias` is the only implementation of this rule. Storage,
authorization, and dispatch always use the canonical namespace.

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

For HTTP operations, `GET` and `HEAD` are observations and every other method
is an action. An unknown effect is treated as an action.

`outputSchema` describes the value inside `data`, as
[ADR 0001](adr/0001-tool-response-envelope.md) requires. Streaming operations
carry no `outputSchema`.

### Pagination

| Field | Meaning |
| --- | --- |
| `type` | `cursor`, `offset`, or `page`. |
| `cursorParam`, `offsetParam`, `pageParam` | Argument that selects the page. |
| `limitParam` | Argument that sets the page size. |
| `resultsKey` | Result field holding the items. |
| `nextCursorKey` | Result field holding the next cursor. |
| `linkHeader` | The next page comes from a `Link` response header. |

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
`protocolVersion`, `namespace`, `title`, optional `baseUrl` and `auth`, and the
list of `tools`. Each tool's `namespace` matches the manifest's, and each
`operation` is unique.

`auth` describes what a credential must contain: a `kind` (`none`, `bearer`,
`api_key`, `basic`, `fields`, `oauth2`), named `fields` placed in a header or
query parameter, optional `defaultHeaders`, and `hostParams` that fill
placeholders in `baseUrl`.

The gateway builds `ProviderClientOptions` from the selected profile and
credential. `ProviderClient.call` returns the unwrapped value and honors
`context.signal`.

## Discovery

| Route | Response |
| --- | --- |
| `GET /tools` | `ToolListResponse` |
| `GET /tools/namespaces` | `NamespaceListResponse` |
| `GET /tools/search?q=…` | `ToolListResponse` |

`/tools` and `/tools/search` accept `namespace`, `limit`, and `cursor` query
parameters, and `/tools/search` accepts `q`. When more results remain, the
response carries `nextCursor`, which the caller sends back as `cursor`.

Each `NamespaceInfo` has the canonical `id` and `name`, the `globalAlias`, a
`kind` (`core`, `interface`, `provider`, `llm-alias`), a label and description,
and the profiles available to the tenant.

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

`baseUrl`, `headers`, and `auth` are transport configuration. They belong on
the profile and are rejected in `options`.

In code, `tools.github.client("work")` pins a profile and
`tools.github.client({ name: "work", options })` also pins call options for
later calls on the returned handle.

### Headers

| Header | Purpose |
| --- | --- |
| `Authorization` | Caller's bearer token or API key. |
| `X-Registry-Tenant` | Tenant the request runs in. |
| `X-Registry-Source` | Telemetry source: a type name or a JSON object. |

## Results

Success returns a `ToolResult`:

```json
{ "data": { "files": [] }, "meta": { "requestId": "…", "durationMs": 42 } }
```

An absent result is sent as `null` so both keys are always present. Clients
unwrap a body only when `data` and `meta` are its sole keys;
`unwrapToolResult` does this.

Streams bypass the envelope. Streamed calls answer with
`text/event-stream` or the provider's own stream.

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

`rate_limited` may include `retryAfterMs`. Provider 4xx responses keep their
status and are classified by it, with the provider's answer in `upstream`.
Provider 5xx responses become `upstream_error` (502), except where the status
names a retryable condition such as 503 or 504.

Only `observation` calls should be retried automatically, and only for
`rate_limited`, `unavailable`, and `timeout`.

## Transports

HTTP, MCP, the script sandbox, and embedded hosts are front ends to the same
protocol. Each resolves a call to `(namespace, operation, args, profile,
options)` and hands it to the one gateway `Dispatcher`. `@utdk/remote` is the
reference client.

## Current implementation status

`docs/protocol.md` is the target contract. These parts already run on it:

- Naming and global aliases in the bundler, `@utdk/remote`, the gateway, and
  the script sandbox.
- `ToolEffect`, `PaginationHint`, and `StreamingMode`.
- Generated providers ship `manifest.json` and default-export a
  `ProviderDefinition`. That export also forwards calls to the older lazy
  client, and the `create<Provider>Client` factories remain.
- `NamespaceInfo`, the tool routes, the tenant and source headers, the call
  body's shape, and the success envelope.

These parts still use their earlier forms until they are migrated:

- The gateway does not yet read `ProviderManifest` files.
- `GET /tools` and contracts list the older `ToolEntry` shape without paging.
- The gateway still answers failures with `{ "error": "<message>" }` and maps
  provider failures to 502. `TransportError.detail` in `@utdk/remote` classifies
  these by status.
- The gateway validates `options` but does not yet apply them, and accepts an
  extra `credential` field for one-off calls.
- `@utdk/remote` still sends tenant scope in the workspace gateway's header.
