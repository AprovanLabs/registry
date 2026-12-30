# 0006. Catalog mode for the public website

- **Status**: accepted
- **Date**: 2026-12-30

## Context

The public website at `/registry/` was built in `hosted` mode. It signed in
with Cognito and sent tool, credential, and admin calls to the old workspace
gateway at `/api/gateway`. That gateway is being retired, and the website
carried translations for its headers, errors, and management routes.

## Decision

1. The public website is built in `catalog` mode. It has no server and no
   sign-in, and it makes no requests to `/api/`.
2. `PUBLIC_SESSION_MODE` alone chooses the mode. Unset means `standalone`,
   which self-hosters keep using. An unknown value fails the build.
3. Catalog mode is one implementation of the `CatalogSession` contract. It
   reports the `unavailable` state, and components follow that state.
   `src/lib/session/use-session.ts` is the one place that picks an engine.
4. In catalog mode, try-it and the playground run allowlisted public reads
   from the browser. Other calls explain that they need a self-hosted server.
5. Old `/account`, `/admin`, and `/auth` links redirect to the API catalog.
6. The account and credential code speaks only the registry server's API.

## Consequences

- Visitors to the public website cannot save credentials or run credentialed
  calls there.
- Sign-in can return to the public website as another `CatalogSession`
  engine. `offersSignIn()` in `src/lib/session/index.ts` decides whether a
  build includes the account pages.
- Deploying the website needs no gateway or Cognito settings.
