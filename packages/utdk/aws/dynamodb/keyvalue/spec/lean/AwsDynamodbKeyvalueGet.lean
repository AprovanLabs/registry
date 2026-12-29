import AwsDynamodbKeyvalueApi
import AwsDynamodbGetItem
-- spec: spec/get.md

namespace Aws.Dynamodb.Keyvalue
open Utdk

-- @block latest-value
/-- The DynamoDB request the adapter sends for one key. -/
def getRequest (_input : Get.Input) : GetItem.Input :=
  { consistentRead := some true }

/-- @law A read through the adapter returns the latest value written. -/
def latestValue (input : Get.Input) (seen : ReadAfterWrite) : Bool :=
  seesLatestWrite seen

/-- If DynamoDB keeps its consistent-read promise, a read through this adapter sees the latest value. -/
theorem latest_value_follows (input : Get.Input) (seen : ReadAfterWrite)
    (kept : strongRead (getRequest input) seen = true) : latestValue input seen = true := by
  simpa [latestValue, strongRead, getRequest] using kept

end Aws.Dynamodb.Keyvalue
