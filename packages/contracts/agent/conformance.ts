import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { agentToolDescriptors, isTerminal, type AgentCapabilities, type AgentMcpServer, type AgentRun } from "./index.js";

type Call = <T = Record<string, unknown>>(operation: string, args?: object) => Promise<T>;

/** Cases every `@utdk/agent` implementation passes. */
export function agentConformance(
  factory: ConformanceFactory,
  options: {
    capabilities: AgentCapabilities;
    model?: string;
    /** Adjusts the simple run input to what the fixture answers. */
    input?: string;
    /** Servers to lend in the `mcp` case, which is skipped without them. */
    mcp?: AgentMcpServer[];
    /** How often and how long to follow a background run. */
    pollMs?: number;
    timeoutMs?: number;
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

  const settle = async (call: Call, started: AgentRun): Promise<AgentRun> => {
    const deadline = Date.now() + (options.timeoutMs ?? 60_000);
    let run = started;
    while (run.status === "queued" || run.status === "running") {
      check(Date.now() < deadline, `run ${run.id} is still ${run.status}`);
      await new Promise((done) => setTimeout(done, options.pollMs ?? 250));
      run = await call<AgentRun>("get", { id: started.id });
      check(run, `run ${started.id} disappeared`);
    }
    return run;
  };
  const unique = () => `conformance-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  if (capabilities.background) {
    suite.test("returns from a background run and finishes it later", async (call) => {
      check(capabilities.resumable, "background runs need resumable");
      const started = await call<AgentRun>("run", { ...base, background: true });
      const run = await settle(call, started);
      equal([run.id, run.status], [started.id, "succeeded"], "background run");
      check(run.output, "a finished background run has output");
      if (capabilities.cancellable) {
        const other = await call<AgentRun>("run", { ...base, background: true });
        await call("cancel", { id: other.id });
        check(isTerminal((await settle(call, { ...other, status: "running" })).status), "a cancelled run ends");
      }
    });
  }

  if (capabilities.idempotent) {
    suite.test("starts one run per idempotency key", async (call) => {
      const args = { ...base, idempotencyKey: unique(), ...(capabilities.background ? { background: true } : {}) };
      const [first, second] = await Promise.all([call<AgentRun>("run", args), call<AgentRun>("run", args)]);
      equal(second.id, first.id, "concurrent repeat");
      const done = await settle(call, first);
      const later = await call<AgentRun>("run", args);
      equal([later.id, later.status], [done.id, done.status], "later repeat");
      const other = await call<AgentRun>("run", { ...args, idempotencyKey: unique() });
      check(other.id !== first.id, "another key starts another run");
      await settle(call, other);
      await rejects(call("run", { ...base, idempotencyKey: "" }), 400, "empty idempotency key");
    });
  }

  if (capabilities.mcp) {
    suite.test("rejects malformed MCP servers", async (call) => {
      await rejects(call("run", { ...base, mcp: [{ name: "one", url: "file:///etc" }] }), 400, "non-http MCP url");
      const one = { name: "one", url: "https://example.com/mcp" };
      await rejects(call("run", { ...base, mcp: [one, one] }), 400, "repeated MCP name");
    });
    const servers = options.mcp;
    if (servers?.length) {
      suite.test("runs with lent MCP servers and keeps their tokens private", async (call) => {
        const started = await call<AgentRun>("run", {
          ...base,
          mcp: servers,
          ...(capabilities.background ? { background: true } : {}),
        });
        const run = await settle(call, started);
        equal(run.status, "succeeded", "run status");
        const seen = JSON.stringify([started, run]);
        for (const { token } of servers) check(!token || !seen.includes(token), "a run repeats an MCP token");
      });
    }
  }

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("run", { input: "" }), 400, "empty input");
    await rejects(call("run", { ...base, effort: "extreme" }), 400, "unknown effort");
  });
  return suite.cases;
}
