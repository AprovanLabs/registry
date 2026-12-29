When a call fails, `@utdk/remote` throws a `TransportError` carrying the error fields from the [protocol](/protocol/).

## Handle a failure

```ts
import { createRegistryClient, TransportError } from "@utdk/remote";

const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });

try {
  await registry.call("github", "repos.get", { owner: "octocat", repo: "missing" });
} catch (error) {
  if (error instanceof TransportError) {
    console.error(error.code, error.status, error.message);
    console.error(error.error.upstream);
  }
}
```

Common codes are `invalid_argument`, `unauthenticated`, `permission_denied`, `not_found`, `not_connected`, `rate_limited`, `timeout`, and `upstream_error`. When the provider itself rejected the call, `error.error.upstream` holds its response.

Over HTTP, the same fields arrive in the response body:

```json
{ "error": { "code": "not_found", "message": "Repository not found", "status": 404 } }
```

## Retries and timeouts

The client retries read operations up to 3 times. Writes are not retried automatically. Change the defaults with `policy`:

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({
  baseUrl: "http://localhost:4000",
  policy: {
    timeoutMs: 10_000,
    retry: { attempts: 5 },
    providers: { github: { rateLimit: { rps: 5 } } },
  },
});
```

## Cancel a call

Pass an `AbortSignal` to stop a call that is still running:

```ts
const repo = await registry.call(
  "github",
  "repos.get",
  { owner: "octocat", repo: "hello-world" },
  { signal: AbortSignal.timeout(5_000) },
);
```
