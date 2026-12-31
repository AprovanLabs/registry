Registry gives each API the same call shape: `tools.<api>.<operation>(args)`. Your code names the operation. The registry checks permission, adds the credential, and makes the request.

## Try it without setup

Open the [playground](/playground/) and run the sample script. It reads public GitHub data, so it needs no account.

```ts
export default async function report({ username }) {
  return await tools.github.users.getByUsername({ username });
}
```

## Connect an API

1. Find the API you want in the [API catalog](/apis/).
2. Open its **Authentication** page to see which credential it needs.
<!-- account -->
3. Choose **Connect** and save the credential. You can manage saved credentials and profiles on the [Account page](/account/).
<!-- end -->
<!-- host -->
3. Choose **Connect**, sign in, and save the connection. You can manage your connections on the [Account page](/account/).
<!-- end -->
<!-- catalog -->
3. Start a [registry server](#run-your-own-server) and [save the credential](/docs/credentials/) on it.
<!-- end -->

## Make a call

Each API's **Quickstart** shows a first call. In a script, you call operations through the global `tools` object:

```ts
const repo = await tools.github.repos.get({ owner: "octocat", repo: "hello-world" });
```

From your own Node.js code, connect to a registry server with `@utdk/remote`:

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });
const tools = await registry.tools();

const repo = await tools.github.repos.get({ owner: "octocat", repo: "hello-world" });
```

## Run your own server

Build the registry from source and start the server on port 4000:

```sh
git clone REPO_URL.git
cd registry
pnpm install
pnpm build
pnpm -C packages/registry-server start
```

Then store a credential and call an operation over HTTP:

```sh
curl -X POST http://localhost:4000/credentials \
  -H 'content-type: application/json' \
  -d '{"provider":"github","label":"GitHub","payload":{"type":"bearer_token","token":"<token>"}}'

curl -X POST http://localhost:4000/tools/github/repos.get \
  -H 'content-type: application/json' \
  -d '{"args":{"owner":"octocat","repo":"hello-world"}}'
```

## Next steps

- [Credentials and profiles](/docs/credentials/)
- [Errors and retries](/docs/errors/)
- [Connect an AI assistant with MCP](/docs/mcp/)
