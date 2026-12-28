# @utdk/vcs

## 0.4.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/vcs/conformance` exports `vcsConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- The planned-only `bitbucket` entry is removed.

## 0.3.0

- `vcsToolEntries` is now `vcsToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
