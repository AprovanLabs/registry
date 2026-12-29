import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get-account-details": {
    "accessPath": [
      "getAccountDetails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get account details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-account": {
    "accessPath": [
      "updateAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "locale",
      "domain",
      "support_email",
      "auto_resolve_after",
      "auto_resolve_message",
      "auto_resolve_ignore_waiting",
      "industry",
      "company_size",
      "timezone"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-account-audit-logs": {
    "accessPath": [
      "getAccountAuditLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/audit_logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "q",
      "types",
      "since",
      "until",
      "sort"
    ],
    "description": "List Audit Logs in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "page": "Page number for pagination",
      "q": "Filter entries by the name or email of the user who performed the action",
      "types": "Filter entries by the type of the audited record",
      "since": "Only return entries created at or after this unix timestamp",
      "until": "Only return entries created at or before this unix timestamp",
      "sort": "Order of the entries by creation time"
    }
  },
  "list-all-account-agent-bots": {
    "accessPath": [
      "listAllAccountAgentBots"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/agent_bots",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all AgentBots",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-an-account-agent-bot": {
    "accessPath": [
      "createAnAccountAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "outgoing_url",
      "avatar",
      "avatar_url",
      "bot_type",
      "bot_config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/agent_bots",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an Agent Bot",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-account-agent-bot": {
    "accessPath": [
      "getDetailsOfASingleAccountAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/agent_bots/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an agent bot details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the agentbot to be updated"
    }
  },
  "update-an-account-agent-bot": {
    "accessPath": [
      "updateAnAccountAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "outgoing_url",
      "avatar",
      "avatar_url",
      "bot_type",
      "bot_config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/agent_bots/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an agent bot",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the agentbot to be updated"
    }
  },
  "delete-an-account-agent-bot": {
    "accessPath": [
      "deleteAnAccountAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/agent_bots/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an AgentBot",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the agentbot to be updated"
    }
  },
  "get-account-agents": {
    "accessPath": [
      "getAccountAgents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/agents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Agents in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "add-new-agent-to-account": {
    "accessPath": [
      "addNewAgentToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "email",
      "role",
      "availability",
      "auto_offline"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/agents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a New Agent",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-agent-in-account": {
    "accessPath": [
      "updateAgentInAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role",
      "availability",
      "auto_offline"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/agents/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Agent in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the agent to be updated."
    }
  },
  "delete-agent-from-account": {
    "accessPath": [
      "deleteAgentFromAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/agents/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an Agent from Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the agent to be deleted."
    }
  },
  "get-account-canned-response": {
    "accessPath": [
      "getAccountCannedResponse"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/canned_responses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all Canned Responses in an Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "add-new-canned-response-to-account": {
    "accessPath": [
      "addNewCannedResponseToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "short_code",
      "visibility",
      "files"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/canned_responses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a New Canned Response",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-canned-response-in-account": {
    "accessPath": [
      "updateCannedResponseInAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "short_code",
      "visibility",
      "files"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/canned_responses/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Canned Response in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the canned response to be updated."
    }
  },
  "delete-canned-response-from-account": {
    "accessPath": [
      "deleteCannedResponseFromAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/canned_responses/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a Canned Response from Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the canned response to be deleted"
    }
  },
  "get-account-custom-attribute": {
    "accessPath": [
      "getAccountCustomAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_attribute_definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "attribute_model"
    ],
    "description": "List all custom attributes in an account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "attribute_model": "conversation_attribute(0)/contact_attribute(1)"
    }
  },
  "add-new-custom-attribute-to-account": {
    "accessPath": [
      "addNewCustomAttributeToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attribute_display_name",
      "attribute_display_type",
      "attribute_description",
      "attribute_key",
      "attribute_values",
      "attribute_model",
      "regex_pattern",
      "regex_cue"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_attribute_definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new custom attribute",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-custom-attribute": {
    "accessPath": [
      "getDetailsOfASingleCustomAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a custom attribute details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the custom attribute to be updated."
    }
  },
  "update-custom-attribute-in-account": {
    "accessPath": [
      "updateCustomAttributeInAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attribute_display_name",
      "attribute_display_type",
      "attribute_description",
      "attribute_key",
      "attribute_values",
      "attribute_model",
      "regex_pattern",
      "regex_cue"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update custom attribute in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the custom attribute to be updated."
    }
  },
  "delete-custom-attribute-from-account": {
    "accessPath": [
      "deleteCustomAttributeFromAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a custom attribute from account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the custom attribute to be deleted"
    }
  },
  "contactList": {
    "accessPath": [
      "contactList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort",
      "page"
    ],
    "description": "List Contacts",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "sort": "The attribute by which list should be sorted",
      "page": "The page parameter"
    }
  },
  "contactCreate": {
    "accessPath": [
      "contactCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox_id",
      "name",
      "email",
      "blocked",
      "phone_number",
      "avatar",
      "avatar_url",
      "identifier",
      "additional_attributes",
      "custom_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Contact",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "contactDetails": {
    "accessPath": [
      "contactDetails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Show Contact",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contactUpdate": {
    "accessPath": [
      "contactUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "email",
      "blocked",
      "phone_number",
      "avatar",
      "avatar_url",
      "identifier",
      "additional_attributes",
      "custom_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Contact",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contactDelete": {
    "accessPath": [
      "contactDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Contact",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contactConversations": {
    "accessPath": [
      "contactConversations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Contact Conversations",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "list-all-labels-of-a-contact": {
    "accessPath": [
      "listAllLabelsOfAContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Labels",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contact-add-labels": {
    "accessPath": [
      "contactAddLabels"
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
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Labels",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contactSearch": {
    "accessPath": [
      "contactSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort",
      "page"
    ],
    "description": "Search Contacts",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "q": "Search using contact `name`, `identifier`, `email` or `phone number`",
      "sort": "The attribute by which list should be sorted",
      "page": "The page parameter"
    }
  },
  "contactExport": {
    "accessPath": [
      "contactExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Queue a contact export from Contacts",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "contactFilter": {
    "accessPath": [
      "contactFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "payload"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/filter",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page"
    ],
    "description": "Contact Filter",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "contactInboxCreation": {
    "accessPath": [
      "contactInboxCreation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox_id",
      "source_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}/contact_inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create contact inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "contactableInboxesGet": {
    "accessPath": [
      "contactableInboxesGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/contacts/{id}/contactable_inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Contactable Inboxes",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the contact"
    }
  },
  "dataExportList": {
    "accessPath": [
      "dataExportList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "before_id"
    ],
    "description": "List data exports",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "contactExportCreate": {
    "accessPath": [
      "contactExportCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a data export",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "conversationExportPreview": {
    "accessPath": [
      "conversationExportPreview"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data_type",
      "columns",
      "include_message_history",
      "filters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Preview conversation export",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "dataExportShow": {
    "accessPath": [
      "dataExportShow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View a data export",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "dataExportRetry": {
    "accessPath": [
      "dataExportRetry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports/{id}/retry",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retry a failed or stalled export",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "dataExportDownload": {
    "accessPath": [
      "dataExportDownload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/data_exports/{id}/download",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download an export",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "contactMerge": {
    "accessPath": [
      "contactMerge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "base_contact_id",
      "mergee_contact_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/actions/contact_merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge Contacts",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-account-automation-rule": {
    "accessPath": [
      "getAccountAutomationRule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/automation_rules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page"
    ],
    "description": "List all automation rules in an account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "page": "The page parameter"
    }
  },
  "add-new-automation-rule-to-account": {
    "accessPath": [
      "addNewAutomationRuleToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "event_name",
      "active",
      "actions",
      "conditions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/automation_rules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new automation rule",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-automation-rule": {
    "accessPath": [
      "getDetailsOfASingleAutomationRule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/automation_rules/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a automation rule details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the automation rule to be updated."
    }
  },
  "update-automation-rule-in-account": {
    "accessPath": [
      "updateAutomationRuleInAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "event_name",
      "active",
      "actions",
      "conditions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/automation_rules/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update automation rule in Account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the automation rule to be updated."
    }
  },
  "delete-automation-rule-from-account": {
    "accessPath": [
      "deleteAutomationRuleFromAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/automation_rules/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a automation rule from account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "The ID of the automation rule to be deleted"
    }
  },
  "get-portal": {
    "accessPath": [
      "getPortal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all portals in an account",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "add-new-portal-to-account": {
    "accessPath": [
      "addNewPortalToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "color",
      "custom_domain",
      "header_text",
      "homepage_link",
      "name",
      "page_title",
      "slug",
      "archived",
      "config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new portal",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-portal": {
    "accessPath": [
      "getDetailsOfASinglePortal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals/{portal_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "portal_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a portal details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "portal_slug": "The slug of the portal. The numeric portal ID is not accepted."
    }
  },
  "update-portal-to-account": {
    "accessPath": [
      "updatePortalToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "color",
      "custom_domain",
      "header_text",
      "homepage_link",
      "name",
      "page_title",
      "slug",
      "archived",
      "config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals/{portal_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "portal_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a portal",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "portal_slug": "The slug of the portal. The numeric portal ID is not accepted."
    }
  },
  "add-new-category-to-account": {
    "accessPath": [
      "addNewCategoryToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "position",
      "slug",
      "locale",
      "icon",
      "parent_category_id",
      "associated_category_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals/{portal_slug}/categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "portal_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new category",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "portal_slug": "The slug of the portal. The numeric portal ID is not accepted."
    }
  },
  "add-new-article-to-account": {
    "accessPath": [
      "addNewArticleToAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "slug",
      "position",
      "content",
      "description",
      "category_id",
      "author_id",
      "associated_article_id",
      "status",
      "locale",
      "meta"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/portals/{portal_slug}/articles",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "portal_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new article",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "portal_slug": "The slug of the portal. The numeric portal ID is not accepted."
    }
  },
  "conversationListMeta": {
    "accessPath": [
      "conversationListMeta"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/meta",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "q",
      "inbox_id",
      "team_id",
      "labels"
    ],
    "description": "Get Conversation Counts",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "status": "Filter by conversation status.",
      "q": "Filters conversations with messages containing the search term"
    }
  },
  "conversationList": {
    "accessPath": [
      "conversationList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "assignee_type",
      "status",
      "sort_by",
      "q",
      "inbox_id",
      "team_id",
      "labels",
      "page"
    ],
    "description": "Conversations List",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "assignee_type": "Filter conversations by assignee type.",
      "status": "Filter by conversation status.",
      "sort_by": "Order conversations before pagination. Last message sorting requires the account feature and places conversations without public messages last.",
      "q": "Filters conversations with messages containing the search term",
      "page": "paginate through conversations"
    }
  },
  "newConversation": {
    "accessPath": [
      "newConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "source_id",
      "inbox_id",
      "contact_id",
      "additional_attributes",
      "custom_attributes",
      "status",
      "assignee_id",
      "team_id",
      "snoozed_until",
      "message"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create New Conversation",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "conversationFilter": {
    "accessPath": [
      "conversationFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "payload"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/filter",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "sort_by"
    ],
    "description": "Conversations Filter",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "sort_by": "Order conversations before pagination. Last message sorting requires the account feature and places conversations without public messages last."
    }
  },
  "get-details-of-a-conversation": {
    "accessPath": [
      "getDetailsOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Conversation Details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "update-conversation": {
    "accessPath": [
      "updateConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "priority",
      "sla_policy_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Conversation",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "toggle-status-of-a-conversation": {
    "accessPath": [
      "toggleStatusOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "snoozed_until"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Toggle Status",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "toggle-priority-of-a-conversation": {
    "accessPath": [
      "togglePriorityOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_priority",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Toggle Priority",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "toggle-typing-status-of-a-conversation": {
    "accessPath": [
      "toggleTypingStatusOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "typing_status",
      "is_private"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_typing_status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Toggle Typing Status",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "conversationUpdateLastSeen": {
    "accessPath": [
      "conversationUpdateLastSeen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/update_last_seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Last Seen",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "update-custom-attributes-of-a-conversation": {
    "accessPath": [
      "updateCustomAttributesOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_attributes",
      "merge"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/custom_attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Custom Attributes",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "destroy-custom-attributes-of-a-conversation": {
    "accessPath": [
      "destroyCustomAttributesOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/destroy_custom_attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Destroy Custom Attributes",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "assign-a-conversation": {
    "accessPath": [
      "assignAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "assignee_id",
      "team_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/assignments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Assign Conversation",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "list-all-labels-of-a-conversation": {
    "accessPath": [
      "listAllLabelsOfAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Labels",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "conversation-add-labels": {
    "accessPath": [
      "conversationAddLabels"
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
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Labels",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "get-conversation-reporting-events": {
    "accessPath": [
      "getConversationReportingEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/reporting_events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Conversation Reporting Events",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "getAccountBrandedEmailLayout": {
    "accessPath": [
      "getAccountBrandedEmailLayout"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/branded_email_layout",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get account branded email layout",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "updateAccountBrandedEmailLayout": {
    "accessPath": [
      "updateAccountBrandedEmailLayout"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branded_email_layout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/branded_email_layout",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update account branded email layout",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "listAllInboxes": {
    "accessPath": [
      "listAllInboxes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all inboxes",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "inboxCreation": {
    "accessPath": [
      "inboxCreation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "avatar",
      "greeting_enabled",
      "greeting_message",
      "enable_email_collect",
      "csat_survey_enabled",
      "csat_config",
      "enable_auto_assignment",
      "working_hours_enabled",
      "out_of_office_message",
      "timezone",
      "allow_messages_after_resolved",
      "lock_to_single_conversation",
      "portal_id",
      "sender_name_type",
      "business_name",
      "channel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "GetInbox": {
    "accessPath": [
      "getInbox"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the inbox"
    }
  },
  "updateInbox": {
    "accessPath": [
      "updateInbox"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "avatar",
      "greeting_enabled",
      "greeting_message",
      "enable_email_collect",
      "csat_survey_enabled",
      "csat_config",
      "enable_auto_assignment",
      "working_hours_enabled",
      "out_of_office_message",
      "timezone",
      "allow_messages_after_resolved",
      "lock_to_single_conversation",
      "portal_id",
      "sender_name_type",
      "business_name",
      "branded_email_layout",
      "channel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the inbox"
    }
  },
  "listWhatsappMessageTemplates": {
    "accessPath": [
      "listWhatsappMessageTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes/{id}/message_templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "List WhatsApp message templates",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the native or Twilio WhatsApp inbox",
      "name": "Exact template name to filter by"
    }
  },
  "getInboxAgentBot": {
    "accessPath": [
      "getInboxAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes/{id}/agent_bot",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Show Inbox Agent Bot",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the inbox"
    }
  },
  "updateAgentBot": {
    "accessPath": [
      "updateAgentBot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "agent_bot"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/inboxes/{id}/set_agent_bot",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or remove agent bot",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the inbox"
    }
  },
  "get-inbox-members": {
    "accessPath": [
      "getInboxMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/inbox_members/{inbox_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "inbox_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Agents in Inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "inbox_id": "The ID of the Inbox"
    }
  },
  "add-new-agent-to-inbox": {
    "accessPath": [
      "addNewAgentToInbox"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox_id",
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/inbox_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a New Agent",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-agents-in-inbox": {
    "accessPath": [
      "updateAgentsInInbox"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox_id",
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/inbox_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Agents in Inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "delete-agent-in-inbox": {
    "accessPath": [
      "deleteAgentInInbox"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox_id",
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/inbox_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an Agent from Inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "list-all-labels": {
    "accessPath": [
      "listAllLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all labels",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-a-label": {
    "accessPath": [
      "createALabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "description",
      "color",
      "show_on_sidebar"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a label",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-label": {
    "accessPath": [
      "getDetailsOfASingleLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a label",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the label"
    }
  },
  "update-a-label": {
    "accessPath": [
      "updateALabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "description",
      "color",
      "show_on_sidebar"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a label",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the label"
    }
  },
  "delete-a-label": {
    "accessPath": [
      "deleteALabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a label",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "ID of the label"
    }
  },
  "list-all-messages": {
    "accessPath": [
      "listAllMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before"
    ],
    "description": "Get messages",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation",
      "after": "Fetch messages after the message with this ID. Returns up to 100 messages in ascending order.",
      "before": "Fetch messages before the message with this ID. Returns up to 20 messages in ascending order."
    }
  },
  "create-a-new-message-in-a-conversation": {
    "accessPath": [
      "createANewMessageInAConversation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "message_type",
      "private",
      "content_type",
      "content_attributes",
      "source_id",
      "sender_type",
      "sender_id",
      "echo_id",
      "campaign_id",
      "template_params"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create New Message",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation"
    }
  },
  "update-message-status": {
    "accessPath": [
      "updateMessageStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "external_error"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id",
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update message status",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation",
      "message_id": "The numeric ID of the message"
    }
  },
  "delete-a-message": {
    "accessPath": [
      "deleteAMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "conversation_id",
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a message",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "conversation_id": "The numeric ID of the conversation",
      "message_id": "The numeric ID of the message"
    }
  },
  "get-details-of-all-integrations": {
    "accessPath": [
      "getDetailsOfAllIntegrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/integrations/apps",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all the Integrations",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-an-integration-hook": {
    "accessPath": [
      "createAnIntegrationHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "app_id",
      "inbox_id",
      "status",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/integrations/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an integration hook",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-an-integrations-hook": {
    "accessPath": [
      "updateAnIntegrationsHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an Integration Hook",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "hook_id": "The numeric ID of the integration hook"
    }
  },
  "delete-an-integration-hook": {
    "accessPath": [
      "deleteAnIntegrationHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an Integration Hook",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "hook_id": "The numeric ID of the integration hook"
    }
  },
  "fetchProfile": {
    "accessPath": [
      "fetchProfile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/profile",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch user profile"
  },
  "updateProfile": {
    "accessPath": [
      "updateProfile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "profile"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/profile",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update user profile"
  },
  "list-all-teams": {
    "accessPath": [
      "listAllTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all teams",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-a-team": {
    "accessPath": [
      "createATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "allow_auto_assign",
      "icon",
      "icon_color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-details-of-a-single-team": {
    "accessPath": [
      "getDetailsOfASingleTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a team details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "update-a-team": {
    "accessPath": [
      "updateATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "allow_auto_assign",
      "icon",
      "icon_color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "delete-a-team": {
    "accessPath": [
      "deleteATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "get-team-members": {
    "accessPath": [
      "getTeamMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}/team_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Agents in Team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "add-new-agent-to-team": {
    "accessPath": [
      "addNewAgentToTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}/team_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a New Agent",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "update-agents-in-team": {
    "accessPath": [
      "updateAgentsInTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}/team_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Agents in Team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "delete-agent-in-team": {
    "accessPath": [
      "deleteAgentInTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/teams/{team_id}/team_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an Agent from Team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "team_id": "The ID of the team to be updated"
    }
  },
  "list-all-filters": {
    "accessPath": [
      "listAllFilters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_filters",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_type"
    ],
    "description": "List all custom filters",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "filter_type": "The type of custom filter"
    }
  },
  "create-a-custom-filter": {
    "accessPath": [
      "createACustomFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "query"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_filters",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_type"
    ],
    "description": "Create a custom filter",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "filter_type": "The type of custom filter"
    }
  },
  "get-details-of-a-single-custom-filter": {
    "accessPath": [
      "getDetailsOfASingleCustomFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "custom_filter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a custom filter details",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "custom_filter_id": "The numeric ID of the custom filter"
    }
  },
  "update-a-custom-filter": {
    "accessPath": [
      "updateACustomFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "query"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "custom_filter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a custom filter",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "custom_filter_id": "The numeric ID of the custom filter"
    }
  },
  "delete-a-custom-filter": {
    "accessPath": [
      "deleteACustomFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "custom_filter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a custom filter",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "custom_filter_id": "The numeric ID of the custom filter"
    }
  },
  "list-all-webhooks": {
    "accessPath": [
      "listAllWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all webhooks",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-a-webhook": {
    "accessPath": [
      "createAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "name",
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a webhook",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "update-a-webhook": {
    "accessPath": [
      "updateAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "name",
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook object",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "webhook_id": "The numeric ID of the webhook"
    }
  },
  "delete-a-webhook": {
    "accessPath": [
      "deleteAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "webhook_id": "The numeric ID of the webhook"
    }
  },
  "get-account-reporting-events": {
    "accessPath": [
      "getAccountReportingEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/reporting_events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "since",
      "until",
      "inbox_id",
      "user_id",
      "name"
    ],
    "description": "Account Reporting Events",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "page": "The page parameter",
      "since": "The timestamp from where events should start (Unix timestamp in seconds)",
      "until": "The timestamp from where events should stop (Unix timestamp in seconds)",
      "inbox_id": "Filter events by inbox ID",
      "user_id": "Filter events by user/agent ID",
      "name": "Filter events by event name (e.g., first_response, resolution, reply_time)"
    }
  },
  "list-all-conversation-statistics": {
    "accessPath": [
      "listAllConversationStatistics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "metric",
      "type",
      "id",
      "since",
      "until"
    ],
    "description": "Get Account reports",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "metric": "The type of metric",
      "type": "Type of report",
      "id": "The Id of specific object in case of agent/inbox/label",
      "since": "The timestamp from where report should start.",
      "until": "The timestamp from where report should stop."
    }
  },
  "list-all-conversation-statistics-summary": {
    "accessPath": [
      "listAllConversationStatisticsSummary"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/summary",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "id",
      "since",
      "until"
    ],
    "description": "Get Account reports summary",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "type": "Type of report",
      "id": "The Id of specific object in case of agent/inbox/label",
      "since": "The timestamp from where report should start.",
      "until": "The timestamp from where report should stop."
    }
  },
  "get-account-conversation-metrics": {
    "accessPath": [
      "getAccountConversationMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type"
    ],
    "description": "Account Conversation Metrics",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "type": "Type of report"
    }
  },
  "get-agent-conversation-metrics": {
    "accessPath": [
      "getAgentConversationMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/conversations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "user_id"
    ],
    "description": "Agent Conversation Metrics",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "type": "Type of report",
      "user_id": "The numeric ID of the user"
    }
  },
  "get-channel-summary-report": {
    "accessPath": [
      "getChannelSummaryReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/summary_reports/channel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until"
    ],
    "description": "Get conversation statistics grouped by channel type",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp)."
    }
  },
  "get-inbox-summary-report": {
    "accessPath": [
      "getInboxSummaryReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/summary_reports/inbox",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "business_hours"
    ],
    "description": "Get conversation statistics grouped by inbox",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp).",
      "business_hours": "Whether to calculate metrics using business hours only."
    }
  },
  "get-agent-summary-report": {
    "accessPath": [
      "getAgentSummaryReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/summary_reports/agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "business_hours"
    ],
    "description": "Get conversation statistics grouped by agent",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp).",
      "business_hours": "Whether to calculate metrics using business hours only."
    }
  },
  "get-team-summary-report": {
    "accessPath": [
      "getTeamSummaryReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/summary_reports/team",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "business_hours"
    ],
    "description": "Get conversation statistics grouped by team",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp).",
      "business_hours": "Whether to calculate metrics using business hours only."
    }
  },
  "get-first-response-time-distribution": {
    "accessPath": [
      "getFirstResponseTimeDistribution"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/first_response_time_distribution",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until"
    ],
    "description": "Get first response time distribution by channel",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp)."
    }
  },
  "get-inbox-label-matrix": {
    "accessPath": [
      "getInboxLabelMatrix"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/inbox_label_matrix",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "inbox_ids",
      "label_ids"
    ],
    "description": "Get inbox-label matrix report",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp).",
      "inbox_ids": "Filter by specific inbox IDs.",
      "label_ids": "Filter by specific label IDs."
    }
  },
  "get-outgoing-messages-count": {
    "accessPath": [
      "getOutgoingMessagesCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/accounts/{account_id}/reports/outgoing_messages_count",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "group_by"
    ],
    "description": "Get outgoing messages count grouped by entity",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "since": "The timestamp from where report should start (Unix timestamp).",
      "until": "The timestamp from where report should stop (Unix timestamp).",
      "group_by": "The entity to group outgoing message counts by."
    }
  },
  "list-campaigns": {
    "accessPath": [
      "listCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List campaigns",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "create-campaign": {
    "accessPath": [
      "createCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "campaign"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/{account_id}/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a campaign",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account"
    }
  },
  "get-campaign": {
    "accessPath": [
      "getCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/campaigns/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a campaign",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "Account-scoped campaign ID returned by the campaign API."
    }
  },
  "update-campaign": {
    "accessPath": [
      "updateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "campaign"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}/campaigns/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a campaign",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "Account-scoped campaign ID returned by the campaign API."
    }
  },
  "delete-campaign": {
    "accessPath": [
      "deleteCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/accounts/{account_id}/campaigns/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a campaign",
    "parameterDescriptions": {
      "account_id": "The numeric ID of the account",
      "id": "Account-scoped campaign ID returned by the campaign API."
    }
  }
} satisfies ToolRuntimeMetadataMap;
