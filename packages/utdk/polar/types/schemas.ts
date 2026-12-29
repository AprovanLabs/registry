export type Address = {
  line1?: string | null;
  line2?: string | null;
  postal_code?: string | null;
  city?: string | null;
  state?: string | null;
  country: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KP" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW";
};

export type AddressDict = {
  line1?: string;
  line2?: string;
  postal_code?: string;
  city?: string;
  state?: string;
  country: string;
};

export type AddressInput = {
  line1?: string | null;
  line2?: string | null;
  postal_code?: string | null;
  city?: string | null;
  state?: string | null;
  country: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW";
};

export type AggregationFunction = "count" | "sum" | "max" | "min" | "avg" | "unique";

/** Schema of a custom field attached to a resource. */
export type AttachedCustomField = {
  /** ID of the custom field. */
  custom_field_id: string;
  custom_field: CustomField;
  /** Order of the custom field in the resource. */
  order: number;
  /** Whether the value is required for this custom field. */
  required: boolean;
};

/** Schema to attach a custom field to a resource. */
export type AttachedCustomFieldCreate = {
  /** ID of the custom field to attach. */
  custom_field_id: string;
  /** Whether the value is required for this custom field. */
  required: boolean;
};

/** An event created by Polar when an order is paid via customer balance. */
export type BalanceCreditOrderEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceCreditOrderMetadata;
};

export type BalanceCreditOrderMetadata = {
  order_id: string;
  product_id?: string;
  subscription_id?: string;
  amount: number;
  currency: string;
  tax_amount: number;
  tax_state?: string | null;
  tax_country?: string | null;
  fee: number;
  exchange_rate?: number;
};

/** An event created by Polar when an order is disputed. */
export type BalanceDisputeEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceDisputeMetadata;
};

export type BalanceDisputeMetadata = {
  transaction_id: string;
  dispute_id: string;
  order_id?: string;
  order_created_at?: string;
  product_id?: string;
  subscription_id?: string;
  amount: number;
  currency: string;
  presentment_amount: number;
  presentment_currency: string;
  tax_amount: number;
  tax_state?: string | null;
  tax_country?: string | null;
  fee: number;
  exchange_rate?: number;
};

/** An event created by Polar when a dispute is won and funds are reinstated. */
export type BalanceDisputeReversalEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceDisputeMetadata;
};

/** An event created by Polar when an order is paid. */
export type BalanceOrderEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceOrderMetadata;
};

export type BalanceOrderMetadata = {
  transaction_id: string;
  order_id: string;
  product_id?: string;
  subscription_id?: string;
  amount: number;
  net_amount?: number;
  currency: string;
  presentment_amount: number;
  presentment_currency: string;
  tax_amount: number;
  tax_state?: string | null;
  tax_country?: string | null;
  fee: number;
  exchange_rate?: number;
};

/** An event created by Polar when an order is refunded. */
export type BalanceRefundEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceRefundMetadata;
};

export type BalanceRefundMetadata = {
  transaction_id: string;
  refund_id: string;
  order_id?: string;
  order_created_at?: string;
  product_id?: string;
  subscription_id?: string;
  amount: number;
  currency: string;
  presentment_amount: number;
  presentment_currency: string;
  refundable_amount?: number;
  tax_amount: number;
  tax_state?: string | null;
  tax_country?: string | null;
  fee: number;
  exchange_rate?: number;
};

/** An event created by Polar when a refund is reverted. */
export type BalanceRefundReversalEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BalanceRefundMetadata;
};

export type Benefit = BenefitCustom | BenefitDiscord | BenefitGitHubRepository | BenefitDownloadables | BenefitLicenseKeys | BenefitMeterCredit | BenefitFeatureFlag | BenefitSlackSharedChannel;

export type BenefitCreate = BenefitCustomCreate | BenefitDiscordCreate | BenefitGitHubRepositoryCreate | BenefitDownloadablesCreate | BenefitLicenseKeysCreate | BenefitMeterCreditCreate | BenefitFeatureFlagCreate | BenefitSlackSharedChannelCreate;

/** A benefit of type `custom`.  Use it to grant any kind of benefit that doesn't fit in the other types. */
export type BenefitCustom = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitCustomProperties;
  visibility_configurable: boolean;
};

/** Schema to create a benefit of type `custom`. */
export type BenefitCustomCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitCustomCreateProperties;
};

/** Properties for creating a benefit of type `custom`. */
export type BenefitCustomCreateProperties = {
  note?: string | null | null;
};

/** Properties for a benefit of type `custom`. */
export type BenefitCustomProperties = {
  note: string | null | null;
};

export type BenefitCustomPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitCustomUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  type: string;
  properties?: BenefitCustomProperties | null;
};

/** An event created by Polar when a benefit is cycled. */
export type BenefitCycledEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BenefitGrantMetadata;
};

/** A benefit of type `discord`.  Use it to automatically invite your backers to a Discord server. */
export type BenefitDiscord = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitDiscordProperties;
  visibility_configurable: boolean;
};

export type BenefitDiscordCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitDiscordCreateProperties;
};

/** Properties to create a benefit of type `discord`. */
export type BenefitDiscordCreateProperties = {
  /** The ID of the Discord server. */
  guild_id: string;
  /** The ID of the Discord role to grant. */
  role_id: string;
  /** Whether to kick the member from the Discord server on revocation. */
  kick_member: boolean;
};

/** Properties for a benefit of type `discord`. */
export type BenefitDiscordProperties = {
  /** The ID of the Discord server. */
  guild_id: string;
  /** The ID of the Discord role to grant. */
  role_id: string;
  /** Whether to kick the member from the Discord server on revocation. */
  kick_member: boolean;
};

export type BenefitDiscordPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitDiscordUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  type: string;
  properties?: BenefitDiscordCreateProperties | null;
};

export type BenefitDownloadableFile = {
  /** The ID of the object. */
  id: string;
  organization_id: string;
  name: string;
  path: string;
  mime_type: string;
  size: number;
  storage_version: string | null;
  checksum_etag: string | null;
  checksum_sha256_base64: string | null;
  checksum_sha256_hex: string | null;
  last_modified_at: string | null;
  version: string | null;
  service: string;
  is_uploaded: boolean;
  created_at: string;
  flagged_malicious_at: string | null;
  /** Number of distinct customers or members who downloaded the file. */
  downloaders: number;
  /** Total number of downloads for the file. */
  downloads: number;
  size_readable: string;
};

export type BenefitDownloadables = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitDownloadablesProperties;
  visibility_configurable: boolean;
};

export type BenefitDownloadablesCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitDownloadablesCreateProperties;
};

export type BenefitDownloadablesCreateProperties = {
  archived?: { [key: string]: boolean | undefined };
  files: (string)[];
};

export type BenefitDownloadablesProperties = {
  archived: { [key: string]: boolean | undefined };
  files: (string)[];
};

export type BenefitDownloadablesPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitDownloadablesUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  type: string;
  properties?: BenefitDownloadablesCreateProperties | null;
};

/** A benefit of type `feature_flag`.  Use it to grant feature flags with key-value metadata that can be queried via the API and webhooks. */
export type BenefitFeatureFlag = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitFeatureFlagProperties;
  visibility_configurable: boolean;
};

/** Schema to create a benefit of type `feature_flag`. */
export type BenefitFeatureFlagCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitFeatureFlagCreateProperties;
};

/** Properties for creating a benefit of type `feature_flag`. */
export type BenefitFeatureFlagCreateProperties = { [key: string]: unknown };

/** Properties for a benefit of type `feature_flag`. */
export type BenefitFeatureFlagProperties = { [key: string]: unknown };

export type BenefitFeatureFlagPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitFeatureFlagUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  type: string;
  properties?: BenefitFeatureFlagProperties | null;
};

/** A benefit of type `github_repository`.  Use it to automatically invite your backers to a private GitHub repository. */
export type BenefitGitHubRepository = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitGitHubRepositoryProperties;
  visibility_configurable: boolean;
};

export type BenefitGitHubRepositoryCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitGitHubRepositoryCreateProperties;
};

/** Properties to create a benefit of type `github_repository`. */
export type BenefitGitHubRepositoryCreateProperties = {
  /** The owner of the repository. */
  repository_owner: string;
  /** The name of the repository. */
  repository_name: string;
  /** The permission level to grant. Read more about roles and their permissions on [GitHub documentation](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#permissions-for-each-role). */
  permission: "pull" | "triage" | "push" | "maintain" | "admin";
};

/** Properties for a benefit of type `github_repository`. */
export type BenefitGitHubRepositoryProperties = {
  /** The owner of the repository. */
  repository_owner: string;
  /** The name of the repository. */
  repository_name: string;
  /** The permission level to grant. Read more about roles and their permissions on [GitHub documentation](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#permissions-for-each-role). */
  permission: "pull" | "triage" | "push" | "maintain" | "admin";
};

export type BenefitGitHubRepositoryPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitGitHubRepositoryUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  type: string;
  properties?: BenefitGitHubRepositoryCreateProperties | null;
};

export type BenefitGrant = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the grant. */
  id: string;
  /** The timestamp when the benefit was granted. If `None`, the benefit is not granted. */
  granted_at?: string | null;
  /** Whether the benefit is granted. */
  is_granted: boolean;
  /** The timestamp when the benefit was revoked. If `None`, the benefit is not revoked. */
  revoked_at?: string | null;
  /** Whether the benefit is revoked. */
  is_revoked: boolean;
  /** The ID of the subscription that granted this benefit. */
  subscription_id: string | null;
  /** The ID of the order that granted this benefit. */
  order_id: string | null;
  /** The ID of the customer concerned by this grant. */
  customer_id: string;
  /** The ID of the member concerned by this grant. */
  member_id?: string | null;
  /** The ID of the benefit concerned by this grant. */
  benefit_id: string;
  /** The error information if the benefit grant failed with an unrecoverable error. */
  error?: BenefitGrantError | null;
  customer: Customer;
  member?: Member | null;
  benefit: Benefit;
  properties: BenefitGrantDiscordProperties | BenefitGrantGitHubRepositoryProperties | BenefitGrantDownloadablesProperties | BenefitGrantLicenseKeysProperties | BenefitGrantCustomProperties | BenefitGrantFeatureFlagProperties | BenefitGrantSlackSharedChannelProperties;
};

export type BenefitGrantCustomProperties = { [key: string]: unknown };

export type BenefitGrantDiscordProperties = {
  account_id?: string | null;
  guild_id?: string;
  role_id?: string;
  granted_account_id?: string;
};

export type BenefitGrantDownloadablesProperties = {
  files?: (string)[];
};

export type BenefitGrantError = {
  message: string;
  type: string;
  timestamp: string;
};

export type BenefitGrantFeatureFlagProperties = { [key: string]: unknown };

export type BenefitGrantGitHubRepositoryProperties = {
  account_id?: string | null;
  repository_owner?: string;
  repository_name?: string;
  permission?: "pull" | "triage" | "push" | "maintain" | "admin";
  granted_account_id?: string;
};

export type BenefitGrantLicenseKeysProperties = {
  user_provided_key?: string;
  license_key_id?: string;
  display_key?: string;
};

export type BenefitGrantMetadata = {
  benefit_id: string;
  benefit_grant_id: string;
  benefit_type: BenefitType;
  member_id?: string;
};

export type BenefitGrantSlackSharedChannelProperties = {
  invited_email?: string;
  channel_id?: string;
  channel_name?: string;
  invite_id?: string;
  invite_url?: string;
  connected_team_id?: string;
};

/** An event created by Polar when a benefit is granted to a customer. */
export type BenefitGrantedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BenefitGrantMetadata;
};

export type BenefitLicenseKeyActivationCreateProperties = {
  limit: number;
  enable_customer_admin: boolean;
};

export type BenefitLicenseKeyActivationProperties = {
  limit: number;
  enable_customer_admin: boolean;
};

export type BenefitLicenseKeyExpirationProperties = {
  ttl: number;
  timeframe: "year" | "month" | "day";
};

export type BenefitLicenseKeys = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitLicenseKeysProperties;
  visibility_configurable: boolean;
};

export type BenefitLicenseKeysCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitLicenseKeysCreateProperties;
};

export type BenefitLicenseKeysCreateProperties = {
  prefix?: string | null;
  expires?: BenefitLicenseKeyExpirationProperties | null;
  activations?: BenefitLicenseKeyActivationCreateProperties | null;
  limit_usage?: number | null;
};

export type BenefitLicenseKeysProperties = {
  prefix: string | null;
  expires: BenefitLicenseKeyExpirationProperties | null;
  activations: BenefitLicenseKeyActivationProperties | null;
  limit_usage: number | null;
};

export type BenefitLicenseKeysPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitLicenseKeysUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  type: string;
  properties?: BenefitLicenseKeysCreateProperties | null;
};

/** A benefit of type `meter_unit`.  Use it to grant a number of units on a specific meter. */
export type BenefitMeterCredit = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitMeterCreditProperties;
  visibility_configurable: boolean;
};

/** Schema to create a benefit of type `meter_unit`. */
export type BenefitMeterCreditCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitMeterCreditCreateProperties;
};

/** Properties for creating a benefit of type `meter_unit`. */
export type BenefitMeterCreditCreateProperties = {
  units: number;
  rollover: boolean;
  meter_id: string;
};

/** Properties for a benefit of type `meter_unit`. */
export type BenefitMeterCreditProperties = {
  units: number;
  rollover: boolean;
  meter_id: string;
};

/** A benefit of type `meter_credit`.  Grants a number of units on a specific meter. */
export type BenefitMeterCreditPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  properties: BenefitMeterCreditPublicProperties;
};

/** Properties for a benefit of type `meter_credit`. */
export type BenefitMeterCreditPublicProperties = {
  units: number;
  meter_id: string;
};

export type BenefitMeterCreditUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  type: string;
  properties?: BenefitMeterCreditCreateProperties | null;
};

export type BenefitPublic = BenefitCustomPublic | BenefitDiscordPublic | BenefitGitHubRepositoryPublic | BenefitDownloadablesPublic | BenefitLicenseKeysPublic | BenefitFeatureFlagPublic | BenefitSlackSharedChannelPublic | BenefitMeterCreditPublic;

/** An event created by Polar when a benefit is revoked from a customer. */
export type BenefitRevokedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BenefitGrantMetadata;
};

export type BenefitSlackSharedChannel = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** The visibility of the benefit in the customer portal. */
  visibility: BenefitVisibility;
  properties: BenefitSlackSharedChannelProperties;
  visibility_configurable: boolean;
};

export type BenefitSlackSharedChannelCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  type: string;
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description: string;
  /** The ID of the organization owning the benefit. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The visibility of the benefit in the customer portal. */
  visibility?: BenefitVisibility | null;
  properties: BenefitSlackSharedChannelCreateProperties;
};

export type BenefitSlackSharedChannelCreateProperties = {
  /** Polar Slack integration to use for this benefit. */
  slack_integration_id: string;
  channel_name_template: string;
  private?: boolean;
  welcome_message?: string | null;
  archive_on_revoke?: boolean;
  team_invitees?: (string)[];
};

export type BenefitSlackSharedChannelProperties = {
  /** Polar Slack integration linked to this benefit. */
  slack_integration_id: string;
  /** Template for the channel name. Supports placeholders: {customer_name}, {customer_email_local}, and {metadata.<key>} for any value stored in customer user metadata. */
  channel_name_template: string;
  /** Create the channel as private (recommended). */
  private?: boolean;
  /** Optional message posted to the channel right after creation. */
  welcome_message?: string | null;
  /** Archive the channel when the benefit is revoked. */
  archive_on_revoke?: boolean;
  /** Slack user IDs from the merchant workspace to invite to every channel created for this benefit. */
  team_invitees?: (string)[];
};

export type BenefitSlackSharedChannelPublic = {
  /** The ID of the benefit. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  type: string;
  /** The description of the benefit. */
  description: string;
  /** Whether the benefit is selectable when creating a product. */
  selectable: boolean;
  /** Whether the benefit is deletable. */
  deletable: boolean;
  /** Whether the benefit is deleted. */
  is_deleted: boolean;
  /** The ID of the organization owning the benefit. */
  organization_id: string;
};

export type BenefitSlackSharedChannelUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The description of the benefit. Will be displayed on products having this benefit. */
  description?: string | null;
  type: string;
  properties?: BenefitSlackSharedChannelCreateProperties | null;
};

export type BenefitSortProperty = "created_at" | "-created_at" | "description" | "-description" | "type" | "-type" | "user_order" | "-user_order";

export type BenefitType = "custom" | "discord" | "github_repository" | "downloadables" | "license_keys" | "meter_credit" | "feature_flag" | "slack_shared_channel";

/** An event created by Polar when a benefit is updated. */
export type BenefitUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: BenefitGrantMetadata;
};

export type BenefitVisibility = "draft" | "private" | "public";

export type BillingAddressFieldMode = "required" | "optional" | "disabled";

