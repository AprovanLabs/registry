# 0004. Access levels on profile grants

- **Status**: accepted
- **Date**: 2026-12-29

## Context

A profile grant allowed every operation of a provider. Hosts that let agents
call tools need to allow reads without allowing writes, and adding that check
in each host would put a second gate beside the `Dispatcher`.

## Decision

1. Each profile grant has an access level, `read` or `all`. The `Dispatcher`
   enforces it right after profile resolution, on every surface.
2. `read` admits only operations whose descriptor declares `observation`. An
   operation with no descriptor needs `all`.
3. A new grant without a level gets `all`, which is what grants meant before.
   Hosts choose their own default. Granting again without a level keeps the
   existing one.
4. When several of a caller's subjects hold grants, the widest applies.
5. Discovery lists what the same check would admit.
6. Reviewed corrections in `data/providers/<provider>.json` mark GET
   operations that change state, or hand out access to do so, as actions.

## Consequences

- Reads sent as `POST`, such as many search operations, and every
  `sql.query` and chat completion need `all`.
- Creating a credential grants its creator `all` on the new `default`
  profile. A host that wants read-only access for agents dispatches their
  calls under a different principal or changes that grant.
- An empty `narrowedTo` allows no provider, and only admins write credentials.
