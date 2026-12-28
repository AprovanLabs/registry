# @utdk/events

## 0.4.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/events/conformance` exports `eventsConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- `sqsAdapter` forwards binding options and accepts `accessKeyId`, `secretAccessKey`, and `sessionToken` as credential fields.
- `sqs` accepts an `endpoint`, and binding options are no longer merged into call arguments.

## 0.3.0

- `eventsToolEntries` is now `eventsToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
