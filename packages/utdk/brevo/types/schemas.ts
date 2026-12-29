export type GetWebhook = {
  /** Authentication header to be send with the webhook requests */
  auth?: { [key: string]: unknown };
  /** Batching configuration of the webhook, we send batched webhooks if its true */
  batched?: boolean;
  /** Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  createdAt: string;
  /** Description of the webhook */
  description: string;
  events: (string)[];
  headers?: ({ [key: string]: unknown })[];
  /** ID of the webhook */
  id: number;
  /** Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  modifiedAt: string;
  /** Type of webhook (marketing, transactional, or inbound) */
  type: "marketing" | "transactional" | "inbound";
  /** Inbound domain of the webhook, only returned for inbound type webhooks */
  domain?: string;
  /** URL of the webhook */
  url: string;
};

/** A contact's membership status in a single consent group. */
export type ConsentGroupItem = {
  /** ID of the consent group */
  id: number;
  /** The contact's subscription status within this consent group */
  status: "subscribed" | "unsubscribed";
};

export type GetContactDetails = {
  /** Set of attributes of the contact */
  attributes: { [key: string]: unknown };
  /** Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  createdAt: string;
  /** Email address of the contact for which you requested the details */
  email?: string;
  /** Blacklist status for email campaigns (true=blacklisted, false=not blacklisted) */
  emailBlacklisted: boolean;
  /** ID of the contact for which you requested the details */
  id: number;
  listIds: (number)[];
  listUnsubscribed?: (number)[];
  /** Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  modifiedAt: string;
  /** Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted) */
  smsBlacklisted: boolean;
  /** Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted) */
  whatsappBlacklisted: boolean;
  /** Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account. */
  consentGroups?: (ConsentGroupItem)[];
};

export type GetContacts = {
  contacts: (GetContactDetails)[];
  /** Number of contacts */
  count: number;
};

export type GetFolder = {
  /** ID of the folder */
  id: number;
  /** Name of the folder */
  name: string;
  /** Number of blacklisted contacts in the folder */
  totalBlacklisted: number;
  /** Number of contacts in the folder */
  totalSubscribers: number;
  /** Number of unique contacts in the folder */
  uniqueSubscribers: number;
};

export type CreateUpdateFolder = {
  /** Name of the folder */
  name?: string;
};

export type GetList = {
  /** ID of the list */
  id: number;
  /** Name of the list */
  name: string;
  /** Number of blacklisted contacts in the list */
  totalBlacklisted: number;
  /** Number of contacts in the list */
  totalSubscribers: number;
  /** Number of unique contacts in the list */
  uniqueSubscribers: number;
};

export type GetCampaignStats = {
  /** Numbers of times your email has been opened automatically through Apple MPP. */
  appleMppOpens: number;
  /** Number of total clicks for the campaign */
  clickers: number;
  /** Number of complaints (Spam reports) for the campaign */
  complaints: number;
  /** Number of deferred emails for the campaign */
  deferred?: number;
  /** Number of delivered emails for the campaign */
  delivered: number;
  /** Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails */
  estimatedViews?: number;
  /** Number of hard bounces for the campaign */
  hardBounces: number;
  /** List Id of email campaign (only in case of get email campaign(s)(not for global stats)) */
  listId?: number;
  /** Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens. */
  opensRate: number;
  /** Total number of non-delivered campaigns for a particular campaign id. */
  returnBounce?: number;
  /** Number of sent emails for the campaign */
  sent: number;
  /** Number of softbounce for the campaign */
  softBounces: number;
  /** Recipients without any privacy protection option enabled in their email email client */
  trackableViews: number;
  /** Rate of recipients without any privacy protection option enabled in their email client */
  trackableViewsRate?: number;
  /** Number of unique clicks for the campaign */
  uniqueClicks: number;
  /** Number of unique openings for the campaign */
  uniqueViews: number;
  /** Number of unsubscription for the campaign */
  unsubscriptions: number;
  /** Number of openings for the campaign */
  viewed: number;
};