/** Schema of a payment with a card payment method. */
export type CardPayment = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The payment processor. */
  processor: PaymentProcessor;
  /** The payment status. */
  status: PaymentStatus;
  /** The payment amount in cents. */
  amount: number;
  /** The payment currency */
  currency: string;
  /** The payment method used. */
  method: string;
  /** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
  trigger: PaymentTrigger | null;
  /** Error code, if the payment was declined. */
  decline_reason: string | null;
  /** Human-readable error message, if the payment was declined. */
  decline_message: string | null;
  /** The ID of the organization that owns the payment. */
  organization_id: string;
  /** The ID of the checkout session associated with this payment. */
  checkout_id: string | null;
  /** The ID of the order associated with this payment. */
  order_id: string | null;
  /** Additional metadata from the payment processor for internal use. */
  processor_metadata?: { [key: string]: unknown };
  /** Additional metadata for the card payment method. */
  method_metadata: CardPaymentMetadata;
};

/** Additional metadata for a card payment method. */
export type CardPaymentMetadata = {
  /** The brand of the card used for the payment. */
  brand: string;
  /** The last 4 digits of the card number. */
  last4: string;
};

/** Checkout session data retrieved using an access token. */
export type Checkout = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  /** Payment processor used. */
  payment_processor: PaymentProcessor;
  /**          Status of the checkout session.          - Open: the checkout session was opened.         - Expired: the checkout session was expired and is no more accessible.         - Confirmed: the user on the checkout session clicked Pay. This is not indicative of the payment's success status.         - Failed: the checkout definitely failed for technical reasons and cannot be retried. In most cases, this state is never reached.         - Succeeded: the payment on the checkout was performed successfully.          */
  status: CheckoutStatus;
  /** Client secret used to update and complete the checkout session from the client. */
  client_secret: string;
  /** URL where the customer can access the checkout session. */
  url: string;
  /** Expiration date and time of the checkout session. */
  expires_at: string;
  /** URL where the customer will be redirected after a successful payment. */
  success_url: string;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url: string | null;
  /** When checkout is embedded, represents the Origin of the page embedding the checkout. Used as a security measure to send messages only to the embedding page. */
  embed_origin: string | null;
  /** Amount in cents, before discounts and taxes. */
  amount: number;
  /** Predefined number of seats (works with seat-based pricing only) */
  seats?: number | null;
  /** Minimum number of seats (works with seat-based pricing only) */
  min_seats?: number | null;
  /** Maximum number of seats (works with seat-based pricing only) */
  max_seats?: number | null;
  /** Predefined number of units (works with unit-based pricing only) */
  units: number | null;
  /** Minimum number of units (works with unit-based pricing only) */
  min_units: number | null;
  /** Maximum number of units (works with unit-based pricing only) */
  max_units: number | null;
  /** Discount amount in cents. */
  discount_amount: number;
  /** Amount in cents, after discounts but before taxes. */
  net_amount: number;
  /** Sales tax amount in cents. If `null`, it means there is no enough information yet to calculate it. */
  tax_amount: number | null;
  /** Tax behavior of the checkout. `inclusive` means the price includes tax, `exclusive` means tax is added on top. If `null`, tax is not yet calculated. */
  tax_behavior: TaxBehavior | null;
  /** Amount in cents, after discounts and taxes. */
  total_amount: number;
  /** Currency code of the checkout session. */
  currency: string;
  /** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
  allow_trial: boolean | null;
  /** Interval unit of the trial period, if any. This value is either set from the checkout, if `trial_interval` is set, or from the selected product. */
  active_trial_interval: TrialInterval | null;
  /** Number of interval units of the trial period, if any. This value is either set from the checkout, if `trial_interval_count` is set, or from the selected product. */
  active_trial_interval_count: number | null;
  /** End date and time of the trial period, if any. */
  trial_end: string | null;
  /** ID of the organization owning the checkout session. */
  organization_id: string;
  /** ID of the product to checkout. */
  product_id: string | null;
  /** ID of the product price to checkout. */
  product_price_id: string | null;
  /** ID of the discount applied to the checkout. */
  discount_id: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
  require_billing_address: boolean;
  /** Whether the discount is applicable to the checkout. Typically, free and custom prices are not discountable. */
  is_discount_applicable: boolean;
  /** Whether the product price is free, regardless of discounts. */
  is_free_product_price: boolean;
  /** Whether the checkout requires payment, e.g. in case of free products or discounts that cover the total amount. */
  is_payment_required: boolean;
  /** Whether the checkout requires setting up a payment method, regardless of the amount, e.g. subscriptions that have first free cycles. */
  is_payment_setup_required: boolean;
  /** Whether the checkout requires a payment form, whether because of a payment or payment method setup. */
  is_payment_form_required: boolean;
  customer_id: string | null;
  /** Whether the customer is a business or an individual. If `true`, the customer will be required to fill their full billing address and billing name. */
  is_business_customer: boolean;
  /** Name of the customer. */
  customer_name: string | null;
  /** Email address of the customer. */
  customer_email: string | null;
  customer_ip_address: string | null;
  customer_billing_name: string | null;
  customer_billing_address: Address | null;
  customer_tax_id: string | null;
  locale?: string | null;
  /** Payment method type selected by the customer in the checkout form, e.g. `card`, `apple_pay` or `upi`. */
  payment_method_type: string | null;
  payment_processor_metadata: { [key: string]: string | undefined };
  /** Determine which billing address fields should be disabled, optional or required in the checkout form. */
  billing_address_fields: CheckoutBillingAddressFields;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  metadata: MetadataOutputType;
  /** ID of the customer in your system. If a matching customer exists on Polar, the resulting order will be linked to this customer. Otherwise, a new customer will be created with this external ID set. */
  external_customer_id: string | null;
  /** List of products available to select. */
  products: (CheckoutProduct)[];
  /** Product selected to checkout. */
  product: CheckoutProduct | null;
  /** Price of the selected product. */
  product_price: LegacyRecurringProductPrice | ProductPrice | null;
  /** Mapping of product IDs to their list of prices. */
  prices: { [key: string]: (LegacyRecurringProductPrice | ProductPrice)[] | undefined } | null;
  discount: CheckoutDiscountFixedOnceForeverDuration | CheckoutDiscountFixedRepeatDuration | CheckoutDiscountPercentageOnceForeverDuration | CheckoutDiscountPercentageRepeatDuration | null;
  subscription_id: string | null;
  attached_custom_fields: (AttachedCustomField)[] | null;
  customer_metadata: { [key: string]: string | number | boolean | undefined };
};

export type CheckoutBillingAddressFields = {
  country: BillingAddressFieldMode;
  state: BillingAddressFieldMode;
  city: BillingAddressFieldMode;
  postal_code: BillingAddressFieldMode;
  line1: BillingAddressFieldMode;
  line2: BillingAddressFieldMode;
};

export type CheckoutCreate = CheckoutProductsCreate;

/** An event created by Polar when a checkout is created. */
export type CheckoutCreatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: CheckoutCreatedMetadata;
};

export type CheckoutCreatedMetadata = {
  checkout_id: string;
  checkout_status: string;
  product_id?: string;
};

/** Schema for a fixed amount discount that is applied once or forever. */
export type CheckoutDiscountFixedOnceForeverDuration = {
  duration: DiscountDuration;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** The ID of the object. */
  id: string;
  name: string;
  code: string | null;
};

/** Schema for a fixed amount discount that is applied on every invoice for a certain number of months. */
export type CheckoutDiscountFixedRepeatDuration = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** The ID of the object. */
  id: string;
  name: string;
  code: string | null;
};

/** Schema for a percentage discount that is applied once or forever. */
export type CheckoutDiscountPercentageOnceForeverDuration = {
  duration: DiscountDuration;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** The ID of the object. */
  id: string;
  name: string;
  code: string | null;
};

/** Schema for a percentage discount that is applied on every invoice for a certain number of months. */
export type CheckoutDiscountPercentageRepeatDuration = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** The ID of the object. */
  id: string;
  name: string;
  code: string | null;
};

/** Checkout link data. */
export type CheckoutLink = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  metadata: MetadataOutputType;
  /** Payment processor used. */
  payment_processor: PaymentProcessor;
  /** Client secret used to access the checkout link. */
  client_secret: string;
  /** URL where the customer will be redirected after a successful payment. */
  success_url: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url: string | null;
  /** Optional label to distinguish links internally */
  label: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
  require_billing_address: boolean;
  /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
  discount_id: string | null;
  /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  seats: number | null;
  /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  units: number | null;
  /** The organization ID. */
  organization_id: string;
  products: (CheckoutLinkProduct)[];
  discount: DiscountFixedOnceForeverDurationBase | DiscountFixedRepeatDurationBase | DiscountPercentageOnceForeverDurationBase | DiscountPercentageRepeatDurationBase | null;
  url: string;
};

export type CheckoutLinkCreate = CheckoutLinkCreateProductPrice | CheckoutLinkCreateProduct | CheckoutLinkCreateProducts;

/** Schema to create a new checkout link from a a single product.  **Deprecated**: Use `CheckoutLinkCreateProducts` instead. */
export type CheckoutLinkCreateProduct = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Payment processor to use. Currently only Stripe is supported. */
  payment_processor: string;
  /** Optional label to distinguish links internally */
  label?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
  require_billing_address?: boolean;
  /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
  discount_id?: string | null;
  /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  seats?: number | null;
  /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  units?: number | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
  product_id: string;
};

/** Schema to create a new checkout link from a a single product price.  **Deprecated**: Use `CheckoutLinkCreateProducts` instead. */
export type CheckoutLinkCreateProductPrice = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Payment processor to use. Currently only Stripe is supported. */
  payment_processor: string;
  /** Optional label to distinguish links internally */
  label?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
  require_billing_address?: boolean;
  /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
  discount_id?: string | null;
  /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  seats?: number | null;
  /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  units?: number | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
  product_price_id: string;
};

/** Schema to create a new checkout link. */
export type CheckoutLinkCreateProducts = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Payment processor to use. Currently only Stripe is supported. */
  payment_processor: string;
  /** Optional label to distinguish links internally */
  label?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
  require_billing_address?: boolean;
  /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
  discount_id?: string | null;
  /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  seats?: number | null;
  /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  units?: number | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
  /** List of products that will be available to select at checkout. */
  products: (string)[];
};

/** Product data for a checkout link. */
export type CheckoutLinkProduct = {
  metadata: MetadataOutputType;
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description: string | null;
  /** The visibility of the product. */
  visibility: ProductVisibility;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. */
  recurring_interval: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
  recurring_interval_count: number | null;
  /** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
  meter_interval: RecurringInterval | null;
  /** Number of meter interval units. None when no meter cycle is set. */
  meter_interval_count: number | null;
  /** Whether the product is a subscription. */
  is_recurring: boolean;
  /** Whether the product is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the organization owning the product. */
  organization_id: string;
  /** List of prices for this product. */
  prices: (LegacyRecurringProductPrice | ProductPrice)[];
  /** List of benefits granted by the product. */
  benefits: (BenefitPublic)[];
  /** List of medias associated to the product. */
  medias: (ProductMediaFileRead)[];
};

export type CheckoutLinkSortProperty = "created_at" | "-created_at" | "label" | "-label" | "success_url" | "-success_url" | "allow_discount_codes" | "-allow_discount_codes";

/** Schema to update an existing checkout link. */
export type CheckoutLinkUpdate = {
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** List of products that will be available to select at checkout. */
  products?: (string)[] | null;
  label?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean | null;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
  require_billing_address?: boolean | null;
  /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
  discount_id?: string | null;
  /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  seats?: number | null;
  /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
  units?: number | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
};

/** Product data for a checkout session. */
export type CheckoutProduct = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description: string | null;
  /** The visibility of the product. */
  visibility: ProductVisibility;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. */
  recurring_interval: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
  recurring_interval_count: number | null;
  /** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
  meter_interval: RecurringInterval | null;
  /** Number of meter interval units. None when no meter cycle is set. */
  meter_interval_count: number | null;
  /** Whether the product is a subscription. */
  is_recurring: boolean;
  /** Whether the product is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the organization owning the product. */
  organization_id: string;
  /** List of prices for this product. */
  prices: (LegacyRecurringProductPrice | ProductPrice)[];
  /** List of benefits granted by the product. */
  benefits: (BenefitPublic)[];
  /** List of medias associated to the product. */
  medias: (ProductMediaFileRead)[];
};

/** Create a new checkout session from a list of products. Customers will be able to switch between those products.  Metadata set on the checkout will be copied to the resulting order and/or subscription. */
export type CheckoutProductsCreate = {
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  /** ID of the discount to apply to the checkout. */
  discount_id?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
  require_billing_address?: boolean;
  amount?: number | null;
  /** Predefined number of seats (works with seat-based pricing only) */
  seats?: number | null;
  /** Minimum number of seats (works with seat-based pricing only) */
  min_seats?: number | null;
  /** Maximum number of seats (works with seat-based pricing only) */
  max_seats?: number | null;
  /** Predefined number of units (works with unit-based pricing only) */
  units?: number | null;
  /** Minimum number of units (works with unit-based pricing only) */
  min_units?: number | null;
  /** Maximum number of units (works with unit-based pricing only) */
  max_units?: number | null;
  /** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
  allow_trial?: boolean;
  /** ID of an existing customer in the organization. The customer data will be pre-filled in the checkout form. The resulting order will be linked to this customer. */
  customer_id?: string | null;
  /** Whether the customer is a business or an individual. If `true`, the customer will be required to fill their full billing address and billing name. */
  is_business_customer?: boolean;
  /** ID of the customer in your system. If a matching customer exists on Polar, the resulting order will be linked to this customer. Otherwise, a new customer will be created with this external ID set. */
  external_customer_id?: string | null;
  customer_name?: string | null;
  customer_email?: string | null;
  customer_ip_address?: string | null;
  customer_billing_name?: string | null;
  customer_billing_address?: AddressInput | null;
  customer_tax_id?: string | null;
  /** Key-value object allowing you to store additional information that'll be copied to the created customer.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  customer_metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** ID of a subscription to upgrade. It must be on a free pricing. If checkout is successful, metadata set on this checkout will be copied to the subscription, and existing keys will be overwritten. */
  subscription_id?: string | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
  /** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
  embed_origin?: string | null;
  locale?: string | null;
  currency?: PresentmentCurrency | null;
  /** List of product IDs available to select at that checkout. The first one will be selected by default. */
  products: (string)[];
  /** Optional mapping of product IDs to a list of ad-hoc prices to create for that product. If not set, catalog prices of the product will be used. */
  prices?: { [key: string]: (ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[] | undefined } | null;
};

export type CheckoutSortProperty = "created_at" | "-created_at" | "expires_at" | "-expires_at" | "status" | "-status";

export type CheckoutStatus = "open" | "expired" | "confirmed" | "succeeded" | "failed";

/** Update an existing checkout session using an access token. */
export type CheckoutUpdate = {
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  /** ID of the product to checkout. Must be present in the checkout's product list. */
  product_id?: string | null;
  amount?: number | null;
  /** Number of seats for seat-based pricing. */
  seats?: number | null;
  /** Number of units for unit-based pricing. */
  units?: number | null;
  is_business_customer?: boolean | null;
  customer_name?: string | null;
  customer_email?: string | null;
  customer_billing_name?: string | null;
  customer_billing_address?: AddressInput | null;
  customer_tax_id?: string | null;
  locale?: string | null;
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  currency?: PresentmentCurrency | null;
  /** ID of the discount to apply to the checkout. */
  discount_id?: string | null;
  /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
  allow_discount_codes?: boolean | null;
  /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
  require_billing_address?: boolean | null;
  /** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
  allow_trial?: boolean | null;
  customer_ip_address?: string | null;
  /** Key-value object allowing you to store additional information that'll be copied to the created customer.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  customer_metadata?: { [key: string]: string | number | number | boolean | undefined } | null;
  /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
  success_url?: string | null;
  /** When set, a back button will be shown in the checkout to return to this URL. */
  return_url?: string | null;
  /** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
  embed_origin?: string | null;
  /** ID of the product price to checkout. Must correspond to a price present in the checkout's product list. */
  product_price_id?: string | null;
};

export type CostMetadataInput = {
  /** The amount in cents. */
  amount: number | string;
  /** The currency. Currently, only `usd` is supported. */
  currency: string;
};

export type CostMetadataOutput = {
  /** The amount in cents. */
  amount: string;
  /** The currency. Currently, only `usd` is supported. */
  currency: string;
};

export type CountAggregation = {
  func?: string;
};

export type CursorPagination = {
  has_next_page: boolean;
};

export type CustomField = CustomFieldText | CustomFieldNumber | CustomFieldDate | CustomFieldCheckbox | CustomFieldSelect;

/** Schema for a custom field of type checkbox. */
export type CustomFieldCheckbox = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  type: string;
  /** Identifier of the custom field. It'll be used as key when storing the value. */
  slug: string;
  /** Name of the custom field. */
  name: string;
  /** The ID of the organization owning the custom field. */
  organization_id: string;
  properties: CustomFieldCheckboxProperties;
};

