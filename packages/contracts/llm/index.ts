/**
 * @utdk/llm — the shared LLM contract for OpenAI-compatible chat providers.
 *
 * Chat backends that speak the OpenAI REST surface (`/chat/completions`,
 * `/models`) don't need a bespoke generated client per vendor — a thin
 * handwritten provider module wraps these engines and honors one contract:
 *
 *   - `createChatCompletion({ model?, messages, stream?, … })` is the
 *     operation surface;
 *   - messages are `{ role, content }`, with content parts and tool calls
 *     passed through;
 *   - the secret arrives as the standard UTDK `Authorization: Bearer …`
 *     header injection;
 *   - non-secret config (base URL, default model) rides provider options or
 *     the gateway's interface bindings.
 *
 * Adding an OpenAI-compatible LLM = one thin provider module; nothing
 * gateway-side changes beyond the compat list.
 */

import { contractDescriptors, schema as s, type ToolDescriptor } from "@utdk/protocol";

/** Default per-call deadline; override per call with `timeout_ms`. */
export const DEFAULT_TIMEOUT_MS = 120_000;

/** OpenAI-style chat message (text-only subset). */
export interface LlmChatMessage {
  role: "system" | "user" | "assistant" | "developer" | "tool";
  /** Text, content parts, or `null` on an assistant turn that only calls tools. */
  content?: string | unknown[] | null;
  [field: string]: unknown;
}

/** Arguments for `createChatCompletion`. */
export interface LlmChatCompletionArgs {
  model?: string;
  messages: LlmChatMessage[];
  stream?: boolean;
  temperature?: number | null;
  max_tokens?: number | null;
  timeout_ms?: number;
  [option: string]: unknown;
}

/** Non-streaming chat completion result (OpenAI `chat.completion` shape). */
export interface LlmChatCompletionResult {
  id: string;
  object: "chat.completion";
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: { role: string; content: string | null };
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export interface LlmModelSummary {
  id: string;
  object?: string;
  owned_by?: string;
}

export interface LlmListModelsResult {
  object: "list";
  data: LlmModelSummary[];
}

/** Options every LLM provider client factory accepts. */
export interface LlmClientOptions {
  /** Injected headers; the secret rides `Authorization: Bearer …`. */
  headers?: Record<string, string>;
  /** OpenAI-compat API root; default `https://api.openai.com/v1`. */
  baseUrl?: string;
  /** Injection point for tests. */
  fetchImpl?: typeof fetch;
  /** Aborting it cancels upstream requests. */
  signal?: AbortSignal;
}

/** The operation surface every LLM adapter implements. */
export interface LlmClient {
  createChatCompletion(args: LlmChatCompletionArgs): Promise<LlmChatCompletionResult | Response>;
  listModels(args?: Record<string, unknown>): Promise<LlmListModelsResult>;
}

/** Error with an HTTP-ish status for hosts that map errors onto responses. */
export class LlmError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "LlmError";
    this.status = status;
  }
}

/**
 * Pull the provider secret out of the injected headers (the UTDK executor
 * translates a `bearer_token` credential into `Authorization: Bearer …`).
 */
export function secretFromHeaders(
  headers: Record<string, string> | undefined,
  provider: string,
): string {
  const secret = optionalSecret(headers, provider);
  if (secret === undefined) {
    throw new LlmError(
      `${provider} needs a bearer_token credential. Add one for provider "${provider}".`,
      400,
    );
  }
  return secret;
}

/** The key in a bearer header or in the provider's own API-key header. */
function optionalSecret(headers: Record<string, string> | undefined, provider: string): string | undefined {
  const lower = new Map(Object.entries(headers ?? {}).map(([name, value]) => [name.toLowerCase(), value]));
  const authorization = lower.get("authorization");
  if (authorization !== undefined) {
    const match = /^Bearer\s+(.+)$/iu.exec(authorization);
    if (!match?.[1]) throw new LlmError(`${provider} needs a bearer_token credential.`, 400);
    return match[1];
  }
  return lower.get("x-api-key") ?? lower.get("x-goog-api-key") ?? lower.get("api-key");
}

