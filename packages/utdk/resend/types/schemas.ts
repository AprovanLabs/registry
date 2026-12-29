export type SendEmailRequest = {
  /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
  from: string;
  /** Recipient email address. For multiple addresses, send as an array of strings. Max 50. */
  to: string | (string)[];
  /** Email subject. */
  subject: string;
  /** Bcc recipient email address. For multiple addresses, send as an array of strings. */
  bcc?: string | (string)[];
  /** Cc recipient email address. For multiple addresses, send as an array of strings. */
  cc?: string | (string)[];
  /** Reply-to email address. For multiple addresses, send as an array of strings. */
  reply_to?: string | (string)[];
  /** The HTML version of the message. */
  html?: string;
  /** The plain text version of the message. */
  text?: string;
  template?: EmailTemplateInput & unknown;
  /** Custom headers to add to the email. */
  headers?: { [key: string]: unknown };
  /** Schedule email to be sent later. The date should be in ISO 8601 format. */
  scheduled_at?: string;
  attachments?: (Attachment)[];
  tags?: (Tag)[];
  /** The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in. */
  topic_id?: string;
};

export type Attachment = {
  /** Content of an attached file. */
  content?: string;
  /** Name of attached file. */
  filename?: string;
  /** Path where the attachment file is hosted */
  path?: string;
  /** Optional content type for the attachment, if not set it will be derived from the filename property */
  content_type?: string;
  /** Content ID for embedding inline images using cid references (e.g., cid:image001). */
  content_id?: string;
};

export type Tag = {
  /** The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters. */
  name?: string;
  /** The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters. */
  value?: string;
};

export type EmailTemplateInput = {
  /** The id of the published email template. */
  id: string;
  /** Template variables object with key/value pairs. */
  variables?: { [key: string]: string | number | undefined };
};

export type SendEmailResponse = {
  /** The ID of the sent email. */
  id?: string;
};

export type UpdateEmailOptions = {
  /** Schedule email to be sent later. The date should be in ISO 8601 format. */
  scheduled_at: string;
};

export type UpdateEmailResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the updated email. */
  id?: string;
};

export type ShareEmailOptions = {
  /** How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours. */
  expires_in?: string;
};

export type ShareEmailResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the email. */
  id?: string;
  /** The shareable link, valid until it expires. */
  url?: string;
};

export type Email = {
  /** The type of object. */
  object?: string;
  /** The ID of the email. */
  id?: string;
  /** The Message-ID header value of the email. */
  message_id?: string | null;
  to?: (string)[];
  /** The email address of the sender. */
  from?: string;
  /** The date and time the email was created. */
  created_at?: string;
  /** The subject line of the email. */
  subject?: string;
  /** The HTML body of the email. */
  html?: string | null;
  /** The plain text body of the email. */
  text?: string | null;
  /** The email addresses of the blind carbon copy recipients. */
  bcc?: unknown[] | null;
  /** The email addresses of the carbon copy recipients. */
  cc?: unknown[] | null;
  /** The email addresses to which replies should be sent. */
  reply_to?: unknown[] | null;
  /** The status of the email. */
  last_event?: "bounced" | "canceled" | "clicked" | "complained" | "delivered" | "delivery_delayed" | "failed" | "opened" | "queued" | "scheduled" | "sent" | "suppressed" | null;
  /** The date and time the email is scheduled to be sent, or null when it was not scheduled. */
  scheduled_at?: string | null;
  /** The tags attached to the email. Present when the email has tags. */
  tags?: (Tag)[];
};

export type ListEmailsItem = {
  /** The ID of the email. */
  id?: string;
  /** The Message-ID header value of the email. */
  message_id?: string | null;
  to?: (string)[];
  /** The email address of the sender. */
  from?: string;
  /** The date and time the email was created. */
  created_at?: string;
  /** The subject line of the email. */
  subject?: string;
  /** The email addresses of the blind carbon copy recipients. */
  bcc?: unknown[] | null;
  /** The email addresses of the carbon copy recipients. */
  cc?: unknown[] | null;
  /** The email addresses to which replies should be sent. */
  reply_to?: unknown[] | null;
  /** The status of the email. */
  last_event?: "bounced" | "canceled" | "clicked" | "complained" | "delivered" | "delivery_delayed" | "failed" | "opened" | "queued" | "scheduled" | "sent" | "suppressed" | null;
  /** The date and time the email is scheduled to be sent, or null when it was not scheduled. */
  scheduled_at?: string | null;
};

export type ListEmailsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing email information. */
  data?: (ListEmailsItem)[];
};

export type GetEmailsMetricsResponse = {
  /** Type of the response object. */
  object?: string;
  /** The start of the requested date range, as an ISO 8601 datetime. */
  start_date?: string;
  /** The end of the requested date range, as an ISO 8601 datetime. */
  end_date?: string;
  /** The metrics included in the response. */
  metrics?: (string)[];
  /** The dimensions the response is broken down by. */
  dimensions?: ("period" | "domain" | "email" | "broadcast")[];
  /** The bucket size used when `period` is in `dimensions`. */
  granularity?: "hourly" | "daily" | "weekly" | "monthly";
  /** The requested metrics, totaled over the whole date range. */
  totals?: { [key: string]: number | undefined };
  /** One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty. */
  data?: (EmailMetricsDataRow)[];
};

/** A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`. */
export type EmailMetricsDataRow = {
  /** Present when `period` is in `dimensions`. */
  period?: string;
  /** Present when `domain` is in `dimensions`. */
  domain_id?: string;
  /** Present when `domain` is in `dimensions`. */
  domain_name?: string;
  /** Present when `email` is in `dimensions`. */
  email_id?: string;
  /** Present when `broadcast` is in `dimensions`. */
  broadcast_id?: string;
  /** Present when `broadcast` is in `dimensions`. */
  broadcast_name?: string;
  [key: string]: number | string | undefined;
};

export type GetUsageResponseSuccess = {
  /** The type of object. */
  object?: string;
  emails?: { daily?: { used?: number; limit?: number | null; sent?: number; received?: number; resets_at?: string }; monthly?: { used?: number; limit?: number; sent?: number; received?: number; resets_at?: string } };
  contacts?: { used?: number; limit?: number };
  segments?: { used?: number; limit?: number | null };
  broadcasts?: { used?: number; limit?: null };
  ai_credits?: { used?: number; limit?: number | null; next_increase_at?: string | null };
  automation_runs?: { used?: number; limit?: number; resets_at?: string };
  domains?: { used?: number; limit?: number | null };
  rate_limit?: { limit?: number; duration?: string };
};

export type CreateBatchEmailsResponse = {
  data?: ({ id?: string })[];
};

/** Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled. */
export type DomainCapabilities = {
  /** Enable or disable sending emails from this domain. */
  sending?: "enabled" | "disabled";
  /** Enable or disable receiving emails to this domain. */
  receiving?: "enabled" | "disabled";
};

export type CreateDomainRequest = {
  /** The name of the domain you want to create. */
  name: string;
  /** The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1 */
  region?: "us-east-1" | "eu-west-1" | "sa-east-1" | "ap-northeast-1";
  /** For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld). */
  custom_return_path?: string;
  /** Track the open rate of each email. */
  open_tracking?: boolean;
  /** Track clicks within the body of each HTML email. */
  click_tracking?: boolean;
  /** TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent. */
  tls?: "opportunistic" | "enforced";
  capabilities?: DomainCapabilities;
  /** The subdomain to use for click and open tracking. */
  tracking_subdomain?: string;
};

export type CreateDomainResponse = {
  /** The object type. */
  object?: string;
  /** The ID of the domain. */
  id?: string;
  /** The name of the domain. */
  name?: string;
  /** The date and time the domain was created. */
  created_at?: string;
  /** The status of the domain. */
  status?: "pending" | "verified" | "failed" | "not_started" | "partially_verified" | "partially_failed";
  capabilities?: DomainCapabilities;
  records?: (DomainRecord)[];
  /** The region where the domain is hosted. */
  region?: string;
  /** Whether open tracking is enabled for this domain. */
  open_tracking?: boolean;
  /** Whether click tracking is enabled for this domain. */
  click_tracking?: boolean;
  /** The subdomain used for click and open tracking. */
  tracking_subdomain?: string;
};

export type UpdateDomainOptions = {
  /** Track the open rate of each email. */
  open_tracking?: boolean;
  /** Track clicks within the body of each HTML email. */
  click_tracking?: boolean;
  /** enforced | opportunistic. */
  tls?: "opportunistic" | "enforced";
  capabilities?: DomainCapabilities;
  /** The subdomain to use for click and open tracking. */
  tracking_subdomain?: string;
};

export type DomainRecord = {
  /** The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking). */
  record?: "SPF" | "DKIM" | "Receiving" | "Tracking" | "TrackingCAA";
  /** The name of the DNS record. */
  name?: string;
  /** The DNS record type. */
  type?: "MX" | "TXT" | "CNAME" | "CAA";
  /** The time to live for the record. */
  ttl?: string;
  /** The status of the record. */
  status?: "pending" | "verified" | "failed" | "temporary_failure" | "not_started";
  /** The value of the record. */
  value?: string;
  /** The priority of the record (only applicable for MX records). */
  priority?: number;
};

