import type { AdvancedStatsClicks, AdvancedStatsClicksOpens, AdvancedStatsMailboxProvider, AdvancedStatsOpens, AllSegmentsResponse, ApiKeyNameId, ApiKeyNameIdScopes, AuthenticationDomain, AutomationsLinkStatsResponse, AutomationsResponse, BlocksResponse, BounceResponse, CampaignResponse, CategoryStats, CcBccEmailObject, ClickTracking, ContactDetails2, ContactDetails3, ContactExport, ContactImport, ContactRequest, ContactdbCustomFieldWithId, ContactdbList, ContactdbRecipient, ContactdbRecipientCount, ContactdbRecipientResponse, ContactdbSegments, ContactdbSegmentsConditions, ContactdbSegmentsWithId, CustomFieldDefinitionsResponse, DesignOutput, DesignOutputSummary, DomainAuthentication200Response, DomainAuthenticationDomainSpf, EmailActivityResponseCommonFields, EnforcedTlsRequestResponse, EventWebhookResponse, FromEmailObject, FullSegment, GlobalErrorResponseSchema, GoogleAnalyticsSettings, InvalidEmail, IpAccessResponse, IpPoolResponse, IpWarmupResponse, LinkBranding200Response, List, MailBatchId, MailSettingsAddressWhitelabel, MailSettingsBouncePurge, MailSettingsFooter, MailSettingsForwardBounce, MailSettingsForwardSpam, MailSettingsTemplate, Metadata, Metadata2, Monitor, ParseSetting, PartnerSettingsNewRelic, ReplyToEmailObject, ReservedFieldDefinitionsResponse, ReverseDns, SegmentResponse, SegmentSummary, Selfmetadata, SenderId, SinglesendResponse, SinglesendResponseShort, SinglesendSchedule, SinglesendsLinkStatsResponse, SinglesendsResponse, SpamReportsResponse, SsoCertificateBody, SsoIntegration, SsoTeammateResponse, SsoTeammatesPatchResponse, StatsAdvancedGlobalStats, SubscriptionTrackingSettings, Subuser, SubuserPost, SubuserStats, SuppressionGroup, SuppressionGroupRequestBase, ToEmailArray, TransactionalTemplate, TransactionalTemplateVersionOutput, TransactionalTemplatesTemplateLean, UserProfile, UserScheduledSendStatus, VerifiedSenderResponseSchema } from "./schemas.js";