export type CustomFieldCheckboxProperties = {
  form_label?: string;
  form_help_text?: string;
  form_placeholder?: string;
};

/** Schema for a custom field of type date. */
export type CustomFieldDate = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  type: string;
  /** Identifier of the custom field. It'll be used as key when storing the value. */
  slug: string;
  /** Name of the custom field. */
  name: string;
  /** The ID of the organization owning the custom field. */
  organization_id: string;
  properties: CustomFieldDateProperties;
};

export type CustomFieldDateProperties = {
  form_label?: string;
  form_help_text?: string;
  form_placeholder?: string;
  ge?: number;
  le?: number;
};

/** Schema for a custom field of type number. */
export type CustomFieldNumber = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  type: string;
  /** Identifier of the custom field. It'll be used as key when storing the value. */
  slug: string;
  /** Name of the custom field. */
  name: string;
  /** The ID of the organization owning the custom field. */
  organization_id: string;
  properties: CustomFieldNumberProperties;
};

export type CustomFieldNumberProperties = {
  form_label?: string;
  form_help_text?: string;
  form_placeholder?: string;
  ge?: number;
  le?: number;
};

/** Schema for a custom field of type select. */
export type CustomFieldSelect = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  type: string;
  /** Identifier of the custom field. It'll be used as key when storing the value. */
  slug: string;
  /** Name of the custom field. */
  name: string;
  /** The ID of the organization owning the custom field. */
  organization_id: string;
  properties: CustomFieldSelectProperties;
};

export type CustomFieldSelectOption = {
  value: string;
  label: string;
};

export type CustomFieldSelectProperties = {
  form_label?: string;
  form_help_text?: string;
  form_placeholder?: string;
  options: (CustomFieldSelectOption)[];
};

/** Schema for a custom field of type text. */
export type CustomFieldText = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  type: string;
  /** Identifier of the custom field. It'll be used as key when storing the value. */
  slug: string;
  /** Name of the custom field. */
  name: string;
  /** The ID of the organization owning the custom field. */
  organization_id: string;
  properties: CustomFieldTextProperties;
};

export type CustomFieldTextProperties = {
  form_label?: string;
  form_help_text?: string;
  form_placeholder?: string;
  textarea?: boolean;
  min_length?: number;
  max_length?: number;
};

export type Customer = CustomerIndividual | CustomerTeam;

export type CustomerCancellationReason = "customer_service" | "low_quality" | "missing_features" | "switched_service" | "too_complex" | "too_expensive" | "unused" | "other";

/** An event created by Polar when a customer is created. */
export type CustomerCreatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: CustomerCreatedMetadata;
};

export type CustomerCreatedMetadata = {
  customer_id: string;
  customer_email: string | null;
  customer_name: string | null;
  customer_external_id: string | null;
};

/** An event created by Polar when a customer is deleted. */
export type CustomerDeletedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: CustomerDeletedMetadata;
};

export type CustomerDeletedMetadata = {
  customer_id: string;
  customer_email: string | null;
  customer_name: string | null;
  customer_external_id: string | null;
};

/** A customer in an organization. */
export type CustomerIndividual = {
  /** The ID of the customer. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  metadata: MetadataOutputType;
  /** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
  external_id?: string | null;
  /** The email address of the customer. This must be unique within the organization. */
  email: string;
  /** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
  email_verified: boolean;
  /** The type of customer. */
  type: string;
  /** The name of the customer. */
  name: string | null;
  /** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
  billing_name: string | null;
  billing_address: Address | null;
  tax_id: unknown[] | null;
  locale?: string | null;
  /** The ID of the organization owning the customer. */
  organization_id: string;
  /** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
  default_payment_method_id?: string | null;
  /** Timestamp for when the customer was soft deleted. */
  deleted_at: string | null;
  /** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
  first_user_event_at: string | null;
  avatar_url: string | null;
};

export type CustomerPortalCustomerSettings = {
  allow_email_change?: boolean;
};

export type CustomerPortalSubscriptionSettings = {
  update_seats: boolean;
  update_plan: boolean;
  update_units?: boolean;
  pause?: boolean;
};

export type CustomerPortalUsageSettings = {
  show: boolean;
};

/** A team customer in an organization. */
export type CustomerTeam = {
  /** The ID of the customer. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  metadata: MetadataOutputType;
  /** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
  external_id?: string | null;
  /** The email address of the customer. This must be unique within the organization. */
  email?: string | null;
  /** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
  email_verified: boolean;
  /** The type of customer. Team customers can have multiple members. */
  type: string;
  /** The name of the customer. */
  name: string | null;
  /** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
  billing_name: string | null;
  billing_address: Address | null;
  tax_id: unknown[] | null;
  locale?: string | null;
  /** The ID of the organization owning the customer. */
  organization_id: string;
  /** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
  default_payment_method_id?: string | null;
  /** Timestamp for when the customer was soft deleted. */
  deleted_at: string | null;
  /** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
  first_user_event_at: string | null;
  avatar_url: string | null;
};

export type CustomerType = "individual" | "team";

/** An event created by Polar when a customer is updated. */
export type CustomerUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: CustomerUpdatedMetadata;
};

export type CustomerUpdatedFields = {
  name?: string | null;
  billing_name?: string | null;
  email?: string | null;
  billing_address?: AddressDict | null;
  tax_id?: string | null;
  metadata?: { [key: string]: string | number | boolean | undefined } | null;
};

export type CustomerUpdatedMetadata = {
  customer_id: string;
  customer_email: string | null;
  customer_name: string | null;
  customer_external_id: string | null;
  updated_fields: CustomerUpdatedFields;
};

export type Discount = DiscountFixedOnceForeverDuration | DiscountFixedRepeatDuration | DiscountPercentageOnceForeverDuration | DiscountPercentageRepeatDuration;

export type DiscountCreate = DiscountFixedCreate | DiscountPercentageCreate;

export type DiscountDuration = "once" | "forever" | "repeating";

export type DiscountFixedCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
  code?: string | null;
  /** Optional timestamp after which the discount is redeemable. */
  starts_at?: string | null;
  /** Optional timestamp after which the discount is no longer redeemable. */
  ends_at?: string | null;
  /** Optional maximum number of times the discount can be redeemed. */
  max_redemptions?: number | null;
  /** Optional maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer?: number | null;
  products?: (string)[] | null;
  /** The ID of the organization owning the discount. **Required unless you use an organization token.** */
  organization_id?: string | null;
  type?: string;
  /** For subscriptions, determines if the discount should be applied once on the first invoice, forever, or for a certain number of months determined by `duration_in_months`. */
  duration: DiscountDuration;
  /** Number of months the discount should be applied.  Required when `duration` is `repeating`. Must be omitted otherwise.  For this to work on yearly pricing, you should multiply this by 12. For example, to apply the discount for 2 years, set this to 24. */
  duration_in_months?: number | null;
  amounts?: { [key: string]: number | undefined } | null;
  amount?: number | null;
  currency?: PresentmentCurrency | null;
};

/** Schema for a fixed amount discount that is applied once or forever. */
export type DiscountFixedOnceForeverDuration = {
  duration: DiscountDuration;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
  products: (DiscountProduct)[];
};

export type DiscountFixedOnceForeverDurationBase = {
  duration: DiscountDuration;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
};

/** Schema for a fixed amount discount that is applied on every invoice for a certain number of months. */
export type DiscountFixedRepeatDuration = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
  products: (DiscountProduct)[];
};

export type DiscountFixedRepeatDurationBase = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  amount: number;
  currency: string;
  /** Map of currency to fixed amount to discount from the total. */
  amounts: { [key: string]: number | undefined };
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
};

/** Schema to create a percentage discount. */
export type DiscountPercentageCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
  code?: string | null;
  /** Optional timestamp after which the discount is redeemable. */
  starts_at?: string | null;
  /** Optional timestamp after which the discount is no longer redeemable. */
  ends_at?: string | null;
  /** Optional maximum number of times the discount can be redeemed. */
  max_redemptions?: number | null;
  /** Optional maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer?: number | null;
  products?: (string)[] | null;
  /** The ID of the organization owning the discount. **Required unless you use an organization token.** */
  organization_id?: string | null;
  type?: string;
  /** For subscriptions, determines if the discount should be applied once on the first invoice, forever, or for a certain number of months determined by `duration_in_months`. */
  duration: DiscountDuration;
  /** Number of months the discount should be applied.  Required when `duration` is `repeating`. Must be omitted otherwise.  For this to work on yearly pricing, you should multiply this by 12. For example, to apply the discount for 2 years, set this to 24. */
  duration_in_months?: number | null;
  /** Discount percentage in basis points.  A basis point is 1/100th of a percent. For example, to create a 25.5% discount, set this to 2550. */
  basis_points: number;
};

/** Schema for a percentage discount that is applied once or forever. */
export type DiscountPercentageOnceForeverDuration = {
  duration: DiscountDuration;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
  products: (DiscountProduct)[];
};

export type DiscountPercentageOnceForeverDurationBase = {
  duration: DiscountDuration;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
};

/** Schema for a percentage discount that is applied on every invoice for a certain number of months. */
export type DiscountPercentageRepeatDuration = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
  products: (DiscountProduct)[];
};

export type DiscountPercentageRepeatDurationBase = {
  duration: DiscountDuration;
  duration_in_months: number;
  type: DiscountType;
  /** Discount percentage in basis points. A basis point is 1/100th of a percent. For example, 1000 basis points equals a 10% discount. */
  basis_points: number;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  /** Name of the discount. Will be displayed to the customer when the discount is applied. */
  name: string;
  /** Code customers can use to apply the discount during checkout. */
  code: string | null;
  /** Timestamp after which the discount is redeemable. */
  starts_at: string | null;
  /** Timestamp after which the discount is no longer redeemable. */
  ends_at: string | null;
  /** Maximum number of times the discount can be redeemed. */
  max_redemptions: number | null;
  /** Maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer: number | null;
  /** Number of times the discount has been redeemed. */
  redemptions_count: number;
  /** The organization ID. */
  organization_id: string;
};

/** A product that a discount can be applied to. */
export type DiscountProduct = {
  metadata: MetadataOutputType;
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description: string | null;
  /** The visibility of the product. */
  visibility: ProductVisibility;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. */
  recurring_interval: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
  recurring_interval_count: number | null;
  /** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
  meter_interval: RecurringInterval | null;
  /** Number of meter interval units. None when no meter cycle is set. */
  meter_interval_count: number | null;
  /** Whether the product is a subscription. */
  is_recurring: boolean;
  /** Whether the product is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the organization owning the product. */
  organization_id: string;
};

export type DiscountSortProperty = "created_at" | "-created_at" | "name" | "-name" | "code" | "-code" | "redemptions_count" | "-redemptions_count" | "ends_at" | "-ends_at";

export type DiscountType = "fixed" | "percentage";

export type DiscountUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  name?: string | null;
  /** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
  code?: string | null;
  /** Optional timestamp after which the discount is redeemable. */
  starts_at?: string | null;
  /** Optional timestamp after which the discount is no longer redeemable. */
  ends_at?: string | null;
  /** Optional maximum number of times the discount can be redeemed. */
  max_redemptions?: number | null;
  /** Optional maximum number of times the discount can be redeemed by a single customer. */
  max_redemptions_per_customer?: number | null;
  duration?: DiscountDuration | null;
  duration_in_months?: number | null;
  type?: DiscountType | null;
  amounts?: { [key: string]: number | undefined } | null;
  basis_points?: number | null;
  products?: (string)[] | null;
  amount?: number | null;
  currency?: PresentmentCurrency | null;
};

export type DisputeStatus = "prevented" | "early_warning" | "needs_response" | "under_review" | "lost" | "won";

export type Event = SystemEvent | UserEvent;

export type EventCreateCustomer = {
  /** The timestamp of the event. */
  timestamp?: string;
  /** The name of the event. */
  name: string;
  /** The ID of the organization owning the event. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** Your unique identifier for this event. Useful for deduplication and parent-child relationships. */
  external_id?: string | null;
  /** The ID of the parent event. Can be either a Polar event ID (UUID) or an external event ID. */
  parent_id?: string | null;
  /** Key-value object allowing you to store additional information about the event. Some keys like `_llm` are structured data that are handled specially by Polar.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: EventMetadataInput;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string;
  /** ID of the member within the customer's organization who performed the action. Used for member-level attribution in B2B. */
  member_id?: string | null;
};

export type EventCreateExternalCustomer = {
  /** The timestamp of the event. */
  timestamp?: string;
  /** The name of the event. */
  name: string;
  /** The ID of the organization owning the event. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** Your unique identifier for this event. Useful for deduplication and parent-child relationships. */
  external_id?: string | null;
  /** The ID of the parent event. Can be either a Polar event ID (UUID) or an external event ID. */
  parent_id?: string | null;
  /** Key-value object allowing you to store additional information about the event. Some keys like `_llm` are structured data that are handled specially by Polar.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: EventMetadataInput;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string;
  /** ID of the member in your system within the customer's organization who performed the action. Used for member-level attribution in B2B. */
  external_member_id?: string | null;
};

export type EventMetadataInput = {
  _cost?: CostMetadataInput;
  _llm?: LlmMetadata;
  [key: string]: string | number | number | boolean | CostMetadataInput | LlmMetadata | undefined;
};

export type EventMetadataOutput = {
  _cost?: CostMetadataOutput;
  _llm?: LlmMetadata;
  [key: string]: string | number | number | boolean | CostMetadataOutput | LlmMetadata | undefined;
};

export type EventName = {
  /** The name of the event. */
  name: string;
  /** Human readable label of the event. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: EventSource;
  /** Number of times the event has occurred. */
  occurrences: number;
  /** The first time the event occurred. */
  first_seen: string;
  /** The last time the event occurred. */
  last_seen: string;
};

export type EventNamesSortProperty = "name" | "-name" | "occurrences" | "-occurrences" | "first_seen" | "-first_seen" | "last_seen" | "-last_seen";

export type EventSortProperty = "timestamp" | "-timestamp";

export type EventSource = "system" | "user";

export type EventsIngest = {
  /** List of events to ingest. */
  events: (EventCreateCustomer | EventCreateExternalCustomer)[];
};

export type EventsIngestResponse = {
  /** Number of events inserted. */
  inserted: number;
  /** Number of duplicate events skipped. */
  duplicates?: number;
};

/** A price that already exists for this product.  Useful when updating a product if you want to keep an existing price. */
export type ExistingProductPrice = {
  id: string;
};

export type Filter = {
  conjunction: FilterConjunction;
  clauses: (FilterClause | Filter)[];
};

export type FilterClause = {
  property: string;
  operator: FilterOperator;
  value: string | number | boolean;
};

export type FilterConjunction = "and" | "or";

export type FilterOperator = "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "like" | "not_like";

/** Schema of a payment with a generic payment method. */
export type GenericPayment = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The payment processor. */
  processor: PaymentProcessor;
  /** The payment status. */
  status: PaymentStatus;
  /** The payment amount in cents. */
  amount: number;
  /** The payment currency */
  currency: string;
  /** The payment method used. */
  method: string;
  /** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
  trigger: PaymentTrigger | null;
  /** Error code, if the payment was declined. */
  decline_reason: string | null;
  /** Human-readable error message, if the payment was declined. */
  decline_message: string | null;
  /** The ID of the organization that owns the payment. */
  organization_id: string;
  /** The ID of the checkout session associated with this payment. */
  checkout_id: string | null;
  /** The ID of the order associated with this payment. */
  order_id: string | null;
  /** Additional metadata from the payment processor for internal use. */
  processor_metadata?: { [key: string]: unknown };
};

export type GrantedLicenseKey = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  organization_id: string;
  customer_id: string;
  customer: LicenseKeyCustomer;
  /** The ID of the seat member holding this key, if any. */
  member_id: string | null;
  /** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
  member: LicenseKeyMember | null;
  /** The benefit ID. */
  benefit_id: string;
  key: string;
  display_key: string;
  status: string;
  limit_activations: number | null;
  usage: number;
  limit_usage: number | null;
  validations: number;
  last_validated_at: string | null;
  expires_at: string | null;
};

/** Schema of a payment with a South Korean card payment method. */
export type KrCardPayment = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The payment processor. */
  processor: PaymentProcessor;
  /** The payment status. */
  status: PaymentStatus;
  /** The payment amount in cents. */
  amount: number;
  /** The payment currency */
  currency: string;
  /** The payment method used. */
  method: string;
  /** What initiated this payment attempt, e.g. initial purchase, subscription renewal, or an automated dunning retry. */
  trigger: PaymentTrigger | null;
  /** Error code, if the payment was declined. */
  decline_reason: string | null;
  /** Human-readable error message, if the payment was declined. */
  decline_message: string | null;
  /** The ID of the organization that owns the payment. */
  organization_id: string;
  /** The ID of the checkout session associated with this payment. */
  checkout_id: string | null;
  /** The ID of the order associated with this payment. */
  order_id: string | null;
  /** Additional metadata from the payment processor for internal use. */
  processor_metadata?: { [key: string]: unknown };
  /** Additional metadata for the South Korean card payment method. */
  method_metadata: KrCardPaymentMetadata;
};

