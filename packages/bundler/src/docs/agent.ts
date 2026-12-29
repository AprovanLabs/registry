import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { isRecord } from "@utdk/docs";

export type AgentJob = {
  model: string;
  systemPrompt: string;
  systemPromptFile: string;
  prompt: string;
  promptFile: string;
  inputFile: string;
  outputFile: string;
  cwd: string;
};

export type DocsAgent = (job: AgentJob) => Promise<Record<string, unknown>>;

const quote = (value: string) => `'${value.replace(/'/gu, "'\\''")}'`;

/** Reads `{ "units": { id: content } }` from JSON, fenced JSON, or a CLI wrapper. */
export function parseAgentOutput(raw: string): Record<string, unknown> {
  const candidates = [raw.trim()];
  for (const match of raw.matchAll(/```(?:json)?\s*([\s\S]*?)```/gu))
    candidates.push(match[1]!.trim());
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start >= 0 && end > start) candidates.push(raw.slice(start, end + 1));
  for (const candidate of candidates) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(candidate);
    } catch {
      continue;
    }
    if (!isRecord(parsed)) continue;
    if (isRecord(parsed.units)) return parsed.units;
    for (const wrapper of ["result", "text", "content", "output"]) {
      const inner = parsed[wrapper];
      if (typeof inner === "string") return parseAgentOutput(inner);
    }
  }
  throw new Error('agent output has no { "units": { ... } } object');
}

/**
 * Runs a configurable CLI agent. Placeholders in the command: {model},
 * {promptFile}, {systemPromptFile}, {inputFile}, {outputFile}. With no
 * placeholder the prompt is sent on stdin. The agent writes its answer to
 * {outputFile} or prints it to stdout.
 */
export function createCliAgent(command: string, timeoutMs = 20 * 60_000): DocsAgent {
  return async (job) => {
    const values: Record<string, string> = {
      model: job.model,
      promptFile: job.promptFile,
      systemPromptFile: job.systemPromptFile,
      inputFile: job.inputFile,
      outputFile: job.outputFile,
    };
    let replaced = false;
    const line = command.replace(
      /\{(model|promptFile|systemPromptFile|inputFile|outputFile)\}/gu,
      (_, name: string) => {
        replaced = true;
        return quote(values[name]!);
      }
    );
    const stdout = await new Promise<string>((resolve, reject) => {
      const child = spawn(line, {
        cwd: job.cwd,
        shell: true,
        env: {
          ...process.env,
          UTDK_DOCS_MODEL: job.model,
          UTDK_DOCS_PROMPT_FILE: job.promptFile,
          UTDK_DOCS_SYSTEM_PROMPT_FILE: job.systemPromptFile,
          UTDK_DOCS_INPUT_FILE: job.inputFile,
          UTDK_DOCS_OUTPUT_FILE: job.outputFile,
        },
        stdio: ["pipe", "pipe", "pipe"],
      });
      let out = "";
      let err = "";
      const timer = setTimeout(() => {
        child.kill("SIGKILL");
        reject(new Error(`agent timed out after ${timeoutMs} ms`));
      }, timeoutMs);
      child.stdout.on("data", (chunk) => (out += chunk));
      child.stderr.on("data", (chunk) => (err += chunk));
      child.on("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.on("close", (status) => {
        clearTimeout(timer);
        if (status === 0) resolve(out);
        else reject(new Error(`agent exited with ${status}: ${(err || out).trim().slice(-500)}`));
      });
      child.stdin.on("error", () => undefined);
      child.stdin.end(replaced ? "" : job.prompt);
    });
    const written = await readFile(job.outputFile, "utf8").catch(() => "");
    return parseAgentOutput(written.trim() ? written : stdout);
  };
}