export type SendgridClient = {
  /**
   * **This endpoint allows you to retrieve a list of all of the IP addresses that recently attempted to access your account either through the User Interface or the API.**
   */
  getAccessSettingsActivity: (input: {
    /** Limits the number of IPs to return. */
    limit?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result: ({ allowed: boolean; auth_method: string; first_at: number; ip: string; last_at: number; location: string })[] }>;

  /**
   * **This endpoint allows you to retrieve a list of IP addresses that are currently allowed to access your account.**  Each IP address returned to you will have `created_at` and `updated_at` dates. Each IP will also be associated with an `id` that can be used to remove the address from your allow list.
   */
  getAccessSettingsWhitelist: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<IpAccessResponse>;

  /**
   * **This endpoint allows you to add one or more allowed IP addresses.**  To allow one or more IP addresses, pass them to this endpoint in an array. Once an IP address is added to your allow list, it will be assigned an `id` that can be used to remove the address. You can retrieve the ID associated with an IP using the "Retrieve a list of currently allowed IPs" endpoint.
   */
  postAccessSettingsWhitelist: (input: {
    /** An array containing the IP(s) you want to allow. */
    ips: ({ ip: string })[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<IpAccessResponse>;

  /**
   * **This endpoint allows you to remove one or more IP addresses from your list of allowed addresses.**  To remove one or more IP addresses, pass this endpoint an array containing the ID(s) associated with the IP(s) you intend to remove. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.  It is possible to remove your own IP address, which will block access to your account. You will need to submit a [support ticket](https://sendgrid.com/docs/ui/account-and-settings/support/) if this happens. For this reason, it is important to double check that you are removing only the IPs you intend to remove when using this endpoint.
   */
  deleteAccessSettingsWhitelist: (input: {
    /** An array of the IDs of the IP address that you want to remove from your allow list. */
    ids?: (number)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retreive a specific IP address that has been allowed to access your account.**  You must include the ID for the specific IP address you want to retrieve in your call. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a  list of currently allowed IPs" endpoint.
   */
  getAccessSettingsWhitelistRuleId: (input: {
    /** The ID of the allowed IP address that you want to retrieve. */
    rule_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<IpAccessResponse>;

  /**
   * **This endpoint allows you to remove a specific IP address from your list of allowed addresses.**  When removing a specific IP address from your list, you must include the ID in your call.  You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.
   */
  deleteAccessSettingsWhitelistRuleId: (input: {
    /** The ID of the allowed IP address that you want to retrieve. */
    rule_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve all of your alerts.**  Alerts allow you to specify an email address to receive notifications regarding your email usage or statistics.  * Usage alerts allow you to set the threshold at which an alert will be sent. * Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".  For more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).
   */
  getAlerts: (input?: {
    Authorization?: string;
    "on-behalf-of"?: string;
  } | { headers?: { Authorization?: string; "on-behalf-of"?: string } }, options?: { headers?: { Authorization?: string; "on-behalf-of"?: string } }) => Promise<({ created_at: number; email_to: string; frequency?: string; id: number; percentage?: number; type: "usage_limit" | "stats_notification"; updated_at?: number })[]>;

  /**
   * **This endpoint allows you to create a new alert.**  Alerts allow you to specify an email address to receive notifications regarding your email usage or statistics. There are two types of alerts that can be created with this endpoint:  * `usage_limit` allows you to set the threshold at which an alert will be sent. * `stats_notification` allows you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".  For more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).
   */
  postAlerts: (input: {
    /** The email address the alert will be sent to. Example: test@example.com */
    email_to: string | null;
    /** Required for stats_notification. How frequently the alert will be sent. Example: daily */
    frequency?: string;
    /** Required for usage_alert. When this usage threshold is reached, the alert will be sent. Example: 90 */
    percentage?: number;
    /** The type of alert you want to create. Can be either usage_limit or stats_notification. Example: usage_limit */
    type: "stats_notification" | "usage_limit";
    Authorization?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { Authorization?: string; "on-behalf-of"?: string } }) => Promise<{ created_at: number; email_to: string; frequency?: string; id: number; percentage?: number; type: string; updated_at: number }>;

  /**
   * **This endpoint allows you to retrieve a specific alert.**  Alerts allow you to specify an email address to receive notifications regarding your email usage or statistics.  * Usage alerts allow you to set the threshold at which an alert will be sent. * Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".  For more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).
   */
  getAlertsAlertId: (input: {
    /** The ID of the alert you would like to retrieve. */
    alert_id: number;
    Authorization?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { Authorization?: string; "on-behalf-of"?: string } }) => Promise<{ created_at: number; email_to: string; frequency?: string; id: number; percentage?: number; type: "usage_alert" | "stats_notification"; updated_at: number }>;

  /**
   * **This endpoint allows you to update an alert.**  Alerts allow you to specify an email address to receive notifications regarding your email usage or statistics.  * Usage alerts allow you to set the threshold at which an alert will be sent. * Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".  For more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).
   */
  patchAlertsAlertId: (input: {
    /** The new email address you want your alert to be sent to. Example: test@example.com */
    email_to?: string;
    /** The new frequency at which to send the stats_notification alert. Example: monthly */
    frequency?: string;
    /** The new percentage threshold at which the usage_limit alert will be sent. Example: 90 */
    percentage?: number;
    /** The ID of the alert you would like to retrieve. */
    alert_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ created_at: number; email_to: string; frequency?: string; id: number; percentage?: number; type: "usage_alert" | "stats_notification"; updated_at: number }>;

  /**
   * **This endpoint allows you to delete an alert.**  Alerts allow you to specify an email address to receive notifications regarding your email usage or statistics.  * Usage alerts allow you to set the threshold at which an alert will be sent. * Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".  For more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).
   */
  deleteAlertsAlertId: (input: {
    /** The ID of the alert you would like to retrieve. */
    alert_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve all API Keys that belong to the authenticated user.**  A successful response from this API will include all available API keys' names and IDs.  For security reasons, there is not a way to retrieve the key itself after it's created. If you lose your API key, you must create a new one. Only the "Create API keys" endpoint will return a key to you and only at the time of creation.  An `api_key_id` can be used to update or delete the key, as well as retrieve the key's details, such as its scopes.
   */
  getApiKeys: (input: {
    limit?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: (ApiKeyNameId)[] }>;

  /**
   * **This endpoint allows you to create a new API Key for the user.**  To create your initial SendGrid API Key, you should [use the SendGrid App](https://app.sendgrid.com/settings/api_keys). Once you have created a first key with scopes to manage additional API keys, you can use this API for all other key management.  > There is a limit of 100 API Keys on your account.  A JSON request body containing a `name` property is required when making requests to this endpoint. If the number of maximum keys, 100, is reached, a `403` status will be returned.  Though the `name` field is required, it does not need to be unique. A unique API key ID will be generated for each key you create and returned in the response body.  It is not necessary to pass a `scopes` field to the API when creating a key, but you should be aware that omitting the `scopes` field from your request will create a key with "Full Access" permissions by default.  See the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key's scopes can be updated after creation using the "Update API keys" endpoint.
   */
  createApiKeys: (input: {
    /** The name you will use to describe this API Key. */
    name: string;
    /** The individual permissions that you are giving to this API Key. */
    scopes?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ api_key?: string; api_key_id?: string; name?: string; scopes?: (string)[] }>;

  /**
   * **This endpoint allows you to retrieve a single API key using an `api_key_id`.**  The endpoint will return a key's name, ID, and scopes. If the API Key ID does not, exist a `404` status will be returned.  See the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key's scopes can be updated after creation using the "Update API keys" endpoint.
   */
  getApiKeysApiKeyId: (input: {
    api_key_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: (ApiKeyNameIdScopes)[] }>;

  /**
   * **This endpoint allows you to update the name and scopes of a given API key.**  You must pass this endpoint a JSON request body with a `name` field and a `scopes` array containing at least one scope. The `name` and `scopes` fields will be used to update the key associated with the `api_key_id` in the request URL.  If you need to update a key's scopes only, pass the `name` field with the key's existing name; the `name` will not be modified. If you need to update a key's name only, use the "Update API key name" endpoint.  See the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes.
   */
  putApiKeysApiKeyId: (input: {
    name: string;
    scopes?: (string)[];
    api_key_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ApiKeyNameIdScopes>;

  /**
   * **This endpoint allows you to update the name of an existing API Key.**  You must pass this endpoint a JSON request body with a `name` property, which will be used to rename the key associated with the `api_key_id` passed in the URL.
   */
  patchApiKeysApiKeyId: (input: {
    /** The new name of the API Key. */
    name: string;
    api_key_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ApiKeyNameId>;

  /**
   * **This endpoint allows you to revoke an existing API Key using an `api_key_id`**  Authentications using a revoked API Key will fail after after some small propogation delay. If the API Key ID does not exist, a `404` status will be returned.
   */
  deleteApiKeysApiKeyId: (input: {
    api_key_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve a list of all suppression groups created by this user.**  This endpoint can also return information for multiple group IDs that you include in your request. To add a group ID to your request, simply append `?id=123456&id=123456`, with the appropriate group IDs.
   */
  getAsmGroups: (input: {
    id?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(SuppressionGroup)[]>;

  /**
   * **This endpoint allows you to create a new suppression group.**  To add an email address to the suppression group, [create a Suppression](https://sendgrid.api-docs.io/v3.0/suppressions-suppressions/add-suppressions-to-a-suppression-group).
   */
  postAsmGroups: (input: {
    /** A brief description of your suppression group. Required when creating a group. */
    description?: string;
    /** Indicates if you would like this to be your default suppression group. */
    is_default?: boolean;
    /** The name of your suppression group. Required when creating a group. */
    name?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ description: string; id: number; is_default: boolean; name: string }>;

  /**
   * **This endpoint allows you to retrieve a single suppression group.**
   */
  getAsmGroupsGroupId: (input: {
    /** The ID of the suppression group you would like to retrieve. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SuppressionGroupRequestBase & { id: number; last_email_sent_at?: string | null; unsubscribes?: number }>;

  /**
   * **This endpoint allows you to update or change a suppression group.**
   */
  patchAsmGroupsGroupId: (input: {
    /** A brief description of your suppression group. Required when creating a group. */
    description?: string;
    /** Indicates if you would like this to be your default suppression group. */
    is_default?: boolean;
    /** The name of your suppression group. Required when creating a group. */
    name?: string;
    /** The ID of the suppression group you would like to retrieve. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SuppressionGroup>;

  /**
   * **This endpoint allows you to delete a suppression group.**  If a recipient uses the "one-click unsubscribe" option on an email associated with a deleted group, that recipient will be added to the global suppression list.  Deleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.
   */
  deleteAsmGroupsGroupId: (input: {
    /** The ID of the suppression group you would like to retrieve. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve all suppressed email addresses belonging to the given group.**
   */
  getAsmGroupsGroupIdSuppressions: (input: {
    /** The id of the unsubscribe group that you are adding suppressions to. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(string)[]>;

  /**
   * **This endpoint allows you to add email addresses to an unsubscribe group.**  If you attempt to add suppressions to a group that has been deleted or does not exist, the suppressions will be added to the global suppressions list.
   */
  postAsmGroupsGroupIdSuppressions: (input: {
    /** The array of email addresses to add or find. */
    recipient_emails: (string)[];
    /** The id of the unsubscribe group that you are adding suppressions to. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipient_emails?: (string)[] }>;

  /**
   * **This endpoint allows you to search a suppression group for multiple suppressions.**  When given a list of email addresses and a group ID, this endpoint will only return the email addresses that have been unsubscribed from the given group.
   */
  postAsmGroupsGroupIdSuppressionsSearch: (input: {
    /** The array of email addresses to add or find. */
    recipient_emails: (string)[];
    /** The ID of the suppression group that you would like to search. */
    group_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(string)[]>;

  /**
   * **This endpoint allows you to remove a suppressed email address from the given suppression group.**  Removing an address will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.
   */
  deleteAsmGroupsGroupIdSuppressionsEmail: (input: {
    /** The id of the suppression group that you are removing an email address from. */
    group_id: string;
    /** The email address that you want to remove from the suppression group. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve a list of all suppressions.**
   */
  getAsmSuppressions: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ created_at: number; email: string; group_id: number; group_name: string })[]>;

  /**
   * **This endpoint allows you to add one or more email addresses to the global suppressions group.**
   */
  postAsmSuppressionsGlobal: (input: {
    /** The array of email addresses to add or find. */
    recipient_emails: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipient_emails: (string)[] }>;

  /**
   * **This endpoint allows you to retrieve a global suppression. You can also use this endpoint to confirm if an email address is already globally suppresed.**  If the email address you include in the URL path parameter `{email}` is already globally suppressed, the response will include that email address. If the address you enter for `{email}` is not globally suppressed, an empty JSON object `{}` will be returned.
   */
  getAsmSuppressionsGlobalEmail: (input: {
    /** The email address of the global suppression you want to retrieve. Or, if you want to check if an email address is on the global suppressions list, enter that email address here. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipient_email: string }>;

  /**
   * **This endpoint allows you to remove an email address from the global suppressions group.**  Deleting a suppression group will remove the suppression, meaning email will once again be sent to the previously suppressed addresses. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.
   */
  deleteAsmSuppressionsGlobalEmail: (input: {
    /** The email address of the global suppression you want to retrieve. Or, if you want to check if an email address is on the global suppressions list, enter that email address here. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint returns a list of all groups from which the given email address has been unsubscribed.**
   */
  getAsmSuppressionsEmail: (input: {
    /** The email address that you want to search suppression groups for. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ suppressions: ({ description: string; id: number; is_default: boolean; name: string; suppressed: boolean })[] }>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by browser type.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).
   */
  getBrowsersStats: (input: {
    /** The browsers to get statistics for. You can include up to 10 different browsers by including this parameter multiple times. */
    browsers?: string;
    /** The number of results to return. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsClicks; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint allows you to retrieve a list of all of your campaigns.**  Returns campaigns in reverse order they were created (newest first).  Returns an empty array if no campaigns exist.
   */
  getCampaigns: (input: {
    /** The number of results you would like to receive at a time. */
    limit?: number;
    /** The index of the first campaign to return, where 0 is the first campaign. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: (CampaignResponse)[] }>;

  /**
   * **This endpoint allows you to create a campaign.**  In order to send or schedule the campaign, you will be required to provide a subject, sender ID, content (we suggest both html and plain text), and at least one list or segment ID. This information is not required when you create a campaign.
   */
  postCampaigns: (input: {
    /** The categories you would like associated to this campaign. */
    categories?: (string)[] | null;
    /** This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups. */
    custom_unsubscribe_url?: string | null;
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** The HTML of your marketing email. */
    html_content?: string | null;
    /** The pool of IPs that you would like to send this email from. */
    ip_pool?: string | null;
    /** The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs */
    list_ids?: (number)[] | null;
    /** The plain text content of your emails. */
    plain_content?: string | null;
    /** The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs. */
    segment_ids?: (number)[] | null;
    /** The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails. */
    sender_id?: number | null;
    /** The subject of your campaign that your recipients will see. */
    subject?: string | null;
    /** The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type. */
    suppression_group_id?: number | null;
    /** The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI. */
    title: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<CampaignResponse>;

  /**
   * **This endpoint allows you to retrieve a specific campaign.**
   */
  getCampaignsCampaignId: (input: {
    /** The id of the campaign you would like to retrieve. */
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ categories?: (string)[]; custom_unsubscribe_url?: string; html_content?: string; id?: number; ip_pool?: string; list_ids?: (number)[]; plain_content?: string; segment_ids?: (number)[]; sender_id?: number; status?: string; subject?: string; suppression_group_id?: number; title?: string }>;

  /**
   * **This endpoint allows you to update a specific campaign.**  This is especially useful if you only set up the campaign using POST /campaigns, but didn't set many of the parameters.
   */
  patchCampaignsCampaignId: (input: {
    /** The categories you want to tag on this campaign. */
    categories: (string)[];
    /** The HTML content of this campaign. */
    html_content: string;
    /** The plain content of this campaign. */
    plain_content: string;
    /** The subject line for your campaign. */
    subject: string;
    /** The title of the campaign. */
    title: string;
    /** The id of the campaign you would like to retrieve. */
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<CampaignResponse>;

  /**
   * **This endpoint allows you to delete a specific campaign.**
   */
  deleteCampaignsCampaignId: (input: {
    /** The id of the campaign you would like to retrieve. */
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve the date and time that a campaign has been scheduled to be sent.**
   */
  getCampaignsCampaignIdSchedules: (input: {
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ send_at: number }>;

  /**
   * **This endpoint allows you to schedule a specific date and time for your campaign to be sent.**  If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid those times (for example, scheduling at 10:53) can result in lower deferral rates because it won't be going through our servers at the same times as everyone else's mail.
   */
  postCampaignsCampaignIdSchedules: (input: {
    /** The unix timestamp for the date and time you would like your campaign to be sent out. */
    send_at: number;
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id: number; send_at: number; status: "Scheduled" }>;

  /**
   * **This endpoint allows to you change the scheduled time and date for a campaign to be sent.**
   */
  patchCampaignsCampaignIdSchedules: (input: {
    send_at: number;
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id: number; send_at: number; status: string }>;

  /**
   * **This endpoint allows you to unschedule a campaign that has already been scheduled to be sent.**  A successful unschedule will return a 204. If the specified campaign is in the process of being sent, the only option is to cancel (a different method).
   */
  deleteCampaignsCampaignIdSchedules: (input: {
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to immediately send an existing campaign.**  Normally a POST request would have a body, but since this endpoint is telling us to send a resource that is already created, a request body is not needed.
   */
  postCampaignsCampaignIdSchedulesNow: (input: {
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id: number; status: string }>;

  /**
   * **This endpoint allows you to send a test campaign.**  To send to multiple addresses, use an array for the JSON "to" value ["one@address","two@address"]
   */
  postCampaignsCampaignIdSchedulesTest: (input: {
    /** The email address that should receive the test campaign. */
    to: string;
    campaign_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ to: string }>;

  /**
   * **This endpoint allows you to retrieve a list of all of your categories.**
   */
  getCategories: (input: {
    /** The number of categories to display per page. */
    limit?: number;
    /** Allows you to perform a prefix search on this particular category. */
    category?: string;
    /** The point in the list that you would like to begin displaying results. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ category: string })[]>;

  /**
   * **This endpoint allows you to retrieve all of your email statistics for each of your categories.**  If you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.
   */
  getCategoriesStats: (input: {
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    /** The individual categories that you want to retrieve statistics for. You may include up to 10 different categories. */
    categories: string;
    /** The number of results to include. */
    limit?: number;
    /** The number of results to skip. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(CategoryStats)[]>;

  /**
   * **This endpoint allows you to retrieve the total sum of each email statistic for every category over the given date range.**  If you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.
   */
  getCategoriesStatsSums: (input: {
    /** The metric that you want to sort by.  Must be a single metric. */
    sort_by_metric?: string;
    /** The direction you want to sort. */
    sort_by_direction?: "desc" | "asc";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    /** Limits the number of results returned. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<CategoryStats>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by client type.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).
   */
  getClientsStats: (input: {
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsOpens; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by a specific client type.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  ## Available Client Types - phone - tablet - webmail - desktop  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).
   */
  getClientsClientTypeStats: (input: {
    /** Specifies the type of client to retrieve stats for. Must be either "phone", "tablet", "webmail", or "desktop". */
    client_type: "phone" | "tablet" | "webmail" | "desktop";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsOpens; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint allows you to retrieve all custom fields.**
   */
  getContactdbCustomFields: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ custom_fields: (ContactdbCustomFieldWithId)[] }>;

  /**
   * **This endpoint allows you to create a custom field.**  **You can create up to 120 custom fields.**
   */
  postContactdbCustomFields: (input: {
    name?: string;
    type?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbCustomFieldWithId>;

  /**
   * **This endpoint allows you to retrieve a custom field by ID.**
   */
  getContactdbCustomFieldsCustomFieldId: (input: {
    /** The ID of the custom field that you want to retrieve. */
    custom_field_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbCustomFieldWithId>;

  /**
   * **This endpoint allows you to delete a custom field by ID.**
   */
  deleteContactdbCustomFieldsCustomFieldId: (input: {
    /** The ID of the custom field that you want to retrieve. */
    custom_field_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<GlobalErrorResponseSchema>;

  /**
   * **This endpoint allows you to retrieve all of your recipient lists. If you don't have any lists, an empty array will be returned.**
   */
  getContactdbLists: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ lists: (ContactdbList)[] }>;

  /**
   * **This endpoint allows you to create a list for your recipients.**
   */
  postContactdbLists: (input: {
    name: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbList>;

  /**
   * **This endpoint allows you to delete multiple recipient lists.**
   */
  deleteContactdbLists: (input: {
    body?: (number)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve a single recipient list.**
   */
  getContactdbListsListId: (input: {
    list_id: string;
    /** The ID of the list to retrieve. */
    queryListId?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbList>;

  /**
   * **This endpoint allows you to update the name of one of your recipient lists.**
   */
  patchContactdbListsListId: (input: {
    /** The new name for your list.  */
    name: string;
    list_id: string;
    /** The ID of the list you are updating. */
    queryListId: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id?: number; name?: string; recipient_count?: number }>;

  /**
   * **This endpoint allows you to delete a specific recipient list with the given ID.**
   */
  deleteContactdbListsListId: (input: {
    body?: unknown;
    list_id: string;
    /** Adds the ability to delete all contacts on the list in addition to deleting the list. */
    delete_contacts?: true | false;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve all recipients on the list with the given ID.**
   */
  getContactdbListsListIdRecipients: (input: {
    /** The id of the list of recipients you want to retrieve. */
    list_id: number;
    /** Page index of first recipient to return (must be a positive integer) */
    page?: number;
    /** Number of recipients to return at a time (must be a positive integer between 1 and 1000) */
    page_size?: number;
    /** The ID of the list whose recipients you are requesting. */
    queryListId: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipients?: (ContactdbRecipient)[] }>;

  /**
   * **This endpoint allows you to add multiple recipients to a list.**  Adds existing recipients to a list, passing in the recipient IDs to add. Recipient IDs should be passed exactly as they are returned from recipient endpoints.
   */
  postContactdbListsListIdRecipients: (input: {
    body?: (number)[];
    /** The id of the list of recipients you want to retrieve. */
    list_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to add a single recipient to a list.**
   */
  postContactdbListsListIdRecipientsRecipientId: (input: {
    /** The ID of the list that you want to add the recipient to. */
    list_id: number;
    /** The ID of the recipient you are adding to the list. */
    recipient_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to delete a single recipient from a list.**
   */
  deleteContactdbListsListIdRecipientsRecipientId: (input: {
    body?: unknown;
    /** The ID of the list that you want to add the recipient to. */
    list_id: number;
    /** The ID of the recipient you are adding to the list. */
    recipient_id: string;
    /** The ID of the list you are taking this recipient away from. */
    queryListId: number;
    /** The ID of the recipient to take off the list. */
    queryRecipientId: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve all of your Marketing Campaigns recipients.**  Batch deletion of a page makes it possible to receive an empty page of recipients before reaching the end of the list of recipients. To avoid this issue; iterate over pages until a 404 is retrieved.
   */
  getContactdbRecipients: (input: {
    /** Page index of first recipients to return (must be a positive integer) */
    page?: number;
    /** Number of recipients to return at a time (must be a positive integer between 1 and 1000) */
    page_size?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipients: ({ [key: string]: unknown })[] }>;

  /**
   * **This endpoint allows you to add a Marketing Campaigns recipient.**  You can add custom field data as a parameter on this endpoint. We have provided an example using some of the default custom fields SendGrid provides.  The rate limit is three requests every 2 seconds. You can upload 1000  contacts per request. So the maximum upload rate is 1500 recipients per second.
   */
  postContactdbRecipients: (input: {
    body?: ({ age?: number; email: string; first_name?: string; last_name?: string })[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbRecipientResponse>;

  /**
   * **This endpoint allows you to update one or more recipients.**  The body of an API call to this endpoint must include an array of one or more recipient objects.  It is of note that you can add custom field data as parameters on recipient objects. We have provided an example using some of the default custom fields SendGrid provides.
   */
  patchContactdbRecipients: (input: {
    body?: ({ email: string; first_name?: string; last_name?: string })[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbRecipientResponse>;

  /**
   * **This endpoint allows you to deletes one or more recipients.**  The body of an API call to this endpoint must include an array of recipient IDs of the recipients you want to delete.
   */
  deleteContactdbRecipients: (input: {
    body?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve the number of Marketing Campaigns recipients that you will be billed for.**  You are billed for marketing campaigns based on the highest number of recipients you have had in your account at one time. This endpoint will allow you to know the current billable count value.
   */
  getContactdbRecipientsBillableCount: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbRecipientCount>;

  /**
   * **This endpoint allows you to retrieve the total number of Marketing Campaigns recipients.**
   */
  getContactdbRecipientsCount: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbRecipientCount>;

  /**
   * **This endpoint allows you to perform a search on all of your Marketing Campaigns recipients.**  field_name:  * is a variable that is substituted for your actual custom field name from your recipient. * Text fields must be url-encoded. Date fields are searchable only by unix timestamp (e.g. 2/2/2015 becomes 1422835200) * If field_name is a 'reserved' date field, such as created_at or updated_at, the system will internally convert your epoch time to a date range encompassing the entire day. For example, an epoch time of 1422835600 converts to Mon, 02 Feb 2015 00:06:40 GMT, but internally the system will search from Mon, 02 Feb 2015 00:00:00 GMT through Mon, 02 Feb 2015 23:59:59 GMT.
   */
  getContactdbRecipientsSearch: (input: {
    "{field_name}"?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipients?: (ContactdbRecipient)[] }>;

  /**
   * <p>   Search using segment conditions without actually creating a segment.   Body contains a JSON object with <code>conditions</code>, a list of conditions as described below, and an optional <code>list_id</code>, which is a valid list ID for a list to limit the search on. </p>  <p>   Valid operators for create and update depend on the type of the field for which you are searching. </p>  <ul>   <li>Dates:     <ul>       <li>"eq", "ne", "lt" (before), "gt" (after)         <ul>           <li>You may use MM/DD/YYYY for day granularity or an epoch for second granularity.</li>         </ul>       </li>       <li>"empty", "not_empty"</li>       <li>"is within"         <ul>           <li>You may use an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 date format</a> or the # of days.</li>         </ul>       </li>     </ul>   </li>   <li>Text: "contains", "eq" (is - matches the full field), "ne" (is not - matches any field where the entire field is not the condition value), "empty", "not_empty"</li>   <li>Numbers: "eq", "lt", "gt", "empty", "not_empty"</li>   <li>Email Clicks and Opens: "eq" (opened), "ne" (not opened)</li> </ul>  <p>   Field values must all be a string. </p>  <p>   Search conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either <code>clicks.campaign_identifier</code> or <code>opens.campaign_identifier</code>.   The condition value should be a string containing the id of a completed campaign. </p>  <p>   Search conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.   The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or". </p>
   */
  postContactdbRecipientsSearch: (input: {
    conditions: (unknown)[];
    list_id: number;
  }) => Promise<{ recipient_count?: number; recipients?: ({ created_at?: number; custom_fields?: ({ id?: number; name?: string; type?: string; value?: number | string })[]; email?: string; first_name?: string; id?: string; last_clicked?: number; last_emailed?: number; last_opened?: number; updated_at?: number })[] }>;

  /**
   * **This endpoint allows you to retrieve a single recipient by ID from your contact database.**
   */
  getContactdbRecipientsRecipientId: (input: {
    /** The ID of the recipient that you want to retrieve. */
    recipient_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbRecipient>;

  /**
   * **This endpoint allows you to delete a single recipient with the given ID from your contact database.**  > Use this to permanently delete your recipients from all of your contact lists and all segments if required by applicable law.
   */
  deleteContactdbRecipientsRecipientId: (input: {
    /** The ID of the recipient that you want to retrieve. */
    recipient_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve the lists that a given recipient belongs to.**  Each recipient can be on many lists. This endpoint gives you all of the lists that any one recipient has been added to.
   */
  getContactdbRecipientsRecipientIdLists: (input: {
    /** The ID of the recipient for whom you are retrieving lists. */
    recipient_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ lists?: (ContactdbList)[] }>;

  /**
   * **This endpoint allows you to list all fields that are reserved and can't be used for custom field names.**
   */
  getContactdbReservedFields: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ reserved_fields?: ({ name?: string; type?: string })[] }>;

  /**
   * **This endpoint allows you to retrieve all of your segments.**
   */
  getContactdbSegments: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ segments: (ContactdbSegments)[] }>;

  /**
   * **This endpoint allows you to create a new segment.**     Valid operators for create and update depend on the type of the field for which you are searching.  **Dates** - "eq", "ne", "lt" (before), "gt" (after)     - You may use MM/DD/YYYY for day granularity or an epoch for second granularity. - "empty", "not_empty" - "is within"     - You may use an [ISO 8601 date format](https://en.wikipedia.org/wiki/ISO_8601) or the # of days.  **Text** - "contains" - "eq" (is/equals - matches the full field) - "ne" (is not/not equals - matches any field where the entire field is not the condition value) - "empty" - "not_empty"  **Numbers** - "eq" (is/equals) - "lt" (is less than) - "gt" (is greater than) - "empty" - "not_empty"  **Email Clicks and Opens** - "eq" (opened) - "ne" (not opened)  All field values must be a string.   Conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either `clicks.campaign_identifier` or `opens.campaign_identifier`. The condition value should be a string containing the id of a completed campaign.   The conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.  The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".
   */
  postContactdbSegments: (input: {
    /** The conditions for a recipient to be included in this segment. */
    conditions: (ContactdbSegmentsConditions)[];
    /** The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list. */
    list_id?: number;
    /** The name of this segment. */
    name: string;
    /** The count of recipients in this list. This is not included on creation of segments. */
    recipient_count?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbSegmentsWithId>;

  /**
   * **This endpoint allows you to retrieve a single segment with the given ID.**
   */
  getContactdbSegmentsSegmentId: (input: {
    segment_id: string;
    /** The ID of the segment you want to request. */
    querySegmentId: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbSegments>;

  /**
   * **This endpoint allows you to update a segment.**
   */
  patchContactdbSegmentsSegmentId: (input: {
    /** The conditions by which this segment should be created. */
    conditions?: (ContactdbSegmentsConditions)[];
    /** The list ID you would like this segment to be built from. */
    list_id?: number;
    name: string;
    segment_id: string;
    /** The ID of the segment you are updating. */
    querySegmentId?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ContactdbSegments>;

  /**
   * **This endpoint allows you to delete a segment from your recipients database.**  You also have the option to delete all the contacts from your Marketing Campaigns recipient database who were in this segment.
   */
  deleteContactdbSegmentsSegmentId: (input: {
    body?: unknown;
    segment_id: string;
    /** True to delete all contacts matching the segment in addition to deleting the segment */
    delete_contacts?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve all of the recipients in a segment with the given ID.**
   */
  getContactdbSegmentsSegmentIdRecipients: (input: {
    /** The ID of the segment from which you want to retrieve recipients. */
    segment_id: number;
    page?: number;
    page_size?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ recipients: (ContactdbRecipient)[] }>;

  /**
   * **This endpoint allows you to check the upload status of a Marketing Campaigns recipient.**
   */
  getContactdbStatus: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ status?: ({ ""?: string; id?: string; value?: string })[] }>;

  /**
   * **This endpoint allows you to retrieve a list of designs already stored in your Design Library**.  A GET request to `/designs` will return a list of your existing designs. This endpoint will not return the pre-built Twilio SendGrid designs. Pre-built designs can be retrieved using the `/designs/pre-builts` endpoint, which is detailed below.  By default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.
   */
  listDesigns: (input: {
    /** number of results to return */
    page_size?: number;
    /** token corresponding to a specific page of results, as provided by metadata */
    page_token?: string;
    /** set to false to return all fields */
    summary?: boolean;
  }) => Promise<{ _metadata?: Metadata; result?: (DesignOutputSummary)[] }>;

  /**
   * **This endpoint allows you to create a new design**.  You can add a new design by passing data, including a string of HTML email content, to `/designs`. When creating designs from scratch, be aware of the styling constraints inherent to many email clients. For a list of best practices, see our guide to [Cross-Platform Email Design](https://sendgrid.com/docs/ui/sending-email/cross-platform-html-design/).  The Design Library can also convert your design’s HTML elements into drag and drop modules that are editable in the Designs Library user interface. For more, visit the [Design and Code Editor documentation](https://sendgrid.com/docs/ui/sending-email/editor/#drag--drop-markup).  Because the `/designs` endpoint makes it easy to add designs, you can create a design with your preferred tooling or migrate designs you already own without relying on the Design Library UI.
   */
  postDesigns: (input: {
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** The name of the new design. */
    name?: string;
    /** The list of categories applied to the design */
    categories?: (string)[];
    /** If true, plain_content is always generated from html_content. If false, plain_content is not altered. */
    generate_plain_content?: boolean;
    /** Subject of the Design. */
    subject?: string;
    /** The HTML content of the Design. */
    html_content: string;
    /** Plain text content of the Design. */
    plain_content?: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to retrieve a list of pre-built designs provided by Twilio SendGrid**.  Unlike the `/designs` endpoint where *your* designs are stored, a GET request made to `designs/pre-builts` will retrieve a list of the pre-built Twilio SendGrid designs. This endpoint will not return the designs stored in your Design Library.  By default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.  This endpoint is useful for retrieving the IDs of Twilio SendGrid designs that you want to duplicate and modify.
   */
  listSendgridPreBuiltDesigns: (input: {
    /** number of results to return */
    page_size?: number;
    /** token corresponding to a specific page of results, as provided by metadata */
    page_token?: string;
    /** set to false to return all fields */
    summary?: boolean;
  }) => Promise<{ _metadata?: Metadata; result?: (DesignOutputSummary)[] }>;

  /**
   * **This endpoint allows you to retrieve a single pre-built design**.  A GET request to `/designs/pre-builts/{id}` will retrieve details about a specific pre-built design.  This endpoint is valuable when retrieving details about a pre-built design that you wish to duplicate and modify.
   */
  getSendgridPreBuiltDesign: (input: {
    /** The ID of the pre-built Design you want to duplicate. */
    id: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to duplicate one of the pre-built Twilio SendGrid designs**.  Like duplicating one of your existing designs, you are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate design will be assigned a unique ID that differentiates it from your other designs. You can retrieve the IDs for Twilio SendGrid pre-built designs using the "List SendGrid Pre-built Designs" endpoint.  You can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request. More on retrieving design IDs can be found above.
   */
  postSendgridPreBuiltDesign: (input: {
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** The name of the new design. */
    name?: string;
    /** The ID of the pre-built Design you want to duplicate. */
    id: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to retrieve a single design**.  A GET request to `/designs/{id}` will retrieve details about a specific design in your Design Library.  This endpoint is valuable when retrieving information stored in a field that you wish to update using a PATCH request.
   */
  getDesign: (input: {
    /** The ID of the Design you want to duplicate. */
    id: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to duplicate one of your existing designs**.  Modifying an existing design is often the easiest way to create something new.  You are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate will be assigned a unique ID that differentiates it from your other designs.  You can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request. More on retrieving design IDs can be found below.
   */
  postDesign: (input: {
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** The name of the new design. */
    name?: string;
    /** The ID of the Design you want to duplicate. */
    id: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to edit a design**.  The Design API supports PATCH requests, which allow you to make partial updates to a single design. Passing data to a specific field will update only the data stored in that field; all other fields will be unaltered.  For example, updating a design's name requires that you make a PATCH request to this endpoint with data specified for the `name` field only.  ``` {     "name": "<Updated Name>" } ```
   */
  putDesign: (input: {
    /** The list of categories applied to the design */
    categories?: (string)[];
    /** If true, plain_content is always generated from html_content. If false, plain_content is not altered. */
    generate_plain_content?: boolean;
    /** The HTML content of the Design. */
    html_content?: string;
    /** Name of the Design. */
    name?: string;
    /** Plain text content of the Design. */
    plain_content?: string;
    /** Subject of the Design. */
    subject?: string;
    /** The ID of the Design you want to duplicate. */
    id: string;
  }) => Promise<DesignOutput>;

  /**
   * **This endpoint allows you to delete a single design**.  Be sure to check the ID of the design you intend to delete before making this request; deleting a design is a permanent action.
   */
  deleteDesign: (input: {
    /** The ID of the Design you want to duplicate. */
    id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by the device type.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  ## Available Device Types | **Device** | **Description** | **Example** | |---|---|---| | Desktop | Email software on desktop computer. | I.E., Outlook, Sparrow, or Apple Mail. | | Webmail |	A web-based email client. | I.E., Yahoo, Google, AOL, or Outlook.com. | | Phone | A smart phone. | iPhone, Android, Blackberry, etc. | Tablet | A tablet computer. | iPad, android based tablet, etc. | | Other | An unrecognized device. |  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).
   */
  getDevicesStats: (input: {
    /** The number of results to return. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsOpens; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by country and state/province.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).
   */
  getGeoStats: (input: {
    /** The country you would like to see statistics for. Currently only supported for US and CA. */
    country?: "US" | "CA";
    /** The number of results to return. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsClicksOpens; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint allows you to retrieve a list of all assigned and unassigned IPs.**  Response includes warm up status, pools, assigned subusers, and reverse DNS info. The start_date field corresponds to when warmup started for that IP.  A single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.
   */
  getIps: (input: {
    /** The IP address to get */
    ip?: string;
    /** Should we exclude reverse DNS records (whitelabels)? */
    exclude_whitelabels?: boolean;
    /** The number of IPs you want returned at the same time. */
    limit?: number;
    /** The offset for the number of IPs that you are requesting. */
    offset?: number;
    /** The subuser you are requesting for. */
    subuser?: string;
    /** The direction to sort the results. */
    sort_by_direction?: "desc" | "asc";
  }) => Promise<({ assigned_at: number | null; ip: string; pools: (string)[]; rdns?: string; start_date: number | null; subusers: (string)[]; warmup: boolean; whitelabeled: boolean })[]>;

  /**
   * **This endpoint is for adding a(n) IP Address(es) to your account.**
   */
  postIps: (input: {
    /** The amount of IPs to add to the account. */
    count: number;
    /** Array of usernames to be assigned a send IP. */
    subusers?: (string)[];
    /** Whether or not to warmup the IPs being added. */
    warmup?: boolean;
  }) => Promise<{ ips: ({ ip: string; subusers: (string)[] })[]; remaining_ips: number; warmup: boolean }>;

  /**
   * **This endpoint allows you to retrieve only assigned IP addresses.**  A single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.
   */
  getIpsAssigned: () => Promise<({ ip: string; pools: (string)[]; start_date: number; warmup: boolean })[]>;

  /**
   * **This endpoint allows you to get all of your IP pools.**
   */
  getIpsPools: () => Promise<(IpPoolResponse)[]>;

  /**
   * **This endpoint allows you to create an IP pool.**  Before you can create an IP pool, you need to activate the IP in your SendGrid account:   1. Log into your SendGrid account.   1. Navigate to **Settings** and then select **IP Addresses**.   1. Find the IP address you want to activate and then click **Edit**.   1. Check **Allow my account to send mail using this IP address**. 1. Click **Save**.
   */
  postIpsPools: (input: {
    /** The name of your new IP pool. */
    name: string;
  }) => Promise<IpPoolResponse>;

  /**
   * **This endpoint allows you to get all of the IP addresses that are in a specific IP pool.**
   */
  getIpsPoolsPoolName: (input: {
    /** The name of the IP pool that you want to retrieve the IP addresses for. */
    pool_name: string;
  }) => Promise<{ ips?: (string)[]; pool_name?: string }>;

  /**
   * **This endpoint allows you to update the name of an IP pool.**
   */
  putIpsPoolsPoolName: (input: {
    /** The new name for your IP pool. */
    name?: string;
    /** The name of the IP pool that you want to retrieve the IP addresses for. */
    pool_name: string;
  }) => Promise<IpPoolResponse>;

  /**
   * **This endpoint allows you to delete an IP pool.**
   */
  deleteIpsPoolsPoolName: (input: {
    /** The name of the IP pool that you want to retrieve the IP addresses for. */
    pool_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to add an IP address to an IP pool.**  You can add the same IP address to multiple pools. It may take up to 60 seconds for your IP address to be added to a pool after your request is made.  Before you can add an IP to a pool, you need to activate it in your SendGrid account:  1. Log into your SendGrid account.   1. Navigate to **Settings** and then select **IP Addresses**.   1. Find the IP address you want to activate and then click **Edit**.   1. Check **Allow my account to send mail using this IP address**. 1. Click **Save**.  You can retrieve all of your available IP addresses from the "Retrieve all IP addresses" endpoint.
   */
  postIpsPoolsPoolNameIps: (input: {
    /** The IP address that you want to add to the named pool. */
    ip?: string;
    /** The name of the IP pool you want to add the address to. If the name contains spaces, they must be URL encoded (e.g., "Test Pool" becomes "Test%20Pool"). */
    pool_name: string;
  }) => Promise<{ ip: string; pools: (string)[]; start_date: number; warmup: boolean }>;

  /**
   * **This endpoint allows you to remove an IP address from an IP pool.**
   */
  deleteIpsPoolsPoolNameIpsIp: (input: {
    /** The name of the IP pool that you are removing the IP address from. */
    pool_name: string;
    /** The IP address that you wish to remove. */
    ip: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint gets amount of IP Addresses that can still be created during a given period and the price of those IPs.**
   */
  getIpsRemaining: () => Promise<{ results: ({ period: string; price_per_ip: number; remaining: number })[] }>;

  /**
   * **This endpoint allows you to retrieve all of your IP addresses that are currently warming up.**
   */
  getIpsWarmup: () => Promise<IpWarmupResponse>;

  /**
   * **This endpoint allows you to put an IP address into warmup mode.**
   */
  postIpsWarmup: (input: {
    /** The IP address that you want to begin warming up. */
    ip?: string;
  }) => Promise<IpWarmupResponse>;

  /**
   * **This endpoint allows you to retrieve the warmup status for a specific IP address.**  You can retrieve all of your warming IPs using the "Retrieve all IPs currently in warmup" endpoint.
   */
  getIpsWarmupIpAddress: (input: {
    /** The IP address that you want to retrieve the warmup status for. */
    ip_address: string;
  }) => Promise<IpWarmupResponse>;

  /**
   * **This endpoint allows you to remove an IP address from warmup mode.**  Your request will return a 204 status code if the specified IP was successfully removed from warmup mode. To retrieve details of the IP’s warmup status *before* removing it from warmup mode, call the  "Retrieve the warmpup status for a specific IP address" endpoint.
   */
  deleteIpsWarmupIpAddress: (input: {
    /** The IP address that you want to retrieve the warmup status for. */
    ip_address: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to see which IP pools a particular IP address has been added to.**  The same IP address can be added to multiple IP pools.  A single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.
   */
  getIpsIpAddress: (input: {
    /** The IP address you are retrieving the IP pools for. */
    ip_address: string;
  }) => Promise<{ ip: string; pools: (string)[]; rdns: string; start_date: number | null; subusers: (string)[]; warmup: boolean; whitelabeled: boolean }>;

  /**
   * **This endpoint allows you to generate a new batch ID.**  Once a `batch_id` is created, you can associate it with a scheduled send using the `/mail/send` endpoint. Passing the `batch_id` as a field in the `/mail/send` request body will assign the ID to the send you are creating.  Once an ID is associated with a scheduled send, the send can be accessed and its send status can be modified using the `batch_id`.
   */
  postMailBatch: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailBatchId>;

  /**
   * **This endpoint allows you to validate a batch ID.**  When you pass a valid `batch_id` to this endpoint, it will return a `200` status code and the batch ID itself.  If you pass an invalid `batch_id` to the endpoint, you will receive a `400` level status code and an error message.  A `batch_id` does not need to be assigned to a scheduled send to be considered valid. A successful response means only that the `batch_id` has been created, but it does not indicate that it has been associated with a send.
   */
  getMailBatchBatchId: (input: {
    batch_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailBatchId>;

  /**
   * The Mail Send endpoint allows you to send email over SendGrid’s v3 Web API, the most recent version of our API. If you are looking for documentation about the v2 Mail Send endpoint, see our [v2 API Reference](https://sendgrid.com/docs/API_Reference/Web_API/mail.html).  ## Helper Libraries  Twilio SendGrid provides libraries to help you quickly and easily integrate with the v3 Web API in 7 different languages:  * [C#](https://github.com/sendgrid/sendgrid-csharp)  * [Go](https://github.com/sendgrid/sendgrid-go) * [Java](https://github.com/sendgrid/sendgrid-java) * [Node JS](https://github.com/sendgrid/sendgrid-nodejs) * [PHP](https://github.com/sendgrid/sendgrid-php) * [Python](https://github.com/sendgrid/sendgrid-python) * [Ruby](https://github.com/sendgrid/sendgrid-ruby)  ## Dynamic Transactional Templates and Handlebars  In order to send a dynamic template, specify the template ID with the `template_id` parameter.   To specify handlebar substitutions, define your substitutions in the request JSON with this syntax:  ``` "dynamic_template_data": {       "guest": "Jane Doe",       "partysize": "4",       "english": true,       "date": "April 1st, 2021"     } ```  For more information about Dynamic Transactional Templates and Handlebars, see our documentation and reference pages.  * [How to send an email with Dynamic Transactional Templates ](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/) * [Using Handlebars](https://sendgrid.com/docs/for-developers/sending-email/using-handlebars/)   ## Mail Body Compression  Mail body compression is available to some high volume accounts. Talk to your CSM if you are interested in this functionality. Mail body compression works by setting up a JSON payload as defined on this page, then compressing it with gzip (the gzip file can be no more than 30mb).  To use mail body compression:  1. Add a `Content-Encoding` header, with a value of `gzip`.      a. `Content-Encoding: gzip`  2. Send the gzip as a data-binary.      a. `--data-binary '@data.json.gz' `  ## Multiple Reply-To Emails  Using `reply_to_list` allows senders to include more than one recipient email address to receive reply and/or bounce messages from the recipient of the email.  ### Usage Considerations  * `reply_to` is mutually exclusive with `reply_to_list`. If both are used, then the API call will be rejected.  * The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter. * Each email address in the `reply_to_list` should be unique. * There is a limit of 1000 `reply_to_list` emails per mail/send request. * In SMTP calls, we will omit any invalid emails.  ### Possible 400 Error Messages  * `reply_to` is mutually exclusive with `reply_to_list`. * The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter. * Each email address in the `reply_to_list` should be unique. * There is a limit of X `reply_to` emails per mail/send request. * The `reply_to_list` email does not contain a valid address. * The `reply_to_list` email exceeds the maximum total length of X characters. * The `reply_to_list` email parameter is required.
   */
  postMailSend: (input: {
    /** An object allowing you to specify how to handle unsubscribes. */
    asm?: { group_id: number; groups_to_display?: (number)[] };
    /** An array of objects where you can specify any attachments you want to include. */
    attachments?: ({ content: string; content_id?: string; disposition?: "inline" | "attachment"; filename: string; type?: string })[];
    /** An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/). */
    batch_id?: string;
    /** An array of category names for this message. Each category name may not exceed 255 characters.  */
    categories?: (string)[];
    /** An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters. */
    content: ({ type: string; value: string })[];
    /** Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes. */
    custom_args?: string;
    from: FromEmailObject;
    /** An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers. */
    headers?: { [key: string]: unknown };
    /** The IP Pool that you would like to send this email from. */
    ip_pool_name?: string;
    /** A collection of different mail settings that you can use to specify how you would like this email to be handled. */
    mail_settings?: { bypass_bounce_management?: { enable?: boolean }; bypass_list_management?: { enable?: boolean }; bypass_spam_management?: { enable?: boolean }; bypass_unsubscribe_management?: { enable?: boolean }; footer?: { enable?: boolean; html?: string; text?: string }; sandbox_mode?: { enable?: boolean } };
    /** An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples. */
    personalizations: ({ bcc?: (CcBccEmailObject)[]; cc?: (CcBccEmailObject)[]; custom_args?: { [key: string]: unknown }; dynamic_template_data?: { [key: string]: unknown }; from?: FromEmailObject; headers?: { [key: string]: unknown }; send_at?: number; subject?: string; substitutions?: { [key: string]: unknown }; to: ToEmailArray })[];
    reply_to?: ReplyToEmailObject;
    /** An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both. */
    reply_to_list?: ({ email: string; name?: string })[];
    /** A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times. */
    send_at?: number;
    /** The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations. */
    subject: string;
    /** An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level. */
    template_id?: string;
    /** Settings to determine how you would like to track the metrics of how your recipients interact with your email. */
    tracking_settings?: { click_tracking?: { enable?: boolean; enable_text?: boolean }; ganalytics?: { enable?: boolean; utm_campaign?: string; utm_content?: string; utm_medium?: string; utm_source?: string; utm_term?: string }; open_tracking?: { enable?: boolean; substitution_tag?: string }; subscription_tracking?: { enable?: boolean; html?: string; substitution_tag?: string; text?: string } };
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve a list of all mail settings.**  Each setting will be returned with an `enabled` status set to `true` or `false` and a short description that explains what the setting does.
   */
  getMailSettings: (input: {
    /** The number of settings to return. */
    limit?: number;
    /** Where in the list of results to begin displaying settings. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result: ({ description: string; enabled: boolean; name: string; title: string })[] }>;

  /**
   * **This endpoint allows you to retrieve your current email address whitelist settings.**  The Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.  For example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.
   */
  getMailSettingsAddressWhitelist: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsAddressWhitelabel>;

  /**
   * **This endpoint allows you to update your current email address whitelist settings.**  You can select whether or not this setting should be enabled by assigning the `enabled` field a `true` or `false` value.  Passing only the `enabled` field to this endpoint will not alter your current `list` of whitelist entries. However, any modifications to your `list` of entries will overwrite the entire list. For this reason, you must included all existing entries you wish to retain in your `list` in addition to any new entries you intend to add. To remove one or more `list` entries, pass a `list` with only the entries you wish to retain.  You should not add generic domains such as `gmail.com` or `yahoo.com`  in your `list` because your emails will not honor recipients' unsubscribes. This may cause a legal violation of [CAN-SPAM](https://sendgrid.com/docs/glossary/can-spam/) and could damage your sending reputation.  The Address Whitelist setting allows you to specify email addresses or domains for which mail should never be suppressed.  For example, if you own the domain `example.com`, and one or more of your recipients use `email@example.com` addresses, placing `example.com` in the address whitelist setting instructs Twilio SendGrid to ignore all bounces, blocks, and unsubscribes logged for that domain. In other words, all bounces, blocks, and unsubscribes will still be sent to `example.com` as if they were sent under normal sending conditions.
   */
  patchMailSettingsAddressWhitelist: (input: {
    /** Indicates if your email address whitelist is enabled. */
    enabled?: boolean;
    /** Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted. */
    list?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsAddressWhitelabel>;

  /**
   * **This endpoint allows you to retrieve your current bounce and purge settings.**  The Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists.  A hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.  A soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.  You can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).
   */
  getMailSettingsBouncePurge: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsBouncePurge>;

  /**
   * **This endpoint allows you to update your current bounce and purge settings.**  The Bounce Perge setting allows you to set a schedule that Twilio SendGrid will use to automatically delete contacts from your soft and hard bounce suppression lists. The schedule is set in full days by assigning the number of days, an integer, to the `soft_bounces` and/or `hard_bounces` fields.  A hard bounce occurs when an email message has been returned to the sender because the recipient's address is invalid. A hard bounce might occur because the domain name doesn't exist or because the recipient is unknown.  A soft bounce occurs when an email message reaches the recipient's mail server but is bounced back undelivered before it actually reaches the recipient. A soft bounce might occur because the recipient's inbox is full.  You can also manage this setting in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings). You can manage your bounces manually using the [Bounces API](https://sendgrid.api-docs.io/v3.0/bounces-api) or the [Bounces menu in the Twilio SendGrid App](https://app.sendgrid.com/suppressions/bounces).
   */
  patchMailSettingsBouncePurge: (input: {
    /** Indicates if the bounce purge mail setting is enabled. */
    enabled?: boolean;
    /** The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists. */
    hard_bounces?: number | null;
    /** The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists. */
    soft_bounces?: number | null;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsBouncePurge>;

  /**
   * **This endpoint allows you to retrieve your current Footer mail settings.**  The Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.  You can insert your HTML or plain text directly using the "Update footer mail settings" endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).
   */
  getMailSettingsFooter: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsFooter>;

  /**
   * **This endpoint allows you to update your current Footer mail settings.**  The Footer setting will insert a custom footer at the bottom of your text and HTML email message bodies.  You can insert your HTML or plain text directly using this endpoint, or you can create the footer using the [Mail Settings menu in the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).
   */
  patchMailSettingsFooter: (input: {
    /** Indicates if the Footer mail setting is currently enabled. */
    enabled?: boolean;
    /** The custom HTML content of your email footer. */
    html_content?: string;
    /** The plain text content of your email footer. */
    plain_content?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsFooter>;

  /**
   * **This endpoint allows you to retrieve your current bounce forwarding mail settings.**  Enabling the Forward Bounce setting allows you to specify `email` addresses to which bounce reports will be forwarded. This endpoint returns the email address you have set to receive forwarded bounces and an `enabled` status indicating if the setting is active.
   */
  getMailSettingsForwardBounce: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsForwardBounce>;

  /**
   * **This endpoint allows you to update your current bounce forwarding mail settings.**  Enabling the Forward Bounce setting allows you to specify an `email` address to which bounce reports will be forwarded.  You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).
   */
  patchMailSettingsForwardBounce: (input: {
    /** The email address that you would like your bounce reports forwarded to. */
    email?: string | null;
    /** Indicates if the bounce forwarding mail setting is enabled. */
    enabled?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsForwardBounce>;

  /**
   * **This endpoint allows you to retrieve your current Forward Spam mail settings.**  Enabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. This endpoint returns any email address(es) you have set to receive forwarded spam and an `enabled` status indicating if the setting is active.
   */
  getMailSettingsForwardSpam: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsForwardSpam>;

  /**
   * **This endpoint allows you to update your current Forward Spam mail settings.**  Enabling the Forward Spam setting allows you to specify `email` addresses to which spam reports will be forwarded. You can set multiple addresses by passing this endpoint a comma separated list of emails in a single string.  ``` {   "email": "address1@example.com, address2@exapmle.com",   "enabled": true } ```  The Forward Spam setting may also be used to receive emails sent to `abuse@` and `postmaster@` role addresses if you have authenticated your domain.  For example, if you authenticated `example.com` as your root domain and set a custom return path of `sub` for that domain, you could turn on Forward Spam, and any emails sent to `abuse@sub.example.com` or `postmaster@sub.example.com` would be forwarded to the email address you entered in the `email` field.  You can authenticate your domain using the "Authenticate a domain" endpoint or in the [Sender Authentication section of the Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth). You can also configure the Forward Spam mail settings in the [Mail Settings section of the Twilio SendGrid App](https://app.sendgrid.com/settings/mail_settings).
   */
  patchMailSettingsForwardSpam: (input: {
    /** The email address where you would like the spam reports to be forwarded. */
    email?: string;
    /** Indicates if the Forward Spam setting is enabled. */
    enabled?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsForwardSpam>;

  /**
   * **This endpoint allows you to retrieve your current legacy email template settings.**  This setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).  The legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).
   */
  getMailSettingsTemplate: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<MailSettingsTemplate>;

  /**
   * **This endpoint allows you to update your current legacy email template settings.**  This setting refers to our original email templates. We currently support more fully featured [Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).  The legacy email template setting wraps an HTML template around your email content. This can be useful for sending out marketing email and/or other HTML formatted messages. For instructions on using legacy templates, see how to ["Create and Edit Legacy Transactional Templates](https://sendgrid.com/docs/ui/sending-email/create-and-edit-legacy-transactional-templates/). For help migrating to our current template system, see ["Migrating from Legacy Templates"](https://sendgrid.com/docs/ui/sending-email/migrating-from-legacy-templates/).
   */
  patchMailSettingsTemplate: (input: {
    /** Indicates if you want to enable the legacy email template mail setting. */
    enabled?: boolean;
    /** The new HTML content for your legacy email template. */
    html_content?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ enabled: boolean; html_content: string }>;

  /**
   * **This endpoint allows you to retrieve your email statistics segmented by recipient mailbox provider.**  **We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.  Advanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).
   */
  getMailboxProvidersStats: (input: {
    /** The mail box providers to get statistics for. You can include up to 10 by including this parameter multiple times. */
    mailbox_providers?: string;
    /** The number of results to return. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date?: string; stats?: ({ metrics?: AdvancedStatsMailboxProvider; name?: string; type?: string })[] })[]>;

  /**
   * **This endpoint will return up to 50 of the most recent contacts uploaded or attached to a list**.   This list will then be sorted by email address.  The full contact count is also returned.  Please note that pagination of the contacts has been deprecated.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMcContats: () => Promise<{ _metadata?: Selfmetadata; contact_count?: number; result?: (ContactDetails3)[] }>;

  /**
   * **This endpoint allows the [upsert](https://en.wiktionary.org/wiki/upsert) (insert or update) of up to 30,000 contacts, or 6MB of data, whichever is lower**.   Because the creation and update of contacts is an asynchronous process, the response will not contain immediate feedback on the processing of your upserted contacts. Rather, it will contain an HTTP 202 response indicating the contacts are queued for processing or an HTTP 4XX error containing validation errors. Should you wish to get the resulting contact's ID or confirm your contacts have been updated or added, you can use the "Get Contacts by Emails" endpoint.   Please note that custom fields need to have been already created if you wish to set their values for the contacts being upserted. To do this, please use the "Create Custom Field Definition" endpoint.  You will see a `job_id` in the response to your request. This can be used to check the status of your upsert job. To do so, please use the "Import Contacts Status" endpoint.  If the contact already exists in the system, any entries submitted via this endpoint will update the existing contact. The contact to update will be determined only by the `email` field and any fields omitted from the request will remain as they were. A contact's ID cannot be used to update the contact.  The email field will be changed to all lower-case. If a contact is added with an email that exists but contains capital letters, the existing contact with the all lower-case email will be updated.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  putMcContacts: (input: {
    /** One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below. */
    contacts: (ContactRequest)[];
    /** An array of List ID strings that this contact will be added to. */
    list_ids?: (string)[];
  }) => Promise<{ job_id?: string }>;

  /**
   * **This endpoint can be used to delete one or more contacts**.  The query parameter `ids` must set to a comma-separated list of contact IDs for bulk contact deletion.  The query parameter `delete_all_contacts` must be set to `"true"` to delete **all** contacts.   You must set either `ids` or `delete_all_contacts`.  Deletion jobs are processed asynchronously.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  deleteMcContacts: (input: {
    /** Must be set to `"true"` to delete all contacts. */
    delete_all_contacts?: string;
    /** A comma-separated list of contact IDs. */
    ids?: string;
  }) => Promise<{ job_id: { [key: string]: unknown } }>;

  /**
   * **This endpoint is used to retrieve a set of contacts identified by their IDs.**  This can be more efficient endpoint to get contacts than making a series of individual `GET` requests to the "Get a Contact by ID" endpoint.  You can supply up to 100 IDs. Pass them into the `ids` field in your request body as an array or one or more strings.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  postMarketingContactsBatch: (input: {
    ids: (string)[];
  }) => Promise<{ result?: (ContactDetails3)[] }>;

  /**
   * **This endpoint returns the total number of contacts you have stored.**   Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMcContactsCount: () => Promise<{ billable_breakdown?: { breakdown?: { [key: string]: unknown }; total?: number }; billable_count?: number; contact_count: number }>;

  /**
   * **Use this endpoint to retrieve details of all current exported jobs**.  It will return an array of objects, each of which records an export job in flight or recently completed.   Each object's `export_type` field will tell you which kind of export it is and its `status` field will indicate what stage of processing it has reached. Exports which are `ready` will be accompanied by a `urls` field which lists the URLs of the export's downloadable files — there will be more than one if you specified a maximum file size in your initial export request.  Use this endpoint if you have exports in flight but do not know their IDs, which are required for the "Export Contacts Status" endpoint.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMarketingContactsExports: () => Promise<{ _metadata?: { next?: string; prev?: string; self?: string }; result?: ({ _metadata?: { next?: string; prev?: string; self?: string }; completed_at?: string; created_at?: string; expires_at?: string; export_type?: string; id?: string; lists?: ({ ID?: string; Name?: string })[]; segments?: ({ ID?: string; Name?: string })[]; status?: string; urls?: (string)[]; user_id?: string })[] }>;

  /**
   * **Use this endpoint to export lists or segments of contacts**.  If you would just like to have a link to the exported list sent to your email set the `notifications.email` option to `true` in the `POST` payload.  If you would like to download the list, take the `id` that is returned and use the "Export Contacts Status" endpoint to get the `urls`. Once you have the list of URLs, make a `GET` request to each URL provided to download your CSV file(s).  You specify the segements and or/contact lists you wish to export by providing the relevant IDs in, respectively, the `segment_ids` and `list_ids` fields in the request body.  The lists will be provided in either JSON or CSV files. To specify which of these you would required, set the request body `file_type` field to `json` or `csv`.  You can also specify a maximum file size (in MB). If the export file is larger than this, it will be split into multiple files.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  postMcContactsExports: (input: {
    /** File type for export file. Choose from `json` or `csv`. */
    file_type?: "csv" | "json";
    /** IDs of the contact lists you want to export. */
    list_ids?: (string)[];
    /** The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export. */
    max_file_size?: number;
    notifications?: { email?: boolean };
    /** IDs of the contact segments you want to export. */
    segment_ids?: (string)[];
  }) => Promise<{ _metadata: Metadata2; id?: string }>;

  /**
   * **This endpoint can be used to check the status of a contact export job**.   To use this call, you will need the `id` from the "Export Contacts" call.  If you would like to download a list, take the `id` that is returned from the "Export Contacts" endpoint and make an API request here to get the `urls`. Once you have the list of URLs, make a `GET` request on each URL to download your CSV file(s).  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMcContactsExportsId: (input: {
    id: string;
  }) => Promise<ContactExport>;

  /**
   * **This endpoint allows a CSV upload containing up to one million contacts or 5GB of data, whichever is smaller.**  Imports take place asynchronously: the endpoint returns a URL (`upload_uri`) and HTTP headers (`upload_headers`) which can subsequently be used to `PUT` a file of contacts to be  imported into our system.  Uploaded CSV files may also be [gzip-compressed](https://en.wikipedia.org/wiki/Gzip).  In either case, you must include the field `file_type` with the value `csv` in your request body.  The `field_mappings` paramter is a respective list of field definition IDs to map the uploaded CSV columns to. It allows you to use CSVs where one or more columns are skipped (`null`) or remapped to the contact field.   For example, if `field_mappings` is set to `[null, "w1", "_rf1"]`, this means skip column 0, map column 1 to the custom field with the ID `w1`, and map column 2 to the reserved field with the ID `_rf1`. See the "Get All Field Definitions" endpoint to fetch your custom and reserved field IDs to use with `field_mappings`.  Once you recieve the response body you can then initiate a **second** API call where you use the supplied URL and HTTP header to upload your file. For example:  `curl --upload-file "file/path.csv" "URL_GIVEN" -H 'HEADER_GIVEN'`  If you'd like to monitor the status of your import job, use the `job_id` and the "Import Contacts Status" endpoint. Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  putMcContactsImports: (input: {
    /** Import file header to reserved/custom field mapping. */
    field_mappings: (string | unknown)[];
    /** Upload file type. */
    file_type: "csv";
    /** All contacts will be added to each of the specified lists. */
    list_ids?: (string)[];
  }) => Promise<{ job_id?: string; upload_headers?: ({ header: string; value: string })[]; upload_uri?: string }>;

  /**
   * **This endpoint can be used to check the status of a contact import job**.   Use the `job_id` from the "Import Contacts," "Add or Update a Contact," or "Delete Contacts" endpoints as the `id` in the path parameter.  If there is an error with your `PUT` request, download the `errors_url` file and open it to view more details.  The job `status` field indicates whether the job is `pending`, `completed`, `errored`, or `failed`.   Pending means not started. Completed means finished without any errors. Errored means finished with some errors. Failed means finshed with all errors, or the job was entirely unprocessable: for example, if you attempt to import file format we do not support.  The `results` object will have fields depending on the job type.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMarketingContactsImportsId: (input: {
    id: string;
  }) => Promise<ContactImport>;

  /**
   * **Use this endpoint to locate contacts**.  The request body's `query` field accepts valid [SGQL](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) for searching for a contact.  Because contact emails are stored in lower case, using SGQL to search by email address requires the provided email address to be in lower case. The SGQL `lower()` function can be used for this.  Only the first 50 contacts that meet the search criteria will be returned.  If the query takes longer than 20 seconds, a `408 Request Timeout` status will be returned.  Formatting the `created_at` and `updated_at` values as Unix timestamps is deprecated. Instead they are returned as ISO format as string. Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  postMcContactsSearch: (input: {
    query: string;
  }) => Promise<{ _metadata?: Selfmetadata; contact_count: number; result?: (ContactDetails3)[] }>;

  /**
   * **This endpoint allows you to retrieve up to 100 contacts matching the searched `email` address(es), including any `alternate_emails`.**   Email addresses are unique to a contact, meaning this endpoint can treat an email address as a primary key to search by. The contact object associated with the address, whether it is their `email` or one of their `alternate_emails` will be returned if matched.  Email addresses in the search request do not need to match the case in which they're stored, but the email addresses in the result will be all lower case. Empty strings are excluded from the search and will not be returned.  This endpoint should be used in place of the "Search Contacts" endpoint when you can provide exact email addresses and do not need to include other [Segmentation Query Language (SGQL)](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) filters when searching.  If you need to access a large percentage of your contacts, we recommend exporting your contacts with the "Export Contacts" endpoint and filtering the results client side.  This endpoint returns a `200` status code when any contacts match the address(es) you supplied. When searching multiple addresses in a single request, it is possible that some addresses will match a contact while others will not. When a partially successful search like this is made, the matching contacts are returned in an object and an error message is returned for the email address(es) that are not found.   This endpoint returns a `404` status code when no contacts are found for the provided email address(es).  A `400` status code is returned if any searched addresses are invalid.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  postMarketingContactsSearchEmails: (input: {
    /** One or more primary emails and/or alternate emails to search through your contacts for. */
    emails: (string)[];
  }) => Promise<{ result?: { [key: string]: unknown } }>;

  /**
   * **This endpoint returns the full details and all fields for the specified contact**.  The "Get Contacts by Emails" endpoint can be used to get the ID of a contact.  Twilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.
   */
  getMcContactsId: (input: {
    id: string;
  }) => Promise<ContactDetails3>;

  /**
   * **This endpoint retrieves all defined Custom Fields and Reserved Fields.**
   */
  getMcFieldDefinitions: () => Promise<{ _metadata?: Metadata; custom_fields: (CustomFieldDefinitionsResponse)[]; reserved_fields: ReservedFieldDefinitionsResponse }>;

  /**
   * **This endpoint creates a new custom field definition.**  Custom field definitions are created with the given `name` and `field_type`. Although field names are stored in a case-sensitive manner, all field names must be case-insensitively unique. This means you may create a field named `CamelCase` or `camelcase`, but not both. Additionally, a Custom Field name cannot collide with any Reserved Field names. You should save the returned `id` value in order to update or delete the field at a later date. You can have up to 120 custom fields.  The custom field name should be created using only alphanumeric characters (A-Z and 0-9) and underscores (\_). Custom fields can only begin with letters  A-Z or underscores (_). The field type can be date, text, or number fields. The field type is important for creating segments from your contact database.  **Note: Creating a custom field that begins with a number will cause issues with sending in Marketing Campaigns.**
   */
  postMcFieldDefinitions: (input: {
    field_type: "Text" | "Number" | "Date";
    name: string;
  }) => Promise<CustomFieldDefinitionsResponse & { _metadata?: Metadata }>;

  /**
   * **This endopoint allows you to update a defined Custom Field.**  Only your Custom fields can be modified; Reserved Fields cannot be updated.
   */
  patchMcFieldDefinitionsCustomFieldId: (input: {
    name: string;
    custom_field_id: string;
  }) => Promise<CustomFieldDefinitionsResponse & { _metadata?: Metadata }>;

  /**
   * **This endpoint deletes a defined Custom Field.**  You cand delete only Custom Fields; Reserved Fields cannot be deleted.
   */
  deleteMcFieldDefinitionsCustomFieldId: (input: {
    custom_field_id: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint returns an array of all of your contact lists.**
   */
  getMcLists: (input: {
    /** Maximum number of elements to return. Defaults to 100, returns 1000 max */
    page_size?: number;
    page_token?: string;
  }) => Promise<{ _metadata?: Metadata2; result?: (List)[] }>;

  /**
   * **This endpoint creates a new contacts list.**  Once you create a list, you can use the UI to [trigger an automation](https://sendgrid.com/docs/ui/sending-email/getting-started-with-automation/#create-an-automation) every time you add a new contact to the list.  A link to the newly created object is in `_metadata`.
   */
  postMcLists: (input: {
    /** Your name for your list */
    name: string;
  }) => Promise<List>;

  /**
   * **This endpoint returns data about a specific list.**  Setting the optional parameter `contact_sample=true` returns the `contact_sample` in the response body. Up to fifty of the most recent contacts uploaded or attached to a list will be returned, sorted alphabetically, by email address.  The full contact count is also returned.
   */
  getMcListsId: (input: {
    id: string;
    /** Setting this parameter to the true  will cause the contact_sample to be returned */
    contact_sample?: boolean;
  }) => Promise<List & { contact_sample?: ContactDetails2 }>;

  /**
   * **This endpoint updates the name of a list.**
   */
  patchMcListsId: (input: {
    /** Your name for your list. */
    name?: string;
    id: string;
  }) => Promise<List>;

  /**
   * **This endpoint allows you to deletes a specific list.**  Optionally, you can also delete contacts associated to the list. The query parameter, `delete_contacts=true`, will delete the list and start an asynchronous job to delete associated contacts.
   */
  deleteListsId: (input: {
    id: string;
    /** Flag indicates that all contacts on the list are also to be deleted. */
    delete_contacts?: boolean;
  }) => Promise<{ job_id?: string }>;

  /**
   * **This endpoint allows you to remove contacts from a given list.**  The contacts will not be deleted. Only their list membership will be changed.
   */
  deleteMcListsIdContacts: (input: {
    id: string;
    /** comma separated list of contact ids */
    contact_ids: string;
  }) => Promise<{ job_id?: string }>;

  /**
   * **This endpoint returns the number of contacts on a specific list.**
   */
  getMcListsIdContactsCount: (input: {
    id: string;
  }) => Promise<{ billable_count?: number; contact_count?: number }>;

  /**
   * **This endpoint allows you to retrieve a list of segments.**  The query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.  `parent_list_ids` | `no_parent_list_id` | `result` -----------------:|:--------------------:|:------------- empty | false | all segments values | false | segments filtered by list_ids values | true | segments filtered by list_ids and segments with no parent list_ids empty | true | segments with no parent list_ids
   */
  getMarketingSegments: (input: {
    /** A comma separated list of list ids to be used when searching for segments with the specified parent_list_id, no more than 50 is allowed */
    parent_list_ids?: string;
    /** If set to `true` segments with an empty value of `parent_list_id` will be returned in the filter.  If the value is not present it defaults to 'false'. */
    no_parent_list_id?: boolean;
  }) => Promise<{ results: (SegmentSummary)[] }>;

  /**
   * **This endpoint allows you to create a segment.**
   */
  postMarketingSegments: (input: {
    /** Name of the segment. */
    name: string;
    /** The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future */
    parent_list_ids?: (string)[];
    /** SQL query which will filter contacts based on the conditions provided */
    query_dsl: string;
    /** The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})` */
    parent_list_id?: string;
  }) => Promise<FullSegment>;

  /**
   * **The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**  The query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.  `parent_list_ids` | `no_parent_list_id` | `result` -----------------:|:--------------------:|:------------- empty | false | all segments values | false | segments filtered by list_ids values | true | segments filtered by list_ids and segments with no parent list_ids empty | true | segments with no parent list_ids
   */
  getSegments: (input: {
    /** A comma separated list up to 50 in size, to filter segments on.  Only segments that have any of these list ids as the parent list will be retrieved. This is different from the parameter of the same name used when creating a segment. */
    parent_list_ids?: string;
    /** If set to `true` segments with an empty value of `parent_list_id` will be returned in the filter.  If the value is not present it defaults to 'false'. */
    no_parent_list_id?: boolean;
  }) => Promise<AllSegmentsResponse>;

  /**
   * **The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**  Segment `name` has to be unique. A user can not create a new segment with an existing segment name.
   */
  postSegments: (input: {
    /** Name of the segment. */
    name: string;
    /** The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future */
    parent_list_ids?: (string)[];
    /** SQL query which will filter contacts based on the conditions provided */
    query_dsl: string;
  }) => Promise<SegmentResponse>;

  /**
   * **The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**
   */
  getSegmentsSegmentId: (input: {
    segment_id: string;
    /** Defaults to `true`. Set to `false` to exclude the contacts_sample in the response. */
    contacts_sample?: boolean;
  }) => Promise<SegmentResponse>;

  /**
   * **The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**  Segment `name` has to be unique. A user can not create a new segment with an existing segment name.
   */
  patchSegmentsSegmentId: (input: {
    /** Name of the segment. */
    name?: string;
    /** SQL query which will filter contacts based on the conditions provided */
    query_dsl?: string;
    segment_id: string;
  }) => Promise<SegmentResponse>;

  /**
   * **The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**
   */
  deleteSegmentsSegmentId: (input: {
    segment_id: string;
  }) => Promise<undefined>;

  /**
   * This endpoint allows you to delete segments in bulk.  If the segments are used by automations or the segments do not exist in the database, the segment IDs that could not be deleted along with automation IDs that are associated to those segments will be returned.
   */
  postMarketingSegmentsDelete: (input: {
    ids?: (string)[];
  }) => Promise<{ errors?: ({ error?: string; id?: string; resources?: { ids?: (string)[]; type?: string } })[] }>;

  /**
   * **This endpoint allows you to retrieve a single segment by ID.**
   */
  getMarketingSegmentsSegmentId: (input: {
    segment_id: string;
    /** Defaults to `false`.  Set to `true` to return the parsed SQL AST as a JSON object in the field `query_json` */
    query_json?: boolean;
  }) => Promise<FullSegment>;

  /**
   * **This endpoint allows you to update a segment.**  Segment `name` needs to be unique. A user can not update a segment name to an existing one.
   */
  patchMarketingSegmentsSegmentId: (input: {
    /** Name of the segment. */
    name: string;
    /** The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future */
    parent_list_ids?: (string)[];
    /** SQL query which will filter contacts based on the conditions provided */
    query_dsl: string;
    segment_id: string;
  }) => Promise<FullSegment>;

  /**
   * **This endpoint allows you to delete a segment by `segment_id`.**  Note that deleting a segment does not delete the contacts associated with the segment by default. Contacts associated with a deleted segment will remain in your list of all contacts and any other segments they belong to.
   */
  deleteMarketingSegmentsSegmentId: (input: {
    segment_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to create a new sender identity.**  *You may create up to 100 unique sender identities.*  Sender identities are required to be verified before use. If your domain has been authenticated, a new sender identity will auto verify on creation. Otherwise an email will be sent to the `from.email`.
   */
  postMarketingSenders: (input: {
    /** The physical address of the sender identity. */
    address: string;
    /** Additional sender identity address information. */
    address_2?: string;
    /** The city of the sender identity. */
    city: string;
    /** The country of the sender identity. */
    country: string;
    from: { email: string; name: string };
    /** A nickname for the sender identity. Not used for sending. */
    nickname: string;
    reply_to?: { email: string; name?: string };
    /** The state of the sender identity. */
    state?: string;
    /** The zipcode of the sender identity. */
    zip?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SenderId>;

  /**
   * **This endpoint allows you to retrieve all your Single Sends.**  Returns all of your Single Sends with condensed details about each, including the Single Sends' IDs. For more details about an individual Single Send, pass the Single Send's ID to the `/marketing/singlesends/{id}` endpoint.
   */
  getMarketingSinglesends: (input: {
    page_size?: number;
    page_token?: string;
  }) => Promise<{ _metadata?: Metadata; result?: (SinglesendResponseShort)[] }>;

  /**
   * **This endpoint allows you to create a new Single Send.**  Please note that if you are migrating from the previous version of Single Sends, you no longer need to pass a template ID with your request to this endpoint. Instead, you will pass all template data in the `email_config` object.
   */
  postMarketingSinglesends: (input: {
    /** The categories to associate with this Single Send. */
    categories?: (string)[];
    email_config?: { custom_unsubscribe_url?: string | null; design_id?: string; editor?: "code" | "design"; generate_plain_content?: boolean; html_content?: string; ip_pool?: string | null; plain_content?: string; sender_id?: number | null; subject?: string; suppression_group_id?: number | null };
    /** The name of the Single Send. */
    name: string;
    /** The ISO 8601 time at which to send the Single Send — this must be set for a future time. */
    send_at?: string;
    send_to?: { all?: boolean; list_ids?: (string)[]; segment_ids?: (string)[] };
  }) => Promise<SinglesendResponse>;

  /**
   * **This endpoint allows you to delete multiple Single Sends using an array of Single Sends IDs.**  To first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.  Please note that a DELETE request is permanent, and your Single Sends will not be recoverable after deletion.
   */
  deleteMarketingSinglesends: (input: {
    /** Single Send IDs to delete */
    ids?: (string)[];
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve all the categories associated with your Single Sends.**  This endpoint will return your latest 1,000 categories.
   */
  getMarketingSinglesendsCategories: () => Promise<{ categories?: (string)[] }>;

  /**
   * **This endpoint allows you to search for Single Sends based on specified criteria.**  You can search for Single Sends by passing a combination of values using the `name`, `status`, and `categories` request body fields.  For example, if you want to search for all Single Sends that are "drafts" or "scheduled" and also associated with the category "shoes," your request body may look like the example below.  ```javascript {   "status": [     "draft",     "scheduled"   ],   "categories": [     "shoes"   ], } ```
   */
  postMarketingSinglesendsSearch: (input: {
    /** categories to associate with this Single Send, match any single send that has at least one of the categories */
    categories?: (string)[];
    /** leading and trailing wildcard search on name of the Single Send */
    name?: string;
    /** current status of the Single Send */
    status?: ("draft" | "scheduled" | "triggered")[];
    page_size?: number;
    page_token?: string;
  }) => Promise<{ _metadata?: Metadata; result?: (SinglesendResponseShort)[] }>;

  /**
   * **This endpoint allows you to retrieve details about one Single Send using a Single Send ID.**  You can retrieve all of your Single Sends by making a GET request to the `/marketing/singlesends` endpoint.
   */
  getMarketingSinglesendsId: (input: {
    id: string;
  }) => Promise<SinglesendResponse>;

  /**
   * **This endpoint allows you to duplicate an existing Single Send using its Single Send ID.**  Duplicating a Single Send is useful when you want to create a Single Send but don't want to start from scratch. Once duplicated, you can update or edit the Single Send by making a PATCH request to the `/marketing/singlesends/{id}` endpoint.   If you leave the `name` field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text “Copy of ” prepended to it. The `name` field length is limited to 100 characters, so the end of the new Single Send name, including “Copy of ”, will be trimmed if the name exceeds this limit.
   */
  postMarketingSinglesendsId: (input: {
    /** The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit. */
    name?: string;
    id: string;
  }) => Promise<SinglesendResponse>;

  /**
   * **This endpoint allows you to update a Single Send using a Single Send ID.**  You only need to pass the fields you want to update. Any blank/missing fields will remain unaltered.
   */
  patchMarketingSinglesendsId: (input: {
    /** The categories to associate with this Single Send. */
    categories?: (string)[];
    email_config?: { custom_unsubscribe_url?: string | null; design_id?: string; editor?: "code" | "design"; generate_plain_content?: boolean; html_content?: string; ip_pool?: string | null; plain_content?: string; sender_id?: number | null; subject?: string; suppression_group_id?: number | null };
    /** The name of the Single Send. */
    name: string;
    /** The ISO 8601 time at which to send the Single Send — this must be set for a future time. */
    send_at?: string;
    send_to?: { all?: boolean; list_ids?: (string)[]; segment_ids?: (string)[] };
    id: string;
  }) => Promise<SinglesendResponse>;

  /**
   * **This endpoint allows you to delete one Single Send using a Single Send ID.**  To first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.  Please note that a `DELETE` request is permanent, and your Single Send will not be recoverable after deletion.
   */
  deleteMarketingSinglesendsId: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to schedule a Single Send for future delivery using a Single Send ID.**  To schedule a Single Send, you must pass a date string in ISO 8601 time format (yyyy-MM-ddTHH:mm:ssZ)  using the required `send_at` field. For example, the ISO 8601 format for 9:00 AM UTC on May 6, 2020 would be `2020-05-06T09:00:00Z`. You may also pass the string `"now"` to send the Single Send immediately.
   */
  putMarketingSinglesendsIdSchedule: (input: {
    /** This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now" */
    send_at: "now";
    id: string;
  }) => Promise<{ send_at?: string; status?: "scheduled" }>;

  /**
   * **This endpoint allows you to cancel a scheduled Single Send using a Single Send ID.**  Making a DELETE request to this endpoint will cancel the scheduled sending of a Single Send. The request will not delete the Single Send itself. Deleting a Single Send can be done by passing a DELETE request to `/marketing/singlesends/{id}`.
   */
  deleteMarketingSinglesendsIdSchedule: (input: {
    id: string;
  }) => Promise<SinglesendSchedule>;

  /**
   * **This endpoint allows you to retrieve stats for all your Automations.**  By default, all of your Automations will be returned, but you can specify a selection by passing in a comma-separated list of Automation IDs as the value of the query string parameter `automation_ids`.  Responses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.  You can retrieve a specific page of responses with the `page_token` query string parameter.
   */
  getallAutomationStats: (input: {
    /** This endpoint returns all automation IDs if no `automation_ids` are specified. */
    automation_ids?: (string)[];
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
  }) => Promise<AutomationsResponse>;

  /**
   * **This endpoint allows you to export Automation stats as CSV data**.  You can specify one Automation or many: include as many Automation IDs as you need, separating them with commas, as the value of the `ids` query string paramter.  The data is returned as plain text response but in CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a `.csv` file.
   */
  getAutomationsStatsExport: (input: {
    /** The IDs of Automations for which to export stats. */
    ids?: (string)[];
    /** The [IANA Area/Region](https://en.wikipedia.org/wiki/Tz_database#Names_of_time_zones) string representing the timezone in which the stats are to be presented; i.e. `"America/Chicago"`. This parameter changes the timezone format only; it does not alter which stats are returned. */
    timezone?: string;
  }) => Promise<string>;

  /**
   * **This endpoint allows you to retrieve stats for a single Automation using its ID.**  Multiple Automation IDs can be retrieved using the "Get All Automation Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the single automation specified.  You may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.
   */
  getAutomationStat: (input: {
    id: string;
    /** Automations can have multiple steps. Including `step_id` as a `group_by` metric allows further granularity of stats. */
    group_by?: ("step_id")[];
    /** Comma-separated list of `step_ids` that you want the link stats for. */
    step_ids?: (string)[];
    /** Dictates how the stats are time-sliced. Currently, `"total"` and `"day"` are supported. */
    aggregated_by?: "day" | "total";
    /** Format: `YYYY-MM-DD`. If this parameter is included, the stats' start date is included in the search. */
    start_date?: string;
    /** Format: `YYYY-MM-DD`.If this parameter is included, the stats' end date is included in the search. */
    end_date?: string;
    /** [IANA Area/Region](https://en.wikipedia.org/wiki/Tz_database#Names_of_time_zones) string representing the timezone in which the stats are to be presented, e.g., "America/Chicago". */
    timezone?: string;
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
  }) => Promise<AutomationsResponse>;

  /**
   * **This endpoint lets you retrieve click-tracking stats for a single Automation**.  The stats returned list the URLs embedded in your Automation and the number of clicks each one received.  Responses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.  You can retrieve a specific page of responses with the `page_token` query string parameter.
   */
  getAutomationLinkStat: (input: {
    /** The ID of the Automation you want to get click tracking stats for.  */
    id: string;
    /** Automations can have multiple steps. Including `step_id` as a `group_by` metric allows further granularity of stats. */
    group_by?: ("step_id")[];
    /** Comma-separated list of `step_ids` that you want the link stats for. */
    step_ids?: (string)[];
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
  }) => Promise<AutomationsLinkStatsResponse>;

  /**
   * **This endpoint allows you to retrieve stats for all your Single Sends.**  By default, all of your Single Sends will be returned, but you can specify a selection by passing in a comma-separated list of Single Send IDs as the value of the query string parameter `singlesend_ids`.  Responses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.  You can retrieve a specific page of responses with the `page_token` query string parameter.
   */
  getallSinglesendStats: (input: {
    /** This endpoint returns all Single Send IDs if no IDs are included in `singlesend_ids`. */
    singlesend_ids?: (string)[];
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
  }) => Promise<SinglesendsResponse>;

  /**
   * **This endpoint allows you to export Single Send stats as .CSV data**.  You can specify one Single Send or many: include as many Single Send IDs as you need, separating them with commas, as the value of the `ids` query string paramter.  The data is returned as plain text response but in .CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a .csv file.
   */
  getSinglesendStatsExport: (input: {
    /** The IDs of Single Sends for which to export stats. */
    ids?: (string)[];
    /** The [IANA Area/Region](https://en.wikipedia.org/wiki/Tz_database#Names_of_time_zones) string representing the timezone in which the stats are to be presented; i.e. `"America/Chicago"`. This parameter changes the timezone format only; it does not alter which stats are returned. */
    timezone?: string;
  }) => Promise<string>;

  /**
   * **This endpoint allows you to retrieve stats for an individual Single Send using a Single Send ID.**  Multiple Single Send IDs can be retrieved using the "Get All Single Sends Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the Single Send specified.  You may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.
   */
  getSinglesendStat: (input: {
    id: string;
    /** Dictates how the stats are time-sliced. Currently, `"total"` and `"day"` are supported. */
    aggregated_by?: "day" | "total";
    /** Format: `YYYY-MM-DD`. If this parameter is included, the stats' start date is included in the search. */
    start_date?: string;
    /** Format: `YYYY-MM-DD`.If this parameter is included, the stats' end date is included in the search. */
    end_date?: string;
    /** [IANA Area/Region](https://en.wikipedia.org/wiki/Tz_database#Names_of_time_zones) string representing the timezone in which the stats are to be presented, e.g., "America/Chicago". */
    timezone?: string;
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
    /** A/B Single Sends have multiple variation IDs and phase IDs. Including these additional fields allows further granularity of stats by these fields. */
    group_by?: ("ab_variation" | "ab_phase")[];
  }) => Promise<SinglesendsResponse>;

  /**
   * **This endpoint lets you retrieve click-tracking stats for one Single Send**.  The stats returned list the URLs embedded in the specified Single Send and the number of clicks each one received.  Responses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.  You can retrieve a specific page of responses with the `page_token` query string parameter.
   */
  getSinglesendLinkStat: (input: {
    id: string;
    /** The number of elements you want returned on each page. */
    page_size?: number;
    /** The stats endpoints are paginated. To get the next page, call the passed `_metadata.next` URL. If `_metadata.prev` doesn't exist, you're at the first page. Similarly, if `_metadata.next` is not present, you're at the last page. */
    page_token?: string;
    /** A/B Single Sends have multiple variation IDs and phase IDs. Including these additional fields allows further granularity of stats by these fields. */
    group_by?: ("ab_variation" | "ab_phase")[];
    ab_variation_id?: string;
    ab_phase_id?: "test" | "send";
  }) => Promise<SinglesendsLinkStatsResponse>;

  /**
   * **This endpoint allows you to send a test marketing email to a list of email addresses**.  Before sending a marketing message, you can test it using this endpoint. You may specify up to **10 contacts** in the `emails` request body field. You must also specify a `template_id` and include either a `from_address` or `sender_id`. You can manage your templates with the [Twilio SendGrid App](https://mc.sendgrid.com/dynamic-templates) or the [Transactional Templates API](https://sendgrid.api-docs.io/v3.0/transactional-templates).  > Please note that this endpoint works with Dynamic Transactional Templates only. Legacy Transactional Templates will not be delivered.  For more information about managing Dynamic Transactional Templates, see [How to Send Email with Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).  You can also test your Single Sends in the [Twilio SendGrid Marketing Campaigns UI](https://mc.sendgrid.com/single-sends).
   */
  postMarketingTestSendEmail: (input: {
    /** A custom unsubscribe URL. */
    custom_unsubscribe_url?: string;
    /** An array of email addresses you want to send the test message to. */
    emails: (string)[];
    /** You can either specify this address or specify a verified sender ID. */
    from_address?: string;
    /** This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email. */
    sender_id?: number;
    suppression_group_id?: number;
    /** The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used. */
    template_id: string;
    /**  You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used. */
    version_id_override?: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * This is **BETA** functionality. You may not have access, and we reserve the right to change functionality without notice.  Filter all messages to search your Email Activity. All queries need to be [URL encoded](https://meyerweb.com/eric/tools/dencoder/), and have this format:  `query={query_type}="{query_content}"`  encoded, this would look like this:  `query=type%3D%22query_content%22`  for example:  Filter by a specific email - `query=to_email%3D%22example%40example.com%22`  Filter by subject line - `query=subject%3d%22A%20Great%20Subject%22`  **Full list of basic query types and examples:**   | **Filter query**    | **Unencoded Example** (put this one into the try it out query - it'll automatically encode it for you) | **Encoded Example** (use this one in your code)                        | |-----------------|----------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------| | msg_id          | msg_id=“filter0307p1las1-16816-5A023E36-1.0”                                                                               | msg_id%3D%22filter0307p1las1-16816-5A023E36-1.0%22           | | from_email      | from_email=“testing@sendgrid.net”                                                                                          | from_email%3D%22testing%40sendgrid.net%22                    | | subject         | subject="This is a subject test"                                                                                      | subject%22This%20is%20a%20subject%20test%22                  | | to_email        | to_email="example@example.com"                                                                                       | to_email%3D%22example%40example.com%22                       | | status          |                                                                                                                            | status%22processed%22                                        | | template_id     |                                                                                                                            |                                                                    | | asm_group_id    |                                                                                                                            |                                                                    | | api_key_id      |                                                                                                                            |                                                                    | | events          | status="processed"                                                                                                   | status%3D%22processed%22                                     | | originating_ip  |                                                                                                                            |                                                                    | | categories      |                                                                                                                            |                                                                    | | unique_args     |                                                                                                                            |                                                                    | | outbound_ip     |                                                                                                                            |                                                                    | | last_event_time | last_event_time=“2017-11-07T23:13:58Z”                                                                               | last_event_time%3D%E2%80%9C2017-11-07T23%3A13%3A58Z%E2%80%9D | | clicks          | clicks="0"                                                                                                           | clicks%3D%220%22                                             |  For information about building compound queries, and for the full query language functionality, see the [query language reference](https://docs.google.com/a/sendgrid.com/document/d/1fWoKTFNfg5UUsB6t9KuIcSo9CetKF_T0bGfWJ_gdPCs/edit?usp=sharing).  Coming soon, example compound queries: limit + to email + date
   */
  getMessages: (input: {
    /** Use the query syntax  to filter your email activity. */
    query: string;
    /** The number of messages returned. This parameter must be greater than 0 and less than or equal to 1000 */
    limit?: number;
    "X-Query-Id"?: string;
    "X-Cursor"?: string;
    Authorization?: string;
  }, options?: { headers: { "X-Query-Id"?: string; "X-Cursor"?: string; Authorization: string } }) => Promise<{ messages?: (EmailActivityResponseCommonFields & { clicks_count?: number; last_event_time?: number; opens_count?: number })[] }>;

  /**
   * This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.  This request will kick off a backend process to generate a CSV file. Once generated, the worker will then send an email for the user download the file. The link will expire in 3 days.  The CSV fill contain the last 1 million messages. This endpoint will be rate limited to 1 request every 12 hours (rate limit may change).  This endpoint is similar to the GET Single Message endpoint - the only difference is that /download is added to indicate that this is a CSV download requests but the same query is used to determine what the CSV should contain.
   */
  postV3MessagesDownload: (input: {
    /** Uses a SQL like syntax to indicate which messages to include in the CSV */
    query?: string;
    Authorization?: string;
  }, options?: { headers: { Authorization: string } }) => Promise<{ message?: string; status?: "pending" }>;

  /**
   * **This endpoint will return a presigned URL that can be used to download the CSV that was requested from the "Request a CSV" endpoint.**
   */
  getV3MessagesDownloadDownloadUuid: (input: {
    /** UUID used to locate the download csv request entry in the DB.  This is the UUID provided in the email sent to the user when their csv file is ready to download */
    download_uuid: string;
    Authorization?: string;
  }, options?: { headers: { Authorization: string } }) => Promise<{ csv: string; presigned_url?: string }>;

  /**
   * This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.  Get all of the details about the specified message.
   */
  getV3MessagesMsgId: (input: {
    /** The ID of the message you are requesting details for. */
    msg_id: string;
    Authorization?: string;
  }, options?: { headers: { Authorization: string } }) => Promise<EmailActivityResponseCommonFields & { api_key_id: string; asm_group_id: number; categories: (string)[]; events: ({ attempt_num?: number; bounce_type: "soft" | "hard"; event_name: "bounced" | "opened" | "clicked" | "processed" | "dropped" | "delivered" | "deferred" | "spam_report" | "unsubscribe" | "group_unsubscribe" | "group_resubscribe"; http_user_agent: string; mx_server: string; processed: string; reason?: string; url?: string })[]; originating_ip: string; outbound_ip: string; outbound_ip_type: "dedicated" | "shared"; teammate: string; template_id: string; unique_args: string }>;

  /**
   * **This endpoint allows you to retrieve a list of all partner settings that you can enable.**  Our partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).
   */
  getPartnerSettings: (input: {
    /** The number of settings to return per page. */
    limit?: number;
    /** The paging offset. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: ({ description: string; enabled: boolean; name: string; title: string })[] }>;

  /**
   * **This endpoint allows you to retrieve your current New Relic partner settings.**  Our partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).  By integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).
   */
  getPartnerSettingsNewRelic: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<PartnerSettingsNewRelic>;

  /**
   * **This endpoint allows you to update or change your New Relic partner settings.**  Our partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).  By integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).
   */
  patchPartnerSettingsNewRelic: (input: {
    /** Indicates if your subuser statistics will be sent to your New Relic Dashboard. */
    enable_subuser_statistics?: boolean;
    /** Indicates if this partner setting is enabled. */
    enabled?: boolean;
    /** The license key for your New Relic account. */
    license_key?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<PartnerSettingsNewRelic>;

  /**
   * **This endpoint returns a list of all scopes that this user has access to.**  API Keys are used to authenticate with [SendGrid's v3 API](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization).  API Keys may be assigned certain permissions, or scopes, that limit which API endpoints they are able to access.  This endpoint returns all the scopes assigned to the key you use to authenticate with it. To retrieve the scopes assigned to another key, you can pass an API key ID to the "Retrieve an existing API key" endpoint.  For a more detailed explanation of how you can use API Key permissions, please visit our [API Keys documentation](https://sendgrid.com/docs/ui/account-and-settings/api-keys/).
   */
  getScopes: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ scopes: (string)[] }>;

  /**
   * **This endpoint allows you to retrieve a list of all recent access requests.**  The Response Header's `link` parameter will include pagination info.
   */
  getV3ScopesRequests: (input: {
    /** Optional field to limit the number of results returned. */
    limit?: number;
    /** Optional beginning point in the list to retrieve from. */
    offset?: number;
  }) => Promise<({ email?: string; first_name?: string; id?: number; last_name?: string; scope_group_name?: string; username?: string })[]>;

  /**
   * **This endpoint allows you to deny an attempt to access your account.**  **Note:** Only teammate admins may delete a teammate's access request.
   */
  deleteV3ScopesRequestsRequestId: (input: {
    /** The ID of the request that you want to deny. */
    request_id: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to approve an access attempt.**  **Note:** Only teammate admins may approve another teammate’s access request.
   */
  patchV3ScopesRequestsApproveId: (input: {
    /** The ID of the request that you want to approve. */
    request_id: string;
  }) => Promise<{ scope_group_name?: string }>;

  /**
   * **This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**
   */
  getV3Senders: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: (SenderId)[] }>;

  /**
   * **This endpoint allows you to create a new sender identity.**  You may create up to 100 unique sender identities.
   */
  postSenders: (input: {
    /** The physical address of the sender identity. */
    address: string;
    /** Additional sender identity address information. */
    address_2?: string;
    /** The city of the sender identity. */
    city: string;
    /** The country of the sender identity. */
    country: string;
    from?: { [key: string]: unknown };
    /** A nickname for the sender identity. Not used for sending. */
    nickname: string;
    reply_to?: { [key: string]: unknown };
    /** The state of the sender identity. */
    state?: string;
    /** The zipcode of the sender identity. */
    zip?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SenderId>;

  /**
   * **This endpoint allows you to retrieve a specific sender identity.**
   */
  getV3SendersSenderId: (input: {
    /** The ID of the sender identity that you want to retrieve. */
    sender_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SenderId>;

  /**
   * **This endpoint allows you to update a sender identity.**  Updates to `from.email` require re-verification.  Partial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.
   */
  patchV3SendersSenderId: (input: {
    /** The physical address of the sender identity. */
    address?: string;
    /** Additional sender identity address information. */
    address_2?: string;
    /** The city of the sender identity. */
    city?: string;
    /** The country of the sender identity. */
    country?: string;
    from?: { email?: string; name?: string };
    /** A nickname for the sender identity. Not used for sending. */
    nickname?: string;
    reply_to?: { email?: string; name?: string };
    /** The state of the sender identity. */
    state?: string;
    /** The zipcode of the sender identity. */
    zip?: string;
    /** The ID of the sender identity that you want to retrieve. */
    sender_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SenderId>;

  /**
   * **This endoint allows you to delete one of your sender identities.**
   */
  deleteV3SendersSenderId: (input: {
    /** The ID of the sender identity that you want to retrieve. */
    sender_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This enpdoint allows you to resend a sender identity verification email.**
   */
  postV3SendersSenderIdResendVerification: (input: {
    /** The ID of the sender identity for which you would like to resend a verification email. */
    sender_id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to create an SSO certificate.**
   */
  postSsoCertificates: (input: {
    /** Indicates if the certificate is enabled. */
    enabled?: boolean;
    /** An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint. */
    integration_id: string;
    /** This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes. */
    public_certificate: string;
  }) => Promise<SsoCertificateBody>;

  /**
   * **This endpoint allows you to retrieve an individual SSO certificate.**
   */
  getSsoCertificatesCertId: (input: {
    cert_id: string;
  }) => Promise<SsoCertificateBody>;

  /**
   * **This endpoint allows you to update an existing certificate by ID.**  You can retrieve a certificate's ID from the response provided by the "Get All SSO Integrations" endpoint.
   */
  patchSsoCertificatesCertId: (input: {
    /** Indicates whether or not the certificate is enabled. */
    enabled?: boolean;
    /** An ID that matches a certificate to a specific IdP integration. */
    integration_id?: string;
    /** This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes. */
    public_certificate?: string;
    cert_id: string;
  }) => Promise<unknown>;

  /**
   * **This endpoint allows you to delete an SSO certificate.**  You can retrieve a certificate's ID from the response provided by the "Get All SSO Integrations" endpoint.
   */
  deleteSsoCertificatesCertId: (input: {
    cert_id: string;
  }) => Promise<SsoCertificateBody>;

  /**
   * **This endpoint allows you to retrieve all SSO integrations tied to your Twilio SendGrid account.**  The IDs returned by this endpoint can be used by the APIs additional endpoints to modify your SSO integrations.
   */
  getSsoIntegrations: (input: {
    /** If this parameter is set to `true`, the response will include the `completed_integration` field. */
    si?: boolean;
  }) => Promise<(SsoIntegration)[]>;

  /**
   * **This endpoint allows you to create an SSO integration.**
   */
  postSsoIntegrations: (input: {
    /** Indicates if the integration is complete. */
    completed_integration?: boolean;
    /** Indicates if the integration is enabled. */
    enabled: boolean;
    /** An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI. */
    entity_id: string;
    /** The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid) */
    name: string;
    /** The IdP's SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI. */
    signin_url: string;
    /** This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out. */
    signout_url: string;
  }) => Promise<SsoIntegration>;

  /**
   * **This endpoint allows you to retrieve an SSO integration by ID.**  You can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.
   */
  getSsoIntegrationsId: (input: {
    id: string;
    /** If this parameter is set to `true`, the response will include the `completed_integration` field. */
    si?: boolean;
  }) => Promise<SsoIntegration>;

  /**
   * **This endpoint allows you to modify an exisiting SSO integration.**  You can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.
   */
  patchSsoIntegrationsId: (input: {
    /** Indicates if the integration is complete. */
    completed_integration?: boolean;
    /** Indicates if the integration is enabled. */
    enabled: boolean;
    /** An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI. */
    entity_id: string;
    /** The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid) */
    name: string;
    /** The IdP's SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI. */
    signin_url: string;
    /** This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out. */
    signout_url: string;
    id: string;
    /** If this parameter is set to `true`, the response will include the `completed_integration` field. */
    si?: boolean;
  }) => Promise<SsoIntegration>;

  /**
   * **This endpoint allows you to delete an IdP configuration by ID.**  You can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.
   */
  deleteSsoIntegrationsId: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve all your IdP configurations by configuration ID.**  The `integration_id` expected by this endpoint is the `id` returned in the response by the "Get All SSO Integrations" endpoint.
   */
  getSsoIntegrationsIntegrationIdCertificates: (input: {
    /** An ID that matches a certificate to a specific IdP integration. */
    integration_id: string;
  }) => Promise<(SsoCertificateBody)[]>;

  /**
   * **This endpoint allows you to create an SSO Teammate.**  The email provided for this user will also function as the Teammate’s username.
   */
  postSsoTeammates: (input: {
    /** The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created. */
    email: string;
    /** The Teammate’s first name. */
    first_name: string;
    /** Indicates if the Teammate has admin permissions. */
    is_admin?: boolean;
    /** Indicates if the Teammate has read_only permissions. */
    is_read_only?: boolean;
    /** The Teammate’s last name. */
    last_name: string;
    /** The permission scopes assigned to the Teammate. */
    scopes: (string)[];
  }) => Promise<SsoTeammateResponse>;

  /**
   * **This endpoint allows you to modify an existing SSO Teammate.**  To turn a teammate into an admin, the request body should contain the `is_admin` field set to `true`. Otherwise, set `is_admin` to false and pass in all the scopes that a teammate should have.  Only the parent user and Teammates with admin permissions can update another Teammate’s permissions. Admin users can only update permissions.
   */
  patchSsoTeammatesUsername: (input: {
    first_name?: string;
    is_admin?: boolean;
    last_name?: string;
    scopes?: (string)[];
    /** This email address must be the same address assigned to the teammate in your IdP */
    username: string;
  }) => Promise<SsoTeammatesPatchResponse>;

  /**
   * **This endpoint allows you to retrieve all of your global email statistics between a given date range.**  Parent accounts will see aggregated stats for their account and all subuser accounts. Subuser accounts will only see their own stats.
   */
  getStats: (input: {
    /** The number of results to return. */
    limit?: number;
    /** The point in the list to begin retrieving results. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date: string; stats: ({ metrics?: StatsAdvancedGlobalStats })[] })[]>;

  /**
   * **This endpoint allows you to retrieve a list of all of your subusers.**  You can choose to retrieve specific subusers as well as limit the results that come back from the API.
   */
  getSubusers: (input: {
    /** The username of this subuser. */
    username?: string;
    /** The number of results you would like to get in each request. */
    limit?: number;
    /** The number of subusers to skip. */
    offset?: number;
  }) => Promise<(Subuser)[]>;

  /**
   * **This endpoint allows you to create a new subuser.**
   */
  postSubusers: (input: {
    /** The email address of the subuser. */
    email: string;
    /** The IP addresses that should be assigned to this subuser. */
    ips: (string)[];
    /** The password this subuser will use when logging into SendGrid. */
    password: string;
    /** The username for this subuser. */
    username: string;
  }) => Promise<SubuserPost>;

  /**
   * **This endpoint allows you to request the reputations for your subusers.**  Subuser sender reputations give a good idea how well a sender is doing with regards to how recipients and recipient servers react to the mail that is being received. When a bounce, spam report, or other negative action happens on a sent email, it will affect your sender rating.
   */
  getSubusersReputations: (input: {
    usernames?: string;
  }) => Promise<({ reputation: number; username: string })[]>;

  /**
   * **This endpoint allows you to retrieve the email statistics for the given subusers.**  You may retrieve statistics for up to 10 different subusers by including an additional _subusers_ parameter for each additional subuser.
   */
  getSubusersStats: (input: {
    /** Limits the number of results returned per page. */
    limit?: number;
    /** The point in the list to begin retrieving results from. */
    offset?: number;
    /** How to group the statistics. Must be either "day", "week", or "month". */
    aggregated_by?: "day" | "week" | "month";
    /** The subuser you want to retrieve statistics for. You may include this parameter up to 10 times to retrieve statistics for multiple subusers. */
    subusers: string;
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. */
    end_date?: string;
  }) => Promise<CategoryStats>;

  /**
   * **This endpoint allows you to retrieve the monthly email statistics for all subusers over the given date range.**  When using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics: `bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.
   */
  getSubusersStatsMonthly: (input: {
    /** The date of the month to retrieve statistics for. Must be formatted YYYY-MM-DD */
    date: string;
    /** A substring search of your subusers. */
    subuser?: string;
    /** The metric that you want to sort by. Metrics that you can sort by are: `blocks`, `bounces`, `clicks`, `delivered`, `opens`, `requests`, `unique_clicks`, `unique_opens`, and `unsubscribes`.' */
    sort_by_metric?: "blocks" | "bounces" | "clicks" | "delivered" | "opens" | "requests" | "unique_clicks" | "unique_opens" | "unsubscribes";
    /** The direction you want to sort. */
    sort_by_direction?: "desc" | "asc";
    /** Optional field to limit the number of results returned. */
    limit?: number;
    /** Optional beginning point in the list to retrieve from. */
    offset?: number;
  }) => Promise<SubuserStats>;

  /**
   * **This endpoint allows you to retrieve the total sums of each email statistic metric for all subusers over the given date range.**
   */
  getSubusersStatsSums: (input: {
    /** The direction you want to sort.  */
    sort_by_direction?: "desc" | "asc";
    /** The starting date of the statistics to retrieve. Must follow format YYYY-MM-DD. */
    start_date: string;
    /** The end date of the statistics to retrieve. Defaults to today. Must follow format YYYY-MM-DD. */
    end_date?: string;
    /** Limits the number of results returned per page. */
    limit?: number;
    /** The point in the list to begin retrieving results from. */
    offset?: number;
    /** How to group the statistics. Defaults to today. Must follow format YYYY-MM-DD. */
    aggregated_by?: string;
    /** The metric that you want to sort by.  Must be a single metric. */
    sort_by_metric?: string;
  }) => Promise<CategoryStats>;

  /**
   * **This endpoint allows you to enable or disable a subuser.**
   */
  patchSubusersSubuserName: (input: {
    /** Whether or not this subuser is disabled. True means disabled, False means enabled. */
    disabled?: boolean;
    subuser_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to delete a subuser.**  This is a permanent action. Once deleted, a subuser cannot be retrieved.
   */
  deleteSubusersSubuserName: (input: {
    subuser_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you update your subusers' assigned IP.**  Each subuser should be assigned to an IP address from which all of this subuser's mail will be sent. Often, this is the same IP as the parent account, but each subuser can have one or more of their own IP addresses as well.   More information:  * [How to request more IPs](https://sendgrid.com/docs/ui/account-and-settings/dedicated-ip-addresses/) * [Setup Reverse DNS](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-reverse-dns/)
   */
  putSubusersSubuserNameIps: (input: {
    /** The IP addresses you would like to assign to the subuser. */
    body?: (string)[];
    subuser_name: string;
  }) => Promise<{ ips?: (string)[] }>;

  /**
   * Retrieve monitor settings for a subuser
   */
  getSubusersSubuserNameMonitor: (input: {
    /** The name of the subuser for which to retrieve monitor settings. */
    subuser_name: string;
  }) => Promise<Monitor>;

  /**
   * Create monitor settings
   */
  postSubusersSubuserNameMonitor: (input: {
    /** The email address to which Sendgrid should send emails for monitoring. */
    email: string;
    /** The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails. */
    frequency: number;
    /** The name of the subuser for which to retrieve monitor settings. */
    subuser_name: string;
  }) => Promise<Monitor>;

  /**
   * Update Monitor Settings for a subuser
   */
  putSubusersSubuserNameMonitor: (input: {
    /** The email address to which Sendgrid should send emails for monitoring. */
    email: string;
    /** The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails. */
    frequency: number;
    /** The name of the subuser for which to retrieve monitor settings. */
    subuser_name: string;
  }) => Promise<Monitor>;

  /**
   * Delete monitor settings
   */
  deleteSubusersSubuserNameMonitor: (input: {
    /** The name of the subuser for which to retrieve monitor settings. */
    subuser_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrive the monthly email statistics for a specific subuser.**  When using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics: `bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.
   */
  getSubusersSubuserNameStatsMonthly: (input: {
    subuser_name: string;
    /** The date of the month to retrieve statistics for. Must be formatted YYYY-MM-DD */
    date: string;
    /** The metric that you want to sort by. Metrics that you can sort by are: `blocks`, `bounces`, `clicks`, `delivered`, `opens`, `requests`, `unique_clicks`, `unique_opens`, and `unsubscribes`.' */
    sort_by_metric?: string;
    /** The direction you want to sort. */
    sort_by_direction?: "desc" | "asc";
    /** Optional field to limit the number of results returned. */
    limit?: number;
    /** Optional beginning point in the list to retrieve from. */
    offset?: number;
  }) => Promise<SubuserStats>;

  /**
   * **This endpoint allows you to retrieve all email addresses that are currently on your blocks list.**
   */
  getSuppressionBlocks: (input: {
    /** The start of the time range when a blocked email was created (inclusive). This is a unix timestamp. */
    start_time?: number;
    /** The end of the time range when a blocked email was created (inclusive). This is a unix timestamp. */
    end_time?: number;
    /** Limit the number of results to be displayed per page. */
    limit?: number;
    /** The point in the list to begin displaying results. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<BlocksResponse>;

  /**
   * **This endpoint allows you to delete all email addresses on your blocks list.**  There are two options for deleting blocked emails:   1. You can delete all blocked emails by setting `delete_all` to `true` in the request body.  2. You can delete a selection of blocked emails by specifying the email addresses in the `emails` array of the request body.
   */
  deleteSuppressionBlocks: (input: {
    /** Indicates if you want to delete all blocked email addresses. */
    delete_all?: boolean;
    /** The specific blocked email addresses that you want to delete. */
    emails?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a specific email address from your blocks list.**
   */
  getSuppressionBlocksEmail: (input: {
    /** The email address of the specific block. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<BlocksResponse>;

  /**
   * **This endpoint allows you to delete a specific email address from your blocks list.**
   */
  deleteSuppressionBlocksEmail: (input: {
    /** The email address of the specific block. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve all of your bounces.**
   */
  getSuppressionBounces: (input: {
    /** Refers start of the time range in unix timestamp when a bounce was created (inclusive). */
    start_time?: number;
    /** Refers end of the time range in unix timestamp when a bounce was created (inclusive). */
    end_time?: number;
    Accept?: string;
    "on-behalf-of"?: string;
  }, options?: { headers: { Accept: string; "on-behalf-of"?: string } }) => Promise<(BounceResponse)[]>;

  /**
   * **This endpoint allows you to delete all emails on your bounces list.**  There are two options for deleting bounced emails:   1. You can delete all bounced emails by setting `delete_all` to `true` in the request body.  2. You can delete a selection of bounced emails by specifying the email addresses in the `emails` array of the request body.
   */
  deleteSuppressionBounces: (input: {
    /** This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter. */
    delete_all?: boolean;
    /** Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter. */
    emails?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to retrieve a specific bounce by email address.**
   */
  getSuppressionBouncesEmail: (input: {
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(BounceResponse)[]>;

  /**
   * **This endpoint allows you to remove an email address from your bounce list.**
   */
  deleteSuppressionBouncesEmail: (input: {
    body?: unknown;
    email: string;
    /** The email address you would like to remove from the bounce list. */
    email_address: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a list of all invalid email addresses.**
   */
  getSuppressionInvalidEmails: (input: {
    /** Refers start of the time range in unix timestamp when an invalid email was created (inclusive). */
    start_time?: number;
    /** Refers end of the time range in unix timestamp when an invalid email was created (inclusive). */
    end_time?: number;
    /** Limit the number of results to be displayed per page. */
    limit?: number;
    /** Paging offset. The point in the list to begin displaying results. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(InvalidEmail)[]>;

  /**
   * **This endpoint allows you to remove email addresses from your invalid email address list.**  There are two options for deleting invalid email addresses:   1) You can delete all invalid email addresses by setting `delete_all` to true in the request body. 2) You can delete some invalid email addresses by specifying certain addresses in an array in the request body.
   */
  deleteSuppressionInvalidEmails: (input: {
    /** Indicates if you want to remove all email address from the invalid emails list. */
    delete_all?: boolean;
    /** The list of specific email addresses that you want to remove. */
    emails?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a specific invalid email addresses.**
   */
  getSuppressionInvalidEmailsEmail: (input: {
    /** The specific email address of the invalid email entry that you want to retrieve. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(InvalidEmail)[]>;

  /**
   * **This endpoint allows you to remove a specific email address from the invalid email address list.**
   */
  deleteSuppressionInvalidEmailsEmail: (input: {
    /** The specific email address of the invalid email entry that you want to retrieve. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve all spam reports.**
   */
  getSuppressionSpamReports: (input: {
    /** The start of the time range when a spam report was created (inclusive). This is a unix timestamp. */
    start_time?: number;
    /** The end of the time range when a spam report was created (inclusive). This is a unix timestamp. */
    end_time?: number;
    /** Limit the number of results to be displayed per page. */
    limit?: number;
    /** Paging offset. The point in the list to begin displaying results. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SpamReportsResponse>;

  /**
   * **This endpoint allows you to delete your spam reports.**  Deleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.  There are two options for deleting spam reports:   1. You can delete all spam reports by setting the `delete_all` field to `true` in the request body. 2. You can delete a list of select spam reports by specifying the email addresses in the `emails` array of the request body.
   */
  deleteSuppressionSpamReports: (input: {
    /** Indicates if you want to delete all email addresses on the spam report list. */
    delete_all?: boolean;
    /** A list of specific email addresses that you want to remove from the spam report list. */
    emails?: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a specific spam report by email address.**
   */
  getSuppressionSpamReportsEmail: (input: {
    /** The email address of a specific spam report that you want to retrieve. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SpamReportsResponse>;

  /**
   * **This endpoint allows you to delete a specific spam report by email address.**  Deleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.
   */
  deleteSuppressionSpamReportsEmail: (input: {
    /** The email address of a specific spam report that you want to retrieve. */
    email: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a list of all email address that are globally suppressed.**
   */
  getSuppressionUnsubscribes: (input: {
    /** Refers start of the time range in unix timestamp when an unsubscribe email was created (inclusive). */
    start_time?: number;
    /** Refers end of the time range in unix timestamp when an unsubscribe email was created (inclusive). */
    end_time?: number;
    /** The number of results to display on each page. */
    limit?: number;
    /** The point in the list of results to begin displaying global suppressions. */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ created: number; email: string })[]>;

  /**
   * **This endpoint allows you to retrieve a list of all current Teammates.**  You can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.
   */
  getV3Teammates: (input: {
    /** Number of items to return */
    limit?: number;
    /** Paging offset */
    offset?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: ({ address?: string; address2?: string; city?: string; country?: string; email?: string; first_name?: string; is_admin?: boolean; last_name?: string; phone?: string; state?: string; user_type?: "admin" | "owner" | "teammate"; username?: string; website?: string; zip?: string })[] }>;

  /**
   * **This endpoint allows you to invite a Teammate to your account via email.**  You can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.  **Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.
   */
  postV3Teammates: (input: {
    /** New teammate's email */
    email: string;
    /** Set to true if teammate should be an admin user */
    is_admin: boolean;
    /** Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin. */
    scopes: (string)[];
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ email?: string; is_admin?: boolean; scopes?: (unknown)[]; token?: string }>;

  /**
   * **This endpoint allows you to retrieve a list of all pending Teammate invitations.**  Each teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.
   */
  getV3TeammatesPending: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: ({ email?: string; expiration_date?: number; is_admin?: boolean; scopes?: (string)[]; token?: string })[] }>;

  /**
   * **This endpoint allows you to delete a pending teammate invite.**
   */
  deleteV3TeammatesPendingToken: (input: {
    /** The token for the invite you want to delete. */
    token: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<undefined>;

  /**
   * **This endpoint allows you to resend a Teammate invitation.**  Teammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.
   */
  postV3TeammatesPendingTokenResend: (input: {
    /** The token for the invite that you want to resend. */
    token: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ email?: string; is_admin?: boolean; scopes?: (string)[]; token?: string }>;

  /**
   * **This endpoint allows you to retrieve a specific Teammate by username.**  You can retrieve the username's for each of your Teammates using the "Retrieve all Teammates" endpoint.
   */
  getV3TeammatesUsername: (input: {
    /** The username of the teammate that you want to retrieve. */
    username: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ address?: string; address2?: string; city?: string; country?: string; email?: string; first_name?: string; is_admin?: boolean; last_name?: string; phone?: string; scopes?: (unknown)[]; state?: string; user_type?: "admin" | "owner" | "teammate"; username?: string; website?: string; zip?: string }>;

  /**
   * **This endpoint allows you to update a teammate’s permissions.**  To turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.  **Only the parent user or other admin teammates can update another teammate’s permissions.**  **Admin users can only update permissions.**
   */
  patchV3TeammatesUsername: (input: {
    /** Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array. */
    is_admin: boolean;
    /** Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False. */
    scopes: (string)[];
    /** The username of the teammate that you want to retrieve. */
    username: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ address?: string; address2?: string; city?: string; country?: string; email?: string; first_name?: string; is_admin?: boolean; last_name?: string; phone?: string; scopes?: (string)[]; state?: string; user_type?: "admin" | "owner" | "teammate"; username?: string; website?: string; zip?: string }>;

  /**
   * **This endpoint allows you to delete a teammate.**  **Only the parent user or an admin teammate can delete another teammate.**
   */
  deleteV3TeammatesUsername: (input: {
    /** The username of the teammate that you want to retrieve. */
    username: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ errors?: ({ field?: string; message?: string })[] }>;

  /**
   * **This endpoint allows you to retrieve all transactional templates.**
   */
  getTemplates: (input: {
    /** Comma-delimited list specifying which generations of templates to return. Options are `legacy`, `dynamic` or `legacy,dynamic`. */
    generations?: "legacy" | "dynamic" | "legacy,dynamic";
    /** The number of templates to be returned in each page of results */
    page_size: number;
    /** A token corresponding to a specific page of results, as provided by metadata */
    page_token?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ _metadata?: Metadata; result?: (TransactionalTemplatesTemplateLean)[] }>;

  /**
   * **This endpoint allows you to create a transactional template.**
   */
  postTemplates: (input: {
    /** Defines whether the template supports dynamic replacement. */
    generation?: "legacy" | "dynamic";
    /** The name for the new transactional template. */
    name: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplate>;

  /**
   * **This endpoint allows you to retrieve a single transactional template.**
   */
  getTemplatesTemplateId: (input: {
    template_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplate>;

  /**
   * **This endpoint allows you to duplicate a transactional template.**
   */
  postTemplatesTemplateId: (input: {
    /** The name for the new transactional template. */
    name?: string;
    template_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplate>;

  /**
   * **This endpoint allows you to edit the name of a transactional template.**  To edit the template itself, [create a new transactional template version](https://sendgrid.api-docs.io/v3.0/transactional-templates-versions/create-a-new-transactional-template-version).
   */
  patchTemplatesTemplateId: (input: {
    /** The name of the transactional template. */
    name?: string;
    template_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplate>;

  /**
   * **This endpoint allows you to delete a transactional template.**
   */
  deleteTemplatesTemplateId: (input: {
    template_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to create a new version of a template.**
   */
  postTemplatesTemplateIdVersions: (input: {
    /** Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active. */
    active?: 0 | 1;
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** If true, plain_content is always generated from html_content. If false, plain_content is not altered. */
    generate_plain_content?: boolean;
    /** The HTML content of the version. Maximum of 1048576 bytes allowed. */
    html_content?: string;
    /** Name of the transactional template version. */
    name: string;
    /** Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed. */
    plain_content?: string;
    /** Subject of the new transactional template version. */
    subject: string;
    /** For dynamic templates only, the mock json data that will be used for template preview and test sends. */
    test_data?: string;
    template_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplateVersionOutput>;

  /**
   * **This endpoint allows you to retrieve a specific version of a template.**
   */
  getTemplatesTemplateIdVersionsVersionId: (input: {
    /**  The ID of the original template */
    template_id: string;
    /** The ID of the template version */
    version_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplateVersionOutput>;

  /**
   * **This endpoint allows you to edit the content of your template version.**
   */
  patchTemplatesTemplateIdVersionsVersionId: (input: {
    /** Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active. */
    active?: 0 | 1;
    /** The editor used in the UI. */
    editor?: "code" | "design";
    /** If true, plain_content is always generated from html_content. If false, plain_content is not altered. */
    generate_plain_content?: boolean;
    /** The HTML content of the version. Maximum of 1048576 bytes allowed. */
    html_content?: string;
    /** Name of the transactional template version. */
    name: string;
    /** Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed. */
    plain_content?: string;
    /** Subject of the new transactional template version. */
    subject: string;
    /** For dynamic templates only, the mock json data that will be used for template preview and test sends. */
    test_data?: string;
    /**  The ID of the original template */
    template_id: string;
    /** The ID of the template version */
    version_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplateVersionOutput>;

  /**
   * **This endpoint allows you to delete a transactional template version.**
   */
  deleteTemplatesTemplateIdVersionsVersionId: (input: {
    /**  The ID of the original template */
    template_id: string;
    /** The ID of the template version */
    version_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<undefined>;

  /**
   * **This endpoint allows you to activate a version of one of your templates.**
   */
  postTemplatesTemplateIdVersionsVersionIdActivate: (input: {
    /** The ID of the original template */
    template_id: string;
    /** The ID of the template version */
    version_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<TransactionalTemplateVersionOutput>;

  /**
   * **This endpoint allows you to retrieve a list of all tracking settings on your account.**
   */
  getTrackingSettings: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: ({ description?: string; enabled?: boolean; name?: string; title?: string })[] }>;

  /**
   * **This endpoint allows you to retrieve your current click tracking setting.**  Click Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).  Click tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email
   */
  getTrackingSettingsClick: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ClickTracking>;

  /**
   * **This endpoint allows you to enable or disable your current click tracking setting.**  Click Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).  Click tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email
   */
  patchTrackingSettingsClick: (input: {
    /** The setting you want to use for click tracking. */
    enabled?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ClickTracking>;

  /**
   * **This endpoint allows you to retrieve your current setting for Google Analytics.**   Google Analytics helps you understand how users got to your site and what they're doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).  We default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).
   */
  getTrackingSettingsGoogleAnalytics: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<GoogleAnalyticsSettings>;

  /**
   * **This endpoint allows you to update your current setting for Google Analytics.**  Google Analytics helps you understand how users got to your site and what they're doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).  We default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).
   */
  patchTrackingSettingsGoogleAnalytics: (input: {
    /** Indicates if Google Analytics is enabled. */
    enabled?: boolean;
    /** The name of the campaign. */
    utm_campaign?: string;
    /** Used to differentiate ads */
    utm_content?: string;
    /** Name of the marketing medium (e.g. "Email"). */
    utm_medium?: string;
    /** Name of the referrer source.  */
    utm_source?: string;
    /** Any paid keywords. */
    utm_term?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<GoogleAnalyticsSettings>;

  /**
   * **This endpoint allows you to retrieve your current settings for open tracking.**  Open Tracking adds an invisible image at the end of the email which can track email opens.  If the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.  These events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.
   */
  getTrackingSettingsOpen: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ enabled: boolean }>;

  /**
   * **This endpoint allows you to update your current settings for open tracking.**  Open Tracking adds an invisible image at the end of the email which can track email opens.  If the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.  These events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.
   */
  patchTrackingSettingsOpen: (input: {
    /** The new status that you want to set for open tracking. */
    enabled?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ enabled: boolean }>;

  /**
   * **This endpoint allows you to retrieve your current settings for subscription tracking.**  Subscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.
   */
  getTrackingSettingsSubscription: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SubscriptionTrackingSettings>;

  /**
   * **This endpoint allows you to update your current settings for subscription tracking.**  Subscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.
   */
  patchTrackingSettingsSubscription: (input: {
    /** Indicates if subscription tracking is enabled. */
    enabled?: boolean;
    /** The information and HTML for your unsubscribe link.  */
    html_content?: string;
    /** The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server. */
    landing?: string;
    /** The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing. */
    plain_content?: string;
    /** Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate. */
    replace?: string;
    /** The URL where you would like your users sent to unsubscribe. */
    url?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<SubscriptionTrackingSettings>;

  /**
   * **This endpoint allows you to retrieve your user account details.**  Your user's account information includes the user's account type and reputation.
   */
  getUserAccount: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ reputation: number; type: "free" | "paid" }>;

  /**
   * **This endpoint allows you to retrieve the current credit balance for your account.**  Each account has a credit balance, which is a base number of emails it can send before receiving per-email charges. For more information about credits and billing, see [Billing and Plan details information](https://sendgrid.com/docs/ui/account-and-settings/billing/).
   */
  getUserCredits: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ last_reset: string; next_reset: string; overage: number; remain: number; reset_frequency: string; total: number; used: number }>;

  /**
   * **This endpoint allows you to retrieve the email address currently on file for your account.**
   */
  getUserEmail: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ email: string }>;

  /**
   * **This endpoint allows you to update the email address currently on file for your account.**
   */
  putUserEmail: (input: {
    /** The new email address that you would like to use for your account. */
    email?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ email: string }>;

  /**
   * **This endpoint allows you to update your password.**
   */
  putUserPassword: (input: {
    /** The new password you would like to use for your account. */
    new_password: string;
    /** The old password for your account. */
    old_password: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * Get a user's profile
   */
  getUserProfile: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ address: string; address2?: string; city: string; company: string; country: string; first_name: string; last_name: string; phone: string; state: string; website: string; zip: string }>;

  /**
   * **This endpoint allows you to update your current profile details.**  Any one or more of the parameters can be updated via the PATCH `/user/profile` endpoint. You must include at least one when you PATCH.
   */
  patchUserProfile: (input: {
    /** The street address for this user profile. */
    address?: string;
    /** An optional second line for the street address of this user profile. */
    address2?: string;
    /** The city for the user profile. */
    city?: string;
    /** That company that this user profile is associated with. */
    company?: string;
    /** Th country of this user profile. */
    country?: string;
    /** The first name of the user. */
    first_name?: string;
    /** The last name of the user. */
    last_name?: string;
    /** The phone number for the user. */
    phone?: string;
    /** The state for this user. */
    state?: string;
    /** The website associated with this user. */
    website?: string;
    /** The zip code for this user. */
    zip?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<UserProfile>;

  /**
   * **This endpoint allows you to retrieve all cancelled and paused scheduled send information.**  This endpoint will return only the scheduled sends that are associated with a `batch_id`. If you have scheduled a send using the `/mail/send` endpoint and the `send_at` field but no `batch_id`, the send will be scheduled for delivery; however, it will not be returned by this endpoint. For this reason, you should assign a `batch_id` to any scheduled send you may need to pause or cancel in the future.
   */
  getUserScheduledSends: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(UserScheduledSendStatus)[]>;

  /**
   * **This endpoint allows you to cancel or pause a scheduled send associated with a `batch_id`.**  Passing this endpoint a `batch_id` and status will cancel or pause the scheduled send.  Once a scheduled send is set to `pause` or `cancel` you must use the "Update a scheduled send" endpoint to change its status or the "Delete a cancellation or pause from a scheduled send" endpoint to remove the status. Passing a status change to a scheduled send that has already been paused or cancelled will result in a `400` level status code.  If the maximum number of cancellations/pauses are added to a send, a `400` level status code will be returned.
   */
  postUserScheduledSends: (input: {
    /** The batch ID is the identifier that your scheduled mail sends share. */
    batch_id: string;
    /** The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id} */
    status: "pause" | "cancel";
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<UserScheduledSendStatus>;

  /**
   * **This endpoint allows you to retrieve the cancel/paused scheduled send information for a specific `batch_id`.**
   */
  getUserScheduledSendsBatchId: (input: {
    batch_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(UserScheduledSendStatus)[]>;

  /**
   * **This endpoint allows you to update the status of a scheduled send for the given `batch_id`.**  If you have already set a `cancel` or `pause` status on a scheduled send using the "Cancel or pause a scheduled send" endpoint, you can update it's status using this endpoint. Attempting to update a status once it has been set with the "Cancel or pause a scheduled send" endpoint will result in a `400` error.
   */
  patchUserScheduledSendsBatchId: (input: {
    /** The status you would like the scheduled send to have. */
    status: "cancel" | "pause";
    batch_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<unknown>;

  /**
   * **This endpoint allows you to delete the cancellation/pause of a scheduled send.**  Scheduled sends cancelled less than 10 minutes before the scheduled time are not guaranteed to be cancelled.
   */
  deleteUserScheduledSendsBatchId: (input: {
    batch_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve your current Enforced TLS settings.**  The Enforced TLS settings specify whether or not the recipient is required to support TLS or have a valid certificate.  If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.
   */
  getUserSettingsEnforcedTls: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<EnforcedTlsRequestResponse>;

  /**
   * **This endpoint allows you to update your Enforced TLS settings.**  To require TLS from recipients, set `require_tls` to `true`. If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.  > Twilio SendGrid supports TLS 1.1 and higher and does not support older versions of TLS due to security vulnerabilities.
   */
  patchUserSettingsEnforcedTls: (input: {
    /** Indicates if you want to require your recipients to support TLS.  */
    require_tls?: boolean;
    /** Indicates if you want to require your recipients to have a valid certificate. */
    require_valid_cert?: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<EnforcedTlsRequestResponse>;

  /**
   * **This endpoint allows you to retrieve your current account username.**
   */
  getUserUsername: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ user_id: number; username: string }>;

  /**
   * **This endpoint allows you to update the username for your account.**
   */
  putUserUsername: (input: {
    /** The new username you would like to use for your account. */
    username?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ username: string }>;

  /**
   * **This endpoint allows you to retrieve your current event webhook settings.**  If an event type is marked as `true`, then the event webhook will include information about that event.  SendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.  Common uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.
   */
  getUserWebhooksEventSettings: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<EventWebhookResponse>;

  /**
   * **This endpoint allows you to update your current event webhook settings.**  If an event type is marked as `true`, then the event webhook will include information about that event.  SendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.  Common uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.
   */
  patchUserWebhooksEventSettings: (input: {
    /** Receiving server could not or would not accept message. */
    bounce: boolean;
    /** Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event. */
    click: boolean;
    /** Recipient's email server temporarily rejected message. */
    deferred: boolean;
    /** Message has been successfully delivered to the receiving server. */
    delivered: boolean;
    /** You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota */
    dropped: boolean;
    /** Indicates if the event webhook is enabled. */
    enabled: boolean;
    /** Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event. */
    group_resubscribe: boolean;
    /** Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event. */
    group_unsubscribe: boolean;
    /** The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field. */
    oauth_client_id?: string;
    /** This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields. */
    oauth_client_secret?: string;
    /** The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field. */
    oauth_token_url?: string;
    /** Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event. */
    open: boolean;
    /** Message has been received and is ready to be delivered. */
    processed: boolean;
    /** Recipient marked a message as spam. */
    spam_report: boolean;
    /** Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event. */
    unsubscribe: boolean;
    /** The URL that you want the event webhook to POST to. */
    url: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<EventWebhookResponse>;

  /**
   * **This endpoint allows you to retrieve your signed webhook's public key.**  Once you have enabled signing of the Event Webhook, you will need the public key provided to verify the signatures on requests coming from Twilio SendGrid. You can retrieve the public key from this endpoint at any time.  For more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).
   */
  getUserWebhooksEventSettingsSigned: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ public_key: string }>;

  /**
   * **This endpoint allows you to enable or disable signing of the Event Webhook.**  This endpoint takes a single boolean request parameter, `enabled`. You may either enable or disable signing of the Event Webhook using this endpoint. Once enabled, you can retrieve your public key using the `/webhooks/event/settings/signed` endpoint.  For more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).
   */
  patchUserWebhooksEventSettingsSigned: (input: {
    enabled: boolean;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ public_key: string }>;

  /**
   * **This endpoint allows you to test your event webhook by sending a fake event notification post to the provided URL.**  SendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.  Common uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.  >**Tip**: Retry logic for this endpoint differs from other endpoints, which use a rolling 24-hour retry.  If your web server does not return a 2xx response type, we will retry a POST request until we receive a 2xx response or the maximum time of 10 minutes has expired.
   */
  postUserWebhooksEventTest: (input: {
    /** The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields. */
    oauth_client_id?: string;
    /** This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields. */
    oauth_client_secret?: string;
    /** The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields. */
    oauth_token_url?: string;
    /** The URL where you would like the test notification to be sent. */
    url?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve all of your current inbound parse settings.**
   */
  getUserWebhooksParseSettings: (input?: {
    "on-behalf-of"?: string;
  } | { headers?: { "on-behalf-of"?: string } }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ result?: (ParseSetting)[] }>;

  /**
   * **This endpoint allows you to create a new inbound parse setting.**  Creating an Inbound Parse setting requires two pieces of information: a `url` and a `hostname`.  The `hostname` must correspond to a domain authenticated by Twilio SendGrid on your account. If you need to complete domain authentication, you can use the [Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth) or the "Authenticate a domain" endpoint. See "[How to Set Up Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/)" for instructions.  Any email received by the `hostname` will be parsed when you complete this setup. You must also add a Twilio SendGrid MX record to this domain's DNS records. See "[Setting up the Inbound Parse Webhook](https://sendgrid.com/docs/for-developers/parsing-email/setting-up-the-inbound-parse-webhook/)" for full instructions.  The `url` represents a location where the parsed message data will be delivered. Twilio SendGrid will make an HTTP POST request to this `url` with the message data. The `url` must be publicly reachable, and your application must return a `200` status code to signal that the message data has been received.
   */
  postUserWebhooksParseSettings: (input: {
    /** A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`. */
    hostname?: string;
    /** Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email. */
    send_raw?: boolean;
    /** Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain. */
    spam_check?: boolean;
    /** The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL. */
    url?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ParseSetting>;

  /**
   * **This endpoint allows you to retrieve a specific inbound parse setting by hostname.**  You can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.
   */
  getUserWebhooksParseSettingsHostname: (input: {
    /** The hostname associated with the inbound parse setting that you would like to retrieve. */
    hostname: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ParseSetting>;

  /**
   * **This endpoint allows you to update a specific inbound parse setting by hostname.**  You can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.
   */
  patchUserWebhooksParseSettingsHostname: (input: {
    /** A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`. */
    hostname?: string;
    /** Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email. */
    send_raw?: boolean;
    /** Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain. */
    spam_check?: boolean;
    /** The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL. */
    url?: string;
    /** The hostname associated with the inbound parse setting that you would like to retrieve. */
    pathHostname: string;
    "on-behalf-of"?: string;
  }, options?: { params: { hostname: string }; headers?: { "on-behalf-of"?: string } }) => Promise<ParseSetting>;

  /**
   * **This endpoint allows you to delete a specific inbound parse setting by hostname.**  You can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.
   */
  deleteUserWebhooksParseSettingsHostname: (input: {
    /** The hostname associated with the inbound parse setting that you would like to retrieve. */
    hostname: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve the statistics for your Parse Webhook useage.**  SendGrid's Inbound Parse Webhook allows you to parse the contents and attachments of incomming emails. The Parse API can then POST the parsed emails to a URL that you specify. The Inbound Parse Webhook cannot parse messages greater than 30MB in size, including all attachments.  There are a number of pre-made integrations for the SendGrid Parse Webhook which make processing events easy. You can find these integrations in the [Library Index](https://sendgrid.com/docs/Integrate/libraries.html#-Webhook-Libraries).
   */
  getUserWebhooksParseStats: (input: {
    /** The number of statistics to return on each page. */
    limit?: string;
    /** The number of statistics to skip. */
    offset?: string;
    /** How you would like the statistics to by grouped.  */
    aggregated_by?: "day" | "week" | "month";
    /** The starting date of the statistics you want to retrieve. Must be in the format YYYY-MM-DD */
    start_date: string;
    /** The end date of the statistics you want to retrieve. Must be in the format YYYY-MM-DD */
    end_date?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<({ date: string; stats: ({ metrics?: { received: number } })[] })[]>;

  /**
   * **This endpoint allows you to validate an email address.**
   */
  postValidationsEmail: (input: {
    /** The email address that you want to validate. */
    email: string;
    /** A one-word classifier for where this validation originated. */
    source?: string;
  }) => Promise<{ result: { checks: { additional: { has_known_bounces: boolean; has_suspected_bounces: boolean }; domain: { has_mx_or_a_record: boolean; has_valid_address_syntax: boolean; is_suspected_disposable_address: boolean }; local_part: { is_suspected_role_address: boolean } }; email: string; host: string; ip_address: string; local: string; score: number; source?: string; suggestion?: string; verdict: "Valid" | "Risky" | "Invalid" } }>;

  /**
   * **This endpoint allows you to retrieve all the Sender Identities associated with an account.**  This endpoint will return both verified and unverified senders.  You can limit the number of results returned using the `limit`, `lastSeenID`, and `id` query string parameters.  * `limit` allows you to specify an exact number of Sender Identities to return. * `lastSeenID` will return senders with an ID number occuring after the passed in ID. In other words, the `lastSeenID` provides a starting point from which SendGrid will iterate to find Sender Identities associated with your account. * `id` will return information about only the Sender Identity passed in the request.
   */
  getVerifiedSenders: (input: {
    limit?: number;
    lastSeenID?: number;
    id?: number;
  }) => Promise<{ results?: (VerifiedSenderResponseSchema)[] }>;

  /**
   * **This endpoint allows you to create a new Sender Identify**.  Upon successful submission of a `POST` request to this endpoint, an identity will be created, and a verification email will be sent to the address assigned to the `from_email` field. You must complete the verification process using the sent email to fully verify the sender.  If you need to resend the verification email, you can do so with the Resend Verified Sender Request, `/resend/{id}`, endpoint.  If you need to authenticate a domain rather than a Single Sender, see the [Domain Authentication API](https://sendgrid.api-docs.io/v3.0/domain-authentication/authenticate-a-domain).
   */
  postVerifiedSenders: (input: {
    address?: string;
    address2?: string;
    city?: string;
    country?: string;
    from_email: string;
    from_name?: string;
    nickname: string;
    reply_to: string;
    reply_to_name?: string;
    state?: string;
    zip?: string;
  }) => Promise<VerifiedSenderResponseSchema>;

  /**
   * **This endpoint returns a list of domains known to implement DMARC and categorizes them by failure type — hard failure or soft failure**.  Domains listed as hard failures will not deliver mail when used as a [Sender Identity](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/) due to the domain's DMARC policy settings.  For example, using a `yahoo.com` email address as a Sender Identity will likely result in the rejection of your mail. For more information about DMARC, see [Everything about DMARC](https://sendgrid.com/docs/ui/sending-email/dmarc/).
   */
  getVerifiedSendersDomains: () => Promise<{ results: { hard_failures: (string)[]; soft_failures: (string)[] } }>;

  /**
   * **This endpoint allows you to resend a verification email to a specified Sender Identity**.  Passing the `id` assigned to a Sender Identity to this endpoint will resend a verification email to the `from_address` associated with the Sender Identity. This can be useful if someone loses their verification email or needs to have it resent for any other reason.  You can retrieve the IDs associated with Sender Identities by passing a "Get All Verified Senders" endpoint.
   */
  postVerifiedSendersResendId: (input: {
    id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to determine which of SendGrid’s verification processes have been completed for an account**.  This endpoint returns boolean values, `true` and `false`, for [Domain Authentication](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#domain-authentication), `domain_verified`, and [Single Sender Verification](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#single-sender-verification), `sender_verified`, for the account.  An account may have one, both, or neither verification steps completed. If you need to authenticate a domain rather than a Single Sender, see the "Authenticate a domain" endpoint.
   */
  getVerifiedSendersStepsCompleted: () => Promise<{ results?: { domain_verified?: boolean; sender_verified?: boolean } }>;

  /**
   * **This endpoint allows you to verify a sender requests.**  The token is generated by SendGrid and included in a verification email delivered to the address that's pending verification.
   */
  getVerifiedSendersVerifyToken: (input: {
    token: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to update an existing Sender Identity**.  Pass the `id` assigned to a Sender Identity to this endpoint as a path parameter. Include any fields you wish to update in the request body in JSON format.  You can retrieve the IDs associated with Sender Identities by passing a `GET` request to the Get All Verified Senders endpoint, `/verified_senders`.  **Note:** Unlike a `PUT` request, `PATCH` allows you to update only the fields you wish to edit. Fields that are not passed as part of a request will remain unaltered.
   */
  patchVerifiedSendersId: (input: {
    address?: string;
    address2?: string;
    city?: string;
    country?: string;
    from_email: string;
    from_name?: string;
    nickname: string;
    reply_to: string;
    reply_to_name?: string;
    state?: string;
    zip?: string;
    id: string;
  }) => Promise<VerifiedSenderResponseSchema>;

  /**
   * **This endpoint allows you to delete a Sender Identity**.  Pass the `id` assigned to a Sender Identity to this endpoint to delete the Sender Identity from your account.  You can retrieve the IDs associated with Sender Identities using the "Get All Verified Senders" endpoint.
   */
  deleteVerifiedSendersId: (input: {
    id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint is used to share DNS records with a colleagues**  Use this endpoint to send SendGrid-generated DNS record information to a co-worker so they can enter it into your DNS provider to validate your domain and link branding.   What type of records are sent will depend on whether you have chosen Automated Security or not. When using Automated Security, SendGrid provides you with three CNAME records. If you turn Automated Security off, you are instead given TXT and MX records.  If you pass a `link_id` to this endpoint, the generated email will supply the DNS records necessary to complete [Link Branding](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-link-branding/) setup. If you pass a `domain_id` to this endpoint, the generated email will supply the DNS records needed to complete [Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/). Passing both IDs will generate an email with the records needed to complete both setup steps.  You can retrieve all your domain IDs from the returned `id` fields for each domain using the "List all authenticated domains" endpoint. You can retrieve all of your link IDs using the "Retrieve all branded links" endpoint.
   */
  postWhitelabelDnsEmail: (input: {
    /** The ID of your SendGrid domain record. */
    domain_id: number;
    /** The email address to send the DNS information to. */
    email: string;
    link_id: number;
    /** A custom text block to include in the email body sent with the records. */
    message?: string;
  }) => Promise<undefined>;

  /**
   * **This endpoint allows you to retrieve a list of all domains you have authenticated.**
   */
  getWhitelabelDomains: (input: {
    /** Number of domains to return. */
    limit?: number;
    /** Paging offset. */
    offset?: number;
    /** Exclude subuser domains from the result. */
    exclude_subusers?: boolean;
    /** The username associated with an authenticated domain. */
    username?: string;
    /** Search for authenticated domains. */
    domain?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<DomainAuthentication200Response>;

  /**
   * **This endpoint allows you to authenticate a domain.**  If you are authenticating a domain for a subuser, you have two options: 1. Use the "username" parameter. This allows you to authenticate a domain on behalf of your subuser. This means the subuser is able to see and modify the authenticated domain. 2. Use the Association workflow (see Associate Domain section). This allows you to authenticate a domain created by the parent to a subuser. This means the subuser will default to the assigned domain, but will not be able to see or modify that authenticated domain. However, if the subuser authenticates their own domain it will overwrite the assigned domain.
   */
  postWhitelabelDomains: (input: {
    /** Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation. */
    automatic_security?: boolean;
    /** Add a custom DKIM selector. Accepts three letters or numbers. */
    custom_dkim_selector?: string;
    /** Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security. */
    custom_spf?: boolean;
    /** Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain. */
    default?: boolean;
    /** Domain being authenticated. */
    domain: string;
    /** The IP addresses that will be included in the custom SPF record for this authenticated domain. */
    ips?: (string)[];
    /** The subdomain to use for this authenticated domain. */
    subdomain?: string;
    /** The username associated with this domain. */
    username?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<AuthenticationDomain>;

  /**
   * **This endpoint allows you to retrieve the default authentication for a domain.**  When creating or updating a domain authentication, you can set the domain as a default. The default domain will be used to send all mail. If you have multiple authenticated domains, the authenticated domain matching the domain of the From address will be used, and the default will be overridden.  This endpoint will return a default domain and its details only if a default is set. You are not required to set a default. If you do not set a default domain, this endpoint will return general information about your domain authentication status.
   */
  getWhitelabelDomainsDefault: (input: {
    /** The domain to find a default authentication. */
    domain?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<DomainAuthentication200Response>;

  /**
   * **This endpoint allows you to retrieve all of the authenticated domains that have been assigned to a specific subuser.**  Authenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.
   */
  getWhitelabelDomainsSubuser: (input: {
    /** Username for the subuser to find associated authenticated domain. */
    username: string;
  }) => Promise<DomainAuthenticationDomainSpf>;

  /**
   * **This endpoint allows you to disassociate a specific authenticated domain from a subuser.**  Authenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.
   */
  deleteWhitelabelDomainsSubuser: (input: {
    /** Username for the subuser to find associated authenticated domain. */
    username?: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a specific authenticated domain.**
   */
  getWhitelabelDomainsDomainId: (input: {
    domain_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<AuthenticationDomain>;

  /**
   * **This endpoint allows you to update the settings for an authenticated domain.**
   */
  patchWhitelabelDomainsDomainId: (input: {
    /** Indicates whether to generate a custom SPF record for manual security. */
    custom_spf?: boolean;
    /** Indicates whether this is the default authenticated domain. */
    default?: boolean;
    domain_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<DomainAuthentication200Response>;

  /**
   * **This endpoint allows you to delete an authenticated domain.**
   */
  deleteWhitelabelDomainsDomainId: (input: {
    domain_id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to associate a specific authenticated domain with a subuser.**  Authenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.
   */
  postWhitelabelDomainsDomainIdSubuser: (input: {
    /** Username to associate with the authenticated domain. */
    username: string;
    /** ID of the authenticated domain to associate with the subuser */
    domain_id: number;
  }) => Promise<DomainAuthenticationDomainSpf>;

  /**
   * **This endpoint allows you to add an IP address to an authenticated domain.**
   */
  postWhitelabelDomainsIdIps: (input: {
    /** IP to associate with the domain. Used for manually specifying IPs for custom SPF. */
    ip: string;
    /** ID of the domain to which you are adding an IP */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<DomainAuthenticationDomainSpf>;

  /**
   * **This endpoint allows you to remove an IP address from that domain's authentication.**
   */
  deleteWhitelabelDomainsIdIpsIp: (input: {
    /** ID of the domain to delete the IP from. */
    id: number;
    /** IP to remove from the domain. */
    ip: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<DomainAuthenticationDomainSpf>;

  /**
   * **This endpoint allows you to validate an authenticated domain. If it fails, it will return an error message describing why the domain could not be validated.**
   */
  postWhitelabelDomainsIdValidate: (input: {
    /** ID of the domain to validate. */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id?: number; valid?: boolean; validation_results?: { dkim1?: { reason?: string | null; valid?: boolean }; dkim2?: { reason?: string | null; valid?: boolean }; mail_cname?: { reason?: string | null; valid?: boolean }; spf?: { reason?: string | null; valid?: boolean } } }>;

  /**
   * **This endpoint allows you to retrieve all of the Reverse DNS records created by this account.**  You may include a search key by using the `ip` query string parameter. This enables you to perform a prefix search for a given IP segment (e.g., `?ip="192."`).  Use the `limit` query string parameter to reduce the number of records returned. All records will be returned if you have fewer records than the specified limit.  The `offset` query string parameter allows you to specify a non-zero index from which records will be returned. For example, if you have ten records, `?offset=5` will return the last five records (at indexes 5 through 9). The list starts at index zero.
   */
  getWhitelabelIps: (input: {
    /** The maximum number of results to retrieve. */
    limit?: number;
    /** The point in the list of results to begin retrieving IP addresses from. */
    offset?: number;
    /** The IP address segment that you'd like to use in a prefix search. */
    ip?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(ReverseDns)[]>;

  /**
   * **This endpoint allows you to set up reverse DNS.**
   */
  postWhitelabelIps: (input: {
    /** The root, or sending, domain that will be used to send message from the IP address. */
    domain: string;
    /** The IP address for which you want to set up reverse DNS. */
    ip: string;
    /** The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain. */
    subdomain?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ReverseDns>;

  /**
   * **This endpoint allows you to retrieve a reverse DNS record.**  You can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.
   */
  getWhitelabelIpsId: (input: {
    /** The ID of the reverse DNS record that you would like to retrieve. */
    id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<ReverseDns>;

  /**
   * **This endpoint allows you to delete a reverse DNS record.**  A call to this endpoint will respond with a 204 status code if the deletion was successful.  You can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.
   */
  deleteWhitelabelIpsId: (input: {
    /** The ID of the reverse DNS record that you would like to retrieve. */
    id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to validate a reverse DNS record.**  Always check the `valid` property of the response’s `validation_results.a_record` object. This field will indicate whether it was possible to validate the reverse DNS record. If the `validation_results.a_record.valid` is `false`, this indicates only that Twilio SendGrid could not determine the validity your reverse DNS record — it may still be valid.  If validity couldn’t be determined, you can check the value of `validation_results.a_record.reason` to find out why.  You can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.
   */
  postWhitelabelIpsIdValidate: (input: {
    /** The ID of the reverse DNS record that you would like to validate. */
    id: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id: number; valid: true | false; validation_results: { a_record?: { reason: string | null; valid: true | false } } }>;

  /**
   * **This endpoint allows you to retrieve all branded links**.  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  getWhitelabelLinks: (input: {
    /** Limits the number of results returned per page. */
    limit?: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<(LinkBranding200Response)[]>;

  /**
   * **This endpoint allows you to create a new branded link.**  To create the link branding, supply the root domain and, optionally, the subdomain — these go into separate fields in your request body. The root domain should match your FROM email address. If you provide a  subdomain, it must be different from the subdomain you used for authenticating your domain.  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  postWhitelabelLinks: (input: {
    /** Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically. */
    default?: true | false;
    /** The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address. */
    domain: string;
    /** The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain. */
    subdomain?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<LinkBranding200Response>;

  /**
   * **This endpoint allows you to retrieve the default branded link.**  The default branded link is the actual URL to be used when sending messages. If you have more than one branded link, the default is determined by the following order:  * The validated branded link marked as `default` (set when you call the "Create a branded link" endpoint or by calling the "Update a branded link" endpoint on an existing link) * Legacy branded links (migrated from the whitelabel wizard) * Default SendGrid-branded links (i.e., `100.ct.sendgrid.net`)  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  getWhitelabelLinksDefault: (input: {
    /** The domain to match against when finding the default branded link. */
    domain?: string;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<LinkBranding200Response>;

  /**
   * **This endpoint allows you to retrieve the branded link associated with a subuser.**  Link branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and then validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).
   */
  getWhitelabelLinksSubuser: (input: {
    /** The username of the subuser to retrieve associated branded links for. */
    username: string;
  }) => Promise<LinkBranding200Response>;

  /**
   * **This endpoint allows you to take a branded link away from a subuser.**  Link branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).  Your request will receive a response with a 204 status code if the disassociation was successful.
   */
  deleteWhitelabelLinksSubuser: (input: {
    /** The username of the subuser account that you want to disassociate a branded link from. */
    username: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to retrieve a specific branded link by providing its ID.**  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  getWhitelabelLinksId: (input: {
    /** The ID of the branded link you want to retrieve. */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<LinkBranding200Response>;

  /**
   * **This endpoint allows you to update a specific branded link. You can use this endpoint to change a branded link's default status.**  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  patchWhitelabelLinksId: (input: {
    /** Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically. */
    default?: true | false;
    /** The ID of the branded link you want to retrieve. */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<LinkBranding200Response>;

  /**
   * **This endpoint allows you to delete a branded link.**  Your request will receive a response with a 204 status code if the deletion was successful. The call does not return the link's details, so if you wish to record these make sure you call the  "Retrieve a branded link" endpoint *before* you request its deletion.  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  deleteWhitelabelLinksId: (input: {
    /** The ID of the branded link you want to retrieve. */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * **This endpoint allows you to validate a branded link.**  You can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.
   */
  postWhitelabelLinksIdValidate: (input: {
    /** The ID of the branded link that you want to validate. */
    id: number;
    "on-behalf-of"?: string;
  }, options?: { headers?: { "on-behalf-of"?: string } }) => Promise<{ id: number; valid: true | false; validation_results: { domain_cname: { reason: string | null; valid: true | false }; owner_cname?: { reason: string | null; valid: true | false } } }>;

  /**
   * **This endpoint allows you to associate a branded link with a subuser account.**  Link branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).
   */
  postWhitelabelLinksLinkIdSubuser: (input: {
    /** The username of the subuser account that you want to associate the branded link with. */
    username?: string;
    /** The ID of the branded link you want to associate. */
    link_id: number;
  }) => Promise<LinkBranding200Response>;
};

export * from "./schemas.js";