export type Domain = {
  /** The type of object. */
  object?: string;
  /** The ID of the domain. */
  id?: string;
  /** The name of the domain. */
  name?: string;
  /** The status of the domain. */
  status?: "pending" | "verified" | "failed" | "not_started" | "partially_verified" | "partially_failed";
  /** The date and time the domain was created. */
  created_at?: string;
  /** The region where the domain is hosted. */
  region?: string;
  /** Whether open tracking is enabled for this domain. */
  open_tracking?: boolean;
  /** Whether click tracking is enabled for this domain. */
  click_tracking?: boolean;
  /** The subdomain used for click and open tracking. */
  tracking_subdomain?: string;
  capabilities?: DomainCapabilities;
  records?: (DomainRecord)[];
};

export type EnableForgeRequest = {
  /** The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records. */
  custom_return_path?: string;
};

export type VerifyDomainOptions = {
  /** Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked. */
  scope?: ("forge")[];
};

export type CreateDomainClaimRequest = {
  /** The name of the domain you want to claim. */
  name: string;
  /** The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1 */
  region?: "us-east-1" | "eu-west-1" | "sa-east-1" | "ap-northeast-1";
  /** For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld). */
  custom_return_path?: string;
  /** Track the open rate of each email. */
  open_tracking?: boolean;
  /** Track clicks within the body of each HTML email. */
  click_tracking?: boolean;
  /** The subdomain to use for click and open tracking. */
  tracking_subdomain?: string;
};

/** The TXT record to add to your DNS to prove ownership of the claimed domain. */
export type DomainClaimRecord = {
  /** The DNS record type. Always TXT for domain claims. */
  type?: "TXT";
  /** The name of the DNS record (the domain being claimed). */
  name?: string;
  /** The value of the TXT record. */
  value?: string;
  /** The time to live for the record. */
  ttl?: string;
};

export type DomainClaim = {
  /** The type of object. */
  object?: string;
  /** The ID of the claim. */
  id?: string;
  /** The name of the domain being claimed. */
  name?: string;
  /** The status of the claim. */
  status?: "pending" | "verified" | "completed" | "blocked" | "expired" | "superseded" | "canceled" | "failed";
  /** The ID of the placeholder domain created for the claim. */
  domain_id?: string | null;
  /** The region where the claimed domain will send from. */
  region?: "us-east-1" | "eu-west-1" | "sa-east-1" | "ap-northeast-1" | null;
  record?: DomainClaimRecord;
  /** Why the claim is currently blocked, if applicable. */
  blocked_reason?: "grace_period" | "recent_owner_activity" | "pending_scheduled_emails" | null;
  /** Why the claim failed, if applicable. */
  failure_reason?: string | null;
  /** The date and time the claim was created. */
  created_at?: string;
  /** The date and time the claim expires if not verified. */
  expires_at?: string;
};

export type VerifyDomainResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the domain. */
  id?: string;
};

export type DomainConnectLinkResponse = {
  /** The type of object. */
  object: string;
  /** Whether Domain Connect can set up the domain at its DNS provider. */
  supported: boolean;
  /** The name of the domain's DNS provider. Only present when `supported` is `true`. */
  dns_provider?: string;
  /** The Domain Connect links. Only present when `supported` is `true`. */
  links?: (DomainConnectLink)[];
};

export type DomainConnectLink = {
  /** What the link sets up. `mail` adds the domain's DNS records. `tracking` allows the SSL certificate for the domain's tracking subdomain. */
  purpose: "mail" | "tracking";
  /** The URL that opens the DNS provider to approve the records. */
  url: string;
};

export type ListDomainsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  data?: (ListDomainsItem)[];
};

export type ListDomainsItem = {
  /** The ID of the domain. */
  id?: string;
  /** The name of the domain. */
  name?: string;
  /** The status of the domain. */
  status?: "pending" | "verified" | "failed" | "not_started" | "partially_verified" | "partially_failed";
  /** The date and time the domain was created. */
  created_at?: string;
  /** The region where the domain is hosted. */
  region?: string;
  /** Whether open tracking is enabled for this domain. */
  open_tracking?: boolean;
  /** Whether click tracking is enabled for this domain. */
  click_tracking?: boolean;
  capabilities?: DomainCapabilities;
};

export type UpdateDomainResponseSuccess = {
  /** The ID of the updated domain. */
  id?: string;
  /** The object type representing the updated domain. */
  object?: string;
};

export type DeleteDomainResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the domain. */
  id?: string;
  /** Indicates whether the domain was deleted successfully. */
  deleted?: boolean;
};

export type CreateApiKeyRequest = {
  /** The API key name. */
  name: string;
  /** The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails. */
  permission?: "full_access" | "sending_access";
  /** Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access. */
  domain_id?: string;
};

export type CreateApiKeyResponse = {
  /** The object type. */
  object?: string;
  /** The ID of the API key. */
  id?: string;
  /** The token of the API key. */
  token?: string;
};

export type ListApiKeysResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  data?: (ApiKey)[];
};

export type ApiKey = {
  /** The ID of the API key. */
  id?: string;
  /** The name of the API key. */
  name?: string;
  /** The date and time the API key was created. */
  created_at?: string;
  /** The date and time the API key was last used. */
  last_used_at?: string | null;
};

export type ListOAuthGrantsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  data?: (OAuthGrant)[];
};

export type OAuthGrant = {
  /** The ID of the OAuth grant. */
  id?: string;
  /** The ID of the OAuth client the grant was issued to. */
  client_id?: string;
  /** The scopes granted to the OAuth client. */
  scopes?: (string)[];
  /** The date and time the OAuth grant was created. */
  created_at?: string;
  /** The date and time the OAuth grant was revoked, or null if it is still active. */
  revoked_at?: string | null;
  /** The reason the OAuth grant was revoked, or null if it is still active. */
  revoked_reason?: string | null;
  /** The OAuth client the grant was issued to. */
  client?: { name?: string; logo_uri?: string | null };
};

export type RevokeOAuthGrantResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the OAuth grant. */
  id?: string;
  /** The date and time the OAuth grant was revoked. */
  revoked_at?: string;
  /** The reason the OAuth grant was revoked. */
  revoked_reason?: string;
};

export type ListSecurityChecksResponse = {
  /** Type of the response object. */
  object: "list";
  /** Always false. Every check is in `data`. */
  has_more: false;
  data: (SecurityCheck)[];
};

export type SecurityCheck = {
  /** The type of object. */
  object: "security_check";
  /** The security check ID. */
  id: string;
  /** How much the check counts toward the security score. */
  severity: "high" | "medium" | "low";
  /** `unknown` means the check hasn't run yet, or couldn't reach a result. */
  status: "passed" | "failed" | "unknown";
  /** The check's name. */
  name: string;
  /** What the current status means. */
  description: string;
  /** How the check decides: what counts and what doesn't. The same for every status. */
  criteria: string;
  /** The dashboard page where you can fix the check, or null. */
  dashboard_url: string | null;
  /** When the check last ran, or null if it hasn't run yet. */
  updated_at: string | null;
  /** When the status last changed, or null if the check hasn't run yet. */
  status_changed_at: string | null;
  /** How many API keys, apps, client versions, or members the check flags. A check can fail with a count of 0. */
  finding_count: number;
};

export type ListSecurityCheckFindingsResponse = {
  /** Type of the response object. */
  object: "list";
  /** Always false, even when the check has more than 250 findings. */
  has_more: false;
  /** The findings. Always empty for `team.mfa_required` and `team.owner_ratio`. For `api_keys.recently_used` and `oauth_grants.recently_used`, a key or app used since the check last ran is left out. */
  data: (SecurityCheckApiKeyFinding | SecurityCheckOAuthGrantFinding | SecurityCheckSdkVersionFinding)[];
};

export type SecurityCheckApiKeyFinding = {
  object: "api_key";
  /** The API key ID. */
  id: string;
  /** The API key name. */
  name: string;
};

export type SecurityCheckOAuthGrantFinding = {
  object: "oauth_grant";
  /** The OAuth grant ID. */
  id: string;
  /** The name of the app the grant was issued to. */
  name: string;
};

export type SecurityCheckSdkVersionFinding = {
  object: "sdk_version";
  /** The SDK and version. */
  id: string;
  /** The SDK name and version. */
  name: string;
  /** The latest release of that SDK. Null for a result saved before the check recorded it. */
  latest_version: string | null;
  /** Up to 10 API keys that sent requests with that version. Null for a result saved before the check recorded it. */
  api_key_names: unknown[] | null;
  /** Every API key, app and Vercel OIDC identity that sent requests with that version. More than the number of names means `api_key_names` is partial. Null for a result saved before the check recorded it. */
  caller_count: number | null;
};

export type RecheckSecurityChecksResponse = {
  /** The type of object. */
  object: "security_check_recheck";
};

