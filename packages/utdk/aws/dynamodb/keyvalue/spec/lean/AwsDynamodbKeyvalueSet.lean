import AwsDynamodbKeyvalueApi
-- spec: spec/set.md

namespace Aws.Dynamodb.Keyvalue
open Utdk

-- @block expiring-value
/-- @law A value with a lifetime is present before it runs out and absent after. -/
def expiringValue (input : Set.Input) (seen : Expiry) : Bool :=
  input.ttl_seconds.isNone || expires seen

end Aws.Dynamodb.Keyvalue
