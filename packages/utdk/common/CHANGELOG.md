# @utdk/common

## 0.5.0

- A compat entry may declare `host: true`, meaning an embedding host implements it.
## 0.4.0

- `CREDENTIAL_TYPES` includes `fields`, a credential of several named secrets.
  Mappings keyed by `CredentialType` need an entry for it.

## 0.3.0

- Removed `@utdk/common/retry` and `@utdk/common/pagination`. Use
  `@utdk/remote` for retries and pagination.

## 0.2.0

- `StreamingMode` moved from `@utdk/common/streaming` to `@utdk/protocol`.