export type DeleteApiKeyResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the API key. */
  id?: string;
  /** Indicates whether the API key was successfully deleted. */
  deleted?: boolean;
};

export type UpdateApiKeyRequest = {
  /** The API key name. */
  name: string;
};

export type UpdateApiKeyResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the API key. */
  id?: string;
};

export type CreateContactOptions = {
  /** Email address of the contact. */
  email: string;
  /** First name of the contact. */
  first_name?: string;
  /** Last name of the contact. */
  last_name?: string;
  /** The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts. */
  unsubscribed?: boolean;
  /** A map of custom property keys and values to create. */
  properties?: { [key: string]: string | number | null | undefined };
  /** Array of segment IDs to add the contact to. */
  segments?: ({ id?: string })[];
  /** Array of topic subscriptions for the contact. */
  topics?: ({ id?: string; subscription?: "opt_in" | "opt_out" })[];
  /** Unique identifier of the audience to which the contact belongs. */
  audience_id?: string;
};

export type CreateContactResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the created contact. */
  id?: string;
};

export type GetContactResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the contact. */
  id?: string;
  /** Email address of the contact. */
  email?: string;
  /** First name of the contact. */
  first_name?: string | null;
  /** Last name of the contact. */
  last_name?: string | null;
  /** Timestamp indicating when the contact was created. */
  created_at?: string;
  /** Indicates if the contact is unsubscribed. */
  unsubscribed?: boolean;
  /** A map of custom property keys and values. */
  properties?: { [key: string]: unknown };
};

export type UpdateContactOptions = {
  /** Email address of the contact. */
  email?: string;
  /** First name of the contact. */
  first_name?: string;
  /** Last name of the contact. */
  last_name?: string;
  /** The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts. */
  unsubscribed?: boolean;
  /** A map of custom property keys and values to update. */
  properties?: { [key: string]: string | number | boolean | null | undefined };
};

export type UpdateContactResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the updated contact. */
  id?: string;
};

export type RemoveContactResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the removed contact. */
  contact?: string;
  /** Indicates whether the contact was successfully deleted. */
  deleted?: boolean;
};

export type ListContactsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing contact information. */
  data?: ({ id?: string; email?: string; first_name?: string | null; last_name?: string | null; created_at?: string; unsubscribed?: boolean })[];
};

export type CreateContactImportOptions = {
  /** CSV file to import. Maximum size is 50MB. */
  file: string;
  /** JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`. */
  column_map?: string;
  /** Strategy to use when an imported contact already exists. */
  on_conflict?: "upsert" | "skip";
  /** JSON-encoded array of segments to add imported contacts to. */
  segments?: string;
  /** JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`. */
  topics?: string;
};

export type CreateContactImportResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the created contact import. */
  id?: string;
};

export type ContactImportCounts = {
  /** Total number of rows processed by the import. */
  total?: number;
  /** Number of contacts created by the import. */
  created?: number;
  /** Number of contacts updated by the import. */
  updated?: number;
  /** Number of rows skipped by the import. */
  skipped?: number;
  /** Number of rows that failed during the import. */
  failed?: number;
};

export type ContactImport = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the contact import. */
  id?: string;
  /** Current status of the contact import. */
  status?: "queued" | "in_progress" | "completed" | "failed";
  /** Timestamp indicating when the contact import was created. */
  created_at?: string;
  /** Timestamp indicating when the contact import completed. */
  completed_at?: string | null;
  counts?: ContactImportCounts;
};

export type GetContactImportResponseSuccess = ContactImport;

export type ListContactImportsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing contact imports. */
  data?: (ContactImport)[];
};

export type CreateBroadcastOptions = {
  /** Name of the broadcast. */
  name?: string;
  /** Unique identifier of the segment this broadcast will be sent to. */
  segment_id: string;
  /** Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to. */
  audience_id?: string;
  /** The email address of the sender. */
  from: string;
  /** The subject line of the email. */
  subject: string;
  /** The email addresses to which replies should be sent. */
  reply_to?: (string)[];
  /** The preview text of the email. */
  preview_text?: string;
  /** The HTML version of the message. */
  html?: string;
  /** The plain text version of the message. */
  text?: string;
  /** The topic ID that the broadcast will be scoped to. */
  topic_id?: string;
  /** Whether to send the broadcast immediately or keep it as a draft.  */
  send?: boolean;
  /** Schedule time to send the broadcast. Can only be used if `send` is true.  */
  scheduled_at?: string;
};

export type CreateBroadcastResponseSuccess = {
  /** The ID of the broadcast. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type ListBroadcastsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing broadcast information. */
  data?: ({ id?: string; name?: string; audience_id?: string | null; segment_id?: string | null; status?: string; created_at?: string; scheduled_at?: string | null; sent_at?: string | null })[];
};

export type GetBroadcastResponseSuccess = {
  /** The object type. */
  object?: string;
  /** Unique identifier for the broadcast. */
  id?: string;
  /** Name of the broadcast. */
  name?: string;
  /** Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to. */
  audience_id?: string | null;
  /** Unique identifier of the segment this broadcast will be sent to. */
  segment_id?: string | null;
  /** The email address of the sender. */
  from?: string | null;
  /** The subject line of the email. */
  subject?: string | null;
  /** The email addresses to which replies should be sent. */
  reply_to?: unknown[] | null;
  /** The preview text of the email. */
  preview_text?: string | null;
  /** The status of the broadcast. */
  status?: string;
  /** Timestamp indicating when the broadcast was created. */
  created_at?: string;
  /** Timestamp indicating when the broadcast is scheduled to be sent. */
  scheduled_at?: string | null;
  /** Timestamp indicating when the broadcast was sent. */
  sent_at?: string | null;
  /** The plain text version of the broadcast content. */
  text?: string | null;
  /** The HTML version of the broadcast content. */
  html?: string | null;
  /** The topic ID that the broadcast is scoped to. */
  topic_id?: string | null;
};

export type UpdateBroadcastOptions = {
  /** Name of the broadcast. */
  name?: string;
  /** Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to. */
  audience_id?: string;
  /** Unique identifier of the segment this broadcast will be sent to. */
  segment_id?: string;
  /** The email address of the sender. */
  from?: string;
  /** The subject line of the email. */
  subject?: string;
  /** The email addresses to which replies should be sent. */
  reply_to?: (string)[];
  /** The preview text of the email. */
  preview_text?: string;
  /** The HTML version of the message. */
  html?: string;
  /** The plain text version of the message. */
  text?: string;
  /** The topic ID that the broadcast will be scoped to. */
  topic_id?: string;
};

export type UpdateBroadcastResponseSuccess = {
  /** The ID of the broadcast. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type RemoveBroadcastResponseSuccess = {
  /** The ID of the broadcast. */
  id?: string;
  /** Type of the response object. */
  object?: string;
  /** The deleted attribute indicates that the corresponding broadcast has been deleted. */
  deleted?: boolean;
};

export type SendBroadcastOptions = {
  /** Schedule email to be sent later. The date should be in ISO 8601 format. */
  scheduled_at?: string;
};

export type SendBroadcastResponseSuccess = {
  /** The object type. */
  object?: string;
  /** The ID of the broadcast. */
  id?: string;
};

export type CancelBroadcastResponseSuccess = {
  /** The ID of the broadcast. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type DuplicateBroadcastResponseSuccess = {
  /** The ID of the duplicated broadcast. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type ListBroadcastRecipientsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing broadcast recipients. */
  data?: ({ id?: string; contact_id?: string | null; email?: string; count?: number; bounce_type?: "permanent" | "transient" | "undetermined"; clicked_links?: ({ url?: string; clicks?: number })[] })[];
};

export type ListBroadcastClickedLinksResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing the broadcast's clicked links. */
  data?: ({ id?: string; url?: string; clicks?: number; unique_clicks?: number })[];
};

export type RetrievedAttachment = {
  /** The type of object. */
  object?: string;
  /** The ID of the attachment. */
  id?: string;
  /** The filename of the attachment. */
  filename?: string | null;
  /** The MIME type of the attachment. */
  content_type?: string;
  /** The content ID for inline attachments. */
  content_id?: string;
  /** How the attachment should be displayed. */
  content_disposition?: "inline" | "attachment" | null;
  /** Signed URL to download the attachment content. */
  download_url?: string;
  /** Timestamp when the download URL expires. */
  expires_at?: string;
  /** Size of the attachment in bytes. */
  size?: number;
};

export type ListAttachmentsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing attachment information. */
  data?: ({ id?: string; filename?: string | null; content_type?: string; content_id?: string; content_disposition?: "inline" | "attachment" | null; download_url?: string; expires_at?: string; size?: number })[];
};