/** Additional metadata for a South Korean card payment method. */
export type KrCardPaymentMetadata = {
  /** The local South Korean card brand used for the payment. */
  brand: string | null;
  /** The last 4 digits of the card number. */
  last4: string | null;
};

export type LlmMetadata = {
  /** The vendor of the event. */
  vendor: string;
  /** The model used for the event. */
  model: string;
  /** The LLM prompt used for the event. */
  prompt?: string | null;
  /** The LLM response used for the event. */
  response?: string | null;
  /** The number of LLM input tokens used for the event. */
  input_tokens: number;
  /** The number of LLM cached tokens that were used for the event. */
  cached_input_tokens?: number;
  /** The number of LLM output tokens used for the event. */
  output_tokens: number;
  /** The total number of LLM tokens used for the event. */
  total_tokens: number;
};

export type LegacyRecurringProductPrice = LegacyRecurringProductPriceFixed | LegacyRecurringProductPriceCustom;

/** A pay-what-you-want recurring price for a product, i.e. a subscription.  **Deprecated**: The recurring interval should be set on the product itself. */
export type LegacyRecurringProductPriceCustom = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The type of the price. */
  type: string;
  /** The recurring interval of the price. */
  recurring_interval: RecurringInterval;
  /** The minimum amount the customer can pay. If 0, the price is 'free or pay what you want'. */
  minimum_amount: number;
  /** The maximum amount the customer can pay. */
  maximum_amount: number | null;
  /** The initial amount shown to the customer. */
  preset_amount: number | null;
  legacy: boolean;
};

/** A recurring price for a product, i.e. a subscription.  **Deprecated**: The recurring interval should be set on the product itself. */
export type LegacyRecurringProductPriceFixed = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The type of the price. */
  type: string;
  /** The recurring interval of the price. */
  recurring_interval: RecurringInterval;
  /** The price in cents. */
  price_amount: number;
  legacy: boolean;
};

export type LicenseKeyActivate = {
  key: string;
  organization_id: string;
  label: string;
  /** Key-value object allowing you to set conditions that must match when validating the license key.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  conditions?: { [key: string]: string | number | number | boolean | undefined };
  /** Key-value object allowing you to store additional information about the activation  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  meta?: { [key: string]: string | number | number | boolean | undefined };
};

export type LicenseKeyActivationBase = {
  id: string;
  license_key_id: string;
  label: string;
  meta: { [key: string]: string | number | number | boolean | undefined };
  created_at: string;
  modified_at: string | null;
};

export type LicenseKeyActivationCreated = {
  id: string;
  license_key_id: string;
  label: string;
  meta: { [key: string]: string | number | number | boolean | undefined };
  created_at: string;
  modified_at: string | null;
  license_key: GrantedLicenseKey;
};

export type LicenseKeyActivationRead = {
  id: string;
  license_key_id: string;
  label: string;
  meta: { [key: string]: string | number | number | boolean | undefined };
  created_at: string;
  modified_at: string | null;
  license_key: LicenseKeyRead;
};

export type LicenseKeyCustomer = {
  /** The ID of the customer. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  metadata: MetadataOutputType;
  /** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
  external_id?: string | null;
  /** The email address of the customer. This must be unique within the organization. */
  email?: string | null;
  /** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
  email_verified: boolean;
  /** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
  type: CustomerType;
  /** The name of the customer. */
  name: string | null;
  /** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
  billing_name: string | null;
  billing_address: Address | null;
  tax_id: unknown[] | null;
  locale?: string | null;
  /** The ID of the organization owning the customer. */
  organization_id: string;
  /** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
  default_payment_method_id?: string | null;
  /** Timestamp for when the customer was soft deleted. */
  deleted_at: string | null;
  /** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
  first_user_event_at: string | null;
  avatar_url: string | null;
};

export type LicenseKeyDeactivate = {
  key: string;
  organization_id: string;
  activation_id: string;
};

export type LicenseKeyMember = {
  /** The ID of the object. */
  id: string;
  /** The email address of the seat member. */
  email: string;
  /** The external ID of the seat member, if set. */
  external_id: string | null;
};

export type LicenseKeyRead = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  organization_id: string;
  customer_id: string;
  customer: LicenseKeyCustomer;
  /** The ID of the seat member holding this key, if any. */
  member_id: string | null;
  /** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
  member: LicenseKeyMember | null;
  /** The benefit ID. */
  benefit_id: string;
  key: string;
  display_key: string;
  status: LicenseKeyStatus;
  limit_activations: number | null;
  usage: number;
  limit_usage: number | null;
  validations: number;
  last_validated_at: string | null;
  expires_at: string | null;
};

export type LicenseKeyStatus = "granted" | "revoked" | "disabled";

export type LicenseKeyUpdate = {
  status?: LicenseKeyStatus | null;
  usage?: number;
  limit_activations?: number | null;
  limit_usage?: number | null;
  expires_at?: string | null;
};

export type LicenseKeyValidate = {
  key: string;
  organization_id: string;
  activation_id?: string | null;
  benefit_id?: string | null;
  customer_id?: string | null;
  increment_usage?: number | null;
  /** Key-value object allowing you to set conditions that must match when validating the license key.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  conditions?: { [key: string]: string | number | number | boolean | undefined };
};

export type LicenseKeyWithActivations = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  organization_id: string;
  customer_id: string;
  customer: LicenseKeyCustomer;
  /** The ID of the seat member holding this key, if any. */
  member_id: string | null;
  /** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
  member: LicenseKeyMember | null;
  /** The benefit ID. */
  benefit_id: string;
  key: string;
  display_key: string;
  status: LicenseKeyStatus;
  limit_activations: number | null;
  usage: number;
  limit_usage: number | null;
  validations: number;
  last_validated_at: string | null;
  expires_at: string | null;
  activations: (LicenseKeyActivationBase)[];
};

export type ListResourceWithCursorPaginationEvent = {
  items: (Event)[];
  pagination: CursorPagination;
};

export type ListResourceBenefitDownloadableFile = {
  items: (BenefitDownloadableFile)[];
  pagination: Pagination;
};

export type ListResourceBenefitGrant = {
  items: (BenefitGrant)[];
  pagination: Pagination;
};

export type ListResourceBenefit = {
  items: (Benefit)[];
  pagination: Pagination;
};

export type ListResourceCheckoutLink = {
  items: (CheckoutLink)[];
  pagination: Pagination;
};

export type ListResourceCheckout = {
  items: (Checkout)[];
  pagination: Pagination;
};

export type ListResourceDiscount = {
  items: (Discount)[];
  pagination: Pagination;
};

export type ListResourceEventName = {
  items: (EventName)[];
  pagination: Pagination;
};

export type ListResourceEvent = {
  items: (Event)[];
  pagination: Pagination;
};

export type ListResourceLicenseKeyRead = {
  items: (LicenseKeyRead)[];
  pagination: Pagination;
};

export type ListResourceMeter = {
  items: (Meter)[];
  pagination: Pagination;
};

export type ListResourceOrder = {
  items: (Order)[];
  pagination: Pagination;
};

export type ListResourceOrganization = {
  items: (Organization)[];
  pagination: Pagination;
};

export type ListResourcePayment = {
  items: (Payment)[];
  pagination: Pagination;
};

export type ListResourceProduct = {
  items: (Product)[];
  pagination: Pagination;
};

export type ListResourceRefund = {
  items: (Refund)[];
  pagination: Pagination;
};

export type ListResourceSubscription = {
  items: (Subscription)[];
  pagination: Pagination;
};

export type ListResourceWebhookDelivery = {
  items: (WebhookDelivery)[];
  pagination: Pagination;
};

export type ListResourceWebhookEndpoint = {
  items: (WebhookEndpoint)[];
  pagination: Pagination;
};

/** A member of a customer. */
export type Member = {
  /** The ID of the member. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the customer this member belongs to. */
  customer_id: string;
  /** The email address of the member. */
  email: string;
  /** The name of the member. */
  name: string | null;
  /** The ID of the member in your system. This must be unique within the customer.  */
  external_id: string | null;
  /** The role of the member within the customer. */
  role: MemberRole;
};

export type MemberRole = "owner" | "billing_manager" | "member";

export type MetadataOutputType = { [key: string]: string | number | number | boolean | undefined };

export type Meter = {
  metadata: MetadataOutputType;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The name of the meter. Will be shown on customer's invoices and usage. */
  name: string;
  /** The unit of the meter. */
  unit: MeterUnit;
  /** The label for the custom unit. */
  custom_label?: string | null;
  /** The multiplier to convert from base unit to display scale. */
  custom_multiplier?: number | null;
  /** The filter to apply on events that'll be used to calculate the meter. */
  filter: Filter;
  /** The aggregation to apply on the filtered events to calculate the meter. */
  aggregation: CountAggregation | PropertyAggregation | UniqueAggregation;
  /** The ID of the organization owning the meter. */
  organization_id: string;
  /** Whether the meter is archived and the time it was archived. */
  archived_at?: string | null;
};

export type MeterCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The name of the meter. Will be shown on customer's invoices and usage. */
  name: string;
  /** The unit of the meter. */
  unit?: MeterUnit;
  /** The label for the custom unit, e.g. 'request'. Required when unit is 'custom'. */
  custom_label?: string | null;
  /** The multiplier to convert from the base unit to display scale, e.g. 1000 to display per 1000 units. Defaults to 1 when not provided. */
  custom_multiplier?: number | null;
  /** The filter to apply on events that'll be used to calculate the meter. */
  filter: Filter;
  /** The aggregation to apply on the filtered events to calculate the meter. */
  aggregation: CountAggregation | PropertyAggregation | UniqueAggregation;
  /** The ID of the organization owning the meter. **Required unless you use an organization token.** */
  organization_id?: string | null;
};

/** An event created by Polar when credits are added to a customer meter. */
export type MeterCreditEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: MeterCreditedMetadata;
};

export type MeterCreditedMetadata = {
  meter_id: string;
  units: number;
  rollover: boolean;
};

export type MeterQuantities = {
  quantities: (MeterQuantity)[];
  /** The total quantity for the period. */
  total: number;
};

export type MeterQuantity = {
  /** The timestamp for the current period. */
  timestamp: string;
  /** The quantity for the current period. */
  quantity: number;
};

/** An event created by Polar when a customer meter is reset. */
export type MeterResetEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: MeterResetMetadata;
};

export type MeterResetMetadata = {
  meter_id: string;
};

export type MeterSortProperty = "created_at" | "-created_at" | "name" | "-name";

export type MeterUnit = "scalar" | "token" | "custom";

export type MeterUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The name of the meter. Will be shown on customer's invoices and usage. */
  name?: string | null;
  /** The unit of the meter. */
  unit?: MeterUnit | null;
  /** The label for the custom unit. Required when unit is 'custom'. */
  custom_label?: string | null;
  /** The multiplier to convert from base unit to display scale. Required when unit is 'custom'. */
  custom_multiplier?: number | null;
  /** The filter to apply on events that'll be used to calculate the meter. */
  filter?: Filter | null;
  /** The aggregation to apply on the filtered events to calculate the meter. */
  aggregation?: CountAggregation | PropertyAggregation | UniqueAggregation | null;
  /** Whether the meter is archived. Archived meters are no longer used for billing. */
  is_archived?: boolean | null;
};

export type Order = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  status: OrderStatus;
  /** Whether the order has been paid for. */
  paid: boolean;
  /** Amount in cents, before discounts and taxes. */
  subtotal_amount: number;
  /** Discount amount in cents. */
  discount_amount: number;
  /** Amount in cents, after discounts but before taxes. */
  net_amount: number;
  /** Sales tax amount in cents. */
  tax_amount: number;
  /** Amount in cents, after discounts and taxes. */
  total_amount: number;
  /** Customer's balance amount applied to this invoice. Can increase the total amount paid, if the customer has a negative balance,  or decrease it, if the customer has a positive balance.Amount in cents. */
  applied_balance_amount: number;
  /** Amount in cents that is due for this order. */
  due_amount: number;
  /** Amount refunded in cents. */
  refunded_amount: number;
  /** Sales tax refunded in cents. */
  refunded_tax_amount: number;
  currency: string;
  billing_reason: OrderBillingReason;
  /** The name of the customer that should appear on the invoice.  */
  billing_name: string | null;
  billing_address: Address | null;
  /** The invoice number associated with this order. `null` while the order is in `draft` status; assigned at finalize. */
  invoice_number: string | null;
  /** Whether an invoice has been generated for this order. */
  is_invoice_generated: boolean;
  /** The receipt number for this order. Set once the order is paid for organizations with receipts enabled. When set, a downloadable receipt PDF can be obtained via the receipt endpoint. */
  receipt_number: string | null;
  /** Number of seats purchased (for seat-based one-time orders). */
  seats?: number | null;
  /** Number of units purchased (for unit-based pricing). */
  units: number | null;
  customer_id: string;
  product_id: string | null;
  discount_id: string | null;
  subscription_id: string | null;
  checkout_id: string | null;
  /** When the next automatic payment retry is scheduled. `null` if the order is not in dunning or all retries have been exhausted. */
  next_payment_attempt_at?: string | null;
  metadata: MetadataOutputType;
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  /** Platform fee amount in cents. */
  platform_fee_amount: number;
  /** Currency of the platform fee. */
  platform_fee_currency: string | null;
  customer: OrderCustomer;
  product: OrderProduct | null;
  discount: DiscountFixedOnceForeverDurationBase | DiscountFixedRepeatDurationBase | DiscountPercentageOnceForeverDurationBase | DiscountPercentageRepeatDurationBase | null;
  subscription: OrderSubscription | null;
  /** Line items composing the order. */
  items: (OrderItemSchema)[];
  /** A summary description of the order. */
  description: string;
  /** Amount in cents that can still be refunded (net, before taxes). Accounts for any applied customer balance and previous refunds. */
  refundable_amount: number;
  /** Sales tax in cents that would be refunded if the full refundable amount is refunded. */
  refundable_tax_amount: number;
};

export type OrderBillingReason = "purchase" | "subscription_create" | "subscription_cycle" | "subscription_update" | "subscription_meter_cycle";

/** Schema to create a draft order for an off-session charge. */
export type OrderCreate = {
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The ID of the organization the order belongs to. **Required unless you use an organization token.** The customer and product must belong to this organization. */
  organization_id?: string | null;
  /** The currency to charge in (ISO 4217, lowercase, e.g. `usd`). Defaults to the organization's default currency; specify it to force a different one, or when the product isn't priced in the organization's default currency. */
  currency?: string | null;
  /** A custom amount to charge, in the smallest currency unit. Overrides the product's price; defaults to the product's configured price (0 for free products). A positive amount must be at least the currency's minimum. Can't be combined with `units`. */
  amount?: number | null;
  /** The number of units to charge for. Required when the product has unit-based pricing, and rejected otherwise. The amount comes from the price's tiers. Can't be combined with `amount`. */
  units?: number | null;
  /** A custom description for the order's line item, shown on the invoice and receipt (e.g. `5,000 tokens`). Defaults to the product name. */
  description?: string | null;
  /** The ID of the customer the order is for. Must belong to the order's organization. */
  customer_id: string;
  /** The ID of the one-time product to charge for. Must belong to the order's organization. Only fixed-price, free and unit-based products are supported. */
  product_id: string;
};

export type OrderCustomer = {
  /** The ID of the customer. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  metadata: MetadataOutputType;
  /** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
  external_id?: string | null;
  /** The email address of the customer. This must be unique within the organization. */
  email?: string | null;
  /** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
  email_verified: boolean;
  /** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
  type: CustomerType;
  /** The name of the customer. */
  name: string | null;
  /** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
  billing_name: string | null;
  billing_address: Address | null;
  tax_id: unknown[] | null;
  locale?: string | null;
  /** The ID of the organization owning the customer. */
  organization_id: string;
  /** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
  default_payment_method_id?: string | null;
  /** Timestamp for when the customer was soft deleted. */
  deleted_at: string | null;
  /** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
  first_user_event_at: string | null;
  avatar_url: string | null;
};

/** Schema to finalize a draft order and trigger an off-session charge. */
export type OrderFinalize = {
  /** ID of the payment method to charge. Must belong to the order's customer. Falls back to the customer's default payment method when unset. */
  payment_method_id?: string | null;
};

/** Order's invoice data. */
export type OrderInvoice = {
  /** The URL to the invoice. */
  url: string;
};

/** An order line item. */
export type OrderItemSchema = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** Description of the line item charge. */
  label: string;
  /** Amount in cents, before discounts and taxes. */
  amount: number;
  /** Sales tax amount in cents. */
  tax_amount: number;
  /** Whether this charge is due to a proration. */
  proration: boolean;
  /** Associated price ID, if any. */
  product_price_id: string | null;
  /** Start of the period covered by this line item, if any. */
  start_timestamp: string | null;
  /** End of the period covered by this line item, if any. */
  end_timestamp: string | null;
};

