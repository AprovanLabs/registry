import { readFile } from "node:fs/promises";
import { resolveRepoPath } from "../provider.js";
import { hashOf } from "./units.js";

export type DocsConfig = {
  model: string;
  /** CLI agent command. Null leaves work for an interactive agent. */
  agent: string | null;
  concurrency: number;
  batchUnits: number;
  batchChars: number;
};

export const PROMPT_REVISION = 2;

export function systemPromptPath(): string {
  return resolveRepoPath("packages", "bundler", "prompts", "docs-system.md");
}

export async function loadSystemPrompt(): Promise<{ text: string; version: string }> {
  const text = await readFile(systemPromptPath(), "utf8");
  return { text, version: `${PROMPT_REVISION}.${hashOf(text).slice(0, 10)}` };
}

export async function loadDocsConfig(): Promise<DocsConfig> {
  const file = JSON.parse(
    await readFile(resolveRepoPath("packages", "bundler", "docs.config.json"), "utf8")
  ) as DocsConfig;
  return {
    ...file,
    model: process.env.UTDK_DOCS_MODEL || file.model,
    agent: process.env.UTDK_DOCS_AGENT || file.agent,
  };
}
