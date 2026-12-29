import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listCounterparties": {
    "accessPath": [
      "listCounterparties"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/counterparties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "created_at_lower_bound",
      "created_at_upper_bound",
      "email",
      "external_id",
      "legal_entity_id",
      "name",
      "per_page",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list counterparties",
    "parameterDescriptions": {
      "created_at_lower_bound": "Used to return counterparties created after some datetime.",
      "created_at_upper_bound": "Used to return counterparties created before some datetime.",
      "email": "Performs a partial string match of the email field. This is also case insensitive.",
      "external_id": "An optional user-defined 180 character unique identifier.",
      "legal_entity_id": "Filters for counterparties with the given legal entity ID.",
      "name": "Performs a partial string match of the name field. This is also case insensitive.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createCounterparty": {
    "accessPath": [
      "createCounterparty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "accounts",
      "email",
      "external_id",
      "legal_entity",
      "legal_entity_id",
      "metadata",
      "name",
      "send_remittance_advice",
      "taxpayer_identifier",
      "verification_status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/counterparties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create counterparty",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getCounterparty": {
    "accessPath": [
      "getCounterparty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/counterparties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "show counterparty",
    "parameterDescriptions": {
      "id": "The id of an existing counterparty."
    }
  },
  "updateCounterparty": {
    "accessPath": [
      "updateCounterparty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "external_id",
      "legal_entity_id",
      "metadata",
      "name",
      "send_remittance_advice",
      "taxpayer_identifier"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/counterparties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update counterparty",
    "parameterDescriptions": {
      "id": "The id of an existing counterparty."
    }
  },
  "deleteCounterparty": {
    "accessPath": [
      "deleteCounterparty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/counterparties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete counterparty",
    "parameterDescriptions": {
      "id": "The id of an existing counterparty."
    }
  },
  "collectAccountDetails": {
    "accessPath": [
      "collectAccountDetails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_redirect",
      "direction",
      "fields",
      "send_email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/counterparties/{id}/collect_account",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "collect account details",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID.",
      "id": "counterparty id"
    }
  },
  "listEvents": {
    "accessPath": [
      "listEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "entity_id",
      "event_name",
      "event_time_end",
      "event_time_start",
      "per_page",
      "resource"
    ],
    "description": "list events",
    "parameterDescriptions": {
      "event_time_end": "An inclusive upper bound for when the event occurred",
      "event_time_start": "An inclusive lower bound for when the event occurred"
    }
  },
  "getEvent": {
    "accessPath": [
      "getEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/events/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get event",
    "parameterDescriptions": {
      "id": "event id"
    }
  },
  "listExpectedPayments": {
    "accessPath": [
      "listExpectedPayments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/expected_payments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "counterparty_id",
      "created_at_lower_bound",
      "created_at_upper_bound",
      "direction",
      "external_id",
      "internal_account_id",
      "per_page",
      "status",
      "type",
      "updated_at_lower_bound",
      "updated_at_upper_bound",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list expected_payments",
    "parameterDescriptions": {
      "counterparty_id": "Specify counterparty_id to see expected_payments for a specific account.",
      "created_at_lower_bound": "Used to return expected payments created after some datetime",
      "created_at_upper_bound": "Used to return expected payments created before some datetime",
      "direction": "One of credit, debit",
      "internal_account_id": "Specify internal_account_id to see expected_payments for a specific account.",
      "status": "One of unreconciled, reconciled, or archived.",
      "type": "One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire",
      "updated_at_lower_bound": "Used to return expected payments updated after some datetime",
      "updated_at_upper_bound": "Used to return expected payments updated before some datetime",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createExpectedPayment": {
    "accessPath": [
      "createExpectedPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amount_lower_bound",
      "amount_reconciled",
      "amount_reconciled_direction",
      "amount_unreconciled",
      "amount_unreconciled_direction",
      "amount_upper_bound",
      "counterparty_id",
      "currency",
      "date_lower_bound",
      "date_upper_bound",
      "description",
      "direction",
      "external_id",
      "internal_account_id",
      "ledger_transaction",
      "ledger_transaction_id",
      "line_items",
      "metadata",
      "reconciliation_filters",
      "reconciliation_groups",
      "reconciliation_rule_variables",
      "remittance_information",
      "statement_descriptor",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/expected_payments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create expected payment",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getExpectedPayment": {
    "accessPath": [
      "getExpectedPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/expected_payments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get expected payment",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "updateExpectedPayment": {
    "accessPath": [
      "updateExpectedPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amount_lower_bound",
      "amount_reconciled",
      "amount_reconciled_direction",
      "amount_unreconciled",
      "amount_unreconciled_direction",
      "amount_upper_bound",
      "counterparty_id",
      "currency",
      "date_lower_bound",
      "date_upper_bound",
      "description",
      "direction",
      "external_id",
      "internal_account_id",
      "metadata",
      "reconciliation_filters",
      "reconciliation_groups",
      "reconciliation_rule_variables",
      "remittance_information",
      "statement_descriptor",
      "status",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/expected_payments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update expected payment",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "deleteExpectedPayment": {
    "accessPath": [
      "deleteExpectedPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/expected_payments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete expected payment",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "listExternalAccounts": {
    "accessPath": [
      "listExternalAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/external_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "counterparty_id",
      "external_id",
      "party_name",
      "per_page",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list external accounts",
    "parameterDescriptions": {
      "external_id": "An optional user-defined 180 character unique identifier.",
      "party_name": "Searches the ExternalAccount's party_name AND the Counterparty's party_name",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createExternalAccount": {
    "accessPath": [
      "createExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "account_details",
      "account_type",
      "contact_details",
      "counterparty_id",
      "external_id",
      "ledger_account",
      "metadata",
      "name",
      "party_address",
      "party_identifier",
      "party_name",
      "party_type",
      "plaid_processor_token",
      "routing_details"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/external_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create external account",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getExternalAccount": {
    "accessPath": [
      "getExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/external_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "show external account",
    "parameterDescriptions": {
      "id": "external account id"
    }
  },
  "updateExternalAccount": {
    "accessPath": [
      "updateExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "account_type",
      "counterparty_id",
      "metadata",
      "name",
      "party_address",
      "party_name",
      "party_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/external_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update external account",
    "parameterDescriptions": {
      "id": "external account id"
    }
  },
  "deleteExternalAccount": {
    "accessPath": [
      "deleteExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/external_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete external account",
    "parameterDescriptions": {
      "id": "external account id"
    }
  },
  "completeVerificationExternalAccount": {
    "accessPath": [
      "completeVerificationExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amounts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/external_accounts/{id}/complete_verification",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "complete verification of external account",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID.",
      "id": "external account id"
    }
  },
  "verifyExternalAccount": {
    "accessPath": [
      "verifyExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "currency",
      "fallback_type",
      "originating_account_id",
      "payment_type",
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/external_accounts/{id}/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "verify external account",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID.",
      "id": "external account id"
    }
  },
  "listInternalAccounts": {
    "accessPath": [
      "listInternalAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/internal_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "counterparty_id",
      "currency",
      "external_id",
      "legal_entity_id",
      "payment_direction",
      "payment_type",
      "per_page",
      "status",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list internal accounts",
    "parameterDescriptions": {
      "counterparty_id": "Only return internal accounts associated with this counterparty.",
      "currency": "Only return internal accounts with this currency.",
      "external_id": "An optional user-defined 180 character unique identifier.",
      "legal_entity_id": "Only return internal accounts associated with this legal entity.",
      "payment_direction": "Only return internal accounts that can originate payments with this direction.",
      "payment_type": "Only return internal accounts that can make this type of payment.",
      "status": "Only return internal accounts with this status.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createInternalAccount": {
    "accessPath": [
      "createInternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "account_capabilities",
      "account_type",
      "allowed_ach_debit_company_ids",
      "connection_id",
      "counterparty_id",
      "currency",
      "debitable",
      "external_id",
      "legal_entity_id",
      "metadata",
      "name",
      "parent_account_id",
      "party_address",
      "party_name",
      "party_type",
      "requested_account_number_types",
      "title",
      "vendor_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/internal_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create internal account",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getInternalAccount": {
    "accessPath": [
      "getInternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/internal_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get internal account",
    "parameterDescriptions": {
      "id": "Unique identifier for the account."
    }
  },
  "updateInternalAccount": {
    "accessPath": [
      "updateInternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "allowed_ach_debit_company_ids",
      "contra_ledger_account_id",
      "counterparty_id",
      "external_id",
      "ledger_account_id",
      "metadata",
      "name",
      "parent_account_id",
      "party_address",
      "party_type",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/internal_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update internal account",
    "parameterDescriptions": {
      "id": "Unique identifier for the account."
    }
  },
  "updateAccountCapability": {
    "accessPath": [
      "updateAccountCapability"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "identifier"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/internal_accounts/{internal_account_id}/account_capabilities/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "internal_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update account_capability",
    "parameterDescriptions": {
      "id": "Unique identifier for the account capability.",
      "internal_account_id": "Unique identifier for the internal account."
    }
  },
  "listBalanceReports": {
    "accessPath": [
      "listBalanceReports"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/internal_accounts/{internal_account_id}/balance_reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "internal_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "as_of_date",
      "balance_report_type",
      "per_page"
    ],
    "description": "list balance_reports",
    "parameterDescriptions": {
      "as_of_date": "The date of the balance report in local time.",
      "balance_report_type": "The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`."
    }
  },
  "createBalanceReport": {
    "accessPath": [
      "createBalanceReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "as_of_date",
      "as_of_time",
      "balance_report_type",
      "balances"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/internal_accounts/{internal_account_id}/balance_reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "internal_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create balance reports",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getBalanceReport": {
    "accessPath": [
      "getBalanceReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/internal_accounts/{internal_account_id}/balance_reports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "internal_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get balance_report",
    "parameterDescriptions": {
      "id": "Either the unique identifier of the balance report or 'latest' for the latest balance report."
    }
  },
  "deleteBalanceReport": {
    "accessPath": [
      "deleteBalanceReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/internal_accounts/{internal_account_id}/balance_reports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "internal_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete balance_report",
    "parameterDescriptions": {
      "id": "Either the unique identifier of the balance report or 'latest' for the latest balance report."
    }
  },
  "listLedgerAccounts": {
    "accessPath": [
      "listLedgerAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledger_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "available_balance_amount",
      "balances",
      "created_at",
      "currency",
      "external_id",
      "ledger_account_category_id",
      "ledger_id",
      "normal_balance",
      "pending_balance_amount",
      "per_page",
      "posted_balance_amount",
      "updated_at",
      "id[]",
      "name[]",
      "metadata"
    ],
    "encodings": {
      "query:available_balance_amount": {
        "style": "deepObject",
        "explode": true
      },
      "query:balances": {
        "style": "deepObject",
        "explode": true
      },
      "query:created_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:pending_balance_amount": {
        "style": "deepObject",
        "explode": true
      },
      "query:posted_balance_amount": {
        "style": "deepObject",
        "explode": true
      },
      "query:updated_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list ledger_accounts",
    "parameterDescriptions": {
      "available_balance_amount": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount.",
      "balances": "Use `balances[effective_at_lower_bound]` and `balances[effective_at_upper_bound]` to get the balances change between the two timestamps. The lower bound is inclusive while the upper bound is exclusive of the provided timestamps. If no value is supplied the balances will be retrieved not including that bound.",
      "created_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the created at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use created_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "pending_balance_amount": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount.",
      "posted_balance_amount": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), `eq` (=), or `not_eq` (!=) to filter by balance amount.",
      "updated_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the updated at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "id[]": "If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`.",
      "name[]": "If you have specific names to retrieve in bulk, you can pass them as query parameters delimited with `name[]=`, for example `?name[]=123&name[]=abc`.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createLedgerAccount": {
    "accessPath": [
      "createLedgerAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "currency",
      "currency_exponent",
      "description",
      "external_id",
      "ledger_account_category_ids",
      "ledger_id",
      "ledgerable_id",
      "ledgerable_type",
      "metadata",
      "name",
      "normal_balance"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/ledger_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create ledger_account",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getLedgerAccount": {
    "accessPath": [
      "getLedgerAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledger_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "balances"
    ],
    "encodings": {
      "query:balances": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "get ledger_account",
    "parameterDescriptions": {
      "id": "The ledger account id (UUID) or external_id",
      "balances": "Use `balances[effective_at_lower_bound]` and `balances[effective_at_upper_bound]` to get the balances change between the two timestamps. The lower bound is inclusive while the upper bound is exclusive of the provided timestamps. If no value is supplied the balances will be retrieved not including that bound. Use `balances[as_of_lock_version]` to retrieve a balance as of a specific Ledger Account `lock_version`."
    }
  },
  "updateLedgerAccount": {
    "accessPath": [
      "updateLedgerAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "external_id",
      "metadata",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/ledger_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update ledger_account",
    "parameterDescriptions": {
      "id": "The ledger account id (UUID)"
    }
  },
  "deleteLedgerAccount": {
    "accessPath": [
      "deleteLedgerAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/ledger_accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete ledger_account",
    "parameterDescriptions": {
      "id": "The ledger account id (UUID)"
    }
  },
  "listLedgerTransactions": {
    "accessPath": [
      "listLedgerTransactions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledger_transactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "amount",
      "effective_at",
      "effective_date",
      "external_id",
      "ledger_account_category_id",
      "ledger_account_id",
      "ledger_account_settlement_id",
      "ledger_id",
      "ledgerable_id",
      "ledgerable_type",
      "order_by",
      "partially_posts_ledger_transaction_id",
      "per_page",
      "posted_at",
      "reverses_ledger_transaction_id",
      "status",
      "updated_at",
      "id[]",
      "metadata"
    ],
    "encodings": {
      "query:amount": {
        "style": "deepObject",
        "explode": true
      },
      "query:effective_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:effective_date": {
        "style": "deepObject",
        "explode": true
      },
      "query:order_by": {
        "style": "deepObject",
        "explode": true
      },
      "query:posted_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:updated_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list ledger_transactions",
    "parameterDescriptions": {
      "amount": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by amount.",
      "effective_at": "Use \"gt\" (>), \"gte\" (>=), \"lt\" (<), \"lte\" (<=), or \"eq\" (=) to filter by effective at. For example, for all transactions after Jan 1 2000, use effective_at%5Bgt%5D=2000-01-01T00:00:00:00.000Z.",
      "effective_date": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by effective date. For example, for all dates after Jan 1 2000, use effective_date%5Bgt%5D=2000-01-01.",
      "order_by": "Order by `created_at` or `effective_at` in `asc` or `desc` order. For example, to order by `effective_at asc`, use `order_by%5Beffective_at%5D=asc`. Ordering by only one field at a time is supported.",
      "posted_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use posted_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "updated_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "id[]": "If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createLedgerTransaction": {
    "accessPath": [
      "createLedgerTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "effective_at",
      "effective_date",
      "external_id",
      "ledger_entries",
      "ledgerable_id",
      "ledgerable_type",
      "metadata",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/ledger_transactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create ledger_transaction",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getLedgerTransaction": {
    "accessPath": [
      "getLedgerTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledger_transactions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get ledger_transaction",
    "parameterDescriptions": {
      "id": "The ledger transaction id (UUID) or external_id. If using external_id, only non-archived Ledger Transactions will be returned."
    }
  },
  "updateLedgerTransaction": {
    "accessPath": [
      "updateLedgerTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "effective_at",
      "external_id",
      "ledger_entries",
      "ledgerable_id",
      "ledgerable_type",
      "metadata",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/ledger_transactions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update ledger_transaction",
    "parameterDescriptions": {
      "id": "The ledger transaction id (UUID)"
    }
  },
  "CreateLedgerTransactionPartialPost": {
    "accessPath": [
      "createLedgerTransactionPartialPost"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "effective_at",
      "metadata",
      "posted_ledger_entries"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/ledger_transactions/{id}/partial_post",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create ledger_transaction partial post",
    "parameterDescriptions": {
      "id": "The ID of the ledger transaction to partially post."
    }
  },
  "CreateLedgerTransactionReversal": {
    "accessPath": [
      "createLedgerTransactionReversal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "effective_at",
      "external_id",
      "ledgerable_id",
      "ledgerable_type",
      "metadata",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/ledger_transactions/{id}/reversal",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create ledger_transaction reversal",
    "parameterDescriptions": {
      "id": "The id of ledger transaction to reverse."
    }
  },
  "listLedgerTransactionVersionsNested": {
    "accessPath": [
      "listLedgerTransactionVersionsNested"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledger_transactions/{id}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "created_at",
      "per_page",
      "version",
      "id[]"
    ],
    "encodings": {
      "query:created_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:version": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list ledger_transaction versions",
    "parameterDescriptions": {
      "id": "id",
      "created_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the created_at timestamp. For example, for all dates after Jan 1 2000 12:00 UTC, use created_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "version": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the version. For example, for all versions after 2, use version%5Bgt%5D=2.",
      "id[]": "If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`."
    }
  },
  "listLedgers": {
    "accessPath": [
      "listLedgers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledgers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "per_page",
      "updated_at",
      "id[]",
      "metadata"
    ],
    "encodings": {
      "query:updated_at": {
        "style": "deepObject",
        "explode": true
      },
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list ledgers",
    "parameterDescriptions": {
      "updated_at": "Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to filter by the posted at timestamp. For example, for all times after Jan 1 2000 12:00 UTC, use updated_at%5Bgt%5D=2000-01-01T12:00:00Z.",
      "id[]": "If you have specific IDs to retrieve in bulk, you can pass them as query parameters delimited with `id[]=`, for example `?id[]=123&id[]=abc`.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createLedger": {
    "accessPath": [
      "createLedger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "metadata",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/ledgers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create ledger",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getLedger": {
    "accessPath": [
      "getLedger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ledgers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get ledger",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "updateLedger": {
    "accessPath": [
      "updateLedger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "metadata",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/ledgers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update ledger",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "deleteLedger": {
    "accessPath": [
      "deleteLedger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/ledgers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete ledger",
    "parameterDescriptions": {
      "id": "id"
    }
  },
  "listPaymentOrders": {
    "accessPath": [
      "listPaymentOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/payment_orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "counterparty_id",
      "created_at_end",
      "created_at_start",
      "direction",
      "effective_date_end",
      "effective_date_start",
      "external_id",
      "originating_account_id",
      "per_page",
      "priority",
      "process_after_end",
      "process_after_start",
      "reference_number",
      "status",
      "transaction_id",
      "type",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list payment orders",
    "parameterDescriptions": {
      "created_at_end": "An inclusive upper bound for searching created_at",
      "created_at_start": "An inclusive lower bound for searching created_at",
      "effective_date_end": "An inclusive upper bound for searching effective_date",
      "effective_date_start": "An inclusive lower bound for searching effective_date",
      "priority": "Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.",
      "process_after_end": "An inclusive upper bound for searching process_after",
      "process_after_start": "An inclusive lower bound for searching process_after",
      "reference_number": "Query for records with the provided reference number",
      "transaction_id": "The ID of a transaction that the payment order has been reconciled to.",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createPaymentOrder": {
    "accessPath": [
      "createPaymentOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "accounting",
      "accounting_category_id",
      "accounting_ledger_class_id",
      "amount",
      "charge_bearer",
      "currency",
      "description",
      "direction",
      "documents",
      "effective_date",
      "end_to_end_id",
      "expires_at",
      "external_id",
      "fallback_type",
      "foreign_exchange_contract",
      "foreign_exchange_indicator",
      "ledger_transaction",
      "ledger_transaction_id",
      "line_items",
      "metadata",
      "nsf_protected",
      "originating_account_id",
      "originating_party_address",
      "originating_party_name",
      "originating_secondary_party_name",
      "priority",
      "process_after",
      "purpose",
      "receiving_account",
      "receiving_account_id",
      "reconciliation_status",
      "remittance_information",
      "send_remittance_advice",
      "statement_descriptor",
      "subtype",
      "transaction_monitoring_enabled",
      "type",
      "ultimate_originating_account_id",
      "ultimate_originating_party_address",
      "ultimate_originating_party_identifier",
      "ultimate_originating_party_name",
      "ultimate_receiving_party_identifier",
      "ultimate_receiving_party_name",
      "vendor_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/payment_orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create payment order",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "createAsyncPaymentOrder": {
    "accessPath": [
      "createAsyncPaymentOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "accounting",
      "accounting_category_id",
      "accounting_ledger_class_id",
      "amount",
      "charge_bearer",
      "currency",
      "description",
      "direction",
      "effective_date",
      "end_to_end_id",
      "expires_at",
      "external_id",
      "fallback_type",
      "foreign_exchange_contract",
      "foreign_exchange_indicator",
      "ledger_transaction",
      "ledger_transaction_id",
      "line_items",
      "metadata",
      "nsf_protected",
      "originating_account_id",
      "originating_party_address",
      "originating_party_name",
      "originating_secondary_party_name",
      "priority",
      "process_after",
      "purpose",
      "receiving_account",
      "receiving_account_id",
      "reconciliation_status",
      "remittance_information",
      "send_remittance_advice",
      "statement_descriptor",
      "subtype",
      "transaction_monitoring_enabled",
      "type",
      "ultimate_originating_account_id",
      "ultimate_originating_party_address",
      "ultimate_originating_party_identifier",
      "ultimate_originating_party_name",
      "ultimate_receiving_party_identifier",
      "ultimate_receiving_party_name",
      "vendor_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/payment_orders/create_async",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create async payment order",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getPaymentOrder": {
    "accessPath": [
      "getPaymentOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/payment_orders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get payment order"
  },
  "updatePaymentOrder": {
    "accessPath": [
      "updatePaymentOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "accounting",
      "accounting_category_id",
      "accounting_ledger_class_id",
      "amount",
      "charge_bearer",
      "counterparty_id",
      "currency",
      "description",
      "direction",
      "effective_date",
      "end_to_end_id",
      "expires_at",
      "external_id",
      "fallback_type",
      "foreign_exchange_contract",
      "foreign_exchange_indicator",
      "line_items",
      "metadata",
      "nsf_protected",
      "originating_account_id",
      "originating_party_address",
      "originating_party_name",
      "originating_secondary_party_name",
      "priority",
      "process_after",
      "purpose",
      "receiving_account",
      "receiving_account_id",
      "reconciliation_status",
      "remittance_information",
      "send_remittance_advice",
      "statement_descriptor",
      "status",
      "subtype",
      "type",
      "ultimate_originating_party_identifier",
      "ultimate_originating_party_name",
      "ultimate_receiving_party_identifier",
      "ultimate_receiving_party_name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/payment_orders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update payment order"
  },
  "listReversals": {
    "accessPath": [
      "listReversals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/payment_orders/{payment_order_id}/reversals",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "per_page"
    ],
    "description": "list reversals",
    "parameterDescriptions": {
      "payment_order_id": "The ID of the relevant Payment Order."
    }
  },
  "createReversal": {
    "accessPath": [
      "createReversal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ledger_transaction",
      "metadata",
      "reason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/payment_orders/{payment_order_id}/reversals",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create reversal",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID.",
      "payment_order_id": "The ID of the relevant Payment Order."
    }
  },
  "getReversal": {
    "accessPath": [
      "getReversal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/payment_orders/{payment_order_id}/reversals/{reversal_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_order_id",
      "reversal_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "show reversal",
    "parameterDescriptions": {
      "payment_order_id": "The id of the payment order being reversed.",
      "reversal_id": "The ID of the reversal."
    }
  },
  "pingAPI": {
    "accessPath": [
      "pingApi"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/ping",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "ping api"
  },
  "listReturns": {
    "accessPath": [
      "listReturns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/returns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "counterparty_id",
      "internal_account_id",
      "per_page",
      "returnable_id",
      "returnable_type"
    ],
    "description": "list returns",
    "parameterDescriptions": {
      "counterparty_id": "Specify `counterparty_id` if you wish to see returns that occurred with a specific counterparty.",
      "internal_account_id": "Specify `internal_account_id` if you wish to see returns to/from a specific account.",
      "returnable_id": "The ID of a valid returnable. Must be accompanied by `returnable_type`.",
      "returnable_type": "One of `payment_order`, `reversal`, or `incoming_payment_detail`. Must be accompanied by `returnable_id`."
    }
  },
  "createReturn": {
    "accessPath": [
      "createReturn"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "additional_information",
      "code",
      "corrections",
      "data",
      "date_of_death",
      "ledger_transaction",
      "reason",
      "reconciliation_status",
      "returnable_id",
      "returnable_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/returns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create return",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getReturn": {
    "accessPath": [
      "getReturn"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/returns/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "show return",
    "parameterDescriptions": {
      "id": "The ID of an existing return."
    }
  },
  "listTransactions": {
    "accessPath": [
      "listTransactions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/transactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after_cursor",
      "as_of_date_end",
      "as_of_date_start",
      "counterparty_id",
      "description",
      "direction",
      "internal_account_id",
      "payment_type",
      "per_page",
      "posted",
      "vendor_id",
      "virtual_account_id",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "list transactions",
    "parameterDescriptions": {
      "as_of_date_end": "Filters transactions with an `as_of_date` starting on or before the specified date (YYYY-MM-DD).",
      "as_of_date_start": "Filters transactions with an `as_of_date` starting on or after the specified date (YYYY-MM-DD).",
      "description": "Filters for transactions including the queried string in the description.",
      "internal_account_id": "Specify `internal_account_id` if you wish to see transactions to/from a specific account.",
      "posted": "Either `true` or `false`.",
      "vendor_id": "Filters for transactions including the queried vendor id (an identifier given to transactions by the bank).",
      "metadata": "For example, if you want to query for records with metadata key `Type` and value `Loan`, the query would be `metadata%5BType%5D=Loan`. This encodes the query parameters."
    }
  },
  "createTransaction": {
    "accessPath": [
      "createTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amount",
      "amount_string",
      "as_of_date",
      "direction",
      "internal_account_id",
      "metadata",
      "posted",
      "type",
      "vendor_code",
      "vendor_code_type",
      "vendor_customer_id",
      "vendor_description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/transactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create transaction",
    "parameterDescriptions": {
      "Idempotency-Key": "This key should be something unique, preferably something like an UUID."
    }
  },
  "getTransaction": {
    "accessPath": [
      "getTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/transactions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "get transaction",
    "parameterDescriptions": {
      "id": "Transaction ID"
    }
  },
  "updateTransaction": {
    "accessPath": [
      "updateTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/transactions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "update transaction",
    "parameterDescriptions": {
      "id": "Transaction ID"
    }
  },
  "deleteTransaction": {
    "accessPath": [
      "deleteTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/transactions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "delete transaction",
    "parameterDescriptions": {
      "id": "Transaction ID"
    }
  }
} satisfies ToolRuntimeMetadataMap;
