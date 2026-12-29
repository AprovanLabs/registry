import type { ModerationContentChunks, ModerationResponse } from "./schemas.js";

export type ModerationsOperations = {
  /**
   * Moderations
   */
  create: (input: {
    /** ID of the model to use. */
    model: string;
    metadata?: { [key: string]: unknown } | null;
    /** Named moderation queries to evaluate. */
    queries?: { [key: string]: string | undefined } | null;
    /** Text or content chunks to moderate: one input, or a batch of inputs. */
    input: string | (string)[] | ModerationContentChunks | (ModerationContentChunks)[];
  }) => Promise<ModerationResponse>;
};
