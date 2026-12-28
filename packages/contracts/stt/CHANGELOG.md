# @utdk/stt

## 0.3.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/stt/conformance` exports `sttConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- Discovery now lists `push` and `close` beside `open`; a gateway owns the session.
- `runSttConformance` is replaced by `sttConformance`, with `sttSessionCall` for in-process drivers.
- The planned-only `assemblyai` entry is removed.

## 0.2.1

- Depends on `@utdk/common` 0.3.0.

## 0.2.0

- `sttToolEntries` is now `sttToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
- Removed `SttToolEntry`.
