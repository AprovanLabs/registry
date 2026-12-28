import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { telemetryToolDescriptors, type TelemetryExportArgs, type TelemetryExportResult } from "./index.js";

const traceId = "0af7651916cd43dd8448eb211c80319c";
const time = "1700000000000000000";

/** A payload with one span, one log, and one metric data point. */
export const telemetryConformancePayload: TelemetryExportArgs = {
  resourceSpans: [{ scopeSpans: [{ spans: [{ traceId, spanId: "b7ad6b7169203331", name: "conformance", startTimeUnixNano: time, endTimeUnixNano: time }] }] }],
  resourceLogs: [{ scopeLogs: [{ logRecords: [{ timeUnixNano: time, body: { stringValue: "conformance" } }] }] }],
  resourceMetrics: [{ scopeMetrics: [{ metrics: [{ name: "conformance", gauge: { dataPoints: [{ timeUnixNano: time, asDouble: 1 }] } }] }] }],
};

/** Cases every `@utdk/telemetry` implementation passes. */
export function telemetryConformance(factory: ConformanceFactory): ConformanceCase[] {
  const suite = conformanceSuite(telemetryToolDescriptors("telemetry"), factory);
  suite.test("accepts every signal", async (call) => {
    const result = await call<TelemetryExportResult>("export", telemetryConformancePayload);
    equal(result.accepted, { spans: 1, logs: 1, metrics: 1 }, "accepted counts");
    check(result.rejected === undefined, "nothing is rejected");
  });
  suite.test("accepts a single signal", async (call) => {
    const result = await call<TelemetryExportResult>("export", { resourceLogs: telemetryConformancePayload.resourceLogs });
    equal(result.accepted, { spans: 0, logs: 1, metrics: 0 }, "accepted counts");
  });
  suite.test("rejects empty and malformed payloads", async (call) => {
    await rejects(call("export", {}), 400, "empty export");
    await rejects(call("export", { resourceSpans: [{ scopeSpans: [{ spans: [{ traceId: "bad" }] }] }] }), 400, "bad span");
  });
  return suite.cases;
}
