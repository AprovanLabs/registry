import type { AbTestVersionClicks, AbTestVersionStats, ConsentGroup, ConsentGroupsListResponse, GetCampaignRecipients, GetCampaignStats, GetContactDetails, GetContacts, GetExtendedCampaignOverview, GetExtendedCampaignStats, GetFolder, GetList, GetSmsCampaignOverview, GetSmsCampaignStats, GetSmtpTemplateOverview, GetWebhook, PostContactInfo, SendTransacSms } from "./schemas.js";

export type BrevoClient = {
  /**
   * Retrieves details of your Brevo account.  **Use this to:** - Get account information (email, name, company, address) - Check plan details (type, credits, expiration) - Get relay information (for transactional emails) - Check Marketing Automation status - Access organization and user identifiers  **Key information returned:** - Complete account details (organization ID, user ID, company information) - Address and contact information - Plan configurations and credit allocations across different verticals - Marketing Automation settings and tracker key (when enabled) - SMTP relay configuration for transactional emails - Enterprise features availability status  **Important considerations:** - Provides comprehensive account overview for billing and configuration management - Essential for understanding current plan limitations and feature availability - Marketing Automation key is only returned when Marketing Automation is enabled on the account - Plan verticals show detailed breakdown across Marketing, Chat, and CRM categories (only returned when plan verticals are available) - Relay configuration crucial for transactional email setup and deliverability - Enterprise status determines access to advanced features and sub-account management 
   */
  getAccount: () => Promise<{ organization_id: string; user_id: number; enterprise: boolean; companyName: string; email: string; firstName: string; lastName: string } & { address?: { city: string; country: string; street: string; zipCode: string } } & { marketingAutomation?: { enabled: boolean; key?: string }; plan: ({ credits: number; creditsType: "sendLimit"; endDate?: string; startDate?: string; type: "payAsYouGo" | "free" | "subscription" | "sms" })[]; planVerticals?: ({ planCategory: "Marketing" | "Chat" | "CRM"; planType: string; name: string; status: "active" | "inactive"; startDate?: string; endDate?: string; users?: { purchasedSeats: string; usedSeats: string }; credits?: string })[]; relay: { data: { port: number; relay: string; userName: string }; enabled: boolean } }>;

  /**
   * Retrieves a list of all email senders from your Brevo account with optional filtering.  **Use this to:** - Get all available senders for email campaign setup - Find sender details including ID, name, and email address - Filter senders by IP address for dedicated IP users - Filter senders by domain for domain-specific configurations - Monitor sender configuration and status  **Key information returned:** - Sender details (ID, name, email address) - Sender status and verification information - Associated IP addresses and domains (for dedicated IP accounts) - Sender configuration settings  **Important considerations:** - Standard accounts show empty IP arrays, dedicated IP accounts show IP assignments - Filtering by IP only available for accounts with dedicated IPs - Domain filtering helps organize senders by business units or brands - Sender status indicates if sender is active and ready for campaign use - Email verification required before sender can be used in campaigns 
   */
  getSenders: (input: {
    /** Filter your senders for a specific ip. **Available for dedicated IP usage only**  */
    ip?: string;
    /** Filter your senders for a specific domain */
    domain?: string;
  }) => Promise<{ senders?: ({ active: boolean; email: string; id: number; ips: ({ domain: string; ip: string; weight: number })[]; name: string })[] }>;

  /**
   * Creates a new email sender in your Brevo account.  **Use this to:** - Add new senders for email campaigns - Configure sender identity (name and email) - Associate dedicated IPs with the sender (for dedicated IP accounts) - Set up domain-based sender configurations  **Key information returned:** - Created sender ID - DKIM and SPF configuration status - Success confirmation  **Important considerations:** - Verification email sent to specified sender address - DKIM and SPF configuration affects deliverability - Dedicated IP accounts require IP association during creation - IP weights must sum to 100 when specified - Sender must be verified before use in campaigns 
   */
  createSender: (input: {
    /** From email to use for the sender. A verification email will be sent to this address. */
    email: string;
    /** **Mandatory in case of dedicated IP**. IPs to associate to the sender. Not required for standard accounts. */
    ips?: ({ domain: string; ip: string; weight?: number })[];
    /** From Name to use for the sender */
    name: string;
  }) => Promise<{ dkimError?: boolean; id: number; spfError?: boolean }>;

  /**
   * Retrieves all domains associated with the account.  Use this to: - List all domains - Verify domain existence - Check domain authentication and verification status - Monitor domain configuration and provider information - Review domain creation history and ownership  Key information returned: - Domain details (ID, name, authentication status) - Verification and authentication states - Associated IP addresses and DNS providers - Creator information and creation timestamps - Pagination information for large domain lists
   */
  getDomains: () => Promise<{ domains: ({ id: string; domain_name: string; authenticated: boolean; verified: boolean; ip?: string | null; provider: string; creator: { id: string; email: string; creationDate: string } })[]; count: number; current_page: number; total_pages: number }>;

  /**
   * Creates a new domain in Brevo.  Use this to: - Add new domains for sending emails - Set up domain authentication for better deliverability - Configure DNS records for email authentication - Establish domain-based sender identities  Key information returned: - Created domain ID and configuration - Required DNS records for authentication - Domain provider detection results - Setup instructions and next steps
   */
  createDomain: (input: {
    /** Domain name to be added */
    name: string;
  }) => Promise<{ id: number; domain_name: string; domain_provider?: string; message: string; dns_records?: { brevo_code: { host_name: string; type: string; value: string; status: boolean }; dkim_record: { host_name: string; type: string; value: string; status: boolean }; dmarc_record: { host_name: string; type: string; value: string; status: boolean } } }>;

  /**
   * Retrieves configuration of a specific domain, to know if the domain is valid or not.  Use this to: - Check domain configuration - Validate a domain configuration - Monitor DNS record status - Troubleshoot authentication issues  Key information returned: - Domain verification and authentication status - DNS records configuration and validation status - Detailed authentication requirements
   */
  getDomainConfiguration: (input: {
    /** Domain name */
    domainName: string;
  }) => Promise<{ domain: string; verified: boolean; authenticated: boolean; dns_records: { brevo_code: { host_name: string; type: string; value: string; status: boolean }; dkim_record: { host_name: string; type: string; value: string; status: boolean }; dmarc_record: { host_name: string; type: string; value: string; status: boolean } } }>;

  /**
   * Deletes a domain from Brevo.  Use this to: - Remove existing domains - Clean up unused domain configurations - Remove test domains  Key information returned: - Success confirmation message
   */
  deleteDomain: (input: {
    /** Domain name */
    domainName: string;
  }) => Promise<undefined>;

  /**
   * Authenticates a specific domain.  Use this to: - Authenticate a domain - Verify DNS record configuration - Complete domain setup for sending - Enable domain for email authentication  Key information returned: - Authentication success confirmation - Domain readiness status for email sending
   */
  authenticateDomain: (input: {
    /** Domain name */
    domainName: string;
  }) => Promise<{ domain_name: string; message: string }>;

  /**
   * Retrieves all dedicated IPs associated with your Brevo account.  Use this to: - List all your dedicated IPs - Check the status of your dedicated IPs (active/inactive) - Find IP addresses and associated domains for configuration purposes - Monitor your IP reputation and deliverability - Verify available IPs for sender configuration  Key information returned: - IP ID and address - Associated domain - Active status - IP configuration details
   */
  getIps: () => Promise<{ ips: ({ id: number; active: boolean; domain: string; ip: string })[] }>;

  /**
   * Updates an existing email sender's configuration.  Use this to: - Modify sender display name or email address - Update dedicated IP associations - Change sender configuration settings - Correct sender information  Key information returned: - Success confirmation - Updated sender details
   */
  updateSender: (input: {
    /** From Email to update the sender */
    email?: string;
    /** **Only in case of dedicated IP**. IPs to associate to the sender. If passed, will replace all the existing IPs. Not required for standard accounts. */
    ips?: ({ domain: string; ip: string; weight?: number })[];
    /** From Name to update the sender */
    name?: string;
    /** Id of the sender */
    senderId: number;
  }) => Promise<undefined>;

  /**
   * Deletes an email sender from your Brevo account.  Use this to: - Remove senders that are no longer needed - Clean up sender configurations - Remove duplicate or test senders  Key information returned: - Success confirmation message
   */
  deleteSender: (input: {
    /** Id of the sender */
    senderId: number;
  }) => Promise<undefined>;

  /**
   * Retrieves the dedicated IPs associated with a specific sender.  Use this to: - Check IP configuration for a sender - Verify dedicated IP associations - Get IP details for troubleshooting - Monitor sender IP configuration  Key information returned: - List of associated dedicated IPs - IP addresses and domain configurations - IP status and settings
   */
  getIpsFromSender: (input: {
    /** Id of the sender */
    senderId: number;
  }) => Promise<{ ips: ({ domain: string; id: number; ip: string; weight: number })[] }>;

  /**
   * Validates a sender using the OTP (One-Time Password) received via email.  Use this to: - Complete sender verification process - Activate a newly created sender - Verify ownership of the sender email address - Enable the sender for use in email campaigns  Key information returned: - Success confirmation of sender verification - Sender activation status
   */
  validateSenderByOtp: (input: {
    /** 6 digit OTP received on email */
    otp: number;
    /** Id of the sender */
    senderId: number;
  }) => Promise<undefined>;

  /**
   * Retrieves all webhooks from your Brevo account with filtering and sorting options.  Use this to: - Monitor webhook configurations and event handling - List webhooks by type (transactional, marketing, inbound) - Review webhook endpoints and authentication - Track webhook creation and modification history - Audit webhook event subscriptions  Key information returned: - Complete webhook details and configuration - Event types and channel subscriptions - Authentication and security settings - Webhook URLs and custom headers - Creation and modification timestamps
   */
  getWebhooks: (input: {
    /** Filter on webhook type */
    type?: "marketing" | "transactional" | "inbound";
    /** Sort the results in the ascending/descending order of webhook creation */
    sort?: "asc" | "desc";
  }) => Promise<{ webhooks: (GetWebhook)[] }>;

  /**
   * Creates a new webhook to receive real-time notifications for specified events.  Use this to: - Set up event notifications for transactional or marketing emails - Configure webhook endpoints for campaign tracking - Enable real-time monitoring of email delivery status - Subscribe to contact list changes and updates - Implement custom event handling and automation  Key information returned: - Created webhook ID and configuration - Success confirmation and setup details
   */
  createWebhook: (input: {
    /** Add authentication on webhook url */
    auth?: { token?: string; type?: string };
    /** To send batched webhooks */
    batched?: boolean;
    /** Channel of the webhook */
    channel?: "email" | "sms";
    /** Description of the webhook */
    description?: string;
    /** Inbound domain of webhook, required in case of event type `inbound` */
    domain?: string;
    /** Events triggering the webhook. Required for transactional and marketing types, optional for inbound type (defaults to `inboundEmailProcessed`). Possible values for **Transactional** type webhook: `sent` OR `request`, `delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and `unsubscribed`. Possible values for **Marketing** type webhook: `spam`, `opened`, `click`, `hardBounce`, `softBounce`, `unsubscribed`, `listAddition`, `delivered`, `contactUpdated` & `contactDeleted`. Possible values for **Inbound** type webhook: `inboundEmailProcessed`. */
    events?: ("sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply")[];
    /** Custom headers to be send with webhooks */
    headers?: ({ key?: string; value?: string })[];
    /** Type of the webhook */
    type?: "transactional" | "marketing" | "inbound";
    /** URL of the webhook */
    url: string;
  }) => Promise<{ id: number }>;

  /**
   * <Note>This is an enterprise feature.  To have it activated please send us a request and we will activate it for your account.</Note>  Exports webhook event history to CSV format for analysis and reporting.  Use this to: - Generate comprehensive webhook event reports - Analyze webhook delivery patterns and success rates - Export event data for external analysis tools - Create historical reports for compliance and auditing - Track webhook performance and reliability metrics  Key information returned: - Process ID for tracking export completion - CSV file will be delivered to specified webhook URL
   */
  exportWebhooksHistory: (input: {
    body: { days?: number; email?: string; endDate?: string; event: "invalid_parameter" | "missing_parameter" | "hardBounce" | "softBounce" | "delivered" | "spam" | "request" | "opened" | "click" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "uniqueOpened" | "loadedByProxy" | "allEvents"; messageId?: string; notifyURL: string; sort?: string; startDate?: string; type: "transactional" | "marketing"; webhookId?: number };
  }) => Promise<{ processId: number }>;

  /**
   * Retrieves detailed information about a specific webhook configuration.  Use this to: - Get complete webhook configuration and settings - Check webhook event subscriptions and triggers - Review authentication and security settings - Verify webhook URL and custom headers - Access webhook creation and modification history  Key information returned: - Complete webhook details and configuration - Event types and channel subscriptions - Authentication credentials and methods - Custom headers and request settings - Webhook status and activity information
   */
  getWebhook: (input: {
    /** Id of the webhook */
    webhookId: number;
  }) => Promise<GetWebhook>;

  /**
   * Updates an existing webhook configuration and event subscriptions.  Use this to: - Modify webhook event subscriptions and triggers - Update webhook URL and endpoint configuration - Change authentication settings and credentials - Adjust custom headers and request parameters - Enable or disable specific webhook events  Key information returned: - Success confirmation of webhook updates
   */
  updateWebhook: (input: {
    /** Add authentication on webhook url */
    auth?: { token?: string; type?: string };
    /** To send batched webhooks */
    batched?: boolean;
    /** Description of the webhook */
    description?: string;
    /** Inbound domain of webhook, used in case of event type `inbound` */
    domain?: string;
    /** - Events triggering the webhook. Possible values for **Transactional** type webhook: #### `sent` OR `request`, `delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and `unsubscribed` - Possible values for **Marketing** type webhook: #### `spam`, `opened`, `click`, `hardBounce`, `softBounce`, `unsubscribed`, `listAddition` & `delivered` - Possible values for **Inbound** type webhook: #### `inboundEmailProcessed` #### `reply` */
    events?: ("sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply")[];
    /** Custom headers to be send with webhooks */
    headers?: ({ key?: string; value?: string })[];
    /** URL of the webhook */
    url?: string;
    /** Id of the webhook */
    webhookId: number;
  }) => Promise<undefined>;

  /**
   * Permanently deletes a webhook and stops all event notifications.  Use this to: - Remove unused or obsolete webhook configurations - Clean up webhook endpoints and subscriptions - Stop event notifications to specific URLs - Maintain organized webhook management  Key information returned: - Success confirmation of webhook deletion
   */
  deleteWebhook: (input: {
    /** Id of the webhook */
    webhookId: number;
  }) => Promise<undefined>;

  /**
   * Retrieve all contacts from your Brevo account with support for pagination, filtering, and sorting. Results default to 50 contacts per page (maximum 1000) sorted in descending order of creation, and can be filtered by modification date, creation date, contact IDs (up to 20), list IDs, segment ID, or contact attributes using the equals operator. Note that either listIds or segmentId can be passed but not both simultaneously.
   */
  getContacts: (input: {
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Filter (urlencoded) the contacts modified after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**  */
    modifiedSince?: string;
    /** Filter (urlencoded) the contacts created after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**  */
    createdSince?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
    /** Filter by a list of contact IDs. You can pass a **maximum of 20 IDs**. All elements must be integers. */
    ids?: (number)[];
    /** Id of the segment. **Either listIds or segmentId can be passed.** Must be a positive integer (minimum value of 1). */
    segmentId?: number;
    /** Ids of the list. **Either listIds or segmentId can be passed.** */
    listIds?: (number)[];
    /** Filter the contacts on the basis of attributes. **Allowed operator: equals. For multiple-choice options, the filter will apply an AND condition between the options. For category attributes, the filter will work with both id and value. (e.g. filter=equals(FIRSTNAME,"Antoine"), filter=equals(B1, true), filter=equals(DOB, "1989-11-23"), filter=equals(GENDER, "1"), filter=equals(GENDER, "MALE"), filter=equals(COUNTRY,"USA, INDIA")**  */
    filter?: string;
  }) => Promise<GetContacts>;

  /**
   * <Note>Follow this format when passing a "SMS" phone number as an attribute. Accepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note> Creates new contacts on Brevo. Contacts can be created by passing either - <br><br> 1. email address of the contact (email_id),  <br> 2. phone number of the contact (to be passed as "SMS" field in "attributes" along with proper country code), For example- {"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"} <br> 3. ext_id <br>
   */
  createContact: (input: {
    /** Pass the set of attributes and their values. The attribute's parameter should be passed in capital letter while creating a contact. Values that don't match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**  */
    attributes?: { [key: string]: number | string | boolean | (string)[] | undefined };
    /** Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**  */
    email?: string;
    /** Set this field to blacklist the contact for emails (emailBlacklisted = true) */
    emailBlacklisted?: boolean;
    /** Pass your own Id to create a contact. */
    ext_id?: string;
    /** Ids of the lists to add the contact to */
    listIds?: (number)[];
    /** Set this field to blacklist the contact for SMS (smsBlacklisted = true) */
    smsBlacklisted?: boolean;
    /** transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true ) */
    smtpBlacklistSender?: (string)[];
    /** Facilitate to update the existing contact in the same request (updateEnabled = true) */
    updateEnabled?: boolean;
    /** When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict. */
    forceMerge?: boolean;
    /** When true, the response returns the `id` of the surviving contact after merge. */
    getId?: boolean;
  }) => Promise<{ id?: number }>;

  /**
   * Retrieve all contact attributes defined in your Brevo account, grouped by category (normal, transactional, category, calculated, global). Each attribute includes its name, type, and category, along with enumeration values for category-type attributes and options for multiple-choice-type attributes.
   */
  getAttributes: () => Promise<{ attributes: ({ calculatedValue?: string; category: "normal" | "transactional" | "category" | "calculated" | "global"; enumeration?: ({ label: string; value: number; valueStr: string })[]; multiCategoryOptions?: (string)[]; name: string; type?: "text" | "date" | "float" | "id" | "boolean" | "multiple-choice" | "user" })[] }>;

  /**
   * Create a new contact attribute under the specified category and name. The required body properties depend on the category: use "type" for normal, transactional, or category attributes; use "value" for calculated or global attributes; use "enumeration" for category attributes; and use "multiCategoryOptions" for normal multiple-choice attributes. None of the category or multicategory option values can exceed 200 characters.
   */
  createAttribute: (input: {
    /** List of values and labels that the attribute can take. **Use only if the attribute's category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**  */
    enumeration?: ({ label: string; value: number })[];
    /** Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**  */
    isRecurring?: boolean;
    /** List of options you want to add for multiple-choice attribute. **Use only if the attribute's category is "normal" and attribute's type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**  */
    multiCategoryOptions?: (string)[];
    /** Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute  */
    type?: "text" | "date" | "float" | "boolean" | "id" | "category" | "multiple-choice" | "user";
    /** Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**  */
    value?: string;
    /** Category of the attribute */
    attributeCategory: "normal" | "transactional" | "category" | "calculated" | "global";
    /** Name of the attribute */
    attributeName: string;
  }) => Promise<undefined>;

  /**
   * Update an existing contact attribute identified by its category and name. For category-type attributes, you can update the enumeration values; for calculated or global attributes, update the computed value formula; and for normal multiple-choice attributes, update the multicategory options. None of the category or multicategory option values can exceed 200 characters.
   */
  updateAttribute: (input: {
    /** List of the values and labels that the attribute can take. **Use only if the attribute's category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**  */
    enumeration?: ({ label: string; value: number })[];
    /** Use this option to add multiple-choice attributes options only if the attribute's category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**  */
    multiCategoryOptions?: (string)[];
    /** Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**  */
    value?: string;
    /** Category of the attribute */
    attributeCategory: "category" | "calculated" | "global" | "normal";
    /** Name of the existing attribute */
    attributeName: string;
  }) => Promise<undefined>;

  /**
   * Permanently delete an existing contact attribute by its category and name. The attribute must exist in the specified category (normal, transactional, category, calculated, or global), otherwise a 404 error is returned.
   */
  deleteAttribute: (input: {
    /** Category of the attribute */
    attributeCategory: "normal" | "transactional" | "category" | "calculated" | "global";
    /** Name of the existing attribute */
    attributeName: string;
  }) => Promise<undefined>;

  /**
   * Delete a specific option from an existing multiple-choice contact attribute. The attribute type must be "multiple-choice", and both the attribute name and the option to delete must already exist in your account.
   */
  deleteMultiAttributeOptions: (input: {
    /** Type of the attribute */
    attributeType: "multiple-choice";
    /** Name of the existing multiple-choice attribute */
    multipleChoiceAttribute: string;
    /** Name of the existing multiple-choice attribute option that you want to delete */
    multipleChoiceAttributeOption: string;
  }) => Promise<undefined>;

  /**
   * Update multiple contacts in a single API call by passing an array of contact objects. Each contact in the array must be identified by one of: email, id, or sms (only one identifier per contact). You can update attributes, blacklist status, list memberships, ext_id, and transactional email forbidden senders for each contact in the batch.
   */
  updateBatchContacts: (input: {
    /** List of contacts to be updated */
    contacts?: ({ attributes?: { [key: string]: unknown }; email?: string; emailBlacklisted?: boolean; ext_id?: string; id?: number; listIds?: (number)[]; sms?: string; smsBlacklisted?: boolean; smtpBlacklistSender?: (string)[]; unlinkListIds?: (number)[] })[];
  }) => Promise<undefined>;

  /**
   * <Note title="How to use attributes param?">attributes param in this endpoint is an object containing key-value pairs where values can be either a string, integer, array, or boolean. You can create key-value pairs with these four datatypes. When a value is an array, it should be an array of strings.</Note>
   */
  createDoiContact: (input: {
    /** Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**  */
    attributes?: { [key: string]: number | string | boolean | (string)[] | undefined };
    /** Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.  */
    contactPixelTrackingConsent?: boolean;
    /** Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes. */
    email: string;
    /** Lists under user account where contact should not be added */
    excludeListIds?: (number)[];
    /** Lists under user account where contact should be added */
    includeListIds: (number)[];
    /** URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.  */
    redirectionUrl: string;
    /** Id of the Double opt-in (DOI) template */
    templateId: number;
  }) => Promise<undefined>;

  /**
   * It returns the background process ID which on completion calls the notify URL that you have set in the input. File will be available in csv.  When no contact matches the filter, no export process is created: the endpoint answers `200` with an empty object instead of `202` with a processId. A recurring export should treat that as "nothing to do" rather than as a failure, and must not assume a processId is always present.
   */
  requestContactExport: (input: {
    /** Set the filter for the contacts to be exported.  */
    customContactFilter: { actionForContacts?: "allContacts" | "subscribed" | "unsubscribed" | "unsubscribedPerList"; actionForEmailCampaigns?: "openers" | "nonOpeners" | "clickers" | "nonClickers" | "unsubscribed" | "hardBounces" | "softBounces"; actionForSmsCampaigns?: "hardBounces" | "softBounces" | "unsubscribed"; createdSince?: string; emailCampaignId?: number; listId?: number; modifiedSince?: string; segmentId?: number; smsCampaignId?: number };
    /** To avoid generating the email notification upon contact export, pass **true** */
    disableNotification?: boolean;
    /** List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**  */
    exportAttributes?: (string)[];
    /** To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME */
    exportMandatoryAttributes?: boolean;
    /** Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME. */
    exportMetadata?: (string)[];
    /** Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format. */
    exportDateInUTC?: boolean;
    /** Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact. */
    exportSubscriptionStatus?: (string)[];
    /** Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479 */
    notifyUrl?: string;
  }) => Promise<{ processId: number }>;

  /**
   * <Note>Ongoing changes for this endpoint We're dropping support for the response attributes totalSubscribers and totalBlacklisted. These are non breaking changes. The default value for the attributes will be 0. The uniqueSubscribers field is deprecated</Note>
   */
  getFolders: (input: {
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ count?: number; folders?: (GetFolder)[] }>;

  /**
   * Create a new folder to organize your contact lists. Folders serve as containers for grouping related lists together. The folder name is required and must be provided in the request body.
   */
  createFolder: (input: {
    /** Name of the folder */
    name?: string;
  }) => Promise<{ id: number }>;

  /**
   * <Note>Ongoing changes for this endpoint. We're dropping support for the response attributes totalSubscribers and totalBlacklisted. These are non breaking changes. The default value for the attributes will be 0.</Note>
   */
  getFolder: (input: {
    /** id of the folder */
    folderId: number;
  }) => Promise<GetFolder>;

  /**
   * Update the name of an existing folder identified by its ID. The new folder name must be provided in the request body. Returns a 404 error if the folder ID does not exist.
   */
  updateFolder: (input: {
    /** Name of the folder */
    name?: string;
    /** Id of the folder */
    folderId: number;
  }) => Promise<undefined>;

  /**
   * Permanently delete a folder identified by its ID. Deleting a folder will also delete all the contact lists contained within it. This action cannot be undone.
   */
  deleteFolder: (input: {
    /** Id of the folder */
    folderId: number;
  }) => Promise<undefined>;

  /**
   * <Note>Ongoing changes for this endpoint. We're dropping support for the response attributes totalSubscribers and totalBlacklisted. These are non breaking changes. The default value for the attributes will be 0.</Note>
   */
  getFolderLists: (input: {
    /** Id of the folder */
    folderId: number;
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ count?: number; lists?: (GetList)[] }>;

  /**
   * It returns the background process ID which on completion calls the notify URL that you have set in the input. **Note**: - Any contact attribute that doesn't exist in your account will be ignored at import end. 
   */
  importContacts: (input: {
    /** To disable email notification */
    disableNotification?: boolean;
    /** To blacklist all the contacts for email */
    emailBlacklist?: boolean;
    /** To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)  */
    emptyContactsAttributes?: boolean;
    /** **Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.  */
    fileBody?: string;
    /** **Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json  */
    fileUrl?: string;
    /** **Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.  */
    jsonBody?: ({ attributes?: { [key: string]: unknown }; email?: string })[];
    /** **Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.  */
    listIds?: (number)[];
    /** **Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.  */
    consentGroupIds?: (number)[];
    /** To create a new list and import the contacts into it, pass the listName and an optional folderId. */
    newList?: { folderId?: number; listName?: string };
    /** URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479 */
    notifyUrl?: string;
    /** To blacklist all the contacts for sms */
    smsBlacklist?: boolean;
    /** To facilitate the choice to update the existing contacts */
    updateExistingContacts?: boolean;
  }) => Promise<{ processId: number }>;

  /**
   * <Note>Ongoing changes for this endpoint. We're dropping support for the response attributes totalSubscribers and totalBlacklisted. These are non breaking changes. The default value for the attributes will be 0.</Note>
   */
  getLists: (input: {
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ count?: number; lists?: (GetList & { folderId: number })[] }>;

  /**
   * Create a new contact list inside a specified folder. Both the list name and the parent folder ID are required. The newly created list will be empty and ready to receive contacts via the add contacts endpoint.
   */
  createList: (input: {
    /** Id of the parent folder in which this list is to be created */
    folderId: number;
    /** Name of the list */
    name: string;
  }) => Promise<{ id: number }>;

  /**
   * Retrieve the details of a specific contact list by its ID, including its name, folder ID, creation date, subscriber counts, and campaign statistics. You can optionally filter campaign statistics by providing startDate and endDate parameters (both must be used together in YYYY-MM-DD format).
   */
  getList: (input: {
    /** Id of the list */
    listId: number;
    /** **Mandatory if endDate is used**. Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to aggregate the sent email campaigns for a specific list id. **Prefer to pass your timezone in date-time format for accurate result**  */
    startDate?: string;
    /** **Mandatory if startDate is used**. Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to aggregate the sent email campaigns for a specific list id. **Prefer to pass your timezone in date-time format for accurate result**  */
    endDate?: string;
  }) => Promise<GetList & { campaignStats?: ({ campaignId: number; stats: GetCampaignStats })[]; createdAt: string; dynamicList?: boolean; folderId: number }>;

  /**
   * Update an existing contact list identified by its ID. You can update the list name, move it to a different folder by providing a new folderId, or both. Only one of the two parameters (name, folderId) needs to be provided per request.
   */
  updateList: (input: {
    /** Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time. */
    folderId?: number;
    /** Name of the list. Either of the two parameters (name, folderId) can be updated at a time. */
    name?: string;
    /** Id of the list */
    listId: number;
  }) => Promise<undefined>;

  /**
   * Permanently delete a contact list identified by its ID. The contacts in the list are not deleted; they are only removed from this list. Returns a 404 error if the list ID does not exist.
   */
  deleteList: (input: {
    /** Id of the list */
    listId: number;
  }) => Promise<undefined>;

  /**
   * Retrieve all contacts belonging to a specific list, identified by its list ID. Results are paginated with a default of 50 contacts per page (maximum 500) and sorted in descending order of creation. You can optionally filter contacts by their modification date using the modifiedSince parameter.
   */
  getContactsFromList: (input: {
    /** Id of the list */
    listId: number;
    /** Filter (urlencoded) the contacts modified after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**  */
    modifiedSince?: string;
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<GetContacts>;

  /**
   * Add existing contacts to a list
   */
  addContactToList: (input: {
    body: { emails?: (string)[] } | { ids?: (number)[] } | { extIds?: (string)[] };
    /** Id of the list */
    listId: number;
  }) => Promise<PostContactInfo>;

  /**
   * Delete a contact from a list
   */
  removeContactFromList: (input: {
    body: { emails?: (string)[] } | { ids?: (number)[] } | { all?: boolean } | { extIds?: (string)[] };
    /** Id of the list */
    listId: number;
  }) => Promise<PostContactInfo>;

  /**
   * Retrieve all contact segments defined in your Brevo account with support for pagination and sorting. Results default to 10 segments per page (maximum 50) sorted in descending order of creation. Each segment includes its ID, name, category name, and last update timestamp.
   */
  getSegments: (input: {
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document of the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ count?: number; segments?: ({ categoryName: string; id: number; segmentName: string; updatedAt?: string })[] }>;

  /**
   * Returns a paginated list of consent groups for the account.  <Note>This endpoint is only available when the Consent Groups feature is enabled for your account. Returns `403` if the feature is not activated.</Note>
   */
  getConsentGroups: (input: {
    /** Maximum number of results to return (default 10, max 50) */
    limit?: number;
    /** Number of results to skip (default 0) */
    offset?: number;
    /** Filter by consent group ID */
    id?: number;
    /** Filter by name (case-insensitive partial match) */
    name?: string;
    /** Filter by signup mode */
    signupMode?: "manual" | "automatic";
  }) => Promise<ConsentGroupsListResponse>;

  /**
   * Creates a new consent group for the account.  <Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>
   */
  createConsentGroup: (input: {
    /** Unique name for the consent group (max 255 characters) */
    name: string;
    /** Optional description (max 500 characters) */
    description?: string;
    /** Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup. */
    signupMode: "manual" | "automatic";
    /** Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time. */
    listIds?: (number)[];
  }) => Promise<ConsentGroup>;

  /**
   * Returns a single consent group by ID for the account.  <Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>
   */
  getConsentGroup: (input: {
    /** ID of the consent group */
    id: number;
  }) => Promise<ConsentGroup>;

  /**
   * Updates name, description, or signupMode of a consent group. At least one field must be provided.  <Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>
   */
  updateConsentGroup: (input: {
    /** New name for the consent group (max 255 characters) */
    name?: string;
    /** New description (max 500 characters) */
    description?: string;
    /** New signup mode */
    signupMode?: "manual" | "automatic";
    /** ID of the consent group to update */
    id: number;
  }) => Promise<ConsentGroup>;

  /**
   * Deletes a consent group by ID and removes it from all associated contacts.  <Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>
   */
  deleteConsentGroup: (input: {
    /** ID of the consent group to delete */
    id: number;
  }) => Promise<undefined>;

  /**
   * <Note>Follow this format when passing a "SMS" phone number as an attribute. Accepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note> There are 2 ways to get a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL), phone_id (for SMS) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL, SMS and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute <br><br>Along with the contact details, this endpoint will show the statistics of contact for the recent 90 days by default. To fetch the earlier statistics, please use Get contact campaign stats ``https://developers.brevo.com/reference/contacts-7#getcontactstats`` endpoint with the appropriate date ranges.
   */
  getContactInfo: (input: {
    /** Email (urlencoded) OR ID of the contact OR its SMS attribute value OR EXT_ID attribute (urlencoded) */
    identifier: string | number;
    /** email_id for Email, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute */
    identifierType?: "email_id" | "phone_id" | "contact_id" | "ext_id" | "whatsapp_id" | "landline_number_id";
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be lower than equal to endDate. Must not be greater than the current date.  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be greater than equal to startDate. Must not be greater than the current date.  */
    endDate?: string;
  }) => Promise<GetContactDetails & { statistics: { clicked?: ({ campaignId: number; links: ({ count: number; eventTime: string; ip: string; url: string })[] })[]; complaints?: ({ campaignId: number; eventTime: string })[]; delivered?: ({ campaignId: number; eventTime: string })[]; hardBounces?: ({ campaignId: number; eventTime: string })[]; messagesSent?: ({ campaignId: number; eventTime: string })[]; opened?: ({ campaignId: number; count: number; eventTime: string; ip: string })[]; softBounces?: ({ campaignId: number; eventTime: string })[]; transacAttributes?: ({ [key: string]: unknown })[]; unsubscriptions?: { adminUnsubscription: ({ eventTime: string; ip?: string })[]; userUnsubscription: ({ campaignId: number; eventTime: string; ip?: string })[] } } }>;

  /**
   * <Note>Follow this format when passing a "SMS" phone number as an attribute. Accepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note> There are 2 ways to update a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute
   */
  updateContact: (input: {
    /** Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute's parameter should be passed in capital letter while updating a contact. Values that don't match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**  */
    attributes?: { [key: string]: number | string | boolean | (string)[] | undefined };
    /** Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true) */
    emailBlacklisted?: boolean;
    /** Pass your own Id to update ext_id of a contact. */
    ext_id?: string;
    /** Ids of the lists to add the contact to */
    listIds?: (number)[];
    /** Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true) */
    smsBlacklisted?: boolean;
    /** transactional email forbidden sender for contact. Use only for email Contact */
    smtpBlacklistSender?: (string)[];
    /** Ids of the lists to remove the contact from */
    unlinkListIds?: (number)[];
    /** When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict. */
    forceMerge?: boolean;
    /** Email (urlencoded) OR ID of the contact OR EXT_ID attribute (urlencoded) OR its SMS attribute value OR its WHATSAPP attribute value OR its LANDLINE_NUMBER attribute value */
    identifier: string | number;
    /** email_id for Email, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute */
    identifierType?: "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id";
  }) => Promise<undefined>;

  /**
   * There are 2 ways to delete a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute.
   */
  deleteContact: (input: {
    /** Email (urlencoded) OR ID of the contact OR EXT_ID attribute (urlencoded) */
    identifier: string | number;
    /** email_id for Email, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute */
    identifierType?: "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id";
  }) => Promise<undefined>;

  /**
   * Retrieve email campaign statistics for a specific contact identified by email address or numeric ID. Statistics include messages sent, opens, clicks, hard/soft bounces, deliveries, unsubscriptions, complaints, and transactional attributes. By default, data covers the last 90 days; use startDate and endDate parameters (YYYY-MM-DD) to specify a custom range with a maximum span of 90 days.
   */
  getContactStats: (input: {
    /** Email (urlencoded) OR ID of the contact */
    identifier: string | number;
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be lower than equal to endDate. Must not be greater than the current date.  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be greater than equal to startDate. Must not be greater than the current date. Maximum difference between startDate and endDate should not be greater than 90 days.  */
    endDate?: string;
  }) => Promise<{ clicked?: ({ campaignId: number; links: ({ count: number; eventTime: string; ip: string; url: string })[] })[]; complaints?: ({ campaignId: number; eventTime: string })[]; delivered?: ({ campaignId: number; eventTime: string })[]; hardBounces?: ({ campaignId: number; eventTime: string })[]; messagesSent?: ({ campaignId: number; eventTime: string })[]; opened?: ({ campaignId: number; count: number; eventTime: string; ip: string })[]; softBounces?: ({ campaignId: number; eventTime: string })[]; transacAttributes?: ({ orderDate: string; orderId: number; orderPrice: number })[]; unsubscriptions?: { adminUnsubscription: ({ eventTime: string; ip?: string })[]; userUnsubscription: ({ campaignId: number; eventTime: string; ip?: string })[] } }>;

  /**
   * <Note>The response payload for this endpoint has changed You now need to specify which type of statistics you would like to retrieve. For more information visit [this page](https://developers.brevo.com/changelog/get-all-marketing-campaigns).</Note>
   */
  getEmailCampaigns: (input: {
    /** Filter on the type of the campaigns */
    type?: "classic" | "trigger";
    /** Filter on the status of the campaign */
    status?: "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess" | "inReview" | "cancelling" | "cancelled";
    /** Filter on the type of statistics required. Example: **globalStats** value will only fetch globalStats info of the campaign in the returned response. This option only returns data for events that occurred in the last 6 months. For older campaigns, it is advisable to use the **Get Campaign Report** endpoint. */
    statistics?: "globalStats" | "linksStats" | "statsByDomain";
    /** **Mandatory if endDate is used.** Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent email campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. The date range between `startDate` and `endDate` must not exceed 2 years. `startDate` must not be in the future.  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent email campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. The date range between `startDate` and `endDate` must not exceed 2 years. `endDate` must not be in the future.  */
    endDate?: string;
    /** Number of documents per page */
    limit?: number;
    /** Index of the first document in the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
    /** Use this flag to exclude htmlContent from the response body. If set to **true**, the htmlContent field will be returned as an empty string in the response body. */
    excludeHtmlContent?: true | false;
    /** Use this flag to filter out campaigns that have a PDF attachment. If set to **true**, only campaigns without a PDF attachment (or with no attachment at all) will be returned. */
    excludePdfAttachment?: true | false;
  }) => Promise<{ campaigns?: (GetExtendedCampaignOverview & { recipients: GetCampaignRecipients; shareLink?: string; statistics: GetExtendedCampaignStats })[]; count?: number }>;

  /**
   * Create a new email campaign. The campaign requires at minimum a name and sender details, and is created in draft status by default. You must provide email content via one of three mutually exclusive options: htmlContent (inline HTML), htmlUrl (remote URL), or templateId (existing template); additionally, A/B testing can be enabled by setting abTesting to true with subjectA and subjectB, but this is incompatible with sendAtBestTime.
   */
  createEmailCampaign: (input: {
    /** Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B  */
    abTesting?: boolean;
    /** Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps  */
    attachmentUrl?: string;
    /** To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign`` */
    emailExpirationDate?: { duration?: number; unit?: "days" | "weeks" | "months" };
    /** Footer of the email campaign */
    footer?: string;
    /** Header of the email campaign */
    header?: string;
    /** **Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.  */
    htmlContent?: string;
    /** **Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**  */
    htmlUrl?: string;
    /** **Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.  */
    increaseRate?: number;
    /** **Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.  */
    initialQuota?: number;
    /** Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_  */
    inlineImageActivation?: boolean;
    /** **Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.  */
    ipWarmupEnable?: boolean;
    /** Use true to enable the mirror link */
    mirrorActive?: boolean;
    /** Name of the campaign */
    name: string;
    /** Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It's considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**  */
    params?: { [key: string]: unknown };
    /** Preview text or preheader of the email campaign */
    previewText?: string;
    /** Segment ids and List ids to include/exclude from campaign */
    recipients?: { exclusionListIds?: (number)[]; exclusionSegmentIds?: (number)[]; listIds?: (number)[]; segmentIds?: (number)[] };
    /** Email on which the campaign recipients will be able to reply to */
    replyTo?: string;
    /** Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**  */
    scheduledAt?: string;
    /** Set this to true if you want to send your campaign at best time. */
    sendAtBestTime?: boolean;
    /** Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**  */
    sender: { email?: string; id?: number; name?: string };
    /** Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else  */
    splitRule?: number;
    /** Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.  */
    subject?: string;
    /** Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value  */
    subjectA?: string;
    /** Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value  */
    subjectB?: string;
    /** Tag of the campaign */
    tag?: string;
    /** **Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.  */
    templateId?: number;
    /** To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization  */
    toField?: string;
    /** Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.  */
    unsubscriptionPageId?: string;
    /** **Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.  */
    updateFormId?: string;
    /** Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed */
    utmCampaign?: string;
    /** Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed */
    utmContent?: string;
    /** Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted. */
    utmId?: string;
    /** Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used. */
    utmMedium?: string;
    /** Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used. */
    utmSource?: string;
    /** Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed */
    utmTerm?: string;
    /** Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed  */
    winnerCriteria?: "open" | "click";
    /** Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed  */
    winnerDelay?: number;
  }) => Promise<{ id: number }>;

  /**
   * Upload an image to your account''s image gallery by providing an absolute URL to the image. The maximum allowed image size is 2MB and supported formats are jpeg, jpg, png, bmp, and gif; local file uploads are not supported.
   */
  uploadImageToGallery: (input: {
    /** The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.  */
    imageUrl: string;
    /** Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png */
    name?: string;
  }) => Promise<{ url?: string }>;

  /**
   * Retrieve detailed information about a specific email campaign by its ID, including recipients, statistics, and HTML content. Use the statistics query parameter to select which statistics to include (globalStats, linksStats, statsByDomain, statsByDevice, or statsByBrowser); statsByDevice and statsByBrowser are only available on this single-campaign endpoint. You can exclude HTML content from the response by setting excludeHtmlContent to true.
   */
  getEmailCampaign: (input: {
    /** Id of the campaign */
    campaignId: number;
    /** Filter on the type of statistics required. Example: **globalStats** value will only fetch globalStats info of the campaign in the returned response. `statsByDevice` and `statsByBrowser` are only available when retrieving a single campaign (not in the list endpoint). */
    statistics?: "globalStats" | "linksStats" | "statsByDomain" | "statsByDevice" | "statsByBrowser";
    /** Use this flag to exclude htmlContent from the response body. If set to **true**, htmlContent field will be returned as empty string in the response body */
    excludeHtmlContent?: true | false;
  }) => Promise<GetExtendedCampaignOverview & { recipients: GetCampaignRecipients; statistics: GetExtendedCampaignStats }>;

  /**
   * Update an existing email campaign''s properties such as name, subject, content, sender, recipients, schedule, and A/B testing configuration. The campaign must exist and the request body must contain at least one valid field to update. Only draft or scheduled campaigns can be modified; if sendAtBestTime is enabled, IP warmup will be automatically disabled.
   */
  updateEmailCampaign: (input: {
    /** Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B  */
    abTesting?: boolean;
    /** Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'  */
    attachmentUrl?: string;
    /** To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. */
    emailExpirationDate?: { duration?: number; unit?: "days" | "weeks" | "months" };
    /** Footer of the email campaign */
    footer?: string;
    /** Header of the email campaign */
    header?: string;
    /** Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**  */
    htmlContent?: string;
    /** Url which contents the body of the email message. **REQUIRED if htmlContent is empty**  */
    htmlUrl?: string;
    /** Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.  */
    increaseRate?: number;
    /** Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.  */
    initialQuota?: number;
    /** Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.  */
    inlineImageActivation?: boolean;
    /** **Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.  */
    ipWarmupEnable?: boolean;
    /** Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign */
    mirrorActive?: boolean;
    /** Name of the campaign */
    name?: string;
    /** Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It's considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**  */
    params?: { [key: string]: unknown };
    /** Preview text or preheader of the email campaign */
    previewText?: string;
    /** Segment ids and List ids to include/exclude from campaign */
    recipients?: { exclusionListIds?: (number)[]; exclusionSegmentIds?: (number)[]; listIds?: (number)[]; segmentIds?: (number)[] };
    /** **FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times  */
    recurring?: boolean;
    /** Email on which campaign recipients will be able to reply to */
    replyTo?: string;
    /** UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).  */
    scheduledAt?: string;
    /** Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**  */
    sendAtBestTime?: boolean;
    /** Sender details including id or email and name (optional). Only one of either Sender's email or Sender's ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**  */
    sender?: { email?: string; id?: number; name?: string };
    /** Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else  */
    splitRule?: number;
    /** Subject of the campaign */
    subject?: string;
    /** Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value  */
    subjectA?: string;
    /** Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value  */
    subjectB?: string;
    /** Tag of the campaign */
    tag?: string;
    /** To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization  */
    toField?: string;
    /** Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.  */
    unsubscriptionPageId?: string;
    /** **Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.  */
    updateFormId?: string;
    /** Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed */
    utmCampaign?: string;
    /** Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed */
    utmContent?: string;
    /** Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted. */
    utmId?: string;
    /** Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used. */
    utmMedium?: string;
    /** Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used. */
    utmSource?: string;
    /** Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed */
    utmTerm?: string;
    /** Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed  */
    winnerCriteria?: "open" | "click";
    /** Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed  */
    winnerDelay?: number;
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Delete an email campaign by its campaign ID. Only campaigns that have not been scheduled can be deleted; attempting to delete a campaign that has already been scheduled will return a 403 permission denied error. Related data in templates, newsletter builder, and schedule collections is also cleaned up.
   */
  deleteEmailCampaign: (input: {
    /** id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Obtain winning version of an A/B test email campaign
   */
  getAbTestCampaignResult: (input: {
    /** Id of the A/B test campaign */
    campaignId: number;
  }) => Promise<{ clickRate?: string; clickedLinks?: { "Version A": AbTestVersionClicks; "Version B": AbTestVersionClicks }; openRate?: string; statistics?: { clicks: AbTestVersionStats; complaints: AbTestVersionStats; hardBounces: AbTestVersionStats; openers: AbTestVersionStats; softBounces: AbTestVersionStats; unsubscribed: AbTestVersionStats }; winningCriteria?: "Open" | "Click"; winningSubjectLine?: string; winningVersion?: "notAvailable" | "pending" | "tie" | "A" | "B"; winningVersionRate?: string }>;

  /**
   * Export the recipients of a sent email campaign as an asynchronous process, filtered by recipient type (e.g. openers, clickers, hardBounces). The recipientsType field is required and determines which subset of recipients to export. An optional notifyURL webhook will be called once the export is complete, and the response returns a processId to track the export status.
   */
  emailExportRecipients: (input: {
    /** Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479 */
    notifyURL?: string;
    /** Type of recipients to export for a campaign */
    recipientsType: "all" | "nonClickers" | "nonOpeners" | "clickers" | "openers" | "softBounces" | "hardBounces" | "unsubscribed";
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<{ processId: number }>;

  /**
   * Send an existing email campaign immediately by scheduling it for the current time. The campaign must have valid recipients and content configured before sending. The system verifies your account''s send limit and credit balance before dispatching; if credits are insufficient, a 402 error is returned.
   */
  sendEmailCampaignNow: (input: {
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * A PDF will be sent to the specified email addresses
   */
  sendReport: (input: {
    /** Custom attributes for the report email. */
    email: { body: string; to: (string)[] };
    /** Language of email content for campaign report sending. */
    language?: "fr" | "es" | "pt" | "it" | "de" | "en";
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Send a test version of an email campaign to specified email addresses or your entire test list. If the emailTo array is left empty, the test mail will be sent to all addresses in your test list. You can pass up to 50 addresses in emailTo per request (100 for Enterprise accounts). A daily limit on the total number of test emails also applies.
   */
  sendTestEmail: (input: {
    /** List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. Per-request and daily limits apply, see the endpoint description_.  */
    emailTo?: (string)[];
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Get a unique URL to share & import an email template from one Brevo account to another.
   */
  getSharedTemplateUrl: (input: {
    /** Id of the campaign or template */
    campaignId: number;
  }) => Promise<{ sharedUrl: string }>;

  /**
   * Update the status of an email campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.
   */
  updateCampaignStatus: (input: {
    /** Note:- **replicateTemplate** status will be available **only for template type campaigns.**  */
    status?: "suspended" | "archive" | "darchive" | "sent" | "queued" | "replicate" | "replicateTemplate" | "cancel" | "draft";
    /** Id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.
   */
  getSmsCampaigns: (input: {
    /** Status of campaign. */
    status?: "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess";
    /** **Mandatory if endDate is used.** Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent SMS campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. `startDate` must not be in the future.  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent SMS campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. `endDate` must not be in the future.  */
    endDate?: string;
    /** Number of documents per page */
    limit?: number;
    /** Beginning point in the list to retrieve from. */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ campaigns?: (GetSmsCampaignOverview & { recipients: GetCampaignRecipients; statistics: GetSmsCampaignStats })[]; count?: number }>;

  /**
   * Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.
   */
  createSmsCampaign: (input: {
    /** Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.  */
    content: string;
    /** Name of the campaign */
    name: string;
    /** A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.** */
    organisationPrefix?: string;
    recipients?: { exclusionListIds?: (number)[]; listIds: (number)[] };
    /** UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**  */
    scheduledAt?: string;
    /** Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**  */
    sender: string;
    /** Format of the message. It indicates whether the content should be treated as unicode or not.  */
    unicodeEnabled?: boolean;
    /** Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.** */
    unsubscribeInstruction?: string;
  }) => Promise<{ id: number }>;

  /**
   * Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.
   */
  getSmsCampaign: (input: {
    /** id of the SMS campaign */
    campaignId: number;
  }) => Promise<GetSmsCampaignOverview & { recipients: { exclusionLists?: ({ id?: number; name?: string })[]; lists?: ({ id?: number; name?: string })[] }; statistics: GetSmsCampaignStats; tags?: (string)[] }>;

  /**
   * Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.
   */
  updateSmsCampaign: (input: {
    /** Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS  */
    content?: string;
    /** Name of the campaign */
    name?: string;
    /** A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.** */
    organisationPrefix?: string;
    recipients?: { exclusionListIds?: (number)[]; listIds: (number)[] };
    /** UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**  */
    scheduledAt?: string;
    /** Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**  */
    sender?: string;
    /** Format of the message. It indicates whether the content should be treated as unicode or not.  */
    unicodeEnabled?: boolean;
    /** Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.** */
    unsubscribeInstruction?: string;
    /** id of the SMS campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.
   */
  deleteSmsCampaign: (input: {
    /** id of the SMS campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * It returns the background process ID which on completion calls the notify URL that you have set in the input.
   */
  requestSmsRecipientExport: (input: {
    /** URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479 */
    notifyURL?: string;
    /** Filter the recipients based on how they interacted with the campaign */
    recipientsType: "all" | "delivered" | "answered" | "softBounces" | "hardBounces" | "unsubscribed";
    /** id of the campaign */
    campaignId: number;
  }) => Promise<{ processId: number }>;

  /**
   * Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.
   */
  sendSmsCampaignNow: (input: {
    /** id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.
   */
  sendSmsReport: (input: {
    /** Custom attributes for the report email. */
    email: { body: string; to: (string)[] };
    /** Language of email content for campaign report sending. */
    language?: "fr" | "es" | "pt" | "it" | "de" | "en";
    /** id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).
   */
  sendTestSms: (input: {
    /** Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**  */
    phoneNumber?: string;
    /** Id of the SMS campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.
   */
  updateSmsCampaignStatus: (input: {
    /** Note:- **replicateTemplate** status will be available **only for template type campaigns.**  */
    status?: "suspended" | "archive" | "darchive" | "sent" | "queued" | "replicate" | "replicateTemplate" | "cancel" | "draft";
    /** id of the campaign */
    campaignId: number;
  }) => Promise<undefined>;

  /**
   * Retrieve a paginated list of transactional contacts that have been blocked or unsubscribed, along with the reason for blocking (e.g. hard bounce, admin blocked, spam complaint, or unsubscription via email/API/Marketing Automation). Both `startDate` and `endDate` must be provided together when filtering by date range, and neither date can be in the future. Results default to 50 per page (max 100) and are sorted in descending order of record creation unless overridden with the `sort` parameter.
   */
  getTransacBlockedContacts: (input: {
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) from which you want to fetch the blocked or unsubscribed contacts  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) till which you want to fetch the blocked or unsubscribed contacts  */
    endDate?: string;
    /** Number of documents returned per page */
    limit?: number;
    /** Index of the first document on the page */
    offset?: number;
    /** Comma separated list of emails of the senders from which contacts are blocked or unsubscribed */
    senders?: (string)[];
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ contacts?: ({ blockedAt: string; email: string; reason: { code?: "unsubscribedViaMA" | "unsubscribedViaEmail" | "adminBlocked" | "unsubscribedViaApi" | "hardBounce" | "contactFlaggedAsSpam"; message?: string }; senderEmail: string })[]; count?: number }>;

  /**
   * Unblock or resubscribe a transactional contact by removing their email address from the blacklist. The email address must be URL-encoded in the path parameter and must be a valid email format. If the contact is not found in the blocklist, a 404 error is returned.
   */
  deleteSmtpBlockedcontactsEmail: (input: {
    /** contact email (urlencoded) to unblock. */
    email: string;
  }) => Promise<undefined>;

  /**
   * Get the list of blocked domains
   */
  getBlockedDomains: () => Promise<{ domains: (string)[] }>;

  /**
   * Blocks a new domain in order to avoid messages being sent to the same
   */
  blockNewDomain: (input: {
    /** name of the domain to be blocked */
    domain: string;
  }) => Promise<undefined>;

  /**
   * Unblocks an existing domain from the list of blocked domains
   */
  deleteBlockedDomain: (input: {
    /** The name of the domain to be deleted */
    domain: string;
  }) => Promise<undefined>;

  /**
   * Delete hardbounces. To use carefully (e.g. in case of temporary ISP failures)
   */
  deleteHardbounces: (input: {
    /** Target a specific email address */
    contactEmail?: string;
    /** Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate */
    endDate?: string;
    /** Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate */
    startDate?: string;
  }) => Promise<undefined>;

  /**
   * Send a transactional email to one or more recipients, either using inline HTML content or a pre-built template via `templateId`. You can schedule emails for future delivery using `scheduledAt` (UTC, up to 5-minute delay), send multiple personalized versions with `messageVersions` (max 2000 total recipients, 99 per version), and attach files via URL or base64-encoded content. A `sender` and `subject` are required when no `templateId` is provided; when a `templateId` is used, the template''s sender and subject are applied unless overridden.
   */
  sendTransacEmail: (input: {
    /** Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.  */
    attachment?: ({ content?: string; name?: string; url?: string })[];
    /** UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated. */
    batchId?: string;
    /** Array of BCC recipient objects. Each object contains an email address and an optional name.  */
    bcc?: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[];
    /** Array of CC recipient objects. Each object contains an email address and an optional name.  */
    cc?: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[];
    /** Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`  */
    headers?: { [key: string]: unknown };
    /** HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.  */
    htmlContent?: string;
    /** Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.  */
    messageVersions?: ({ bcc?: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[]; cc?: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[]; htmlContent?: string; params?: { [key: string]: unknown }; replyTo?: { email: string; name?: string }; subject?: string; textContent?: string; to: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[] })[];
    /** Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.  */
    params?: { [key: string]: unknown };
    /** Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.  */
    replyTo?: { email: string; name?: string };
    /** UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes. */
    scheduledAt?: string;
    /** Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.  */
    sender?: { email?: string; id?: number; name?: string };
    /** Email subject line. Required when `templateId` is not provided.  */
    subject?: string;
    /** Array of tags for categorizing and filtering emails */
    tags?: (string)[];
    /** Template identifier */
    templateId?: number;
    /** Plain text body content of the email. Ignored when `templateId` is provided.  */
    textContent?: string;
    /** Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`  */
    to?: ({ contactPixelTrackingConsent?: boolean; email: string; name?: string; removeTrackingPixel?: boolean })[];
  }) => Promise<{ messageId?: string; messageIds?: (string)[] }>;

  /**
   * Delete scheduled batch of emails by batchId or single scheduled email by messageId
   */
  deleteScheduledEmailById: (input: {
    /** The `batchId` of scheduled emails batch (must be a valid UUIDv4) or the `messageId` of scheduled email (enclosed in angle brackets with @ sign, e.g. `<...@domain>`). */
    identifier: string;
  }) => Promise<undefined>;

  /**
   * Fetch scheduled batch of emails by batchId or single scheduled email by messageId (Can retrieve data upto 30 days old)
   */
  getScheduledEmailById: (input: {
    /** The `batchId` of scheduled emails batch (must be a valid UUIDv4) or the `messageId` of scheduled email (enclosed in angle brackets with @ sign, e.g. `<...@domain>`). When using `messageId`, the `limit`, `offset`, `sort`, and `status` query parameters are ignored. */
    identifier: string;
    /** Mandatory if `endDate` is used. Starting date (YYYY-MM-DD) from which you want to fetch the list. Cannot be more than 30 days older than the current date. */
    startDate?: string;
    /** Mandatory if `startDate` is used. Ending date (YYYY-MM-DD) till which you want to fetch the list. Maximum time period that can be selected is one month. */
    endDate?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed. Not valid when identifier is `messageId`. */
    sort?: "asc" | "desc";
    /** Filter the records by `status` of the scheduled email batch or message. Not valid when identifier is `messageId`. */
    status?: "processed" | "inProgress" | "queued";
    /** Number of documents returned per page. Not valid when identifier is `messageId`. */
    limit?: number;
    /** Index of the first document on the page.  Not valid when identifier is `messageId`. */
    offset?: number;
  }) => Promise<{ batches?: ({ createdAt: string; scheduledAt: string; status: "inProgress" | "queued" | "processed" | "error" })[]; count?: number } | { createdAt: string; scheduledAt: string; status: "inProgress" | "queued" | "processed" | "error" }>;

  /**
   * This endpoint will show the list of emails for past 30 days by default. To retrieve emails before that time, please pass startDate and endDate in query filters.
   */
  getTransacEmailsList: (input: {
    /** **Mandatory if templateId and messageId are not passed in query filters.** Email address to which transactional email has been sent.  */
    email?: string;
    /** **Mandatory if email and messageId are not passed in query filters.** Id of the template that was used to compose transactional email.  */
    templateId?: number;
    /** **Mandatory if templateId and email are not passed in query filters.** Message ID of the transactional email sent.  */
    messageId?: string;
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) from which you want to fetch the list. **Maximum time period that can be selected is one month**.  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) till which you want to fetch the list. **Maximum time period that can be selected is one month.**  */
    endDate?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
    /** Number of documents returned per page */
    limit?: number;
    /** Index of the first document in the page */
    offset?: number;
  }) => Promise<{ count?: number; transactionalEmails?: ({ date: string; email: string; from?: string; messageId: string; subject: string; tags?: (string)[]; templateId?: number; uuid: string })[] }>;

  /**
   * <Note title="How to get uuid">You can get the uuid using either of the following methods: Send a GET request to https://api.brevo.com/v3/smtp/emails and pass the message_id in the url. Use your api-key to authenticate the request and you will get your uuid as a response. The uuid can also be fetched from the transactional logs page in your Brevo account, from the address URL.</Note>
   */
  getTransacEmailContent: (input: {
    /** Unique id of the transactional email that has been sent to a particular contact */
    uuid: string;
  }) => Promise<{ attachmentCount?: number; body?: string; date: string; email: string; events: ({ name: string; time: string })[]; subject: string; templateId?: number }>;

  /**
   * Delete SMTP transactional log entries identified by a message ID (enclosed in angle brackets with an @ sign) or a valid email address. Optionally narrow the deletion to a specific date range using `from_date` and `to_date` query parameters (YYYY-MM-DD format). The operation also removes any associated stored email preview content.
   */
  deleteSmtpLogIdentifier: (input: {
    /** MessageId or email address of the transactional log(s) to delete. Must be a valid message ID (enclosed in angle brackets with @ sign) or a valid email address. */
    identifier: string;
    /** Starting date (YYYY-MM-DD) to narrow down logs for deletion */
    from_date?: string;
    /** Ending date (YYYY-MM-DD) to narrow down logs for deletion */
    to_date?: string;
  }) => Promise<undefined>;

  /**
   * This endpoint will show the aggregated stats for past 90 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days
   */
  getAggregatedSmtpReport: (input: {
    /** **Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD). Must be lower than equal to endDate  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD). Must be greater than equal to startDate  */
    endDate?: string;
    /** Number of days in the past including today (positive integer, maximum 90). _Not compatible with 'startDate' and 'endDate'_. Defaults to 90 if neither dates nor days are provided.  */
    days?: number;
    /** Tag of the emails */
    tag?: string;
  }) => Promise<{ blocked?: number; clicks?: number; delivered?: number; hardBounces?: number; invalid?: number; opens?: number; range?: string; requests?: number; softBounces?: number; spamReports?: number; uniqueClicks?: number; uniqueOpens?: number; unsubscribed?: number }>;

  /**
   * This endpoint will show the aggregated stats for past 30 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days
   */
  getEmailEventReport: (input: {
    /** Number limitation for the result returned */
    limit?: number;
    /** Beginning point in the list to retrieve from. */
    offset?: number;
    /** **Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD). Must be lower than equal to endDate  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD). Must be greater than equal to startDate  */
    endDate?: string;
    /** Number of days in the past including today (positive integer, maximum 90). _Not compatible with 'startDate' and 'endDate'_. Defaults to 30 if neither dates nor days are provided.  */
    days?: number;
    /** Filter the report for a specific email addresses */
    email?: string;
    /** Filter the report for a specific event type */
    event?: "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy";
    /** Filter the report for tags (serialized and urlencoded array) */
    tags?: string;
    /** Filter on a specific message id */
    messageId?: string;
    /** Filter on a specific template id */
    templateId?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ events?: ({ date: string; email: string; event: "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy"; from?: string; ip?: string; link?: string; messageId: string; reason?: string; subject?: string; tag?: string; templateId?: number })[] }>;

  /**
   * This endpoint will show the aggregated stats per day for the past 10 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 30 days.
   */
  getSmtpReport: (input: {
    /** Number of documents returned per page */
    limit?: number;
    /** Index of the first document on the page */
    offset?: number;
    /** **Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD)  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD)  */
    endDate?: string;
    /** Number of days in the past including today (positive integer, maximum 30). _Not compatible with 'startDate' and 'endDate'_  */
    days?: number;
    /** Tag of the emails */
    tag?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ reports?: ({ blocked: number; clicks: number; date: string; delivered: number; hardBounces: number; invalid: number; opens: number; requests: number; softBounces: number; spamReports: number; uniqueClicks: number; uniqueOpens: number; unsubscribed: number })[] }>;

  /**
   * Convert email HTML into a design for Brevo's drag-and-drop editor, to preview or inspect the design or the normalizer report before saving. Nothing is saved. To save email HTML as an editable template, prefer sending the HTML directly as `html` to `POST /smtp/template/user-templates` or `PUT /smtp/template/user-templates/{templateId}`; it is converted the same way in that one call, and the large design does not have to be copied back. If you do save the result of this endpoint, pass `design` unmodified as `newsletterContent`. By default the HTML is first rewritten into shapes the converter understands; `normalizer` lists the changes and `notKept` lists what the editor cannot hold. Check the reply before saving: an unclosed brace named in `notKept.styleRules.warning` or an image dropped from a button (`normalizer.dropped`, move it to its own row) are worth fixing in the HTML before converting again; when saving, set `notKept.hidden` text as `previewText`. Mobile or dark-mode styles are not supported yet, and Outlook-only content is not kept. Hover effects and font imports are expected to be dropped.
   */
  convertHtml: (input: {
    /** The email HTML to convert. Must not be blank; at most 2 MiB. The whole request body is limited to 5 MiB. */
    html: string;
    /** Rewrite the HTML into shapes the converter understands before converting it. Defaults to `true`; leave it on unless the HTML must be converted as written. HTML larger than 128 KiB is never normalized; `normalizer.warning` then says so.  */
    normalize?: boolean;
    /** Shape of `design` in the response. `json` (default) returns an object that can be passed unmodified as `newsletterContent` to `POST /smtp/template/user-templates` or `PUT /smtp/template/user-templates/{templateId}`. `yaml` returns the same design as a YAML string, easier to read but not accepted by those endpoints. To save HTML as a template, send it as `html` to those endpoints instead of copying `design`.  */
    format?: "json" | "yaml";
    /** Email subject stored on the design */
    subject?: string;
    /** Template name stored on the design */
    name?: string;
  }) => Promise<{ format?: "json" | "yaml"; design?: unknown; normalizer?: { applied?: boolean; changes?: ({ rule?: string; where?: string; what?: string; dropped?: boolean })[]; dropped?: ({ rule?: string; where?: string; what?: string })[]; remaining?: ({ rule?: string; where?: string; problem?: string })[]; warning?: string }; notKept?: { styleRules: { notCopied: ({ reason: "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"; count: number; examples: (string)[] })[]; warning?: string }; hidden: (string)[]; outlookOnly: (string)[] } }>;

  /**
   * Generate a fully rendered preview of a transactional email template by resolving dynamic variables. Provide either an `email` address (to populate variables from the contact''s attributes) or a `params` object with key-value pairs for manual substitution; at least one of these is required alongside the mandatory `templateId`. The response includes the rendered HTML, subject, sender details, preview text, and any feed names used in the template.
   */
  postPreviewSmtpEmailTemplates: (input: {
    body: unknown | unknown;
  }) => Promise<{ fromEmail?: string; fromName?: string; html?: string; previewText?: string; subject?: string; usedFeedNames?: (string)[] }>;

  /**
   * Create an email template in Brevo's drag-and-drop editor. To save email HTML as an editable template, send the HTML in `html`; it is converted to a drag-and-drop design in the same call, exactly like `POST /smtp/template/convert-html`. There is no need to convert it first and copy the design back, which can cut off or alter a long design. Alternatively, send a design returned by the HTML conversion, unmodified, in `newsletterContent`. Send `html` or `newsletterContent`, not both; with neither, an empty template is created. Returns the ID of the new template, which can be opened and edited at `https://app.brevo.com/templates/email/edit/{id}`. When `html` was sent, the reply has `conversion` (`lost`, `normalizer`, `notKept`). Check it before relying on the template: simplify any part listed in `lost` (a URL that only gained `https://` is fine), close an unclosed brace named in `notKept.styleRules.warning`, move an image dropped from a button (`normalizer.dropped`) to its own row, and set `notKept.hidden` text as `previewText`, then update the template with `PUT /smtp/template/user-templates/{templateId}`. Mobile or dark-mode styles are not supported yet, and Outlook-only content is not kept. Hover effects and font imports are expected to be dropped. For a code-only template that keeps the HTML as written, use `POST /smtp/templates` instead.
   */
  createTemplate: (input: {
    /** Name of the template, as shown in the templates list. Up to 100 characters, no HTML. */
    name: string;
    /** Kind of template to create. `template` for a campaign template, `automation_template` for an automation template. Defaults to `automation_template` when omitted.  */
    type?: "template" | "automation_template";
    /** Subject line of the template */
    subject?: string;
    /** Preview text (pre-header) shown next to the subject in the inbox */
    previewText?: string;
    /** ID of a sender of the account (see `GET /senders`). When omitted, the sender is set later in the editor; a template needs a sender before it can be sent.  */
    senderId?: number;
    /** Name shown as the sender. Defaults to the account's default sender name. */
    senderName?: string;
    /** Locale of the editor for this template. Defaults to `en`. */
    locale?: "en" | "fr" | "de" | "it" | "pt";
    /** Design of the template in the drag-and-drop editor format, as returned by the HTML conversion. Pass it unmodified: the design is not validated or repaired. Cannot be sent with `html`; to save email HTML, send it in `html` instead. When both are omitted, an empty drag-and-drop template is created.  */
    newsletterContent?: { [key: string]: unknown };
    /** Email HTML to save as the template design. It is converted to a drag-and-drop design exactly like the HTML conversion (`POST /smtp/template/convert-html`), then saved as if that design had been sent in `newsletterContent`. At most 2 MiB, and not only whitespace. Cannot be sent with `newsletterContent`. The reply then has `conversion`.  */
    html?: string;
    /** Only used with `html`. Rewrite the HTML into shapes the converter understands before converting it, as the HTML conversion does. Defaults to `true`; leave it on unless the HTML must be converted as written.  */
    normalize?: boolean;
  }) => Promise<{ id: number; thumbnailUrl?: string; sender?: { id?: number; name?: string; email?: string }; conversion?: { normalizer?: { applied?: boolean; changes?: ({ rule?: string; where?: string; what?: string; dropped?: boolean })[]; dropped?: ({ rule?: string; where?: string; what?: string })[]; remaining?: ({ rule?: string; where?: string; problem?: string })[]; warning?: string } | null; lost?: { texts?: (string)[]; links?: (string)[]; images?: (string)[]; tags?: (string)[] }; notKept?: { styleRules: { notCopied: ({ reason: "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"; count: number; examples: (string)[] })[]; warning?: string }; hidden: (string)[]; outlookOnly: (string)[] } } }>;

  /**
   * Update an existing drag-and-drop email template, for example one created with `POST /smtp/template/user-templates`. Only the fields sent are changed. To replace the design with email HTML, send the HTML in `html`; it is converted to a drag-and-drop design in the same call, exactly like `POST /smtp/template/convert-html`. There is no need to convert it first and copy the design back, which can cut off or alter a long design. Alternatively, send a design returned by the HTML conversion, unmodified, in `newsletterContent`. Send `html` or `newsletterContent`, not both. Either one replaces the whole design, the HTML is rebuilt from it, and it only works for drag-and-drop templates without an A/B test or multiple languages. When `html` was sent, the reply has `conversion` (`lost`, `normalizer`, `notKept`). Check it before relying on the template: simplify any part listed in `lost` (a URL that only gained `https://` is fine), close an unclosed brace named in `notKept.styleRules.warning`, move an image dropped from a button (`normalizer.dropped`) to its own row, and set `notKept.hidden` text as `previewText`, then update the template again with `html`. Mobile or dark-mode styles are not supported yet, and Outlook-only content is not kept. Hover effects and font imports are expected to be dropped. Use this to fix or iterate on a saved template instead of creating a new one each time; for a code-only template made with `POST /smtp/templates`, use `PUT /smtp/templates/{templateId}` instead.
   */
  updateTemplate: (input: {
    /** New name of the template, as shown in the templates list. Up to 100 characters, no HTML. Cannot be empty. */
    name?: string;
    /** New subject line of the template */
    subject?: string;
    /** New preview text (pre-header) shown next to the subject in the inbox */
    previewText?: string;
    /** ID of a sender of the account (see `GET /senders`) */
    senderId?: number;
    /** New name shown as the sender. An empty value resets it to the account's default sender name. */
    senderName?: string;
    /** Locale of the editor for this template */
    locale?: "en" | "fr" | "de" | "it" | "pt";
    /** New design of the template in the drag-and-drop editor format, as returned by the HTML conversion. It replaces the whole design, so send the complete design, not only the changed blocks. Pass it unmodified: the design is not validated or repaired. Only for drag-and-drop templates without an A/B test or multiple languages. Cannot be sent with `html`; to save email HTML, send it in `html` instead.  */
    newsletterContent?: { [key: string]: unknown };
    /** Email HTML to save as the template design. It is converted to a drag-and-drop design exactly like the HTML conversion (`POST /smtp/template/convert-html`), and that design replaces the whole design exactly like `newsletterContent`, with the same restrictions. At most 2 MiB, and not only whitespace. Cannot be sent with `newsletterContent`. The reply then has `conversion`.  */
    html?: string;
    /** Only used with `html`. Rewrite the HTML into shapes the converter understands before converting it, as the HTML conversion does. Defaults to `true`; leave it on unless the HTML must be converted as written.  */
    normalize?: boolean;
    /** ID of the drag-and-drop template to update, as returned by `POST /smtp/template/user-templates` */
    templateId: number;
  }) => Promise<{ id: number; thumbnailUrl?: string; sender?: { id?: number; name?: string; email?: string }; conversion?: { normalizer?: { applied?: boolean; changes?: ({ rule?: string; where?: string; what?: string; dropped?: boolean })[]; dropped?: ({ rule?: string; where?: string; what?: string })[]; remaining?: ({ rule?: string; where?: string; problem?: string })[]; warning?: string } | null; lost?: { texts?: (string)[]; links?: (string)[]; images?: (string)[]; tags?: (string)[] }; notKept?: { styleRules: { notCopied: ({ reason: "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"; count: number; examples: (string)[] })[]; warning?: string }; hidden: (string)[]; outlookOnly: (string)[] } } }>;

  /**
   * Retrieve a paginated list of all transactional email templates (including automation templates) with their details such as name, subject, sender, status, HTML content, and timestamps. Results default to 50 per page (max 1000) and are sorted in descending creation order unless overridden. You can filter by active/inactive status using `templateStatus` and by editor type using `editorType` (currently only `richTextEditor` is supported).
   */
  getSmtpTemplates: (input: {
    /** Filter on the status of the template. Active = true, inactive = false */
    templateStatus?: boolean;
    /** Number of documents returned per page */
    limit?: number;
    /** Index of the first document in the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
    /** Filter on the editor type used to create the template. Currently only `richTextEditor` is supported as a filter value. */
    editorType?: "richTextEditor";
  }) => Promise<{ count?: number; templates?: (GetSmtpTemplateOverview)[] }>;

  /**
   * Create a new transactional email template with the specified sender, subject, and content. The `sender`, `subject`, and `templateName` fields are required. Template content can be provided via `htmlContent` (minimum 10 characters) or `htmlUrl`; at least one must be supplied. Templates are created as inactive by default unless `isActive` is explicitly set to `true`.
   */
  createSmtpTemplate: (input: {
    /** Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'  */
    attachmentUrl?: string;
    /** Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**  */
    htmlContent?: string;
    /** Url which contents the body of the email message. REQUIRED if htmlContent is empty */
    htmlUrl?: string;
    /** Status of template. isActive = true means template is active and isActive = false means template is inactive */
    isActive?: boolean;
    /** Email on which campaign recipients will be able to reply to */
    replyTo?: string;
    /** Sender details including id or email and name (_optional_). Only one of either Sender's email or Sender's ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**  */
    sender: { email?: string; id?: number; name?: string };
    /** Subject of the template */
    subject: string;
    /** Tag of the template */
    tag?: string;
    /** Name of the template */
    templateName: string;
    /** To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization  */
    toField?: string;
  }) => Promise<{ id: number }>;

  /**
   * Retrieve the full details of a specific transactional email template by its numeric ID or custom template identifier string. The response includes the template name, subject, sender information, HTML content, active status, creation and modification timestamps, reply-to address, tag, and a `doiTemplate` flag indicating whether the template is a double opt-in template (detected by the presence of optin-related tags or variables in the content).
   */
  getSmtpTemplate: (input: {
    /** ID of the template. Can be a numeric template ID or a custom template identifier string (alphanumeric, hyphens, and underscores only, max 64 characters, must start with a letter). */
    templateId: number | string;
  }) => Promise<GetSmtpTemplateOverview>;

  /**
   * Update an existing transactional email template by its numeric ID or custom template identifier string. All fields in the request body are optional; only the provided fields will be updated. You can update the template name, subject, sender, reply-to address, HTML content (via `htmlContent` or `htmlUrl`), active status, tag, attachment URL, and the personalized `toField`. Only one of sender email or sender ID should be provided per request.
   */
  updateSmtpTemplate: (input: {
    /** Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps  */
    attachmentUrl?: string;
    /** **Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)  */
    htmlContent?: string;
    /** **Required if htmlContent is empty**. URL to the body of the email (HTML)  */
    htmlUrl?: string;
    /** Status of the template. isActive = false means template is inactive, isActive = true means template is active */
    isActive?: boolean;
    /** Email on which campaign recipients will be able to reply to */
    replyTo?: string;
    /** Sender details including id or email and name (_optional_). Only one of either Sender's email or Sender's ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**  */
    sender?: { email?: string; id?: number; name?: string };
    /** Subject of the email */
    subject?: string;
    /** Tag of the template */
    tag?: string;
    /** Name of the template */
    templateName?: string;
    /** To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization  */
    toField?: string;
    /** ID of the template. Can be a numeric template ID or a custom template identifier string. */
    templateId: number | string;
  }) => Promise<undefined>;

  /**
   * Permanently delete a transactional email template by its numeric ID. Only inactive templates can be deleted; attempting to delete an active template returns a 405 error. To deactivate a template before deletion, use `PUT /smtp/templates/{templateId}` with `isActive` set to `false`. Deletion also removes associated newsletter template data and triggers asynchronous cleanup of shared assets.
   */
  deleteSmtpTemplate: (input: {
    /** id of the template */
    templateId: number;
  }) => Promise<undefined>;

  /**
   * Send a test email of the specified transactional template to one or more recipients. Provide an array of email addresses in the `emailTo` field; if left empty, the test mail is sent to your entire test list. You can send a maximum of 50 test emails per day, and all provided email addresses must be valid.
   */
  sendTestTemplate: (input: {
    /** List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. Per-request and daily limits apply, see the endpoint description_.  */
    emailTo?: (string)[];
    /** Id of the template */
    templateId: number;
  }) => Promise<undefined>;

  /**
   * <Note>If the user includes stop code in the Transactional SMS, then it will be switched to Marketing SMS automatically and it will be interpreted as a Marketing SMS. To send Transactional SMS as Transactional, it is important not to use stop code. Note: For adding a stop code, client has to add reply STOP to [STOP_CODE] and the [STOP_CODE] will be replaced with the number.</Note> <Note title="For end users in France">Transactional SMS can be sent at any time without time restrictions. However, if a message is categorized as Marketing, it must adhere to specific time restrictions. Messages sent outside of these restricted hours will experience delays and will be processed during allowable times. Specifically, Marketing SMS cannot be processed between 10pm and 8am, on Sundays, and on French public holidays.</Note>
   */
  sendAsyncTransactionalSms: (input: {
    body: SendTransacSms;
  }) => Promise<{ messageId: number }>;

  /**
   * Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.
   */
  sendTransacSms: (input: {
    body: SendTransacSms;
  }) => Promise<{ messageId: number; reference: string; remainingCredits?: number; smsCount?: number; usedCredits?: number }>;

  /**
   * Retrieve an aggregated report of your transactional SMS activity over a specified time period, including counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format) or by a number of past `days` (not compatible with date range). You can further narrow results by `tag`. If no date filter is provided, the report covers all available data and returns the auto-detected date range.
   */
  getTransacAggregatedSmsReport: (input: {
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report  */
    endDate?: string;
    /** Number of days in the past including today (positive integer). **Not compatible with startDate and endDate**  */
    days?: number;
    /** Filter on a tag */
    tag?: string;
  }) => Promise<{ accepted?: number; blocked?: number; delivered?: number; hardBounces?: number; range?: string; rejected?: number; replied?: number; requests?: number; skipped?: number; softBounces?: number; unsubscribed?: number }>;

  /**
   * Retrieve a paginated list of individual SMS event records (unaggregated), including event type, phone number, message ID, timestamp, tag, and reason or reply content where applicable. Results default to 50 per page (max 100) and are sorted in descending order unless overridden. Filter by date range (`startDate`/`endDate`), past `days` (not compatible with date range), specific `event` type (e.g. delivered, bounces, replies), `phoneNumber`, or `tags`. Bounce events include the failure reason, and reply events include the reply content.
   */
  getSmsEvents: (input: {
    /** Number of documents per page */
    limit?: number;
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report  */
    endDate?: string;
    /** Index of the first document of the page */
    offset?: number;
    /** Number of days in the past including today (positive integer). **Not compatible with 'startDate' and 'endDate'**  */
    days?: number;
    /** Filter the report for a specific phone number */
    phoneNumber?: string;
    /** Filter the report for specific events */
    event?: "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped";
    /** Filter the report for specific tags passed as a serialized urlencoded array */
    tags?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ events?: ({ date?: string; event?: "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped"; messageId?: string; phoneNumber?: string; reason?: string; reply?: string; tag?: string })[] }>;

  /**
   * Retrieve a day-by-day breakdown of your transactional SMS activity, with each entry containing the date and counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format), by a number of past `days` (not compatible with date range), or by `tag`. Results are sorted in descending order by default unless overridden with the `sort` parameter.
   */
  getTransacSmsReport: (input: {
    /** **Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report  */
    startDate?: string;
    /** **Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report  */
    endDate?: string;
    /** Number of days in the past including today (positive integer). **Not compatible with 'startDate' and 'endDate'**  */
    days?: number;
    /** Filter on a tag */
    tag?: string;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ reports?: ({ accepted?: number; blocked?: number; date?: string; delivered?: number; hardBounces?: number; rejected?: number; replied?: number; requests?: number; skipped?: number; softBounces?: number; unsubscribed?: number })[] }>;

  /**
   * Return all your created SMS templates
   */
  getSmsTemplates: (input: {
    /** Number of documents returned per page */
    limit?: number;
    /** Index of the first document in the page */
    offset?: number;
    /** Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed */
    sort?: "asc" | "desc";
  }) => Promise<{ count?: number; templates?: ({ id?: number; name?: string; short_url_enabled?: boolean; message?: string; compliance?: { compliance_toggle?: boolean; organisation_prefix?: string; stop_keyword?: string }; encryption?: boolean; unicode_sms?: boolean; media_file?: string; media_file_size?: string; media_url?: string; createdAt?: string; updatedAt?: string })[] }>;
};

export * from "./schemas.js";
