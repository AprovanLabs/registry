import Properties
-- Generated from the operation descriptors by `pnpm --filter @utdk/e2e claims --write`.
-- Nested objects and lists are opaque; numbers are whole.

namespace Aws.Dynamodb.Keyvalue

structure Get.Input where
  key : String := ""

structure Get.Output where
  key : String := ""
  value : Option Utdk.Json := none
  updatedAt : Option String := none
  expiresAt : Option String := none
  found : Bool := false

structure Set.Input where
  key : String := ""
  value : Utdk.Json := ⟨""⟩
  ttl_seconds : Option Int := none

structure Set.Output where
  key : String := ""
  updatedAt : String := ""
  expiresAt : Option String := none

structure Delete.Input where
  key : String := ""

structure Delete.Output where
  key : String := ""
  deleted : Bool := false

structure List.Input where
  «prefix» : Option String := none
  cursor : Option String := none
  limit : Option Int := none

structure List.Output where
  keys : Utdk.Json := ⟨""⟩
  cursor : Option String := none

end Aws.Dynamodb.Keyvalue