/** An event created by Polar when an order is paid. */
export type OrderPaidEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: OrderPaidMetadata;
};

export type OrderPaidMetadata = {
  order_id: string;
  product_id?: string;
  billing_type?: string;
  amount: number;
  currency?: string;
  net_amount?: number;
  tax_amount?: number;
  applied_balance_amount?: number;
  discount_amount?: number;
  discount_id?: string;
  platform_fee?: number;
  subscription_id?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

export type OrderProduct = {
  metadata: MetadataOutputType;
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description: string | null;
  /** The visibility of the product. */
  visibility: ProductVisibility;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. */
  recurring_interval: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
  recurring_interval_count: number | null;
  /** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
  meter_interval: RecurringInterval | null;
  /** Number of meter interval units. None when no meter cycle is set. */
  meter_interval_count: number | null;
  /** Whether the product is a subscription. */
  is_recurring: boolean;
  /** Whether the product is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the organization owning the product. */
  organization_id: string;
};

/** Order's receipt data. */
export type OrderReceipt = {
  /** The URL to the receipt PDF. */
  url: string;
};

/** An event created by Polar when an order is refunded. */
export type OrderRefundedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: OrderRefundedMetadata;
};

export type OrderRefundedMetadata = {
  order_id: string;
  refunded_amount: number;
  currency: string;
};

export type OrderSortProperty = "created_at" | "-created_at" | "status" | "-status" | "invoice_number" | "-invoice_number" | "amount" | "-amount" | "net_amount" | "-net_amount" | "customer" | "-customer" | "product" | "-product" | "discount" | "-discount" | "subscription" | "-subscription";

export type OrderStatus = "draft" | "pending" | "paid" | "refunded" | "partially_refunded" | "void";

export type OrderSubscription = {
  metadata: MetadataOutputType;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The amount of the subscription. */
  amount: number;
  /** The currency of the subscription. */
  currency: string;
  /** The interval at which the subscription recurs. */
  recurring_interval: RecurringInterval;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. */
  recurring_interval_count: number;
  /** The status of the subscription. */
  status: SubscriptionStatus;
  /** The start timestamp of the current billing period. */
  current_period_start: string;
  /** The end timestamp of the current billing period. */
  current_period_end: string;
  /** The start timestamp of the current meter period, if the product has a meter cycle set. Metered credits are granted and overage is settled on this cadence. */
  current_meter_period_start: string | null;
  /** The end timestamp of the current meter period, if the product has a meter cycle set. This is when credits next renew. */
  current_meter_period_end: string | null;
  /** The start timestamp of the trial period, if any. */
  trial_start: string | null;
  /** The end timestamp of the trial period, if any. */
  trial_end: string | null;
  /** Whether the subscription will be canceled at the end of the current period. */
  cancel_at_period_end: boolean;
  /** The timestamp when the subscription was canceled. The subscription might still be active if `cancel_at_period_end` is `true`. */
  canceled_at: string | null;
  /** The timestamp when the subscription started. */
  started_at: string | null;
  /** The timestamp when the subscription will end. */
  ends_at: string | null;
  /** The timestamp when the subscription ended. */
  ended_at: string | null;
  /** The timestamp when the subscription entered `past_due` status. */
  past_due_at?: string | null;
  /** Whether the subscription will be paused at the end of the current period. */
  pause_at_period_end: boolean;
  /** The timestamp when the subscription was paused. */
  paused_at: string | null;
  /** The timestamp when a paused subscription is scheduled to automatically resume, if set. */
  resumes_at: string | null;
  /** The ID of the subscribed customer. */
  customer_id: string;
  /** The ID of the subscribed product. */
  product_id: string;
  /** The ID of the applied discount, if any. */
  discount_id: string | null;
  checkout_id: string | null;
  /** The number of seats for seat-based subscriptions. None for non-seat subscriptions. */
  seats?: number | null;
  /** The number of units for unit-based subscriptions. None for non-unit subscriptions. */
  units: number | null;
  customer_cancellation_reason: CustomerCancellationReason | null;
  customer_cancellation_comment: string | null;
};

/** An event created by Polar when an order is unvoided. */
export type OrderUnvoidedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: OrderUnvoidedMetadata;
};

export type OrderUnvoidedMetadata = {
  order_id: string;
  amount: number;
  currency: string;
};

/** Schema to update an order. */
export type OrderUpdate = {
  /** The name of the customer that should appear on the invoice. */
  billing_name?: string | null;
  /** The address of the customer that should appear on the invoice. Address fields used for tax calculation can only be updated on draft orders. */
  billing_address?: AddressInput | null;
};

/** An event created by Polar when an order is voided. */
export type OrderVoidedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: OrderVoidedMetadata;
};

export type OrderVoidedMetadata = {
  order_id: string;
  amount: number;
  currency: string;
};

export type Organization = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** Organization name shown in checkout, customer portal, emails etc. */
  name: string;
  /** Unique organization slug in checkout, customer portal and credit card statements. */
  slug: string;
  /** Avatar URL shown in checkout, customer portal, emails etc. */
  avatar_url: string | null;
  /** Proration behavior applied when customer updates their subscription from the portal. */
  proration_behavior: SubscriptionProrationBehavior;
  /** Whether customers can update their subscriptions from the customer portal. */
  allow_customer_updates: boolean;
  /** Public support email. */
  email: string | null;
  /** Official website of the organization. */
  website: string | null;
  /** Links to social profiles. */
  socials: (OrganizationSocialLink)[];
  /** Current organization status */
  status: OrganizationStatus;
  /** When the business details were submitted for review. */
  details_submitted_at: string | null;
  /** When Polar requested that the organization review and resubmit its onboarding information, if applicable. */
  onboarding_resubmission_requested_at: string | null;
  /** Whether members must access this organization through its SSO connection. */
  sso_enforced: boolean;
  /** Default presentment currency. Used as fallback in checkout and customer portal, if the customer's local currency is not available. */
  default_presentment_currency: string;
  /** Default tax behavior applied on products. */
  default_tax_behavior: TaxBehaviorOption;
  /** Organization feature settings */
  feature_settings: OrganizationFeatureSettings | null;
  /** Settings related to subscriptions management */
  subscription_settings: OrganizationSubscriptionSettings;
  /** Settings related to customer emails */
  customer_email_settings: OrganizationCustomerEmailSettings;
  /** Settings related to the customer portal */
  customer_portal_settings: OrganizationCustomerPortalSettings;
  /** Settings related to disputes */
  dispute_settings: OrganizationDisputeSettings;
  /** Hosts allowed to embed this organization's checkout. An entry is a host and an optional port, without a scheme: HTTPS is always allowed, and HTTP too for local hosts — `localhost`, any `.localhost` or `.local` name, and loopback or private addresses. `*.example.com` matches any subdomain, but not `example.com` itself. An app origin such as `chrome-extension://abcdef` carries its scheme, having no host to match on. */
  embed_hosts: (string)[];
  /** Two-letter country code (ISO 3166-1 alpha-2). */
  country?: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KP" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | null;
  /** ID of the transactions account. */
  account_id: string | null;
  /** ID of the payout account. */
  payout_account_id: string | null;
  /** Capabilities currently granted to the organization. */
  capabilities: OrganizationCapabilities;
};

export type OrganizationCapabilities = {
  /** Whether the organization can accept new checkout payments. */
  checkout_payments: boolean;
  /** Whether the organization can process subscription renewals. */
  subscription_renewals: boolean;
  /** Whether the organization can withdraw its balance. */
  payouts: boolean;
  /** Whether the organization can issue refunds. */
  refunds: boolean;
  /** Whether the organization can access the API. */
  api_access: boolean;
  /** Whether the organization can access the dashboard. */
  dashboard_access: boolean;
};

export type OrganizationCompanyLegalEntitySchema = {
  type: string;
  registered_name: string;
};

export type OrganizationCreate = {
  name: string;
  slug: string;
  avatar_url?: string | null;
  legal_entity?: OrganizationIndividualLegalEntitySchema | OrganizationCompanyLegalEntitySchema | null;
  /** Public support email. */
  email?: string | null;
  /** Official website of the organization. */
  website?: string | null;
  /** Link to social profiles. */
  socials?: (OrganizationSocialLink)[] | null;
  /** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
  details?: OrganizationDetails | null;
  /** Two-letter country code (ISO 3166-1 alpha-2). */
  country?: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | null;
  feature_settings?: OrganizationFeatureSettingsUpdate | null;
  subscription_settings?: OrganizationSubscriptionSettings | null;
  customer_email_settings?: OrganizationCustomerEmailSettings | null;
  customer_portal_settings?: OrganizationCustomerPortalSettings | null;
  /** Default presentment currency for the organization */
  default_presentment_currency?: PresentmentCurrency;
  /** Default tax behavior applied on products. */
  default_tax_behavior?: TaxBehaviorOption;
};

export type OrganizationCustomerEmailSettings = {
  order_confirmation: boolean;
  payment_method_expiration_reminder: boolean;
  subscription_cancellation: boolean;
  subscription_confirmation: boolean;
  subscription_cycled: boolean;
  subscription_cycled_after_trial: boolean;
  subscription_past_due: boolean;
  subscription_paused: boolean;
  subscription_resumed: boolean;
  subscription_renewal_reminder: boolean;
  subscription_revoked: boolean;
  subscription_trial_conversion_reminder: boolean;
  subscription_uncanceled: boolean;
  subscription_updated: boolean;
};

export type OrganizationCustomerPortalSettings = {
  usage: CustomerPortalUsageSettings;
  subscription: CustomerPortalSubscriptionSettings;
  customer?: CustomerPortalCustomerSettings;
};

export type OrganizationDetails = {
  /** Description of digital products being sold. */
  product_description?: string | null;
  /** Categories of products being sold. */
  selling_categories?: (string)[];
  /** Pricing models used by the organization. */
  pricing_models?: (string)[];
  /** Switching from another platform? */
  switching?: boolean;
  /** Which platform the organization is migrating from. */
  switching_from?: "paddle" | "lemon_squeezy" | "gumroad" | "stripe" | "other" | null;
  /** Brief information about you and your business. */
  about?: string | null;
  /** How the organization will integrate and use Polar. */
  intended_use?: string | null;
  /** Main customer acquisition channels. */
  customer_acquisition?: (string)[];
  /** Estimated revenue in the next 12 months */
  future_annual_revenue?: number | null;
  /** Revenue from last year if applicable. */
  previous_annual_revenue?: number | null;
};

/** `auto_accept_below_amount` is in Polar's settlement currency (USD). */
export type OrganizationDisputeSettings = {
  auto_accept_below_amount: number | null;
};

export type OrganizationDisputeSettingsUpdate = {
  /** Concede disputes below this amount, in USD cents, without asking the organization. A dispute charged in another currency converts at the rate its payment settled at. `null` turns it off. The disputed amount and the processor's dispute fee are still deducted. */
  auto_accept_below_amount?: number | null;
};

export type OrganizationFeatureSettings = {
  /** If this organization has issue funding enabled */
  issue_funding_enabled?: boolean;
  /** If this organization has Wallets enabled */
  wallets_enabled?: boolean;
  /** If this organization has the Member model enabled */
  member_model_enabled?: boolean;
  /** If this organization has checkout localization enabled */
  checkout_localization_enabled?: boolean;
  /** Ordered list of metric slugs shown on the dashboard overview. */
  overview_metrics?: (string)[] | null;
  /** If this organization has access to reset proration behavior. */
  reset_proration_behavior_enabled?: boolean;
  /** If this organization can create and finalize draft orders via the API (off-session charges against a saved payment method). */
  off_session_charges_enabled?: boolean;
  /** If this organization can set a separate meter cycle on recurring products (a meter interval independent of the billing interval). */
  meter_cycling_enabled?: boolean;
  /** Enables the slack shared channel benefit */
  slack_benefit_enabled?: boolean;
  /** If this organization has preview access to new features enabled */
  preview_access_enabled?: boolean;
  /** If this organization has the disputes dashboard enabled */
  disputes_enabled?: boolean;
  /** If this organization has single sign-on configuration enabled */
  sso_enabled?: boolean;
  /** If this organization can set a threshold below which Polar concedes disputes on its behalf. Requires `disputes_enabled`. */
  dispute_auto_accept_enabled?: boolean;
  /** If this organization has the split product navigation (Billing / Compass / Customers) enabled in the dashboard */
  compass_enabled?: boolean;
  /** If this organization can migrate its billing from another provider (e.g. Stripe) to Polar. */
  merchant_migration_enabled?: boolean;
};

/** Feature settings that organizations can update themselves.  Other feature settings are managed by Polar staff: they're ignored if provided and keep their current value. */
export type OrganizationFeatureSettingsUpdate = {
  /** If this organization has the Member model enabled */
  member_model_enabled?: boolean;
  /** If this organization has checkout localization enabled */
  checkout_localization_enabled?: boolean;
  /** Ordered list of metric slugs shown on the dashboard overview. */
  overview_metrics?: (string)[] | null;
};

export type OrganizationIndividualLegalEntitySchema = {
  type: string;
};

export type OrganizationSocialLink = {
  /** The social platform of the URL */
  platform: OrganizationSocialPlatforms;
  /** The URL to the organization profile */
  url: string;
};

export type OrganizationSocialPlatforms = "x" | "github" | "facebook" | "instagram" | "youtube" | "tiktok" | "linkedin" | "threads" | "discord" | "other";

export type OrganizationSortProperty = "created_at" | "-created_at" | "slug" | "-slug" | "name" | "-name" | "next_review_threshold" | "-next_review_threshold" | "days_in_status" | "-days_in_status";

export type OrganizationStatus = "created" | "review" | "snoozed" | "denied" | "active" | "blocked" | "offboarding" | "offboarded";

export type OrganizationSubscriptionSettings = {
  allow_multiple_subscriptions: boolean;
  proration_behavior: "invoice" | "prorate" | "next_period";
  benefit_revocation_grace_period: number;
  prevent_trial_abuse: boolean;
  allow_customer_updates: boolean;
};

export type OrganizationUpdate = {
  name?: string | null;
  avatar_url?: string | null;
  /** Public support email. */
  email?: string | null;
  /** Official website of the organization. */
  website?: string | null;
  /** Links to social profiles. */
  socials?: (OrganizationSocialLink)[] | null;
  /** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
  details?: OrganizationDetails | null;
  /** Two-letter country code (ISO 3166-1 alpha-2). */
  country?: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | null;
  feature_settings?: OrganizationFeatureSettingsUpdate | null;
  subscription_settings?: OrganizationSubscriptionSettings | null;
  customer_email_settings?: OrganizationCustomerEmailSettings | null;
  customer_portal_settings?: OrganizationCustomerPortalSettings | null;
  dispute_settings?: OrganizationDisputeSettingsUpdate | null;
  /** Default presentment currency for the organization */
  default_presentment_currency?: PresentmentCurrency | null;
  /** Default tax behavior applied on products. */
  default_tax_behavior?: TaxBehaviorOption | null;
  /** Whether members must access this organization through its SSO connection. Turning this on requires an active SSO session for this organization and at least one enabled SSO connection. */
  sso_enforced?: boolean | null;
  embed_hosts?: (string)[] | null;
};

export type Pagination = {
  total_count: number;
  max_page: number;
};

export type Payment = CardPayment | KrCardPayment | GenericPayment;

export type PaymentProcessor = "stripe";

export type PaymentSortProperty = "created_at" | "-created_at" | "status" | "-status" | "amount" | "-amount" | "method" | "-method";

export type PaymentStatus = "pending" | "succeeded" | "failed";

export type PaymentTrigger = "purchase" | "subscription_cycle" | "retry_dunning" | "retry_customer" | "retry_payment_method_update" | "retry_admin" | "retry_payment_alert";

/** Pending update to be applied to a subscription at the beginning of the next period. */
export type PendingSubscriptionUpdate = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The date and time when the subscription update will be applied. */
  applies_at: string;
  /** ID of the new product to apply to the subscription. If `null`, the product won't be changed. */
  product_id: string | null;
  /** Number of seats to apply to the subscription. If `null`, the number of seats won't be changed. */
  seats: number | null;
  /** Number of units to apply to the subscription. If `null`, the number of units won't be changed. */
  units: number | null;
};