export function validateChatArgs(args: LlmChatCompletionArgs): void {
  if (!Array.isArray(args.messages) || args.messages.length === 0) {
    throw new LlmError(`createChatCompletion requires { messages: [{ role, content }] }`, 400);
  }
  for (const message of args.messages) {
    if (typeof message !== "object" || message === null || typeof message.role !== "string") {
      throw new LlmError("each message must be { role, content }", 400);
    }
    const { content } = message;
    const valid =
      typeof content === "string" ||
      Array.isArray(content) ||
      ((content === null || content === undefined) && message["tool_calls"] !== undefined);
    if (!valid) throw new LlmError("each message must be { role, content }", 400);
  }
}

function apiRoot(options: LlmClientOptions): string {
  return (options.baseUrl ?? "https://api.openai.com/v1").replace(/\/+$/u, "");
}

function authHeaders(secret: string | undefined): Record<string, string> {
  return {
    ...(secret !== undefined ? { Authorization: `Bearer ${secret}` } : {}),
    Accept: "application/json",
  };
}

function deadline(options: LlmClientOptions, ms: number): AbortSignal {
  const timeout = AbortSignal.timeout(ms);
  return options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
}

async function readError(response: Response): Promise<string> {
  const raw = await response.text();
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string }; message?: string };
    return parsed.error?.message ?? parsed.message ?? raw.slice(0, 300);
  } catch {
    return raw.slice(0, 300);
  }
}

/**
 * OpenAI-compatible chat completion engine. When `stream: true`, returns the
 * upstream `Response` for the host to pass through; otherwise parses JSON
 * into `LlmChatCompletionResult`.
 */
export async function openAiCompatChat(
  secret: string | undefined,
  args: LlmChatCompletionArgs,
  options: LlmClientOptions = {},
): Promise<LlmChatCompletionResult | Response> {
  validateChatArgs(args);
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs =
    typeof args.timeout_ms === "number" && args.timeout_ms > 0
      ? args.timeout_ms
      : DEFAULT_TIMEOUT_MS;
  const { stream, timeout_ms: _timeout, ...body } = args;
  const response = await fetchImpl(`${apiRoot(options)}/chat/completions`, {
    method: "POST",
    headers: {
      ...authHeaders(secret),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...body, stream: stream === true }),
    signal: deadline(options, timeoutMs),
  });
  if (!response.ok) {
    throw new LlmError(
      `chat completion failed (${response.status}): ${await readError(response)}`,
      response.status,
    );
  }
  if (stream === true) return response;
  const result = (await response.json()) as Partial<LlmChatCompletionResult>;
  if (!Array.isArray(result.choices)) {
    throw new LlmError("chat completion response has no choices", 502);
  }
  // Compatible providers omit some of OpenAI's metadata; fill it in.
  return {
    ...result,
    id: typeof result.id === "string" ? result.id : "",
    object: "chat.completion",
    created: typeof result.created === "number" ? result.created : Math.floor(Date.now() / 1000),
    model: typeof result.model === "string" ? result.model : (args.model ?? ""),
    choices: result.choices.map((choice, index) => ({
      ...choice,
      index: typeof choice.index === "number" ? choice.index : index,
      finish_reason: choice.finish_reason ?? null,
    })),
  };
}

/** OpenAI-compatible model listing (`GET /models`). */
export async function openAiCompatListModels(
  secret: string | undefined,
  options: LlmClientOptions = {},
): Promise<LlmListModelsResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const response = await fetchImpl(`${apiRoot(options)}/models`, {
    method: "GET",
    headers: authHeaders(secret),
    signal: deadline(options, 15_000),
  });
  if (!response.ok) {
    throw new LlmError(
      `model listing failed (${response.status}): ${await readError(response)}`,
      response.status,
    );
  }
  const body = (await response.json()) as { data?: unknown };
  if (!Array.isArray(body.data)) {
    throw new LlmError("model listing response has no data", 502);
  }
  // Anthropic's listing has no `object` and nullable metadata.
  return {
    object: "list",
    data: (body.data as Array<Record<string, unknown>>).map((model) => ({
      id: String(model["id"] ?? ""),
      ...(typeof model["object"] === "string" ? { object: model["object"] } : {}),
      ...(typeof model["owned_by"] === "string" ? { owned_by: model["owned_by"] } : {}),
    })),
  };
}

