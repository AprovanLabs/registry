import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "ListGroups": {
    "accessPath": [
      "listGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exclude_deleted",
      "include",
      "page",
      "per_page",
      "sort",
      "include_boundary_indicators",
      "include_item_cursors"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Groups",
    "parameterDescriptions": {
      "exclude_deleted": "Whether to exclude deleted entities",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\n",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n"
    }
  },
  "CreateGroup": {
    "accessPath": [
      "createGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "group"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Group"
  },
  "ShowGroupById": {
    "accessPath": [
      "showGroupById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Show Group",
    "parameterDescriptions": {
      "group_id": "The ID of the group",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\n"
    }
  },
  "UpdateGroup": {
    "accessPath": [
      "updateGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "group"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Group",
    "parameterDescriptions": {
      "group_id": "The ID of the group"
    }
  },
  "DeleteGroup": {
    "accessPath": [
      "deleteGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Group",
    "parameterDescriptions": {
      "group_id": "The ID of the group"
    }
  },
  "CountGroups": {
    "accessPath": [
      "countGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/groups/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Count Groups"
  },
  "ListMacros": {
    "accessPath": [
      "listMacros"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/macros",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "access",
      "active",
      "category",
      "group_id",
      "only_viewable",
      "sort_by",
      "sort_order",
      "sort",
      "page",
      "per_page"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Macros",
    "parameterDescriptions": {
      "include": "A sideload to include in the response. See [Sideloads](#sideloads-2)",
      "access": "Filter macros by access. Possible values are \"personal\", \"agents\", \"shared\", or \"account\". The \"agents\" value returns all personal macros for the account's agents and is only available to admins.",
      "active": "Filter by active macros if true or inactive macros if false",
      "category": "Filter macros by category",
      "group_id": "Filter macros by group",
      "only_viewable": "If true, returns only macros that can be applied to tickets. If false, returns all macros the current user can manage. Default is false",
      "sort_by": "Possible values are \"alphabetical\", \"created_at\", \"updated_at\", \"usage_1h\", \"usage_24h\", \"usage_7d\", or \"usage_30d\". Defaults to alphabetical",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others",
      "sort": "Sort order for cursor pagination. Possible values are \"alphabetical\", \"position\", \"created_at\", or \"updated_at\".\nPrefix with a dash (`-`) for descending order. Example: \"-updated_at\".\nUsage-based sorts (`sort_by=usage_*`) are not supported with cursor pagination.\n",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n"
    }
  },
  "CreateMacro": {
    "accessPath": [
      "createMacro"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "macro"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/macros",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Macro"
  },
  "ShowMacro": {
    "accessPath": [
      "showMacro"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/macros/{macro_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "macro_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Show Macro",
    "parameterDescriptions": {
      "macro_id": "The ID of the macro"
    }
  },
  "UpdateMacro": {
    "accessPath": [
      "updateMacro"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "macro"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/macros/{macro_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "macro_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Macro",
    "parameterDescriptions": {
      "macro_id": "The ID of the macro"
    }
  },
  "DeleteMacro": {
    "accessPath": [
      "deleteMacro"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/macros/{macro_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "macro_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Macro",
    "parameterDescriptions": {
      "macro_id": "The ID of the macro"
    }
  },
  "ShowChangesToTicket": {
    "accessPath": [
      "showChangesToTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/macros/{macro_id}/apply",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "macro_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "normalize_comment"
    ],
    "description": "Show Changes to Ticket",
    "parameterDescriptions": {
      "macro_id": "The ID of the macro",
      "normalize_comment": "If true, normalizes the newline formatting of the macro's comment to more closely match the formatting produced by the ticket comment editor"
    }
  },
  "ListActiveMacros": {
    "accessPath": [
      "listActiveMacros"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/macros/active",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "access",
      "category",
      "group_id",
      "sort_by",
      "sort_order",
      "page",
      "per_page",
      "sort"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Active Macros",
    "parameterDescriptions": {
      "include": "A sideload to include in the response. See [Sideloads](#sideloads-2)",
      "access": "Filter macros by access. Possible values are \"personal\", \"agents\", \"shared\", or \"account\". The \"agents\" value returns all personal macros for the account's agents and is only available to admins.",
      "category": "Filter macros by category",
      "group_id": "Filter macros by group",
      "sort_by": "Possible values are \"alphabetical\", \"created_at\", \"updated_at\", \"usage_1h\", \"usage_24h\", \"usage_7d\", or \"usage_30d\". Defaults to alphabetical",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort": "Sort order for cursor pagination. Possible values are \"alphabetical\", \"position\", \"created_at\", or \"updated_at\".\nPrefix with a dash (`-`) for descending order. Example: \"-updated_at\".\n"
    }
  },
  "SearchMacro": {
    "accessPath": [
      "searchMacro"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/macros/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "access",
      "active",
      "category",
      "group_id",
      "only_viewable",
      "sort_by",
      "sort_order",
      "query"
    ],
    "description": "Search Macros",
    "parameterDescriptions": {
      "include": "A sideload to include in the response. See [Sideloads](#sideloads-2)",
      "access": "Filter macros by access. Possible values are \"personal\", \"agents\", \"shared\", or \"account\". The \"agents\" value returns all personal macros for the account's agents and is only available to admins.",
      "active": "Filter by active macros if true or inactive macros if false",
      "category": "Filter macros by category",
      "group_id": "Filter macros by group",
      "only_viewable": "If true, returns only macros that can be applied to tickets. If false, returns all macros the current user can manage. Default is false",
      "sort_by": "Possible values are \"alphabetical\", \"created_at\", \"updated_at\", or \"position\". Defaults to alphabetical",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others",
      "query": "Query string used to find macros with matching titles"
    }
  },
  "ListOrganizations": {
    "accessPath": [
      "listOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page",
      "sort",
      "include_boundary_indicators",
      "include_item_cursors"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Organizations",
    "parameterDescriptions": {
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n"
    }
  },
  "CreateOrganization": {
    "accessPath": [
      "createOrganization"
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
    "routeTemplate": "/api/v2/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Organization"
  },
  "ShowOrganization": {
    "accessPath": [
      "showOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "include_boundary_indicators",
      "include_item_cursors"
    ],
    "description": "Show Organization",
    "parameterDescriptions": {
      "organization_id": "The ID of an organization",
      "include": "Include additional related data. Supported values: `lookup_relationship_fields`.\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n"
    }
  },
  "UpdateOrganization": {
    "accessPath": [
      "updateOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "organization"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Organization",
    "parameterDescriptions": {
      "organization_id": "The ID of an organization"
    }
  },
  "DeleteOrganization": {
    "accessPath": [
      "deleteOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Organization",
    "parameterDescriptions": {
      "organization_id": "The ID of an organization"
    }
  },
  "ListOrganizationTickets": {
    "accessPath": [
      "listOrganizationTickets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{organization_id}/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Organization Tickets",
    "parameterDescriptions": {
      "organization_id": "The ID of an organization"
    }
  },
  "ListOrganizationUsers": {
    "accessPath": [
      "listOrganizationUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{organization_id}/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role",
      "role[]",
      "permission_set",
      "external_id",
      "sort_by",
      "sort_order",
      "page",
      "per_page"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Organization Users",
    "parameterDescriptions": {
      "organization_id": "The ID of an organization",
      "role": "Filters the results by role. Possible values are \"end-user\", \"agent\", \"admin\", or a custom role name\n",
      "role[]": "Filters the results by more than one role using the format `role[]={role}&role[]={role}`\n",
      "permission_set": "For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request",
      "external_id": "List users by external id. External id has to be unique for each user under the same account.",
      "sort_by": "The field to sort users by",
      "sort_order": "The sort order",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n"
    }
  },
  "CountOrganizations": {
    "accessPath": [
      "countOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_boundary_indicators",
      "include_item_cursors"
    ],
    "description": "Count Organizations",
    "parameterDescriptions": {
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n"
    }
  },
  "SearchOrganizations": {
    "accessPath": [
      "searchOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "external_id",
      "name"
    ],
    "description": "Search Organizations",
    "parameterDescriptions": {
      "external_id": "The external id of an organization",
      "name": "The name of an organization"
    }
  },
  "ShowManyOrganizations": {
    "accessPath": [
      "showManyOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/show_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ids",
      "external_ids"
    ],
    "description": "Show Many Organizations",
    "parameterDescriptions": {
      "ids": "A list of organization ids",
      "external_ids": "A list of external ids"
    }
  },
  "search": {
    "accessPath": [
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "sort_by",
      "sort_order",
      "brand_id",
      "include"
    ],
    "description": "List Search Results",
    "parameterDescriptions": {
      "query": "The search query. See [Query basics](#query-basics) above. For details on the query syntax, see the [Zendesk Support search reference](https://support.zendesk.com/hc/en-us/articles/4408886879258)",
      "sort_by": "One of `updated_at`, `created_at`, `priority`, `status`, or `ticket_type`. Defaults to sorting by relevance",
      "sort_order": "One of `asc` or `desc`.  Defaults to `desc`",
      "brand_id": "When brand separation is enabled, scopes user results to the specified brand.\nThis parameter applies only when the account has brand separation enabled\n(`brand_user_separation_eap`). Non-user document types are unaffected.\n\nAccepted values:\n\n* \"all\" — apply no brand scoping.\n* 0 — return only account-scoped (brand-less) end users; all agents and admins remain visible.\n* A numeric brand id — if the brand has user separation enabled, return that\n  brand's end users plus the agents with membership in that brand and all admins.\n  If the brand's users are account-scoped, return the account-scoped end users, any end\n  users still indexed with the brand, and all agents and admins. A brand id that does\n  not exist on the account matches no users.\n\nAny other value returns 400 Bad Request, whether or not brand separation is enabled.\n\nOmitting `brand_id` applies no brand scoping; this endpoint does not fall back to the\naccount's default brand_id behavior. Use the users search and autocomplete endpoints\nfor that fallback.\n\nThe query keyword forms (`query=type:user brand_id:{brand_id}` and `brand:{brand_id}`)\ncontinue to work. They match the brand id as indexed on every document type, so agents\nand admins match only through their brand memberships. When brand separation is enabled\nand the brand's users are account-scoped, they also match every account-scoped end user,\nand a negated keyword (`-brand_id:{brand_id}`) excludes those end users too.\n",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nThe available sideloads depend on the search result types.\n"
    }
  },
  "ListTicketFields": {
    "accessPath": [
      "listTicketFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/ticket_fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "locale",
      "creator",
      "active_forms_count",
      "only_system_fields",
      "include_anonymous_availability",
      "page",
      "sort",
      "include_boundary_indicators",
      "include_item_cursors"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Ticket Fields",
    "parameterDescriptions": {
      "locale": "Forces the `title_in_portal` property to return a dynamic content variant for the specified locale.\n Only accepts [active locale ids](/api-reference/ticketing/account-configuration/locales/#list-locales).\nExample: `locale=\"de\"`.\n",
      "creator": "Displays the `creator_user_id` and `creator_app_name` properties. If the ticket field is created\n by an app, `creator_app_name` is the name of the app and `creator_user_id` is `-1`. If the ticket field\n is not created by an app, `creator_app_name` is null\n",
      "active_forms_count": "If true, includes the count of active ticket forms associated with each ticket field in the response.\n",
      "only_system_fields": "If true, returns only system ticket fields.\n",
      "include_anonymous_availability": "If true, includes the `relationship_target_publicly_listable` property on each lookup and multi-lookup field that targets a custom object. The property is true when anonymous users can read the target custom object's records. See [Anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access).\n",
      "page": "Cursor-based pagination parameters (JSON:API style).\n\nSupports nested parameters:\n- `page[size]` - Number of records per page (default varies by endpoint, typically 100)\n- `page[after]` - Cursor token to fetch records after this position\n- `page[before]` - Cursor token to fetch records before this position\n\nExample: `?page[size]=50&page[after]=eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9`\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n"
    }
  },
  "ListTickets": {
    "accessPath": [
      "listTickets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "external_id",
      "sort_by",
      "sort_order",
      "support_type_scope",
      "page",
      "per_page",
      "sort",
      "include"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Tickets",
    "parameterDescriptions": {
      "external_id": "Lists tickets by external id. External ids don't have to be unique for each ticket. As a result, the request may return multiple tickets with the same external id.",
      "sort_by": "Sort by",
      "sort_order": "Sort order. Defaults to \"asc\"",
      "support_type_scope": "Lists tickets by support type. Possible values are \"all\", \"agent\", or \"ai_agent\". Defaults to \"agent\"\n",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n"
    }
  },
  "CreateTicket": {
    "accessPath": [
      "createTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "system_metadata",
      "ticket"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Create Ticket",
    "parameterDescriptions": {
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n"
    }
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
    "routeTemplate": "/api/v2/tickets/{ticket_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "reduced_payload_size",
      "remove_duplicate_fields"
    ],
    "description": "Show Ticket",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n",
      "reduced_payload_size": "When true, returns a reduced ticket payload (omits null custom fields).",
      "remove_duplicate_fields": "When true, removes duplicate custom field entries from the response."
    }
  },
  "UpdateTicket": {
    "accessPath": [
      "updateTicket"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "system_metadata",
      "ticket"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tickets/{ticket_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Ticket",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "DeleteTicket": {
    "accessPath": [
      "deleteTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tickets/{ticket_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Ticket",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "ListAuditsForTicket": {
    "accessPath": [
      "listAuditsForTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/audits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "sort",
      "include",
      "include_boundary_indicators",
      "include_item_cursors",
      "filter_events",
      "sort_order"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Audits for a Ticket",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include": "A comma-separated list of sideloads to include in the response.\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "filter_events": "Filter audit events by type. Use the format `filter_events[]=Type1&filter_events[]=Type2`.",
      "sort_order": "Sort order. Defaults to \"asc\""
    }
  },
  "ListTicketComments": {
    "accessPath": [
      "listTicketComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_inline_images",
      "include",
      "per_page",
      "sort_order",
      "sort",
      "page"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Comments",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket",
      "include_inline_images": "Default is false. When true, inline images are also listed as attachments in the response",
      "include": "Accepts \"users\". Use this parameter to list email CCs by side-loading users. Example: `?include=users`. **Note**: If the comment source is email, a deleted user will be represented as the CCd email address. If the comment source is anything else, a deleted user will be represented as the user name.",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort_order": "Sort order. Defaults to \"asc\"",
      "sort": "Cursor pagination sort value. Use `created_at` for ascending order or `-created_at` for descending order",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n"
    }
  },
  "ShowTicketMetricsByTicket": {
    "accessPath": [
      "showTicketMetricsByTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/metrics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Show Ticket Metrics By Ticket",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "ListResourceTags": {
    "accessPath": [
      "listResourceTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Resource Tags",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "SetTagsTicket": {
    "accessPath": [
      "setTagsTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set Tags",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "PutTagsTicket": {
    "accessPath": [
      "putTagsTicket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "safe_update",
      "tags",
      "updated_stamp",
      "via"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tickets/{ticket_id}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticket_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Tags",
    "parameterDescriptions": {
      "ticket_id": "The ID of the ticket"
    }
  },
  "CountTickets": {
    "accessPath": [
      "countTickets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Count Tickets"
  },
  "TicketsCreateMany": {
    "accessPath": [
      "ticketsCreateMany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tickets"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tickets/create_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Many Tickets"
  },
  "TicketsShowMany": {
    "accessPath": [
      "ticketsShowMany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tickets/show_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ids",
      "include"
    ],
    "description": "Show Multiple Tickets",
    "parameterDescriptions": {
      "ids": "Comma-separated list of ticket ids",
      "include": "A comma-separated list of sideloads to include.\n"
    }
  },
  "TicketsUpdateMany": {
    "accessPath": [
      "ticketsUpdateMany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tickets/update_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ids"
    ],
    "description": "Update Many Tickets",
    "parameterDescriptions": {
      "ids": "Comma-separated list of ticket ids"
    }
  },
  "ListUsers": {
    "accessPath": [
      "listUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role",
      "role[]",
      "permission_set",
      "external_id",
      "include",
      "page",
      "per_page",
      "sort",
      "include_boundary_indicators",
      "include_item_cursors",
      "brand_id"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Users",
    "parameterDescriptions": {
      "role": "Filters the results by role. Possible values are \"end-user\", \"agent\", \"admin\", or a custom role name\n",
      "role[]": "Filters the results by more than one role using the format `role[]={role}&role[]={role}`\n",
      "permission_set": "For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request",
      "external_id": "List users by external id. External id has to be unique for each user under the same account.",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "sort": "Field to sort results by. Prefix with `-` for descending order.\n\nWhen used with cursor pagination, this determines the cursor ordering.\n\nExample: `?sort=name` or `?sort=-created_at`\n",
      "include_boundary_indicators": "When true, includes `has_more` indicator in the cursor pagination response meta.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "include_item_cursors": "When true, includes cursor values for each item in the cursor pagination response.\n\nOnly valid with cursor pagination (page[size], page[after], page[before]).\n",
      "brand_id": "When brand separation is enabled, scopes the listing to users belonging to\nthe specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* \"all\" — return all users across all brands (no brand filtering applied).\n* 0 — return only account-scoped (brand-less) end users plus all agents and admins.\n* A numeric brand id — if the brand has user separation enabled, return\n  end users belonging to that brand plus the agents with membership in\n  that brand and all admins. If the brand does not have user separation\n  enabled, the request falls back to account scope (0).\n\nIf `brand_id` is omitted, the account's `brand_user_separation_scope_query_default`\n[brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands)\ndecides the scope. If it's set to `\"error\"`, the request is rejected with `400 Bad Request`.\nAgent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved\nscope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.\n"
    }
  },
  "CreateUser": {
    "accessPath": [
      "createUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create User"
  },
  "getUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Show User",
    "parameterDescriptions": {
      "user_id": "The id of the user",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n"
    }
  },
  "UpdateUser": {
    "accessPath": [
      "updateUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update User",
    "parameterDescriptions": {
      "user_id": "The id of the user"
    }
  },
  "DeleteUser": {
    "accessPath": [
      "deleteUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete User",
    "parameterDescriptions": {
      "user_id": "The id of the user"
    }
  },
  "ListUserRequestedTickets": {
    "accessPath": [
      "listUserRequestedTickets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/{user_id}/tickets/requested",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort_by",
      "sort_order",
      "page",
      "per_page",
      "include",
      "exclude_archived",
      "exclude_count"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List User Requested Tickets",
    "parameterDescriptions": {
      "user_id": "The id of the user",
      "sort_by": "Sort by",
      "sort_order": "Sort order. Defaults to \"asc\"",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n",
      "exclude_archived": "If true, excludes archived tickets from the results.\n",
      "exclude_count": "If true, excludes the total count from the results.\n"
    }
  },
  "CountUsers": {
    "accessPath": [
      "countUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role",
      "role[]",
      "permission_set",
      "brand_id"
    ],
    "description": "Count Users",
    "parameterDescriptions": {
      "role": "Filters the results by role. Possible values are \"end-user\", \"agent\", \"admin\", or a custom role name\n",
      "role[]": "Filters the results by more than one role using the format `role[]={role}&role[]={role}`\n",
      "permission_set": "For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request",
      "brand_id": "When brand separation is enabled, scopes the count to users belonging to\nthe specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* \"all\" — count all users across all brands (no brand filtering applied).\n* 0 — count only account-scoped (brand-less) end users plus all agents and admins.\n* A numeric brand id — if the brand has user separation enabled, count\n  end users belonging to that brand plus the agents with membership in\n  that brand and all admins. If the brand does not have user separation\n  enabled, the request falls back to account scope (0).\n\nIf `brand_id` is omitted, the account's `brand_user_separation_scope_query_default`\n[brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands)\ndecides the scope. If it's set to `\"error\"`, the request is rejected with `400 Bad Request`.\nAgent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved\nscope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.\n"
    }
  },
  "CreateOrUpdateUser": {
    "accessPath": [
      "createOrUpdateUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/create_or_update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Or Update User"
  },
  "ShowCurrentUser": {
    "accessPath": [
      "showCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Show Self",
    "parameterDescriptions": {
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n"
    }
  },
  "SearchUsers": {
    "accessPath": [
      "searchUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page",
      "query",
      "external_id",
      "brand_id",
      "include"
    ],
    "description": "Search Users",
    "parameterDescriptions": {
      "page": "Page number for offset-based pagination (non-negative integer).",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n",
      "query": "The `query` parameter supports the Zendesk search syntax for more advanced\nuser searches. It can specify a partial or full value of any\nuser property, including name, email address, notes, or phone. Example:\n`query=\"jdoe\"`.\nSee the [Search API](/api-reference/ticketing/ticket-management/search/).\n",
      "external_id": "The `external_id` parameter does not support the search syntax. It only accepts ids.\n",
      "brand_id": "When brand separation is enabled, scopes the search to users belonging to\nthe specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* \"all\" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the search to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, search\n  returns end users belonging to that brand plus the agents with membership\n  in that brand and all admins. If the brand does not have user separation\n  enabled, the request falls back to account scope (0).\n\nIf `brand_id` is omitted, the account's `brand_user_separation_scope_query_default`\n[brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands)\ndecides the scope. If it's set to `\"error\"`, the request is rejected with `400 Bad Request`.\nAgent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved\nscope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.\n",
      "include": "A comma-separated list of sideloads to include in the response.\n"
    }
  },
  "ShowManyUsers": {
    "accessPath": [
      "showManyUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/show_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ids",
      "external_ids",
      "include_deleted",
      "brand_id",
      "include"
    ],
    "description": "Show Many Users",
    "parameterDescriptions": {
      "ids": "Accepts a comma-separated list of up to 100 user ids.\n",
      "external_ids": "Accepts a comma-separated list of up to 100 external ids.\n",
      "include_deleted": "If true, returns inactive or deleted users.\n",
      "brand_id": "When brand separation is enabled and `external_ids` is provided, scopes the lookup to\nusers belonging to the specified brand. Only applicable when the account\nhas brand separation enabled. Omitting `brand_id` always uses account\nscope (0), regardless of account or Agent Workspace defaults.\n\nAccepted values when used with `external_ids`:\n\n* 0 — restrict the lookup to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, return\n  only users belonging to that brand; account-scoped agents and admins\n  are excluded. If the brand does not have user separation enabled, the\n  request resolves to account scope (0), including account-scoped agents\n  and end users.\n* \"all\" — invalid for `show_many` lookups.\n\nWhen `ids` is provided instead of `external_ids`, numeric brand scopes\nare accepted but filtering is not applied because user IDs are globally\nunique. `brand_id=all` is rejected consistently with the other many-user\nendpoints.\n",
      "include": "Sideloads to include in the response. Accepts a comma-separated list of values.\nSee [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).\n"
    }
  },
  "ListViews": {
    "accessPath": [
      "listViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "access",
      "active",
      "group_id",
      "sort",
      "sort_by",
      "sort_order",
      "page",
      "per_page"
    ],
    "encodings": {
      "query:page": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List Views",
    "parameterDescriptions": {
      "access": "Only views with given access. May be \"personal\", \"shared\", or \"account\"",
      "active": "Only active views if true, inactive views if false",
      "group_id": "Only views belonging to given group",
      "sort": "The sort parameter used with cursor pagination. Defaults to \"created_at\". Prefix with '-' for descending order",
      "sort_by": "The sort_by parameter used with offset pagination. Possible values are \"alphabetical\", \"created_at\", or \"updated_at\". Defaults to \"position\"",
      "sort_order": "The sort_order parameter used with offset pagination. One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others",
      "page": "Pagination parameter. Supports both traditional offset and cursor-based pagination:\n\n- Traditional: `?page=2` (integer page number)\n- Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)\n\nThese are mutually exclusive - use one format or the other, not both.\n",
      "per_page": "Number of records to return per page.\n\nNote: Default and maximum values vary by endpoint. Check endpoint-specific\ndocumentation for limits.\n"
    }
  },
  "CreateView": {
    "accessPath": [
      "createView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "view"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create View"
  },
  "ShowView": {
    "accessPath": [
      "showView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Show View",
    "parameterDescriptions": {
      "view_id": "The ID of the view, or one of the string aliases `\"incoming\"`, `\"my\"`, or `\"my_groups\"`.",
      "include": "A comma-separated list of sideloads to include in the response.\n"
    }
  },
  "UpdateView": {
    "accessPath": [
      "updateView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "view"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update View",
    "parameterDescriptions": {
      "view_id": "The ID of the view, or one of the string aliases `\"incoming\"`, `\"my\"`, or `\"my_groups\"`."
    }
  },
  "DeleteView": {
    "accessPath": [
      "deleteView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete View",
    "parameterDescriptions": {
      "view_id": "The ID of the view, or one of the string aliases `\"incoming\"`, `\"my\"`, or `\"my_groups\"`."
    }
  },
  "ListTicketsFromView": {
    "accessPath": [
      "listTicketsFromView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/{view_id}/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort_by",
      "sort_order"
    ],
    "description": "List Tickets From a View",
    "parameterDescriptions": {
      "view_id": "The ID of the view, or one of the string aliases `\"incoming\"`, `\"my\"`, or `\"my_groups\"`.",
      "sort_by": "Sort or group the tickets by a column in the [View columns](#view-columns) table. The `subject` and `submitter` columns are not supported",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others"
    }
  },
  "ListActiveViews": {
    "accessPath": [
      "listActiveViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/active",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "access",
      "group_id",
      "sort_by",
      "sort_order"
    ],
    "description": "List Active Views",
    "parameterDescriptions": {
      "access": "Only views with given access. May be \"personal\", \"shared\", or \"account\"",
      "group_id": "Only views belonging to given group",
      "sort_by": "Possible values are \"alphabetical\", \"created_at\", or \"updated_at\". Defaults to \"position\"",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others"
    }
  },
  "CountViews": {
    "accessPath": [
      "countViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Count Views"
  },
  "SearchViews": {
    "accessPath": [
      "searchViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "access",
      "active",
      "group_id",
      "sort_by",
      "sort_order",
      "include"
    ],
    "description": "Search Views",
    "parameterDescriptions": {
      "query": "Query string used to find all views with matching title",
      "access": "Filter views by access. May be \"personal\", \"shared\", or \"account\"",
      "active": "Filter by active views if true or inactive views if false",
      "group_id": "Filter views by group",
      "sort_by": "Possible values are \"alphabetical\", \"created_at\", \"updated_at\", and \"position\". If unspecified, the views are sorted by relevance",
      "sort_order": "One of \"asc\" or \"desc\". Defaults to \"asc\" for alphabetical and position sort, \"desc\" for all others",
      "include": "A sideload to include in the response. See [Sideloads](#sideloads-3)"
    }
  },
  "ListViewsById": {
    "accessPath": [
      "listViewsById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/views/show_many",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ids",
      "active"
    ],
    "description": "List Views By ID",
    "parameterDescriptions": {
      "ids": "List of view's ids separated by commas.",
      "active": "Only active views if true, inactive views if false"
    }
  }
} satisfies ToolRuntimeMetadataMap;
