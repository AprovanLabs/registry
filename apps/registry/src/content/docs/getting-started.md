Registry is one place to connect the APIs you use, such as GitHub, Stripe, and Slack. Your code and AI agents call every API the same way, and Registry keeps the API keys on its server.

## How a call works

Every call names an API, an operation, and its arguments: `tools.<api>.<operation>(args)`.

```ts
const repo = await tools.github.repos.get({
  owner: "octocat",
  repo: "hello-world",
});
```

Registry then:

1. Checks that the caller is allowed to make the call.
2. Adds the saved credential for that API.
3. Sends the request to the provider and returns the result.
4. Records the call in an audit log.

## Try it without setup

Open the [playground](/playground/) and run the sample script. It reads public GitHub data, so it needs no account.

```ts
export default async function report({ username }) {
  return await tools.github.users.getByUsername({ username });
}
```

## Connect an API

<!-- invite -->
Hosted Registry is invite-only for now. Without an invite, [run your own server](#run-your-own-server).

<!-- end -->
1. Find the API you want in the [API catalog](/apis/).
2. Open its **Authentication** page to see which credential it needs.
<!-- account -->
3. Choose **Connect** and save the credential. You can manage saved credentials and profiles on the [Account page](/account/).
<!-- end -->
<!-- host -->
3. Choose **Connect**, sign in, and save the connection. You can manage your connections on the [Account page](/account/).
4. Choose **Try it** on the API page, or call the API from the [playground](/playground/).
<!-- end -->
<!-- catalog -->
3. Start a [registry server](#run-your-own-server) and [save the credential](/docs/credentials/) on it.
<!-- end -->

## Make a call

Each API's **Quickstart** shows a first call. Scripts in the [playground](/playground/) call operations through the global `tools` object.

<!-- host -->
To call Registry from your own Node.js code or over HTTP, [run your own server](#run-your-own-server) and connect to it with `@utdk/remote`:
<!-- end -->
<!-- account -->
From your own Node.js code, connect to a registry server with `@utdk/remote`:
<!-- end -->
<!-- catalog -->
From your own Node.js code, connect to a registry server with `@utdk/remote`:
<!-- end -->

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });
const tools = await registry.tools();

const repo = await tools.github.repos.get({
  owner: "octocat",
  repo: "hello-world",
});
```

## Run your own server

Build the registry from source and start the server on port 4000. You need Node.js 22.12 or later and pnpm 9.

```sh
git clone REPO_URL.git
cd registry
corepack enable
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
- [Self-hosting](/docs/self-hosting/)
