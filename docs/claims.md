# Operation claims

A claim is a reviewed statement about how one operation behaves. Tested claims
have a Lean law, and tests judge real calls with that same law.

Lean cannot observe an external service. A law states the promise exactly, a
theorem shows what follows if that promise holds, and a test shows that no
violation was seen in one environment. Never describe a service as "proven".

## Files

```
packages/utdk/shared-spec/Properties.lean    shared properties
packages/utdk/<module>/spec/
  <operation>.md                             paragraphs with `<!-- id: x -->` anchors
  <operation>.claims.json                    the shared claims sidecar
  lean/<Module>Api.lean                      generated Input and Output types
  lean/<Module><Operation>.lean              laws and theorems
  claims.index.json                          generated index and recorded results
```

The sidecar keeps the spec-tree format unchanged:

```json
{
  "module": "spec/lean/AwsDynamodbGetItem.lean",
  "claims": [
    { "id": "eventual-default", "text": "Default reads may be stale" },
    { "id": "strong-read", "text": "Reads the latest write", "checked": "check:sees-latest-write" }
  ]
}
```

- A claim without `checked` is documentation only.
- `checked` names a shared property from `Properties.lean`.
- The sidecar has no field for a law. The law is the `/-- @law … -/` definition
  inside `-- @block <id>`, named from the id (`strong-read` is `strongRead`).
- `proved` is not used. A documented `theorem` in the same block is listed as a
  consequence that holds only if its assumptions hold.
- Put scope in the paragraph. End it with `See [Vendor title](https://…).` to
  cite documentation.

Lean module names must be unique across providers.

## Laws

Every law takes the generated input and the property's observation:

```lean
import AwsDynamodbApi
-- spec: spec/getItem.md

-- @block strong-read
/-- @law A consistent read returns the latest write that succeeded. -/
def strongRead (input : GetItem.Input) (seen : ReadAfterWrite) : Bool :=
  input.consistentRead != some true || seesLatestWrite seen
```

The generator evaluates each law on a failing observation across the arguments
its block mentions. The result becomes `when` (required values) and `requires`
(optional arguments that must be present). Every test case must use arguments
the law covers.

## Adding or changing a claim

1. Write the paragraph, sidecar entry, and law.
2. Add a procedure keyed `<module> <operation>#<id>` in
   `packages/utdk-e2e/src/claims/suites.ts`. Name what each case does and any
   weakness of the environment.
3. Have a module attach the index with `claimed()` from `packages/utdk/claims.ts`.
4. After review, run `pnpm --filter @utdk/e2e claims --write`.

`pnpm check claims` recompiles the Lean, repeats the tests, and fails when
results differ from the recorded ones or when a statement, operation, or law
changed after approval. A new observation type needs matching entries in
`Properties.lean` and `src/claims/properties.ts`.

## Use

Claims appear in `ToolDescriptor.claims` through discovery (see
[Discovery](protocol.md#discovery)) and under each operation in the reference
docs. An absent claim means unknown. Claims never affect authorization, and an
adapter has only the claims written for it.
