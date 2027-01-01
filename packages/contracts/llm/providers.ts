/** The chat providers an `llm` binding can run, each over `@utdk/llm/adapter`. */

export interface ChatProvider {
  /** Chat-facing provider id — also the credential-store key. */
  id: string;
  label: string;
  module: string;
  moduleSpecifier: string;
  /** OpenAI-compatible API root; undefined = OpenAI's own. */
  baseUrl?: string;
  defaultModel: string;
  credentialless?: boolean;
  availabilityProbe?: "helper:llm";
}

export const LLM_ADAPTER_MODULE = "llm-adapter";
export const LLM_ADAPTER_SPECIFIER = "@utdk/llm/adapter";

const CHAT_PROVIDERS: ChatProvider[] = [
  { id: "openai", label: "OpenAI", module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER, defaultModel: "gpt-5.1" },
  {
    id: "anthropic",
    label: "Claude",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    baseUrl: "https://api.anthropic.com/v1",
    defaultModel: "claude-sonnet-5",
  },
  {
    id: "gemini",
    label: "Gemini",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModel: "gemini-2.5-flash",
  },
  {
    id: "synthetic.new",
    label: "Synthetic.new",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    baseUrl: "https://api.synthetic.new/openai/v1",
    defaultModel: "hf:zai-org/GLM-5.2",
  },
  {
    id: "openrouter",
    label: "OpenRouter",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    baseUrl: "https://openrouter.ai/api/v1",
    defaultModel: "openrouter/auto",
  },
  {
    id: "xai",
    label: "xAI",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    baseUrl: "https://api.x.ai/v1",
    defaultModel: "grok-4.7",
  },
  {
    id: "apple",
    label: "Apple on-device",
    module: LLM_ADAPTER_MODULE, moduleSpecifier: LLM_ADAPTER_SPECIFIER,
    // Loopback OpenAI root; desktop sets LLM_APPLE_BASE_URL to the helper's
    // ephemeral http://127.0.0.1:<port>/v1 when the helper is ready.
    baseUrl: "http://127.0.0.1:0/v1",
    defaultModel: "apple-on-device",
    credentialless: true,
    availabilityProbe: "helper:llm",
  },
];

function envOverride(id: string, key: "BASE_URL" | "DEFAULT_MODEL"): string | undefined {
  const slug = id.toUpperCase().replace(/[^A-Z0-9]+/gu, "_");
  return process.env[`LLM_${slug}_${key}`] || undefined;
}

export function listChatProviders(): ChatProvider[] {
  return CHAT_PROVIDERS.map((provider) => ({
    ...provider,
    ...(envOverride(provider.id, "BASE_URL") ?? provider.baseUrl
      ? { baseUrl: envOverride(provider.id, "BASE_URL") ?? provider.baseUrl }
      : {}),
    defaultModel: envOverride(provider.id, "DEFAULT_MODEL") ?? provider.defaultModel,
  })) as ChatProvider[];
}
