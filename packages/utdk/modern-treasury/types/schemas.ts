export type AccountCapability = {
  created_at: string;
  /** One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for. */
  direction: "credit" | "debit";
  discarded_at: string | null;
  id: string;
  /** A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it. */
  identifier: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** Indicates the the type of payment this capability is responsible for originating. */
  payment_type: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
  updated_at: string;
  [key: string]: unknown;
};

export type AccountCapabilityUpdateRequest = {
  /** A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it. */
  identifier: string;
};

export type AccountDetail = {
  /** The account number for the bank account. */
  account_number?: string;
  /** The last 4 digits of the account_number. */
  account_number_safe: string;
  /** The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format. */
  account_number_type: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address";
  created_at: string;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
};

export type Accounting = {
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  account_id?: string | null;
  /** The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected. */
  class_id?: string | null;
};

export type Address = {
  /** Country code conforms to [ISO 3166-1 alpha-2] */
  country: string | null;
  created_at: string;
  id: string;
  line1: string | null;
  line2: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco). */
  locality: string | null;
  object: string;
  /** The postal code of the address. */
  postal_code: string | null;
  /** Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted. */
  region: string | null;
  updated_at: string;
};

export type AddressRequest = {
  /** Country code conforms to [ISO 3166-1 alpha-2] */
  country?: string | null;
  line1?: string | null;
  line2?: string | null;
  /** Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco). */
  locality?: string | null;
  /** The postal code of the address. */
  postal_code?: string | null;
  /** Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted. */
  region?: string | null;
};

export type AsyncResponse = {
  id: string;
  object: string;
};

export type Balance = {
  /** The balance amount. */
  amount: number;
  /** The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string: string;
  /** The date on which the balance became true for the account. */
  as_of_date: string | null;
  /** The time on which the balance became true for the account. */
  as_of_time: string | null;
  /** The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`. */
  balance_type: "closing_available" | "closing_ledger" | "closing_pending_inflows" | "closing_pending_outflows" | "current_available" | "current_ledger" | "current_pending_inflows" | "current_pending_outflows" | "opening_available" | "opening_available_next_business_day" | "opening_ledger" | "other" | "previously_closed_book";
  created_at: string;
  /** The currency of the balance. */
  currency: Currency;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
  /** The date on which the balance becomes available. */
  value_date: string | null;
  /** The code used by the bank when reporting this specific balance. */
  vendor_code: string;
  /** The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`. */
  vendor_code_type: string | null;
};

/** At least one of "amount" or "amount_string" is required. */
export type BalanceCreateRequest = {
  /** The balance amount. */
  amount?: number;
  /** The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string?: string;
  /** The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`. */
  balance_type: "closing_available" | "closing_ledger" | "closing_pending_inflows" | "closing_pending_outflows" | "current_available" | "current_ledger" | "current_pending_inflows" | "current_pending_outflows" | "opening_available" | "opening_available_next_business_day" | "opening_ledger" | "other" | "previously_closed_book";
  /** The code used by the bank when reporting this specific balance. */
  vendor_code: string;
  /** The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`. */
  vendor_code_type: string | null;
};

export type BalanceReport = {
  /** The date of the balance report in local time. */
  as_of_date: string;
  /** The time (24-hour clock) of the balance report in local time. */
  as_of_time: string;
  /** The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`. */
  balance_report_type: "intraday" | "other" | "previous_day" | "real_time";
  /** An array of `Balance` objects. */
  balances: (Balance)[];
  created_at: string;
  id: string;
  /** The ID of one of your organization's Internal Accounts. */
  internal_account_id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
};

export type BalanceReportCreateRequest = {
  /** The date of the balance report in local time. */
  as_of_date: string;
  /** The time (24-hour clock) of the balance report in local time. */
  as_of_time: string;
  /** The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`. */
  balance_report_type: "intraday" | "other" | "previous_day" | "real_time";
  /** An array of `Balance` objects. */
  balances: (BalanceCreateRequest)[];
};

export type ChildLegalEntityCreate = {
  /** A list of addresses for the entity. */
  addresses?: (LegalEntityAddressCreateRequest)[];
  bank_settings?: LegalEntityBankSetting | null;
  /** A description of the business. */
  business_description?: string | null;
  /** Legal designation associated with the business. */
  business_designation?: "exempt_financial_institution" | "non_operating_business" | null;
  /** The business's legal business name. */
  business_name?: string | null;
  /** The country of citizenship for an individual. */
  citizenship_country?: string | null;
  compliance_details?: { [key: string]: unknown } | null;
  /** The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity. */
  connection_id?: string | null;
  /** The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US). */
  country_of_incorporation?: string | null;
  /** A business's formation date (YYYY-MM-DD). */
  date_formed?: string | null;
  /** An individual's date of birth (YYYY-MM-DD). */
  date_of_birth?: string | null;
  /** A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address). */
  documents?: ({ document_type: "articles_of_incorporation" | "certificate_of_good_standing" | "ein_letter" | "generic" | "identification_back" | "identification_front" | "proof_of_address"; file_data: string; filename?: string })[];
  doing_business_as_names?: (string)[];
  /** The entity's primary email. */
  email?: string | null;
  /** Monthly expected transaction volume in USD. */
  expected_activity_volume?: number | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** An individual's first name. */
  first_name?: string | null;
  /** A list of identifications for the legal entity. */
  identifications?: (IdentificationCreateRequest)[];
  /** A list of industry classifications for the legal entity. */
  industry_classifications?: (LegalEntityIndustryClassification)[];
  /** A description of the intended use of the legal entity. */
  intended_use?: string | null;
  /** An individual's last name. */
  last_name?: string | null;
  /** The legal entity associations and its child legal entities. */
  legal_entity_associations?: (LegalEntityAssociationInlineCreateRequest)[] | null;
  /** The type of legal entity. */
  legal_entity_type?: "business" | "individual";
  /** The business's legal structure. */
  legal_structure?: "corporation" | "llc" | "non_profit" | "partnership" | "sole_proprietorship" | "trust" | null;
  /** ISO 10383 market identifier code. */
  listed_exchange?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** An individual's middle name. */
  middle_name?: string | null;
  /** A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]). */
  operating_jurisdictions?: (string)[];
  phone_numbers?: ({ phone_number?: string })[];
  /** Whether the individual is a politically exposed person. */
  politically_exposed_person?: boolean | null;
  /** An individual's preferred name. */
  preferred_name?: string | null;
  /** An individual's prefix. */
  prefix?: string | null;
  /** A list of the entity's primary social media URLs. */
  primary_social_media_sites?: (string)[];
  /** Array of regulatory bodies overseeing this institution. */
  regulators?: (LegalEntityRegulator)[] | null;
  /** The risk rating of the legal entity. One of low, medium, high. */
  risk_rating?: "low" | "medium" | "high" | null;
  /** The UUID of the parent legal entity in the service provider tree. */
  service_provider_legal_entity_id?: string | null;
  /** An individual's suffix. */
  suffix?: string | null;
  /** Acceptance of terms of use by the legal entity. */
  terms_of_use?: { accepted_at?: string; ip_address?: string } | null;
  /** Deprecated. Use `third_party_verifications` instead. */
  third_party_verification?: ThirdPartyVerification | null;
  /** A list of third-party verifications run by external vendors. */
  third_party_verifications?: (ThirdPartyVerification)[];
  /** Stock ticker symbol for publicly traded companies. */
  ticker_symbol?: string | null;
  wealth_and_employment_details?: LegalEntityWealthEmploymentDetail | null;
  /** The entity's primary website URL. */
  website?: string | null;
};

export type Connection = {
  created_at: string;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
  /** An identifier given to this connection by the bank. */
  vendor_customer_id: string | null;
  /** Unique identifier for the bank or vendor. */
  vendor_id: string;
  /** A human-friendly name for the bank or vendor. */
  vendor_name: string;
};

export type ContactDetail = {
  contact_identifier: string;
  contact_identifier_type: "email" | "phone_number" | "website";
  created_at: string;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
};

export type ContactDetailCreateRequest = {
  contact_identifier?: string;
  contact_identifier_type?: "email" | "phone_number" | "website";
};

export type Counterparty = {
  /** The accounts for this counterparty. */
  accounts: ({ account_details?: (AccountDetail)[]; account_type?: ExternalAccountType; card_id?: string | null; contact_details?: (ContactDetail)[]; created_at?: string; discarded_at?: string | null; external_id?: string | null; id?: string; ledger_account_id?: string | null; live_mode?: boolean; metadata?: { [key: string]: string | undefined }; name?: string | null; object?: string; party_address?: Address; party_name?: string; party_type?: "business" | "individual" | null; routing_details?: (RoutingDetail)[]; updated_at?: string; verification_source?: "ach_prenote" | "microdeposits" | "plaid" | null; verification_status?: "pending_verification" | "unverified" | "verified" })[];
  created_at: string;
  discarded_at: string | null;
  /** The counterparty's email. */
  email: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  id: string;
  /** The id of the legal entity. */
  legal_entity_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** A human friendly name for this counterparty. */
  name: string | null;
  object: string;
  /** Send an email to the counterparty whenever an associated payment order is sent to the bank. */
  send_remittance_advice: boolean;
  updated_at: string;
  /** The verification status of the counterparty. */
  verification_status: string;
};

export type CounterpartyCollectAccountRequest = {
  /** The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set. */
  custom_redirect?: string;
  /** One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties." */
  direction: "credit" | "debit";
  /** The list of fields you want on the form. This field is optional and if it is not set, will default to [\"nameOnAccount\", \"accountType\", \"accountNumber\", \"routingNumber\", \"address\"]. The full list of options is [\"name\", \"nameOnAccount\", \"taxpayerIdentifier\", \"accountType\", \"accountNumber\", \"routingNumber\", \"address\", \"ibanNumber\", \"swiftCode\"]. */
  fields?: ("name" | "nameOnAccount" | "taxpayerIdentifier" | "accountType" | "accountNumber" | "ibanNumber" | "clabeNumber" | "walletAddress" | "routingNumber" | "abaWireRoutingNumber" | "swiftCode" | "auBsb" | "caCpa" | "cnaps" | "gbSortCode" | "inIfsc" | "myBranchCode" | "brCodigo" | "routingNumberType" | "address" | "jpZenginCode" | "seBankgiroClearingCode" | "nzNationalClearingCode" | "hkInterbankClearingCode" | "dkInterbankClearingCode" | "zaNationalClearingCode")[];
  /** By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form. */
  send_email?: boolean;
};

