import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "emails/list": {
    "accessPath": [
      "emails",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of emails",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "emails/send": {
    "accessPath": [
      "emails",
      "send"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "from",
      "to",
      "subject",
      "bcc",
      "cc",
      "reply_to",
      "html",
      "text",
      "template",
      "headers",
      "scheduled_at",
      "attachments",
      "tags",
      "topic_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an email",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique identifier for the request to ensure emails are only sent once. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)"
    }
  },
  "emails/get": {
    "accessPath": [
      "emails",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/{email_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single email",
    "parameterDescriptions": {
      "email_id": "The ID of the email."
    }
  },
  "emails/update": {
    "accessPath": [
      "emails",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "scheduled_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/emails/{email_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a single email",
    "parameterDescriptions": {
      "email_id": "The ID of the email."
    }
  },
  "emails/cancel": {
    "accessPath": [
      "emails",
      "cancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/emails/{email_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel the schedule of the e-mail.",
    "parameterDescriptions": {
      "email_id": "The ID of the email."
    }
  },
  "emails/share": {
    "accessPath": [
      "emails",
      "share"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expires_in"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/emails/{email_id}/share",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a shareable link for a sent or received email.",
    "parameterDescriptions": {
      "email_id": "The ID of the email."
    }
  },
  "emails/send-batch": {
    "accessPath": [
      "emails",
      "sendBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/emails/batch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger up to 100 batch emails at once.",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique identifier for the request to ensure emails are only sent once. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)"
    }
  },
  "emails/list-attachments": {
    "accessPath": [
      "emails",
      "listAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/{email_id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of attachments for a sent email",
    "parameterDescriptions": {
      "email_id": "The ID of the email.",
      "limit": "Maximum number of attachments to return.",
      "after": "Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'.",
      "before": "Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'."
    }
  },
  "emails/get-attachment": {
    "accessPath": [
      "emails",
      "getAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/{email_id}/attachments/{attachment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single attachment for a sent email",
    "parameterDescriptions": {
      "email_id": "The ID of the email.",
      "attachment_id": "The ID of the attachment."
    }
  },
  "emails/list-receiving": {
    "accessPath": [
      "emails",
      "listReceiving"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/receiving",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before",
      "to",
      "start_date",
      "end_date"
    ],
    "encodings": {
      "query:to": {
        "explode": false
      }
    },
    "description": "Retrieve a list of received emails",
    "parameterDescriptions": {
      "limit": "Maximum number of received emails to return.",
      "after": "Pagination cursor to fetch results after this email ID. Cannot be used with 'before'.",
      "before": "Pagination cursor to fetch results before this email ID. Cannot be used with 'after'.",
      "to": "Comma-separated recipient addresses. Each value must exactly match the envelope recipient, with case. Returns emails that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
      "start_date": "Matches emails received on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset.",
      "end_date": "Matches emails received on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. A range entirely outside your data retention also returns a 422."
    }
  },
  "emails/get-receiving": {
    "accessPath": [
      "emails",
      "getReceiving"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/receiving/{email_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "html_format"
    ],
    "description": "Retrieve a single received email",
    "parameterDescriptions": {
      "email_id": "The ID of the received email.",
      "html_format": "How inline images appear in `html`. `data_uri` embeds them as base64 `data:` URIs. `cid` keeps the `cid:` references, which match the `content_id` of the attachments. Check `html_format` in the response for the form the API returned."
    }
  },
  "emails/list-receiving-attachments": {
    "accessPath": [
      "emails",
      "listReceivingAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/receiving/{email_id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of attachments for a received email",
    "parameterDescriptions": {
      "email_id": "The ID of the received email.",
      "limit": "Maximum number of attachments to return.",
      "after": "Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'.",
      "before": "Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'."
    }
  },
  "emails/get-receiving-attachment": {
    "accessPath": [
      "emails",
      "getReceivingAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/receiving/{email_id}/attachments/{attachment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single attachment for a received email",
    "parameterDescriptions": {
      "email_id": "The ID of the received email.",
      "attachment_id": "The ID of the attachment."
    }
  },
  "emails/metrics": {
    "accessPath": [
      "emails",
      "metrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/emails/metrics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_date",
      "end_date",
      "timezone",
      "granularity",
      "metrics",
      "dimensions",
      "domain_id",
      "email_id",
      "broadcast_id"
    ],
    "encodings": {
      "query:metrics": {
        "explode": false
      },
      "query:dimensions": {
        "explode": false
      },
      "query:domain_id": {
        "explode": false
      },
      "query:email_id": {
        "explode": false
      },
      "query:broadcast_id": {
        "explode": false
      }
    },
    "description": "Retrieve account-level email metrics",
    "parameterDescriptions": {
      "start_date": "The start of the date range, as an ISO 8601 date or datetime. Must be on or before `end_date`. Defaults to 6 days before `end_date`.",
      "end_date": "The end of the date range, as an ISO 8601 date or datetime. Values in the future are clamped to the current time. Defaults to now.",
      "timezone": "The IANA timezone (e.g. `America/New_York`) used to bucket periods when `period` is in `dimensions`.",
      "granularity": "The bucket size used when `period` is in `dimensions`. The date range can't produce more than 10,000 periods at the chosen granularity.",
      "metrics": "List of metrics to include in the response. Defaults to all metrics. Accepts a comma-separated value, the parameter repeated, or a mix of both.",
      "dimensions": "List of dimensions to break the response down by. `email` cannot be combined with `broadcast`. Defaults to `[]`, returning a single `totals` row for the whole range, with no `data`. Accepts a comma-separated value, the parameter repeated, or a mix of both.",
      "domain_id": "List of sending domain IDs to restrict the response to, up to 100. Accepts a comma-separated value, the parameter repeated, or a mix of both.",
      "email_id": "List of email IDs to restrict the response to, up to 100. Cannot be combined with the `broadcast` dimension or `broadcast_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both.",
      "broadcast_id": "List of broadcast IDs to restrict the response to, up to 100. Cannot be combined with the `email` dimension or `email_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both."
    }
  },
  "domains/list": {
    "accessPath": [
      "domains",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of domains",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "domains/create": {
    "accessPath": [
      "domains",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "region",
      "custom_return_path",
      "open_tracking",
      "click_tracking",
      "tls",
      "capabilities",
      "tracking_subdomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new domain"
  },
  "domains/get": {
    "accessPath": [
      "domains",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/domains/{domain_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single domain",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/update": {
    "accessPath": [
      "domains",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "open_tracking",
      "click_tracking",
      "tls",
      "capabilities",
      "tracking_subdomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/domains/{domain_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing domain",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/remove": {
    "accessPath": [
      "domains",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/domains/{domain_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing domain",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/verify": {
    "accessPath": [
      "domains",
      "verify"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "scope"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/domains/{domain_id}/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify an existing domain",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/enable-forge": {
    "accessPath": [
      "domains",
      "enableForge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_return_path"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/domains/{domain_id}/forge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enable Forge for a domain",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/get-connect-link": {
    "accessPath": [
      "domains",
      "getConnectLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/domains/{domain_id}/connect-link",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a Domain Connect link",
    "parameterDescriptions": {
      "domain_id": "The ID of the domain."
    }
  },
  "domains/create-claim": {
    "accessPath": [
      "domains",
      "createClaim"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "region",
      "custom_return_path",
      "open_tracking",
      "click_tracking",
      "tracking_subdomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/domains/claim",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Claim a domain"
  },
  "domains/get-claim": {
    "accessPath": [
      "domains",
      "getClaim"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/domains/{domain_id}/claim",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a domain claim",
    "parameterDescriptions": {
      "domain_id": "The ID of the placeholder domain created by the claim."
    }
  },
  "domains/verify-claim": {
    "accessPath": [
      "domains",
      "verifyClaim"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/domains/{domain_id}/claim/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify a domain claim",
    "parameterDescriptions": {
      "domain_id": "The ID of the placeholder domain created by the claim."
    }
  },
  "api-keys/list": {
    "accessPath": [
      "apiKeys",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of API keys",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "api-keys/create": {
    "accessPath": [
      "apiKeys",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "permission",
      "domain_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new API key"
  },
  "api-keys/update": {
    "accessPath": [
      "apiKeys",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api-keys/{api_key_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "api_key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing API key",
    "parameterDescriptions": {
      "api_key_id": "The API key ID."
    }
  },
  "api-keys/remove": {
    "accessPath": [
      "apiKeys",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api-keys/{api_key_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "api_key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing API key",
    "parameterDescriptions": {
      "api_key_id": "The API key ID."
    }
  },
  "oauth/list-grants": {
    "accessPath": [
      "oauth",
      "listGrants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/oauth/grants",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of OAuth grants",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "oauth/revoke-grant": {
    "accessPath": [
      "oauth",
      "revokeGrant"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/oauth/grants/{oauth_grant_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "oauth_grant_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke an OAuth grant",
    "parameterDescriptions": {
      "oauth_grant_id": "The OAuth grant ID."
    }
  },
  "security-checks/list": {
    "accessPath": [
      "securityChecks",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/security-checks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a list of security checks"
  },
  "security-checks/recheck": {
    "accessPath": [
      "securityChecks",
      "recheck"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/security-checks/recheck",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run security checks"
  },
  "security-checks/get": {
    "accessPath": [
      "securityChecks",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/security-checks/{security_check_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "security_check_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single security check",
    "parameterDescriptions": {
      "security_check_id": "The security check ID: `team.mfa_required`, `team.owner_ratio`, `members.mfa_enabled`, `members.recently_signed_in`, `api_keys.least_privilege`, `api_keys.recently_used`, `oauth_grants.recently_used` or `sdks.up_to_date`. An unknown ID returns a 404."
    }
  },
  "security-checks/list-findings": {
    "accessPath": [
      "securityChecks",
      "listFindings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/security-checks/{security_check_id}/findings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "security_check_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a list of findings for a security check",
    "parameterDescriptions": {
      "security_check_id": "The security check ID."
    }
  },
  "templates/list": {
    "accessPath": [
      "templates",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of templates",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "templates/create": {
    "accessPath": [
      "templates",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "alias",
      "from",
      "subject",
      "reply_to",
      "html",
      "text",
      "variables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a template"
  },
  "templates/get": {
    "accessPath": [
      "templates",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/templates/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single template",
    "parameterDescriptions": {
      "id": "The Template ID or alias."
    }
  },
  "templates/update": {
    "accessPath": [
      "templates",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "alias",
      "from",
      "subject",
      "reply_to",
      "html",
      "text",
      "variables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/templates/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing template",
    "parameterDescriptions": {
      "id": "The Template ID or alias."
    }
  },
  "templates/remove": {
    "accessPath": [
      "templates",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/templates/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing template",
    "parameterDescriptions": {
      "id": "The Template ID or alias."
    }
  },
  "templates/publish": {
    "accessPath": [
      "templates",
      "publish"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/templates/{id}/publish",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Publish a template",
    "parameterDescriptions": {
      "id": "The Template ID or alias."
    }
  },
  "templates/duplicate": {
    "accessPath": [
      "templates",
      "duplicate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/templates/{id}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Duplicate a template",
    "parameterDescriptions": {
      "id": "The Template ID or alias."
    }
  },
  "contacts/list": {
    "accessPath": [
      "contacts",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of contacts",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "contacts/create": {
    "accessPath": [
      "contacts",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "first_name",
      "last_name",
      "unsubscribed",
      "properties",
      "segments",
      "topics",
      "audience_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new contact"
  },
  "contacts/list-imports": {
    "accessPath": [
      "contacts",
      "listImports"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/imports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of contact imports",
    "parameterDescriptions": {
      "status": "Filter contact imports by status.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "contacts/create-import": {
    "accessPath": [
      "contacts",
      "createImport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "column_map",
      "on_conflict",
      "segments",
      "topics"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contacts/imports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact import"
  },
  "contacts/get-import": {
    "accessPath": [
      "contacts",
      "getImport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/imports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single contact import",
    "parameterDescriptions": {
      "id": "The Contact Import ID."
    }
  },
  "contacts/get": {
    "accessPath": [
      "contacts",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single contact by ID or email",
    "parameterDescriptions": {
      "id": "The Contact ID or email address."
    }
  },
  "contacts/update": {
    "accessPath": [
      "contacts",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "first_name",
      "last_name",
      "unsubscribed",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a single contact by ID or email",
    "parameterDescriptions": {
      "id": "The Contact ID or email address."
    }
  },
  "contacts/remove": {
    "accessPath": [
      "contacts",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing contact by ID or email",
    "parameterDescriptions": {
      "id": "The Contact ID or email address."
    }
  },
  "broadcasts/list": {
    "accessPath": [
      "broadcasts",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/broadcasts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of broadcasts",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "broadcasts/create": {
    "accessPath": [
      "broadcasts",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "segment_id",
      "audience_id",
      "from",
      "subject",
      "reply_to",
      "preview_text",
      "html",
      "text",
      "topic_id",
      "send",
      "scheduled_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/broadcasts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a broadcast"
  },
  "broadcasts/get": {
    "accessPath": [
      "broadcasts",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/broadcasts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single broadcast",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/update": {
    "accessPath": [
      "broadcasts",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "audience_id",
      "segment_id",
      "from",
      "subject",
      "reply_to",
      "preview_text",
      "html",
      "text",
      "topic_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/broadcasts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing broadcast",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/remove": {
    "accessPath": [
      "broadcasts",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/broadcasts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing broadcast that is in the draft status",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/send": {
    "accessPath": [
      "broadcasts",
      "send"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "scheduled_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/broadcasts/{id}/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send or schedule a broadcast",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/cancel": {
    "accessPath": [
      "broadcasts",
      "cancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/broadcasts/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a broadcast",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/duplicate": {
    "accessPath": [
      "broadcasts",
      "duplicate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/broadcasts/{id}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Duplicate a broadcast",
    "parameterDescriptions": {
      "id": "The Broadcast ID."
    }
  },
  "broadcasts/recipients": {
    "accessPath": [
      "broadcasts",
      "recipients"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/broadcasts/{id}/recipients",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "email",
      "bounce_type",
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve broadcast recipients",
    "parameterDescriptions": {
      "id": "The Broadcast ID.",
      "type": "The recipient event type to filter by.",
      "email": "Filter recipients whose email address contains this value.",
      "bounce_type": "Filter bounced recipients by bounce type. Only valid when `type` is `bounced`.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "broadcasts/list-clicked-links": {
    "accessPath": [
      "broadcasts",
      "listClickedLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/broadcasts/{id}/clicked-links",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a broadcast's clicked links",
    "parameterDescriptions": {
      "id": "The Broadcast ID.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "webhooks/list": {
    "accessPath": [
      "webhooks",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of webhooks",
    "parameterDescriptions": {
      "limit": "Maximum number of webhooks to return.",
      "after": "Pagination cursor to fetch results after this webhook ID. Cannot be used with 'before'.",
      "before": "Pagination cursor to fetch results before this webhook ID. Cannot be used with 'after'."
    }
  },
  "webhooks/create": {
    "accessPath": [
      "webhooks",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "events"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new webhook"
  },
  "webhooks/get": {
    "accessPath": [
      "webhooks",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single webhook",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID."
    }
  },
  "webhooks/update": {
    "accessPath": [
      "webhooks",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "events",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing webhook",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID."
    }
  },
  "webhooks/remove": {
    "accessPath": [
      "webhooks",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing webhook",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID."
    }
  },
  "webhooks/rotate-signing-secret": {
    "accessPath": [
      "webhooks",
      "rotateSigningSecret"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/webhooks/{webhook_id}/signing-secret/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rotate a webhook signing secret",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID."
    }
  },
  "webhooks/list-events": {
    "accessPath": [
      "webhooks",
      "listEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhooks/{webhook_id}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after"
    ],
    "description": "Retrieve a list of webhook events",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor."
    }
  },
  "webhooks/get-event": {
    "accessPath": [
      "webhooks",
      "getEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhooks/{webhook_id}/events/{event_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single webhook event",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID.",
      "event_id": "The Webhook Event ID."
    }
  },
  "webhooks/replay-event": {
    "accessPath": [
      "webhooks",
      "replayEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/webhooks/{webhook_id}/events/{event_id}/replay",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replay a webhook event",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID.",
      "event_id": "The Webhook Event ID."
    }
  },
  "webhooks/list-event-attempts": {
    "accessPath": [
      "webhooks",
      "listEventAttempts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhooks/{webhook_id}/events/{event_id}/attempts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after"
    ],
    "description": "Retrieve a list of webhook event attempts",
    "parameterDescriptions": {
      "webhook_id": "The Webhook ID.",
      "event_id": "The Webhook Event ID.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor."
    }
  },
  "segments/list": {
    "accessPath": [
      "segments",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of segments",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "segments/create": {
    "accessPath": [
      "segments",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "audience_id",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new segment"
  },
  "segments/get": {
    "accessPath": [
      "segments",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/segments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single segment",
    "parameterDescriptions": {
      "id": "The Segment ID."
    }
  },
  "segments/update": {
    "accessPath": [
      "segments",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/segments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing segment",
    "parameterDescriptions": {
      "id": "The Segment ID."
    }
  },
  "segments/remove": {
    "accessPath": [
      "segments",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/segments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing segment",
    "parameterDescriptions": {
      "id": "The Segment ID."
    }
  },
  "segments/list-contacts": {
    "accessPath": [
      "segments",
      "listContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/segments/{id}/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of contacts in a segment",
    "parameterDescriptions": {
      "id": "The Segment ID.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "topics/list": {
    "accessPath": [
      "topics",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/topics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of topics",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "topics/create": {
    "accessPath": [
      "topics",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "default_subscription",
      "description",
      "visibility"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/topics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new topic"
  },
  "topics/get": {
    "accessPath": [
      "topics",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/topics/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single topic",
    "parameterDescriptions": {
      "id": "The Topic ID."
    }
  },
  "topics/update": {
    "accessPath": [
      "topics",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "visibility"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/topics/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing topic",
    "parameterDescriptions": {
      "id": "The Topic ID."
    }
  },
  "topics/remove": {
    "accessPath": [
      "topics",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/topics/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing topic",
    "parameterDescriptions": {
      "id": "The Topic ID."
    }
  },
  "contact-properties/list": {
    "accessPath": [
      "contactProperties",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contact-properties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of contact properties",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "contact-properties/create": {
    "accessPath": [
      "contactProperties",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "key",
      "type",
      "fallback_value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contact-properties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new contact property"
  },
  "contact-properties/get": {
    "accessPath": [
      "contactProperties",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contact-properties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single contact property",
    "parameterDescriptions": {
      "id": "The Contact Property ID."
    }
  },
  "contact-properties/update": {
    "accessPath": [
      "contactProperties",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fallback_value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/contact-properties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing contact property",
    "parameterDescriptions": {
      "id": "The Contact Property ID."
    }
  },
  "contact-properties/remove": {
    "accessPath": [
      "contactProperties",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/contact-properties/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing contact property",
    "parameterDescriptions": {
      "id": "The Contact Property ID."
    }
  },
  "contacts/list-segments": {
    "accessPath": [
      "contacts",
      "listSegments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/{contact_id}/segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of segments for a contact",
    "parameterDescriptions": {
      "contact_id": "The Contact ID or email address.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "contacts/add-segment": {
    "accessPath": [
      "contacts",
      "addSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contacts/{contact_id}/segments/{segment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id",
      "segment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a contact to a segment",
    "parameterDescriptions": {
      "contact_id": "The Contact ID or email address.",
      "segment_id": "The Segment ID."
    }
  },
  "contacts/remove-segment": {
    "accessPath": [
      "contacts",
      "removeSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/contacts/{contact_id}/segments/{segment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id",
      "segment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a contact from a segment",
    "parameterDescriptions": {
      "contact_id": "The Contact ID or email address.",
      "segment_id": "The Segment ID."
    }
  },
  "contacts/list-topics": {
    "accessPath": [
      "contacts",
      "listTopics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/{contact_id}/topics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve topics for a contact",
    "parameterDescriptions": {
      "contact_id": "The Contact ID or email address.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "contacts/update-topics": {
    "accessPath": [
      "contacts",
      "updateTopics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/contacts/{contact_id}/topics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update topics for a contact",
    "parameterDescriptions": {
      "contact_id": "The Contact ID or email address."
    }
  },
  "logs/list": {
    "accessPath": [
      "logs",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of logs",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "logs/get": {
    "accessPath": [
      "logs",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/logs/{log_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "log_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single log",
    "parameterDescriptions": {
      "log_id": "The ID of the log."
    }
  },
  "automations/list": {
    "accessPath": [
      "automations",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/automations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of automations",
    "parameterDescriptions": {
      "status": "Filter automations by status.\n\n- `enabled`: the automation is on, and new runs start when its trigger event is received.\n- `disabled`: the automation is off, and no runs start or are in progress.\n- `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.\n",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "automations/create": {
    "accessPath": [
      "automations",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "status",
      "steps",
      "connections"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/automations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an automation"
  },
  "automations/get": {
    "accessPath": [
      "automations",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/automations/{automation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single automation",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation."
    }
  },
  "automations/update": {
    "accessPath": [
      "automations",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "status",
      "steps",
      "connections"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/automations/{automation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an automation",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation."
    }
  },
  "automations/remove": {
    "accessPath": [
      "automations",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/automations/{automation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an automation",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation."
    }
  },
  "automations/duplicate": {
    "accessPath": [
      "automations",
      "duplicate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/automations/{automation_id}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Duplicate an automation",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation."
    }
  },
  "automations/stop": {
    "accessPath": [
      "automations",
      "stop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "drain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/automations/{automation_id}/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop an automation",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation."
    }
  },
  "automations/list-runs": {
    "accessPath": [
      "automations",
      "listRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/automations/{automation_id}/runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of automation runs",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation.",
      "status": "Filter runs by status. Comma-separated list of: running, completed, failed, cancelled, quota_exceeded, skipped.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "automations/get-run": {
    "accessPath": [
      "automations",
      "getRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/automations/{automation_id}/runs/{run_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id",
      "run_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single automation run",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation.",
      "run_id": "The ID of the automation run."
    }
  },
  "automations/cancel-run": {
    "accessPath": [
      "automations",
      "cancelRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/automations/{automation_id}/runs/{run_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id",
      "run_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel an automation run",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation.",
      "run_id": "The ID of the automation run."
    }
  },
  "automations/retry-run": {
    "accessPath": [
      "automations",
      "retryRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/automations/{automation_id}/runs/{run_id}/retry",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "automation_id",
      "run_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retry an automation run",
    "parameterDescriptions": {
      "automation_id": "The ID of the automation.",
      "run_id": "The ID of the automation run."
    }
  },
  "events/list": {
    "accessPath": [
      "events",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of events",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "events/create": {
    "accessPath": [
      "events",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "schema"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an event"
  },
  "events/send": {
    "accessPath": [
      "events",
      "send"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event",
      "contact_id",
      "email",
      "payload"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/events/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an event",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for the request, so the event starts Automation runs only once. Keys are scoped to the event name and the contact (`contact_id` or `email`, compared case-insensitively), so the same key with another event or contact is a separate request, and the same contact sent once by `contact_id` and once by `email` counts as two requests. A retry with the same key within 24 hours returns the first successful response, with the `idempotent-replayed: true` header, and starts no runs, even if the `payload` changed. A failed request is not stored, so it can be retried with the same key. Reusing the key while the first request is still running returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/automations/trigger#avoid-duplicate-runs)"
    }
  },
  "events/get": {
    "accessPath": [
      "events",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/events/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single event",
    "parameterDescriptions": {
      "identifier": "The event ID (UUID) or event name."
    }
  },
  "events/update": {
    "accessPath": [
      "events",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "schema"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/events/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an event",
    "parameterDescriptions": {
      "identifier": "The event ID (UUID) or event name."
    }
  },
  "events/remove": {
    "accessPath": [
      "events",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/events/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an event",
    "parameterDescriptions": {
      "identifier": "The event ID (UUID) or event name."
    }
  },
  "suppressions/list": {
    "accessPath": [
      "suppressions",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/suppressions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "origin",
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of suppressions",
    "parameterDescriptions": {
      "origin": "Filter suppressions by origin.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "suppressions/add": {
    "accessPath": [
      "suppressions",
      "add"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/suppressions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a suppression"
  },
  "suppressions/batch-add": {
    "accessPath": [
      "suppressions",
      "batchAdd"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emails"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/suppressions/batch/add",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add up to 100 suppressions at once"
  },
  "suppressions/batch-remove": {
    "accessPath": [
      "suppressions",
      "batchRemove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emails",
      "ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/suppressions/batch/remove",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove up to 100 suppressions at once"
  },
  "suppressions/get": {
    "accessPath": [
      "suppressions",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/suppressions/{suppression}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "suppression"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single suppression by ID or email",
    "parameterDescriptions": {
      "suppression": "The Suppression ID or email address."
    }
  },
  "suppressions/remove": {
    "accessPath": [
      "suppressions",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/suppressions/{suppression}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "suppression"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a single suppression by ID or email",
    "parameterDescriptions": {
      "suppression": "The Suppression ID or email address."
    }
  },
  "usage/get": {
    "accessPath": [
      "usage",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve account usage"
  },
  "inboxes/list": {
    "accessPath": [
      "inboxes",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of inboxes",
    "parameterDescriptions": {
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "inboxes/create": {
    "accessPath": [
      "inboxes",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email_address",
      "name",
      "from_name",
      "forwarding"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an inbox"
  },
  "inboxes/get": {
    "accessPath": [
      "inboxes",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single inbox by ID or email address",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/update": {
    "accessPath": [
      "inboxes",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/inboxes/{inbox_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing inbox by ID or email address",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/remove": {
    "accessPath": [
      "inboxes",
      "remove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/inboxes/{inbox_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing inbox by ID or email address",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/get-agent": {
    "accessPath": [
      "inboxes",
      "getAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the agent settings for an inbox",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/update-agent": {
    "accessPath": [
      "inboxes",
      "updateAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/inboxes/{inbox_id}/agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the agent settings for an inbox",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/list-labels": {
    "accessPath": [
      "inboxes",
      "listLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a list of inbox labels",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/create-label": {
    "accessPath": [
      "inboxes",
      "createLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a label on an inbox",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/update-label": {
    "accessPath": [
      "inboxes",
      "updateLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/inboxes/{inbox_id}/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing inbox label",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "label_id": "The Label ID."
    }
  },
  "inboxes/remove-label": {
    "accessPath": [
      "inboxes",
      "removeLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/inboxes/{inbox_id}/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing inbox label",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "label_id": "The Label ID."
    }
  },
  "inboxes/list-threads": {
    "accessPath": [
      "inboxes",
      "listThreads"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/threads",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "folders",
      "labels",
      "read",
      "limit",
      "after",
      "before"
    ],
    "encodings": {
      "query:folders": {
        "explode": false
      },
      "query:labels": {
        "explode": false
      }
    },
    "description": "Retrieve a list of inbox threads",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "folders": "Comma-separated folders to list, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders, so a thread in `inbox` with an email you sent matches both `inbox` and `sent`. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them.",
      "labels": "Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error.",
      "read": "`true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "inboxes/search-threads": {
    "accessPath": [
      "inboxes",
      "searchThreads"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/threads/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "from",
      "to",
      "cc",
      "bcc",
      "has_attachment",
      "start_date",
      "end_date",
      "folders",
      "labels",
      "read",
      "limit",
      "after",
      "before"
    ],
    "encodings": {
      "query:from": {
        "explode": false
      },
      "query:to": {
        "explode": false
      },
      "query:cc": {
        "explode": false
      },
      "query:bcc": {
        "explode": false
      },
      "query:folders": {
        "explode": false
      },
      "query:labels": {
        "explode": false
      }
    },
    "description": "Search the threads of an inbox",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "query": "Free text to search for in the subject, body, sender, recipients, and attachment names. Every word must match. Wrap words in double quotes to match an exact phrase. Start a word or quoted phrase with `-` to exclude it. Max 256 characters and 32 words.",
      "from": "Comma-separated senders. Each value matches part of the sender's address or name, without case. Returns threads that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
      "to": "Comma-separated recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
      "cc": "Comma-separated CC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
      "bcc": "Comma-separated BCC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
      "has_attachment": "`true` matches emails with an attachment. `false` matches emails without one. Only the literal values `true` and `false` are accepted.",
      "start_date": "Matches emails sent on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset. An empty value returns a 422.",
      "end_date": "Matches emails sent on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. An empty value returns a 422.",
      "folders": "Comma-separated folders to search, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them.",
      "labels": "Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error.",
      "read": "`true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "inboxes/get-thread": {
    "accessPath": [
      "inboxes",
      "getThread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID."
    }
  },
  "inboxes/update-thread": {
    "accessPath": [
      "inboxes",
      "updateThread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID."
    }
  },
  "inboxes/remove-thread": {
    "accessPath": [
      "inboxes",
      "removeThread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID."
    }
  },
  "inboxes/add-thread-labels": {
    "accessPath": [
      "inboxes",
      "addThreadLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "labels"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add labels to an inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID."
    }
  },
  "inboxes/set-thread-labels": {
    "accessPath": [
      "inboxes",
      "setThreadLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "labels"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set the labels of an inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID."
    }
  },
  "inboxes/remove-thread-label": {
    "accessPath": [
      "inboxes",
      "removeThreadLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id",
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a label from an inbox thread",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID.",
      "label_id": "The Label ID."
    }
  },
  "inboxes/list-thread-emails": {
    "accessPath": [
      "inboxes",
      "listThreadEmails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of thread emails",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "inboxes/get-thread-email": {
    "accessPath": [
      "inboxes",
      "getThreadEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id",
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single thread email",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID.",
      "email_id": "The Email ID, as returned in `data[].id` by the list thread emails endpoint."
    }
  },
  "inboxes/reply-thread-email": {
    "accessPath": [
      "inboxes",
      "replyThreadEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id",
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reply to a thread email",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for the request, so the reply is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)",
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID.",
      "email_id": "The Email ID of the message to reply to, as returned in `data[].id` by the list thread emails endpoint."
    }
  },
  "inboxes/forward-thread-email": {
    "accessPath": [
      "inboxes",
      "forwardThreadEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "to",
      "cc",
      "bcc",
      "html",
      "text",
      "subject",
      "attachments",
      "headers"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "thread_id",
      "email_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Forward a thread email",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for the request, so the forward is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)",
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "thread_id": "The Thread ID.",
      "email_id": "The Email ID of the message to forward, as returned in `data[].id` by the list thread emails endpoint."
    }
  },
  "inboxes/list-drafts": {
    "accessPath": [
      "inboxes",
      "listDrafts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/drafts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "before"
    ],
    "description": "Retrieve a list of drafts",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "limit": "Number of items to return.",
      "after": "Return items after this cursor.",
      "before": "Return items before this cursor."
    }
  },
  "inboxes/create-draft": {
    "accessPath": [
      "inboxes",
      "createDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "to",
      "cc",
      "bcc",
      "subject",
      "html",
      "text",
      "attachments",
      "thread_id",
      "reply_to_email_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/drafts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a draft",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for the request, so the draft is created only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)",
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404."
    }
  },
  "inboxes/get-draft": {
    "accessPath": [
      "inboxes",
      "getDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/inboxes/{inbox_id}/drafts/{draft_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "draft_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a single draft",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "draft_id": "The Draft ID."
    }
  },
  "inboxes/update-draft": {
    "accessPath": [
      "inboxes",
      "updateDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/inboxes/{inbox_id}/drafts/{draft_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "draft_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing draft",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "draft_id": "The Draft ID."
    }
  },
  "inboxes/remove-draft": {
    "accessPath": [
      "inboxes",
      "removeDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/inboxes/{inbox_id}/drafts/{draft_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "draft_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an existing draft",
    "parameterDescriptions": {
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "draft_id": "The Draft ID."
    }
  },
  "inboxes/send-draft": {
    "accessPath": [
      "inboxes",
      "sendDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "headers"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/inboxes/{inbox_id}/drafts/{draft_id}/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "inbox_id",
      "draft_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a draft",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for the request, so the draft is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys)",
      "inbox_id": "The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.",
      "draft_id": "The Draft ID."
    }
  }
} satisfies ToolRuntimeMetadataMap;
