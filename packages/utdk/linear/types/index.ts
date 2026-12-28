import type { AttachmentPayload, GraphQlResponse, TokenResponse, Webhook, WebhookList } from "./schemas.js";

export type LinearClient = {
  /**
   * Execute a GraphQL query or mutation against the Linear API. This is the primary interface for interacting with issues, projects, teams, cycles, and all Linear data.
   */
  executeGraphQl: (input: {
    /** The GraphQL query or mutation string */
    query: string;
    /** Variables to pass to the GraphQL query */
    variables?: { [key: string]: unknown };
    /** Name of the operation to execute (for multi-operation documents) */
    operationName?: string;
  }) => Promise<GraphQlResponse>;

  /**
   * Exchange an OAuth 2.0 authorization code for an access token and refresh token. Used in the OAuth authorization code flow.
   */
  exchangeOAuthToken: (input: {
    /** Authorization code received from the OAuth callback */
    code: string;
    /** Redirect URI used in the authorization request */
    redirect_uri: string;
    /** Application client ID */
    client_id: string;
    /** Application client secret */
    client_secret: string;
    /** OAuth grant type */
    grant_type: "authorization_code";
  }) => Promise<TokenResponse>;

  /**
   * Revoke an OAuth access token, invalidating it immediately. Use this when a user disconnects their Linear account.
   */
  revokeOAuthToken: (input: {
    /** The access token to revoke */
    access_token: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns a list of all webhooks configured for the authenticated workspace. Webhooks allow you to receive real-time notifications when issues, comments, cycles, or other resources change.
   */
  listWebhooks: (input: {
    /** Pagination cursor for fetching the next page of results */
    cursor?: string;
    /** Maximum number of webhooks to return (1-250) */
    limit?: number;
  }) => Promise<WebhookList>;

  /**
   * Create a new webhook to receive real-time notifications for issue updates, comment creation, project changes, and other events in your Linear workspace.
   */
  createWebhook: (input: {
    /** URL to receive webhook event payloads */
    url: string;
    /** HMAC secret for signing webhook payloads */
    secret?: string;
    /** Whether to enable the webhook immediately */
    enabled?: boolean;
    /** Resource types to subscribe to */
    resourceTypes?: (string)[];
    /** Team to scope this webhook to (omit for workspace-wide) */
    teamId?: string;
  }) => Promise<Webhook>;

  /**
   * Retrieve details of a specific webhook by its ID, including its URL, enabled status, and resource types it listens for.
   */
  getWebhook: (input: {
    /** The unique identifier of the webhook */
    webhookId: string;
  }) => Promise<Webhook>;

  /**
   * Update the configuration of an existing webhook. You can change the URL, secret, enabled status, or the resource types the webhook listens for.
   */
  updateWebhook: (input: {
    /** New URL for the webhook */
    url?: string;
    /** New HMAC secret */
    secret?: string;
    /** Enable or disable the webhook */
    enabled?: boolean;
    /** Updated list of resource types to subscribe to */
    resourceTypes?: (string)[];
    /** The unique identifier of the webhook */
    webhookId: string;
  }) => Promise<Webhook>;

  /**
   * Permanently delete a webhook. Once deleted, the webhook will no longer receive event notifications.
   */
  deleteWebhook: (input: {
    /** The unique identifier of the webhook to delete */
    webhookId: string;
  }) => Promise<{ success?: boolean; lastSyncId?: number }>;

  /**
   * Create an attachment on a Linear issue to link external resources such as Figma designs, GitHub PRs, Sentry issues, or custom URLs. Attachments are displayed in the issue sidebar.
   */
  createAttachment: (input: {
    /** ID of the issue to attach to */
    issueId: string;
    /** URL of the external resource */
    url: string;
    /** Display title for the attachment */
    title: string;
    /** Optional subtitle shown below the title */
    subtitle?: string;
    /** URL of the attachment icon */
    iconUrl?: string;
    /** Additional metadata for the attachment */
    metadata?: { [key: string]: unknown };
  }) => Promise<AttachmentPayload>;
};

export * from "./schemas.js";
