A credential is the secret a provider needs. A profile decides which credential and options a call uses.

## Save a credential

<!-- account -->
The simplest way is the **Connect** button on an API page. It opens the [Account page](/account/), where the form asks for exactly the values that API needs. On your own server you can also use HTTP:
<!-- end -->
<!-- host -->
The simplest way is the **Connect** button on an API page. Sign in and save the connection there. You can review, change, and remove connections on the [Account page](/account/). On your own server you can also use HTTP:
<!-- end -->
<!-- catalog -->
Credentials live on a [self-hosted registry server](/docs/self-hosting/). On your own copy of this website, the **Connect** button on an API page opens a form that asks for exactly the values that API needs. You can also use HTTP:
<!-- end -->

```sh
curl -X POST http://localhost:4000/credentials \
  -H 'content-type: application/json' \
  -d '{
    "provider": "figma",
    "label": "Figma",
    "payload": { "type": "api_key", "value": "<token>" }
  }'
```

| Type | Use |
| --- | --- |
| `bearer_token` | A token sent as `Authorization: Bearer` |
| `api_key` | A single API key |
| `fields` | Basic auth or several named keys |
| `oauth2_client` | An OAuth client-credentials app |
| `oauth2_authcode` | OAuth sign-in on behalf of a user |

Providers that need several values, such as basic auth, take a `fields` credential. Any credential can also carry `hostParams` for a tenant-specific host. Each API's **Authentication** page lists the names to use.

```sh
curl -X POST http://localhost:4000/credentials \
  -H 'content-type: application/json' \
  -d '{
    "provider": "jira",
    "payload": {
      "type": "fields",
      "fields": { "username": "<email>", "password": "<api token>" },
      "hostParams": { "site": "<your-site>" }
    }
  }'
```

Only admins can add or remove credentials. On a server without authentication, anyone can.

## OAuth sign-in

A self-hosted server can run OAuth sign-in itself. Set `REGISTRY_OAUTH_REDIRECT_URI` to a callback URL your app serves, and add an app per provider with `REGISTRY_OAUTH_<PROVIDER>_CLIENT_ID` and `REGISTRY_OAUTH_<PROVIDER>_CLIENT_SECRET`. `GOOGLE` covers every Google API.

`GET /oauth/providers` lists the providers. `POST /oauth/start` returns the URL to open, and your callback passes `state` and `code` to `POST /oauth/finish`. The server renews tokens as they expire.

## Use more than one account

<!-- account -->
The `default` profile answers every plain call. Create a named profile to use a second account, either in the **Profiles** tab of your [account](/account/?tab=profiles) or over HTTP:
<!-- end -->
<!-- host -->
The `default` profile answers every plain call. To use a second account, add another connection for the same API on the [Account page](/account/) and choose it in try-it. On your own server, create a named profile over HTTP:
<!-- end -->
<!-- catalog -->
The `default` profile answers every plain call. Create a named profile to use a second account, either in the **Profiles** tab on your own copy of this website or over HTTP:
<!-- end -->

```sh
curl -X POST http://localhost:4000/profiles \
  -H 'content-type: application/json' \
  -d '{"name":"work","target":{"kind":"provider","provider":"github"},"credentialId":"<credential id>"}'
```

Then pin that profile in code:

```ts
const work = tools.github.client("work");
const user = await work.users.getAuthenticated({});
```

With the `@utdk/remote` client, pass the profile as a call option:

```ts
const user = await registry.call("github", "users.getAuthenticated", {}, { profile: "work" });
```

## Share a profile

Admins give members access to a profile with a grant. Set `access` to `read` to allow only operations that read, or `all` to allow every operation:

```sh
curl -X POST http://localhost:4000/profiles/<profile id>/grants \
  -H 'content-type: application/json' \
  -d '{"subject":{"kind":"user","id":"<user id>"},"access":"read"}'
```

## Bind an interface

<!-- host -->
These steps are for a [self-hosted server](/docs/self-hosting/).

<!-- end -->
Interfaces such as `sql` and `llm` have several possible providers. A profile chooses one:

```sh
curl -X POST http://localhost:4000/profiles \
  -H 'content-type: application/json' \
  -d '{"name":"analytics","target":{"kind":"interface","interface":"sql"},"provider":"postgres","credentialId":"<credential id>"}'
```

Browse the available [interfaces](/interfaces/) to see which providers implement each one. Implementations marked as needing a host run only inside an embedding application, such as a workspace.
