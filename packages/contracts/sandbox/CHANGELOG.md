# @utdk/sandbox

## 0.4.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/sandbox/conformance` exports `sandboxConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.

## 0.3.0

- `sandboxToolEntries` is now `sandboxToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
