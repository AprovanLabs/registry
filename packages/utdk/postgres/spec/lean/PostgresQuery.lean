import PostgresApi
-- spec: spec/query.md

namespace Postgres
open Utdk

-- @block latest-row
/-- @law A query returns the latest write that an earlier call committed. -/
def latestRow (input : Query.Input) (seen : ReadAfterWrite) : Bool :=
  seesLatestWrite seen

-- @block atomic-call
/-- @law Statements sent together in one call all apply or none do. -/
def atomicCall (input : Query.Input) (seen : AtomicBatch) : Bool :=
  allOrNothing seen

end Postgres