/**
 * An {@link LlmClient} over any OpenAI-compatible API root. Without headers
 * it sends no credential, which loopback servers allow.
 */
export function createOpenAiCompatClient(options: LlmClientOptions = {}, provider = "llm"): LlmClient {
  const secret = optionalSecret(options.headers, provider);
  return {
    createChatCompletion: (args) => openAiCompatChat(secret, args, options),
    listModels: () => openAiCompatListModels(secret, options),
  };
}

const CHAT_MESSAGE_SCHEMA = {
  type: "object",
  properties: {
    role: { type: "string", enum: ["system", "developer", "user", "assistant", "tool"] },
    content: { anyOf: [{ type: "string" }, { type: "array" }, { type: "null" }] },
  },
  required: ["role"],
} as const;

function chatCompletionSchema(modelDescription: string) {
  return {
    type: "object",
    properties: {
      model: { type: "string", description: modelDescription },
      messages: {
        type: "array",
        description: "OpenAI-style chat messages [{ role, content }]",
        items: CHAT_MESSAGE_SCHEMA,
      },
      stream: { type: "boolean", description: "Stream the response as SSE" },
    },
    required: ["messages"],
  };
}

const completionSchema = s.object(
  {
    id: s.string,
    object: s.oneOf("chat.completion"),
    created: s.number,
    model: s.string,
    choices: s.array(
      s.object(
        {
          index: s.number,
          message: s.object({ role: s.string, content: s.nullable(s.string) }, ["role"]),
          finish_reason: s.nullable(s.string),
        },
        ["index", "message"],
      ),
    ),
    usage: s.object({ prompt_tokens: s.number, completion_tokens: s.number, total_tokens: s.number }),
  },
  ["id", "object", "created", "model", "choices"],
);

const modelsSchema = s.object(
  {
    object: s.oneOf("list"),
    data: s.array(s.object({ id: s.string, object: s.string, owned_by: s.string }, ["id"])),
  },
  ["object", "data"],
);

/**
 * Tool descriptors for an LLM provider or the generic `llm` interface
 * namespace. Pass `interfaceNamespace: true` (or provider `llm`) for
 * binding-neutral descriptions.
 */
export function llmToolDescriptors(
  provider: string,
  details: { label?: string; defaultModel?: string; interfaceNamespace?: boolean } = {},
): ToolDescriptor[] {
  const interfaceNs = details.interfaceNamespace === true || provider === "llm";
  const label = details.label ?? provider;
  const defaultModel = details.defaultModel ?? "provider default";
  const modelDescription = interfaceNs
    ? "Model id (default: the binding's model)"
    : `Model id (default: ${defaultModel})`;
  const completionDescription = interfaceNs
    ? "Chat completion via the workspace's bound LLM provider (interfaces.bind to switch). OpenAI-compatible; model defaults to the binding's model."
    : `Chat completion via ${label} (OpenAI-compatible). Defaults to model ${defaultModel}.`;
  const listDescription = interfaceNs
    ? "List models from the workspace's bound LLM provider."
    : `List models available from ${label}.`;

  return contractDescriptors(provider, [
    {
      operation: "createChatCompletion",
      description: completionDescription,
      inputSchema: chatCompletionSchema(modelDescription),
      outputSchema: completionSchema,
      effect: "action",
    },
    {
      operation: "listModels",
      description: listDescription,
      inputSchema: { type: "object", properties: {} },
      outputSchema: modelsSchema,
      effect: "observation",
    },
  ]);
}
