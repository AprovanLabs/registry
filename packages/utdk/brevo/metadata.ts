import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getAccount": {
    "accessPath": [
      "getAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/account",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get account details"
  },
  "getSenders": {
    "accessPath": [
      "getSenders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/senders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ip",
      "domain"
    ],
    "description": "Get email senders",
    "parameterDescriptions": {
      "ip": "Filter your senders for a specific ip. **Available for dedicated IP usage only**\n",
      "domain": "Filter your senders for a specific domain"
    }
  },
  "createSender": {
    "accessPath": [
      "createSender"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "ips",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/senders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create email sender"
  },
  "getDomains": {
    "accessPath": [
      "getDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/senders/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the list of all sender domains"
  },
  "createDomain": {
    "accessPath": [
      "createDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/senders/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new sender domain"
  },
  "getDomainConfiguration": {
    "accessPath": [
      "getDomainConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/senders/domains/{domainName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domainName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a sender domain configuration",
    "parameterDescriptions": {
      "domainName": "Domain name"
    }
  },
  "deleteDomain": {
    "accessPath": [
      "deleteDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/senders/domains/{domainName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domainName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a sender domain",
    "parameterDescriptions": {
      "domainName": "Domain name"
    }
  },
  "authenticateDomain": {
    "accessPath": [
      "authenticateDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/senders/domains/{domainName}/authenticate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domainName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Authenticate a sender domain",
    "parameterDescriptions": {
      "domainName": "Domain name"
    }
  },
  "getIps": {
    "accessPath": [
      "getIps"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/senders/ips",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all the dedicated IPs for your account"
  },
  "updateSender": {
    "accessPath": [
      "updateSender"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "ips",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/senders/{senderId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "senderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a sender",
    "parameterDescriptions": {
      "senderId": "Id of the sender"
    }
  },
  "deleteSender": {
    "accessPath": [
      "deleteSender"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/senders/{senderId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "senderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a sender",
    "parameterDescriptions": {
      "senderId": "Id of the sender"
    }
  },
  "getIpsFromSender": {
    "accessPath": [
      "getIpsFromSender"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/senders/{senderId}/ips",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "senderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all the dedicated IPs for a specific sender",
    "parameterDescriptions": {
      "senderId": "Id of the sender"
    }
  },
  "validateSenderByOTP": {
    "accessPath": [
      "validateSenderByOtp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "otp"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/senders/{senderId}/validate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "senderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate a sender using OTP",
    "parameterDescriptions": {
      "senderId": "Id of the sender"
    }
  },
  "getWebhooks": {
    "accessPath": [
      "getWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "sort"
    ],
    "description": "Get all webhooks",
    "parameterDescriptions": {
      "type": "Filter on webhook type",
      "sort": "Sort the results in the ascending/descending order of webhook creation"
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "auth",
      "batched",
      "channel",
      "description",
      "domain",
      "events",
      "headers",
      "type",
      "url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook"
  },
  "exportWebhooksHistory": {
    "accessPath": [
      "exportWebhooksHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/webhooks/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Export webhook event history as CSV file"
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook details",
    "parameterDescriptions": {
      "webhookId": "Id of the webhook"
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "auth",
      "batched",
      "description",
      "domain",
      "events",
      "headers",
      "url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook",
    "parameterDescriptions": {
      "webhookId": "Id of the webhook"
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook",
    "parameterDescriptions": {
      "webhookId": "Id of the webhook"
    }
  },
  "getContacts": {
    "accessPath": [
      "getContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "modifiedSince",
      "createdSince",
      "sort",
      "ids",
      "segmentId",
      "listIds",
      "filter"
    ],
    "description": "Get all the contacts",
    "parameterDescriptions": {
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "modifiedSince": "Filter (urlencoded) the contacts modified after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n",
      "createdSince": "Filter (urlencoded) the contacts created after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed",
      "ids": "Filter by a list of contact IDs. You can pass a **maximum of 20 IDs**. All elements must be integers.",
      "segmentId": "Id of the segment. **Either listIds or segmentId can be passed.** Must be a positive integer (minimum value of 1).",
      "listIds": "Ids of the list. **Either listIds or segmentId can be passed.**",
      "filter": "Filter the contacts on the basis of attributes. **Allowed operator: equals. For multiple-choice options, the filter will apply an AND condition between the options. For category attributes, the filter will work with both id and value. (e.g. filter=equals(FIRSTNAME,\"Antoine\"), filter=equals(B1, true), filter=equals(DOB, \"1989-11-23\"), filter=equals(GENDER, \"1\"), filter=equals(GENDER, \"MALE\"), filter=equals(COUNTRY,\"USA, INDIA\")**\n"
    }
  },
  "createContact": {
    "accessPath": [
      "createContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attributes",
      "email",
      "emailBlacklisted",
      "ext_id",
      "listIds",
      "smsBlacklisted",
      "smtpBlacklistSender",
      "updateEnabled",
      "forceMerge",
      "getId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact"
  },
  "getAttributes": {
    "accessPath": [
      "getAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all attributes"
  },
  "createAttribute": {
    "accessPath": [
      "createAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enumeration",
      "isRecurring",
      "multiCategoryOptions",
      "type",
      "value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/attributes/{attributeCategory}/{attributeName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attributeCategory",
      "attributeName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create contact attribute",
    "parameterDescriptions": {
      "attributeCategory": "Category of the attribute",
      "attributeName": "Name of the attribute"
    }
  },
  "updateAttribute": {
    "accessPath": [
      "updateAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enumeration",
      "multiCategoryOptions",
      "value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/contacts/attributes/{attributeCategory}/{attributeName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attributeCategory",
      "attributeName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update contact attribute",
    "parameterDescriptions": {
      "attributeCategory": "Category of the attribute",
      "attributeName": "Name of the existing attribute"
    }
  },
  "deleteAttribute": {
    "accessPath": [
      "deleteAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/attributes/{attributeCategory}/{attributeName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attributeCategory",
      "attributeName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an attribute",
    "parameterDescriptions": {
      "attributeCategory": "Category of the attribute",
      "attributeName": "Name of the existing attribute"
    }
  },
  "deleteMultiAttributeOptions": {
    "accessPath": [
      "deleteMultiAttributeOptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/attributes/{attributeType}/{multipleChoiceAttribute}/{multipleChoiceAttributeOption}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attributeType",
      "multipleChoiceAttribute",
      "multipleChoiceAttributeOption"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a multiple-choice attribute option",
    "parameterDescriptions": {
      "attributeType": "Type of the attribute",
      "multipleChoiceAttribute": "Name of the existing multiple-choice attribute",
      "multipleChoiceAttributeOption": "Name of the existing multiple-choice attribute option that you want to delete"
    }
  },
  "updateBatchContacts": {
    "accessPath": [
      "updateBatchContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contacts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/batch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update multiple contacts"
  },
  "createDoiContact": {
    "accessPath": [
      "createDoiContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attributes",
      "contactPixelTrackingConsent",
      "email",
      "excludeListIds",
      "includeListIds",
      "redirectionUrl",
      "templateId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/doubleOptinConfirmation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Contact via DOI (Double-Opt-In) Flow"
  },
  "requestContactExport": {
    "accessPath": [
      "requestContactExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customContactFilter",
      "disableNotification",
      "exportAttributes",
      "exportMandatoryAttributes",
      "exportMetadata",
      "exportDateInUTC",
      "exportSubscriptionStatus",
      "notifyUrl"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Export contacts"
  },
  "getFolders": {
    "accessPath": [
      "getFolders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/folders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort"
    ],
    "description": "Get all folders",
    "parameterDescriptions": {
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "createFolder": {
    "accessPath": [
      "createFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/folders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a folder"
  },
  "getFolder": {
    "accessPath": [
      "getFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/folders/{folderId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a folder's details",
    "parameterDescriptions": {
      "folderId": "id of the folder"
    }
  },
  "updateFolder": {
    "accessPath": [
      "updateFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/contacts/folders/{folderId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a folder",
    "parameterDescriptions": {
      "folderId": "Id of the folder"
    }
  },
  "deleteFolder": {
    "accessPath": [
      "deleteFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/folders/{folderId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a folder (and all its lists)",
    "parameterDescriptions": {
      "folderId": "Id of the folder"
    }
  },
  "getFolderLists": {
    "accessPath": [
      "getFolderLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/folders/{folderId}/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folderId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort"
    ],
    "description": "Get lists in a folder",
    "parameterDescriptions": {
      "folderId": "Id of the folder",
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "importContacts": {
    "accessPath": [
      "importContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "disableNotification",
      "emailBlacklist",
      "emptyContactsAttributes",
      "fileBody",
      "fileUrl",
      "jsonBody",
      "listIds",
      "consentGroupIds",
      "newList",
      "notifyUrl",
      "smsBlacklist",
      "updateExistingContacts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/import",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Import contacts"
  },
  "getLists": {
    "accessPath": [
      "getLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort"
    ],
    "description": "Get all the lists",
    "parameterDescriptions": {
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "createList": {
    "accessPath": [
      "createList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "folderId",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a list"
  },
  "getList": {
    "accessPath": [
      "getList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/lists/{listId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate"
    ],
    "description": "Get a list's details",
    "parameterDescriptions": {
      "listId": "Id of the list",
      "startDate": "**Mandatory if endDate is used**. Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to aggregate the sent email campaigns for a specific list id. **Prefer to pass your timezone in date-time format for accurate result**\n",
      "endDate": "**Mandatory if startDate is used**. Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to aggregate the sent email campaigns for a specific list id. **Prefer to pass your timezone in date-time format for accurate result**\n"
    }
  },
  "updateList": {
    "accessPath": [
      "updateList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "folderId",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/contacts/lists/{listId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list",
    "parameterDescriptions": {
      "listId": "Id of the list"
    }
  },
  "deleteList": {
    "accessPath": [
      "deleteList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/lists/{listId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a list",
    "parameterDescriptions": {
      "listId": "Id of the list"
    }
  },
  "getContactsFromList": {
    "accessPath": [
      "getContactsFromList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/lists/{listId}/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "modifiedSince",
      "limit",
      "offset",
      "sort"
    ],
    "description": "Get contacts in a list",
    "parameterDescriptions": {
      "listId": "Id of the list",
      "modifiedSince": "Filter (urlencoded) the contacts modified after a given UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n",
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "addContactToList": {
    "accessPath": [
      "addContactToList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/lists/{listId}/contacts/add",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add existing contacts to a list",
    "parameterDescriptions": {
      "listId": "Id of the list"
    }
  },
  "removeContactFromList": {
    "accessPath": [
      "removeContactFromList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/lists/{listId}/contacts/remove",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "listId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a contact from a list",
    "parameterDescriptions": {
      "listId": "Id of the list"
    }
  },
  "getSegments": {
    "accessPath": [
      "getSegments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort"
    ],
    "description": "Get all the segments",
    "parameterDescriptions": {
      "limit": "Number of documents per page",
      "offset": "Index of the first document of the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "getConsentGroups": {
    "accessPath": [
      "getConsentGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/consent-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "id",
      "name",
      "signupMode"
    ],
    "description": "List all consent groups",
    "parameterDescriptions": {
      "limit": "Maximum number of results to return (default 10, max 50)",
      "offset": "Number of results to skip (default 0)",
      "id": "Filter by consent group ID",
      "name": "Filter by name (case-insensitive partial match)",
      "signupMode": "Filter by signup mode"
    }
  },
  "createConsentGroup": {
    "accessPath": [
      "createConsentGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "signupMode",
      "listIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/contacts/consent-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a consent group"
  },
  "getConsentGroup": {
    "accessPath": [
      "getConsentGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/consent-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a consent group",
    "parameterDescriptions": {
      "id": "ID of the consent group"
    }
  },
  "updateConsentGroup": {
    "accessPath": [
      "updateConsentGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "signupMode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/contacts/consent-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a consent group",
    "parameterDescriptions": {
      "id": "ID of the consent group to update"
    }
  },
  "deleteConsentGroup": {
    "accessPath": [
      "deleteConsentGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/consent-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a consent group",
    "parameterDescriptions": {
      "id": "ID of the consent group to delete"
    }
  },
  "getContactInfo": {
    "accessPath": [
      "getContactInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "identifierType",
      "startDate",
      "endDate"
    ],
    "description": "Get a contact's details",
    "parameterDescriptions": {
      "identifier": "Email (urlencoded) OR ID of the contact OR its SMS attribute value OR EXT_ID attribute (urlencoded)",
      "identifierType": "email_id for Email, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute",
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be lower than equal to endDate. Must not be greater than the current date.\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be greater than equal to startDate. Must not be greater than the current date.\n"
    }
  },
  "updateContact": {
    "accessPath": [
      "updateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attributes",
      "emailBlacklisted",
      "ext_id",
      "listIds",
      "smsBlacklisted",
      "smtpBlacklistSender",
      "unlinkListIds",
      "forceMerge"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/contacts/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "identifierType"
    ],
    "description": "Update a contact",
    "parameterDescriptions": {
      "identifier": "Email (urlencoded) OR ID of the contact OR EXT_ID attribute (urlencoded) OR its SMS attribute value OR its WHATSAPP attribute value OR its LANDLINE_NUMBER attribute value",
      "identifierType": "email_id for Email, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute"
    }
  },
  "deleteContact": {
    "accessPath": [
      "deleteContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/contacts/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "identifierType"
    ],
    "description": "Delete a contact",
    "parameterDescriptions": {
      "identifier": "Email (urlencoded) OR ID of the contact OR EXT_ID attribute (urlencoded)",
      "identifierType": "email_id for Email, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute"
    }
  },
  "getContactStats": {
    "accessPath": [
      "getContactStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/contacts/{identifier}/campaignStats",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate"
    ],
    "description": "Get email campaigns' statistics for a contact",
    "parameterDescriptions": {
      "identifier": "Email (urlencoded) OR ID of the contact",
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be lower than equal to endDate. Must not be greater than the current date.\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the statistic events specific to campaigns. Must be greater than equal to startDate. Must not be greater than the current date. Maximum difference between startDate and endDate should not be greater than 90 days.\n"
    }
  },
  "getEmailCampaigns": {
    "accessPath": [
      "getEmailCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/emailCampaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "status",
      "statistics",
      "startDate",
      "endDate",
      "limit",
      "offset",
      "sort",
      "excludeHtmlContent",
      "excludePdfAttachment"
    ],
    "description": "Return all your created email campaigns",
    "parameterDescriptions": {
      "type": "Filter on the type of the campaigns",
      "status": "Filter on the status of the campaign",
      "statistics": "Filter on the type of statistics required. Example: **globalStats** value will only fetch globalStats info of the campaign in the returned response. This option only returns data for events that occurred in the last 6 months. For older campaigns, it is advisable to use the **Get Campaign Report** endpoint.",
      "startDate": "**Mandatory if endDate is used.** Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent email campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. The date range between `startDate` and `endDate` must not exceed 2 years. `startDate` must not be in the future.\n",
      "endDate": "**Mandatory if startDate is used.** Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent email campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. The date range between `startDate` and `endDate` must not exceed 2 years. `endDate` must not be in the future.\n",
      "limit": "Number of documents per page",
      "offset": "Index of the first document in the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed",
      "excludeHtmlContent": "Use this flag to exclude htmlContent from the response body. If set to **true**, the htmlContent field will be returned as an empty string in the response body.",
      "excludePdfAttachment": "Use this flag to filter out campaigns that have a PDF attachment. If set to **true**, only campaigns without a PDF attachment (or with no attachment at all) will be returned."
    }
  },
  "createEmailCampaign": {
    "accessPath": [
      "createEmailCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "abTesting",
      "attachmentUrl",
      "emailExpirationDate",
      "footer",
      "header",
      "htmlContent",
      "htmlUrl",
      "increaseRate",
      "initialQuota",
      "inlineImageActivation",
      "ipWarmupEnable",
      "mirrorActive",
      "name",
      "params",
      "previewText",
      "recipients",
      "replyTo",
      "scheduledAt",
      "sendAtBestTime",
      "sender",
      "splitRule",
      "subject",
      "subjectA",
      "subjectB",
      "tag",
      "templateId",
      "toField",
      "unsubscriptionPageId",
      "updateFormId",
      "utmCampaign",
      "utmContent",
      "utmId",
      "utmMedium",
      "utmSource",
      "utmTerm",
      "winnerCriteria",
      "winnerDelay"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an email campaign"
  },
  "uploadImageToGallery": {
    "accessPath": [
      "uploadImageToGallery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "imageUrl",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns/images",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload an image to your account's image gallery"
  },
  "getEmailCampaign": {
    "accessPath": [
      "getEmailCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "statistics",
      "excludeHtmlContent"
    ],
    "description": "Get an email campaign report",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign",
      "statistics": "Filter on the type of statistics required. Example: **globalStats** value will only fetch globalStats info of the campaign in the returned response. `statsByDevice` and `statsByBrowser` are only available when retrieving a single campaign (not in the list endpoint).",
      "excludeHtmlContent": "Use this flag to exclude htmlContent from the response body. If set to **true**, htmlContent field will be returned as empty string in the response body"
    }
  },
  "updateEmailCampaign": {
    "accessPath": [
      "updateEmailCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "abTesting",
      "attachmentUrl",
      "emailExpirationDate",
      "footer",
      "header",
      "htmlContent",
      "htmlUrl",
      "increaseRate",
      "initialQuota",
      "inlineImageActivation",
      "ipWarmupEnable",
      "mirrorActive",
      "name",
      "params",
      "previewText",
      "recipients",
      "recurring",
      "replyTo",
      "scheduledAt",
      "sendAtBestTime",
      "sender",
      "splitRule",
      "subject",
      "subjectA",
      "subjectB",
      "tag",
      "toField",
      "unsubscriptionPageId",
      "updateFormId",
      "utmCampaign",
      "utmContent",
      "utmId",
      "utmMedium",
      "utmSource",
      "utmTerm",
      "winnerCriteria",
      "winnerDelay"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an email campaign",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "deleteEmailCampaign": {
    "accessPath": [
      "deleteEmailCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an email campaign",
    "parameterDescriptions": {
      "campaignId": "id of the campaign"
    }
  },
  "getAbTestCampaignResult": {
    "accessPath": [
      "getAbTestCampaignResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/abTestCampaignResult",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an A/B test email campaign results",
    "parameterDescriptions": {
      "campaignId": "Id of the A/B test campaign"
    }
  },
  "emailExportRecipients": {
    "accessPath": [
      "emailExportRecipients"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "notifyURL",
      "recipientsType"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/exportRecipients",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Export the recipients of an email campaign",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "sendEmailCampaignNow": {
    "accessPath": [
      "sendEmailCampaignNow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/sendNow",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an email campaign immediately, based on campaignId",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "sendReport": {
    "accessPath": [
      "sendReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "language"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/sendReport",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send the report of a campaign",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "sendTestEmail": {
    "accessPath": [
      "sendTestEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emailTo"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/sendTest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an email campaign to your test list",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "getSharedTemplateUrl": {
    "accessPath": [
      "getSharedTemplateUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/sharedUrl",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a shared template url",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign or template"
    }
  },
  "updateCampaignStatus": {
    "accessPath": [
      "updateCampaignStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/emailCampaigns/{campaignId}/status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an email campaign status",
    "parameterDescriptions": {
      "campaignId": "Id of the campaign"
    }
  },
  "getSmsCampaigns": {
    "accessPath": [
      "getSmsCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smsCampaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "startDate",
      "endDate",
      "limit",
      "offset",
      "sort"
    ],
    "description": "Returns the information for all your created SMS campaigns",
    "parameterDescriptions": {
      "status": "Status of campaign.",
      "startDate": "**Mandatory if endDate is used.** Starting (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent SMS campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. `startDate` must not be in the future.\n",
      "endDate": "**Mandatory if startDate is used.** Ending (urlencoded) UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) to filter the sent SMS campaigns. **Prefer to pass your timezone in date-time format for accurate result.** Only available if `status` is not passed or is set to `sent`. `endDate` must not be in the future.\n",
      "limit": "Number of documents per page",
      "offset": "Beginning point in the list to retrieve from.",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "createSmsCampaign": {
    "accessPath": [
      "createSmsCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "name",
      "organisationPrefix",
      "recipients",
      "scheduledAt",
      "sender",
      "unicodeEnabled",
      "unsubscribeInstruction"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smsCampaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates an SMS campaign"
  },
  "getSmsCampaign": {
    "accessPath": [
      "getSmsCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an SMS campaign",
    "parameterDescriptions": {
      "campaignId": "id of the SMS campaign"
    }
  },
  "updateSmsCampaign": {
    "accessPath": [
      "updateSmsCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "name",
      "organisationPrefix",
      "recipients",
      "scheduledAt",
      "sender",
      "unicodeEnabled",
      "unsubscribeInstruction"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an SMS campaign",
    "parameterDescriptions": {
      "campaignId": "id of the SMS campaign"
    }
  },
  "deleteSmsCampaign": {
    "accessPath": [
      "deleteSmsCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an SMS campaign",
    "parameterDescriptions": {
      "campaignId": "id of the SMS campaign"
    }
  },
  "requestSmsRecipientExport": {
    "accessPath": [
      "requestSmsRecipientExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "notifyURL",
      "recipientsType"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}/exportRecipients",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Export an SMS campaign's recipients",
    "parameterDescriptions": {
      "campaignId": "id of the campaign"
    }
  },
  "sendSmsCampaignNow": {
    "accessPath": [
      "sendSmsCampaignNow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}/sendNow",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send your SMS campaign immediately",
    "parameterDescriptions": {
      "campaignId": "id of the campaign"
    }
  },
  "sendSmsReport": {
    "accessPath": [
      "sendSmsReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "language"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}/sendReport",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send an SMS campaign's report",
    "parameterDescriptions": {
      "campaignId": "id of the campaign"
    }
  },
  "sendTestSms": {
    "accessPath": [
      "sendTestSms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "phoneNumber"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}/sendTest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a test SMS campaign",
    "parameterDescriptions": {
      "campaignId": "Id of the SMS campaign"
    }
  },
  "updateSmsCampaignStatus": {
    "accessPath": [
      "updateSmsCampaignStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/smsCampaigns/{campaignId}/status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a campaign's status",
    "parameterDescriptions": {
      "campaignId": "id of the campaign"
    }
  },
  "getTransacBlockedContacts": {
    "accessPath": [
      "getTransacBlockedContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/blockedContacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate",
      "limit",
      "offset",
      "senders",
      "sort"
    ],
    "encodings": {
      "query:senders": {
        "explode": false
      }
    },
    "description": "Get the list of blocked or unsubscribed transactional contacts",
    "parameterDescriptions": {
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) from which you want to fetch the blocked or unsubscribed contacts\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) till which you want to fetch the blocked or unsubscribed contacts\n",
      "limit": "Number of documents returned per page",
      "offset": "Index of the first document on the page",
      "senders": "Comma separated list of emails of the senders from which contacts are blocked or unsubscribed",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "delete_smtp_blockedcontacts_email": {
    "accessPath": [
      "deleteSmtpBlockedcontactsEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smtp/blockedContacts/{email}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unblock or resubscribe a transactional contact",
    "parameterDescriptions": {
      "email": "contact email (urlencoded) to unblock."
    }
  },
  "getBlockedDomains": {
    "accessPath": [
      "getBlockedDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/blockedDomains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the list of blocked domains"
  },
  "blockNewDomain": {
    "accessPath": [
      "blockNewDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "domain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/blockedDomains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a new domain to the list of blocked domains"
  },
  "deleteBlockedDomain": {
    "accessPath": [
      "deleteBlockedDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smtp/blockedDomains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unblock an existing domain from the list of blocked domains",
    "parameterDescriptions": {
      "domain": "The name of the domain to be deleted"
    }
  },
  "deleteHardbounces": {
    "accessPath": [
      "deleteHardbounces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contactEmail",
      "endDate",
      "startDate"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/deleteHardbounces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete hardbounces"
  },
  "sendTransacEmail": {
    "accessPath": [
      "sendTransacEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attachment",
      "batchId",
      "bcc",
      "cc",
      "headers",
      "htmlContent",
      "messageVersions",
      "params",
      "replyTo",
      "scheduledAt",
      "sender",
      "subject",
      "tags",
      "templateId",
      "textContent",
      "to"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/email",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a transactional email"
  },
  "deleteScheduledEmailById": {
    "accessPath": [
      "deleteScheduledEmailById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smtp/email/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete scheduled emails by batchId or messageId",
    "parameterDescriptions": {
      "identifier": "The `batchId` of scheduled emails batch (must be a valid UUIDv4) or the `messageId` of scheduled email (enclosed in angle brackets with @ sign, e.g. `<...@domain>`)."
    }
  },
  "getScheduledEmailById": {
    "accessPath": [
      "getScheduledEmailById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/emailStatus/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate",
      "sort",
      "status",
      "limit",
      "offset"
    ],
    "description": "Fetch scheduled emails by batchId or messageId",
    "parameterDescriptions": {
      "identifier": "The `batchId` of scheduled emails batch (must be a valid UUIDv4) or the `messageId` of scheduled email (enclosed in angle brackets with @ sign, e.g. `<...@domain>`). When using `messageId`, the `limit`, `offset`, `sort`, and `status` query parameters are ignored.",
      "startDate": "Mandatory if `endDate` is used. Starting date (YYYY-MM-DD) from which you want to fetch the list. Cannot be more than 30 days older than the current date.",
      "endDate": "Mandatory if `startDate` is used. Ending date (YYYY-MM-DD) till which you want to fetch the list. Maximum time period that can be selected is one month.",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed. Not valid when identifier is `messageId`.",
      "status": "Filter the records by `status` of the scheduled email batch or message. Not valid when identifier is `messageId`.",
      "limit": "Number of documents returned per page. Not valid when identifier is `messageId`.",
      "offset": "Index of the first document on the page.  Not valid when identifier is `messageId`."
    }
  },
  "getTransacEmailsList": {
    "accessPath": [
      "getTransacEmailsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "templateId",
      "messageId",
      "startDate",
      "endDate",
      "sort",
      "limit",
      "offset"
    ],
    "description": "Get the list of transactional emails on the basis of allowed filters",
    "parameterDescriptions": {
      "email": "**Mandatory if templateId and messageId are not passed in query filters.** Email address to which transactional email has been sent.\n",
      "templateId": "**Mandatory if email and messageId are not passed in query filters.** Id of the template that was used to compose transactional email.\n",
      "messageId": "**Mandatory if templateId and email are not passed in query filters.** Message ID of the transactional email sent.\n",
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) from which you want to fetch the list. **Maximum time period that can be selected is one month**.\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) till which you want to fetch the list. **Maximum time period that can be selected is one month.**\n",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed",
      "limit": "Number of documents returned per page",
      "offset": "Index of the first document in the page"
    }
  },
  "getTransacEmailContent": {
    "accessPath": [
      "getTransacEmailContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/emails/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the personalized content of a sent transactional email",
    "parameterDescriptions": {
      "uuid": "Unique id of the transactional email that has been sent to a particular contact"
    }
  },
  "delete_smtp_log_identifier": {
    "accessPath": [
      "deleteSmtpLogIdentifier"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smtp/log/{identifier}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from_date",
      "to_date"
    ],
    "description": "Delete an SMTP transactional log",
    "parameterDescriptions": {
      "identifier": "MessageId or email address of the transactional log(s) to delete. Must be a valid message ID (enclosed in angle brackets with @ sign) or a valid email address.",
      "from_date": "Starting date (YYYY-MM-DD) to narrow down logs for deletion",
      "to_date": "Ending date (YYYY-MM-DD) to narrow down logs for deletion"
    }
  },
  "getAggregatedSmtpReport": {
    "accessPath": [
      "getAggregatedSmtpReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/statistics/aggregatedReport",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate",
      "days",
      "tag"
    ],
    "description": "Get your transactional email activity aggregated over a period of time",
    "parameterDescriptions": {
      "startDate": "**Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD). Must be lower than equal to endDate\n",
      "endDate": "**Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD). Must be greater than equal to startDate\n",
      "days": "Number of days in the past including today (positive integer, maximum 90). _Not compatible with 'startDate' and 'endDate'_. Defaults to 90 if neither dates nor days are provided.\n",
      "tag": "Tag of the emails"
    }
  },
  "getEmailEventReport": {
    "accessPath": [
      "getEmailEventReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/statistics/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "startDate",
      "endDate",
      "days",
      "email",
      "event",
      "tags",
      "messageId",
      "templateId",
      "sort"
    ],
    "description": "Get all your transactional email activity (unaggregated events)",
    "parameterDescriptions": {
      "limit": "Number limitation for the result returned",
      "offset": "Beginning point in the list to retrieve from.",
      "startDate": "**Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD). Must be lower than equal to endDate\n",
      "endDate": "**Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD). Must be greater than equal to startDate\n",
      "days": "Number of days in the past including today (positive integer, maximum 90). _Not compatible with 'startDate' and 'endDate'_. Defaults to 30 if neither dates nor days are provided.\n",
      "email": "Filter the report for a specific email addresses",
      "event": "Filter the report for a specific event type",
      "tags": "Filter the report for tags (serialized and urlencoded array)",
      "messageId": "Filter on a specific message id",
      "templateId": "Filter on a specific template id",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "getSmtpReport": {
    "accessPath": [
      "getSmtpReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/statistics/reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "startDate",
      "endDate",
      "days",
      "tag",
      "sort"
    ],
    "description": "Get your transactional email activity aggregated per day",
    "parameterDescriptions": {
      "limit": "Number of documents returned per page",
      "offset": "Index of the first document on the page",
      "startDate": "**Mandatory if endDate is used.** Starting date of the report (YYYY-MM-DD)\n",
      "endDate": "**Mandatory if startDate is used.** Ending date of the report (YYYY-MM-DD)\n",
      "days": "Number of days in the past including today (positive integer, maximum 30). _Not compatible with 'startDate' and 'endDate'_\n",
      "tag": "Tag of the emails",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "convertHtml": {
    "accessPath": [
      "convertHtml"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "html",
      "normalize",
      "format",
      "subject",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/template/convert-html",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Convert HTML into a drag-and-drop design"
  },
  "postPreviewSmtpEmailTemplates": {
    "accessPath": [
      "postPreviewSmtpEmailTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/template/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Generate the rendered preview of transactional template"
  },
  "createTemplate": {
    "accessPath": [
      "createTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "subject",
      "previewText",
      "senderId",
      "senderName",
      "locale",
      "newsletterContent",
      "html",
      "normalize"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/template/user-templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a drag-and-drop email template"
  },
  "updateTemplate": {
    "accessPath": [
      "updateTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "subject",
      "previewText",
      "senderId",
      "senderName",
      "locale",
      "newsletterContent",
      "html",
      "normalize"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/smtp/template/user-templates/{templateId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "templateId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a drag-and-drop email template",
    "parameterDescriptions": {
      "templateId": "ID of the drag-and-drop template to update, as returned by `POST /smtp/template/user-templates`"
    }
  },
  "getSmtpTemplates": {
    "accessPath": [
      "getSmtpTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "templateStatus",
      "limit",
      "offset",
      "sort",
      "editorType"
    ],
    "description": "Get the list of email templates",
    "parameterDescriptions": {
      "templateStatus": "Filter on the status of the template. Active = true, inactive = false",
      "limit": "Number of documents returned per page",
      "offset": "Index of the first document in the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed",
      "editorType": "Filter on the editor type used to create the template. Currently only `richTextEditor` is supported as a filter value."
    }
  },
  "createSmtpTemplate": {
    "accessPath": [
      "createSmtpTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attachmentUrl",
      "htmlContent",
      "htmlUrl",
      "isActive",
      "replyTo",
      "sender",
      "subject",
      "tag",
      "templateName",
      "toField"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an email template"
  },
  "getSmtpTemplate": {
    "accessPath": [
      "getSmtpTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/smtp/templates/{templateId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "templateId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns the template information",
    "parameterDescriptions": {
      "templateId": "ID of the template. Can be a numeric template ID or a custom template identifier string (alphanumeric, hyphens, and underscores only, max 64 characters, must start with a letter)."
    }
  },
  "updateSmtpTemplate": {
    "accessPath": [
      "updateSmtpTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attachmentUrl",
      "htmlContent",
      "htmlUrl",
      "isActive",
      "replyTo",
      "sender",
      "subject",
      "tag",
      "templateName",
      "toField"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v3/smtp/templates/{templateId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "templateId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an email template",
    "parameterDescriptions": {
      "templateId": "ID of the template. Can be a numeric template ID or a custom template identifier string."
    }
  },
  "deleteSmtpTemplate": {
    "accessPath": [
      "deleteSmtpTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/smtp/templates/{templateId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "templateId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an inactive email template",
    "parameterDescriptions": {
      "templateId": "id of the template"
    }
  },
  "sendTestTemplate": {
    "accessPath": [
      "sendTestTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emailTo"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/smtp/templates/{templateId}/sendTest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "templateId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a template to your test list",
    "parameterDescriptions": {
      "templateId": "Id of the template"
    }
  },
  "sendAsyncTransactionalSms": {
    "accessPath": [
      "sendAsyncTransactionalSms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/transactionalSMS/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send SMS message asynchronously to a mobile number"
  },
  "sendTransacSms": {
    "accessPath": [
      "sendTransacSms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/transactionalSMS/sms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send SMS message to a mobile number"
  },
  "getTransacAggregatedSmsReport": {
    "accessPath": [
      "getTransacAggregatedSmsReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/transactionalSMS/statistics/aggregatedReport",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate",
      "days",
      "tag"
    ],
    "description": "Get your SMS activity aggregated over a period of time",
    "parameterDescriptions": {
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report\n",
      "days": "Number of days in the past including today (positive integer). **Not compatible with startDate and endDate**\n",
      "tag": "Filter on a tag"
    }
  },
  "getSmsEvents": {
    "accessPath": [
      "getSmsEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/transactionalSMS/statistics/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "startDate",
      "endDate",
      "offset",
      "days",
      "phoneNumber",
      "event",
      "tags",
      "sort"
    ],
    "description": "Get all your SMS activity (unaggregated events)",
    "parameterDescriptions": {
      "limit": "Number of documents per page",
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report\n",
      "offset": "Index of the first document of the page",
      "days": "Number of days in the past including today (positive integer). **Not compatible with 'startDate' and 'endDate'**\n",
      "phoneNumber": "Filter the report for a specific phone number",
      "event": "Filter the report for specific events",
      "tags": "Filter the report for specific tags passed as a serialized urlencoded array",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "getTransacSmsReport": {
    "accessPath": [
      "getTransacSmsReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/transactionalSMS/statistics/reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startDate",
      "endDate",
      "days",
      "tag",
      "sort"
    ],
    "description": "Get your SMS activity aggregated per day",
    "parameterDescriptions": {
      "startDate": "**Mandatory if endDate is used.** Starting date (YYYY-MM-DD) of the report\n",
      "endDate": "**Mandatory if startDate is used.** Ending date (YYYY-MM-DD) of the report\n",
      "days": "Number of days in the past including today (positive integer). **Not compatible with 'startDate' and 'endDate'**\n",
      "tag": "Filter on a tag",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  },
  "getSMSTemplates": {
    "accessPath": [
      "getSmsTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/transactionalSMS/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort"
    ],
    "description": "Return all your created SMS templates",
    "parameterDescriptions": {
      "limit": "Number of documents returned per page",
      "offset": "Index of the first document in the page",
      "sort": "Sort the results in the ascending/descending order of record creation. Default order is **descending** if `sort` is not passed"
    }
  }
} satisfies ToolRuntimeMetadataMap;