export type GetReceivedEmailResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the received email. */
  id?: string;
  /** The recipient email addresses. */
  to?: (string)[];
  /** The sender email address. */
  from?: string;
  /** The email subject. */
  subject?: string;
  /** The unique message ID from the email headers. */
  message_id?: string;
  /** The BCC recipients. */
  bcc?: unknown[] | null;
  /** The CC recipients. */
  cc?: unknown[] | null;
  /** The reply-to addresses. */
  reply_to?: unknown[] | null;
  /** The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers. */
  received_for?: (string)[];
  /** The SPF, DKIM and DMARC verdicts for the email, or null for emails received before verdicts were recorded. */
  authentication?: { [key: string]: unknown } | null;
  /** A signed link to download the raw message, or null when the raw message is not available. */
  raw?: { [key: string]: unknown } | null;
  /** The HTML content of the email. */
  html?: string | null;
  /** How inline images appear in `html`, as base64 `data:` URIs or as `cid:` references. */
  html_format?: "data_uri" | "cid";
  /** The plain text content of the email. */
  text?: string | null;
  /** The email headers, keyed by lowercase header name. */
  headers?: { [key: string]: unknown } | null;
  /** Timestamp when the email was received. */
  created_at?: string;
  /** Array of attachments. */
  attachments?: ({ id?: string; filename?: string | null; content_type?: string; content_id?: string | null; content_disposition?: "inline" | "attachment" | null; size?: number })[];
};

export type ListReceivedEmailsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing received email information. */
  data?: ({ id?: string; to?: (string)[]; from?: string; subject?: string; message_id?: string; bcc?: unknown[] | null; cc?: unknown[] | null; reply_to?: unknown[] | null; created_at?: string; attachments?: ({ id?: string; filename?: string | null; content_type?: string; content_id?: string | null; content_disposition?: "inline" | "attachment" | null; size?: number | null })[] })[];
};

export type CreateWebhookRequest = {
  /** The URL where webhook events will be sent. */
  endpoint: string;
  /** Array of event types to subscribe to. */
  events: (string)[];
};

export type CreateWebhookResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the webhook. */
  id?: string;
  /** The secret key used to verify webhook payloads. */
  signing_secret?: string;
};

export type GetWebhookResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the webhook. */
  id?: string;
  /** The URL where webhook events are sent. */
  endpoint?: string;
  /** Array of event types subscribed to. */
  events?: unknown[] | null;
  /** The status of the webhook. */
  status?: "enabled" | "disabled";
  /** Timestamp indicating when the webhook was created. */
  created_at?: string;
  /** The secret key used to verify webhook payloads. */
  signing_secret?: string;
};

export type ListWebhooksResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing webhook information. */
  data?: ({ id?: string; endpoint?: string; events?: unknown[] | null; status?: "enabled" | "disabled"; created_at?: string })[];
};

export type UpdateWebhookRequest = {
  /** The URL where webhook events will be sent. */
  endpoint?: string;
  /** Array of event types to subscribe to. */
  events?: (string)[];
  /** The status of the webhook. */
  status?: "enabled" | "disabled";
};

export type UpdateWebhookResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the updated webhook. */
  id?: string;
};

export type RotateWebhookSigningSecretResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the webhook. */
  id?: string;
  /** The new secret key used to verify webhook payloads. */
  signing_secret?: string;
};

export type DeleteWebhookResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the deleted webhook. */
  id?: string;
  /** Indicates whether the webhook was successfully deleted. */
  deleted?: boolean;
};

export type ListWebhookEventsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing webhook event information. */
  data?: ({ id?: string; type?: string; created_at?: string; status?: "pending" | "attempting" | "success" | "failed" })[];
};

export type GetWebhookEventResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the webhook event. */
  id?: string;
  /** The type of the event. */
  type?: string;
  /** Timestamp indicating when the event was created. */
  created_at?: string;
  /** The delivery status of the event for this webhook. */
  status?: "pending" | "attempting" | "success" | "failed";
  /** Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed. */
  next_attempt_at?: string | null;
  /** The event payload sent to the webhook endpoint. */
  payload?: { [key: string]: unknown };
};

export type ListWebhookEventAttemptsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing webhook event attempt information. */
  data?: ({ id?: string; http_status_code?: number; response?: string; sent_at?: string })[];
};

export type ReplayWebhookEventResponse = {
  /** The type of object. */
  object?: string;
  /** The ID of the replayed webhook event. */
  id?: string;
};

export type TemplateVariable = {
  /** The ID of the template variable. */
  id?: string;
  /** The key of the variable. */
  key: string;
  /** The type of the variable. */
  type: "string" | "number" | "boolean" | "object" | "list";
  /** The fallback value of the variable. The API returns it as a string, whatever the variable type. */
  fallback_value?: string | null;
  /** Timestamp indicating when the variable was created. */
  created_at?: string;
  /** Timestamp indicating when the variable was last updated. */
  updated_at?: string | null;
};

export type TemplateVariableInput = {
  /** The key of the variable. */
  key: string;
  /** The type of the variable. */
  type: "string" | "number" | "boolean" | "object" | "list";
  /** The fallback value of the variable. */
  fallback_value?: string | number | boolean | { [key: string]: unknown } | (unknown)[];
};

export type Template = {
  /** The type of object. */
  object?: string;
  /** The ID of the template. */
  id?: string;
  /** The ID of the current version of the template. */
  current_version_id?: string;
  /** The name of the template. */
  name?: string;
  /** The alias of the template. */
  alias?: string;
  /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
  from?: string | null;
  /** Email subject. */
  subject?: string | null;
  /** Reply-to email addresses. */
  reply_to?: unknown[] | null;
  /** The HTML version of the template. */
  html?: string | null;
  /** The plain text version of the template. */
  text?: string | null;
  variables?: (TemplateVariable)[];
  /** Timestamp indicating when the template was created. */
  created_at?: string;
  /** Timestamp indicating when the template was last updated. */
  updated_at?: string | null;
  /** The publication status of the template. */
  status?: "draft" | "published";
  /** Timestamp indicating when the template was published. */
  published_at?: string | null;
  /** Indicates whether the template has unpublished versions. */
  has_unpublished_versions?: boolean;
};

export type TemplateListItem = {
  /** The ID of the template. */
  id?: string;
  /** The name of the template. */
  name?: string;
  /** The publication status of the template. */
  status?: "draft" | "published";
  /** Timestamp indicating when the template was published. */
  published_at?: string | null;
  /** Timestamp indicating when the template was created. */
  created_at?: string;
  /** Timestamp indicating when the template was last updated. */
  updated_at?: string | null;
  /** The alias of the template. */
  alias?: string;
};

export type CreateTemplateRequest = {
  /** The name of the template. */
  name: string;
  /** The alias of the template. */
  alias?: string;
  /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
  from?: string;
  /** Email subject. */
  subject?: string;
  /** Reply-to email addresses. */
  reply_to?: (string)[];
  /** The HTML version of the template. */
  html: string;
  /** The plain text version of the template. */
  text?: string;
  variables?: (TemplateVariableInput)[];
};

export type CreateTemplateResponseSuccess = {
  /** The ID of the template. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type ListTemplatesResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Array containing templates information. */
  data?: (TemplateListItem)[];
  /** Indicates if there are more templates to retrieve. */
  has_more?: boolean;
};

export type UpdateTemplateOptions = {
  /** The name of the template. */
  name?: string;
  /** The alias of the template. */
  alias?: string;
  /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
  from?: string;
  /** Email subject. */
  subject?: string;
  /** Reply-to email addresses. */
  reply_to?: (string)[];
  /** The HTML version of the template. */
  html?: string;
  /** The plain text version of the template. */
  text?: string;
  variables?: (TemplateVariableInput)[];
};

export type UpdateTemplateResponseSuccess = {
  /** The ID of the template. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type RemoveTemplateResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the template. */
  id?: string;
  /** Indicates whether the template was successfully deleted. */
  deleted?: boolean;
};

export type PublishTemplateResponseSuccess = {
  /** The ID of the template. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type DuplicateTemplateResponseSuccess = {
  /** The ID of the duplicated template. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type CreateSegmentOptions = {
  /** The name of the segment. */
  name: string;
  /** The ID of the audience this segment belongs to. */
  audience_id?: string;
  /** Filter conditions for the segment. */
  filter?: { [key: string]: unknown };
};

export type CreateSegmentResponseSuccess = {
  /** The ID of the segment. */
  id?: string;
  /** The name of the segment. */
  name?: string;
  /** The object type of the response. */
  object?: string;
};

export type GetSegmentResponseSuccess = {
  /** The ID of the segment. */
  id?: string;
  /** The object type. */
  object?: string;
  /** The name of the segment. */
  name?: string;
  /** The ID of the audience this segment belongs to. */
  audience_id?: string;
  /** Filter conditions for the segment. */
  filter?: { [key: string]: unknown };
  /** Timestamp indicating when the segment was created. */
  created_at?: string;
};

export type UpdateSegmentOptions = {
  /** The name of the segment. */
  name: string;
};

export type UpdateSegmentResponseSuccess = {
  /** The ID of the segment. */
  id?: string;
  /** The object type. */
  object?: string;
};

export type ListSegmentsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing segment information. */
  data?: ({ id?: string; name?: string; audience_id?: string; created_at?: string })[];
};

export type RemoveSegmentResponseSuccess = {
  /** The ID of the segment. */
  id?: string;
  /** The object type. */
  object?: string;
  /** Indicates whether the segment was successfully deleted. */
  deleted?: boolean;
};

