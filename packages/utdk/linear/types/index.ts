import type { AttachmentPayload, DeletePayload, GraphQlResponse, TokenResponse, Webhook, WebhookList, WebhookPayload } from "./schemas.js";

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
   * Revokes an OAuth access or refresh token, for example when a user disconnects their Linear account.
   */
  revokeOAuthToken: (input: {
    /** The access or refresh token to revoke. */
    token: string;
    /** Which kind of token this is. */
    token_type_hint?: "access_token" | "refresh_token";
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Lists the webhooks in the workspace. Requires a workspace admin or an OAuth app with the admin scope. For the next page, pass `pageInfo.endCursor` as `after`.
   */
  listWebhooks: (input: {
    /** Cursor to continue after: the `endCursor` of the previous page. */
    after?: string;
    /** Maximum number of webhooks to return. Linear returns 50 by default and at most 250. */
    first?: number;
  }) => Promise<WebhookList>;

  /**
   * Subscribes an HTTPS endpoint to Linear events for one team or for all public teams, and returns the webhook with its signing secret. Requires a workspace admin or an OAuth app with the admin scope.
   */
  createWebhook: (input: {
    /** Public HTTPS URL that receives webhook POST requests. */
    url: string;
    /** Event streams to subscribe to. Names are case-sensitive, such as Issue, Comment, IssueLabel, Reaction, Attachment, Project, ProjectUpdate, Cycle, Document, Initiative, Customer, or User. */
    resourceTypes: (string)[];
    /** UUID of the one team whose events to deliver. Required unless allPublicTeams is true. */
    teamId?: string;
    /** Deliver events from every public team, including teams created later. Overrides teamId. */
    allPublicTeams?: boolean;
    /** Display label of up to 64 characters. */
    label?: string;
    /** Secret used to sign payloads. Linear generates one when omitted. */
    secret?: string;
    /** Whether matching events are delivered. */
    enabled?: boolean;
  }) => Promise<WebhookPayload>;

  /**
   * Returns the configuration of one webhook. Requires a workspace admin or an OAuth app with the admin scope.
   */
  getWebhook: (input: {
    /** ID of the webhook to read. */
    id: string;
  }) => Promise<Webhook>;

  /**
   * Changes a webhook's destination, events, signing secret, or delivery state. Omitted fields keep their values, and the team scope cannot change. Requires a workspace admin or an OAuth app with the admin scope.
   */
  updateWebhook: (input: {
    /** ID of the webhook to update. */
    id: string;
    /** New public HTTPS URL that receives webhook POST requests. */
    url?: string;
    /** Replaces the full list of event streams. Names are case-sensitive, such as Issue, Comment, IssueLabel, Reaction, Attachment, Project, ProjectUpdate, Cycle, Document, Initiative, Customer, or User. */
    resourceTypes?: (string)[];
    /** New display label of up to 64 characters. */
    label?: string;
    /** Replacement signing secret. */
    secret?: string;
    /** Set false to pause delivery or true to resume it. */
    enabled?: boolean;
  }) => Promise<WebhookPayload>;

  /**
   * Permanently deletes a webhook and stops future deliveries. Requires a workspace admin or an OAuth app with the admin scope.
   */
  deleteWebhook: (input: {
    /** ID of the webhook to delete. */
    id: string;
  }) => Promise<DeletePayload>;

  /**
   * Attaches a link to an external resource, such as a pull request, design, or support ticket, to an issue. If that URL is already attached to the issue, Linear updates the existing attachment.
   */
  createAttachment: (input: {
    /** UUID or identifier of the issue, such as LIN-123. */
    issueId: string;
    /** URL of the external resource. Unique per issue. */
    url: string;
    /** Title shown for the attachment. */
    title: string;
    /** Subtitle shown below the title. */
    subtitle?: string;
    /** URL of a JPG or PNG icon shown with the attachment. */
    iconUrl?: string;
    /** Custom data shown with the attachment. `attributes` holds name/value pairs and `messages` holds objects with subject, body, and timestamp. */
    metadata?: { [key: string]: unknown };
    /** Group attachments from the same source application on the issue. */
    groupBySource?: boolean;
    /** Markdown for a comment linked to a new attachment. */
    commentBody?: string;
  }) => Promise<AttachmentPayload>;
};

export * from "./schemas.js";
