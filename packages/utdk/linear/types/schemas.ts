export type GraphQlRequest = {
  /** The GraphQL query or mutation string */
  query: string;
  /** Variables to pass to the GraphQL query */
  variables?: { [key: string]: unknown };
  /** Name of the operation to execute (for multi-operation documents) */
  operationName?: string;
};

export type GraphQlResponse = {
  /** The response data */
  data?: { [key: string]: unknown };
  errors?: (GraphQlError)[];
};

export type GraphQlError = {
  message?: string;
  locations?: ({ line?: number; column?: number })[];
  path?: (string)[];
};

export type TokenRequest = {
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
};

export type TokenResponse = {
  /** OAuth access token */
  access_token?: string;
  /** Token type (always 'Bearer') */
  token_type?: string;
  /** Token expiration time in seconds */
  expires_in?: number;
  /** Refresh token for obtaining new access tokens */
  refresh_token?: string;
  /** Granted OAuth scopes */
  scope?: string;
};

export type Error = {
  message?: string;
  extensions?: { [key: string]: unknown };
};

export type Webhook = {
  id?: string;
  url?: string | null;
  label?: string | null;
  enabled?: boolean;
  secret?: string | null;
  resourceTypes?: (string)[];
  allPublicTeams?: boolean;
  team?: { id?: string; name?: string } | null;
  createdAt?: string;
  updatedAt?: string;
};

export type WebhookList = {
  nodes?: (Webhook)[];
  pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
};

export type WebhookPayload = {
  success?: boolean;
  lastSyncId?: number;
  webhook?: Webhook;
};

export type DeletePayload = {
  success?: boolean;
  lastSyncId?: number;
  entityId?: string;
};

export type AttachmentPayload = {
  success?: boolean;
  lastSyncId?: number;
  attachment?: { id?: string; url?: string; title?: string; subtitle?: string | null; groupBySource?: boolean; metadata?: { [key: string]: unknown }; issue?: { id?: string; identifier?: string }; createdAt?: string; updatedAt?: string };
};
