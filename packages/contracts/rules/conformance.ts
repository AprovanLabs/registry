import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { MAX_PROGRAM_CHARS, rulesToolDescriptors, type RulesRunResult } from "./index.js";

/** Cases every `@utdk/rules` implementation passes. */
export function rulesConformance(factory: ConformanceFactory): ConformanceCase[] {
  const suite = conformanceSuite(rulesToolDescriptors("rules"), factory);

  suite.test("applies a function to its arguments", async (call) => {
    const out = await call<RulesRunResult>("run", { program: "(a, b) => ({ sum: a + b.n })", args: [2, { n: 3 }] });
    equal(out.result, { sum: 5 }, "result");
    check(out.engine, "a result names its engine");
    equal((await call<RulesRunResult>("run", { program: "() => undefined" })).result, null, "undefined result");
  });

  suite.test("keeps nothing between runs", async (call) => {
    const program = "var n = 0; () => ++n";
    equal((await call<RulesRunResult>("run", { program })).result, 1, "first run");
    equal((await call<RulesRunResult>("run", { program })).result, 1, "second run");
  });

  suite.test("reports failing programs", async (call) => {
    await rejects(call("run", { program: "() => {" }), 422, "syntax error");
    await rejects(call("run", { program: "() => { throw new Error('no') }" }), 422, "thrown error");
  });

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("run", { program: "" }), 400, "empty program");
    await rejects(call("run", { program: "() => 1", args: "x" }), 400, "args that are not a list");
    await rejects(call("run", { program: "x".repeat(MAX_PROGRAM_CHARS + 1) }), 413, "oversized program");
  });
  return suite.cases;
}
