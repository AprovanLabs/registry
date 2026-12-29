# putItem

<!-- id: conditional-put -->
With `ConditionExpression`, the item is written only when the condition is true. Otherwise the call fails and the stored item stays as it was. See [AWS PutItem](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html).

<!-- id: repeat-put -->
`putItem` replaces the whole item, so sending the same unconditional request again leaves the same stored item. See [AWS PutItem](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html).
