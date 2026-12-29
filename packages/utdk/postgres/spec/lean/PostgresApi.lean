import Properties
-- Generated from the operation descriptors by `pnpm --filter @utdk/e2e claims --write`.
-- Nested objects and lists are opaque; numbers are whole.

namespace Postgres

structure Query.Input where
  sql : String := ""
  params : Option Utdk.Json := none
  timeout_ms : Option Int := none

structure Query.Output where
  columns : Utdk.Json := ⟨""⟩
  rows : Utdk.Json := ⟨""⟩
  rowCount : Int := 0
  truncated : Bool := false

end Postgres
