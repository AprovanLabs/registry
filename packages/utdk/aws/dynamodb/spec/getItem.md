# getItem

<!-- id: eventual-default -->
By default a read is eventually consistent. Just after a write, it may still return the item's previous value.

<!-- id: strong-read -->
Set `ConsistentRead: true` to get the latest state of the item. The result includes every write to that item that succeeded before the read began. This covers one item on the base table in one Region. See [AWS read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html).

<!-- id: strong-read-cost -->
A strongly consistent read uses twice the read capacity of a default read. Global secondary indexes support only eventually consistent reads.