export type PresentmentCurrency = "aed" | "all" | "amd" | "aoa" | "ars" | "aud" | "awg" | "azn" | "bam" | "bbd" | "bdt" | "bif" | "bmd" | "bnd" | "bob" | "brl" | "bsd" | "bwp" | "bzd" | "cad" | "cdf" | "chf" | "clp" | "cny" | "cop" | "crc" | "cve" | "czk" | "djf" | "dkk" | "dop" | "dzd" | "egp" | "etb" | "eur" | "fjd" | "fkp" | "gbp" | "gel" | "gip" | "gmd" | "gnf" | "gtq" | "gyd" | "hkd" | "hnl" | "htg" | "huf" | "idr" | "ils" | "inr" | "isk" | "jmd" | "jpy" | "kes" | "kgs" | "khr" | "kmf" | "krw" | "kyd" | "kzt" | "lak" | "lkr" | "lrd" | "lsl" | "mad" | "mdl" | "mga" | "mkd" | "mnt" | "mop" | "mur" | "mvr" | "mwk" | "mxn" | "myr" | "mzn" | "nad" | "ngn" | "nio" | "nok" | "npr" | "nzd" | "pab" | "pen" | "pgk" | "php" | "pkr" | "pln" | "pyg" | "qar" | "ron" | "rsd" | "rwf" | "sar" | "sbd" | "scr" | "sek" | "sgd" | "shp" | "sos" | "srd" | "szl" | "thb" | "tjs" | "top" | "try" | "ttd" | "twd" | "tzs" | "uah" | "ugx" | "usd" | "uyu" | "uzs" | "vnd" | "vuv" | "wst" | "xaf" | "xcd" | "xcg" | "xof" | "xpf" | "yer" | "zar" | "zmw";

/** A product. */
export type Product = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The interval unit for the trial period. */
  trial_interval: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count: number | null;
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description: string | null;
  /** The visibility of the product. */
  visibility: ProductVisibility;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. */
  recurring_interval: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. None for one-time products. */
  recurring_interval_count: number | null;
  /** The meter cycle of the product, independent of the billing interval. If `None`, metered concerns follow the billing interval. */
  meter_interval: RecurringInterval | null;
  /** Number of meter interval units. None when no meter cycle is set. */
  meter_interval_count: number | null;
  /** Whether the product is a subscription. */
  is_recurring: boolean;
  /** Whether the product is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the organization owning the product. */
  organization_id: string;
  metadata: MetadataOutputType;
  /** Whether the product can be permanently deleted. Products referenced by an order, subscription, trial or discount cannot be deleted. */
  is_deletable: boolean;
  /** List of prices for this product. */
  prices: (LegacyRecurringProductPrice | ProductPrice)[];
  /** List of benefits granted by the product. */
  benefits: (Benefit)[];
  /** List of medias associated to the product. */
  medias: (ProductMediaFileRead)[];
  /** List of custom fields attached to the product. */
  attached_custom_fields: (AttachedCustomField)[];
};

/** Schema to update the benefits granted by a product. */
export type ProductBenefitsUpdate = {
  /** List of benefit IDs. Each one must be on the same organization as the product. */
  benefits: (string)[];
};

export type ProductBillingType = "one_time" | "recurring";

export type ProductCreate = ProductCreateRecurring | ProductCreateOneTime;

export type ProductCreateOneTime = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description?: string | null;
  /** The visibility of the product. */
  visibility?: ProductVisibility;
  /** List of available prices for this product. It may combine at most one fixed price with one seat-based price (billed as `fixed + seat_charge`), or contain a single custom or free price, plus any number of metered prices. A free price cannot be combined with other prices, and a custom price cannot be combined with a fixed or seat-based price. Metered prices are not supported on one-time purchase products. */
  prices: (ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[];
  /** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
  medias?: (string)[] | null;
  /** List of custom fields to attach. */
  attached_custom_fields?: (AttachedCustomFieldCreate)[];
  /** The ID of the organization owning the product. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** States that the product is a one-time purchase. */
  recurring_interval?: null;
  /** One-time products don't have a recurring interval count. */
  recurring_interval_count?: null;
};

export type ProductCreateRecurring = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The name of the product. */
  name: string;
  /** The description of the product. */
  description?: string | null;
  /** The visibility of the product. */
  visibility?: ProductVisibility;
  /** List of available prices for this product. It may combine at most one fixed price with one seat-based price (billed as `fixed + seat_charge`), or contain a single custom or free price, plus any number of metered prices. A free price cannot be combined with other prices, and a custom price cannot be combined with a fixed or seat-based price. Metered prices are not supported on one-time purchase products. */
  prices: (ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[];
  /** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
  medias?: (string)[] | null;
  /** List of custom fields to attach. */
  attached_custom_fields?: (AttachedCustomFieldCreate)[];
  /** The ID of the organization owning the product. **Required unless you use an organization token.** */
  organization_id?: string | null;
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  /** The recurring interval of the product. */
  recurring_interval: RecurringInterval;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. */
  recurring_interval_count?: number;
  /** Optional meter cycle, independent of the billing interval. When set, overage settlement, meter resets and meter-credit grants run on this cadence rather than the billing interval — e.g. yearly billing with monthly credits. It must evenly divide the billing interval. If `None`, metered concerns follow the billing interval. **Once set, it can't be changed.** */
  meter_interval?: RecurringInterval | null;
  /** Number of meter interval units. Defaults to 1 when `meter_interval` is set. Ignored when `meter_interval` is `None`. */
  meter_interval_count?: number | null;
};

/** File to be used as a product media file. */
export type ProductMediaFileRead = {
  /** The ID of the object. */
  id: string;
  organization_id: string;
  name: string;
  path: string;
  mime_type: string;
  size: number;
  storage_version: string | null;
  checksum_etag: string | null;
  checksum_sha256_base64: string | null;
  checksum_sha256_hex: string | null;
  last_modified_at: string | null;
  version: string | null;
  service: string;
  is_uploaded: boolean;
  created_at: string;
  size_readable: string;
  public_url: string;
};

export type ProductPrice = ProductPriceFixed | ProductPriceCustom | ProductPriceSeatBased | ProductPriceUnitBased | ProductPriceMeteredUnit | ProductPriceMeteredTiers;

/** A pay-what-you-want price for a product. */
export type ProductPriceCustom = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The minimum amount the customer can pay. If 0, the price is 'free or pay what you want'. */
  minimum_amount: number;
  /** The maximum amount the customer can pay. */
  maximum_amount: number | null;
  /** The initial amount shown to the customer. */
  preset_amount: number | null;
};

/** Schema to create a pay-what-you-want price. */
export type ProductPriceCustomCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** The minimum amount the customer can pay. If set to 0, the price is 'free or pay what you want' and $0 is accepted. If set to a value below the minimum price amount for the currency, it will be rejected. Defaults to the minimum price amount for the currency. Minimum per currency: - USD: 0.5 - AED: 2 - ALL: 50 - AMD: 200 - AOA: 500 - ARS: 750 - AUD: 0.7 - AWG: 1 - AZN: 1 - BAM: 1 - BBD: 2 - BDT: 70 - BIF: 2,000 - BMD: 1 - BND: 1 - BOB: 5 - BRL: 2.5 - BSD: 1 - BWP: 10 - BZD: 2 - CAD: 0.7 - CDF: 2,000 - CHF: 0.5 - CLP: 500 - CNY: 5 - COP: 2,000 - CRC: 300 - CVE: 50 - CZK: 15 - DJF: 100 - DKK: 3.2 - DOP: 40 - DZD: 70 - EGP: 30 - ETB: 80 - EUR: 0.5 - FJD: 2 - FKP: 1 - GBP: 0.4 - GEL: 2 - GNF: 5,000 - GIP: 1 - GMD: 40 - GTQ: 5 - GYD: 200 - HKD: 4 - HNL: 20 - HTG: 70 - HUF: 175 - IDR: 9,000 - ILS: 1.5 - INR: 60 - ISK: 70 - JMD: 80 - JPY: 80 - KES: 70 - KGS: 50 - KHR: 3,000 - KMF: 500 - KRW: 800 - KYD: 1 - KZT: 300 - LAK: 20,000 - LKR: 200 - LRD: 100 - LSL: 10 - MAD: 5 - MDL: 10 - MGA: 3,000 - MKD: 50 - MNT: 2,000 - MOP: 5 - MUR: 50 - MVR: 8 - MXN: 9 - MWK: 1,000 - MYR: 2 - MZN: 50 - NAD: 10 - NGN: 700 - NIO: 20 - NOK: 5 - NPR: 80 - NZD: 0.9 - PAB: 1 - PEN: 2 - PGK: 3 - PHP: 35 - PKR: 200 - PLN: 2 - PYG: 4,000 - QAR: 2 - RON: 2.5 - RSD: 60 - RWF: 1,000 - SAR: 2 - SBD: 4 - SCR: 8 - SEK: 5 - SGD: 0.7 - SHP: 1 - SOS: 500 - SRD: 20 - SZL: 10 - THB: 20 - TJS: 5 - TOP: 2 - TRY: 30 - TTD: 4 - TWD: 20 - TZS: 2,000 - UAH: 30 - UGX: 2,000 - UYU: 20 - UZS: 7,000 - VND: 20,000 - VUV: 100 - WST: 2 - XAF: 500 - XCD: 2 - XCG: 1 - XOF: 500 - XPF: 100 - YER: 200 - ZAR: 9 - ZMW: 10 - Other currencies: 50 minor units */
  minimum_amount?: number;
  /** The maximum amount the customer can pay. Maximum per currency: - USD: 999,999.99 - EUR: 999,999.99 - GBP: 999,999.99 - ARS: 1,400,000 - CDF: 2,800,000 - COP: 4,000,000 - IDR: 16,000,000 - KHR: 4,000,000 - LAK: 21,000,000 - MNT: 3,500,000 - MWK: 1,750,000 - NGN: 1,550,000 - TZS: 2,500,000 - UGX: 3,700,000 - UZS: 12,500,000 - Other currencies: 99,999,999 minor units */
  maximum_amount?: number | null;
  /** The initial amount shown to the customer. If 0, the customer will see $0 as the default. If set to a value below the minimum price amount for the currency, it will be rejected.Minimum per currency: - USD: 0.5 - AED: 2 - ALL: 50 - AMD: 200 - AOA: 500 - ARS: 750 - AUD: 0.7 - AWG: 1 - AZN: 1 - BAM: 1 - BBD: 2 - BDT: 70 - BIF: 2,000 - BMD: 1 - BND: 1 - BOB: 5 - BRL: 2.5 - BSD: 1 - BWP: 10 - BZD: 2 - CAD: 0.7 - CDF: 2,000 - CHF: 0.5 - CLP: 500 - CNY: 5 - COP: 2,000 - CRC: 300 - CVE: 50 - CZK: 15 - DJF: 100 - DKK: 3.2 - DOP: 40 - DZD: 70 - EGP: 30 - ETB: 80 - EUR: 0.5 - FJD: 2 - FKP: 1 - GBP: 0.4 - GEL: 2 - GNF: 5,000 - GIP: 1 - GMD: 40 - GTQ: 5 - GYD: 200 - HKD: 4 - HNL: 20 - HTG: 70 - HUF: 175 - IDR: 9,000 - ILS: 1.5 - INR: 60 - ISK: 70 - JMD: 80 - JPY: 80 - KES: 70 - KGS: 50 - KHR: 3,000 - KMF: 500 - KRW: 800 - KYD: 1 - KZT: 300 - LAK: 20,000 - LKR: 200 - LRD: 100 - LSL: 10 - MAD: 5 - MDL: 10 - MGA: 3,000 - MKD: 50 - MNT: 2,000 - MOP: 5 - MUR: 50 - MVR: 8 - MXN: 9 - MWK: 1,000 - MYR: 2 - MZN: 50 - NAD: 10 - NGN: 700 - NIO: 20 - NOK: 5 - NPR: 80 - NZD: 0.9 - PAB: 1 - PEN: 2 - PGK: 3 - PHP: 35 - PKR: 200 - PLN: 2 - PYG: 4,000 - QAR: 2 - RON: 2.5 - RSD: 60 - RWF: 1,000 - SAR: 2 - SBD: 4 - SCR: 8 - SEK: 5 - SGD: 0.7 - SHP: 1 - SOS: 500 - SRD: 20 - SZL: 10 - THB: 20 - TJS: 5 - TOP: 2 - TRY: 30 - TTD: 4 - TWD: 20 - TZS: 2,000 - UAH: 30 - UGX: 2,000 - UYU: 20 - UZS: 7,000 - VND: 20,000 - VUV: 100 - WST: 2 - XAF: 500 - XCD: 2 - XCG: 1 - XOF: 500 - XPF: 100 - YER: 200 - ZAR: 9 - ZMW: 10 - Other currencies: 50 minor units */
  preset_amount?: number | null;
};

/** A fixed price for a product. */
export type ProductPriceFixed = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The price in cents. */
  price_amount: number;
};

/** Schema to create a fixed price. */
export type ProductPriceFixedCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** The price in cents. Set to `0` for a free price. Minimum amounts per currency: - USD: 0.5 - AED: 2 - ALL: 50 - AMD: 200 - AOA: 500 - ARS: 750 - AUD: 0.7 - AWG: 1 - AZN: 1 - BAM: 1 - BBD: 2 - BDT: 70 - BIF: 2,000 - BMD: 1 - BND: 1 - BOB: 5 - BRL: 2.5 - BSD: 1 - BWP: 10 - BZD: 2 - CAD: 0.7 - CDF: 2,000 - CHF: 0.5 - CLP: 500 - CNY: 5 - COP: 2,000 - CRC: 300 - CVE: 50 - CZK: 15 - DJF: 100 - DKK: 3.2 - DOP: 40 - DZD: 70 - EGP: 30 - ETB: 80 - EUR: 0.5 - FJD: 2 - FKP: 1 - GBP: 0.4 - GEL: 2 - GNF: 5,000 - GIP: 1 - GMD: 40 - GTQ: 5 - GYD: 200 - HKD: 4 - HNL: 20 - HTG: 70 - HUF: 175 - IDR: 9,000 - ILS: 1.5 - INR: 60 - ISK: 70 - JMD: 80 - JPY: 80 - KES: 70 - KGS: 50 - KHR: 3,000 - KMF: 500 - KRW: 800 - KYD: 1 - KZT: 300 - LAK: 20,000 - LKR: 200 - LRD: 100 - LSL: 10 - MAD: 5 - MDL: 10 - MGA: 3,000 - MKD: 50 - MNT: 2,000 - MOP: 5 - MUR: 50 - MVR: 8 - MXN: 9 - MWK: 1,000 - MYR: 2 - MZN: 50 - NAD: 10 - NGN: 700 - NIO: 20 - NOK: 5 - NPR: 80 - NZD: 0.9 - PAB: 1 - PEN: 2 - PGK: 3 - PHP: 35 - PKR: 200 - PLN: 2 - PYG: 4,000 - QAR: 2 - RON: 2.5 - RSD: 60 - RWF: 1,000 - SAR: 2 - SBD: 4 - SCR: 8 - SEK: 5 - SGD: 0.7 - SHP: 1 - SOS: 500 - SRD: 20 - SZL: 10 - THB: 20 - TJS: 5 - TOP: 2 - TRY: 30 - TTD: 4 - TWD: 20 - TZS: 2,000 - UAH: 30 - UGX: 2,000 - UYU: 20 - UZS: 7,000 - VND: 20,000 - VUV: 100 - WST: 2 - XAF: 500 - XCD: 2 - XCG: 1 - XOF: 500 - XPF: 100 - YER: 200 - ZAR: 9 - ZMW: 10 - Other currencies: 50 minor units */
  price_amount: number;
};

/** A meter associated to a metered price. */
export type ProductPriceMeter = {
  /** The ID of the object. */
  id: string;
  /** The name of the meter. */
  name: string;
  /** The unit of the meter. */
  unit: MeterUnit;
  /** The label for the custom unit. */
  custom_label: string | null;
  /** The multiplier to convert from base unit to display scale. */
  custom_multiplier: number | null;
};

/** A metered, usage-based, price for a product, billed from tiers. */
export type ProductPriceMeteredTiers = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The maximum amount in cents that can be charged, regardless of the number of units consumed. */
  cap_amount: number | null;
  /** The ID of the meter associated to the price. */
  meter_id: string;
  /** The meter associated to the price. */
  meter: ProductPriceMeter;
  /** The pricing tiers based on consumed units. */
  tiers: Tiers;
};

/** Schema to create a metered price billed from tiers on consumed units. */
export type ProductPriceMeteredTiersCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** The ID of the meter associated to the price. */
  meter_id: string;
  /** Tiered pricing based on consumed units. */
  tiers: TiersInput;
  /** Optional maximum amount in cents that can be charged, regardless of the number of units consumed. */
  cap_amount?: number | null;
};

/** A metered, usage-based, price for a product, with a fixed unit price. */
export type ProductPriceMeteredUnit = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** The maximum amount in cents that can be charged, regardless of the number of units consumed. */
  cap_amount: number | null;
  /** The ID of the meter associated to the price. */
  meter_id: string;
  /** The meter associated to the price. */
  meter: ProductPriceMeter;
  /** The price per unit in cents. */
  unit_amount: string;
};

/** Schema to create a metered price with a fixed unit price. */
export type ProductPriceMeteredUnitCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** The ID of the meter associated to the price. */
  meter_id: string;
  /** The price per unit in cents. Supports up to 12 decimal places. */
  unit_amount: number | string;
  /** Optional maximum amount in cents that can be charged, regardless of the number of units consumed. */
  cap_amount?: number | null;
};

/** A seat-based price for a product. */
export type ProductPriceSeatBased = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** Tiered pricing based on seat quantity */
  seat_tiers: ProductPriceSeatTiersOutput;
};

