export type FimOperations = {
  /**
   * FIM completion.
   */
  createCompletions: (input: {
    /** ID of the model with FIM to use. */
    model: string;
    /** What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value. */
    temperature?: number | null;
    /** Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both. */
    top_p?: number | null;
    /** The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length. */
    max_tokens?: number | null;
    /** Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
    stream?: boolean;
    /** Stop generation if this token is detected. Or if one of these tokens is detected when providing an array */
    stop?: string | (string)[] | null;
    /** The seed to use for random sampling. If set, different calls will generate deterministic results. */
    random_seed?: number | null;
    metadata?: { [key: string]: unknown } | null;
    /** The text/code to complete. */
    prompt: string;
    /** Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`. */
    suffix?: string | null;
    /** The minimum number of tokens to generate in the completion. */
    min_tokens?: number | null;
    prompt_cache_key?: string | null;
  }) => Promise<ReadableStream<Uint8Array>>;
};
