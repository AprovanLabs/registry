import { clientCall, registerConformance } from "@utdk/protocol/conformance";
import { describe, expect, it } from "vitest";
import { agentConformance } from "../conformance.js";
import { nearestEffort } from "../index.js";
import { createOpenaiAgentClient, OPENAI_AGENT_CAPABILITIES } from "../openai.js";

function fakeResponses() {
  const runs = new Map<string, Record<string, unknown>>();
  const sent: Array<Record<string, unknown>> = [];
  const fetchImpl = (async (input: string, init?: RequestInit) => {
    const url = new URL(input);
    const id = url.pathname.split("/")[3];
    if (!init?.body) {
      const run = runs.get(id ?? "");
      return run ? Response.json(run) : Response.json({ error: { message: "missing" } }, { status: 404 });
    }
    const body = JSON.parse(String(init.body)) as Record<string, unknown>;
    sent.push(body);
    const tools = (body["tools"] ?? []) as Array<{ name: string }>;
    const call = tools[0] && !body["previous_response_id"];
    const run = {
      id: `resp_${runs.size}`,
      status: "completed",
      created_at: 1_700_000_000,
      model: body["model"],
      tools,
      output: call
        ? [{ type: "function_call", call_id: "call_1", name: tools[0]!.name, arguments: '{"text":"hi"}' }]
        : [{ type: "message", content: [{ type: "output_text", text: "hello" }] }],
      usage: { input_tokens: 3, output_tokens: 2, total_tokens: 5 },
    };
    runs.set(run.id, run);
    return Response.json(run);
  }) as typeof fetch;
  return { fetchImpl, sent };
}

const headers = { Authorization: "Bearer key" };

describe("agent contract", () => {
  it("rounds effort ties down", () => {
    expect(nearestEffort("medium", ["low", "high"])).toBe("low");
  });

  it("maps runs onto the Responses API and reads a missing run as absent", async () => {
    const { fetchImpl, sent } = fakeResponses();
    const client = await createOpenaiAgentClient({ headers, fetchImpl });
    const run = await client.run({ input: "hi", instructions: "be brief", effort: "max" });
    expect(sent[0]).toMatchObject({ instructions: "be brief", reasoning: { effort: "high" }, input: [{ role: "user", content: "hi" }] });
    expect(run.effortApplied).toBe("reasoning.effort=high");
    expect(await client.get({ id: "nope" })).toBeUndefined();
  });
});

registerConformance(
  { describe, it },
  "openai agent",
  agentConformance(async () => ({ call: clientCall(await createOpenaiAgentClient({ headers, fetchImpl: fakeResponses().fetchImpl })) }), {
    capabilities: OPENAI_AGENT_CAPABILITIES,
  }),
);