export type CounterpartyCollectAccountResponse = {
  /** This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly. */
  form_link: string;
  /** The id of the existing counterparty. */
  id: string;
  /** This field will be `true` if an email requesting account details has already been sent to this counterparty. */
  is_resend: boolean;
};

export type CounterpartyCreateRequest = {
  /** The accounts for this counterparty. */
  accounts?: ({ account_details?: ({ account_number: string; account_number_type?: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address" })[]; account_type?: ExternalAccountType; contact_details?: (ContactDetailCreateRequest)[]; external_id?: string | null; ledger_account?: LedgerAccountCreateRequest; metadata?: { [key: string]: string | undefined }; name?: string | null; party_address?: AddressRequest; party_identifier?: string; party_name?: string; party_type?: "business" | "individual" | null; plaid_processor_token?: string; routing_details?: ({ payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin"; routing_number: string; routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "my_branch_code" | "mx_bank_identifier" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code" })[] })[];
  /** The counterparty's email. */
  email?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  legal_entity?: LegalEntityCreateRequest;
  /** The id of the legal entity. */
  legal_entity_id?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** A human friendly name for this counterparty. */
  name: string | null;
  /** Send an email to the counterparty whenever an associated payment order is sent to the bank. */
  send_remittance_advice?: boolean;
  /** Either a valid SSN or EIN. */
  taxpayer_identifier?: string;
  /** The verification status of the counterparty. */
  verification_status?: string;
};

export type CounterpartyUpdateRequest = {
  /** A new email for the counterparty. */
  email?: string;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The id of the legal entity. */
  legal_entity_id?: string | null;
  /** Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value. */
  metadata?: { [key: string]: string | undefined };
  /** A new name for the counterparty. Will only update if passed. */
  name?: string;
  /** If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank. */
  send_remittance_advice?: boolean;
  /** Either a valid SSN or EIN. */
  taxpayer_identifier?: string;
};

/** Three-letter ISO currency code. */
export type Currency = "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BCH" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BRL" | "BSD" | "BTC" | "BTN" | "BWP" | "BYN" | "BYR" | "BZD" | "CAD" | "CDF" | "CHF" | "CLF" | "CLP" | "CNH" | "CNY" | "COP" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EEK" | "EGP" | "ERN" | "ETB" | "ETH" | "EUR" | "EURC" | "FJD" | "FKP" | "GBP" | "GBX" | "GEL" | "GGP" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HRK" | "HTG" | "HUF" | "IDR" | "ILS" | "IMP" | "INR" | "IQD" | "IRR" | "ISK" | "JEP" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LTL" | "LVL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRO" | "MRU" | "MTL" | "MUR" | "MVR" | "MWK" | "MXN" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "OP" | "OUSD" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "PYUSD" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SKK" | "SLE" | "SLL" | "SOS" | "SRD" | "SSP" | "STD" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMM" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USDC" | "USDG" | "USDT" | "UYU" | "UZS" | "VEF" | "VES" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XCG" | "XDR" | "XFU" | "XOF" | "XPD" | "XPF" | "XPT" | "XTS" | "YER" | "ZAR" | "ZMK" | "ZMW" | "ZWD" | "ZWG" | "ZWL" | "ZWN" | "ZWR";

export type Event = {
  created_at: string;
  /** The body of the event. */
  data: { [key: string]: unknown };
  /** The ID of the entity for the event. */
  entity_id: string;
  /** The name of the event. */
  event_name: string;
  /** The time of the event. */
  event_time: string;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** The type of resource for the event. */
  resource: string;
  updated_at: string;
};

export type ExpectedPayment = {
  /** The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_lower_bound: number | null;
  /** The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_reconciled: number | null;
  /** One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount. */
  amount_reconciled_direction: "credit" | "debit" | null;
  /** The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_unreconciled: number | null;
  /** One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount. */
  amount_unreconciled_direction: "credit" | "debit" | null;
  /** The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_upper_bound: number | null;
  /** The ID of the counterparty you expect for this payment. */
  counterparty_id: string | null;
  created_at: string;
  currency: Currency | null;
  /** The earliest date the payment may come in. Format: yyyy-mm-dd */
  date_lower_bound: string | null;
  /** The latest date the payment may come in. Format: yyyy-mm-dd */
  date_upper_bound: string | null;
  /** An optional description for internal use. */
  description: string | null;
  /** One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit. */
  direction: "credit" | "debit" | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  id: string;
  /** The ID of the Internal Account for the expected payment. */
  internal_account_id: string | null;
  /** The ID of the ledger transaction linked to the expected payment. */
  ledger_transaction_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The reconciliation filters you have for this payment. */
  reconciliation_filters: { [key: string]: unknown } | null;
  /** The reconciliation groups you have for this payment. */
  reconciliation_groups: { [key: string]: unknown } | null;
  /** One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled. */
  reconciliation_method: "automatic" | "manual" | null;
  /** An array of reconciliation rule variables for this payment. */
  reconciliation_rule_variables: (ReconciliationRuleVariable)[];
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information: string | null;
  /** The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field. */
  statement_descriptor: string | null;
  /** One of unreconciled, partially_reconciled, reconciled, or archived. */
  status: "archived" | "partially_reconciled" | "reconciled" | "unreconciled";
  /** The ID of the Transaction this expected payment object has been matched to. */
  transaction_id: string | null;
  /** The ID of the Transaction Line Item this expected payment has been matched to. */
  transaction_line_item_id: string | null;
  type: ExpectedPaymentType;
  updated_at: string;
};

export type ExpectedPaymentCreateRequest = {
  /** The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_lower_bound?: number | null;
  /** The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_reconciled?: number | null;
  /** One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount. */
  amount_reconciled_direction?: "credit" | "debit" | null;
  /** The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_unreconciled?: number | null;
  /** One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount. */
  amount_unreconciled_direction?: "credit" | "debit" | null;
  /** The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_upper_bound?: number | null;
  /** The ID of the counterparty you expect for this payment. */
  counterparty_id?: string | null;
  currency?: Currency | null;
  /** The earliest date the payment may come in. Format: yyyy-mm-dd */
  date_lower_bound?: string | null;
  /** The latest date the payment may come in. Format: yyyy-mm-dd */
  date_upper_bound?: string | null;
  /** An optional description for internal use. */
  description?: string | null;
  /** One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit. */
  direction?: "credit" | "debit" | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The ID of the Internal Account for the expected payment. */
  internal_account_id?: string | null;
  /** Specifies a ledger transaction object that will be created with the expected payment. If the ledger transaction cannot be created, then the expected payment creation will fail. The resulting ledger transaction will mirror the status of the expected payment. */
  ledger_transaction?: LedgerTransactionCreateRequest;
  /** Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically. */
  ledger_transaction_id?: string;
  line_items?: (LineItemRequest)[];
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The reconciliation filters you have for this payment. */
  reconciliation_filters?: { [key: string]: unknown } | null;
  /** The reconciliation groups you have for this payment. */
  reconciliation_groups?: { [key: string]: unknown } | null;
  /** An array of reconciliation rule variables for this payment. */
  reconciliation_rule_variables?: (ReconciliationRuleVariable)[];
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information?: string | null;
  /** The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field. */
  statement_descriptor?: string | null;
  type?: ExpectedPaymentType;
};

/** One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire. */
export type ExpectedPaymentType = "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin" | null;

export type ExpectedPaymentUpdateRequest = {
  /** The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_lower_bound?: number | null;
  /** The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_reconciled?: number | null;
  /** One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount. */
  amount_reconciled_direction?: "credit" | "debit" | null;
  /** The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_unreconciled?: number | null;
  /** One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount. */
  amount_unreconciled_direction?: "credit" | "debit" | null;
  /** The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_upper_bound?: number | null;
  /** The ID of the counterparty you expect for this payment. */
  counterparty_id?: string | null;
  currency?: Currency | null;
  /** The earliest date the payment may come in. Format: yyyy-mm-dd */
  date_lower_bound?: string | null;
  /** The latest date the payment may come in. Format: yyyy-mm-dd */
  date_upper_bound?: string | null;
  /** An optional description for internal use. */
  description?: string | null;
  /** One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit. */
  direction?: "credit" | "debit" | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The ID of the Internal Account for the expected payment. */
  internal_account_id?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The reconciliation filters you have for this payment. */
  reconciliation_filters?: { [key: string]: unknown } | null;
  /** The reconciliation groups you have for this payment. */
  reconciliation_groups?: { [key: string]: unknown } | null;
  /** An array of reconciliation rule variables for this payment. */
  reconciliation_rule_variables?: (ReconciliationRuleVariable)[];
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information?: string | null;
  /** The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field. */
  statement_descriptor?: string | null;
  /** The Expected Payment's status can be updated from partially_reconciled to reconciled. */
  status?: "reconciled" | null;
  type?: ExpectedPaymentType;
};

export type ExternalAccount = {
  account_details: (AccountDetail)[];
  account_type: ExternalAccountType;
  card_id: string | null;
  contact_details: (ContactDetail)[];
  counterparty_id: string | null;
  created_at: string;
  discarded_at: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  id: string;
  /** If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here. */
  ledger_account_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** A nickname for the external account. This is only for internal usage and won't affect any payments */
  name: string | null;
  object: string;
  /** The address associated with the owner or `null`. */
  party_address: Address;
  /** The legal name of the entity which owns the account. */
  party_name: string;
  /** Either `individual` or `business`. */
  party_type: "business" | "individual" | null;
  routing_details: (RoutingDetail)[];
  updated_at: string;
  verification_source: "ach_prenote" | "microdeposits" | "plaid" | null;
  verification_status: "pending_verification" | "unverified" | "verified";
};

export type ExternalAccountCompleteVerificationRequest = {
  amounts?: (number)[];
};

export type ExternalAccountCreateRequest = {
  account_details?: ({ account_number: string; account_number_type?: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address" })[];
  account_type?: ExternalAccountType;
  contact_details?: (ContactDetailCreateRequest)[];
  counterparty_id: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details. */
  ledger_account?: LedgerAccountCreateRequest;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** A nickname for the external account. This is only for internal usage and won't affect any payments */
  name?: string | null;
  /** Required if receiving wire payments. */
  party_address?: AddressRequest;
  party_identifier?: string;
  /** If this value isn't provided, it will be inherited from the counterparty's name. */
  party_name?: string;
  /** Either `individual` or `business`. */
  party_type?: "business" | "individual" | null;
  /** If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field. */
  plaid_processor_token?: string;
  routing_details?: ({ payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin"; routing_number: string; routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "my_branch_code" | "mx_bank_identifier" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code" })[];
};

/** Can be `checking`, `savings` or `other`. */
export type ExternalAccountType = "cash" | "checking" | "general_ledger" | "hosted_wallet" | "loan" | "non_resident" | "other" | "overdraft" | "savings" | "self_hosted_wallet";

export type ExternalAccountUpdateRequest = {
  account_type?: ExternalAccountType;
  counterparty_id?: string | null;
  /** Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value. */
  metadata?: { [key: string]: string | undefined };
  /** A nickname for the external account. This is only for internal usage and won't affect any payments */
  name?: string | null;
  party_address?: AddressRequest | null;
  /** If this value isn't provided, it will be inherited from the counterparty's name. */
  party_name?: string;
  /** Either `individual` or `business`. */
  party_type?: "business" | "individual" | null;
};

export type ExternalAccountVerificationAttempt = {
  created_at: string;
  /** The ID of the external account. */
  external_account_id: string;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** The ID of the internal account where the micro-deposits originate from. */
  originating_account_id: string;
  /** The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`. */
  payment_type: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
  /** The priority of the payment. Can be `normal` or `high`. */
  priority: "high" | "normal" | null;
  /** The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`. */
  status: "cancelled" | "failed" | "pending_verification" | "verified";
  updated_at: string;
};

export type ExternalAccountVerifyRequest = {
  /** Defaults to the currency of the originating account. */
  currency?: Currency;
  /** A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach) */
  fallback_type?: "ach";
  /** The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled. */
  originating_account_id: string;
  /** Can be `ach`, `eft`, or `rtp`. */
  payment_type: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
  /** Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`. */
  priority?: "high" | "normal";
};

export type ForeignExchangeRate = {
  /** Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount. */
  base_amount: number;
  /** Currency to convert, often called the "sell" currency. */
  base_currency: Currency;
  /** The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`). */
  exponent: number;
  /** A string representation of the rate. */
  rate_string: string;
  /** Amount in the lowest denomination of the `target_currency`, often called the "buy" amount. */
  target_amount: number;
  /** Currency to convert the `base_currency` to, often called the "buy" currency. */
  target_currency: Currency;
  /** The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`). */
  value: number;
};

export type Hold = {
  created_at: string;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode?: boolean;
  /** Additional metadata for the hold */
  metadata?: { [key: string]: string | undefined } | null;
  /** The type of object */
  object: "hold";
  /** The reason for the hold */
  reason?: string | null;
  /** The resolution of the hold */
  resolution?: string | null;
  /** When the hold was resolved */
  resolved_at?: string | null;
  /** The status of the hold */
  status: "active" | "resolved";
  /** The ID of the target being held */
  target_id: string;
  /** The type of target being held */
  target_type: "payment_order";
  updated_at: string;
};

export type IdentificationCreateRequest = {
  /** A list of documents to attach to the identification. */
  documents?: ({ document_type: "articles_of_incorporation" | "certificate_of_good_standing" | "ein_letter" | "generic" | "identification_back" | "identification_front" | "proof_of_address"; file_data: string; filename?: string })[];
  /** The date when the Identification is no longer considered valid by the issuing authority. */
  expiration_date?: string | null;
  /** The ID number of identification document. */
  id_number: string;
  /** The type of ID number. */
  id_type: "ad_nrt" | "ae_eid" | "ae_trn" | "ag_tin" | "ai_tin" | "al_nid" | "al_nipt" | "am_tin" | "ao_nif" | "ar_cuil" | "ar_cuit" | "at_atin" | "at_vat" | "au_abn" | "au_tfn" | "aw_tin" | "az_pin" | "bb_tin" | "bd_tin" | "be_ent" | "be_nrn" | "bf_ifu" | "bg_egn" | "bh_cpr" | "bh_vat" | "bj_ifu" | "bo_nit" | "br_cnpj" | "br_cpf" | "bs_tin" | "bt_bin" | "bw_tin" | "bz_tin" | "ca_bn" | "ca_sin" | "ch_ahv" | "ch_uid" | "ci_ncc" | "cl_run" | "cl_rut" | "cm_niu" | "co_cedulas" | "co_nit" | "cr_cpf" | "cw_crib" | "cy_tin" | "cz_ico" | "cz_rc" | "de_stid" | "de_stnr" | "de_vat" | "dk_cpr" | "dk_cvr" | "dm_tin" | "do_cedula" | "do_rnc" | "drivers_license" | "ec_ruc" | "ee_ik" | "ee_rk" | "es_nie" | "es_nif" | "fi_hetu" | "fi_ytj" | "fj_tin" | "fo_ptal" | "fr_nif" | "fr_siren" | "fr_vat" | "gb_nino" | "gb_utr" | "gb_vat" | "gd_tin" | "ge_ic" | "ge_pn" | "ge_tin" | "generic_international" | "gg_sin" | "gh_pin" | "gh_tin" | "gi_trn" | "gl_cpr" | "gl_ger" | "gm_tin" | "gr_vat" | "gt_nit" | "hk_brn" | "hk_hkid" | "hn_id" | "hn_rtn" | "hr_oib" | "hu_adj" | "hu_anum" | "id_nik" | "id_npwp" | "ie_pps" | "ie_trn" | "il_cn" | "il_pin" | "im_trn" | "in_lei" | "is_knt" | "it_cf" | "it_piva" | "je_ssn" | "je_tin" | "jm_trn" | "jo_tin" | "jp_hb" | "jp_mn" | "ke_pin" | "kg_pin" | "kn_tin" | "kr_brn" | "kr_crn" | "kr_rrn" | "kw_cid" | "kz_bin" | "kz_iin" | "la_tin" | "lc_tin" | "li_peid" | "lk_tin" | "ls_tin" | "lt_ak" | "lt_jak" | "lu_mtc" | "lu_vat" | "lv_pk" | "lv_rn" | "md_idnp" | "me_jmbg" | "me_pib" | "mg_nif" | "mh_ssn" | "mo_bir" | "mo_tin_b" | "mo_tin_i" | "mr_nif" | "mt_tin" | "mt_vat" | "mu_tan" | "mw_tpin" | "mx_curp" | "mx_ine" | "mx_rfc" | "my_npc" | "my_nric" | "my_tin_b" | "mz_nuit" | "na_tin" | "national_id" | "nl_bsn" | "nl_btw" | "nl_rsin" | "no_fdn" | "no_mva" | "no_orgnr" | "nr_tin" | "nz_ird" | "om_cid" | "pa_cedula" | "pa_ruc" | "passport" | "pe_ruc" | "pg_tin" | "ph_tin" | "pl_nip" | "pl_pesel" | "pt_nif" | "py_ruc" | "qa_qid" | "qa_tin" | "ro_cnp" | "ro_cui" | "rw_tin" | "sa_tin" | "sa_vat" | "se_orgnr" | "se_pnmr" | "sg_fin" | "sg_nric" | "sg_uen" | "si_dav" | "si_tin" | "sk_ico" | "sk_rc" | "sl_tin" | "sm_ssi" | "sz_tin" | "tg_nif" | "th_jid" | "th_pin" | "tj_inn" | "to_tin" | "tr_tckn" | "tt_bir" | "tw_nric" | "tw_ubn" | "ug_tin" | "us_ein" | "us_itin" | "us_ssn" | "uy_rut" | "uz_inn" | "uz_pin" | "vn_tin" | "za_trn" | "za_vat" | "zm_tpin";
  /** The ISO 3166-1 alpha-2 country code of the country that issued the identification */
  issuing_country?: string | null;
  /** The region in which the identifcation was issued. */
  issuing_region?: string | null;
};

export type InternalAccount = {
  /** An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them. */
  account_capabilities: (AccountCapability)[];
  /** An array of account detail objects. */
  account_details: (AccountDetail)[];
  /** Can be checking, savings or other. */
  account_type: "cash" | "checking" | "general_ledger" | "hosted_wallet" | "loan" | "non_resident" | "other" | "overdraft" | "savings" | "self_hosted_wallet" | null;
  /** The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection. */
  allowed_ach_debit_company_ids: (string)[] | null;
  /** Specifies which financial institution the accounts belong to. */
  connection: Connection;
  /** If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here. */
  contra_ledger_account_id: string | null;
  /** The Counterparty associated to this account. */
  counterparty_id: string | null;
  created_at: string;
  /** The currency of the account. */
  currency: Currency;
  /** Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection. */
  debitable: boolean | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  id: string;
  /** If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here. */
  ledger_account_id: string | null;
  /** The Legal Entity associated to this account. */
  legal_entity_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** A nickname for the account. */
  name: string | null;
  object: string;
  /** The parent InternalAccount of this account. */
  parent_account_id: string | null;
  /** The address associated with the owner or null. */
  party_address: Address;
  /** The legal name of the entity which owns the account. */
  party_name: string;
  /** Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists. */
  party_type: "business" | "individual" | null;
  /** An array of routing detail objects. */
  routing_details: (RoutingDetail)[];
  /** The internal account status. */
  status: "active" | "closed" | "pending_activation" | "pending_closure" | "suspended" | null;
  /** The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections. */
  title: string;
  updated_at: string;
  /** The vendor ID associated with this account. */
  vendor_id: string | null;
};

export type InternalAccountCreateRequest = {
  /** An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them. */
  account_capabilities?: (AccountCapability)[];
  /** The account type, used to provision the appropriate account at the financial institution. */
  account_type?: "cash" | "checking" | "general_ledger" | "loan" | "non_resident" | "other" | "overdraft" | "savings";
  /** The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection. */
  allowed_ach_debit_company_ids?: (string)[] | null;
  /** The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists. */
  connection_id?: string;
  /** The Counterparty associated to this account. */
  counterparty_id?: string;
  /** The currency of the internal account. Supports fiat and stablecoin currencies. */
  currency: "USD" | "CAD" | "USDC" | "USDT" | "PYUSD" | "USDG";
  /** Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection. */
  debitable?: boolean | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The LegalEntity associated to this account. */
  legal_entity_id?: string;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The nickname of the account. */
  name: string;
  /** The parent internal account of this new account. */
  parent_account_id?: string;
  /** The address associated with the owner or null. */
  party_address?: { country: string; line1: string; line2?: string; locality: string; postal_code: string; region: string };
  /** The legal name of the entity which owns the account. */
  party_name?: string | null;
  /** Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists. */
  party_type?: "individual" | "business" | null;
  /** An array of account number types requested for provisioning. */
  requested_account_number_types?: ("arbitrum_address" | "avalanche_address" | "base_address" | "ethereum_address" | "polygon_address" | "solana_address")[];
  /** The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program. */
  title?: string | null;
  /** A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection. */
  vendor_attributes?: { [key: string]: string | undefined };
};

export type InternalAccountUpdateRequest = {
  /** The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection. */
  allowed_ach_debit_company_ids?: (string)[] | null;
  /** The Contra Ledger Account associated to this account. */
  contra_ledger_account_id?: string;
  /** The Counterparty associated to this account. */
  counterparty_id?: string;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The Ledger Account associated to this account. */
  ledger_account_id?: string;
  /** Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value. */
  metadata?: { [key: string]: string | undefined };
  /** The nickname for the internal account. */
  name?: string;
  /** The parent internal account for this account. */
  parent_account_id?: string;
  /** The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate. */
  party_address?: AddressRequest | null;
  /** Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists. */
  party_type?: "individual" | "business" | null;
  /** Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously. */
  status?: "pending_closure";
};

export type Ledger = {
  created_at: string;
  /** An optional free-form description for internal use. */
  description: string | null;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** The name of the ledger. */
  name: string;
  object: string;
  updated_at: string;
  [key: string]: unknown;
};

export type LedgerAccount = {
  /** The pending, posted, and available balances for this ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. */
  balances: LedgerBalancesWithEffectiveAt;
  created_at: string;
  /** The description of the ledger account. */
  description: string | null;
  discarded_at: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  id: string;
  /** The id of the ledger that this account belongs to. */
  ledger_id: string;
  /** If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id: string | null;
  /** If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account. */
  ledgerable_type: "external_account" | "internal_account" | "virtual_account" | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Lock version of the ledger account. */
  lock_version: number;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** The name of the ledger account. */
  name: string;
  /** The normal balance of the ledger account. */
  normal_balance: "credit" | "debit";
  object: string;
  updated_at: string;
};

export type LedgerAccountCreateRequest = {
  /** The currency of the ledger account. */
  currency: string;
  /** The currency exponent of the ledger account. */
  currency_exponent?: number | null;
  /** The description of the ledger account. */
  description?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** The array of ledger account category ids that this ledger account should be a child of. */
  ledger_account_category_ids?: (string)[];
  /** The id of the ledger that this account belongs to. */
  ledger_id: string;
  /** If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id?: string;
  /** If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account. */
  ledgerable_type?: "external_account" | "internal_account" | "virtual_account";
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The name of the ledger account. */
  name: string;
  /** The normal balance of the ledger account. */
  normal_balance: "credit" | "debit";
};

export type LedgerAccountUpdateRequest = {
  /** The description of the ledger account. */
  description?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The name of the ledger account. */
  name?: string;
};

export type LedgerBalance = {
  amount: number;
  amount_string: string;
  credits: number;
  credits_string: string;
  /** The currency of the ledger account. */
  currency: string;
  /** The currency exponent of the ledger account. */
  currency_exponent: number;
  debits: number;
  debits_string: string;
};

export type LedgerBalances = {
  /** The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits. */
  available_balance: LedgerBalance;
  /** The pending_balance is the sum of all pending and posted entries. */
  pending_balance: LedgerBalance;
  /** The posted_balance is the sum of all posted entries. */
  posted_balance: LedgerBalance;
};

export type LedgerBalancesWithEffectiveAt = {
  /** The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits. */
  available_balance: LedgerBalance;
  /** The inclusive lower bound of the effective_at timestamp for the returned balances. */
  effective_at_lower_bound: string | null;
  /** The exclusive upper bound of the effective_at timestamp for the returned balances. */
  effective_at_upper_bound: string | null;
  /** The pending_balance is the sum of all pending and posted entries. */
  pending_balance: LedgerBalance;
  /** The posted_balance is the sum of all posted entries. */
  posted_balance: LedgerBalance;
};

export type LedgerCreateRequest = {
  /** An optional free-form description for internal use. */
  description?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The name of the ledger. */
  name: string;
};

export type LedgerEntry = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits. */
  amount: number;
  /** The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string: string;
  created_at: string;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  discarded_at: string | null;
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at: string;
  id: string;
  /** The currency of the ledger account. */
  ledger_account_currency: string;
  /** The currency exponent of the ledger account. */
  ledger_account_currency_exponent: number;
  /** The ledger account that this ledger entry is associated with. */
  ledger_account_id: string;
  /** Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details. */
  ledger_account_lock_version: number | null;
  /** The ledger transaction that this ledger entry is associated with. */
  ledger_transaction_id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details. */
  resulting_ledger_account_balances: LedgerBalances | null;
  /** Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`. */
  status: "archived" | "pending" | "posted";
  updated_at: string;
};

/** At least one of "amount" or "amount_string" is required. */
export type LedgerEntryCreateRequest = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits. */
  amount?: number;
  /** The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string?: string;
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  available_balance_amount?: { [key: string]: number | undefined } | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at?: string;
  /** The ledger account that this ledger entry is associated with. */
  ledger_account_id: string;
  /** Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details. */
  lock_version?: number | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  pending_balance_amount?: { [key: string]: number | undefined } | null;
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  posted_balance_amount?: { [key: string]: number | undefined } | null;
  /** If true, response will include the balance of the associated ledger account for the entry. */
  show_resulting_ledger_account_balances?: boolean | null;
};

export type LedgerEntryOfTransactionVersion = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits. */
  amount: number;
  /** The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string: string;
  created_at: string;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at: string;
  id: string;
  /** The currency of the ledger account. */
  ledger_account_currency: string;
  /** The currency exponent of the ledger account. */
  ledger_account_currency_exponent: number;
  /** The ledger account that this ledger entry is associated with. */
  ledger_account_id: string;
  /** Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details. */
  ledger_account_lock_version: number | null;
  /** The ledger transaction that this ledger entry is associated with. */
  ledger_transaction_id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details. */
  resulting_ledger_account_balances: LedgerBalances | null;
  /** Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`. */
  status: "archived" | "pending" | "posted";
};

/** At least one of "amount" or "amount_string" is required. */
export type LedgerEntryPartialPostCreateRequest = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits. */
  amount?: number;
  /** The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string?: string;
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  available_balance_amount?: { [key: string]: number | undefined } | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** The ledger account that this ledger entry is associated with. */
  ledger_account_id: string;
  /** Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details. */
  lock_version?: number | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  pending_balance_amount?: { [key: string]: number | undefined } | null;
  /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422. */
  posted_balance_amount?: { [key: string]: number | undefined } | null;
  /** If true, response will include the balance of the associated ledger account for the entry. */
  show_resulting_ledger_account_balances?: boolean | null;
};

export type LedgerTransaction = {
  /** System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null. */
  archived_reason: string | null;
  created_at: string;
  /** An optional description for internal use. */
  description: string | null;
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at: string;
  /** The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes. */
  effective_date: string;
  /** A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger. */
  external_id: string | null;
  id: string;
  /** An array of ledger entry objects. */
  ledger_entries: (LedgerEntry)[];
  /** The ID of the ledger this ledger transaction belongs to. */
  ledger_id: string;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id: string | null;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal. */
  ledgerable_type: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal" | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The ID of the ledger transaction that this ledger transaction partially posts. */
  partially_posts_ledger_transaction_id: string | null;
  /** The time on which the ledger transaction posted. This is null if the ledger transaction is pending. */
  posted_at: string | null;
  /** The ID of the ledger transaction that reversed this ledger transaction. */
  reversed_by_ledger_transaction_id: string | null;
  /** The ID of the original ledger transaction that this ledger transaction reverses. */
  reverses_ledger_transaction_id: string | null;
  /** To post a ledger transaction at creation, use `posted`. */
  status: "archived" | "pending" | "posted";
  updated_at: string;
};

export type LedgerTransactionCreateRequest = {
  /** An optional description for internal use. */
  description?: string | null;
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at?: string;
  /** The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes. */
  effective_date?: string;
  /** A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger. */
  external_id?: string;
  /** An array of ledger entry objects. */
  ledger_entries: (LedgerEntryCreateRequest)[];
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id?: string;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal. */
  ledgerable_type?: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal";
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** To post a ledger transaction at creation, use `posted`. */
  status?: "archived" | "pending" | "posted";
};

export type LedgerTransactionPartialPostCreateRequest = {
  /** An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed. */
  description?: string;
  /** The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes. */
  effective_at?: string;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry. */
  posted_ledger_entries: (LedgerEntryPartialPostCreateRequest)[];
};

export type LedgerTransactionReversalCreateRequest = {
  /** An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed. */
  description?: string;
  /** The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided. */
  effective_at?: string | null;
  /** Must be unique within the ledger. */
  external_id?: string;
  /** Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal. */
  ledgerable_id?: string;
  /** Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal. */
  ledgerable_type?: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal";
  /** Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** Status of the reversal ledger transaction. It defaults to `posted` if not provided. */
  status?: "archived" | "pending" | "posted";
};

export type LedgerTransactionUpdateRequest = {
  /** An optional description for internal use. */
  description?: string | null;
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at?: string;
  /** A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger. */
  external_id?: string | null;
  /** An array of ledger entry objects. */
  ledger_entries?: (LedgerEntryCreateRequest)[];
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id?: string;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal. */
  ledgerable_type?: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal";
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** To post a ledger transaction at creation, use `posted`. */
  status?: "archived" | "pending" | "posted";
};

export type LedgerTransactionVersion = {
  /** System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null. */
  archived_reason: string | null;
  created_at: string;
  /** An optional description for internal use. */
  description: string | null;
  /** The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes. */
  effective_at: string;
  /** The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes. */
  effective_date: string;
  /** A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger. */
  external_id: string | null;
  id: string;
  /** An array of ledger entry objects. */
  ledger_entries: (LedgerEntryOfTransactionVersion)[];
  /** The ID of the ledger this ledger transaction belongs to. */
  ledger_id: string;
  /** The ID of the ledger transaction */
  ledger_transaction_id: string;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null. */
  ledgerable_id: string | null;
  /** If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal. */
  ledgerable_type: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal" | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The ID of the ledger transaction that this ledger transaction partially posts. */
  partially_posts_ledger_transaction_id: string | null;
  /** The time on which the ledger transaction posted. This is null if the ledger transaction is pending. */
  posted_at: string | null;
  /** The ID of the ledger transaction that reversed this ledger transaction. */
  reversed_by_ledger_transaction_id: string | null;
  /** The ID of the original ledger transaction. that this ledger transaction reverses. */
  reverses_ledger_transaction_id: string | null;
  /** One of `pending`, `posted`, or `archived`. */
  status: "archived" | "pending" | "posted";
  /** Version number of the ledger transaction. */
  version: number;
};

export type LedgerUpdateRequest = {
  /** An optional free-form description for internal use. */
  description?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The name of the ledger. */
  name?: string;
};

export type LegalEntityAddressCreateRequest = {
  /** The types of this address. */
  address_types?: ("business" | "business_physical" | "business_registered" | "mailing" | "other" | "po_box" | "residential")[];
  /** Country code conforms to [ISO 3166-1 alpha-2] */
  country: string | null;
  line1: string | null;
  line2?: string | null;
  /** Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco). */
  locality: string | null;
  /** The postal code of the address. */
  postal_code?: string | null;
  /** Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types. */
  primary?: boolean | null;
  /** Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted. */
  region?: string | null;
};

export type LegalEntityAssociationInlineCreateRequest = {
  /** The child legal entity. */
  child_legal_entity?: ChildLegalEntityCreate;
  /** The ID of the child legal entity. */
  child_legal_entity_id?: string;
  /** The child entity's ownership percentage iff they are a beneficial owner. */
  ownership_percentage?: number | null;
  relationship_types: ("authorized_signer" | "beneficial_owner" | "control_person")[];
  /** The job title of the child entity at the parent entity. */
  title?: string | null;
};

export type LegalEntityBankSetting = {
  /** The percentage of backup withholding to apply to the legal entity. */
  backup_withholding_percentage: number | null;
  created_at: string;
  discarded_at: string | null;
  /** Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding. */
  enable_backup_withholding: boolean | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** Cross River Bank specific setting to opt out of privacy policy. */
  privacy_opt_out: boolean | null;
  /** It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company. */
  regulation_o: boolean | null;
  updated_at: string;
};

export type LegalEntityCreateRequest = {
  /** A list of addresses for the entity. */
  addresses?: (LegalEntityAddressCreateRequest)[];
  bank_settings?: LegalEntityBankSetting | null;
  /** A description of the business. */
  business_description?: string | null;
  /** Legal designation associated with the business. */
  business_designation?: "exempt_financial_institution" | "non_operating_business" | null;
  /** The business's legal business name. */
  business_name?: string | null;
  /** The country of citizenship for an individual. */
  citizenship_country?: string | null;
  compliance_details?: { [key: string]: unknown } | null;
  /** The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity. */
  connection_id?: string | null;
  /** The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US). */
  country_of_incorporation?: string | null;
  /** A business's formation date (YYYY-MM-DD). */
  date_formed?: string | null;
  /** An individual's date of birth (YYYY-MM-DD). */
  date_of_birth?: string | null;
  /** A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address). */
  documents?: ({ document_type: "articles_of_incorporation" | "certificate_of_good_standing" | "ein_letter" | "generic" | "identification_back" | "identification_front" | "proof_of_address"; file_data: string; filename?: string })[];
  doing_business_as_names?: (string)[];
  /** The entity's primary email. */
  email?: string | null;
  /** Monthly expected transaction volume in USD. */
  expected_activity_volume?: number | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** An individual's first name. */
  first_name?: string | null;
  /** A list of identifications for the legal entity. */
  identifications?: (IdentificationCreateRequest)[];
  /** A list of industry classifications for the legal entity. */
  industry_classifications?: (LegalEntityIndustryClassification)[];
  /** A description of the intended use of the legal entity. */
  intended_use?: string | null;
  /** An individual's last name. */
  last_name?: string | null;
  /** The legal entity associations and its child legal entities. */
  legal_entity_associations?: (LegalEntityAssociationInlineCreateRequest)[] | null;
  /** The type of legal entity. */
  legal_entity_type: "business" | "individual";
  /** The business's legal structure. */
  legal_structure?: "corporation" | "llc" | "non_profit" | "partnership" | "sole_proprietorship" | "trust" | null;
  /** ISO 10383 market identifier code. */
  listed_exchange?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** An individual's middle name. */
  middle_name?: string | null;
  /** A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]). */
  operating_jurisdictions?: (string)[];
  phone_numbers?: ({ phone_number?: string })[];
  /** Whether the individual is a politically exposed person. */
  politically_exposed_person?: boolean | null;
  /** An individual's preferred name. */
  preferred_name?: string | null;
  /** An individual's prefix. */
  prefix?: string | null;
  /** A list of the entity's primary social media URLs. */
  primary_social_media_sites?: (string)[];
  /** Array of regulatory bodies overseeing this institution. */
  regulators?: (LegalEntityRegulator)[] | null;
  /** The risk rating of the legal entity. One of low, medium, high. */
  risk_rating?: "low" | "medium" | "high" | null;
  /** The UUID of the parent legal entity in the service provider tree. */
  service_provider_legal_entity_id?: string | null;
  /** Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status. */
  status?: "draft";
  /** An individual's suffix. */
  suffix?: string | null;
  /** Acceptance of terms of use by the legal entity. */
  terms_of_use?: { accepted_at?: string; ip_address?: string } | null;
  /** Deprecated. Use `third_party_verifications` instead. */
  third_party_verification?: ThirdPartyVerification | null;
  /** A list of third-party verifications run by external vendors. */
  third_party_verifications?: (ThirdPartyVerification)[];
  /** Stock ticker symbol for publicly traded companies. */
  ticker_symbol?: string | null;
  wealth_and_employment_details?: LegalEntityWealthEmploymentDetail | null;
  /** The entity's primary website URL. */
  website?: string | null;
};

export type LegalEntityIndustryClassification = {
  /** The industry classification codes for the legal entity. */
  classification_codes: (string)[];
  /** The classification system of the classification codes. */
  classification_type: "anzsic" | "bics" | "gics" | "hsics" | "icb" | "isic" | "mgecs" | "nace" | "naics" | "rbics" | "sic" | "sni" | "trbc" | "uksic" | "unspsc";
  created_at: string;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  updated_at: string;
};

export type LegalEntityRegulator = {
  /** The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB"). */
  jurisdiction: string;
  /** Full name of the regulatory body. */
  name: string;
  /** Registration or identification number with the regulator. */
  registration_number: string;
};

export type LegalEntityWealthEmploymentDetail = {
  /** The annual income of the individual in USD. */
  annual_income: number | null;
  created_at: string;
  discarded_at: string | null;
  /** The country in which the employer is located. */
  employer_country: string | null;
  /** The name of the employer. */
  employer_name: string | null;
  /** The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA). */
  employer_state: string | null;
  /** The employment status of the individual. */
  employment_status: "employed" | "retired" | "self_employed" | "student" | "unemployed" | null;
  id: string;
  /** The country in which the individual's income is earned. */
  income_country: string | null;
  /** The source of the individual's income. */
  income_source: "family_support" | "government_benefits" | "inheritance" | "investments" | "rental_income" | "retirement" | "salary" | "self_employed" | null;
  /** The state in which the individual's income is earned. */
  income_state: string | null;
  /** The industry of the individual. */
  industry: "accounting" | "agriculture" | "automotive" | "chemical_manufacturing" | "construction" | "educational_medical" | "food_service" | "finance" | "gasoline" | "health_stores" | "laundry" | "maintenance" | "manufacturing" | "merchant_wholesale" | "mining" | "performing_arts" | "professional_non_legal" | "public_administration" | "publishing" | "real_estate" | "recreation_gambling" | "religious_charity" | "rental_services" | "retail_clothing" | "retail_electronics" | "retail_food" | "retail_furnishing" | "retail_home" | "retail_non_store" | "retail_sporting" | "transportation" | "travel" | "utilities" | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** The occupation of the individual. */
  occupation: "consulting" | "executive" | "finance_accounting" | "food_services" | "government" | "healthcare" | "legal_services" | "manufacturing" | "other" | "sales" | "science_engineering" | "technology" | null;
  /** The source of the individual's funds. */
  source_of_funds: "alimony" | "annuity" | "business_owner" | "business_revenue" | "debt_financing" | "general_employee" | "government_benefits" | "homemaker" | "inheritance_gift" | "intercompany_loan" | "investment" | "investor_funding" | "legal_settlement" | "lottery" | "real_estate" | "retained_earnings_or_savings" | "retired" | "retirement" | "salary" | "sale_of_business_assets" | "sale_of_real_estate" | "self_employed" | "senior_executive" | "trust_income" | null;
  updated_at: string;
  /** The source of the individual's wealth. */
  wealth_source: "business_sale" | "family_support" | "government_benefits" | "inheritance" | "investments" | "other" | "rental_income" | "retirement" | "salary" | "self_employed" | null;
};

export type LineItemRequest = {
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  accounting_category_id?: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount: number;
  /** A free-form description of the line item. */
  description?: string | null;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
};

export type PaymentOrder = {
  accounting: Accounting;
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  accounting_category_id: string | null;
  /** The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected. */
  accounting_ledger_class_id: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000. */
  amount: number;
  /** The ID of the batch in which the payment order is included. Only populated after the payment order begins processing. */
  batch_id: string | null;
  /** The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options. */
  charge_bearer: "shared" | "sender" | "receiver" | null;
  /** If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`. */
  counterparty_id: string | null;
  created_at: string;
  /** Defaults to the currency of the originating account. */
  currency: Currency;
  /** If the payment order's status is `held`, this will include the hold object's data. */
  current_hold: Hold | null;
  /** If the payment order's status is `returned`, this will include the return object's data. */
  current_return: Return | null;
  /** An optional description for internal use. */
  description: string | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd. */
  effective_date: string;
  /** RFP payments require an expires_at. This value must be past the effective_date. */
  expires_at: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id: string | null;
  /** If present, indicates a specific foreign exchange contract number that has been generated by your financial institution. */
  foreign_exchange_contract: string | null;
  /** Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency. */
  foreign_exchange_indicator: "fixed_to_variable" | "variable_to_fixed" | null;
  /** Associated serialized foreign exchange rate information. */
  foreign_exchange_rate: ForeignExchangeRate | null;
  id: string;
  /** The ID of the ledger transaction linked to the payment order. */
  ledger_transaction_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page. */
  nsf_protected: boolean;
  object: string;
  /** The ID of one of your organization's internal accounts. */
  originating_account_id: string;
  originating_account_type: "internal_account" | "virtual_account";
  /** If present, this address will override the default originating party address used on the payment order. This works across all payment types. */
  originating_party_address: { country?: string | null; line1?: string | null; line2?: string | null; locality?: string | null; postal_code?: string | null; region?: string | null } | null;
  /** If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated. */
  originating_party_name: string | null;
  /** Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature. */
  originating_secondary_party_name: string | null;
  /** Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail. */
  priority: "high" | "normal";
  /** If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp. */
  process_after: string | null;
  /** For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment. */
  purpose: string | null;
  /** The receiving account. Can be an `external_account` or `internal_account`. */
  receiving_account: { account_details?: (AccountDetail)[]; account_type?: ExternalAccountType; card_id?: string | null; contact_details?: (ContactDetail)[]; created_at?: string; discarded_at?: string | null; external_id?: string | null; id?: string; ledger_account_id?: string | null; live_mode?: boolean; metadata?: { [key: string]: string | undefined }; name?: string | null; object?: string; party_address?: Address; party_name?: string; party_type?: "business" | "individual" | null; routing_details?: (RoutingDetail)[]; updated_at?: string; verification_source?: "ach_prenote" | "microdeposits" | "plaid" | null; verification_status?: "pending_verification" | "unverified" | "verified" } | InternalAccount | null;
  /** The receiving account ID. Can be an `external_account` or `internal_account`. */
  receiving_account_id: string;
  receiving_account_type: "internal_account" | "external_account";
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status: "unreconciled" | "tentatively_reconciled" | "reconciled";
  reference_numbers: (PaymentReference)[];
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information: string | null;
  /** Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used. */
  send_remittance_advice: boolean | null;
  /** An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters. */
  statement_descriptor: string | null;
  /** The current status of the payment order. */
  status: "approved" | "cancelled" | "completed" | "denied" | "failed" | "held" | "needs_approval" | "pending" | "processing" | "returned" | "reversed" | "sent" | "stopped";
  subtype: PaymentOrderSubtype;
  /** The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions. */
  transaction_ids: (string)[];
  type: PaymentOrderType;
  /** The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`. */
  ultimate_originating_account: VirtualAccount | InternalAccount | null;
  /** The ultimate originating account ID. Can be a `virtual_account` or `internal_account`. */
  ultimate_originating_account_id: string | null;
  ultimate_originating_account_type: "internal_account" | "virtual_account" | null;
  /** Identifier of the ultimate originator of the payment order. */
  ultimate_originating_party_identifier: string | null;
  /** Name of the ultimate originator of the payment order. */
  ultimate_originating_party_name: string | null;
  ultimate_receiving_party_identifier: string | null;
  ultimate_receiving_party_name: string | null;
  updated_at: string;
  /** Additional vendor specific fields for this payment. Data must be represented as key-value pairs. */
  vendor_attributes: { [key: string]: unknown } | null;
  /** This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form. */
  vendor_failure_reason: string | null;
};

export type PaymentOrderAsyncCreateRequest = {
  accounting?: Accounting;
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  accounting_category_id?: string | null;
  /** The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected. */
  accounting_ledger_class_id?: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000. */
  amount: number;
  /** The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options. */
  charge_bearer?: "shared" | "sender" | "receiver" | null;
  /** Defaults to the currency of the originating account. */
  currency?: Currency;
  /** An optional description for internal use. */
  description?: string | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd. */
  effective_date?: string;
  /** A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead. */
  end_to_end_id?: string | null;
  /** RFP payments require an expires_at. This value must be past the effective_date. */
  expires_at?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach) */
  fallback_type?: "ach";
  /** If present, indicates a specific foreign exchange contract number that has been generated by your financial institution. */
  foreign_exchange_contract?: string | null;
  /** Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency. */
  foreign_exchange_indicator?: "fixed_to_variable" | "variable_to_fixed" | null;
  /** Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order. */
  ledger_transaction?: LedgerTransactionCreateRequest;
  /** Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically. */
  ledger_transaction_id?: string;
  /** An array of line items that must sum up to the amount of the payment order. */
  line_items?: (LineItemRequest)[];
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page. */
  nsf_protected?: boolean;
  /** The ID of one of your organization's internal accounts. */
  originating_account_id: string;
  /** If present, this address will override the default originating party address used on the payment order. This works across all payment types. */
  originating_party_address?: { country?: string | null; line1?: string | null; line2?: string | null; locality?: string | null; postal_code?: string | null; region?: string | null } | null;
  /** If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated. */
  originating_party_name?: string | null;
  /** Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature. */
  originating_secondary_party_name?: string | null;
  /** Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail. */
  priority?: "high" | "normal";
  /** If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp. */
  process_after?: string | null;
  /** For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment. */
  purpose?: string | null;
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account?: { account_details?: ({ account_number: string; account_number_type?: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address" })[]; account_type?: ExternalAccountType; contact_details?: (ContactDetailCreateRequest)[]; external_id?: string | null; ledger_account?: LedgerAccountCreateRequest; metadata?: { [key: string]: string | undefined }; name?: string | null; party_address?: AddressRequest; party_identifier?: string; party_name?: string; party_type?: "business" | "individual" | null; plaid_processor_token?: string; routing_details?: ({ payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin"; routing_number: string; routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "my_branch_code" | "mx_bank_identifier" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code" })[] };
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account_id?: string;
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status?: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information?: string | null;
  /** Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used. */
  send_remittance_advice?: boolean | null;
  /** An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters. */
  statement_descriptor?: string | null;
  subtype?: PaymentOrderSubtype;
  /** A flag that determines whether a payment order should go through transaction monitoring. */
  transaction_monitoring_enabled?: boolean;
  type: PaymentOrderType;
  /** The ultimate originating account ID. Can be a `virtual_account` or `internal_account`. */
  ultimate_originating_account_id?: string;
  /** Address of the ultimate originator of the payment order. */
  ultimate_originating_party_address?: { country?: string; line1?: string; line2?: string; locality?: string; postal_code?: string; region?: string } | null;
  /** Identifier of the ultimate originator of the payment order. */
  ultimate_originating_party_identifier?: string | null;
  /** Name of the ultimate originator of the payment order. */
  ultimate_originating_party_name?: string | null;
  /** Identifier of the ultimate funds recipient. */
  ultimate_receiving_party_identifier?: string | null;
  /** Name of the ultimate funds recipient. */
  ultimate_receiving_party_name?: string | null;
  /** Additional vendor specific fields for this payment. Data must be represented as key-value pairs. */
  vendor_attributes?: { [key: string]: unknown };
};

export type PaymentOrderCreateRequest = {
  accounting?: Accounting;
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  accounting_category_id?: string | null;
  /** The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected. */
  accounting_ledger_class_id?: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000. */
  amount: number;
  /** The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options. */
  charge_bearer?: "shared" | "sender" | "receiver" | null;
  /** Defaults to the currency of the originating account. */
  currency?: Currency;
  /** An optional description for internal use. */
  description?: string | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction: "credit" | "debit";
  /** An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`. */
  documents?: (PaymentOrderDocumentCreateRequest)[];
  /** Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd. */
  effective_date?: string;
  /** A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead. */
  end_to_end_id?: string | null;
  /** RFP payments require an expires_at. This value must be past the effective_date. */
  expires_at?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach) */
  fallback_type?: "ach";
  /** If present, indicates a specific foreign exchange contract number that has been generated by your financial institution. */
  foreign_exchange_contract?: string | null;
  /** Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency. */
  foreign_exchange_indicator?: "fixed_to_variable" | "variable_to_fixed" | null;
  /** Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order. */
  ledger_transaction?: LedgerTransactionCreateRequest;
  /** Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically. */
  ledger_transaction_id?: string;
  /** An array of line items that must sum up to the amount of the payment order. */
  line_items?: (LineItemRequest)[];
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page. */
  nsf_protected?: boolean;
  /** The ID of one of your organization's internal accounts. */
  originating_account_id: string;
  /** If present, this address will override the default originating party address used on the payment order. This works across all payment types. */
  originating_party_address?: { country?: string | null; line1?: string | null; line2?: string | null; locality?: string | null; postal_code?: string | null; region?: string | null } | null;
  /** If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated. */
  originating_party_name?: string | null;
  /** Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature. */
  originating_secondary_party_name?: string | null;
  /** Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail. */
  priority?: "high" | "normal";
  /** If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp. */
  process_after?: string | null;
  /** For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment. */
  purpose?: string | null;
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account?: { account_details?: ({ account_number: string; account_number_type?: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address" })[]; account_type?: ExternalAccountType; contact_details?: (ContactDetailCreateRequest)[]; external_id?: string | null; ledger_account?: LedgerAccountCreateRequest; metadata?: { [key: string]: string | undefined }; name?: string | null; party_address?: AddressRequest; party_identifier?: string; party_name?: string; party_type?: "business" | "individual" | null; plaid_processor_token?: string; routing_details?: ({ payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin"; routing_number: string; routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "my_branch_code" | "mx_bank_identifier" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code" })[] };
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account_id?: string;
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status?: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information?: string | null;
  /** Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used. */
  send_remittance_advice?: boolean | null;
  /** An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters. */
  statement_descriptor?: string | null;
  subtype?: PaymentOrderSubtype;
  /** A flag that determines whether a payment order should go through transaction monitoring. */
  transaction_monitoring_enabled?: boolean;
  type: PaymentOrderType;
  /** The ultimate originating account ID. Can be a `virtual_account` or `internal_account`. */
  ultimate_originating_account_id?: string;
  /** Address of the ultimate originator of the payment order. */
  ultimate_originating_party_address?: { country?: string; line1?: string; line2?: string; locality?: string; postal_code?: string; region?: string } | null;
  /** Identifier of the ultimate originator of the payment order. */
  ultimate_originating_party_identifier?: string | null;
  /** Name of the ultimate originator of the payment order. */
  ultimate_originating_party_name?: string | null;
  /** Identifier of the ultimate funds recipient. */
  ultimate_receiving_party_identifier?: string | null;
  /** Name of the ultimate funds recipient. */
  ultimate_receiving_party_name?: string | null;
  /** Additional vendor specific fields for this payment. Data must be represented as key-value pairs. */
  vendor_attributes?: { [key: string]: unknown };
};

export type PaymentOrderDocumentCreateRequest = {
  /** A category given to the document, can be `null`. */
  document_type?: string;
  /** The unique identifier for the associated object. */
  documentable_id?: string;
  documentable_type?: "connection" | "counterparty" | "expected_payment" | "identification" | "incoming_payment_detail" | "internal_account" | "legal_entity" | "payment_order" | "return" | "transaction";
  file: string;
};

/** An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`. */
export type PaymentOrderSubtype = "0C" | "0N" | "0S" | "CCD" | "CIE" | "CTX" | "IAT" | "PPD" | "TEL" | "WEB" | "arbitrum" | "au_becs" | "avalanche" | "bacs" | "base" | "chats" | "digital" | "dk_nets" | "eft" | "ethereum" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "polygon" | "print" | "remote_deposit" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "solana" | "zengin" | null;

/** One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`. */
export type PaymentOrderType = "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";

export type PaymentOrderUpdateRequest = {
  accounting?: Accounting;
  /** The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected. */
  accounting_category_id?: string | null;
  /** The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected. */
  accounting_ledger_class_id?: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000. */
  amount?: number;
  /** The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options. */
  charge_bearer?: "shared" | "sender" | "receiver" | null;
  /** Required when receiving_account_id is passed the ID of an external account. */
  counterparty_id?: string | null;
  /** Defaults to the currency of the originating account. */
  currency?: Currency;
  /** An optional description for internal use. */
  description?: string | null;
  /** One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`. */
  direction?: "credit" | "debit";
  /** Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd. */
  effective_date?: string;
  /** A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead. */
  end_to_end_id?: string | null;
  /** RFP payments require an expires_at. This value must be past the effective_date. */
  expires_at?: string | null;
  /** An optional user-defined 180 character unique identifier. */
  external_id?: string | null;
  /** A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach) */
  fallback_type?: "ach";
  /** If present, indicates a specific foreign exchange contract number that has been generated by your financial institution. */
  foreign_exchange_contract?: string | null;
  /** Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency. */
  foreign_exchange_indicator?: "fixed_to_variable" | "variable_to_fixed" | null;
  /** An array of line items that must sum up to the amount of the payment order. */
  line_items?: (LineItemRequest)[];
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page. */
  nsf_protected?: boolean;
  /** The ID of one of your organization's internal accounts. */
  originating_account_id?: string;
  /** If present, this address will override the default originating party address used on the payment order. This works across all payment types. */
  originating_party_address?: { country?: string | null; line1?: string | null; line2?: string | null; locality?: string | null; postal_code?: string | null; region?: string | null } | null;
  /** If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated. */
  originating_party_name?: string | null;
  /** Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature. */
  originating_secondary_party_name?: string | null;
  /** Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail. */
  priority?: "high" | "normal";
  /** If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp. */
  process_after?: string | null;
  /** For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment. */
  purpose?: string | null;
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account?: { account_details?: ({ account_number: string; account_number_type?: "arbitrum_address" | "au_number" | "avalanche_address" | "base_address" | "card_token" | "clabe" | "ethereum_address" | "hk_number" | "iban" | "id_number" | "nz_number" | "other" | "polygon_address" | "sg_number" | "solana_address" })[]; account_type?: ExternalAccountType; contact_details?: (ContactDetailCreateRequest)[]; external_id?: string | null; ledger_account?: LedgerAccountCreateRequest; metadata?: { [key: string]: string | undefined }; name?: string | null; party_address?: AddressRequest; party_identifier?: string; party_name?: string; party_type?: "business" | "individual" | null; plaid_processor_token?: string; routing_details?: ({ payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin"; routing_number: string; routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "my_branch_code" | "mx_bank_identifier" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code" })[] };
  /** Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account. */
  receiving_account_id?: string;
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status?: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000. */
  remittance_information?: string | null;
  /** Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used. */
  send_remittance_advice?: boolean | null;
  /** An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters. */
  statement_descriptor?: string | null;
  /** To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`. */
  status?: "approved" | "cancelled" | "completed" | "denied" | "failed" | "held" | "needs_approval" | "pending" | "processing" | "returned" | "reversed" | "sent" | "stopped";
  subtype?: PaymentOrderSubtype;
  type?: PaymentOrderType;
  /** This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated. */
  ultimate_originating_party_identifier?: string | null;
  /** This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated. */
  ultimate_originating_party_name?: string | null;
  /** This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated. */
  ultimate_receiving_party_identifier?: string | null;
  /** This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated. */
  ultimate_receiving_party_name?: string | null;
};

export type PaymentReference = {
  created_at: string;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** The vendor reference number. */
  reference_number: string;
  /** The type of the reference number. Referring to the vendor payment id. */
  reference_number_type: "ach_original_trace_number" | "ach_trace_number" | "bankprov_payment_activity_date" | "bankprov_payment_id" | "blockchain_transaction_hash" | "blockchain_transaction_index" | "bnk_dev_prenotification_id" | "bnk_dev_transfer_id" | "bny_mellon_transaction_reference_number" | "bofa_end_to_end_id" | "bofa_neft_clearing_reference_number" | "bofa_transaction_id" | "check_number" | "chips_uid" | "citibank_reference_number" | "citibank_worldlink_clearing_system_reference_number" | "column_fx_quote_id" | "column_reversal_pair_transfer_id" | "column_transfer_id" | "cross_river_card_network" | "cross_river_card_trace_number" | "cross_river_core_transaction_id" | "cross_river_fed_batch_id" | "cross_river_payment_id" | "cross_river_retrieval_reference_id" | "cross_river_service_message" | "cross_river_transaction_id" | "currencycloud_conversion_id" | "currencycloud_payment_id" | "eft_trace_number" | "end_to_end_identification" | "evolve_core_batch" | "evolve_core_file_key" | "evolve_core_seq" | "evolve_transaction_id" | "fake_vendor_payment_id" | "fedwire_imad" | "fedwire_omad" | "first_republic_internal_id" | "goldman_sachs_collection_request_id" | "goldman_sachs_end_to_end_id" | "goldman_sachs_payment_request_id" | "goldman_sachs_request_id" | "goldman_sachs_unique_payment_id" | "instruction_identification" | "jpmc_ccn" | "jpmc_clearing_system_reference" | "jpmc_customer_reference_id" | "jpmc_end_to_end_id" | "jpmc_firm_root_id" | "jpmc_fx_trn_id" | "jpmc_p3_id" | "jpmc_payment_batch_id" | "jpmc_payment_information_id" | "jpmc_payment_returned_datetime" | "jpmc_transaction_reference_number" | "lob_check_id" | "other" | "partial_swift_mir" | "paxos_crypto_withdrawal_id" | "paxos_fiat_withdrawal_id" | "paxos_group_id" | "paxos_orchestration_id" | "paxos_transfer_id" | "pnc_clearing_reference" | "pnc_instruction_id" | "pnc_multipayment_id" | "pnc_payment_trace_id" | "pnc_request_for_payment_id" | "pnc_transaction_reference_number" | "rbc_wire_reference_id" | "return_identification" | "rtp_instruction_id" | "silvergate_payment_id" | "svb_end_to_end_id" | "svb_payment_id" | "swift_mir" | "swift_uetr" | "transaction_identification" | "turnkey_activity_id" | "turnkey_send_transaction_status_id" | "uetr" | "umb_product_partner_account_number" | "usbank_payment_application_reference_id" | "usbank_payment_id" | "usbank_pending_rtp_payment_id" | "usbank_posted_rtp_payment_id" | "wells_fargo_end_to_end_id" | "wells_fargo_payment_id" | "wells_fargo_trace_number" | "wells_fargo_uetr" | "western_alliance_payment_id" | "western_alliance_transaction_id" | "western_alliance_wire_confirmation_number";
  updated_at: string;
};

export type PingResponse = {
  ping: string;
};

export type ReconciliationRuleVariable = {
  /** The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_lower_bound: number;
  /** The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount_upper_bound: number;
  /** The ID of the counterparty you expect for this payment */
  counterparty_id?: string | null;
  /** Must conform to ISO 4217. Defaults to the currency of the internal account */
  currency?: Currency;
  /** A hash of custom identifiers for this payment */
  custom_identifiers?: { [key: string]: string | undefined } | null;
  /** The earliest date the payment may come in. Format is yyyy-mm-dd */
  date_lower_bound?: string | null;
  /** The latest date the payment may come in. Format is yyyy-mm-dd */
  date_upper_bound?: string | null;
  /** One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit. */
  direction: "credit" | "debit";
  /** The ID of the Internal Account for the expected payment */
  internal_account_id: string;
  /** One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire */
  type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin" | null;
};

export type Return = {
  /** Some returns may include additional information from the bank. In these cases, this string will be present. */
  additional_information?: string | null;
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount: number;
  /** The return code. For ACH returns, this is the required ACH return code. */
  code: "901" | "902" | "903" | "904" | "905" | "907" | "908" | "909" | "910" | "911" | "912" | "914" | "C01" | "C02" | "C03" | "C05" | "C06" | "C07" | "C08" | "C09" | "C13" | "C14" | "R01" | "R02" | "R03" | "R04" | "R05" | "R06" | "R07" | "R08" | "R09" | "R10" | "R11" | "R12" | "R13" | "R14" | "R15" | "R16" | "R17" | "R18" | "R19" | "R20" | "R21" | "R22" | "R23" | "R24" | "R25" | "R26" | "R27" | "R28" | "R29" | "R30" | "R31" | "R32" | "R33" | "R34" | "R35" | "R36" | "R37" | "R38" | "R39" | "R40" | "R41" | "R42" | "R43" | "R44" | "R45" | "R46" | "R47" | "R50" | "R51" | "R52" | "R53" | "R61" | "R62" | "R67" | "R68" | "R69" | "R70" | "R71" | "R72" | "R73" | "R74" | "R75" | "R76" | "R77" | "R80" | "R81" | "R82" | "R83" | "R84" | "R85" | "currencycloud" | null;
  /** Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment. */
  corrections: { account_number?: string | null; company_id?: string | null; company_name?: string | null; individual_identification_number?: string | null; routing_number?: string | null; transaction_code?: string | null } | null;
  created_at: string;
  /** Currency that this transaction is denominated in. */
  currency: Currency;
  /** If the return's status is `returned`, this will include the return object's data that is returning this return. */
  current_return: Return | null;
  /** The raw data from the return file that we get from the bank. */
  data?: { [key: string]: unknown } | null;
  /** If the return code is `R14` or `R15` this is the date the deceased counterparty passed away. */
  date_of_death: string | null;
  discarded_at: string | null;
  /** If an originating return failed to be processed by the bank, a description of the failure reason will be available. */
  failure_reason: string | null;
  id: string;
  /** The ID of the relevant Internal Account. */
  internal_account_id: string | null;
  /** The ID of the ledger transaction linked to the return. */
  ledger_transaction_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** Often the bank will provide an explanation for the return, which is a short human readable string. */
  reason: string | null;
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** An array of Payment Reference objects. */
  reference_numbers: (PaymentReference)[];
  /** The ID of the object being returned or `null`. */
  returnable_id: string | null;
  /** The type of object being returned or `null`. */
  returnable_type: "incoming_payment_detail" | "payment_order" | "return" | "reversal" | null;
  /** The role of the return, can be `originating` or `receiving`. */
  role: "originating" | "receiving";
  /** The current status of the return. */
  status: "cancelled" | "completed" | "failed" | "pending" | "processing" | "returned" | "sent";
  /** The ID of the relevant Transaction or `null`. */
  transaction_id: string | null;
  /** The ID of the relevant Transaction Line Item or `null`. */
  transaction_line_item_id: string | null;
  /** The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`. */
  type: "ach" | "ach_noc" | "au_becs" | "bacs" | "book" | "check" | "cross_border" | "eft" | "gb_fps" | "manual" | "neft" | "nz_becs" | "rtp" | "sepa" | "stablecoin" | "wire" | "zengin";
  updated_at: string;
};

export type ReturnCreateRequest = {
  /** Some returns may include additional information from the bank. In these cases, this string will be present. */
  additional_information?: string | null;
  /** The return code. For ACH returns, this is the required ACH return code. */
  code?: "901" | "902" | "903" | "904" | "905" | "907" | "908" | "909" | "910" | "911" | "912" | "914" | "C01" | "C02" | "C03" | "C05" | "C06" | "C07" | "C08" | "C09" | "C13" | "C14" | "R01" | "R02" | "R03" | "R04" | "R05" | "R06" | "R07" | "R08" | "R09" | "R10" | "R11" | "R12" | "R13" | "R14" | "R15" | "R16" | "R17" | "R18" | "R19" | "R20" | "R21" | "R22" | "R23" | "R24" | "R25" | "R26" | "R27" | "R28" | "R29" | "R30" | "R31" | "R32" | "R33" | "R34" | "R35" | "R36" | "R37" | "R38" | "R39" | "R40" | "R41" | "R42" | "R43" | "R44" | "R45" | "R46" | "R47" | "R50" | "R51" | "R52" | "R53" | "R61" | "R62" | "R67" | "R68" | "R69" | "R70" | "R71" | "R72" | "R73" | "R74" | "R75" | "R76" | "R77" | "R80" | "R81" | "R82" | "R83" | "R84" | "R85" | "currencycloud" | null;
  /** Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment. */
  corrections?: { account_number?: string | null; company_id?: string | null; company_name?: string | null; individual_identification_number?: string | null; routing_number?: string | null; transaction_code?: string | null } | null;
  /** The raw data from the return file that we get from the bank. */
  data?: { [key: string]: unknown } | null;
  /** If the return code is `R14` or `R15` this is the date the deceased counterparty passed away. */
  date_of_death?: string | null;
  /** Specifies a ledger transaction object that will be created with the return. If the ledger transaction cannot be created, then the return creation will fail. The resulting ledger transaction will mirror the status of the return. */
  ledger_transaction?: LedgerTransactionCreateRequest;
  /** An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.” */
  reason?: string | null;
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status?: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** The ID of the object being returned or `null`. */
  returnable_id: string | null;
  /** The type of object being returned. Currently, this may only be incoming_payment_detail. */
  returnable_type: "incoming_payment_detail";
};

export type Reversal = {
  created_at: string;
  id: string;
  /** The ID of the relevant Internal Account. */
  internal_account_id: string | null;
  /** The ID of the ledger transaction linked to the reversal. */
  ledger_transaction_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** The ID of the relevant Payment Order. */
  payment_order_id: string | null;
  /** The reason for the reversal. */
  reason: "duplicate" | "incorrect_amount" | "incorrect_receiving_account" | "date_earlier_than_intended" | "date_later_than_intended";
  /** One of `unreconciled`, `tentatively_reconciled` or `reconciled`. */
  reconciliation_status: "unreconciled" | "tentatively_reconciled" | "reconciled";
  /** The current status of the reversal. */
  status: "cancelled" | "completed" | "failed" | "pending" | "processing" | "returned" | "sent";
  transaction_ids: (string | null)[];
  updated_at: string;
};

export type ReversalCreateRequest = {
  /** Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal. */
  ledger_transaction?: LedgerTransactionCreateRequest;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`. */
  reason: "duplicate" | "incorrect_amount" | "incorrect_receiving_account" | "date_earlier_than_intended" | "date_later_than_intended";
};

export type RoutingDetail = {
  bank_address: Address;
  /** The name of the bank. */
  bank_name: string;
  created_at: string;
  discarded_at: string | null;
  id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  object: string;
  /** If the routing detail is to be used for a specific payment type this field will be populated, otherwise null. */
  payment_type: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin" | null;
  /** The routing number of the bank. */
  routing_number: string;
  /** The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. */
  routing_number_type: "aba" | "au_bsb" | "br_codigo" | "ca_cpa" | "chips" | "cnaps" | "dk_interbank_clearing_code" | "gb_sort_code" | "hk_interbank_clearing_code" | "il_bank_code" | "in_ifsc" | "jp_zengin_code" | "mx_bank_identifier" | "my_branch_code" | "nz_national_clearing_code" | "pl_national_clearing_code" | "se_bankgiro_clearing_code" | "sg_interbank_clearing_code" | "swift" | "vasp" | "za_national_clearing_code";
  updated_at: string;
};

export type ThirdPartyVerification = {
  /** An optional comment about the verification. */
  comment?: string | null;
  /** The outcome of the verification. One of `passed` or `failed`. */
  outcome: "passed" | "failed";
  /** The vendor that performed the verification, e.g. `persona`. */
  vendor: "persona" | "middesk" | "alloy" | "idology" | "socure" | "sumsub" | "veriff" | "smarty";
  /** The identification of the third party verification in `vendor`'s system. */
  vendor_verification_id: string;
  /** The category of verification performed. */
  verification_category: "legal_name" | "date_of_birth" | "address" | "government_id_number" | "tax_id" | "adverse_media";
  /** The method used to perform the verification. */
  verification_method: string;
  /** The timestamp when the verification was performed. */
  verification_time: string;
};

export type Transaction = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount: number;
  /** The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string: string;
  /** The date on which the transaction occurred. */
  as_of_date: string | null;
  /** The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`. */
  as_of_time: string | null;
  /** The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info. */
  as_of_timezone: string | null;
  created_at: string;
  /** Currency that this transaction is denominated in. */
  currency: Currency;
  /** An object containing key-value pairs, each with a custom identifier as the key and a string value. */
  custom_identifiers: { [key: string]: string | undefined };
  /** This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`. */
  details?: { [key: string]: string | undefined };
  /** Either `credit` or `debit`. */
  direction: string;
  discarded_at: string | null;
  /** Associated serialized foreign exchange rate information. */
  foreign_exchange_rate: ForeignExchangeRate | null;
  id: string;
  /** The ID of the relevant Internal Account. */
  internal_account_id: string;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  object: string;
  /** This field will be `true` if the transaction has posted to the account. */
  posted: boolean;
  /** This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount. */
  reconciled: boolean;
  /** The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`. */
  type: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin" | "other";
  updated_at: string;
  /** When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code. */
  vendor_code: string | null;
  /** The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others. */
  vendor_code_type: "bai2" | "banking_circle" | "bankprov" | "bnk_dev" | "cleartouch" | "coinbase_prime" | "column" | "cross_river" | "currencycloud" | "dwolla" | "evolve" | "fake_vendor" | "goldman_sachs" | "iso20022" | "jpmc" | "modern_treasury" | "mx" | "one_money" | "paxos" | "paypal" | "pnc" | "silvergate" | "swift" | "turnkey" | "us_bank" | "user" | "western_alliance" | null;
  /** An identifier given to this transaction by the bank, often `null`. */
  vendor_customer_id: string | null;
  /** The transaction detail text that often appears in on your bank statement and in your banking portal. */
  vendor_description?: string | null;
  /** An identifier given to this transaction by the bank. */
  vendor_id: string | null;
};

/** At least one of "amount" or "amount_string" is required. */
export type TransactionCreateRequest = {
  /** Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. */
  amount?: number;
  /** The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages. */
  amount_string?: string;
  /** The date on which the transaction occurred. */
  as_of_date: string | null;
  /** Either `credit` or `debit`. */
  direction: string;
  /** The ID of the relevant Internal Account. */
  internal_account_id: string;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata?: { [key: string]: string | undefined };
  /** This field will be `true` if the transaction has posted to the account. */
  posted?: boolean;
  /** The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`. */
  type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin" | "other" | null;
  /** When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code. */
  vendor_code: string | null;
  /** The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others. */
  vendor_code_type: string | null;
  /** An identifier given to this transaction by the bank, often `null`. */
  vendor_customer_id?: string | null;
  /** The transaction detail text that often appears in on your bank statement and in your banking portal. */
  vendor_description?: string | null;
};

export type TransactionUpdateRequest = {
  /** Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value. */
  metadata?: { [key: string]: string | undefined };
};

export type VirtualAccount = {
  /** An array of account detail objects. */
  account_details: (AccountDetail)[];
  /** The ID of a counterparty that the virtual account belongs to. Optional. */
  counterparty_id: string | null;
  created_at: string;
  /** The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present. */
  credit_ledger_account_id: string | null;
  /** The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present. */
  debit_ledger_account_id: string | null;
  /** An optional free-form description for internal use. */
  description: string | null;
  discarded_at: string | null;
  /** A user-defined identifier for the virtual account. */
  external_id: string | null;
  id: string;
  /** The ID of the internal account that the virtual account is in. */
  internal_account_id: string;
  /** If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here. */
  ledger_account_id: string | null;
  /** This field will be true if this object exists in the live environment or false if it exists in the test environment. */
  live_mode: boolean;
  /** Additional data represented as key-value pairs. Both the key and value must be strings. */
  metadata: { [key: string]: string | undefined };
  /** The name of the virtual account. */
  name: string;
  object: string;
  /** The address of the owner of the virtual account, or null. */
  party_address: Address | null;
  /** An array of routing detail objects. These will be the routing details of the internal account. */
  routing_details: (RoutingDetail)[];
  updated_at: string;
};
