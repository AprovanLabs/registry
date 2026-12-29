# 0002. Repository conventions

- **Status**: accepted
- **Date**: 2026-12-28

## Context

Verification existed only as GitHub Actions steps, so running the same checks
locally meant reconstructing them. Most of `docs/` described the workspace
platform that used to live in this repository.

## Decision

1. `scripts/ci-check.sh`, exposed as `pnpm check`, is the one definition of
   verification. CI runs that script.
2. Manual releases go through `pnpm publish:<target>`. It is a dry run unless
   `--yes` is given from a clean `main`.
3. The existing automatic CI, release, and nightly workflows keep their
   triggers.
4. `project.json` holds the project's id, title, summary, and services.
5. Design notes about the workspace platform stay in place, marked archived,
   so existing links keep working. New decision records go in
   `docs/decisions/`; the first record stays at `docs/adr/`.

## Consequences

- Agents and CI verify the same things, and each run reports its commit and
  skipped phases.
- Keeping the automatic workflows means a merge to `main` can still publish
  packages and deploy the website.