export type CreateTopicOptions = {
  /** The name of the topic. Max 50 characters. */
  name: string;
  /** The default subscription status for the topic. Cannot be changed after creation. */
  default_subscription: "opt_in" | "opt_out";
  /** A description of the topic. Max 200 characters. */
  description?: string;
  /** The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts. */
  visibility?: "public" | "private";
};

export type CreateTopicResponseSuccess = {
  /** The ID of the topic. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type GetTopicResponseSuccess = {
  /** The ID of the topic. */
  id?: string;
  /** The object type. */
  object?: string;
  /** The name of the topic. */
  name?: string;
  /** A description of the topic. */
  description?: string | null;
  /** The default subscription status for the topic. */
  default_subscription?: "opt_in" | "opt_out";
  /** The visibility of the topic. */
  visibility?: "public" | "private";
  /** Timestamp indicating when the topic was created. */
  created_at?: string;
};

export type ListTopicsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing topic information. */
  data?: ({ id?: string; name?: string; description?: string | null; default_subscription?: "opt_in" | "opt_out"; visibility?: "public" | "private"; created_at?: string })[];
};

export type UpdateTopicOptions = {
  /** The name of the topic. Max 50 characters. */
  name?: string;
  /** A description of the topic. Max 200 characters. */
  description?: string;
  /** The visibility of the topic. */
  visibility?: "public" | "private";
};

export type UpdateTopicResponseSuccess = {
  /** The ID of the topic. */
  id?: string;
  /** The object type. */
  object?: string;
};

export type RemoveTopicResponseSuccess = {
  /** The ID of the topic. */
  id?: string;
  /** The object type. */
  object?: string;
  /** Indicates whether the topic was successfully deleted. */
  deleted?: boolean;
};

export type CreateContactPropertyOptions = {
  /** The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed. The keys `first_name`, `last_name`, `email`, `unsubscribed`, `created_at` and `updated_at` are reserved. */
  key: string;
  /** The property type. */
  type: "string" | "number" | "boolean";
  /** The default value to use when the property is not set for a contact. Must match the type specified in the type field. */
  fallback_value?: string | number | boolean | null;
};

export type CreateContactPropertyResponseSuccess = {
  /** The ID of the contact property. */
  id?: string;
  /** The object type of the response. */
  object?: string;
};

export type GetContactPropertyResponseSuccess = {
  /** The object type. */
  object?: string;
  /** The ID of the contact property. */
  id?: string;
  /** The property key. */
  key?: string;
  /** The property type. */
  type?: string;
  /** The default value when the property is not set for a contact. */
  fallback_value?: string | number | boolean | null;
  /** Timestamp indicating when the contact property was created. */
  created_at?: string;
};

export type ListContactPropertiesResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing contact property information. */
  data?: ({ id?: string; key?: string; type?: string; fallback_value?: string | number | boolean | null; created_at?: string })[];
};

export type UpdateContactPropertyOptions = {
  /** The default value to use when the property is not set for a contact. Must match the type of the property. Set it to `null` to remove the fallback value. */
  fallback_value?: string | number | boolean | null;
};

export type UpdateContactPropertyResponseSuccess = {
  /** The ID of the contact property. */
  id?: string;
  /** The object type. */
  object?: string;
};

export type RemoveContactPropertyResponseSuccess = {
  /** The ID of the contact property. */
  id?: string;
  /** The object type. */
  object?: string;
  /** Indicates whether the contact property was successfully deleted. */
  deleted?: boolean;
};

export type AddContactToSegmentResponseSuccess = {
  /** The ID of the contact. */
  id?: string;
  /** The ID of the segment. */
  audienceId?: string;
};

export type ListContactSegmentsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing segment information for this contact. */
  data?: ({ id?: string; name?: string; created_at?: string })[];
};

export type RemoveContactFromSegmentResponseSuccess = {
  /** The object type. */
  object?: string;
  /** The ID of the contact. */
  id?: string;
  /** The ID of the segment. */
  audienceId?: string;
  /** Indicates whether the contact was successfully removed from the segment. */
  deleted?: boolean;
};

export type GetContactTopicsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing topic subscriptions for this contact. */
  data?: ({ id?: string; name?: string; description?: string | null; subscription?: "opt_in" | "opt_out"; created_at?: string })[];
};

/** The topic subscriptions to update for the contact. */
export type UpdateContactTopicsOptions = ({ id: string; subscription: "opt_in" | "opt_out" })[];

export type UpdateContactTopicsResponseSuccess = {
  /** The object type. */
  object?: string;
  /** The ID of the contact. */
  id?: string;
};

export type LogSummary = {
  /** The log ID. */
  id?: string;
  /** The date the log was created. */
  created_at?: string;
  /** The API endpoint that was called. */
  endpoint?: string;
  /** The HTTP method used. */
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "OPTIONS";
  /** The HTTP status code of the response. */
  response_status?: number;
  /** The user agent of the request. */
  user_agent?: string | null;
};

export type Log = {
  /** Type of the response object. */
  object?: string;
  /** The log ID. */
  id?: string;
  /** The date the log was created. */
  created_at?: string;
  /** The API endpoint that was called. */
  endpoint?: string;
  /** The HTTP method used. */
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "OPTIONS";
  /** The HTTP status code of the response. */
  response_status?: number;
  /** The user agent of the request. */
  user_agent?: string | null;
  /** The request body sent to the API. */
  request_body?: { [key: string]: unknown } | null;
  /** The response body returned by the API. */
  response_body?: { [key: string]: unknown } | null;
};

export type ListLogsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing log information. */
  data?: (LogSummary)[];
};

/** A step in an automation workflow. The `config` object varies based on the step `type`. `send_email` and `contact_update` steps have their own schemas; the other step types share `AutomationGenericStep`. */
export type AutomationStep = AutomationSendEmailStep | AutomationContactUpdateStep | AutomationGenericStep;

/** A step that sends an email from a template. */
export type AutomationSendEmailStep = {
  /** A unique key for this step within the automation graph. */
  key: string;
  /** The type of automation step. */
  type: "send_email";
  config: AutomationSendEmailStepConfig;
};

/** A step that updates the contact the automation is running for. */
export type AutomationContactUpdateStep = {
  /** A unique key for this step within the automation graph. */
  key: string;
  /** The type of automation step. */
  type: "contact_update";
  config: AutomationContactUpdateStepConfig;
};

/** A `trigger`, `delay`, `wait_for_event`, `condition`, `contact_delete`, `add_to_segment`, `skip_repeats` or `topic_update` step. */
export type AutomationGenericStep = {
  /** A unique key for this step within the automation graph. */
  key: string;
  /** The type of automation step. */
  type: "trigger" | "delay" | "wait_for_event" | "condition" | "contact_delete" | "add_to_segment" | "skip_repeats" | "topic_update";
  /** Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }` - **skip_repeats**: `{ skip: "always" }` or `{ skip: "for", duration: string }` — lets each contact through the step only once. With `always`, the block lasts until the contact stops reaching the step for 180 days (each blocked arrival renews it). With `for`, the contact is let through once per `duration`, a human-readable duration (e.g. `"7 days"`) between 1 hour and 90 days. No other fields are accepted. Teams without access to this step type get a 422 `validation_error`. - **topic_update**: `{ topic_id: string, subscription: "opt_in" | "opt_out" }` opts the run's contact in or out of one topic. Opting in does not clear a global unsubscribe, and opting out of every topic does not set one. The subscription is saved before the next step, so a later `send_email` step on that topic uses it. A missing or deleted topic is rejected with a 422 when the automation is saved.  */
  config: { [key: string]: unknown };
};

/** A path to data that the automation reads when the step runs. Use it in place of a fixed value. `event.<field>` reads a field of the event that triggered the automation: an event sent with `payload: { "firstName": "Ana" }` is read as `event.firstName`, not `event.payload.firstName` or `payload.firstName`. `contact.<field>` reads a field of the contact, for example `contact.first_name`. `wait_events.<event name>.<field>` reads a field of an event received by a `wait_for_event` step, for example `wait_events.order.paid.amount` for the event `order.paid`. A path that does not start with `event.`, `contact.` or `wait_events.` (for example `firstName` or `payload.firstName`) is rejected with a 422. No other keys are allowed next to `var`; `{ "var": "event.firstName", "fallback": "there" }` is also rejected with a 422. */
export type VariableRef = {
  /** The path to the data, starting with `event.`, `contact.` or `wait_events.`. */
  var: string;
};

/** The value of one template variable in a `send_email` step. The key in `variables` is the name of the template variable; the value says where its data comes from. To read the value from data when the step runs, pass `{ "var": "<path>" }`, where the path starts with `event.`, `contact.` or `wait_events.` (see `VariableRef`). `var` is a path to data, not the name of the template variable and not a fixed value. To send a fixed value, pass it directly, for example `"plan": "pro"`. Any other object with a `var` key is rejected with a 422. To use a fallback, set it on the template variable, not here. A `{ "var": ... }` nested inside a fixed object or array is not resolved; it is sent as is. */
export type TemplateVariableValue = string | number | boolean | VariableRef | { [key: string]: string | number | boolean | undefined } | (string | number | boolean | { [key: string]: string | number | boolean | undefined })[];

