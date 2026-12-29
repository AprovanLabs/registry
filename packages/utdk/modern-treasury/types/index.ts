import type { AccountCapability, Accounting, AddressRequest, AsyncResponse, BalanceCreateRequest, BalanceReport, ContactDetailCreateRequest, Counterparty, CounterpartyCollectAccountResponse, Currency, Event, ExpectedPayment, ExpectedPaymentType, ExternalAccount, ExternalAccountType, ExternalAccountVerificationAttempt, InternalAccount, Ledger, LedgerAccount, LedgerAccountCreateRequest, LedgerEntryCreateRequest, LedgerEntryPartialPostCreateRequest, LedgerTransaction, LedgerTransactionCreateRequest, LedgerTransactionVersion, LegalEntityCreateRequest, LineItemRequest, PaymentOrder, PaymentOrderDocumentCreateRequest, PaymentOrderSubtype, PaymentOrderType, PingResponse, ReconciliationRuleVariable, Return, Reversal, Transaction } from "./schemas.js";

export type ModernTreasuryClient = {
  /**
   * Get a paginated list of all counterparties.
   */
  listCounterparties: (input: {
    after_cursor?: string | null;
    /** Used to return counterparties created after some datetime. */
    created_at_lower_bound?: string;
    /** Used to return counterparties created before some datetime. */
    created_at_upper_bound?: string;
    /** Performs a partial string match of the email field. This is also case insensitive. */
    email?: string;
    /** An optional user-defined 180 character unique identifier. */
    external_id?: string;
    /** Filters for counterparties with the given legal entity ID. */
    legal_entity_id?: string;
    /** Performs a partial string match of the name field. This is also case insensitive. */
    name?: string;
    per_page?: number;
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(Counterparty)[]>;

  /**
   * Create a new counterparty.
   */
  createCounterparty: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Counterparty>;

  /**
   * Get details on a single counterparty.
   */
  getCounterparty: (input: {
    /** The id of an existing counterparty. */
    id: string;
  }) => Promise<Counterparty>;

  /**
   * Updates a given counterparty with new information.
   */
  updateCounterparty: (input: {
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
    /** The id of an existing counterparty. */
    id: string;
  }) => Promise<Counterparty>;

  /**
   * Deletes a given counterparty.
   */
  deleteCounterparty: (input: {
    /** The id of an existing counterparty. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Send an email requesting account details.
   */
  collectAccountDetails: (input: {
    /** The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set. */
    custom_redirect?: string;
    /** One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties." */
    direction: "credit" | "debit";
    /** The list of fields you want on the form. This field is optional and if it is not set, will default to [\"nameOnAccount\", \"accountType\", \"accountNumber\", \"routingNumber\", \"address\"]. The full list of options is [\"name\", \"nameOnAccount\", \"taxpayerIdentifier\", \"accountType\", \"accountNumber\", \"routingNumber\", \"address\", \"ibanNumber\", \"swiftCode\"]. */
    fields?: ("name" | "nameOnAccount" | "taxpayerIdentifier" | "accountType" | "accountNumber" | "ibanNumber" | "clabeNumber" | "walletAddress" | "routingNumber" | "abaWireRoutingNumber" | "swiftCode" | "auBsb" | "caCpa" | "cnaps" | "gbSortCode" | "inIfsc" | "myBranchCode" | "brCodigo" | "routingNumberType" | "address" | "jpZenginCode" | "seBankgiroClearingCode" | "nzNationalClearingCode" | "hkInterbankClearingCode" | "dkInterbankClearingCode" | "zaNationalClearingCode")[];
    /** By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form. */
    send_email?: boolean;
    /** counterparty id */
    id: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<CounterpartyCollectAccountResponse>;

  /**
   * list events
   */
  listEvents: (input: {
    after_cursor?: string | null;
    entity_id?: string;
    event_name?: string;
    /** An inclusive upper bound for when the event occurred */
    event_time_end?: string;
    /** An inclusive lower bound for when the event occurred */
    event_time_start?: string;
    per_page?: number;
    resource?: string;
  }) => Promise<(Event)[]>;

  /**
   * get event
   */
  getEvent: (input: {
    /** event id */
    id: string;
  }) => Promise<Event>;

  /**
   * list expected_payments
   */
  listExpectedPayments: (input: {
    after_cursor?: string | null;
    /** Specify counterparty_id to see expected_payments for a specific account. */
    counterparty_id?: string;
    /** Used to return expected payments created after some datetime */
    created_at_lower_bound?: string;
    /** Used to return expected payments created before some datetime */
    created_at_upper_bound?: string;
    /** One of credit, debit */
    direction?: "credit" | "debit";
    external_id?: string;
    /** Specify internal_account_id to see expected_payments for a specific account. */
    internal_account_id?: string;
    per_page?: number;
    /** One of unreconciled, reconciled, or archived. */
    status?: "archived" | "partially_reconciled" | "reconciled" | "unreconciled";
    /** One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire */
    type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
    /** Used to return expected payments updated after some datetime */
    updated_at_lower_bound?: string;
    /** Used to return expected payments updated before some datetime */
    updated_at_upper_bound?: string;
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(ExpectedPayment)[]>;

  /**
   * create expected payment
   */
  createExpectedPayment: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ExpectedPayment>;

  /**
   * get expected payment
   */
  getExpectedPayment: (input: {
    /** id */
    id: string;
  }) => Promise<ExpectedPayment>;

  /**
   * update expected payment
   */
  updateExpectedPayment: (input: {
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
    /** id */
    id: string;
  }) => Promise<ExpectedPayment>;

  /**
   * delete expected payment
   */
  deleteExpectedPayment: (input: {
    /** id */
    id: string;
  }) => Promise<ExpectedPayment>;

  /**
   * list external accounts
   */
  listExternalAccounts: (input: {
    after_cursor?: string | null;
    counterparty_id?: string;
    /** An optional user-defined 180 character unique identifier. */
    external_id?: string;
    /** Searches the ExternalAccount's party_name AND the Counterparty's party_name */
    party_name?: string;
    per_page?: number;
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(ExternalAccount)[]>;

  /**
   * create external account
   */
  createExternalAccount: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ExternalAccount>;

  /**
   * show external account
   */
  getExternalAccount: (input: {
    /** external account id */
    id: string;
  }) => Promise<ExternalAccount>;

  /**
   * update external account
   */
  updateExternalAccount: (input: {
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
    /** external account id */
    id: string;
  }) => Promise<ExternalAccount>;

  /**
   * delete external account
   */
  deleteExternalAccount: (input: {
    /** external account id */
    id: string;
  }) => Promise<undefined>;

  /**
   * complete verification of external account
   */
  completeVerificationExternalAccount: (input: {
    amounts?: (number)[];
    /** external account id */
    id: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ExternalAccount>;

  /**
   * verify external account
   */
  verifyExternalAccount: (input: {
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
    /** external account id */
    id: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ExternalAccount | ExternalAccountVerificationAttempt>;

  /**
   * list internal accounts
   */
  listInternalAccounts: (input: {
    after_cursor?: string | null;
    /** Only return internal accounts associated with this counterparty. */
    counterparty_id?: string;
    currency?: Currency;
    /** An optional user-defined 180 character unique identifier. */
    external_id?: string;
    /** Only return internal accounts associated with this legal entity. */
    legal_entity_id?: string;
    /** Only return internal accounts that can originate payments with this direction. */
    payment_direction?: "credit" | "debit";
    /** Only return internal accounts that can make this type of payment. */
    payment_type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
    per_page?: number;
    /** Only return internal accounts with this status. */
    status?: "active" | "pending_activation" | "suspended" | "pending_closure" | "closed";
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(InternalAccount)[]>;

  /**
   * create internal account
   */
  createInternalAccount: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<InternalAccount>;

  /**
   * get internal account
   */
  getInternalAccount: (input: {
    /** Unique identifier for the account. */
    id: string;
  }) => Promise<InternalAccount>;

  /**
   * update internal account
   */
  updateInternalAccount: (input: {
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
    /** Unique identifier for the account. */
    id: string;
  }) => Promise<InternalAccount>;

  /**
   * update account_capability
   */
  updateAccountCapability: (input: {
    /** A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it. */
    identifier: string;
    /** Unique identifier for the account capability. */
    id: string;
    /** Unique identifier for the internal account. */
    internal_account_id: string;
  }) => Promise<AccountCapability>;

  /**
   * Get all balance reports for a given internal account.
   */
  listBalanceReports: (input: {
    internal_account_id: string;
    after_cursor?: string | null;
    /** The date of the balance report in local time. */
    as_of_date?: string;
    /** The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`. */
    balance_report_type?: "intraday" | "other" | "previous_day" | "real_time";
    per_page?: number;
  }) => Promise<(BalanceReport)[]>;

  /**
   * create balance reports
   */
  createBalanceReport: (input: {
    /** The date of the balance report in local time. */
    as_of_date: string;
    /** The time (24-hour clock) of the balance report in local time. */
    as_of_time: string;
    /** The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`. */
    balance_report_type: "intraday" | "other" | "previous_day" | "real_time";
    /** An array of `Balance` objects. */
    balances: (BalanceCreateRequest)[];
    internal_account_id: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<BalanceReport>;

  /**
   * Get a single balance report for a given internal account.
   */
  getBalanceReport: (input: {
    /** Either the unique identifier of the balance report or 'latest' for the latest balance report. */
    id: string | "latest";
    internal_account_id: string;
  }) => Promise<BalanceReport>;

  /**
   * Deletes a given balance report.
   */
  deleteBalanceReport: (input: {
    /** Either the unique identifier of the balance report or 'latest' for the latest balance report. */
    id: string;
    internal_account_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of ledger accounts.
   */
  listLedgerAccounts: (input: {
    after_cursor?: string | null;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount. */
    available_balance_amount?: { eq?: number; gt?: number; gte?: number; lt?: number; lte?: number; not_eq?: number };
    /** Use `balances[effective_at_lower_bound]` and `balances[effective_at_upper_bound]` to get the balances change between the two timestamps. The lower bound is inclusive while the upper bound is exclusive of the provided timestamps. If no value is supplied the balances will be retrieved not including that bound. */
    balances?: { as_of_date?: string; effective_at?: string; effective_at_lower_bound?: string; effective_at_upper_bound?: string };
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the created at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use created_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    created_at?: { [key: string]: string | undefined };
    currency?: string;
    external_id?: string;
    ledger_account_category_id?: string;
    ledger_id?: string;
    normal_balance?: "credit" | "debit";
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount. */
    pending_balance_amount?: { eq?: number; gt?: number; gte?: number; lt?: number; lte?: number; not_eq?: number };
    per_page?: number;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount. */
    posted_balance_amount?: { eq?: number; gt?: number; gte?: number; lt?: number; lte?: number; not_eq?: number };
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the updated at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    updated_at?: { [key: string]: string | undefined };
    /** If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`. */
    "id[]"?: (string)[];
    /** If you have specific names to retrieve in bulk, you can pass them as query parameters delimited with `name[]=`, for example `?name[]=123&name[]=abc`. */
    "name[]"?: (string)[];
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(LedgerAccount)[]>;

  /**
   * Create a ledger account.
   */
  createLedgerAccount: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<LedgerAccount>;

  /**
   * Get details on a single ledger account.
   */
  getLedgerAccount: (input: {
    /** The ledger account id (UUID) or external_id */
    id: string;
    /** Use `balances[effective_at_lower_bound]` and `balances[effective_at_upper_bound]` to get the balances change between the two timestamps. The lower bound is inclusive while the upper bound is exclusive of the provided timestamps. If no value is supplied the balances will be retrieved not including that bound. Use `balances[as_of_lock_version]` to retrieve a balance as of a specific Ledger Account `lock_version`. */
    balances?: { as_of_date?: string; as_of_lock_version?: number; effective_at?: string; effective_at_lower_bound?: string; effective_at_upper_bound?: string };
  }) => Promise<LedgerAccount>;

  /**
   * Update the details of a ledger account.
   */
  updateLedgerAccount: (input: {
    /** The description of the ledger account. */
    description?: string | null;
    /** An optional user-defined 180 character unique identifier. */
    external_id?: string | null;
    /** Additional data represented as key-value pairs. Both the key and value must be strings. */
    metadata?: { [key: string]: string | undefined };
    /** The name of the ledger account. */
    name?: string;
    /** The ledger account id (UUID) */
    id: string;
  }) => Promise<LedgerAccount>;

  /**
   * Delete a ledger account.
   */
  deleteLedgerAccount: (input: {
    /** The ledger account id (UUID) */
    id: string;
  }) => Promise<LedgerAccount>;

  /**
   * Get a list of ledger transactions.
   */
  listLedgerTransactions: (input: {
    after_cursor?: string | null;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by amount. */
    amount?: { eq?: number; gt?: number; gte?: number; lt?: number; lte?: number };
    /** Use "gt" (>), "gte" (>=), "lt" (<), "lte" (<=), or "eq" (=) to filter by effective at. For example, for all transactions after Jan 1 2000, use effective_at%5Bgt%5D=2000-01-01T00:00:00:00.000Z. */
    effective_at?: { [key: string]: string | undefined };
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by effective date. For example, for all dates after Jan 1 2000, use effective_date%5Bgt%5D=2000-01-01. */
    effective_date?: { [key: string]: string | undefined };
    external_id?: string;
    ledger_account_category_id?: string;
    ledger_account_id?: string;
    ledger_account_settlement_id?: string;
    ledger_id?: string;
    ledgerable_id?: string;
    ledgerable_type?: "expected_payment" | "incoming_payment_detail" | "payment_order" | "return" | "reversal";
    /** Order by `created_at` or `effective_at` in `asc` or `desc` order. For example, to order by `effective_at asc`, use `order_by%5Beffective_at%5D=asc`. Ordering by only one field at a time is supported. */
    order_by?: { created_at?: "asc" | "desc"; effective_at?: "asc" | "desc" };
    partially_posts_ledger_transaction_id?: string;
    per_page?: number;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use posted_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    posted_at?: { [key: string]: string | undefined };
    reverses_ledger_transaction_id?: string;
    status?: "pending" | "posted" | "archived" | ("pending" | "posted" | "archived")[];
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    updated_at?: { [key: string]: string | undefined };
    /** If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`. */
    "id[]"?: (string)[];
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(LedgerTransaction)[]>;

  /**
   * Create a ledger transaction.
   */
  createLedgerTransaction: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<LedgerTransaction>;

  /**
   * Get details on a single ledger transaction.
   */
  getLedgerTransaction: (input: {
    /** The ledger transaction id (UUID) or external_id. If using external_id, only non-archived Ledger Transactions will be returned. */
    id: string;
  }) => Promise<LedgerTransaction>;

  /**
   * Update the details of a ledger transaction.
   */
  updateLedgerTransaction: (input: {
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
    /** The ledger transaction id (UUID) */
    id: string;
  }) => Promise<LedgerTransaction>;

  /**
   * Create a ledger transaction that partially posts another ledger transaction.
   */
  createLedgerTransactionPartialPost: (input: {
    /** An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed. */
    description?: string;
    /** The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes. */
    effective_at?: string;
    /** Additional data represented as key-value pairs. Both the key and value must be strings. */
    metadata?: { [key: string]: string | undefined };
    /** An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry. */
    posted_ledger_entries: (LedgerEntryPartialPostCreateRequest)[];
    /** The ID of the ledger transaction to partially post. */
    id: string;
  }) => Promise<LedgerTransaction>;

  /**
   * Create a ledger transaction reversal.
   */
  createLedgerTransactionReversal: (input: {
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
    /** The id of ledger transaction to reverse. */
    id: string;
  }) => Promise<LedgerTransaction>;

  /**
   * Get a list of ledger transaction versions.
   */
  listLedgerTransactionVersionsNested: (input: {
    /** id */
    id: string;
    after_cursor?: string | null;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the created_at timestamp. For example, for all dates after Jan 1 2000 12:00 UTC, use created_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    created_at?: { [key: string]: string | undefined };
    per_page?: number;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the version. For example, for all versions after 2, use version%5Bgt%5D=2. */
    version?: { [key: string]: number | undefined };
    /** If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`. */
    "id[]"?: (string)[];
  }) => Promise<(LedgerTransactionVersion)[]>;

  /**
   * Get a list of ledgers.
   */
  listLedgers: (input: {
    after_cursor?: string | null;
    per_page?: number;
    /** Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z. */
    updated_at?: { [key: string]: string | undefined };
    /** If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`. */
    "id[]"?: (string)[];
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(Ledger)[]>;

  /**
   * Create a ledger.
   */
  createLedger: (input: {
    /** An optional free-form description for internal use. */
    description?: string | null;
    /** Additional data represented as key-value pairs. Both the key and value must be strings. */
    metadata?: { [key: string]: string | undefined };
    /** The name of the ledger. */
    name: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Ledger>;

  /**
   * Get details on a single ledger.
   */
  getLedger: (input: {
    /** id */
    id: string;
  }) => Promise<Ledger>;

  /**
   * Update the details of a ledger.
   */
  updateLedger: (input: {
    /** An optional free-form description for internal use. */
    description?: string | null;
    /** Additional data represented as key-value pairs. Both the key and value must be strings. */
    metadata?: { [key: string]: string | undefined };
    /** The name of the ledger. */
    name?: string;
    /** id */
    id: string;
  }) => Promise<Ledger>;

  /**
   * Delete a ledger.
   */
  deleteLedger: (input: {
    /** id */
    id: string;
  }) => Promise<Ledger>;

  /**
   * Get a list of all payment orders
   */
  listPaymentOrders: (input: {
    after_cursor?: string | null;
    counterparty_id?: string;
    /** An inclusive upper bound for searching created_at */
    created_at_end?: string;
    /** An inclusive lower bound for searching created_at */
    created_at_start?: string;
    direction?: "credit" | "debit";
    /** An inclusive upper bound for searching effective_date */
    effective_date_end?: string;
    /** An inclusive lower bound for searching effective_date */
    effective_date_start?: string;
    external_id?: string;
    originating_account_id?: string;
    per_page?: number;
    /** Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail. */
    priority?: "high" | "normal";
    /** An inclusive upper bound for searching process_after */
    process_after_end?: string;
    /** An inclusive lower bound for searching process_after */
    process_after_start?: string;
    /** Query for records with the provided reference number */
    reference_number?: string;
    status?: "approved" | "cancelled" | "completed" | "denied" | "failed" | "held" | "needs_approval" | "pending" | "processing" | "returned" | "reversed" | "sent" | "stopped";
    /** The ID of a transaction that the payment order has been reconciled to. */
    transaction_id?: string;
    type?: "ach" | "au_becs" | "bacs" | "book" | "card" | "chats" | "check" | "cross_border" | "dk_nets" | "eft" | "gb_fps" | "masav" | "mx_ccen" | "neft" | "nics" | "nz_becs" | "pl_elixir" | "rtp" | "se_bankgirot" | "sepa" | "sg_giro" | "sic" | "stablecoin" | "wire" | "zengin";
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(PaymentOrder)[]>;

  /**
   * Create a new Payment Order
   */
  createPaymentOrder: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<PaymentOrder>;

  /**
   * Create a new payment order asynchronously
   */
  createAsyncPaymentOrder: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<AsyncResponse>;

  /**
   * Get details on a single payment order
   */
  getPaymentOrder: (input: {
    id: string;
  }) => Promise<PaymentOrder>;

  /**
   * Update a payment order
   */
  updatePaymentOrder: (input: {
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
    id: string;
  }) => Promise<PaymentOrder>;

  /**
   * Get a list of all reversals of a payment order.
   */
  listReversals: (input: {
    /** The ID of the relevant Payment Order. */
    payment_order_id: string;
    after_cursor?: string | null;
    per_page?: number;
  }) => Promise<(Reversal)[]>;

  /**
   * Create a reversal for a payment order.
   */
  createReversal: (input: {
    /** Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal. */
    ledger_transaction?: LedgerTransactionCreateRequest;
    /** Additional data represented as key-value pairs. Both the key and value must be strings. */
    metadata?: { [key: string]: string | undefined };
    /** The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`. */
    reason: "duplicate" | "incorrect_amount" | "incorrect_receiving_account" | "date_earlier_than_intended" | "date_later_than_intended";
    /** The ID of the relevant Payment Order. */
    payment_order_id: string;
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Reversal>;

  /**
   * Get details on a single reversal of a payment order.
   */
  getReversal: (input: {
    /** The id of the payment order being reversed. */
    payment_order_id: string;
    /** The ID of the reversal. */
    reversal_id: string;
  }) => Promise<Reversal>;

  /**
   * A test endpoint often used to confirm credentials and headers are being passed in correctly.
   */
  pingApi: () => Promise<PingResponse>;

  /**
   * Get a list of returns.
   */
  listReturns: (input: {
    after_cursor?: string | null;
    /** Specify `counterparty_id` if you wish to see returns that occurred with a specific counterparty. */
    counterparty_id?: string;
    /** Specify `internal_account_id` if you wish to see returns to/from a specific account. */
    internal_account_id?: string;
    per_page?: number;
    /** The ID of a valid returnable. Must be accompanied by `returnable_type`. */
    returnable_id?: string;
    /** One of `payment_order`, `reversal`, or `incoming_payment_detail`. Must be accompanied by `returnable_id`. */
    returnable_type?: "incoming_payment_detail" | "payment_order" | "return" | "reversal";
  }) => Promise<(Return)[]>;

  /**
   * Create a return.
   */
  createReturn: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Return>;

  /**
   * Get a single return.
   */
  getReturn: (input: {
    /** The ID of an existing return. */
    id: string;
  }) => Promise<Return>;

  /**
   * Get a list of all transactions.
   */
  listTransactions: (input: {
    after_cursor?: string | null;
    /** Filters transactions with an `as_of_date` starting on or before the specified date (YYYY-MM-DD). */
    as_of_date_end?: string;
    /** Filters transactions with an `as_of_date` starting on or after the specified date (YYYY-MM-DD). */
    as_of_date_start?: string;
    counterparty_id?: string;
    /** Filters for transactions including the queried string in the description. */
    description?: string;
    direction?: string;
    /** Specify `internal_account_id` if you wish to see transactions to/from a specific account. */
    internal_account_id?: string;
    payment_type?: string;
    per_page?: number;
    /** Either `true` or `false`. */
    posted?: boolean;
    /** Filters for transactions including the queried vendor id (an identifier given to transactions by the bank). */
    vendor_id?: string;
    virtual_account_id?: string;
    /** For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<(Transaction)[]>;

  /**
   * create transaction
   */
  createTransaction: (input: {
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
    /** This key should be something unique, preferably something like an UUID. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Transaction>;

  /**
   * Get details on a single transaction.
   */
  getTransaction: (input: {
    /** Transaction ID */
    id: string;
  }) => Promise<Transaction>;

  /**
   * Update a single transaction.
   */
  updateTransaction: (input: {
    /** Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value. */
    metadata?: { [key: string]: string | undefined };
    /** Transaction ID */
    id: string;
  }) => Promise<Transaction>;

  /**
   * delete transaction
   */
  deleteTransaction: (input: {
    /** Transaction ID */
    id: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