/** Schema to create a seat-based price with volume-based tiers. */
export type ProductPriceSeatBasedCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** Tiered pricing based on seat quantity */
  seat_tiers: ProductPriceSeatTiersInput;
};

/** A pricing tier for seat-based pricing. */
export type ProductPriceSeatTier = {
  /** Minimum number of seats (inclusive) */
  min_seats: number;
  /** Maximum number of seats (inclusive). None for unlimited. */
  max_seats?: number | null;
  /** Price per seat in cents for this tier */
  price_per_seat: number;
};

/** List of pricing tiers for seat-based pricing.  The minimum and maximum seat limits are derived from the tiers: - minimum_seats = first tier's min_seats - maximum_seats = last tier's max_seats (None for unlimited) */
export type ProductPriceSeatTiersInput = {
  /** How tiers are applied. 'volume' prices all seats at the matching tier's rate. 'graduated' prices each tier's range independently. */
  seat_tier_type?: SeatTierType;
  /** List of pricing tiers */
  tiers: (ProductPriceSeatTier)[];
};

/** List of pricing tiers for seat-based pricing.  The minimum and maximum seat limits are derived from the tiers: - minimum_seats = first tier's min_seats - maximum_seats = last tier's max_seats (None for unlimited) */
export type ProductPriceSeatTiersOutput = {
  /** How tiers are applied. 'volume' prices all seats at the matching tier's rate. 'graduated' prices each tier's range independently. */
  seat_tier_type?: SeatTierType;
  /** List of pricing tiers */
  tiers: (ProductPriceSeatTier)[];
  /** Minimum number of seats required for purchase, derived from first tier. */
  minimum_seats: number;
  /** Maximum number of seats allowed for purchase, derived from last tier. None for unlimited. */
  maximum_seats: number | null;
};

export type ProductPriceSource = "catalog" | "ad_hoc";

/** A unit-based price for a product: the buyer picks a quantity of units, pays for it up-front. On subscriptions, quantity changes are prorated. */
export type ProductPriceUnitBased = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the price. */
  id: string;
  /** The source of the price . `catalog` is a predefined price, while `ad_hoc` is a price created dynamically on a Checkout session. */
  source: ProductPriceSource;
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency: string;
  /** The tax behavior of the price. If null, it defaults to the organization's default tax behavior. */
  tax_behavior: TaxBehaviorOption | null;
  /** Whether the price is archived and no longer available. */
  is_archived: boolean;
  /** The ID of the product owning the price. */
  product_id: string;
  /** Tiered pricing based on the purchased unit quantity. */
  tiers: Tiers;
  /** The minimum purchasable quantity (inclusive). */
  minimum_units: number | null;
  /** Per-locale unit nouns shown at checkout and on invoices. `null` defaults to "unit"/"units". */
  unit_label: { [key: string]: { [key: string]: string | undefined } | undefined } | null;
  /** The maximum purchasable quantity, from the last tier's bound. `null` for unlimited. */
  maximum_units: number | null;
};

/** Schema to create a unit-based price: the buyer picks a quantity of units, pays for it up-front. On subscriptions, quantity changes are prorated. */
export type ProductPriceUnitBasedCreate = {
  amount_type: string;
  /** The currency in which the customer will be charged. */
  price_currency?: PresentmentCurrency;
  /** The tax behavior of the price. If not set, it will default to the organization's default tax behavior. */
  tax_behavior?: TaxBehaviorOption | null;
  /** Tiered pricing based on the purchased unit quantity. */
  tiers: TiersInput;
  /** The minimum purchasable quantity (inclusive). Defaults to 1 when not set. */
  minimum_units?: number | null;
  /** Per-locale unit nouns shown at checkout and on invoices. `{"en": {"=1": "device", "other": "devices"}}`. Defaults to "unit"/"units" when unset. */
  unit_label?: { [key: string]: { [key: string]: string | undefined } | undefined } | null;
};

export type ProductSortProperty = "created_at" | "-created_at" | "name" | "-name" | "price_amount_type" | "-price_amount_type" | "price_amount" | "-price_amount";

/** Schema to update a product. */
export type ProductUpdate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The interval unit for the trial period. */
  trial_interval?: TrialInterval | null;
  /** The number of interval units for the trial period. */
  trial_interval_count?: number | null;
  name?: string | null;
  /** The description of the product. */
  description?: string | null;
  /** Whether the product is archived. If `true`, the product won't be available for purchase anymore. Existing customers will still have access to their benefits, and subscriptions will continue normally. */
  is_archived?: boolean | null;
  /** The visibility of the product. */
  visibility?: ProductVisibility | null;
  /** List of available prices for this product. If you want to keep existing prices, include them in the list as an `ExistingProductPrice` object. */
  prices?: (ExistingProductPrice | ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[] | null;
  /** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
  medias?: (string)[] | null;
  attached_custom_fields?: (AttachedCustomFieldCreate)[] | null;
  /** The recurring interval of the product. If `None`, the product is a one-time purchase. **Can only be set on legacy recurring products. Once set, it can't be changed.** */
  recurring_interval?: RecurringInterval | null;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. Once set, it can't be changed.** */
  recurring_interval_count?: number | null;
};

export type ProductVisibility = "draft" | "private" | "public";

export type PropertyAggregation = {
  func: "sum" | "max" | "min" | "avg";
  property: string;
};

export type RecurringInterval = "day" | "week" | "month" | "year";

export type Refund = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  metadata: MetadataOutputType;
  status: RefundStatus;
  reason: RefundReason;
  amount: number;
  tax_amount: number;
  currency: string;
  organization_id: string;
  order_id: string;
  subscription_id: string | null;
  customer_id: string;
  revoke_benefits: boolean;
  dispute: RefundDispute | null;
};

export type RefundCreate = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  order_id: string;
  /** Reason for the refund. */
  reason: "duplicate" | "fraudulent" | "customer_request" | "service_disruption" | "satisfaction_guarantee" | "other";
  /** Amount to refund in cents. Minimum is 1. */
  amount: number;
  /** An internal comment about the refund. */
  comment?: string | null;
  /** Should this refund trigger the associated customer benefits to be revoked?  **Note:** Only allowed in case the `order` is a one-time purchase. Subscriptions automatically revoke customer benefits once the subscription itself is revoked, i.e fully canceled. */
  revoke_benefits?: boolean;
};

/** Dispute associated with a refund, in case we prevented a dispute by issuing a refund. */
export type RefundDispute = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** Status of the dispute. `prevented` means we issued a refund before the dispute was escalated, avoiding any fees. */
  status: DisputeStatus;
  /** Whether the dispute has been resolved (won or lost). */
  resolved: boolean;
  /** Whether the dispute is closed (prevented, won, or lost). */
  closed: boolean;
  /** Amount in cents disputed. */
  amount: number;
  /** Tax amount in cents disputed. */
  tax_amount: number;
  /** Currency code of the dispute. */
  currency: string;
  /** The reason for the dispute as reported by the card network (e.g. `fraudulent`, `product_not_received`). `None` until the processor reports it. */
  reason: string | null;
  /** Deadline to submit evidence in response to the dispute. `None` when no response is required. */
  evidence_due_by: string | null;
  /** Whether the evidence submission deadline has passed. */
  past_due: boolean;
  /** The ID of the order associated with the dispute. */
  order_id: string;
  /** The ID of the payment associated with the dispute. */
  payment_id: string;
};

export type RefundReason = "duplicate" | "fraudulent" | "customer_request" | "service_disruption" | "satisfaction_guarantee" | "dispute_prevention" | "tax_refund" | "vat_reverse_charge_correction" | "other";

export type RefundSortProperty = "created_at" | "-created_at" | "amount" | "-amount";

export type RefundStatus = "pending" | "succeeded" | "failed" | "canceled";

export type RotatedLicenseKey = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  organization_id: string;
  customer_id: string;
  customer: LicenseKeyCustomer;
  /** The ID of the seat member holding this key, if any. */
  member_id: string | null;
  /** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
  member: LicenseKeyMember | null;
  /** The benefit ID. */
  benefit_id: string;
  key: string;
  display_key: string;
  status: "granted" | "disabled";
  limit_activations: number | null;
  usage: number;
  limit_usage: number | null;
  validations: number;
  last_validated_at: string | null;
  expires_at: string | null;
};

export type SeatTierType = "volume" | "graduated";

export type Subscription = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The amount of the subscription. */
  amount: number;
  /** The currency of the subscription. */
  currency: string;
  /** The interval at which the subscription recurs. */
  recurring_interval: RecurringInterval;
  /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. */
  recurring_interval_count: number;
  /** The status of the subscription. */
  status: SubscriptionStatus;
  /** The start timestamp of the current billing period. */
  current_period_start: string;
  /** The end timestamp of the current billing period. */
  current_period_end: string;
  /** The start timestamp of the current meter period, if the product has a meter cycle set. Metered credits are granted and overage is settled on this cadence. */
  current_meter_period_start: string | null;
  /** The end timestamp of the current meter period, if the product has a meter cycle set. This is when credits next renew. */
  current_meter_period_end: string | null;
  /** The start timestamp of the trial period, if any. */
  trial_start: string | null;
  /** The end timestamp of the trial period, if any. */
  trial_end: string | null;
  /** Whether the subscription will be canceled at the end of the current period. */
  cancel_at_period_end: boolean;
  /** The timestamp when the subscription was canceled. The subscription might still be active if `cancel_at_period_end` is `true`. */
  canceled_at: string | null;
  /** The timestamp when the subscription started. */
  started_at: string | null;
  /** The timestamp when the subscription will end. */
  ends_at: string | null;
  /** The timestamp when the subscription ended. */
  ended_at: string | null;
  /** The timestamp when the subscription entered `past_due` status. */
  past_due_at?: string | null;
  /** Whether the subscription will be paused at the end of the current period. */
  pause_at_period_end: boolean;
  /** The timestamp when the subscription was paused. */
  paused_at: string | null;
  /** The timestamp when a paused subscription is scheduled to automatically resume, if set. */
  resumes_at: string | null;
  /** The ID of the subscribed customer. */
  customer_id: string;
  /** The ID of the subscribed product. */
  product_id: string;
  /** The ID of the applied discount, if any. */
  discount_id: string | null;
  checkout_id: string | null;
  /** The number of seats for seat-based subscriptions. None for non-seat subscriptions. */
  seats?: number | null;
  /** The number of units for unit-based subscriptions. None for non-unit subscriptions. */
  units: number | null;
  customer_cancellation_reason: CustomerCancellationReason | null;
  customer_cancellation_comment: string | null;
  metadata: MetadataOutputType;
  /** Key-value object storing custom field values. */
  custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
  customer: SubscriptionCustomer;
  product: Product;
  discount: DiscountFixedOnceForeverDurationBase | DiscountFixedRepeatDurationBase | DiscountPercentageOnceForeverDurationBase | DiscountPercentageRepeatDurationBase | null;
  /** List of enabled prices for the subscription. */
  prices: (LegacyRecurringProductPrice | ProductPrice)[];
  /** List of meters associated with the subscription. */
  meters: (SubscriptionMeter)[];
  /** Pending subscription update that will be applied at the beginning of the next period. If `null`, there is no pending update. */
  pending_update: PendingSubscriptionUpdate | null;
};

/** An event created by Polar when a subscription billing period is updated. */
export type SubscriptionBillingPeriodUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionBillingPeriodUpdatedMetadata;
};

export type SubscriptionBillingPeriodUpdatedMetadata = {
  subscription_id: string;
  old_period_end: string;
  new_period_end: string;
};

export type SubscriptionCancel = {
  /** Customer reason for cancellation.  Helpful to monitor reasons behind churn for future improvements.  Only set this in case your own service is requesting the reason from the customer. Or you know based on direct conversations, i.e support, with the customer.  * `too_expensive`: Too expensive for the customer. * `missing_features`: Customer is missing certain features. * `switched_service`: Customer switched to another service. * `unused`: Customer is not using it enough. * `customer_service`: Customer is not satisfied with the customer service. * `low_quality`: Customer is unhappy with the quality. * `too_complex`: Customer considers the service too complicated. * `other`: Other reason(s). */
  customer_cancellation_reason?: CustomerCancellationReason | null;
  /** Customer feedback and why they decided to cancel.  **IMPORTANT:** Do not use this to store internal notes! It's intended to be input from the customer and is therefore also available in their Polar purchases library.  Only set this in case your own service is requesting the reason from the customer. Or you copy a message directly from a customer conversation, i.e support. */
  customer_cancellation_comment?: string | null;
  /** Cancel an active subscription once the current period ends.  Or uncancel a subscription currently set to be revoked at period end. */
  cancel_at_period_end: boolean;
};

/** An event created by Polar when a subscription is canceled. */
export type SubscriptionCanceledEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionCanceledMetadata;
};

export type SubscriptionCanceledMetadata = {
  subscription_id: string;
  product_id?: string;
  amount: number;
  currency: string;
  recurring_interval: string;
  recurring_interval_count: number;
  customer_cancellation_reason?: string;
  customer_cancellation_comment?: string;
  canceled_at: string;
  ends_at?: string;
  cancel_at_period_end?: boolean;
};

/** Create a subscription for an existing customer. */
export type SubscriptionCreateCustomer = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The ID of the recurring product to subscribe to. Must be a free product, otherwise the customer should go through a checkout flow. */
  product_id: string;
  /** The ID of the customer to create the subscription for. */
  customer_id: string;
};

/** Create a subscription for an existing customer identified by an external ID. */
export type SubscriptionCreateExternalCustomer = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** The ID of the recurring product to subscribe to. Must be a free product, otherwise the customer should go through a checkout flow. */
  product_id: string;
  /** The ID of the customer in your system to create the subscription for. It must already exist in Polar. */
  external_customer_id: string;
};

/** An event created by Polar when a subscription is created. */
export type SubscriptionCreatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionCreatedMetadata;
};

export type SubscriptionCreatedMetadata = {
  subscription_id: string;
  product_id: string;
  amount: number;
  currency: string;
  recurring_interval: string;
  recurring_interval_count: number;
  started_at: string;
};

export type SubscriptionCustomer = {
  /** The ID of the customer. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  metadata: MetadataOutputType;
  /** The ID of the customer in your system. This must be unique within the organization. Once set, it can't be updated. */
  external_id?: string | null;
  /** The email address of the customer. This must be unique within the organization. */
  email?: string | null;
  /** Whether the customer email address is verified. The address is automatically verified when the customer accesses the customer portal using their email address. */
  email_verified: boolean;
  /** The type of customer: 'individual' for single users, 'team' for customers with multiple members. */
  type: CustomerType;
  /** The name of the customer. */
  name: string | null;
  /** The name that should appear on the customer's invoices. Falls back to the customer name when not explicitly set. */
  billing_name: string | null;
  billing_address: Address | null;
  tax_id: unknown[] | null;
  locale?: string | null;
  /** The ID of the organization owning the customer. */
  organization_id: string;
  /** The ID of the customer's default payment method, if any. Use the payment methods endpoint to retrieve its details. */
  default_payment_method_id?: string | null;
  /** Timestamp for when the customer was soft deleted. */
  deleted_at: string | null;
  /** Timestamp of the first event ingested for this customer. Can predate `created_at`, and is null if no event was ever ingested. */
  first_user_event_at: string | null;
  avatar_url: string | null;
};

/** An event created by Polar when a subscription is cycled. */
export type SubscriptionCycledEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionCycledMetadata;
};

export type SubscriptionCycledMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

/** Current consumption and spending for a subscription meter. */
export type SubscriptionMeter = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The number of consumed units so far in this billing period. */
  consumed_units: number;
  /** The number of credited units so far in this billing period. */
  credited_units: number;
  /** The amount due in cents so far in this billing period. */
  amount: number;
  /** The ID of the meter. */
  meter_id: string;
  /** The meter associated with this subscription. */
  meter: Meter;
};

/** An event created by Polar when a subscription is migrated to Polar. */
export type SubscriptionMigratedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionMigratedMetadata;
};

export type SubscriptionMigratedMetadata = {
  subscription_id: string;
  provider: string;
  provider_subscription_id: string;
  product_id: string;
};

/** An event created by Polar when a subscription becomes past due. */
export type SubscriptionPastDueEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionPastDueMetadata;
};

export type SubscriptionPastDueMetadata = {
  subscription_id: string;
  product_id?: string;
  past_due_at: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

export type SubscriptionPause = {
  /** Pause an active subscription at the end of the current period.  Or cancel a scheduled pause on a subscription set to be paused at period end. */
  pause_at_period_end: boolean;
  /** Date at which the paused subscription should automatically resume.  If not set, the subscription stays paused until it is resumed manually. Must be after the current period end. */
  resumes_at?: string | null;
};

/** An event created by Polar when a subscription is paused. */
export type SubscriptionPausedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionPausedMetadata;
};

export type SubscriptionPausedMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
  paused_at: string;
  resumes_at?: string;
};

/** An event created by Polar when a subscription changes the product. */
export type SubscriptionProductUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionProductUpdatedMetadata;
};

