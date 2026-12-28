import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { agentToolDescriptors, type AgentCapabilities, type AgentRun } from "./index.js";

/** Cases every `@utdk/agent` implementation passes. */
export function agentConformance(
  factory: ConformanceFactory,
  options: {
    capabilities: AgentCapabilities;
    model?: string;
    /** Adjusts the simple run input to what the fixture answers. */
    input?: string;
  },
): ConformanceCase[] {
  const { capabilities } = options;
  const suite = conformanceSuite(agentToolDescriptors("agent", { capabilities }), factory);
  const base = {
    instructions: "Answer briefly.",
    input: options.input ?? "Say hello.",
    ...(options.model ? { model: options.model } : {}),
  };

  suite.test("runs a task to completion", async (call) => {
    const run = await call<AgentRun>("run", base);
    equal(run.status, "succeeded", "run status");
    check(run.output, "a finished run has output");
    if (capabilities.resumable) {
      const again = await call<AgentRun>("get", { id: run.id });
      equal([again.id, again.status], [run.id, run.status], "fetched run");
      await call("cancel", { id: run.id });
    }
  });

  if (capabilities.toolTransport === "yield") {
    suite.test("yields tool calls and resumes with their results", async (call) => {
      const paused = await call<AgentRun>("run", {
        ...base,
        input: "Use the conformance.echo tool.",
        tools: [{
          name: "conformance.echo",
          description: "Echo text",
          inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
        }],
      });
      equal(paused.status, "awaiting_tools", "paused status");
      const pending = paused.pending ?? [];
      equal(pending.map((one) => one.name), ["conformance.echo"], "pending tools");
      const resumed = await call<AgentRun>("submitToolResults", {
        id: paused.id,
        results: pending.map((one) => ({ id: one.id, result: "echo" })),
      });
      equal(resumed.status, "succeeded", "resumed status");
    });
  }

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("run", { input: "" }), 400, "empty input");
    await rejects(call("run", { ...base, effort: "extreme" }), 400, "unknown effort");
  });
  return suite.cases;
}
