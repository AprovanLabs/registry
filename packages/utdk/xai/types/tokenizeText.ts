import type { TokenizeResponse } from "./schemas.js";

export type TokenizeTextOperations = {
  /**
   * Tokenize text with the specified model
   */
  create: (input: {
    /** The model to tokenize with. */
    model?: string;
    /** The text content to be tokenized. */
    text?: string;
    /** Optional user identifier. */
    user?: string | null;
  }) => Promise<TokenizeResponse>;
};