export type SubscriptionProductUpdatedMetadata = {
  subscription_id: string;
  old_product_id: string;
  new_product_id: string;
};

export type SubscriptionProrationBehavior = "invoice" | "prorate" | "next_period" | "reset";

/** An event created by Polar when a past due subscription is recovered. */
export type SubscriptionReactivatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionReactivatedMetadata;
};

export type SubscriptionReactivatedMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

/** An event created by Polar when a canceled subscription is reinstated. */
export type SubscriptionReinstatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionReinstatedMetadata;
};

export type SubscriptionReinstatedMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

export type SubscriptionResume = {
  /** Resume a paused subscription immediately, starting a new billing period and charging the customer. */
  resume: boolean;
};

/** An event created by Polar when a paused subscription is resumed. */
export type SubscriptionResumedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionResumedMetadata;
};

export type SubscriptionResumedMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

export type SubscriptionRevoke = {
  /** Customer reason for cancellation.  Helpful to monitor reasons behind churn for future improvements.  Only set this in case your own service is requesting the reason from the customer. Or you know based on direct conversations, i.e support, with the customer.  * `too_expensive`: Too expensive for the customer. * `missing_features`: Customer is missing certain features. * `switched_service`: Customer switched to another service. * `unused`: Customer is not using it enough. * `customer_service`: Customer is not satisfied with the customer service. * `low_quality`: Customer is unhappy with the quality. * `too_complex`: Customer considers the service too complicated. * `other`: Other reason(s). */
  customer_cancellation_reason?: CustomerCancellationReason | null;
  /** Customer feedback and why they decided to cancel.  **IMPORTANT:** Do not use this to store internal notes! It's intended to be input from the customer and is therefore also available in their Polar purchases library.  Only set this in case your own service is requesting the reason from the customer. Or you copy a message directly from a customer conversation, i.e support. */
  customer_cancellation_comment?: string | null;
  /** Cancel and revoke an active subscription immediately */
  revoke: boolean;
};

/** An event created by Polar when a subscription is revoked from a customer. */
export type SubscriptionRevokedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionRevokedMetadata;
};

export type SubscriptionRevokedMetadata = {
  subscription_id: string;
  product_id?: string;
  amount?: number;
  currency?: string;
  recurring_interval?: string;
  recurring_interval_count?: number;
};

/** An event created by Polar when a the seats on a subscription is changed. */
export type SubscriptionSeatsUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionSeatsUpdatedMetadata;
};

export type SubscriptionSeatsUpdatedMetadata = {
  subscription_id: string;
  old_seats: number;
  new_seats: number;
  proration_behavior: string;
};

export type SubscriptionSortProperty = "customer" | "-customer" | "status" | "-status" | "started_at" | "-started_at" | "current_period_end" | "-current_period_end" | "ended_at" | "-ended_at" | "ends_at" | "-ends_at" | "amount" | "-amount" | "product" | "-product" | "discount" | "-discount";

export type SubscriptionStatus = "incomplete" | "incomplete_expired" | "trialing" | "active" | "past_due" | "canceled" | "unpaid" | "paused" | "trial_ended";

/** An event created by Polar when a subscription cancellation is reversed. */
export type SubscriptionUncanceledEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionUncanceledMetadata;
};

export type SubscriptionUncanceledMetadata = {
  subscription_id: string;
  product_id: string;
  amount: number;
  currency: string;
  recurring_interval: string;
  recurring_interval_count: number;
};

/** An event created by Polar when the units on a subscription are changed. */
export type SubscriptionUnitsUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionUnitsUpdatedMetadata;
};

export type SubscriptionUnitsUpdatedMetadata = {
  subscription_id: string;
  old_units: number;
  new_units: number;
  proration_behavior: string;
};

export type SubscriptionUpdate = SubscriptionUpdateBase | SubscriptionUpdateSeats | SubscriptionUpdateUnits | SubscriptionUpdateBillingPeriod | SubscriptionCancel | SubscriptionRevoke | SubscriptionPause | SubscriptionResume | SubscriptionUpdateClear;

export type SubscriptionUpdateBase = {
  /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
  metadata?: { [key: string]: string | number | number | boolean | undefined };
  /** Update subscription to another product. */
  product_id?: string | null;
  /** Determine how to handle the proration billing. If not provided, will use the default organization setting. */
  proration_behavior?: SubscriptionProrationBehavior | null;
  /** Update the subscription to apply a new discount. If set to `null`, the discount will be removed. The change will be applied on the next billing cycle. */
  discount_id?: string | null;
  /** Set or extend the trial period of the subscription. If set to `now`, the trial will end immediately and the first billing cycle will be charged synchronously. The subscription remains trialing if the payment fails. */
  trial_end?: string | string | null;
};

export type SubscriptionUpdateBillingPeriod = {
  /** Set a new date for the end of the current billing period. The subscription will renew on this date. The new date can be earlier or later than the current period end, as long as it's in the future.  If the subscription is set to cancel at the end of the period, it'll end on this new date instead.  It is not possible to update the current billing period on a subscription that's already revoked or not active. */
  current_billing_period_end: string;
};

export type SubscriptionUpdateClear = {
  /** Clear the pending subscription update. Set to null to remove scheduled changes. */
  pending_update: null;
};

/** An event created by Polar when a pending subscription update is cleared without being applied. */
export type SubscriptionUpdateClearedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionUpdateClearedMetadata;
};

export type SubscriptionUpdateClearedMetadata = {
  subscription_id: string;
};

export type SubscriptionUpdateSeats = {
  /** Update the number of seats for this subscription. */
  seats: number;
  /** Determine how to handle the proration billing. If not provided, will use the default organization setting. */
  proration_behavior?: SubscriptionProrationBehavior | null;
};

export type SubscriptionUpdateUnits = {
  /** Update the number of units for this subscription. */
  units: number;
  /** Determine how to handle the proration billing. If not provided, will use the default organization setting. */
  proration_behavior?: SubscriptionProrationBehavior | null;
};

/** An event created by Polar when a subscription is updated. */
export type SubscriptionUpdatedEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  /** The name of the event. */
  name: string;
  metadata: SubscriptionUpdatedMetadata;
};

export type SubscriptionUpdatedMetadata = {
  product_id?: string;
  proration_behavior?: SubscriptionProrationBehavior;
  discount_id?: string | null;
  trial_end?: string;
  seats?: number;
  units?: number;
  billing_period_end?: string;
  subscription_id: string;
};

export type SystemEvent = MeterCreditEvent | MeterResetEvent | BenefitGrantedEvent | BenefitCycledEvent | BenefitUpdatedEvent | BenefitRevokedEvent | SubscriptionCreatedEvent | SubscriptionUpdatedEvent | SubscriptionCycledEvent | SubscriptionCanceledEvent | SubscriptionRevokedEvent | SubscriptionPastDueEvent | SubscriptionReactivatedEvent | SubscriptionReinstatedEvent | SubscriptionPausedEvent | SubscriptionResumedEvent | SubscriptionMigratedEvent | SubscriptionUncanceledEvent | SubscriptionProductUpdatedEvent | SubscriptionSeatsUpdatedEvent | SubscriptionUnitsUpdatedEvent | SubscriptionBillingPeriodUpdatedEvent | SubscriptionUpdateClearedEvent | OrderPaidEvent | OrderRefundedEvent | OrderVoidedEvent | OrderUnvoidedEvent | CheckoutCreatedEvent | CustomerCreatedEvent | CustomerUpdatedEvent | CustomerDeletedEvent | BalanceOrderEvent | BalanceCreditOrderEvent | BalanceRefundEvent | BalanceRefundReversalEvent | BalanceDisputeEvent | BalanceDisputeReversalEvent;

export type TaxBehavior = "inclusive" | "exclusive";

export type TaxBehaviorOption = "location" | "inclusive" | "exclusive";

/** List of supported tax ID formats.  Ref: https://docs.stripe.com/billing/customer/tax-ids#supported-tax-id */
export type TaxIdFormat = "ad_nrt" | "ae_trn" | "ar_cuit" | "au_abn" | "au_arn" | "bg_uic" | "bh_vat" | "bo_tin" | "br_cnpj" | "br_cpf" | "ca_bn" | "ca_gst_hst" | "ca_pst_bc" | "ca_pst_mb" | "ca_pst_sk" | "ca_qst" | "ch_uid" | "ch_vat" | "cl_tin" | "cn_tin" | "co_nit" | "cr_tin" | "de_stn" | "do_rcn" | "ec_ruc" | "eg_tin" | "es_cif" | "eu_oss_vat" | "eu_vat" | "gb_vat" | "ge_vat" | "hk_br" | "hr_oib" | "hu_tin" | "id_npwp" | "il_vat" | "in_gst" | "is_vat" | "jp_cn" | "jp_rn" | "jp_trn" | "ke_pin" | "kr_brn" | "kz_bin" | "li_uid" | "mk_vat" | "mx_rfc" | "my_frp" | "my_itn" | "my_sst" | "ng_tin" | "no_vat" | "no_voec" | "nz_gst" | "om_vat" | "pe_ruc" | "ph_tin" | "ro_tin" | "rs_pib" | "ru_inn" | "ru_kpp" | "sa_vat" | "sg_gst" | "sg_uen" | "si_tin" | "sv_nit" | "th_vat" | "tr_tin" | "tw_vat" | "ua_vat" | "us_ein" | "uy_ruc" | "ve_rif" | "vn_tin" | "za_vat" | "mu_tan";

/** A per-unit rate up to and including `bound`.  Each tier starts where the previous one ended. The first starts at zero. `bound` is None on the last tier if it's unbounded. Rates are in cents and may be fractional.  Rates carry no precision bound: this schema reads stored rows, and a bound tightened later would stop them loading. `TierInput` holds the rules new rates must meet. */
export type Tier = {
  bound?: number | null;
  unit_amount: string;
};

/** A tier submitted through the API. Rates stop at the reach of the BigInteger amount columns, with 12 decimal places. */
export type TierInput = {
  bound?: number | null;
  unit_amount: number | string;
};

export type TierType = "volume" | "graduated";

/** The structure of the shared tiers JSONB column, used by every tiered price type. Purchasable quantity bounds live in the `minimum_units` and `maximum_units` columns, not here. */
export type Tiers = {
  type: TierType;
  tiers: (Tier)[];
};

/** Tiers submitted through the API. Kept apart from `Tiers` so tightening a rule here never stops a stored row from loading. */
export type TiersInput = {
  type: TierType;
  tiers: (TierInput)[];
};

export type TimeInterval = "year" | "month" | "week" | "day" | "hour";

export type TrialInterval = "day" | "week" | "month" | "year";

export type UniqueAggregation = {
  func?: string;
  property: string;
};

/** An event you created through the ingestion API. */
export type UserEvent = {
  /** The ID of the object. */
  id: string;
  /** The timestamp of the event. */
  timestamp: string;
  /** The ID of the organization owning the event. */
  organization_id: string;
  /** ID of the customer in your Polar organization associated with the event. */
  customer_id: string | null;
  /** The customer associated with the event. */
  customer: Customer | null;
  /** ID of the customer in your system associated with the event. */
  external_customer_id: string | null;
  /** ID of the member within the customer's organization who performed the action inside B2B. */
  member_id?: string | null;
  /** ID of the member in your system within the customer's organization who performed the action inside B2B. */
  external_member_id?: string | null;
  /** Number of direct child events linked to this event. */
  child_count?: number;
  /** The ID of the parent event. */
  parent_id?: string | null;
  /** Human readable label of the event type. */
  label: string;
  /** The name of the event. */
  name: string;
  /** The source of the event. `system` events are created by Polar. `user` events are the one you create through our ingestion API. */
  source: string;
  metadata: EventMetadataOutput;
};

export type ValidatedLicenseKey = {
  /** The ID of the object. */
  id: string;
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  organization_id: string;
  customer_id: string;
  customer: LicenseKeyCustomer;
  /** The ID of the seat member holding this key, if any. */
  member_id: string | null;
  /** The seat member holding this key. Set for keys granted through a seat-based product; `null` for keys granted to the customer directly. */
  member: LicenseKeyMember | null;
  /** The benefit ID. */
  benefit_id: string;
  key: string;
  display_key: string;
  status: string;
  limit_activations: number | null;
  usage: number;
  limit_usage: number | null;
  validations: number;
  last_validated_at: string | null;
  expires_at: string | null;
  activation?: LicenseKeyActivationBase | null;
};

/** A webhook delivery for a webhook event. */
export type WebhookDelivery = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** Whether the delivery was successful. */
  succeeded: boolean;
  /** The HTTP code returned by the URL. `null` if the endpoint was unreachable. */
  http_code: number | null;
  /** The response body returned by the URL, or the error message if the endpoint was unreachable. */
  response: string | null;
  /** The webhook event sent by this delivery. */
  webhook_event: WebhookEvent;
};

/** A webhook endpoint. */
export type WebhookEndpoint = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** The URL where the webhook events will be sent. */
  url: string;
  /** An optional name for the webhook endpoint to help organize and identify it. */
  name?: string | null;
  /** The API version that'll be used in event payloads. */
  api_version: string;
  /** The format of the webhook payload. */
  format: WebhookFormat;
  /** The secret used to sign the webhook events. */
  secret: string;
  /** The organization ID associated with the webhook endpoint. */
  organization_id: string;
  /** The events that will trigger the webhook. */
  events: (WebhookEventType)[];
  /** Whether the webhook endpoint is enabled and will receive events. */
  enabled: boolean;
  /** Whether Polar signs deliveries to this endpoint with Standard Webhooks. False means Polar's original HMAC over the UTF-8 bytes of the full secret. */
  uses_standard_webhook_signature: boolean;
};

/** Schema to create a webhook endpoint. */
export type WebhookEndpointCreate = {
  /** The URL where the webhook events will be sent. */
  url: string;
  /** An optional name for the webhook endpoint to help organize and identify it. */
  name?: string | null;
  /** The API version that'll be used in event payloads. */
  api_version?: "2026-04" | "2026-10";
  /** The format of the webhook payload. */
  format: "raw" | "discord" | "slack";
  /** The events that will trigger the webhook. */
  events: (WebhookEventType)[];
  /** The organization ID associated with the webhook endpoint. **Required unless you use an organization token.** */
  organization_id?: string | null;
};

/** Schema to update a webhook endpoint. */
export type WebhookEndpointUpdate = {
  url?: string | null;
  /** An optional name for the webhook endpoint. Set to `null` to clear it. */
  name?: string | null;
  /** The API version that'll be used in event payloads. */
  api_version?: "2026-04" | "2026-10" | null;
  format?: "raw" | "discord" | "slack" | null;
  events?: (WebhookEventType)[] | null;
  /** Whether the webhook endpoint is enabled. */
  enabled?: boolean | null;
};

/** A webhook event.  An event represent something that happened in the system that should be sent to the webhook endpoint.  It can be delivered multiple times until it's marked as succeeded, each one creating a new delivery. */
export type WebhookEvent = {
  /** Creation timestamp of the object. */
  created_at: string;
  /** Last modification timestamp of the object. */
  modified_at: string | null;
  /** The ID of the object. */
  id: string;
  /** Last HTTP code returned by the URL. `null` if no delviery has been attempted or if the endpoint was unreachable. */
  last_http_code?: number | null;
  /** Whether this event was successfully delivered. `null` if no delivery has been attempted. */
  succeeded?: boolean | null;
  /** Whether this event was skipped because the webhook endpoint was disabled. */
  skipped: boolean;
  /** The API version used in the payload of this event. */
  api_version: string;
  /** The payload of the webhook event. */
  payload: string | null;
  /** The type of the webhook event. */
  type: WebhookEventType;
  /** Whether this event is archived. Archived events can't be redelivered, and the payload is not accessible anymore. */
  is_archived: boolean;
};

export type WebhookEventType = "checkout.created" | "checkout.updated" | "checkout.expired" | "customer.created" | "customer.updated" | "customer.deleted" | "customer.state_changed" | "customer_seat.assigned" | "customer_seat.claimed" | "customer_seat.revoked" | "member.created" | "member.updated" | "member.deleted" | "order.created" | "order.updated" | "order.paid" | "order.refunded" | "subscription.created" | "subscription.updated" | "subscription.active" | "subscription.canceled" | "subscription.uncanceled" | "subscription.cycled" | "subscription.revoked" | "subscription.past_due" | "subscription.paused" | "subscription.resumed" | "subscription.migrated" | "refund.created" | "refund.updated" | "dispute.created" | "dispute.updated" | "product.created" | "product.updated" | "discount.created" | "discount.updated" | "discount.deleted" | "benefit.created" | "benefit.updated" | "benefit_grant.created" | "benefit_grant.cycled" | "benefit_grant.updated" | "benefit_grant.revoked" | "organization.updated";

export type WebhookFormat = "raw" | "discord" | "slack" | "mcp";

export type MetadataQuery = { [key: string]: string | number | boolean | (string)[] | (number)[] | (boolean)[] | undefined } | null;