/** Configuration for a `send_email` step. */
export type AutomationSendEmailStepConfig = {
  template: { id: string; variables?: { [key: string]: TemplateVariableValue | undefined } };
  /** The email subject. */
  subject?: string;
  /** The sender email address. */
  from?: string;
  /** The reply-to email address. */
  reply_to?: string;
  /** The ID of the topic the email belongs to. */
  topic_id?: string;
};

/** Configuration for a `contact_update` step. Each field takes a fixed value or a `VariableRef` (`{ "var": "<path>" }` with a path that starts with `event.`, `contact.` or `wait_events.`). */
export type AutomationContactUpdateStepConfig = {
  /** The contact's first name. */
  first_name?: string | null | VariableRef;
  /** The contact's last name. */
  last_name?: string | null | VariableRef;
  /** Whether the contact is unsubscribed from all broadcasts. */
  unsubscribed?: boolean | VariableRef;
  /** Contact property values, keyed by property key. */
  properties?: { [key: string]: string | number | boolean | null | VariableRef | undefined };
};

/** A step as returned when retrieving an automation. */
export type AutomationStepResponse = {
  /** The unique key of this step within the automation graph. */
  key?: string;
  /** The type of automation step. */
  type?: "trigger" | "send_email" | "delay" | "wait_for_event" | "condition" | "contact_update" | "contact_delete" | "add_to_segment" | "skip_repeats" | "topic_update";
  /** Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration. For `skip_repeats` steps, config contains `{ skip: "always" }` or `{ skip: "for", duration: string }` where `duration` is a human-readable duration (e.g. `"7 days"`). For `topic_update` steps, config contains `{ topic_id: string, subscription: "opt_in" | "opt_out" }`, which opts the run's contact in or out of one topic. Opting in does not clear a global unsubscribe, and opting out of every topic does not set one. The subscription is saved before the next step, so a later `send_email` step on that topic uses it. A missing or deleted topic is rejected with a 422 when the automation is saved.  */
  config?: { [key: string]: unknown };
};

/** A connection between two steps in the automation graph. */
export type AutomationConnection = {
  /** The `key` of the source step. */
  from: string;
  /** The `key` of the target step. */
  to: string;
  /** The type of connection. Defaults to `default`. */
  type?: "default" | "condition_met" | "condition_not_met" | "timeout" | "event_received";
};

export type CreateAutomationRequest = {
  /** The name of the automation. */
  name: string;
  /** The initial status of the automation. Defaults to `disabled`. */
  status?: "enabled" | "disabled";
  /** The steps that compose the automation workflow. Must include at least one `trigger` step. */
  steps: (AutomationStep)[];
  /** The connections between steps in the automation graph. */
  connections: (AutomationConnection)[];
};

export type CreateAutomationResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the created automation. */
  id?: string;
};

export type Automation = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the automation. */
  id?: string;
  /** The name of the automation. */
  name?: string;
  /** The current status of the automation.  - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.  */
  status?: "enabled" | "disabled" | "draining";
  /** The date and time the automation was created. */
  created_at?: string;
  /** The date and time the automation was last updated. */
  updated_at?: string | null;
  /** The steps in the active version of the automation. */
  steps?: (AutomationStepResponse)[];
  /** The connections between steps in the active version of the automation. */
  connections?: (AutomationConnection)[];
};

export type AutomationListItem = {
  /** The ID of the automation. */
  id?: string;
  /** The name of the automation. */
  name?: string;
  /** The current status of the automation.  - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.  */
  status?: "enabled" | "disabled" | "draining";
  /** The date and time the automation was created. */
  created_at?: string;
  /** The date and time the automation was last updated. */
  updated_at?: string | null;
};

export type ListAutomationsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array of automations. */
  data?: (AutomationListItem)[];
};

/** At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together. Sending `steps` and `connections` replaces the workflow, including any unpublished draft. */
export type PatchAutomationRequest = {
  /** The name of the automation. */
  name?: string;
  /** The status of the automation. Setting `enabled` on a `disabled` or `draining` automation checks and publishes its latest workflow, including any unpublished draft, then turns it on. Setting `enabled` on an automation that is already `enabled` with a published workflow changes nothing, and an unpublished draft stays unpublished. */
  status?: "enabled" | "disabled";
  /** The steps that compose the automation workflow. Must be provided together with `connections`. */
  steps?: (AutomationStep)[];
  /** The connections between steps in the automation graph. Must be provided together with `steps`. */
  connections?: (AutomationConnection)[];
};

export type PatchAutomationResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the updated automation. */
  id?: string;
};

export type DeleteAutomationResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the deleted automation. */
  id?: string;
  /** Indicates whether the automation was successfully deleted. */
  deleted?: boolean;
};

export type DuplicateAutomationResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the duplicated automation. */
  id?: string;
};

export type StopAutomationRequest = {
  /** How to handle runs in progress.  - `false`: the automation becomes `disabled`. Runs in progress and runs waiting on the plan's automation run limit are cancelled. - `true`: no new runs start and runs in progress finish. The automation becomes `draining`, then `disabled` when its last run ends. If no run is in progress, it becomes `disabled` right away.  */
  drain?: boolean;
};

export type StopAutomationResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the stopped automation. */
  id?: string;
  /** The status of the automation after stopping.  - `disabled`: the automation is off and no runs are in progress. - `draining`: `drain` was `true` and runs are still in progress. No new runs start, and the automation becomes `disabled` when its last run ends.  */
  status?: "disabled" | "draining";
};

export type CancelAutomationRunResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the cancelled automation run. */
  id?: string;
  /** The status of the automation run after cancelling. */
  status?: string;
};

export type RetryAutomationRunResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the retried run. A failed run is retried as a new run with a new ID. A run stopped by the automation run limit resumes and keeps its ID. */
  id?: string;
};

/** A step execution within an automation run. */
export type AutomationRunStep = {
  /** The key of the automation step. */
  key?: string;
  /** The type of automation step. */
  type?: "trigger" | "send_email" | "delay" | "wait_for_event" | "condition" | "contact_update" | "contact_delete" | "add_to_segment" | "skip_repeats" | "topic_update";
  /** The execution status of this step. */
  status?: string;
  /** The date and time the step started executing. */
  started_at?: string | null;
  /** The date and time the step completed executing. */
  completed_at?: string | null;
  /** The output produced by the step, if any. When a `skip_repeats` step stops a run, the step's status is `skipped` and its output is `{ skipped: true, reason: "skip_repeats", blocking_run_id: string, contact_id?: string }`, where `blocking_run_id` is the ID of the earlier run that let the contact through. A completed `topic_update` step has `{ contact_id: string, topic_id: string, subscription: "opt_in" | "opt_out", changed: boolean }`. `changed` is false when the contact's subscription already matched. A `topic_update` step does not skip the run, except for the existing `contact_deleted` reason. */
  output?: { [key: string]: unknown } | null;
  /** The error produced by the step, if any. */
  error?: { [key: string]: unknown } | null;
  /** The date and time the step record was created. */
  created_at?: string;
};

export type AutomationRun = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the automation run. */
  id?: string;
  /** The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own. */
  status?: "running" | "completed" | "failed" | "cancelled" | "quota_exceeded" | "skipped";
  /** The reason behind the run's status, for example `missing_variable` for a `failed` run. A `skipped` run has the reason `contact_deleted` or `skip_repeats`. Only present on `failed` and `skipped` runs. */
  status_reason?: string;
  /** The date and time the run started. */
  started_at?: string | null;
  /** The date and time the run completed. */
  completed_at?: string | null;
  /** The date and time the run was created. */
  created_at?: string;
  /** The steps executed in this run, sorted in graph order. */
  steps?: (AutomationRunStep)[];
};

export type AutomationRunListItem = {
  /** The ID of the automation run. */
  id?: string;
  /** The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own. */
  status?: "running" | "completed" | "failed" | "cancelled" | "quota_exceeded" | "skipped";
  /** The reason behind the run's status, for example `missing_variable` for a `failed` run. A `skipped` run has the reason `contact_deleted` or `skip_repeats`. Only present on `failed` and `skipped` runs. */
  status_reason?: string;
  /** The date and time the run started. */
  started_at?: string | null;
  /** The date and time the run completed. */
  completed_at?: string | null;
  /** The date and time the run was created. */
  created_at?: string;
};

export type ListAutomationRunsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array of automation runs. */
  data?: (AutomationRunListItem)[];
};

export type Event = {
  /** Type of the response object. */
  object?: string;
  /** The event ID. */
  id?: string;
  /** The event name. */
  name?: string;
  /** A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`. */
  schema?: { [key: string]: unknown } | null;
  /** The date and time the event was created. */
  created_at?: string;
  /** The date and time the event was last updated. */
  updated_at?: string | null;
};

