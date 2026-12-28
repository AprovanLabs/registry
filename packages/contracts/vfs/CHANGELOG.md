# @utdk/vfs

## 0.4.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/vfs/conformance` exports `vfsConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- `s3Adapter` forwards binding options and accepts `accessKeyId`, `secretAccessKey`, and `sessionToken` as credential fields.
- Recursive S3 listings return nested files.

## 0.3.0

- `vfsToolEntries` is now `vfsToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
