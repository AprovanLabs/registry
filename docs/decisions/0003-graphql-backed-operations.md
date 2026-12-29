# 0003. GraphQL-backed operations

- **Status**: accepted
- **Date**: 2026-12-28

## Context

Linear's hand-written spec described webhook and attachment operations as REST
routes that Linear does not serve. The real API is one GraphQL endpoint.
OpenAPI allows a single `post` per path.

## Decision

1. A fixed GraphQL document is an ordinary generated operation. It lives in the
   spec's `paths` under `<endpoint>#<name>` with an `x-graphql` extension, so
   readers of `openapi.json` still list it.
2. The shared client runtime sends the document with the call's arguments as
   variables, returns the root field's value, and turns GraphQL errors into
   tool errors. Authorization stays in the one `Dispatcher`.
3. The effect comes from the document: queries observe and mutations act.
4. Generation validates each document against the provider's GraphQL schema.
5. The `executeGraphQL` passthrough is unchanged.
6. Where one header takes both prefixed and bare credentials, the auth field
   lists the recognizable bare ones in `omitPrefixFor`.

## Consequences

- Each operation selects a fixed set of fields. Other selections still go
  through the passthrough.
- Removing an upstream GraphQL field fails the next refresh of that provider.
