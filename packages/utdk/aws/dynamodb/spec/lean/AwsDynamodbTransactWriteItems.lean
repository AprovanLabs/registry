import AwsDynamodbApi
-- spec: spec/transactWriteItems.md

namespace Aws.Dynamodb
open Utdk

-- @block atomic-transaction
/-- @law A transaction applies all of its writes or none of them. -/
def atomicTransaction (input : TransactWriteItems.Input) (seen : AtomicBatch) : Bool :=
  allOrNothing seen

-- @block retry-token
/-- @law Repeating a transaction with the same token leaves the stored state unchanged. -/
def retryToken (input : TransactWriteItems.Input) (seen : RepeatedWrite) : Bool :=
  input.clientRequestToken.isNone || idempotentRetry seen

end Aws.Dynamodb
