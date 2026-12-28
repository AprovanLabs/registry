# @utdk/telemetry

## 0.5.0

- Every operation declares an `outputSchema`, or a stream.
- `@utdk/telemetry/conformance` exports `telemetryConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- `datadogTelemetryAdapter` reuses the `datadog` credential's `ddApiKey` field and `site` host parameter.
- The planned-only `sentry` entry is removed.

## 0.4.0

- `telemetryToolEntries` is now `telemetryToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
