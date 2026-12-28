/** The executable OpenAI-compatible implementation of `@utdk/llm`. */

import { createOpenAiCompatClient, llmToolDescriptors, type LlmClient, type LlmClientOptions } from "./index.js";

export async function createLlmAdapterClient(options: LlmClientOptions = {}): Promise<LlmClient> {
  return createOpenAiCompatClient(options);
}

export const tools = llmToolDescriptors("llm", { interfaceNamespace: true });
