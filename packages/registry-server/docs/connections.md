# Connections for embedding hosts

`@aprovan/registry-server/connections` is for a host that signs people in
itself. A connection is one credential, its profile, and its grant, created
together. The host decides who is calling and which tenant they act in.
Registry holds the admin role, runs every call as a member, and leaves each
decision to the Dispatcher.

```ts
import { openConnections, appFor, oauthAppsFromEnv } from "@aprovan/registry-server/connections";

const apps = oauthAppsFromEnv();
const registry = await openConnections({
  dir: "/data/registry",
  callbackUrl: "https://host.example/connect/callback",
  maxResponseBytes: 5_000_000,
  host: {
    name: "Example",
    offers: (p) => p.kind !== "adapter",
    policy: () => ({ maxConnections: 10 }),
    charge: ({ tenant }) => quota.take(tenant), // throw to refuse
    oauthApp: (_tenant, provider) => appFor(apps, provider),
  },
});

const mine = registry.tenant(`user:${sub}`);
await mine.add({ provider: "github", form: { fields: { token } } });
await mine.call({ id: `user:${sub}`, member: true }, "github", "users.getAuthenticated", {});
```

Set `CREDENTIALS_CIPHER_SECRET`. The API refuses to open without encryption.

## HostAdapter

| Member | Purpose |
| --- | --- |
| `name` | Shown to MCP clients and servers |
| `group` | The group holding each connection's access. Default `connections` |
| `offers(provider)` | Which providers can be connected. Default: generated APIs and model providers |
| `policy(tenant)` | Limits, maximum connections, result size, and whether limits are editable, MCP servers allowed, and raw `add` input (`advanced`) accepted. Defaults to `STRICT_POLICY` |
| `charge(call)` | Runs inside dispatch after grants and rate limits. Throwing refuses the call with `rate_limited` |
| `oauthApp(tenant, provider)` | The OAuth app to use |
| `oauthApps(tenant)` | Further apps whose secrets are removed from results |
| `message(reason, detail)` | Replaces the wording for `not_connected` and `expired` |

`checkHostAdapter(host)` returns problems with an adapter.

## Behavior

- New connections are read-only unless `access: "all"` is given.
- Only arguments and a connection name reach the Dispatcher. Secrets are
  removed from results and errors. Failures are `ConnectionError`, and
  `toToolError()` gives the protocol shape.
- A caller with `member: true` has each connection's access. Other callers
  reach only what `grant` or `setGrants` gave them.
- Without `advanced`, host parameters must be host labels, and Datadog's
  `site` must be a known Datadog site.
- `forget()` deletes everything a tenant holds. `prune(days)` deletes old
  call history.
- `@aprovan/registry-server/connections/catalog` lists providers and reads
  OAuth settings without loading Registry.
