import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getCurrentAccount": {
    "accessPath": [
      "getCurrentAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/account",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve current account's details"
  },
  "listApiKeys": {
    "accessPath": [
      "listApiKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/api-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "name",
      "status",
      "identity_id",
      "identity_type"
    ],
    "description": "List API keys in the account",
    "parameterDescriptions": {
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "name": "Return only API keys with exactly this name.",
      "status": "Filter API keys by status. If omitted, active and expired keys are returned.",
      "identity_id": "Return only API keys owned by this identity.",
      "identity_type": "Return only API keys owned by identities of this type."
    }
  },
  "getApiKey": {
    "accessPath": [
      "getApiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/api-keys/{key_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details about an API key",
    "parameterDescriptions": {
      "key_id": "The unique identifier (ID) of the API key."
    }
  },
  "deleteApiKey": {
    "accessPath": [
      "deleteApiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/api-keys/{key_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an API key",
    "parameterDescriptions": {
      "key_id": "The unique identifier (ID) of the API key."
    }
  },
  "getAuditEvents": {
    "accessPath": [
      "getAuditEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/audit-events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "page_token",
      "resource_type"
    ],
    "description": "Get audit events",
    "parameterDescriptions": {
      "start": "An ISO 8601 timestamp defining the start of the time range to query, inclusive. If omitted, the response starts at the earliest available event.",
      "end": "An ISO 8601 timestamp defining the end of the time range to query, inclusive. If omitted, the response ends at the most recent event.",
      "page_token": "The token returned by the previous API response to retrieve the next page of results.",
      "resource_type": "The resource type to filter by. By default, all available resource types are retrieved."
    }
  },
  "listFilesystems": {
    "accessPath": [
      "listFilesystems"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/filesystems",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "List filesystems",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "createFilesystem": {
    "accessPath": [
      "createFilesystem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "region",
      "workspace_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/filesystems",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create filesystem"
  },
  "filesystemDelete": {
    "accessPath": [
      "filesystemDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/filesystems/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete filesystem",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the filesystem to delete"
    }
  },
  "firewallRulesList": {
    "accessPath": [
      "firewallRulesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/firewall-rules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List inbound firewall rules"
  },
  "firewallRulesSet": {
    "accessPath": [
      "firewallRulesSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/firewall-rules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace inbound firewall rules"
  },
  "firewallRulesetsList": {
    "accessPath": [
      "firewallRulesetsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/firewall-rulesets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "List firewall rulesets",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "createFirewallRuleset": {
    "accessPath": [
      "createFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "workspace_id",
      "name",
      "region",
      "rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/firewall-rulesets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create firewall ruleset"
  },
  "getGlobalFirewallRuleset": {
    "accessPath": [
      "getGlobalFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/firewall-rulesets/global",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "Retrieve global firewall ruleset details",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "updateGlobalFirewallRuleset": {
    "accessPath": [
      "updateGlobalFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "workspace_id",
      "rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/firewall-rulesets/global",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update global firewall ruleset"
  },
  "getFirewallRuleset": {
    "accessPath": [
      "getFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/firewall-rulesets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve firewall ruleset details",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the firewall ruleset"
    }
  },
  "updateFirewallRuleset": {
    "accessPath": [
      "updateFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/firewall-rulesets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update firewall ruleset",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the firewall ruleset"
    }
  },
  "deleteFirewallRuleset": {
    "accessPath": [
      "deleteFirewallRuleset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/firewall-rulesets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete firewall ruleset",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the firewall ruleset"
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
    "routeTemplate": "/api/v1/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token"
    ],
    "description": "List groups",
    "parameterDescriptions": {
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination."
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
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new group"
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
    "routeTemplate": "/api/v1/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a group's details",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group."
    }
  },
  "updateGroup": {
    "accessPath": [
      "updateGroup"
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
    "method": "PATCH",
    "routeTemplate": "/api/v1/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a group's details",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group."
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
    "routeTemplate": "/api/v1/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group."
    }
  },
  "listGroupMemberships": {
    "accessPath": [
      "listGroupMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/groups/{group_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "search",
      "identity_type"
    ],
    "description": "List the members of a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "search": "A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). Matches a user on its first name, last name, or email; a service identity on its display name. A token matches when it is similar to a word of the searched field, so a prefix or a typo of a word still matches; case-insensitive.",
      "identity_type": "Filter memberships by the member's identity type. If omitted, all members are returned."
    }
  },
  "createGroupMembership": {
    "accessPath": [
      "createGroupMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "member_id",
      "member_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/groups/{group_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a member to a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group."
    }
  },
  "getGroupMembership": {
    "accessPath": [
      "getGroupMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/groups/{group_id}/memberships/{membership_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id",
      "membership_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a member's details",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "membership_id": "The unique identifier (ID) of the group membership."
    }
  },
  "deleteGroupMembership": {
    "accessPath": [
      "deleteGroupMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/groups/{group_id}/memberships/{membership_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id",
      "membership_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a member from a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "membership_id": "The unique identifier (ID) of the group membership."
    }
  },
  "listGroupRoleAssignments": {
    "accessPath": [
      "listGroupRoleAssignments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/groups/{group_id}/role-assignments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "scope",
      "workspace_id"
    ],
    "description": "List a group's role assignments",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "scope": "The role scope to filter the results by. If omitted, all role scopes are returned.",
      "workspace_id": "The workspace to filter the results by. Required if `scope` is set to `workspace`."
    }
  },
  "createGroupRoleAssignment": {
    "accessPath": [
      "createGroupRoleAssignment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role_assignment_type",
      "role_id",
      "scope"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/groups/{group_id}/role-assignments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Assign a role to a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group."
    }
  },
  "deleteGroupRoleAssignment": {
    "accessPath": [
      "deleteGroupRoleAssignment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/groups/{group_id}/role-assignments/{assignment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id",
      "assignment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unassign a role from a group",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "assignment_id": "The unique identifier (ID) of the role assignment."
    }
  },
  "listGroupWorkspaces": {
    "accessPath": [
      "listGroupWorkspaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/groups/{group_id}/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token"
    ],
    "description": "List a group's workspaces",
    "parameterDescriptions": {
      "group_id": "The unique identifier (ID) of the group.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination."
    }
  },
  "listIdentities": {
    "accessPath": [
      "listIdentities"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "identity_type",
      "search"
    ],
    "description": "List identities",
    "parameterDescriptions": {
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "identity_type": "The type of identity to filter the results by. If omitted, all identity types are returned.",
      "search": "A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). For user identities, searches the first name, last name, and email for the token. For service identities, searches the display name. A token matches when it is similar to a word of the searched field, so a prefix or a typo of a word still matches; case-insensitive. Requires `identity_type` to be set."
    }
  },
  "createIdentity": {
    "accessPath": [
      "createIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/identities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an identity"
  },
  "getIdentity": {
    "accessPath": [
      "getIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities/{identity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve identity details",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity."
    }
  },
  "updateIdentity": {
    "accessPath": [
      "updateIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "display_name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/identities/{identity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an identity's name",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity."
    }
  },
  "deleteIdentity": {
    "accessPath": [
      "deleteIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/identities/{identity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an identity",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity."
    }
  },
  "listIdentityApiKeys": {
    "accessPath": [
      "listIdentityApiKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities/{identity_id}/api-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "status"
    ],
    "description": "List an identity's API keys",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "status": "The API key status to filter the API keys by. If omitted, all API key statuses are returned."
    }
  },
  "createIdentityApiKey": {
    "accessPath": [
      "createIdentityApiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "expires_in"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/identities/{identity_id}/api-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an API key for an identity",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity."
    }
  },
  "listIdentityGroups": {
    "accessPath": [
      "listIdentityGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities/{identity_id}/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "search"
    ],
    "description": "List an identity's group memberships",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "search": "A user-provided string to filter the results by."
    }
  },
  "listIdentityRoleAssignments": {
    "accessPath": [
      "listIdentityRoleAssignments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities/{identity_id}/role-assignments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "scope",
      "workspace_id",
      "include_inherited",
      "source",
      "source_group_id",
      "search"
    ],
    "description": "List an identity's role assignments",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "scope": "The role scope to filter the results by. If omitted, all role scopes are returned.",
      "workspace_id": "The workspace to filter the results by. Required if `scope` is set to `workspace`.",
      "include_inherited": "If set, results will include role assignments inherited from the groups the identity belongs to.",
      "source": "The source to filter the results by. `direct` returns the identity's direct role assignments, and `group` returns role assignments the identity inherits from the groups it belongs to. If omitted, all role assignments are returned.",
      "source_group_id": "If set, limits results to role assignments inherited by the specified group.",
      "search": "A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). Searches the role name for each token. A token matches when it is similar to a word of the name, so a prefix or a typo of a word still matches; case-insensitive."
    }
  },
  "createIdentityRoleAssignment": {
    "accessPath": [
      "createIdentityRoleAssignment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role_assignment_type",
      "role_id",
      "scope"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/identities/{identity_id}/role-assignments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Assign a role to an identity",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity."
    }
  },
  "deleteIdentityRoleAssignment": {
    "accessPath": [
      "deleteIdentityRoleAssignment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/identities/{identity_id}/role-assignments/{assignment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id",
      "assignment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unassign a role from an identity",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity.",
      "assignment_id": "The unique identifier (ID) of the role assignment."
    }
  },
  "listIdentityWorkspaces": {
    "accessPath": [
      "listIdentityWorkspaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identities/{identity_id}/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token"
    ],
    "description": "List an identity's workspaces",
    "parameterDescriptions": {
      "identity_id": "The unique identifier (ID) of the identity.",
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination."
    }
  },
  "getCurrentIdentity": {
    "accessPath": [
      "getCurrentIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/identity",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get current identity"
  },
  "updateCurrentIdentity": {
    "accessPath": [
      "updateCurrentIdentity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "first_name",
      "last_name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/identity",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update current identity"
  },
  "listImages": {
    "accessPath": [
      "listImages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/images",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "List available images",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "launchInstance": {
    "accessPath": [
      "launchInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "region_name",
      "instance_type_name",
      "ssh_key_names",
      "file_system_names",
      "file_system_mounts",
      "hostname",
      "name",
      "image",
      "user_data",
      "tags",
      "firewall_rulesets",
      "workspace_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/instance-operations/launch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Launch instances"
  },
  "restartInstance": {
    "accessPath": [
      "restartInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instance_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/instance-operations/restart",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restart instances"
  },
  "terminateInstance": {
    "accessPath": [
      "terminateInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instance_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/instance-operations/terminate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Terminate instances"
  },
  "listInstanceTypes": {
    "accessPath": [
      "listInstanceTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/instance-types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "List available instance types",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "listInstances": {
    "accessPath": [
      "listInstances"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/instances",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "cluster_id",
      "workspace_id"
    ],
    "description": "List running instances",
    "parameterDescriptions": {
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "cluster_id": "If provided, the resulting list will only include\ninstances that are part of a cluster with this unique identifier (ID).",
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "getInstance": {
    "accessPath": [
      "getInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/instances/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve instance details",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the instance"
    }
  },
  "postInstance": {
    "accessPath": [
      "postInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/instances/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update instance details",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the instance"
    }
  },
  "listRegions": {
    "accessPath": [
      "listRegions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/regions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List regions"
  },
  "listRoles": {
    "accessPath": [
      "listRoles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/roles",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "search",
      "role_type",
      "is_builtin",
      "permission_ids",
      "order_by",
      "direction"
    ],
    "description": "List all roles",
    "parameterDescriptions": {
      "page_size": "Maximum number of results per page. Can be between 1 and 100. The default is 50.",
      "page_token": "A page token for cursor-based pagination.",
      "search": "Search against the role name and description. Unless order_by is given, results are ranked best match first.",
      "role_type": "Filter to account roles or workspace roles. If omitted, both are returned.",
      "is_builtin": "Filter to built-in roles (true) or custom roles (false). If omitted, both are returned.",
      "permission_ids": "Only return roles that grant every listed permission. Repeat the parameter to require several.",
      "order_by": "The field to sort by. Defaults to relevance when search is given and created_at otherwise. relevance requires search.",
      "direction": "The sort direction. Defaults to desc for created_at and relevance and asc for every other field."
    }
  },
  "getRole": {
    "accessPath": [
      "getRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/roles/{role_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "role_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get role details",
    "parameterDescriptions": {
      "role_id": "The unique identifier (ID) of the role."
    }
  },
  "listSSHKeys": {
    "accessPath": [
      "listSshKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/ssh-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace_id"
    ],
    "description": "List your SSH keys",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace to filter by"
    }
  },
  "addSSHKey": {
    "accessPath": [
      "addSshKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "public_key",
      "workspace_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/ssh-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add an SSH key"
  },
  "deleteSSHKey": {
    "accessPath": [
      "deleteSshKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/ssh-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an SSH key",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the SSH key to delete"
    }
  },
  "listTickets": {
    "accessPath": [
      "listTickets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "type",
      "severity",
      "priority",
      "device_serial",
      "order_by",
      "direction",
      "page_token"
    ],
    "description": "List support tickets",
    "parameterDescriptions": {
      "status": "The current status of a support ticket.",
      "type": "The type of support ticket.",
      "severity": "The severity level for incident tickets.",
      "priority": "The priority level of a support ticket.",
      "device_serial": "The serial number of the affected device. Matching is case-insensitive.",
      "order_by": "Specifies the field used to sort the list of tickets.",
      "direction": "Specifies the order in which to sort the list of tickets.",
      "page_token": "A page token. Provide this token in your next request to retrieve the next page of results. If there are no additional pages, this field has a null value."
    }
  },
  "createTicket": {
    "accessPath": [
      "createTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subject",
      "description",
      "type",
      "severity",
      "priority",
      "ip",
      "instance_id",
      "cluster_id",
      "hostname",
      "device_serial",
      "requester_email",
      "affected_devices"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a support ticket"
  },
  "getTicket": {
    "accessPath": [
      "getTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tickets/{ticket_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a support ticket",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID."
    }
  },
  "updateTicket": {
    "accessPath": [
      "updateTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "severity",
      "priority",
      "comment",
      "affected_devices"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/tickets/{ticket_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a support ticket",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID."
    }
  },
  "listAttachments": {
    "accessPath": [
      "listAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tickets/{ticket_id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status"
    ],
    "description": "List ticket attachments",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID.",
      "status": "The current status of an attachment upload."
    }
  },
  "initiateAttachmentUpload": {
    "accessPath": [
      "initiateAttachmentUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filename",
      "content_type",
      "size_bytes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tickets/{ticket_id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Initiate attachment upload",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID."
    }
  },
  "deleteAttachment": {
    "accessPath": [
      "deleteAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/tickets/{ticket_id}/attachments/{attachment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete attachment",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID.",
      "attachment_id": "The attachment ID."
    }
  },
  "completeAttachmentUpload": {
    "accessPath": [
      "completeAttachmentUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tickets/{ticket_id}/attachments/{attachment_id}/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Complete attachment upload",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID.",
      "attachment_id": "The attachment ID."
    }
  },
  "getAttachmentDownloadUrl": {
    "accessPath": [
      "getAttachmentDownloadUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tickets/{ticket_id}/attachments/{attachment_id}/download",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get attachment download URL",
    "parameterDescriptions": {
      "ticket_id": "The ticket ID.",
      "attachment_id": "The attachment ID."
    }
  },
  "listWorkspaces": {
    "accessPath": [
      "listWorkspaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "view"
    ],
    "description": "List workspaces"
  },
  "createWorkspace": {
    "accessPath": [
      "createWorkspace"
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
    "routeTemplate": "/api/v1/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create workspace"
  },
  "getWorkspace": {
    "accessPath": [
      "getWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workspaces/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve workspace details",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the workspace"
    }
  },
  "updateWorkspace": {
    "accessPath": [
      "updateWorkspace"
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
    "routeTemplate": "/api/v1/workspaces/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update workspace",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the workspace"
    }
  },
  "deleteWorkspace": {
    "accessPath": [
      "deleteWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/workspaces/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workspace",
    "parameterDescriptions": {
      "id": "The unique identifier (ID) of the workspace"
    }
  },
  "listWorkspaceMemberships": {
    "accessPath": [
      "listWorkspaceMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workspaces/{workspace_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List workspace memberships",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace."
    }
  },
  "createWorkspaceMembership": {
    "accessPath": [
      "createWorkspaceMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "member_type",
      "member_id",
      "role_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/workspaces/{workspace_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create workspace membership",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace."
    }
  },
  "getWorkspaceMembership": {
    "accessPath": [
      "getWorkspaceMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/workspaces/{workspace_id}/memberships/{membership_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_id",
      "membership_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get workspace membership details",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace.",
      "membership_id": "The unique identifier (ID) of the membership."
    }
  },
  "deleteWorkspaceMembership": {
    "accessPath": [
      "deleteWorkspaceMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/workspaces/{workspace_id}/memberships/{membership_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_id",
      "membership_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workspace membership",
    "parameterDescriptions": {
      "workspace_id": "The unique identifier (ID) of the workspace.",
      "membership_id": "The unique identifier (ID) of the membership."
    }
  }
} satisfies ToolRuntimeMetadataMap;
