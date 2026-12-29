# updateItem

<!-- id: conditional-update -->
With `ConditionExpression`, the update is applied only when the condition is true. Otherwise the call fails and the item stays as it was. See [AWS UpdateItem](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html).

<!-- id: counters-repeat -->
An update that increments a counter with `ADD` or `+` is applied again each time it is retried.
