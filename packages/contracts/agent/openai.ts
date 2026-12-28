/**
 * The OpenAI implementation of `@utdk/agent`, over the Responses API.
 * Tool calls are handed back to the caller, who answers them with
 * `submitToolResults`.
 */

import {
  AgentError,
  agentToolDescriptors,
  assertRunSupported,
  clampOutput,
  inputMessages,
  isTerminal,
  nearestEffort,
  NO_AGENT_CAPABILITIES,
  runTimeout,
  secretFromHeaders,
  validateRunArgs,
  type AgentCapabilities,
  type AgentClientOptions,
  type AgentDriver,
  type AgentRun,
  type AgentRunStatus,
} from "./index.js";

const PROVIDER = "openai";
const DEFAULT_MODEL = "gpt-5.1";

export const OPENAI_AGENT_CAPABILITIES: AgentCapabilities = {
  ...NO_AGENT_CAPABILITIES,
  toolTransport: "yield",
  inlineFiles: true,
  resumable: true,
  cancellable: true,
  modelSelectable: true,
  effortLevels: ["minimal", "low", "medium", "high"],
};

interface OutputItem {
  type: string;
  call_id?: string;
  name?: string;
  arguments?: string;
  content?: Array<{ type: string; text?: string }>;
}

interface ResponsesBody {
  id: string;
  status: string;
  created_at: number;
  model?: string;
  output?: OutputItem[];
  tools?: unknown[];
  instructions?: string | null;
  metadata?: Record<string, string> | null;
  error?: { code?: string; message?: string } | null;
  incomplete_details?: { reason?: string } | null;
  usage?: {
    input_tokens?: number;
    output_tokens?: number;
    total_tokens?: number;
    output_tokens_details?: { reasoning_tokens?: number };
  } | null;
}

// Function names allow only [A-Za-z0-9_-]; contract names contain dots.
const encodeName = (name: string) =>
  name.replace(/[^A-Za-z0-9-]/gu, (char) => `_${char.charCodeAt(0).toString(16).padStart(2, "0")}`);
const decodeName = (name: string) =>
  name.replace(/_([0-9a-f]{2})/gu, (_match, hex: string) => String.fromCharCode(parseInt(hex, 16)));

function parseArguments(raw: string | undefined): unknown {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}

function statusOf(body: ResponsesBody, pending: number): AgentRunStatus {
  switch (body.status) {
    case "queued":
      return "queued";
    case "in_progress":
      return "running";
    case "cancelled":
      return "cancelled";
    case "failed":
      return "failed";
    case "incomplete":
      return body.incomplete_details?.reason === "max_output_tokens" ? "succeeded" : "failed";
    default:
      return pending > 0 ? "awaiting_tools" : "succeeded";
  }
}

function toRun(body: ResponsesBody, maxOutputBytes?: number): AgentRun {
  const output = body.output ?? [];
  const pending = output
    .filter((item) => item.type === "function_call")
    .map((item) => ({
      id: item.call_id ?? "",
      name: decodeName(item.name ?? ""),
      arguments: parseArguments(item.arguments),
    }));
  const text = output
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text ?? "")
    .join("");
  const status = statusOf(body, pending.length);
  const startedAt = new Date(body.created_at * 1000).toISOString();
  const clamped = clampOutput(text, maxOutputBytes ? { maxOutputBytes } : undefined);
  const usage = body.usage
    ? {
        ...(body.usage.input_tokens !== undefined ? { inputTokens: body.usage.input_tokens } : {}),
        ...(body.usage.output_tokens !== undefined ? { outputTokens: body.usage.output_tokens } : {}),
        ...(body.usage.total_tokens !== undefined ? { totalTokens: body.usage.total_tokens } : {}),
        ...(body.usage.output_tokens_details?.reasoning_tokens !== undefined
          ? { reasoningTokens: body.usage.output_tokens_details.reasoning_tokens }
          : {}),
        turns: 1,
        toolCalls: pending.length,
      }
    : undefined;
  const stopReason =
    status === "cancelled"
      ? "cancelled"
      : status === "failed"
        ? "error"
        : body.incomplete_details?.reason === "max_output_tokens"
          ? "max_tokens"
          : "completed";
  return {
    id: body.id,
    status,
    startedAt,
    output: clamped.text,
    truncated: clamped.truncated,
    turns: [{ index: 0, at: startedAt, kind: "assistant", text: clamped.text, ...(pending.length ? { toolCalls: pending } : {}) }],
    ...(usage ? { usage } : {}),
    ...(isTerminal(status) ? { stopReason } : {}),
    ...(status === "awaiting_tools" ? { pending } : {}),
    ...(body.error ? { error: { message: body.error.message ?? "openai run failed", ...(body.error.code ? { code: body.error.code } : {}) } } : {}),
    meta: {
      ...(body.model ? { model: body.model } : {}),
      ...(body.metadata ? { metadata: body.metadata } : {}),
    },
  } satisfies AgentRun;
}

