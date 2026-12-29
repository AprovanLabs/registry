import AwsDynamodbApi
-- spec: spec/putItem.md

namespace Aws.Dynamodb
open Utdk

-- @block conditional-put
/-- @law A guarded put is applied exactly when its condition holds. -/
def conditionalPut (input : PutItem.Input) (seen : GuardedWrite) : Bool :=
  input.conditionExpression.isNone || conditionalWrite seen

-- @block repeat-put
/-- @law Repeating a put leaves the stored item unchanged. -/
def repeatPut (input : PutItem.Input) (seen : RepeatedWrite) : Bool :=
  idempotentRetry seen

end Aws.Dynamodb
