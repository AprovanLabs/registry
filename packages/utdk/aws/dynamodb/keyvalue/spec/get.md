# get

<!-- id: latest-value -->
`get` returns the value from the last `set` of that key that succeeded before the read began, as long as no other client is writing to the key. The adapter always asks DynamoDB for a consistent read.
