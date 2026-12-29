import AwsDynamodbApi
-- spec: spec/getItem.md

namespace Aws.Dynamodb
open Utdk

-- @block strong-read
/-- @law A consistent read returns the latest write that succeeded. -/
def strongRead (input : GetItem.Input) (seen : ReadAfterWrite) : Bool :=
  input.consistentRead != some true || seesLatestWrite seen

example : strongRead { consistentRead := some true } ⟨"paid", some "open"⟩ = false := by decide

end Aws.Dynamodb
