# 0009. Launching agent runs on another server

- **Status**: accepted
- **Date**: 2027-01-01

## Context

A host that hands work to an agent elsewhere needs to start a run without
waiting, retry safely, and lend the run access to its tools. `@utdk/agent`
had none of these, and `callback` names an unspecified tools API.

## Decision

1. `run` gains `background`, `idempotencyKey`, and `mcp`, each behind an
   optional capability.
2. `@utdk/agent/remote` defines one HTTP binding with a client and a handler.
3. The binding is a library. It has no entry in the default catalog, because
   its address would come from profile options on any server.

## Consequences

- Existing drivers keep working and refuse the new fields.
- A host that wants a remote agent behind the Dispatcher wraps the client in
  a host implementation.
