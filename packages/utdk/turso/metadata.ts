import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listDatabases": {
    "accessPath": [
      "listDatabases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "group",
      "schema",
      "parent"
    ],
    "description": "List Databases",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "group": "Filter databases by group name.",
      "schema": "The schema database name that can be used to get databases that belong to that parent schema.",
      "parent": "Filter database branches by using their parent database ID."
    }
  },
  "createDatabase": {
    "accessPath": [
      "createDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "group",
      "seed",
      "size_limit",
      "remote_encryption"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Database",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "getDatabase": {
    "accessPath": [
      "getDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Database",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "deleteDatabase": {
    "accessPath": [
      "deleteDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Database",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "getDatabaseConfiguration": {
    "accessPath": [
      "getDatabaseConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Database Configuration",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "updateDatabaseConfiguration": {
    "accessPath": [
      "updateDatabaseConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "size_limit",
      "allow_attach",
      "block_reads",
      "block_writes",
      "delete_protection",
      "allowed_ips",
      "allowed_aws_vpc_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Database Configuration",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "listDatabaseInstances": {
    "accessPath": [
      "listDatabaseInstances"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/instances",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Database Instances",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "getDatabaseInstance": {
    "accessPath": [
      "getDatabaseInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/instances/{instanceName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName",
      "instanceName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Database Instance",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database.",
      "instanceName": "The name of the instance (location code)."
    }
  },
  "createDatabaseToken": {
    "accessPath": [
      "createDatabaseToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/auth/tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "expiration",
      "authorization"
    ],
    "description": "Generate Database Auth Token",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database.",
      "expiration": "Expiration time for the token (e.g., 2w1d30m).",
      "authorization": "Authorization level for the token (full-access or read-only)."
    }
  },
  "getDatabaseUsage": {
    "accessPath": [
      "getDatabaseUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "to"
    ],
    "description": "Retrieve Database Usage",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database.",
      "from": "The datetime to retrieve usage **from** in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Defaults to the current calendar month if not provided. Example: `2023-01-01T00:00:00Z`",
      "to": "The datetime to retrieve usage **to** in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Defaults to the current calendar month if not provided. Example: `2023-02-01T00:00:00Z`"
    }
  },
  "getDatabaseStats": {
    "accessPath": [
      "getDatabaseStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/stats",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Database Stats",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "invalidateDatabaseTokens": {
    "accessPath": [
      "invalidateDatabaseTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/databases/{databaseName}/auth/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "databaseName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invalidate All Database Auth Tokens",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "databaseName": "The name of the database."
    }
  },
  "listGroups": {
    "accessPath": [
      "listGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Groups",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "createGroup": {
    "accessPath": [
      "createGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "location",
      "extensions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "getGroup": {
    "accessPath": [
      "getGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "deleteGroup": {
    "accessPath": [
      "deleteGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "getGroupConfiguration": {
    "accessPath": [
      "getGroupConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Group Configuration",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "updateGroupConfiguration": {
    "accessPath": [
      "updateGroupConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "delete_protection"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Group Configuration",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "transferGroup": {
    "accessPath": [
      "transferGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "organization"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/transfer",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Transfer Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "unarchiveGroup": {
    "accessPath": [
      "unarchiveGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/unarchive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unarchive Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "addLocationToGroup": {
    "accessPath": [
      "addLocationToGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/locations/{location}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName",
      "location"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Location to Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group.",
      "location": "The location code to add to the group."
    }
  },
  "removeLocationFromGroup": {
    "accessPath": [
      "removeLocationFromGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/locations/{location}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName",
      "location"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Location from Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group.",
      "location": "The location code to remove from the group."
    }
  },
  "updateGroupDatabases": {
    "accessPath": [
      "updateGroupDatabases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Databases in a Group",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "createGroupToken": {
    "accessPath": [
      "createGroupToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/auth/tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "expiration",
      "authorization"
    ],
    "description": "Create Group Auth Token",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group.",
      "expiration": "Expiration time for the token (e.g., 2w1d30m).",
      "authorization": "Authorization level for the token (full-access or read-only)."
    }
  },
  "invalidateGroupTokens": {
    "accessPath": [
      "invalidateGroupTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/groups/{groupName}/auth/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "groupName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invalidate All Group Auth Tokens",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "groupName": "The name of the group."
    }
  },
  "listLocations": {
    "accessPath": [
      "listLocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Locations"
  },
  "listOrganizations": {
    "accessPath": [
      "listOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Organizations"
  },
  "getOrganization": {
    "accessPath": [
      "getOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Organization",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "updateOrganization": {
    "accessPath": [
      "updateOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "overages",
      "require_mfa",
      "restore_enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organizationSlug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Organization",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "listOrganizationPlans": {
    "accessPath": [
      "listOrganizationPlans"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/plans",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Plans",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "listOrganizationInvoices": {
    "accessPath": [
      "listOrganizationInvoices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/invoices",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type"
    ],
    "description": "List Invoices",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "type": "The type of invoice to retrieve."
    }
  },
  "getOrganizationSubscription": {
    "accessPath": [
      "getOrganizationSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/subscription",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Current Subscription",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "getOrganizationUsage": {
    "accessPath": [
      "getOrganizationUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Organization Usage",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "listOrganizationMembers": {
    "accessPath": [
      "listOrganizationMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Members",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "addOrganizationMember": {
    "accessPath": [
      "addOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "username",
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organizationSlug}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Member",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "getOrganizationMember": {
    "accessPath": [
      "getOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/members/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Member",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "username": "The username of a Turso user or organization member."
    }
  },
  "updateMemberRole": {
    "accessPath": [
      "updateMemberRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organizationSlug}/members/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Member Role",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "username": "The username of a Turso user or organization member."
    }
  },
  "removeOrganizationMember": {
    "accessPath": [
      "removeOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organizationSlug}/members/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Member",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "username": "The username of a Turso user or organization member."
    }
  },
  "validateAPIToken": {
    "accessPath": [
      "validateApiToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/auth/validate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate API Token"
  },
  "listAPITokens": {
    "accessPath": [
      "listApiTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/auth/api-tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List API Tokens"
  },
  "createAPIToken": {
    "accessPath": [
      "createApiToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "organization",
      "group",
      "scopes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/auth/api-tokens/{tokenName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tokenName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create API Token",
    "parameterDescriptions": {
      "tokenName": "The name of the api token."
    }
  },
  "revokeAPIToken": {
    "accessPath": [
      "revokeApiToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/auth/api-tokens/{tokenName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tokenName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke API Token",
    "parameterDescriptions": {
      "tokenName": "The name of the api token."
    }
  },
  "listOrganizationAPITokens": {
    "accessPath": [
      "listOrganizationApiTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/api-tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Organization API Tokens",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "revokeOrganizationAPIToken": {
    "accessPath": [
      "revokeOrganizationApiToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organizationSlug}/api-tokens/{tokenId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "tokenId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke Organization API Token",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "tokenId": "The ID of the token to revoke (from the list endpoint)."
    }
  },
  "listOrganizationAuditLogs": {
    "accessPath": [
      "listOrganizationAuditLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organizationSlug}/audit-logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page"
    ],
    "description": "List Audit Logs",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account.",
      "page_size": "The limit of items to return per page. Defaults to 100.",
      "page": "The page number to return. Defaults to 1."
    }
  },
  "listOrganizationInvitesV2": {
    "accessPath": [
      "listOrganizationInvitesV2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/organizations/{organizationSlug}/invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Invites",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "inviteOrganizationMemberV2": {
    "accessPath": [
      "inviteOrganizationMemberV2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "username",
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/organizations/{organizationSlug}/invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invite Organization Member",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "deleteOrganizationInviteByEmailV2": {
    "accessPath": [
      "deleteOrganizationInviteByEmailV2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/organizations/{organizationSlug}/invites/{email}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationSlug",
      "email"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Invite",
    "parameterDescriptions": {
      "organizationSlug": "The slug of the organization or user account."
    }
  },
  "getCurrentUser": {
    "accessPath": [
      "getCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Current User"
  },
  "listDeletedDatabases": {
    "accessPath": [
      "listDeletedDatabases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/organizations/{organizationId}/databases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "deleted",
      "search",
      "limit",
      "cursor"
    ],
    "description": "List Deleted Databases",
    "parameterDescriptions": {
      "organizationId": "The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field).",
      "deleted": "Must be `true` to list deleted databases.",
      "search": "Filter deleted databases by name.",
      "limit": "Page size, from 1 to 1000.",
      "cursor": "Opaque pagination cursor from the previous page's `pagination.next`."
    }
  },
  "restoreDatabase": {
    "accessPath": [
      "restoreDatabase"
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
    "routeTemplate": "/v3/organizations/{organizationId}/databases/{databaseId}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationId",
      "databaseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore Database",
    "parameterDescriptions": {
      "organizationId": "The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field).",
      "databaseId": "The UUID of the database, as returned when listing deleted databases (the `DbId` field)."
    }
  },
  "listDeletedGroups": {
    "accessPath": [
      "listDeletedGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/organizations/{organizationId}/deleted-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List Deleted Groups",
    "parameterDescriptions": {
      "organizationId": "The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field).",
      "limit": "Page size, from 1 to 1000.",
      "cursor": "Opaque pagination cursor from the previous page's `pagination.next`."
    }
  },
  "restoreGroup": {
    "accessPath": [
      "restoreGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/organizations/{organizationId}/groups/{groupId}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organizationId",
      "groupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore Group",
    "parameterDescriptions": {
      "organizationId": "The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field).",
      "groupId": "The UUID of the group, as returned when listing deleted groups (the `uuid` field)."
    }
  }
} satisfies ToolRuntimeMetadataMap;
