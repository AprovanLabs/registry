# @utdk/protocol

## 0.6.0

- `ProviderManifest.oauth` describes a provider's OAuth authorization-code flow.

## 0.5.0

- Auth fields may list `omitPrefixFor`: values sent without the field's `prefix`.

## 0.4.0

- `ToolDescriptor.claims` carries reviewed statements about an operation. `ToolListQuery` gains `property` and `lean`.
- Auth fields may be placed `in: "signature"`.
- `deriveToolsPath` and `nestedToolsPaths` give nested namespaces a nested `tools` path (`aws/dynamodb` → `aws.dynamodb`).
- `@utdk/protocol/conformance` is the shared base for contract conformance suites.
- `AdapterDeclaration` tells a gateway how to bind and credential a hand-written adapter.
- `schema` builds contract schemas, and namespace `compat` entries may report `unavailable`.

## 0.3.0

- `CallCredential` accepts `{ type: "fields", fields }` and optional
  `hostParams` on every form. `parseStringMap` validates named string maps.
- `AuthFieldLocation` includes `path`, for a secret in the base URL's path.
- `ProviderAuth.requiredHostParams` names tenant host parameters a gateway
  must receive. `ProviderDefinition.auth` may expose the manifest's `auth`.

## 0.2.0

- `ToolCallRequest.credential` describes a one-off provider credential.
- `ToolResultMeta.pagination` and `ProviderCallContext.onPagination` carry
  next-page parameters from a `Link` header.
- `credentials` and `hostParams` are transport options refused at the call site.
- Added `ToolCallError`, `carriedToolError`, `parseRetryAfter`, and
  `mergeCallOptions`.

## 0.1.1

- Add `summarize`, `contractDescriptors`, and `ContractDescriptorInput` for
  contract descriptors.
- Add `parseToolListQuery`, `DEFAULT_TOOL_LIST_LIMIT`, and
  `MAX_TOOL_LIST_LIMIT`.

## 0.1.0

- Initial release of the UTDK protocol definitions, version 1.