export type PostContactInfo = {
  contacts: { failure?: (string)[] | (number)[]; processId?: number; success?: (string)[] | (number)[]; total?: number };
};

/** A consent group representing a category of contact opt-in/opt-out preferences. */
export type ConsentGroup = {
  /** Unique identifier for the consent group */
  id: number;
  /** Display name of the consent group */
  name: string;
  /** Optional description of the consent group */
  description?: string;
  /** Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup. */
  signupMode: "manual" | "automatic";
  /** Number of contacts currently in this consent group */
  contactsCount: number;
  /** Whether this is a system-created default consent group */
  isDefault: boolean;
  /** UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  createdAt: string;
  /** UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  updatedAt: string;
};

/** Paginated list of consent groups. */
export type ConsentGroupsListResponse = {
  /** List of consent groups matching the filter */
  consentGroups: (ConsentGroup)[];
  /** Total number of consent groups matching the filter */
  total: number;
  /** Maximum number of results returned */
  limit: number;
  /** Number of results skipped */
  offset: number;
};

/** Request body for creating a consent group. */
export type CreateConsentGroupRequest = {
  /** Unique name for the consent group (max 255 characters) */
  name: string;
  /** Optional description (max 500 characters) */
  description?: string;
  /** Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup. */
  signupMode: "manual" | "automatic";
  /** Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time. */
  listIds?: (number)[];
};

/** Request body for updating a consent group. At least one field must be provided. */
export type UpdateConsentGroupRequest = {
  /** New name for the consent group (max 255 characters) */
  name?: string;
  /** New description (max 500 characters) */
  description?: string;
  /** New signup mode */
  signupMode?: "manual" | "automatic";
};

export type GetExtendedCampaignOverview = { attachmentFile?: string; abTesting?: boolean; id: number; name: string; previewText?: string; scheduledAt?: string; sendAtBestTime?: boolean; splitRule?: number; status: "draft" | "sent" | "archive" | "queued" | "suspended" | "in_process" | "in_review" | "cancelling" | "cancelled"; subject?: string; subjectA?: string; subjectB?: string; type: "classic" | "trigger"; winnerCriteria?: string; winnerDelay?: number } & { attachmentUrl?: string; createdAt: string; emailExpirationDate?: { duration?: number; unit?: "days" | "weeks" | "months" }; footer: string; header: string; htmlContent: string; inlineImageActivation?: boolean; mirrorActive?: boolean; modifiedAt: string; recurring?: boolean; replyTo: string; returnBounce?: number; sender: { email?: string; id?: number; name?: string }; sentDate?: string; shareLink?: string; tag?: string; tags?: (string)[]; testSent: boolean; toField?: string; utmCampaignValue?: string; utmContent?: string; utmID?: number; utmId?: string; utmMedium?: string; utmSource?: string; utmTerm?: string };

export type GetCampaignRecipients = {
  /** Segment IDs excluded from the campaign */
  excludedSegments?: (number)[];
  exclusionLists: (number)[];
  lists: (number)[];
  /** Segment IDs included in the campaign */
  segments?: (number)[];
};

export type GetDeviceBrowserStats = {
  /** Number of total clicks for the campaign using the particular browser */
  clickers: number;
  /** Number of unique clicks for the campaign using the particular browser */
  uniqueClicks: number;
  /** Number of unique openings for the campaign using the particular browser */
  uniqueViews: number;
  /** Number of openings for the campaign using the particular browser */
  viewed: number;
};

export type GetExtendedCampaignStats = {
  /** List-wise statistics of the campaign. */
  campaignStats: (GetCampaignStats)[];
  /** Overall statistics of the campaign */
  globalStats: GetCampaignStats;
  /** Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`. */
  linksStats: { [key: string]: number | undefined };
  /** Number of clicks on mirror link */
  mirrorClick: number;
  /** Number of remaining emails to send */
  remaining: number;
  /** Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`. */
  statsByBrowser?: { [key: string]: GetDeviceBrowserStats | undefined };
  statsByDevice?: { desktop?: { [key: string]: GetDeviceBrowserStats | undefined }; mobile?: { [key: string]: GetDeviceBrowserStats | undefined }; tablet?: { [key: string]: GetDeviceBrowserStats | undefined }; unknown?: { [key: string]: GetDeviceBrowserStats | undefined } };
  /** Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`. */
  statsByDomain?: { [key: string]: GetCampaignStats | undefined };
};

/** Information on clicked links for a particular version */
export type AbTestVersionClicks = ({ clickRate: string; clicksCount: number; link: string })[];

/** Percentage of a particular event for both versions */
export type AbTestVersionStats = {
  /** percentage of an event for version A */
  "Version A": string;
  /** percentage of an event for version B */
  "Version B": string;
};

export type SendReport = {
  /** Custom attributes for the report email. */
  email: { body: string; to: (string)[] };
  /** Language of email content for campaign report sending. */
  language?: "fr" | "es" | "pt" | "it" | "de" | "en";
};

export type SendTestEmail = {
  /** List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. Per-request and daily limits apply, see the endpoint description_.  */
  emailTo?: (string)[];
};

/** Status of the campaign */
export type UpdateCampaignStatus = {
  /** Note:- **replicateTemplate** status will be available **only for template type campaigns.**  */
  status?: "suspended" | "archive" | "darchive" | "sent" | "queued" | "replicate" | "replicateTemplate" | "cancel" | "draft";
};

export type GetSmsCampaignOverview = {
  /** Content of the SMS Campaign */
  content: string;
  /** Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  createdAt: string;
  /** ID of the SMS Campaign */
  id: number;
  /** UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  modifiedAt: string;
  /** Name of the SMS Campaign */
  name: string;
  /** A recognizable prefix added as the Brand Name before the message content. Empty string if not set. */
  organisationPrefix?: string;
  /** UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled. */
  scheduledAt?: string;
  /** Sender of the SMS Campaign */
  sender: string;
  /** UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'. */
  sentDate?: string;
  /** Status of the SMS Campaign */
  status: "draft" | "sent" | "archive" | "queued" | "suspended" | "inProcess";
  /** Instructions to unsubscribe from future communications. Empty string if not set. */
  unsubscribeInstruction?: string;
};

export type GetSmsCampaignStats = {
  /** Number of replies to the SMS */
  answered: number;
  /** Number of delivered SMS */
  delivered: number;
  /** Number of hardbounced SMS */
  hardBounces: number;
  /** Number of processing SMS */
  processing: number;
  /** Number of sent SMS */
  sent: number;
  /** Number of softbounced SMS */
  softBounces: number;
  /** Number of unsubscription SMS */
  unsubscriptions: number;
};

export type GetSmtpTemplateOverview = {
  /** Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  createdAt: string;
  /** It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call. */
  doiTemplate?: boolean;
  /** HTML content of the template */
  htmlContent: string;
  /** ID of the template */
  id: number;
  /** Status of template (true=active, false=inactive) */
  isActive: boolean;
  /** Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ) */
  modifiedAt: string;
  /** Name of the template */
  name: string;
  /** Email defined as the "Reply to" for the template */
  replyTo: string;
  sender: { email?: string; id?: string; name?: string };
  /** Subject of the template */
  subject: string;
  /** Tag of the template */
  tag: string;
  /** Status of test sending for the template (true=test email has been sent, false=test email has not been sent) */
  testSent: boolean;
  /** Customisation of the "to" field for the template */
  toField: string;
  /** Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID. */
  customTemplateId?: string;
};

export type SendTransacSms = { organisationPrefix?: string; recipient: string; sender: string; tag?: string | (string)[]; type?: "transactional" | "marketing"; unicodeEnabled?: boolean; webUrl?: string; params?: { [key: string]: unknown } } & { templateId: number; content?: unknown } | { content: string; templateId?: unknown };
