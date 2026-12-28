import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { sqlToolDescriptors, type SqlQueryResult } from "./index.js";

export interface SqlConformanceOptions {
  /** Connection options every query carries. */
  connection?: Record<string, unknown>;
  /** A statement that returns one row with a column named `value`. */
  select?: string;
}

/** Cases every `@utdk/sql` implementation passes. */
export function sqlConformance(factory: ConformanceFactory, options: SqlConformanceOptions = {}): ConformanceCase[] {
  const suite = conformanceSuite(
    sqlToolDescriptors("sql", { placeholder: "?", params: "positional", connectionOptions: [] }),
    factory,
  );
  const connection = options.connection ?? {};
  suite.test("returns columns and row-major values", async (call) => {
    const result = await call<SqlQueryResult>("query", { ...connection, sql: options.select ?? "SELECT 1 AS value" });
    equal(result.columns.map((column) => column.name.toLowerCase()), ["value"], "column names");
    equal(result.rows.length, 1, "row count returned");
    equal(result.rows[0]?.length, 1, "row width");
    equal(Number(result.rows[0]?.[0]), 1, "cell value");
    equal(result.rowCount, 1, "rowCount");
    check(!result.truncated, "one row is not truncated");
  });
  suite.test("rejects an empty statement", async (call) => {
    await rejects(call("query", { ...connection, sql: " " }), 400, "empty sql");
  });
  suite.test("rejects malformed params", async (call) => {
    await rejects(call("query", { ...connection, sql: "SELECT 1", params: "nope" }), 400, "string params");
  });
  return suite.cases;
}
