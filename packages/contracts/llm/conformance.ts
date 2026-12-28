import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { llmToolDescriptors, type LlmChatCompletionResult, type LlmListModelsResult } from "./index.js";

/** Cases every `@utdk/llm` implementation passes. */
export function llmConformance(factory: ConformanceFactory, options: { model?: string } = {}): ConformanceCase[] {
  const suite = conformanceSuite(llmToolDescriptors("llm", { interfaceNamespace: true }), factory);
  suite.test("creates a chat completion", async (call) => {
    const result = await call<LlmChatCompletionResult>("createChatCompletion", {
      ...(options.model ? { model: options.model } : {}),
      messages: [{ role: "user", content: "Say hello." }],
    });
    check(result.choices.length > 0, "a completion has at least one choice");
    equal(result.choices[0]?.message.role, "assistant", "choice role");
    check(typeof result.choices[0]?.message.content === "string", "a completion carries text content");
  });
  suite.test("lists models", async (call) => {
    const result = await call<LlmListModelsResult>("listModels");
    check(result.data.length > 0, "at least one model is listed");
  });
  suite.test("rejects a call without messages", async (call) => {
    await rejects(call("createChatCompletion", { messages: [] }), 400, "empty messages");
  });
  return suite.cases;
}
