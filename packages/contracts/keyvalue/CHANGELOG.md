# @utdk/keyvalue

## 0.4.0

- The DynamoDB adapter moved to `@utdk/clients/aws/dynamodb/keyvalue`, built on the native client. `@utdk/keyvalue/dynamodb` and `dynamodbAdapter` are removed.
- Every operation declares an `outputSchema`, or a stream.
- `@utdk/keyvalue/conformance` exports `keyvalueConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- `dynamodbAdapter` forwards binding options and accepts `accessKeyId`, `secretAccessKey`, and `sessionToken` as credential fields.
- `dynamodb-kv` accepts an `endpoint`, and binding options are no longer merged into call arguments.

## 0.3.0

- `keyvalueToolEntries` is now `keyvalueToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
