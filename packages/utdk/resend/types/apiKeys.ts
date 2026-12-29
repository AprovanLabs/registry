import type { CreateApiKeyResponse, DeleteApiKeyResponse, ListApiKeysResponse, UpdateApiKeyResponse } from "./schemas.js";

export type ApiKeysOperations = {
  /**
   * Retrieve a list of API keys
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListApiKeysResponse>;

  /**
   * Create a new API key
   */
  create: (input: {
    /** The API key name. */
    name: string;
    /** The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails. */
    permission?: "full_access" | "sending_access";
    /** Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access. */
    domain_id?: string;
  }) => Promise<CreateApiKeyResponse>;

  /**
   * Update an existing API key
   */
  update: (input: {
    /** The API key name. */
    name: string;
    /** The API key ID. */
    api_key_id: string;
  }) => Promise<UpdateApiKeyResponse>;

  /**
   * Remove an existing API key
   */
  remove: (input: {
    /** The API key ID. */
    api_key_id: string;
  }) => Promise<DeleteApiKeyResponse>;
};
