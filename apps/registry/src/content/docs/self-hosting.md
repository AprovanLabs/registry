Registry runs as one server with SQLite storage by default.

## Run with Docker

```sh
docker build -f docker/registry.Dockerfile -t registry:dev .
docker run -p 4000:4000 -v registry-data:/data registry:dev
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `REGISTRY_PORT` | `4000` | Listening port |
| `REGISTRY_AUTH` | `none` | `none`, `api-key`, or `oidc` |
| `REGISTRY_STORAGE_DRIVER` | `sqlite` | `sqlite`, `libsql`, or `dsql` |
| `REGISTRY_STORAGE_URL` | none | Connection URL for the storage driver |
| `REGISTRY_DATA_DIR` | a folder in your home directory | Where SQLite data lives |
| `REGISTRY_CORS_ORIGINS` | empty | Comma-separated browser origins allowed to call the server |

Turn on authentication before exposing a server to other people.

## Serve the website

Build this website against your server to get the account page and try-it for every operation. Add the website's origin to `REGISTRY_CORS_ORIGINS`:

```sh
PUBLIC_GATEWAY_URL=https://registry.example.com pnpm -C apps/registry build
```

If your own service handles sign-in and accounts, build the website in host mode. Your service implements the [website host contract](/protocol/#website-host):

```sh
PUBLIC_SESSION_MODE=host PUBLIC_HOST_URL=https://host.example.com pnpm -C apps/registry build
```
