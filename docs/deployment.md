# Releases and deployment

Registry ships three things.

| Output | Automatic | Manual |
| --- | --- | --- |
| npm packages | [`publish.yml`](../.github/workflows/publish.yml) on every push to `main` | `pnpm publish:npm` |
| Public website | [`registry-deploy.yml`](../.github/workflows/registry-deploy.yml) on pushes to `main` that touch the site | `pnpm publish:web` |
| Server image | [`registry-image.yml`](../.github/workflows/registry-image.yml) on pushes to `main` that touch the server | `docker build -f docker/registry.Dockerfile .` |

Each workflow can also be started by hand. Each `pnpm publish:*` command runs
`pnpm check` and reports what it would release. `--yes` releases for real and
requires a clean `main`. [`scripts/publish.sh`](../scripts/publish.sh) holds
that logic.

## npm packages

Bump the version in a package's `package.json`. The release publishes every
listed package whose version is not on npm yet, after checking its contents
with [`scripts/check-package.mjs`](../scripts/check-package.mjs). The list is
in `scripts/publish.sh`. The workflow authenticates with the `NPM_TOKEN`
secret; a manual release uses your npm login.

## Server image

The workflow builds the image named `IMAGE` in `registry-image.yml` for amd64 and arm64, runs
[`smoke-standalone.sh`](../packages/registry-server/scripts/smoke-standalone.sh)
against each build, and tags the result `latest` and with the first 12
characters of the commit. This repository does not host a running server.

To run one:

```sh
docker run -p 4000:4000 -v registry-data:/data \
  -e CREDENTIALS_CIPHER_SECRET \
  <image>:latest
```

The image listens on port 4000, stores SQLite data in `/data`, and answers
health checks at `/healthz`. [`.env.example`](../.env.example) lists its
settings. Before exposing a server:

- Set `CREDENTIALS_CIPHER_SECRET` or `CREDENTIALS_KMS_KEY_ID`. Without either,
  stored credentials are plaintext.
- Turn on authentication. For `REGISTRY_AUTH=api-key`, mint the first key
  while the server still runs privately with `REGISTRY_AUTH=none`
  (`POST /api-keys`), then restart in `api-key` mode on the same data.
- Every API key on a standalone server has admin access, and so does a
  signed-in OIDC user unless the token carries `"role": "member"`.

## Public website

The public site is served under `/registry/` on the shared site, in
[host mode](#website-with-a-host). Sign-in, connections, and calls go to the
`registry` subdomain of the shared site, which is deployed outside this
repository.
While that host is down, the site works in
[catalog mode](decisions/0006-catalog-mode.md).
[`scripts/deploy-web.sh`](../scripts/deploy-web.sh) builds it with
`PUBLIC_SESSION_MODE=host`, its `HOST_URL` as `PUBLIC_HOST_URL`, and
`PUBLIC_HOST_INVITE_ONLY=1` because that host admits only invited accounts. It refuses to upload any
other build, syncs it to the `registry/` prefix of a shared S3 bucket, and
invalidates `/registry/*` in CloudFront.

The bucket and distribution come from SSM parameters published by shared
infrastructure outside this repository. `WEB_BUCKET` and
`CLOUDFRONT_DISTRIBUTION_ID` override them. The workflow assumes the role in the
`AWS_DEPLOY_ROLE_ARN` repository variable and skips without it. Only
workflows on `main` can assume that role, and it reaches only `registry/` in
the bucket. A manual
deploy needs the AWS CLI:

```sh
AWS_PROFILE=<profile> pnpm publish:web --yes
```

Fingerprinted assets are cached for a year. HTML is always revalidated, and
catalog and search JSON are cached for one minute.

## Self-hosted website

Build the static site against your own server and allow the site's origin in
`REGISTRY_CORS_ORIGINS`. The default `standalone` mode includes sign-in and
the account page:

```sh
PUBLIC_GATEWAY_URL=https://registry.example.com \
  pnpm exec turbo build --filter=./apps/registry...
```

Serve `apps/registry/dist` from any static host. See the
[website README](../apps/registry/README.md) for the other settings.

## Website with a host

In `host` mode a separate service signs visitors in, keeps their connections,
and runs their calls. The service implements the
[website host contract](protocol.md#website-host).

```sh
PUBLIC_SESSION_MODE=host PUBLIC_HOST_URL=https://host.example.com \
  pnpm exec turbo build --filter=./apps/registry...
```

`PUBLIC_HOST_URL` is an https origin, or http on `localhost` or `127.0.0.1`.
The build fails without a valid one. Add `PUBLIC_HOST_INVITE_ONLY=1` when the
host admits only invited accounts, and the site tells visitors so. The host must allow the website's origin
with credentials, and its cookie must reach cross-origin requests from the
website, so put both on the same site. While the host is down, the website
works as a catalog without sign-in.

The earlier workspace deployment notes are in Git history:
`git show c5fcf56c1afe:docs/deployment.md`.
