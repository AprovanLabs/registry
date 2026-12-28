import { readFile } from "node:fs/promises";
import { createStructuredCompletion } from "../llm.js";
import { parseAgentOutput, type DocsAgent } from "./agent.js";

/** Direct LLM API fallback for when no CLI agent is available. */
export function createApiFallback(model?: string): DocsAgent {
  return async (job) => {
    const input = await readFile(job.inputFile, "utf8");
    const result = await createStructuredCompletion({
      model,
      system: job.systemPrompt,
      user: `Answer with the JSON object itself.\n\n## Work for this batch\n\n${input}`,
      schema: { type: "object" },
      schemaName: "docs_units",
      nonStrict: true,
      maxTokens: 32000,
    });
    return parseAgentOutput(result.text);
  };
}

/** The model id the API fallback will use, so it is part of the unit key. */
export function fallbackModel(explicit?: string): string {
  const env = process.env;
  if (explicit) return explicit;
  if (env.UTDK_LLM_MODEL) return env.UTDK_LLM_MODEL;
  if (env.ANTHROPIC_API_KEY) return "claude-opus-4-8";
  if (env.OPENROUTER_API_KEY) return "anthropic/claude-sonnet-4.5";
  return "gpt-4.1";
}