export type EventSummary = {
  /** The event ID. */
  id?: string;
  /** The event name. */
  name?: string;
  /** A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`. */
  schema?: { [key: string]: unknown } | null;
  /** The date and time the event was created. */
  created_at?: string;
  /** The date and time the event was last updated. */
  updated_at?: string | null;
};

export type CreateEventRequest = {
  /** The name of the event. Cannot start with the reserved `resend:` prefix. */
  name: string;
  /** An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`. */
  schema?: { [key: string]: unknown } | null;
};

export type CreateEventResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the created event. */
  id?: string;
};

export type ListEventsResponse = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing event information. */
  data?: (EventSummary)[];
};

export type UpdateEventRequest = {
  /** A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`. */
  schema: { [key: string]: unknown } | null;
};

export type UpdateEventResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the updated event. */
  id?: string;
};

export type RemoveEventResponse = {
  /** Type of the response object. */
  object?: string;
  /** The ID of the deleted event. */
  id?: string;
  /** Indicates whether the event was deleted. */
  deleted?: boolean;
};

export type SendEventRequest = {
  /** The name of the event to send. */
  event: string;
  /** The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided. */
  contact_id?: string;
  /** The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided. */
  email?: string;
  /** An optional payload of key/value pairs to include with the event. */
  payload?: { [key: string]: unknown };
};

export type SendEventResponse = {
  /** Type of the response object. */
  object?: string;
  /** The name of the event that was sent. */
  event?: string;
};

export type CreateSuppressionOptions = {
  /** Email address to suppress. */
  email: string;
};

export type CreateSuppressionResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the created suppression. */
  id?: string;
};

export type BatchAddSuppressionsOptions = {
  /** Email addresses to suppress. */
  emails: (string)[];
};

export type BatchAddSuppressionsResponseSuccess = {
  /** Array containing the created suppressions. */
  data?: ({ object?: string; id?: string })[];
};

/** Provide either `emails` or `ids`, but not both. */
export type BatchRemoveSuppressionsOptions = {
  /** Email addresses to remove from the suppression list. */
  emails?: (string)[];
  /** Suppression IDs to remove from the suppression list. */
  ids?: (string)[];
};

export type BatchRemoveSuppressionsResponseSuccess = {
  /** Array containing the removed suppressions. */
  data?: ({ object?: string; id?: string; deleted?: boolean })[];
};

export type RemoveSuppressionResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the removed suppression. */
  id?: string;
  /** Indicates whether the suppression was successfully deleted. */
  deleted?: boolean;
};

export type GetSuppressionResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Unique identifier for the suppression. */
  id?: string;
  /** Email address that is suppressed. */
  email?: string;
  /** Origin of the suppression. */
  origin?: "bounce" | "complaint" | "manual";
  /** Identifier of the event that caused the suppression, such as the email that bounced or complained. */
  source_id?: string | null;
  /** Timestamp indicating when the suppression was created. */
  created_at?: string;
};

export type ListSuppressionsResponseSuccess = {
  /** Type of the response object. */
  object?: string;
  /** Indicates if there are more results available. */
  has_more?: boolean;
  /** Array containing suppression information. */
  data?: ({ id?: string; email?: string; origin?: "bounce" | "complaint" | "manual"; source_id?: string | null; created_at?: string })[];
};

export type Inbox = {
  /** The object type. Always `inbox`. */
  object: string;
  /** The ID of the inbox. */
  id: string;
  /** Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address. */
  name: string;
  /** The address of the inbox. */
  email_address: string;
  /** The ID of the domain that owns the address. */
  domain_id: string;
  /** The address to forward mail to when forwarding is enabled. `null` otherwise. */
  receiving_address: string | null;
  /** The name recipients see when mail is sent from this inbox. `null` when not set. */
  from_name: string | null;
  /** The number of unread threads in the Inbox folder. */
  unread: number;
  /** The number of unsent drafts. */
  drafts: number;
  /** ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email. */
  last_received: string | null;
  /** ISO 8601 timestamp when the inbox was created. */
  created_at: string;
  /** ISO 8601 timestamp when the inbox was last updated. */
  updated_at: string;
};

export type CreateInboxOptions = {
  /** The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row. */
  email_address: string;
  /** Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`. */
  name?: string;
  /** The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset. */
  from_name?: string;
  /** When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`. */
  forwarding?: boolean;
};

export type CreateInboxResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The ID of the inbox. */
  id: string;
};

export type GetInboxResponseSuccess = Inbox;

export type ListInboxesResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** Indicates if there are more results available. */
  has_more: boolean;
  /** Array containing inbox information. */
  data: ({ id: string; name: string | null; email_address: string; from_name: string | null; unread: number; last_received: string | null; created_at: string; updated_at: string })[];
};

/** Provide at least one of `name` or `from_name`. */
export type UpdateInboxOptions = {
  /** New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming. */
  name?: string;
  /** The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it. */
  from_name?: string;
};

export type UpdateInboxResponseSuccess = {
  /** The object type. */
  object: string;
  /** The ID of the inbox. */
  id: string;
};

export type RemoveInboxResponseSuccess = {
  /** The object type. */
  object: string;
  /** The ID of the inbox. */
  id: string;
  /** Indicates whether the inbox was successfully deleted. */
  deleted: boolean;
};

export type InboxAgent = {
  /** The object type. Always `inbox_agent`. */
  object: string;
  /** Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set. */
  instructions: string | null;
  /** The tone the agent writes in. Null when no tone is set. */
  tone: "concise_professional" | "concise_casual" | "expanded_professional" | "expanded_casual" | null;
  /** The actions the agent can take, in the order of the enum. Empty when no actions are enabled. */
  actions: ("draft_reply" | "forward_thread" | "add_labels" | "assign_thread" | "mark_as_spam" | "archive" | "move_to_trash")[];
};

export type GetInboxAgentResponseSuccess = InboxAgent;

/** At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value. */
export type UpdateInboxAgentOptions = {
  /** Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions. */
  instructions?: string | null;
  /** The tone the agent writes in. Send null to clear the tone. */
  tone?: "concise_professional" | "concise_casual" | "expanded_professional" | "expanded_casual" | null;
  /** The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`. */
  actions?: ("draft_reply" | "forward_thread" | "add_labels" | "assign_thread" | "mark_as_spam" | "archive" | "move_to_trash")[];
};

export type UpdateInboxAgentResponseSuccess = {
  /** The object type. Always `inbox_agent`. */
  object: string;
  /** The ID of the inbox agent. */
  id: string;
};

export type InboxLabel = {
  /** The ID of the label. */
  id: string;
  /** The name of the label. */
  name: string;
  /** The color of the label, as a `#RRGGBB` hex color in uppercase. */
  color: string;
  /** Timestamp when the label was created. */
  created_at: string;
};

export type ListInboxLabelsResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The labels on the inbox, oldest first. */
  data: (InboxLabel)[];
};

export type CreateInboxLabelOptions = {
  /** The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case. */
  name: string;
  /** The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used. */
  color?: string;
};

export type CreateInboxLabelResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The ID of the label. */
  id: string;
};

export type UpdateInboxLabelOptions = {
  /** A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case. */
  name?: string;
  /** A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase. */
  color?: string;
};

export type UpdateInboxLabelResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The ID of the updated label. */
  id: string;
};

export type RemoveInboxLabelResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The ID of the removed label. */
  id: string;
  /** Indicates whether the label was deleted. */
  deleted: boolean;
};

export type InboxThreadLabel = {
  /** The ID of the label. */
  id: string;
  /** The name of the label. */
  name: string;
  /** The color of the label, as a `#RRGGBB` hex color in uppercase. */
  color: string;
};

/** A thread as it appears in the list of an inbox's threads. */
export type InboxThread = {
  /** The ID of the thread. */
  id: string;
  /** The subject of the thread. */
  subject: string | null;
  /** The sender email address. Can include the display name. */
  from: string | null;
  /** The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header. */
  to: (string)[];
  /** The CC recipients of the most recent email. */
  cc: (string)[];
  /** The BCC recipients of the most recent email. Always empty for a received email. */
  bcc: (string)[];
  /** The labels attached to the thread. */
  labels: (InboxThreadLabel)[];
  /** The number of emails in the thread. */
  email_count: number;
  /** Whether the most recent email in the thread has an attachment. */
  has_attachment: boolean;
  /** Whether the thread has an unsent draft. */
  has_draft: boolean;
  /** True only when every email in the thread is read. */
  read: boolean;
  /** Timestamp when the thread was last active. */
  received_at: string;
  /** The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically. */
  folder: "inbox" | "archive" | "spam" | "sent" | "trash";
};

export type InboxThreadSearchResult = InboxThread & { matched_email_id: string | null };

/** The summary of a single thread. */
export type InboxThreadSummary = {
  /** The object type. */
  object: string;
  /** The ID of the thread. */
  id: string;
  /** The subject of the thread. */
  subject: string | null;
  /** The folder the thread is in. */
  folder: "inbox" | "archive" | "spam" | "sent" | "trash";
  /** The labels attached to the thread. */
  labels: (InboxThreadLabel)[];
  /** True only when every email in the thread is read. */
  read: boolean;
};

