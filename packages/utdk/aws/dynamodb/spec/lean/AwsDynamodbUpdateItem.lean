import AwsDynamodbApi
-- spec: spec/updateItem.md

namespace Aws.Dynamodb
open Utdk

-- @block conditional-update
/-- @law A guarded update is applied exactly when its condition holds. -/
def conditionalUpdate (input : UpdateItem.Input) (seen : GuardedWrite) : Bool :=
  input.conditionExpression.isNone || conditionalWrite seen

end Aws.Dynamodb
