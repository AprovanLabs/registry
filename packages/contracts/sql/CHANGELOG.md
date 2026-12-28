# @utdk/sql

## 0.4.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/sql/conformance` exports `sqlConformance`, the cases every implementation must pass.
- `sqlAdapter` forwards connection options from a binding to the query.

## 0.3.0

- `sqlToolEntries` is now `sqlToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
