import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "apiKey": {
    "accessPath": [
      "apiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/api-key",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "API key"
  },
  "createContact": {
    "accessPath": [
      "createContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact"
  },
  "updateContact": {
    "accessPath": [
      "updateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/contacts/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a contact"
  },
  "findContact": {
    "accessPath": [
      "findContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contacts/find",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "userId"
    ],
    "description": "Find a contact",
    "parameterDescriptions": {
      "email": "Email address (URI-encoded)"
    }
  },
  "deleteContact": {
    "accessPath": [
      "deleteContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "userId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a contact"
  },
  "getSuppressionStatusForContact": {
    "accessPath": [
      "getSuppressionStatusForContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contacts/suppression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "userId"
    ],
    "description": "Get suppression status for a contact",
    "parameterDescriptions": {
      "email": "Email address (URI-encoded)"
    }
  },
  "removeContactFromSuppressionList": {
    "accessPath": [
      "removeContactFromSuppressionList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/contacts/suppression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "userId"
    ],
    "description": "Remove a contact from suppression list",
    "parameterDescriptions": {
      "email": "Email address (URI-encoded)"
    }
  },
  "listContactProperties": {
    "accessPath": [
      "listContactProperties"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contacts/properties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "list"
    ],
    "description": "List contact properties",
    "parameterDescriptions": {
      "list": "`all` (default) or `custom` (only custom contact properties)"
    }
  },
  "createContactProperty": {
    "accessPath": [
      "createContactProperty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/properties",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact property"
  },
  "listDedicatedSendingIpAddresses": {
    "accessPath": [
      "listDedicatedSendingIpAddresses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/dedicated-sending-ips",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List dedicated sending IP addresses"
  },
  "listMailingLists": {
    "accessPath": [
      "listMailingLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List mailing lists"
  },
  "sendEvent": {
    "accessPath": [
      "sendEvent"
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
    "routeTemplate": "/api/v1/events/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an event",
    "parameterDescriptions": {
      "Idempotency-Key": "Include a unique ID for this request (maximum 100 characters) to avoid duplicate emails.\n\nThe value should be a string of up to 100 characters and should be unique for each request. We recommend using V4 UUIDs or some other method with enough guaranteed entropy to avoid collisions during a 24 hour window.\n\nThis endpoint will return a `409 Conflict` response if the idempotency key has been used in the previous 24 hours."
    }
  },
  "sendTransactionalEmail": {
    "accessPath": [
      "sendTransactionalEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "transactionalId",
      "addToAudience",
      "dataVariables",
      "attachments"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a transactional email",
    "parameterDescriptions": {
      "Idempotency-Key": "Include a unique ID for this request (maximum 100 characters) to avoid duplicate emails.\n\nThe value should be a string of up to 100 characters and should be unique for each request. We recommend using V4 UUIDs or some other method with enough guaranteed entropy to avoid collisions during a 24 hour window.\n\nThis endpoint will return a `409 Conflict` response if the idempotency key has been used in the previous 24 hours."
    }
  },
  "listTransactionalEmails": {
    "accessPath": [
      "listTransactionalEmails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/transactional-emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List transactional emails",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createTransactionalEmail": {
    "accessPath": [
      "createTransactionalEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "transactionalGroupId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a transactional email"
  },
  "getTransactionalEmail": {
    "accessPath": [
      "getTransactionalEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/transactional-emails/{transactionalId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a transactional email",
    "parameterDescriptions": {
      "transactionalId": "The ID of the transactional email."
    }
  },
  "updateTransactionalEmail": {
    "accessPath": [
      "updateTransactionalEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "transactionalGroupId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-emails/{transactionalId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a transactional email",
    "parameterDescriptions": {
      "transactionalId": "The ID of the transactional email."
    }
  },
  "ensureDraftEmailMessage": {
    "accessPath": [
      "ensureDraftEmailMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-emails/{transactionalId}/draft",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ensure a draft email message",
    "parameterDescriptions": {
      "transactionalId": "The ID of the transactional email."
    }
  },
  "publishTransactionalEmailDraft": {
    "accessPath": [
      "publishTransactionalEmailDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-emails/{transactionalId}/publish",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Publish a transactional email draft",
    "parameterDescriptions": {
      "transactionalId": "The ID of the transactional email."
    }
  },
  "getTheme": {
    "accessPath": [
      "getTheme"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/themes/{themeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "themeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a theme",
    "parameterDescriptions": {
      "themeId": "The ID of the theme."
    }
  },
  "updateTheme": {
    "accessPath": [
      "updateTheme"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "styles"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/themes/{themeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "themeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a theme",
    "parameterDescriptions": {
      "themeId": "The ID of the theme."
    }
  },
  "listThemes": {
    "accessPath": [
      "listThemes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/themes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List themes",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createTheme": {
    "accessPath": [
      "createTheme"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "styles"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/themes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a theme"
  },
  "getComponent": {
    "accessPath": [
      "getComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/components/{componentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "componentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a component",
    "parameterDescriptions": {
      "componentId": "The ID of the component."
    }
  },
  "updateComponent": {
    "accessPath": [
      "updateComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "lmx"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/components/{componentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "componentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a component",
    "parameterDescriptions": {
      "componentId": "The ID of the component."
    }
  },
  "listComponents": {
    "accessPath": [
      "listComponents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/components",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List components",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createComponent": {
    "accessPath": [
      "createComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "lmx"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/components",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a component"
  },
  "getAudienceSegment": {
    "accessPath": [
      "getAudienceSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/audience-segments/{audienceSegmentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "audienceSegmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an audience segment",
    "parameterDescriptions": {
      "audienceSegmentId": "The ID of the audience segment."
    }
  },
  "listAudienceSegments": {
    "accessPath": [
      "listAudienceSegments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/audience-segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List audience segments",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createAudienceSegment": {
    "accessPath": [
      "createAudienceSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/audience-segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an audience segment"
  },
  "listCampaigns": {
    "accessPath": [
      "listCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List campaigns",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createCampaign": {
    "accessPath": [
      "createCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "campaignGroupId",
      "mailingListId",
      "audienceSegmentId",
      "audienceFilter",
      "scheduling"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a campaign"
  },
  "getCampaign": {
    "accessPath": [
      "getCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/campaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign."
    }
  },
  "updateCampaign": {
    "accessPath": [
      "updateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "campaignGroupId",
      "mailingListId",
      "audienceSegmentId",
      "audienceFilter",
      "scheduling"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/campaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign."
    }
  },
  "getEmailMessage": {
    "accessPath": [
      "getEmailMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/email-messages/{emailMessageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "emailMessageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an email message",
    "parameterDescriptions": {
      "emailMessageId": "The ID of the email message."
    }
  },
  "updateEmailMessage": {
    "accessPath": [
      "updateEmailMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId",
      "subject",
      "previewText",
      "fromName",
      "fromEmail",
      "replyToEmail",
      "ccEmail",
      "bccEmail",
      "languageCode",
      "emailFormat",
      "lmx",
      "contactPropertiesFallbacks",
      "eventPropertiesFallbacks",
      "dataVariablesFallbacks"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/email-messages/{emailMessageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "emailMessageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an email message",
    "parameterDescriptions": {
      "emailMessageId": "The ID of the email message."
    }
  },
  "sendPreviewOfEmailMessage": {
    "accessPath": [
      "sendPreviewOfEmailMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emails",
      "contactProperties",
      "eventProperties",
      "dataVariables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/email-messages/{emailMessageId}/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "emailMessageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a preview of an email message",
    "parameterDescriptions": {
      "emailMessageId": "The ID of the email message."
    }
  },
  "runGuardianChecksOnEmailMessage": {
    "accessPath": [
      "runGuardianChecksOnEmailMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/email-messages/{emailMessageId}/guardian",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "emailMessageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run Guardian checks on an email message",
    "parameterDescriptions": {
      "emailMessageId": "The ID of the email message."
    }
  },
  "listWorkflows": {
    "accessPath": [
      "listWorkflows"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workflows",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List workflows",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createWorkflow": {
    "accessPath": [
      "createWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "mailingListId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a workflow"
  },
  "getWorkflow": {
    "accessPath": [
      "getWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workflows/{workflowId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workflow",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow."
    }
  },
  "updateWorkflow": {
    "accessPath": [
      "updateWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows/{workflowId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a workflow",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow."
    }
  },
  "changeWorkflowMailingList": {
    "accessPath": [
      "changeWorkflowMailingList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId",
      "mailingListId",
      "dryRun",
      "queuedContactPolicy"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows/{workflowId}/mailing-list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Change workflow mailing list",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow."
    }
  },
  "createWorkflowNode": {
    "accessPath": [
      "createWorkflowNode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a workflow node",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow."
    }
  },
  "addBranch": {
    "accessPath": [
      "addBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes/{nodeId}/add-branch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId",
      "nodeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a branch",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow.",
      "nodeId": "The ID of the BranchNode or ExperimentBranchNode that should receive one new child."
    }
  },
  "getWorkflowNode": {
    "accessPath": [
      "getWorkflowNode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes/{nodeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId",
      "nodeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workflow node",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow.",
      "nodeId": "The ID of the workflow node."
    }
  },
  "updateWorkflowNode": {
    "accessPath": [
      "updateWorkflowNode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId",
      "payload"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes/{nodeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId",
      "nodeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a workflow node",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow.",
      "nodeId": "The ID of the workflow node."
    }
  },
  "deleteWorkflowNode": {
    "accessPath": [
      "deleteWorkflowNode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId",
      "dryRun",
      "queuedContactPolicy"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes/{nodeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId",
      "nodeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a workflow node",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow.",
      "nodeId": "The ID of the workflow node."
    }
  },
  "deleteWorkflowNodesRecursively": {
    "accessPath": [
      "deleteWorkflowNodesRecursively"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expectedRevisionId",
      "dryRun",
      "queuedContactPolicy"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/workflows/{workflowId}/nodes/{nodeId}/recursive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflowId",
      "nodeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workflow nodes recursively",
    "parameterDescriptions": {
      "workflowId": "The ID of the workflow.",
      "nodeId": "The root node ID of the subtree to delete."
    }
  },
  "listEventPatterns": {
    "accessPath": [
      "listEventPatterns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/event-patterns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List event patterns",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "getEventPatternByName": {
    "accessPath": [
      "getEventPatternByName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/event-patterns/by-name/{eventName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "eventName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an event pattern by name",
    "parameterDescriptions": {
      "eventName": "The exact event name. Event names are case-sensitive and should be URL-encoded if they contain special characters."
    }
  },
  "getEventPatternById": {
    "accessPath": [
      "getEventPatternById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/event-patterns/{eventPatternId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "eventPatternId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an event pattern by ID",
    "parameterDescriptions": {
      "eventPatternId": "The ID of the event pattern."
    }
  },
  "listCampaignGroups": {
    "accessPath": [
      "listCampaignGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/campaign-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List campaign groups",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createCampaignGroup": {
    "accessPath": [
      "createCampaignGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/campaign-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a campaign group"
  },
  "getCampaignGroup": {
    "accessPath": [
      "getCampaignGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/campaign-groups/{campaignGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a campaign group",
    "parameterDescriptions": {
      "campaignGroupId": "The ID of the campaign group."
    }
  },
  "updateCampaignGroup": {
    "accessPath": [
      "updateCampaignGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/campaign-groups/{campaignGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a campaign group",
    "parameterDescriptions": {
      "campaignGroupId": "The ID of the campaign group."
    }
  },
  "listTransactionalGroups": {
    "accessPath": [
      "listTransactionalGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/transactional-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "perPage",
      "cursor"
    ],
    "description": "List transactional groups",
    "parameterDescriptions": {
      "perPage": "How many results to return in each request. Must be between 10 and 50. Default is 20.",
      "cursor": "A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response."
    }
  },
  "createTransactionalGroup": {
    "accessPath": [
      "createTransactionalGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a transactional group"
  },
  "getTransactionalGroup": {
    "accessPath": [
      "getTransactionalGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/transactional-groups/{transactionalGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a transactional group",
    "parameterDescriptions": {
      "transactionalGroupId": "The ID of the transactional group."
    }
  },
  "updateTransactionalGroup": {
    "accessPath": [
      "updateTransactionalGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/transactional-groups/{transactionalGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transactionalGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a transactional group",
    "parameterDescriptions": {
      "transactionalGroupId": "The ID of the transactional group."
    }
  },
  "createUpload": {
    "accessPath": [
      "createUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contentType",
      "contentLength"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/uploads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an upload"
  },
  "completeUpload": {
    "accessPath": [
      "completeUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/uploads/{emailAssetId}/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "emailAssetId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Complete an upload",
    "parameterDescriptions": {
      "emailAssetId": "The `emailAssetId` returned when the upload was created via `POST /v1/uploads`."
    }
  }
} satisfies ToolRuntimeMetadataMap;