function requireId(args: { id?: unknown }, operation: string): string {
  if (typeof args.id !== "string" || !args.id) throw new AgentError(`${operation} requires { id }`, 400);
  return encodeURIComponent(args.id);
}

export async function createOpenaiAgentClient(
  options: AgentClientOptions & { signal?: AbortSignal } = {},
): Promise<AgentDriver> {
  const secret = secretFromHeaders(options.headers, PROVIDER, "OpenAI API key");
  const root = `${(options.baseUrl ?? "https://api.openai.com/v1").replace(/\/+$/u, "")}/responses`;
  const fetchImpl = options.fetchImpl ?? fetch;

  const request = async (path: string, init: { body?: unknown; method?: string; timeoutMs?: number } = {}) => {
    const timeout = AbortSignal.timeout(init.timeoutMs ?? 60_000);
    const response = await fetchImpl(`${root}${path}`, {
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      headers: {
        Authorization: `Bearer ${secret}`,
        ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
      signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
    });
    if (!response.ok) {
      const parsed = (await response.json().catch(() => ({}))) as { error?: { message?: string } };
      throw new AgentError(`openai responded ${response.status}: ${parsed.error?.message ?? "request failed"}`, response.status);
    }
    return (await response.json()) as ResponsesBody;
  };

  const find = async (id: string): Promise<ResponsesBody | undefined> => {
    try {
      return await request(`/${id}`);
    } catch (err) {
      if (err instanceof AgentError && err.status === 404) return undefined;
      throw err;
    }
  };

  return {
    capabilities: OPENAI_AGENT_CAPABILITIES,
    async run(args) {
      validateRunArgs(args);
      assertRunSupported(OPENAI_AGENT_CAPABILITIES, PROVIDER, args);
      const files = (args.files ?? []).map((file) => `<file path="${file.path}">\n${file.content}\n</file>`);
      const input = inputMessages(args).map((message) => ({ role: message.role, content: message.content }));
      if (files.length > 0) input.unshift({ role: "user", content: files.join("\n\n") });
      const effort = args.effort ? nearestEffort(args.effort, OPENAI_AGENT_CAPABILITIES.effortLevels) : undefined;
      const body = await request("", {
        timeoutMs: runTimeout(args),
        body: {
          ...args.providerOptions,
          model: args.model ?? DEFAULT_MODEL,
          input,
          store: true,
          ...(args.instructions ? { instructions: args.instructions } : {}),
          ...(args.session ? { previous_response_id: args.session } : {}),
          ...(effort ? { reasoning: { effort } } : {}),
          ...(args.limits?.maxTokens ? { max_output_tokens: args.limits.maxTokens } : {}),
          ...(args.metadata ? { metadata: args.metadata } : {}),
          ...(args.tools?.length
            ? {
                tools: args.tools.map((tool) => ({
                  type: "function",
                  name: encodeName(tool.name),
                  ...(tool.description ? { description: tool.description } : {}),
                  parameters: tool.inputSchema ?? { type: "object", properties: {} },
                  strict: false,
                })),
              }
            : {}),
        },
      });
      const run = toRun(body, args.limits?.maxOutputBytes);
      return effort ? { ...run, effortApplied: `reasoning.effort=${effort}` } : run;
    },
    async get(args) {
      const body = await find(requireId(args, "get"));
      return body ? toRun(body) : undefined;
    },
    async cancel(args) {
      const id = requireId(args, "cancel");
      const body = await find(id);
      if (!body || (body.status !== "queued" && body.status !== "in_progress")) return { cancelled: false };
      return { cancelled: (await request(`/${id}/cancel`, { method: "POST" })).status === "cancelled" };
    },
    async submitToolResults(args) {
      const id = requireId(args, "submitToolResults");
      if (!Array.isArray(args.results) || args.results.length === 0) {
        throw new AgentError("submitToolResults requires { results: [{ id, result }] }", 400);
      }
      const previous = await request(`/${id}`);
      const body = await request("", {
        timeoutMs: 900_000,
        body: {
          model: previous.model ?? DEFAULT_MODEL,
          previous_response_id: previous.id,
          store: true,
          ...(previous.instructions ? { instructions: previous.instructions } : {}),
          ...(previous.tools?.length ? { tools: previous.tools } : {}),
          input: args.results.map((result) => ({
            type: "function_call_output",
            call_id: result.id,
            output: result.error
              ? JSON.stringify({ error: result.error })
              : typeof result.result === "string"
                ? result.result
                : JSON.stringify(result.result ?? null),
          })),
        },
      });
      return toRun(body);
    },
  };
}

export const tools = agentToolDescriptors(PROVIDER, { label: "OpenAI", capabilities: OPENAI_AGENT_CAPABILITIES });