export type ListInboxThreadsResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** Indicates if there are more results available. */
  has_more: boolean;
  /** The matching threads, most recently active first. */
  data: (InboxThread)[];
};

export type SearchInboxThreadsResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** Indicates if there are more results available. */
  has_more: boolean;
  /** The matching threads, most recently active first. */
  data: (InboxThreadSearchResult)[];
};

export type GetInboxThreadResponseSuccess = InboxThreadSummary;

/** At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels. */
export type UpdateInboxThreadOptions = {
  /** Marks every email in the thread read or unread. */
  read?: boolean;
  /** Moves the thread to this folder. `sent` is assigned automatically and cannot be set. */
  folder?: "inbox" | "archive" | "spam" | "trash";
};

export type UpdateInboxThreadResponseSuccess = InboxThreadSummary;

export type AddInboxThreadLabelsOptions = {
  /** The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox. */
  labels: (string)[];
};

export type SetInboxThreadLabelsOptions = {
  /** The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread. */
  labels: (string)[];
};

export type InboxThreadLabelList = {
  /** Type of the response object. */
  object: string;
  /** Every label on the thread after the change. */
  data: (InboxThreadLabel)[];
};

export type AddInboxThreadLabelsResponseSuccess = InboxThreadLabelList;

export type SetInboxThreadLabelsResponseSuccess = InboxThreadLabelList;

export type RemoveInboxThreadLabelResponseSuccess = InboxThreadLabelList;

export type RemoveInboxThreadResponseSuccess = {
  /** The object type. */
  object: string;
  /** The ID of the thread. */
  id: string;
  /** True when this call moved the thread to `trash`. False when the thread was already there. */
  deleted: boolean;
};

export type InboxThreadEmailAttachment = {
  /** The ID of the attachment. */
  id: string;
  /** The filename of the attachment. */
  filename: string | null;
  /** The size of the attachment in bytes. */
  size: number | null;
};

export type InboxThreadEmail = {
  /** The ID of the message. */
  id: string;
  /** Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender. */
  direction: "inbound" | "outbound";
  /** Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>". */
  from: string;
  /** The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header. */
  to: (string)[];
  /** The CC recipients of the message. */
  cc: (string)[];
  /** The BCC recipients of the message. Always empty for a received message. */
  bcc: (string)[];
  /** The Reply-To addresses of the message. */
  reply_to: (string)[];
  /** The subject of the message. */
  subject: string | null;
  /** The Message-ID header of the message. */
  message_id: string | null;
  /** The HTML body. */
  html: string | null;
  /** The plain-text body. */
  text: string | null;
  /** The attachments of the message. */
  attachments: (InboxThreadEmailAttachment)[];
  /** Whether the message has been read. */
  read: boolean;
  /** Timestamp when the inbox received the message, or when the inbox sent it. */
  received_at: string;
};

export type ListInboxThreadEmailsResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** Indicates if there are more results available. */
  has_more: boolean;
  /** The messages of the thread on this page, oldest first. */
  data: (InboxThreadEmail)[];
};

export type GetInboxThreadEmailResponseSuccess = InboxThreadEmail;

/** At least one of `html` or `text` must contain more than whitespace. */
export type ReplyInboxThreadEmailOptions = {
  /** CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  cc?: string | (string)[] | null;
  /** BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  bcc?: string | (string)[] | null;
  /** The HTML body of the reply. */
  html?: string;
  /** The plain-text body of the reply. */
  text?: string;
  /** The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it. */
  subject?: string;
  /** Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed. */
  reply_all?: boolean;
  /** Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request. */
  attachments?: unknown[] | null;
  /** Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers. */
  headers?: { [key: string]: unknown } | null;
};

export type ReplyInboxThreadEmailResponseSuccess = {
  /** The ID of the sent email. Use it with the emails endpoints. */
  id: string;
};

export type ForwardInboxThreadEmailOptions = {
  /** Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  to: string | (string)[];
  /** CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  cc?: string | (string)[] | null;
  /** BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  bcc?: string | (string)[] | null;
  /** An HTML note sent above the quoted original. */
  html?: string;
  /** A plain-text note sent above the quoted original. */
  text?: string;
  /** The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it. */
  subject?: string;
  /** Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request. */
  attachments?: unknown[] | null;
  /** Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers. */
  headers?: { [key: string]: unknown } | null;
};

export type ForwardInboxThreadEmailResponseSuccess = {
  /** The ID of the sent email. Use it with the emails endpoints. */
  id: string;
};

/** A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored. */
export type InboxDraftAttachmentInput = {
  /** The content of the file, encoded in base64. It cannot be empty. Required without `path`. */
  content?: string;
  /** A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together. */
  path?: string;
  /** The filename of the attachment. A blocked file type returns a 422. */
  filename: string;
  /** The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file. */
  content_type?: string;
};

/** A file stored on a draft. */
export type InboxDraftAttachment = {
  /** The ID of the attachment. */
  id: string;
  /** The filename of the attachment. */
  filename: string;
  /** The MIME type of the attachment. */
  content_type: string;
  /** The size of the attachment in bytes. */
  size: number;
};

export type InboxDraft = {
  /** The object type. */
  object: string;
  /** The ID of the draft. */
  id: string;
  /** `reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread. */
  type: "standalone" | "reply";
  /** The recipients. `null` or empty when no recipients are set. */
  to: unknown[] | null;
  /** The CC recipients. */
  cc: (string)[];
  /** The BCC recipients. */
  bcc: (string)[];
  /** The subject. */
  subject: string | null;
  /** The HTML body. */
  html: string | null;
  /** The plain text body. A reply draft created without a body has an empty string. */
  text: string | null;
  /** The Thread ID when the draft is a reply. `null` otherwise. */
  thread_id: string | null;
  /** The Email ID the draft replies to. `null` otherwise. */
  reply_to_email_id: string | null;
  /** The ID of the outbound email queued when the draft was sent. `null` until the draft is sent. */
  email_id: string | null;
  /** Timestamp when the draft was created. */
  created_at: string;
  /** Timestamp when the draft was last saved. */
  updated_at: string;
  /** The files stored on the draft. */
  attachments: (InboxDraftAttachment)[];
};

export type InboxDraftListItem = {
  /** The ID of the draft. */
  id: string;
  /** `reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread. */
  type: "standalone" | "reply";
  /** The recipients. `null` or empty when no recipients are set. */
  to: unknown[] | null;
  /** The CC recipients. */
  cc: (string)[];
  /** The BCC recipients. */
  bcc: (string)[];
  /** The subject. */
  subject: string | null;
  /** A short preview of the body. */
  snippet: string | null;
  /** The Thread ID when the draft is a reply. `null` otherwise. */
  thread_id: string | null;
  /** The Email ID the draft replies to. `null` otherwise. */
  reply_to_email_id: string | null;
  /** Timestamp when the draft was last saved. */
  updated_at: string;
  /** The files stored on the draft. */
  attachments: (InboxDraftAttachment)[];
};

export type ListInboxDraftsResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** Indicates if there are more results available. */
  has_more: boolean;
  /** The unsent drafts on this page, most recently updated first. */
  data: (InboxDraftListItem)[];
};

/** At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all. */
export type CreateInboxDraftOptions = {
  /** The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  to?: string | (string)[] | null;
  /** The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  cc?: string | (string)[] | null;
  /** The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  bcc?: string | (string)[] | null;
  /** The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected. */
  subject?: string | null;
  /** The HTML body. */
  html?: string | null;
  /** The plain text body. */
  text?: string | null;
  /** Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. */
  attachments?: unknown[] | null;
  /** The Thread ID to reply in. Must be sent with `reply_to_email_id`. */
  thread_id?: string;
  /** The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`. */
  reply_to_email_id?: string;
};

export type CreateInboxDraftResponseSuccess = {
  /** Type of the response object. */
  object: string;
  /** The ID of the draft. */
  id: string;
};

export type GetInboxDraftResponseSuccess = InboxDraft;

/** Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50. */
export type UpdateInboxDraftOptions = {
  /** The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  to?: string | (string)[] | null;
  /** The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  cc?: string | (string)[] | null;
  /** The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
  bcc?: string | (string)[] | null;
  /** The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear. */
  subject?: string | null;
  /** The HTML body. Pass `null` to clear. */
  html?: string | null;
  /** The plain text body. Pass `null` to clear. */
  text?: string | null;
  /** Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all. */
  attachments?: unknown[] | null;
};

export type UpdateInboxDraftResponseSuccess = {
  /** The object type. Always `inbox_draft`. */
  object: string;
  /** The ID of the draft. */
  id: string;
};

export type RemoveInboxDraftResponseSuccess = {
  /** The object type. */
  object: string;
  /** The ID of the draft. */
  id: string;
  /** Indicates whether the draft was successfully deleted. */
  deleted: true;
};

export type SendInboxDraftOptions = {
  /** Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers. */
  headers?: { [key: string]: unknown } | null;
};

export type SendInboxDraftResponseSuccess = {
  /** The ID of the sent email. Use it with the emails endpoints. */
  id: string;
};
