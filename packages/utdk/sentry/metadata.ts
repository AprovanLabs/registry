import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "List Your Organizations": {
    "accessPath": [
      "listYourOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "owner",
      "cursor",
      "query",
      "sortBy"
    ],
    "description": "Return a list of organizations available to the authenticated session in a region.\nThis is particularly useful for requests with a user bound context. For API key-based requests this will only return the organization that belongs to the key.",
    "parameterDescriptions": {
      "owner": "Specify `true` to restrict results to organizations in which you are an owner.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nValid query fields include:\n- `id`: The organization ID\n- `slug`: The organization slug\n- `status`: The organization's current status (one of `active`, `pending_deletion`, or `deletion_in_progress`)\n- `email` or `member_id`: Filter your organizations by the emails or [organization member IDs](/api/organizations/list-an-organizations-members/) of specific members included\n- `query`: Filter your organizations by name, slug, and members that contain this substring\n\nExample: `query=(slug:foo AND status:active) OR (email:[thing-one@example.com,thing-two@example.com] AND query:bar)`\n",
      "sortBy": "The field to sort results by, in descending order. If not specified the results are sorted by the date they were created.\n\nValid fields include:\n- `members`: By number of members\n- `events`: By number of events in the past 24 hours\n"
    }
  },
  "Retrieve an Organization": {
    "accessPath": [
      "retrieveAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "detailed"
    ],
    "description": "Return details on an individual organization, including various details\nsuch as membership access and teams.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "detailed": "\nSpecify `\"0\"` to return organization details that do not include projects or teams.\n"
    }
  },
  "Update an Organization": {
    "accessPath": [
      "updateAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "name",
      "isEarlyAdopter",
      "hideAiFeatures",
      "codecovAccess",
      "defaultRole",
      "openMembership",
      "eventsMemberAdmin",
      "alertsMemberWrite",
      "attachmentsRole",
      "debugFilesRole",
      "hasGranularReplayPermissions",
      "replayAccessMembers",
      "avatarType",
      "avatar",
      "require2FA",
      "allowSharedIssues",
      "enhancedPrivacy",
      "scrapeJavaScript",
      "storeCrashReports",
      "allowJoinRequests",
      "dataScrubber",
      "dataScrubberDefaults",
      "sensitiveFields",
      "safeFields",
      "scrubIPAddresses",
      "relayPiiConfig",
      "trustedRelays",
      "issueAlertsThreadFlag",
      "metricAlertsThreadFlag",
      "cancelDeletion"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update various attributes and configurable settings for the given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Get Integration Provider Information": {
    "accessPath": [
      "getIntegrationProviderInformation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/config/integrations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "providerKey"
    ],
    "description": "Get integration provider information about all available integrations for an organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "providerKey": "Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers."
    }
  },
  "List an Organization's Custom Dashboards": {
    "accessPath": [
      "listAnOrganizationSCustomDashboards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/dashboards/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "per_page",
      "cursor"
    ],
    "description": "Retrieve a list of custom dashboards that are associated with the given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a New Dashboard for an Organization": {
    "accessPath": [
      "createANewDashboardForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "id",
      "widgets",
      "projects",
      "environment",
      "period",
      "start",
      "end",
      "filters",
      "utc",
      "permissions",
      "is_favorited"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/dashboards/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new dashboard for the given Organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve an Organization's Custom Dashboard": {
    "accessPath": [
      "retrieveAnOrganizationSCustomDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "dashboard_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return details about an organization's custom dashboard.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "dashboard_id": "The ID of the dashboard you'd like to retrieve."
    }
  },
  "Edit an Organization's Custom Dashboard": {
    "accessPath": [
      "editAnOrganizationSCustomDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "title",
      "widgets",
      "projects",
      "environment",
      "period",
      "start",
      "end",
      "filters",
      "utc",
      "permissions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "dashboard_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit an organization's custom dashboard as well as any bulk\nedits on widgets that may have been made. (For example, widgets\nthat have been rearranged, updated queries and fields, specific\ndisplay types, and so on.)",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "dashboard_id": "The ID of the dashboard you'd like to retrieve."
    }
  },
  "Delete an Organization's Custom Dashboard": {
    "accessPath": [
      "deleteAnOrganizationSCustomDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "dashboard_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an organization's custom dashboard.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "dashboard_id": "The ID of the dashboard you'd like to retrieve."
    }
  },
  "Fetch an Organization's Monitors": {
    "accessPath": [
      "fetchAnOrganizationSMonitors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "query",
      "sortBy",
      "id"
    ],
    "description": "List an Organization's Monitors",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "query": "An optional search query for filtering monitors.\n\nAvailable fields are:\n- `name`\n- `type`: e.g. `error`, `metric_issue`, `issue_stream`\n- `assignee`: email, username, #team, me, none\n        ",
      "sortBy": "The property to sort results by. If not specified, the results are sorted by id.\n\nAvailable fields are:\n- `name`\n- `id`\n- `type`\n- `connectedWorkflows`\n- `latestGroup`\n- `openIssues`\n\nPrefix with `-` to sort in descending order.\n        ",
      "id": "The ID of the monitor you'd like to query."
    }
  },
  "Mutate an Organization's Monitors": {
    "accessPath": [
      "mutateAnOrganizationSMonitors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "query",
      "id"
    ],
    "description": "Bulk enable or disable an Organization's Monitors",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "query": "An optional search query for filtering monitors.\n\nAvailable fields are:\n- `name`\n- `type`: e.g. `error`, `metric_issue`, `issue_stream`\n- `assignee`: email, username, #team, me, none\n        ",
      "id": "The ID of the monitor you'd like to query."
    }
  },
  "Bulk Delete Monitors": {
    "accessPath": [
      "bulkDeleteMonitors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "query",
      "sortBy",
      "id"
    ],
    "description": "Bulk delete Monitors for a given organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "query": "An optional search query for filtering monitors.\n\nAvailable fields are:\n- `name`\n- `type`: e.g. `error`, `metric_issue`, `issue_stream`\n- `assignee`: email, username, #team, me, none\n        ",
      "sortBy": "The property to sort results by. If not specified, the results are sorted by id.\n\nAvailable fields are:\n- `name`\n- `id`\n- `type`\n- `connectedWorkflows`\n- `latestGroup`\n- `openIssues`\n\nPrefix with `-` to sort in descending order.\n        ",
      "id": "The ID of the monitor you'd like to query."
    }
  },
  "Fetch a Monitor": {
    "accessPath": [
      "fetchAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/{detector_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "detector_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return details on an individual monitor",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "detector_id": "The ID of the monitor you'd like to query."
    }
  },
  "Update a Monitor by ID": {
    "accessPath": [
      "updateAMonitorById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "workflow_ids",
      "data_sources",
      "config",
      "condition_group",
      "owner",
      "description",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/{detector_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "detector_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing monitor",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "detector_id": "The ID of the monitor you'd like to query."
    }
  },
  "Delete a Monitor": {
    "accessPath": [
      "deleteAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/detectors/{detector_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "detector_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a monitor",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "detector_id": "The ID of the monitor you'd like to query."
    }
  },
  "List an Organization's Discover Saved Queries": {
    "accessPath": [
      "listAnOrganizationSDiscoverSavedQueries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/discover/saved/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "per_page",
      "cursor",
      "query",
      "sortBy"
    ],
    "description": "Retrieve a list of saved queries that are associated with the given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "query": "The name of the Discover query you'd like to filter by.",
      "sortBy": "The property to sort results by. If not specified, the results are sorted by query name.\n\nAvailable fields are:\n- `name`\n- `dateCreated`\n- `dateUpdated`\n- `mostPopular`\n- `recentlyViewed`\n- `myqueries`\n        "
    }
  },
  "Create a New Saved Query": {
    "accessPath": [
      "createANewSavedQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "projects",
      "queryDataset",
      "start",
      "end",
      "range",
      "fields",
      "orderby",
      "environment",
      "query",
      "yAxis",
      "display",
      "topEvents",
      "interval"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/discover/saved/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new saved query for the given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve an Organization's Discover Saved Query": {
    "accessPath": [
      "retrieveAnOrganizationSDiscoverSavedQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/discover/saved/{query_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "query_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a saved query.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "query_id": "The ID of the Discover query you'd like to retrieve."
    }
  },
  "Edit an Organization's Discover Saved Query": {
    "accessPath": [
      "editAnOrganizationSDiscoverSavedQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "projects",
      "queryDataset",
      "start",
      "end",
      "range",
      "fields",
      "orderby",
      "environment",
      "query",
      "yAxis",
      "display",
      "topEvents",
      "interval"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/discover/saved/{query_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "query_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Modify a saved query.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "query_id": "The ID of the Discover query you'd like to retrieve."
    }
  },
  "Delete an Organization's Discover Saved Query": {
    "accessPath": [
      "deleteAnOrganizationSDiscoverSavedQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/discover/saved/{query_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "query_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a saved query.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "query_id": "The ID of the Discover query you'd like to retrieve."
    }
  },
  "List an Organization's Environments": {
    "accessPath": [
      "listAnOrganizationSEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/environments/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "visibility"
    ],
    "description": "Lists an organization's environments.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "visibility": "The visibility of the environments to filter by. Defaults to `visible`."
    }
  },
  "Resolve an Event ID": {
    "accessPath": [
      "resolveAnEventId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/eventids/{event_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "This resolves an event ID to the project slug and internal issue ID and internal event ID.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "event_id": "The event ID to look up."
    }
  },
  "Query Explore Events in Table Format": {
    "accessPath": [
      "queryExploreEventsInTableFormat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/events/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "field",
      "dataset",
      "end",
      "environment",
      "project",
      "start",
      "statsPeriod",
      "per_page",
      "query",
      "sort",
      "cursor"
    ],
    "description": "Retrieves explore data for a given organization.\n\n**Note**: This endpoint is intended to get a table of results, and is not for doing a full export of data sent to\nSentry.\n\nThe `field` query parameter determines what fields will be selected in the `data` and `meta` keys of the endpoint response.\n- The `data` key contains a list of results row by row that match the `query` made\n- The `meta` key contains information about the response, including the unit or type of the fields requested",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "field": "The fields, functions, or equations to request for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/concepts/search/searchable-properties/), under any field that matches the dataset passed to the dataset parameter\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[{name}, {type}]` formatting to avoid ambiguity with any fields,\n    - example: `field=tag[isEnterprise, string]`\n    - example: `field=tag[numberOfBytes, number]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n",
      "dataset": "Which dataset to query. The chosen dataset determines which fields are queryable.\n- `errors` - Error events.\n- `logs` - Structured log events.\n- `profile_functions` - Function-level Profiling data.\n- `spans` - Distributed tracing span events.\n- `tracemetrics` - Application Metrics.\n- `uptime_results` - Uptime monitoring check results.\n",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "environment": "The name of environments to filter by.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100.",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n",
      "sort": "What to order the results of the query by. Must be something in the `field` list, excluding equations.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Query Explore Events in Timeseries Format": {
    "accessPath": [
      "queryExploreEventsInTimeseriesFormat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/events-timeseries/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "dataset",
      "end",
      "environment",
      "project",
      "start",
      "statsPeriod",
      "topEvents",
      "comparisonDelta",
      "interval",
      "sort",
      "groupBy",
      "yAxis",
      "query",
      "disableAggregateExtrapolation",
      "preventMetricAggregates",
      "excludeOther"
    ],
    "description": "Retrieves explore data for a given organization as a timeseries.\n\nThis endpoint can return timeseries for either 1 or many axis, and results grouped to the top events depending\non the parameters passed",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "dataset": "Which dataset to query. The chosen dataset determines which fields are queryable.\n- `errors` - Error events.\n- `logs` - Structured log events.\n- `profile_functions` - Function-level Profiling data.\n- `spans` - Distributed tracing span events.\n- `tracemetrics` - Application Metrics.\n- `uptime_results` - Uptime monitoring check results.\n",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "environment": "The name of environments to filter by.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "topEvents": "The number of top event results to return, must be between 1 and 10.\nWhen TopEvents is passed, both sort and groupBy are required parameters",
      "comparisonDelta": "The delta in seconds to return additional offset timeseries by",
      "interval": "The size of the bucket for the timeseries to have, must be a value smaller than the window being\nqueried. If the interval is invalid a default interval will be selected instead",
      "sort": "What to order the results of the query by. Must be something in the `field` list, excluding equations.",
      "groupBy": "List of fields to group by, *Required* for topEvents queries as this and sort determine what the\ntop events are",
      "yAxis": "The aggregate field to create the timeseries for, defaults to `count()` when not included",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n",
      "disableAggregateExtrapolation": "Whether to disable the use of extrapolation and return the sampled values, due to sampling the\nnumber returned may be less than the actual values sent to Sentry",
      "preventMetricAggregates": "Whether to throw an error when aggregates are passed in the query or groupBy",
      "excludeOther": "Only applicable with TopEvents, whether to include the 'other' timeseries which represents all the\nevents that aren't in the top groups."
    }
  },
  "Create an External User": {
    "accessPath": [
      "createAnExternalUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "external_name",
      "provider",
      "integration_id",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/external-users/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link a user from an external provider to a Sentry user.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Update an External User": {
    "accessPath": [
      "updateAnExternalUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "external_name",
      "provider",
      "integration_id",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/external-users/{external_user_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "external_user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a user in an external provider that is currently linked to a Sentry user.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "external_user_id": "The ID of the external user object. This is returned when creating an external user."
    }
  },
  "Delete an External User": {
    "accessPath": [
      "deleteAnExternalUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/external-users/{external_user_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "external_user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete the link between a user from an external provider and a Sentry user.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "external_user_id": "The ID of the external user object. This is returned when creating an external user."
    }
  },
  "Retrieve Data Forwarders for an Organization": {
    "accessPath": [
      "retrieveDataForwardersForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/forwarding/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of data forwarders for an organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Create a Data Forwarder for an Organization": {
    "accessPath": [
      "createADataForwarderForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "organization_id",
      "provider",
      "is_enabled",
      "enroll_new_projects",
      "config",
      "project_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/forwarding/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates a new data forwarder for an organization.\nOnly one data forwarder can be created per provider for a given organization.\n\nProject-specific overrides can only be created after creating the data forwarder.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Update a Data Forwarder for an Organization": {
    "accessPath": [
      "updateADataForwarderForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "organization_id",
      "provider",
      "is_enabled",
      "enroll_new_projects",
      "config",
      "project_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "data_forwarder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates a data forwarder for an organization or update a project-specific override.\nUpdates to the data forwarder's configuration require `org:write` permissions, and the entire\nconfiguration to be provided, including the `project_ids` field.\n\nTo configure project-specific overrides, specify only the following fields:\n\n  - 'project_id': The ID of the project to create/modify the override for.\n  - 'overrides': Follows the same format as `config` but all provider fields are optional, since only specified fields are overridden.\n  - 'is_enabled': To enable/disable the forwarder for events on the specific project.\n\nOverrides can be performed with `project:write` permissions on the project being modified.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "data_forwarder_id": "The ID of the data forwarder you'd like to query."
    }
  },
  "Delete a Data Forwarder for an Organization": {
    "accessPath": [
      "deleteADataForwarderForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "data_forwarder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deletes a data forwarder for an organization. All project-specific overrides will be deleted as well.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "data_forwarder_id": "The ID of the data forwarder you'd like to query."
    }
  },
  "List an Organization's Available Integrations": {
    "accessPath": [
      "listAnOrganizationSAvailableIntegrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/integrations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "providerKey",
      "features",
      "includeConfig",
      "cursor"
    ],
    "description": "Lists all the available Integrations for an Organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "providerKey": "Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers.",
      "features": "Integration features to filter by. See our [Integrations Documentation](/product/integrations/) for an updated list of features. Current available ones are:\n- `alert-rule`\n- `chat-unfurl`\n- `codeowners`\n- `commits`\n- `data-forwarding`\n- `deployment`\n- `enterprise-alert-rule`\n- `enterprise-incident-management`\n- `incident-management`\n- `issue-basic`\n- `issue-sync`\n- `mobile`\n- `serverless`\n- `session-replay`\n- `stacktrace-link`\n- `ticket-rules`\n    ",
      "includeConfig": "Specify `True` to fetch third-party integration configurations. Note that this can add several seconds to the response time.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Retrieve an Integration for an Organization": {
    "accessPath": [
      "retrieveAnIntegrationForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/integrations/{integration_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "integration_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "OrganizationIntegrationBaseEndpoints expect both Integration and\nOrganizationIntegration DB entries to exist for a given organization and\nintegration_id.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "integration_id": "The ID of the integration installed on the organization."
    }
  },
  "Delete an Integration for an Organization": {
    "accessPath": [
      "deleteAnIntegrationForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/integrations/{integration_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "integration_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "OrganizationIntegrationBaseEndpoints expect both Integration and\nOrganizationIntegration DB entries to exist for a given organization and\nintegration_id.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "integration_id": "The ID of the integration installed on the organization."
    }
  },
  "List an Organization's Issues": {
    "accessPath": [
      "listAnOrganizationSIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "project",
      "statsPeriod",
      "start",
      "end",
      "groupStatsPeriod",
      "shortIdLookup",
      "query",
      "viewId",
      "sort",
      "limit",
      "expand",
      "collapse",
      "cursor"
    ],
    "description": "Return a list of issues for an organization. All parameters are supplied as query string parameters. A default query of `is:unresolved` is applied. To return all results, use an empty query value (i.e. ``?query=`). ",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "environment": "The name of environments to filter by.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "groupStatsPeriod": "The timeline on which stats for the groups should be presented.",
      "shortIdLookup": "If this is set to `1` then the query will be parsed for issue short IDs. These may ignore other filters (e.g. projects), which is why it is an opt-in.",
      "query": "An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string.",
      "viewId": "The ID of the view to use. If no query is present, the view's query and filters will be applied.",
      "sort": "The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`).",
      "limit": "The maximum number of issues to affect. The maximum is 100.",
      "expand": "Additional data to include in the response.",
      "collapse": "Fields to remove from the response to improve query performance.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Bulk Mutate an Organization's Issues": {
    "accessPath": [
      "bulkMutateAnOrganizationSIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox",
      "status",
      "statusDetails",
      "substatus",
      "hasSeen",
      "isBookmarked",
      "isPublic",
      "isSubscribed",
      "merge",
      "discard",
      "assignedTo",
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "project",
      "id",
      "query",
      "viewId",
      "sort",
      "limit"
    ],
    "description": "Bulk mutate various attributes on a maxmimum of 1000 issues. \n- For non-status updates, the `id` query parameter is required. \n- For status updates, the `id` query parameter may be omitted to update issues that match the filtering. \nIf any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "environment": "The name of environments to filter by.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "id": "The list of issue IDs to mutate. It is optional for status updates, in which an implicit `update all` is assumed.",
      "query": "An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string.",
      "viewId": "The ID of the view to use. If no query is present, the view's query and filters will be applied.",
      "sort": "The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`).",
      "limit": "The maximum number of issues to affect. The maximum is 100."
    }
  },
  "Bulk Remove an Organization's Issues": {
    "accessPath": [
      "bulkRemoveAnOrganizationSIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "project",
      "id",
      "query",
      "viewId",
      "sort",
      "limit"
    ],
    "description": "Permanently remove the given issues. If IDs are provided, queries and filtering will be ignored. If any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "environment": "The name of environments to filter by.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "id": "The list of issue IDs to be removed. If not provided, it will attempt to remove the first 1000 issues.",
      "query": "An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string.",
      "viewId": "The ID of the view to use. If no query is present, the view's query and filters will be applied.",
      "sort": "The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`).",
      "limit": "The maximum number of issues to affect. The maximum is 100."
    }
  },
  "List an Organization's Members": {
    "accessPath": [
      "listAnOrganizationSMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "List all organization members.\n\nResponse includes pending invites that are approved by organization owners or managers but waiting to be accepted by the invitee.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Add a Member to an Organization": {
    "accessPath": [
      "addAMemberToAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "orgRole",
      "teamRoles",
      "sendInvite",
      "reinvite"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or invite a member to an organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve an Organization Member": {
    "accessPath": [
      "retrieveAnOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an organization member's details.\n\nResponse will be a pending invite if it has been approved by organization owners or managers but is waiting to be accepted by the invitee.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the organization member."
    }
  },
  "Update an Organization Member's Roles": {
    "accessPath": [
      "updateAnOrganizationMemberSRoles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "orgRole",
      "teamRoles"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a member's [organization-level](https://docs.sentry.io/organization/membership/#organization-level-roles) and [team-level](https://docs.sentry.io/organization/membership/#team-level-roles) roles.\n\nNote that for changing organization-roles, this endpoint is restricted to\n[user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens).\nAdditionally, both the original and desired organization role must have\nthe same or lower permissions than the role of the organization user making the request\n\nFor example, an organization Manager may change someone's role from\nMember to Manager, but not to Owner.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the member to update."
    }
  },
  "Delete an Organization Member": {
    "accessPath": [
      "deleteAnOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an organization member.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the member to delete."
    }
  },
  "Add an Organization Member to a Team": {
    "accessPath": [
      "addAnOrganizationMemberToATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "This request can return various success codes depending on the context of the team:\n- **`201`**: The member has been successfully added.\n- **`202`**: The member needs permission to join the team and an access request\nhas been generated.\n- **`204`**: The member is already on the team.\n\nIf the team is provisioned through an identity provider, the member cannot join the\nteam through Sentry.\n\nNote the permission scopes vary depending on the organization setting `\"Open Membership\"`\nand the type of authorization token. The following table outlines the accepted scopes.\n<table style=\"width: 100%;\">\n<thead>\n    <tr>\n    <th style=\"width: 33%;\"></th>\n    <th colspan=\"2\" style=\"text-align: center; font-weight: bold; width: 33%;\">Open Membership</th>\n    </tr>\n</thead>\n<tbody>\n    <tr>\n    <td style=\"width: 34%;\"></td>\n    <td style=\"text-align: center; font-weight: bold; width: 33%;\">On</td>\n    <td style=\"text-align: center; font-weight: bold; width: 33%;\">Off</td>\n    </tr>\n    <tr>\n    <td style=\"text-align: center; font-weight: bold; vertical-align: middle;\"><a\n    href=\"https://docs.sentry.io/account/auth-tokens/#internal-integrations\">Internal Integration Token</a></td>\n    <td style=\"text-align: left; width: 33%;\">\n        <ul style=\"list-style-type: none; padding-left: 0;\">\n        <li><strong style=\"color: #9c5f99;\">&bull; org:read</strong></li>\n        </ul>\n    </td>\n    <td style=\"text-align: left; width: 33%;\">\n        <ul style=\"list-style-type: none; padding-left: 0;\">\n        <li><strong style=\"color: #9c5f99;\">&bull; org:write</strong></li>\n        <li><strong style=\"color: #9c5f99;\">&bull; team:write</strong></li>\n        </ul>\n    </td>\n    </tr>\n    <tr>\n    <td style=\"text-align: center; font-weight: bold; vertical-align: middle;\"><a\n    href=\"https://docs.sentry.io/account/auth-tokens/#user-auth-tokens\">User Auth Token</a></td>\n    <td style=\"text-align: left; width: 33%;\">\n        <ul style=\"list-style-type: none; padding-left: 0;\">\n        <li><strong style=\"color: #9c5f99;\">&bull; org:read</strong></li>\n        </ul>\n    </td>\n    <td style=\"text-align: left; width: 33%;\">\n        <ul style=\"list-style-type: none; padding-left: 0;\">\n        <li><strong style=\"color: #9c5f99;\">&bull; org:read*</strong></li>\n        <li><strong style=\"color: #9c5f99;\">&bull; org:write</strong></li>\n        <li><strong style=\"color: #9c5f99;\">&bull; org:read +</strong></li>\n        <li><strong style=\"color: #9c5f99;\">&nbsp; &nbsp;team:write**</strong></li>\n        </ul>\n    </td>\n    </tr>\n</tbody>\n</table>\n\n\n*Organization members are restricted to this scope. When sending a request, it will always\nreturn a 202 and request an invite to the team.\n\n\n\\*\\*Team Admins must have both **`org:read`** and **`team:write`** scopes in their user\nauthorization token to add members to their teams.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the organization member to add to the team",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Update an Organization Member's Team Role": {
    "accessPath": [
      "updateAnOrganizationMemberSTeamRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "teamRole"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "The relevant organization member must already be a part of the team.\n\nNote that for organization admins, managers, and owners, they are\nautomatically granted a minimum team role of `admin` on all teams they\nare part of. Read more about [team roles](https://docs.sentry.io/product/teams/roles/).",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the organization member to change",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Delete an Organization Member from a Team": {
    "accessPath": [
      "deleteAnOrganizationMemberFromATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an organization member from a team.\n\nNote the permission scopes vary depending on the type of authorization token. The following\ntable outlines the accepted scopes.\n<table style=\"width: 100%;\">\n    <tr style=\"width: 50%;\">\n        <td style=\"width: 50%; text-align: center; font-weight: bold; vertical-align: middle;\"><a href=\"https://docs.sentry.io/api/auth/#auth-tokens\">Org Auth Token</a></td>\n        <td style=\"width: 50%; text-align: left;\">\n            <ul style=\"list-style-type: none; padding-left: 0;\">\n                <li><strong style=\"color: #9c5f99;\">&bull; org:write</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; org:admin</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; team:admin</strong></li>\n            </ul>\n        </td>\n    </tr>\n    <tr style=\"width: 50%;\">\n        <td style=\"width: 50%; text-align: center; font-weight: bold; vertical-align: middle;\"><a href=\"https://docs.sentry.io/api/auth/#user-authentication-tokens\">User Auth Token</a></td>\n        <td style=\"width: 50%; text-align: left;\">\n            <ul style=\"list-style-type: none; padding-left: 0;\">\n                <li><strong style=\"color: #9c5f99;\">&bull; org:read*</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; org:write</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; org:admin</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; team:admin</strong></li>\n                <li><strong style=\"color: #9c5f99;\">&bull; org:read + team:admin**</strong></li>\n            </ul>\n        </td>\n    </tr>\n</table>\n\n\n\\***`org:read`** can only be used to remove yourself from the teams you are a member of.\n\n\n\\*\\*Team Admins must have both **`org:read`** and **`team:admin`** scopes in their user\nauthorization token to delete members from their teams.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the organization member to delete from the team",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Retrieve Monitors for an Organization": {
    "accessPath": [
      "retrieveMonitorsForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "environment",
      "owner",
      "cursor"
    ],
    "description": "Lists monitors, including nested monitor environments. May be filtered to a project or environment.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "environment": "The name of environments to filter by.",
      "owner": "The owner of the monitor, in the format `user:id` or `team:id`. May be specified multiple times.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a Monitor": {
    "accessPath": [
      "createAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "project",
      "name",
      "config",
      "slug",
      "status",
      "owner",
      "is_muted"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new monitor.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve a Monitor": {
    "accessPath": [
      "retrieveAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Retrieves details for a monitor.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor.",
      "environment": "The name of environments to filter by."
    }
  },
  "Update a Monitor": {
    "accessPath": [
      "updateAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "project",
      "name",
      "config",
      "slug",
      "status",
      "owner",
      "is_muted"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a monitor.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor."
    }
  },
  "Delete a Monitor or Monitor Environments": {
    "accessPath": [
      "deleteAMonitorOrMonitorEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Delete a monitor or monitor environments.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor.",
      "environment": "The name of environments to filter by."
    }
  },
  "Retrieve Check-Ins for a Monitor": {
    "accessPath": [
      "retrieveCheckInsForAMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Retrieve a list of check-ins for a monitor",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List Spike Protection Notifications": {
    "accessPath": [
      "listSpikeProtectionNotifications"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/notifications/actions/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "project_id_or_slug",
      "triggerType"
    ],
    "description": "Returns all Spike Protection Notification Actions for an organization.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.\n\nYou can use either the `project` or `projectSlug` query parameter to filter for certain projects. Note that if both are present, `projectSlug` takes priority.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "project_id_or_slug": "The project slugs to filter by. Use `$all` to include all available projects. For example, the following are valid parameters:\n- `/?projectSlug=$all`\n- `/?projectSlug=android&projectSlug=javascript-react`\n",
      "triggerType": "Type of the trigger that causes the notification. The only supported value right now is: `spike-protection`"
    }
  },
  "Create a Spike Protection Notification Action": {
    "accessPath": [
      "createASpikeProtectionNotificationAction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "trigger_type",
      "service_type",
      "integration_id",
      "target_identifier",
      "target_display",
      "projects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/notifications/actions/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates a new Notification Action for Spike Protection.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve a Spike Protection Notification Action": {
    "accessPath": [
      "retrieveASpikeProtectionNotificationAction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "action_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a serialized Spike Protection Notification Action object.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "action_id": "ID of the notification action to retrieve"
    }
  },
  "Update a Spike Protection Notification Action": {
    "accessPath": [
      "updateASpikeProtectionNotificationAction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "trigger_type",
      "service_type",
      "integration_id",
      "target_identifier",
      "target_display",
      "projects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "action_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates a Spike Protection Notification Action.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "action_id": "ID of the notification action to retrieve"
    }
  },
  "Delete a Spike Protection Notification Action": {
    "accessPath": [
      "deleteASpikeProtectionNotificationAction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "action_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deletes a Spike Protection Notification Action.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "action_id": "ID of the notification action to retrieve"
    }
  },
  "Retrieve install info for a given artifact": {
    "accessPath": [
      "retrieveInstallInfoForAGivenArtifact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/install-details/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "artifact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve install info for a given artifact.\n\nReturns distribution and installation details for a specific preprod artifact,\nincluding whether the artifact is installable, the install URL, download count,\nand iOS-specific code signing information.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "artifact_id": "The ID of the build artifact."
    }
  },
  "Retrieve Size Analysis results for a given artifact": {
    "accessPath": [
      "retrieveSizeAnalysisResultsForAGivenArtifact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/size-analysis/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "artifact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "baseArtifactId"
    ],
    "description": "Retrieve size analysis results for a given artifact.\n\nReturns size metrics including download size, install size, and optional insights.\nWhen a base artifact exists (either from commit comparison or via the `baseArtifactId` parameter),\ncomparison data showing size differences is included.\n\nThe response `state` field indicates the analysis status:\n- `PENDING`: Analysis has not started yet.\n- `PROCESSING`: Analysis is currently running.\n- `FAILED` / `NOT_RAN`: Analysis did not complete; `errorCode` and `errorMessage` are included.\n- `COMPLETED`: Analysis finished successfully with full size data.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "artifact_id": "The ID of the build artifact.",
      "baseArtifactId": "Optional ID of the base artifact to compare against. If not provided, uses the default base head artifact."
    }
  },
  "Retrieve Snapshot details": {
    "accessPath": [
      "retrieveSnapshotDetails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "snapshot_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "compact_metadata"
    ],
    "description": "Retrieve full details for a snapshot, including categorized image lists\nand comparison status.\n\nWhen a comparison exists, images are categorized into `changed`, `added`,\n`removed`, `renamed`, `unchanged`, `errored`, and `skipped` lists with\ncounts. Without a comparison, only the `images` list is populated.\n\nUse `compact_metadata=1` to strip image objects down to `display_name`,\n`image_file_name`, `group`, and `description` only.\n\nThis endpoint requires a bearer token with `project:read` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "snapshot_id": "The ID of the snapshot.",
      "compact_metadata": "Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, and description only."
    }
  },
  "Delete a Snapshot": {
    "accessPath": [
      "deleteASnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "snapshot_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a snapshot and all associated data (images, comparisons, metrics).\n\nThis is a permanent, irreversible operation. The snapshot and its images\nwill no longer be accessible after deletion.\n\nThis endpoint requires a bearer token with `project:write` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "snapshot_id": "The ID of the snapshot to delete."
    }
  },
  "Download Snapshot images as ZIP": {
    "accessPath": [
      "downloadSnapshotImagesAsZip"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/download/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "snapshot_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download all images in a snapshot as a ZIP archive.\n\nThe response is a streaming `application/zip` file. Images that share\nthe same content hash are deduplicated during fetch but written under\ntheir original filenames in the archive.\n\nThis endpoint requires a bearer token with `project:read` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "snapshot_id": "The ID of the snapshot to download."
    }
  },
  "Retrieve Snapshot image detail": {
    "accessPath": [
      "retrieveSnapshotImageDetail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/images/{image_identifier}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "snapshot_id",
      "image_identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve detailed information for a single image within a snapshot.\n\nThe `image_identifier` can be either the image filename or its content\nhash. The response includes head and base image metadata, comparison\nstatus, diff image URL, diff percentage, and previous filename for\nrenames.\n\nThis endpoint uses a flat response format with nullable fields designed\nfor LLM/MCP consumers.\n\nThis endpoint requires a bearer token with `project:read` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "snapshot_id": "The ID of the snapshot.",
      "image_identifier": "The image filename or content hash."
    }
  },
  "Retrieve latest base Snapshot": {
    "accessPath": [
      "retrieveLatestBaseSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/latest-base/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "app_id",
      "branch",
      "project",
      "compact_metadata"
    ],
    "description": "Retrieve the most recent base snapshot for a given app.\n\nA base snapshot is one uploaded without a `base_sha` (i.e., a snapshot\nfrom a base branch like `main`). Use the optional `branch` and `project`\nparameters to narrow the search.\n\nThe response includes the full image list with download URLs. Use\n`compact_metadata=1` to reduce image metadata.\n\nThis endpoint requires a bearer token with `project:read` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "app_id": "App identifier to match.",
      "branch": "Git branch name to filter on.",
      "project": "Project ID to scope the lookup.",
      "compact_metadata": "Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, description, and image_url only."
    }
  },
  "Retrieves list of repositories for a given owner": {
    "accessPath": [
      "retrievesListOfRepositoriesForAGivenOwner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repositories/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "navigation",
      "cursor",
      "term"
    ],
    "description": "Retrieves repository data for a given owner.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "limit": "The number of results to return. If not specified, defaults to 20.",
      "navigation": "Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set.",
      "cursor": "The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`.",
      "term": "The term substring to filter name strings by using the `contains` operator."
    }
  },
  "Gets syncing status for repositories for an integrated org": {
    "accessPath": [
      "getsSyncingStatusForRepositoriesForAnIntegratedOrg"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repositories/sync/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets syncing status for repositories for an integrated organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository."
    }
  },
  "Syncs repositories from an integrated org with GitHub": {
    "accessPath": [
      "syncsRepositoriesFromAnIntegratedOrgWithGitHub"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repositories/sync/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Syncs repositories for an integrated organization with GitHub.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository."
    }
  },
  "Retrieves a paginated list of repository tokens for a given owner": {
    "accessPath": [
      "retrievesAPaginatedListOfRepositoryTokensForAGivenOwner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repositories/tokens/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "navigation",
      "cursor",
      "sortBy"
    ],
    "description": "Retrieves a paginated list of repository tokens for a given owner.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "limit": "The number of results to return. If not specified, defaults to 20.",
      "navigation": "Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set.",
      "cursor": "The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`.",
      "sortBy": "The property to sort results by. If not specified, the default is `COMMIT_DATE` in descending order. Use `-`\n        for descending order.\n\nAvailable fields are:\n- `NAME`\n- `COMMIT_DATE`\n        "
    }
  },
  "Retrieves a single repository for a given owner": {
    "accessPath": [
      "retrievesASingleRepositoryForAGivenOwner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves repository data for a single repository.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository."
    }
  },
  "Retrieves list of branches for a given owner and repository": {
    "accessPath": [
      "retrievesListOfBranchesForAGivenOwnerAndRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/branches/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "navigation",
      "cursor",
      "term"
    ],
    "description": "Retrieves branch data for a given owner and repository.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository.",
      "limit": "The number of results to return. If not specified, defaults to 20.",
      "navigation": "Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set.",
      "cursor": "The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`.",
      "term": "The term substring to filter name strings by using the `contains` operator."
    }
  },
  "Retrieve paginated list of test results for repository, owner, and organization": {
    "accessPath": [
      "retrievePaginatedListOfTestResultsForRepositoryOwnerAndOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/test-results/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sortBy",
      "filterBy",
      "interval",
      "branch",
      "limit",
      "navigation",
      "cursor",
      "term"
    ],
    "description": "Retrieves the list of test results for a given repository and owner. Also accepts a number of query parameters to filter the results.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository.",
      "sortBy": "The property to sort results by. If not specified, the default is `TOTAL_FAIL_COUNT` in descending order. Use `-`\n        for descending order.\n\nAvailable fields are:\n- `AVG_DURATION`\n- `FLAKE_RATE`\n- `FAILURE_RATE`\n- `TOTAL_FAIL_COUNT`\n- `UPDATED_AT`\n        ",
      "filterBy": "An optional field to filter by, which will constrain the results to only include tests that match the filter.\n\nAvailable fields are:\n- `FLAKY_TESTS`\n- `FAILED_TESTS`\n- `SLOWEST_TESTS`\n- `SKIPPED_TESTS`\n        ",
      "interval": "The time interval to search for results by.\n\nAvailable fields are:\n- `INTERVAL_30_DAY`\n- `INTERVAL_7_DAY`\n- `INTERVAL_1_DAY`\n",
      "branch": "The branch to search for results by. If not specified, the default is all branches.\n        ",
      "limit": "The number of results to return. If not specified, defaults to 20.",
      "navigation": "Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set.",
      "cursor": "The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`.",
      "term": "The term substring to filter name strings by using the `contains` operator."
    }
  },
  "Retrieve aggregated test result metrics for repository, owner, and organization": {
    "accessPath": [
      "retrieveAggregatedTestResultMetricsForRepositoryOwnerAndOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/test-results-aggregates/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "interval",
      "branch"
    ],
    "description": "Retrieves aggregated test result metrics for a given repository and owner.\nAlso accepts a query parameter to specify the time period for the metrics.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository.",
      "interval": "The time interval to search for results by.\n\nAvailable fields are:\n- `INTERVAL_30_DAY`\n- `INTERVAL_7_DAY`\n- `INTERVAL_1_DAY`\n",
      "branch": "The branch to search for results by. If not specified, the default is all branches.\n        "
    }
  },
  "Retrieve test suites belonging to a repository's test results": {
    "accessPath": [
      "retrieveTestSuitesBelongingToARepositorySTestResults"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/test-suites/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "term"
    ],
    "description": "Retrieves test suites belonging to a repository's test results.\nIt accepts a list of test suites as a query parameter to specify individual test suites.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository.",
      "term": "The term substring to filter name strings by using the `contains` operator."
    }
  },
  "Regenerates a repository upload token and returns the new token": {
    "accessPath": [
      "regeneratesARepositoryUploadTokenAndReturnsTheNewToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/prevent/owner/{owner}/repository/{repository}/token/regenerate/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "owner",
      "repository"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Regenerates a repository upload token and returns the new token.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "owner": "The owner of the repository.",
      "repository": "The name of the repository."
    }
  },
  "List an Organization's Client Keys": {
    "accessPath": [
      "listAnOrganizationSClientKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/project-keys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "team",
      "status"
    ],
    "description": "Return a list of client keys (DSNs) for all projects in an organization.\n\nThis paginated endpoint lists client keys across all projects in an organization. Each key includes the project ID\nto identify which project it belongs to.\n\nQuery Parameters:\n- team: Filter by team slug or ID to get keys only for that team's projects\n- status: Filter by 'active' or 'inactive' to get keys with specific status",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "team": "Filter keys by team slug or ID. If provided, only keys for projects belonging to this team will be returned.",
      "status": "Filter keys by status. Options are 'active' or 'inactive'.\n\n* `active`\n* `inactive`"
    }
  },
  "List an Organization's Projects": {
    "accessPath": [
      "listAnOrganizationSProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/projects/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of projects bound to a organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a Project for an Organization": {
    "accessPath": [
      "createAProjectForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "slug",
      "platform",
      "default_rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/projects/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new project for an organization. A personal team (`team-{username}`) is automatically created for the caller with Team Admin role, and the project is bound to it. If the org has member project creation disabled (`disable_member_project_creation`), `org:write` scope is required.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Create a Monitor for a Project": {
    "accessPath": [
      "createAMonitorForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "workflow_ids",
      "data_sources",
      "config",
      "condition_group",
      "owner",
      "description",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/projects/{project_id_or_slug}/detectors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Monitor for a project",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "List an Organization's trusted Relays": {
    "accessPath": [
      "listAnOrganizationSTrustedRelays"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/relay_usage/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a list of trusted relays bound to an organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve Statuses of Release Thresholds (Alpha)": {
    "accessPath": [
      "retrieveStatusesOfReleaseThresholdsAlpha"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/release-threshold-statuses/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "environment",
      "projectSlug",
      "release"
    ],
    "description": "**`[WARNING]`**: This API is an experimental Alpha feature and is subject to change!\n\nList all derived statuses of releases that fall within the provided start/end datetimes.\n\nConstructs a response key'd off \\{`release_version`\\}-\\{`project_slug`\\} that lists thresholds with their status for *specified* projects.\nEach returned enriched threshold will contain the full serialized `release_threshold` instance as well as it's derived health statuses.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "start": "The start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end`.",
      "end": "The inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start`.",
      "environment": "A list of environment names to filter your results by.",
      "projectSlug": "A list of project slugs to filter your results by.",
      "release": "A list of release versions to filter your results by."
    }
  },
  "Retrieve an Organization's Release": {
    "accessPath": [
      "retrieveAnOrganizationSRelease"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id",
      "health",
      "adoptionStages",
      "summaryStatsPeriod",
      "healthStatsPeriod",
      "sort",
      "status",
      "query"
    ],
    "description": "Return details on an individual release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "version": "The version identifier of the release",
      "project_id": "The project ID to filter by.",
      "health": "Whether or not to include health data with the release. By default, this is false.",
      "adoptionStages": "Whether or not to include adoption stages with the release. By default, this is false.",
      "summaryStatsPeriod": "The period of time used to query summary stats for the release. By default, this is 14d.",
      "healthStatsPeriod": "The period of time used to query health stats for the release. By default, this is 24h if health is enabled.",
      "sort": "The field used to sort results by. By default, this is `date`.",
      "status": "Release statuses that you can filter by.",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n"
    }
  },
  "Update an Organization's Release": {
    "accessPath": [
      "updateAnOrganizationSRelease"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ref",
      "url",
      "dateReleased",
      "commits",
      "refs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a release. This can change some metadata associated with\nthe release (the ref, url, and dates).",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "version": "The version identifier of the release"
    }
  },
  "Delete an Organization's Release": {
    "accessPath": [
      "deleteAnOrganizationSRelease"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Permanently remove a release and all of its files.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "version": "The version identifier of the release"
    }
  },
  "List a Release's Deploys": {
    "accessPath": [
      "listAReleaseSDeploys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/deploys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Returns a list of deploys based on the organization, version, and project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "version": "The version identifier of the release",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a Deploy": {
    "accessPath": [
      "createADeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "environment",
      "name",
      "url",
      "dateStarted",
      "dateFinished",
      "projects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/deploys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a deploy for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "version": "The version identifier of the release"
    }
  },
  "Retrieve a Count of Replays for a Given Issue or Transaction": {
    "accessPath": [
      "retrieveACountOfReplaysForAGivenIssueOrTransaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/replay-count/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "start",
      "end",
      "statsPeriod",
      "project_id_or_slug",
      "query"
    ],
    "description": "Return a count of replays for a list of issue or transaction IDs.\n\nThe `query` parameter is required. It is a search query that includes exactly one of `issue.id`, `transaction`, or `replay_id` (string or list of strings).",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "environment": "The name of environments to filter by.",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "project_id_or_slug": "The project slugs to filter by. Use `$all` to include all available projects. For example, the following are valid parameters:\n- `/?projectSlug=$all`\n- `/?projectSlug=android&projectSlug=javascript-react`\n",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n"
    }
  },
  "List an Organization's Selectors": {
    "accessPath": [
      "listAnOrganizationSSelectors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/replay-selectors/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "statsPeriod",
      "start",
      "end",
      "project",
      "projectSlug",
      "sort",
      "sortBy",
      "orderBy",
      "cursor",
      "per_page",
      "query"
    ],
    "description": "Return a list of selectors for a given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "environment": "The environment to filter by.",
      "statsPeriod": "This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks.You must either provide a `statsPeriod`, or a `start` and `end`.",
      "start": "This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `end` instead of `statsPeriod`.",
      "end": "This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `start` instead of `statsPeriod`.",
      "project": "The ID of the projects to filter by.",
      "projectSlug": "A list of project slugs to filter your results by.",
      "sort": "The field to sort the output by.",
      "sortBy": "The field to sort the output by.",
      "orderBy": "The field to sort the output by.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100.",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n"
    }
  },
  "List an Organization's Replays": {
    "accessPath": [
      "listAnOrganizationSReplays"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/replays/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "statsPeriod",
      "start",
      "end",
      "field",
      "project",
      "projectSlug",
      "environment",
      "sort",
      "sortBy",
      "orderBy",
      "query",
      "per_page",
      "cursor"
    ],
    "description": "Return a list of replays belonging to an organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "statsPeriod": "\nThis defines the range of the time series, relative to now. The range is given in a\n`<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for\nminutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a\n`statsPeriod`, or a `start` and `end`.\n",
      "start": "\nThis defines the start of the time series range as an explicit datetime, either in UTC\nISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.\n",
      "end": "\nThis defines the inclusive end of the time series range as an explicit datetime, either in\nUTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.\n",
      "field": "Specifies a field that should be marshaled in the output. Invalid fields will be rejected.",
      "project": "The ID of the projects to filter by.",
      "projectSlug": "A list of project slugs to filter your results by.",
      "environment": "The environment to filter by.",
      "sort": "The field to sort the output by.",
      "sortBy": "The field to sort the output by.",
      "orderBy": "The field to sort the output by.",
      "query": "A structured query string to filter the output by.",
      "per_page": "Limit the number of rows to return in the result.",
      "cursor": "The cursor parameter is used to paginate results. See [here](https://docs.sentry.io/api/pagination/) for how to use this query parameter"
    }
  },
  "Retrieve a Replay Instance": {
    "accessPath": [
      "retrieveAReplayInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/replays/{replay_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "replay_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "statsPeriod",
      "start",
      "end",
      "field",
      "project",
      "projectSlug",
      "environment",
      "sort",
      "sortBy",
      "orderBy",
      "query",
      "per_page",
      "cursor"
    ],
    "description": "Return details on an individual replay.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
      "statsPeriod": "\nThis defines the range of the time series, relative to now. The range is given in a\n`<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for\nminutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a\n`statsPeriod`, or a `start` and `end`.\n",
      "start": "\nThis defines the start of the time series range as an explicit datetime, either in UTC\nISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.\n",
      "end": "\nThis defines the inclusive end of the time series range as an explicit datetime, either in\nUTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.\n",
      "field": "Specifies a field that should be marshaled in the output. Invalid fields will be rejected.",
      "project": "The ID of the projects to filter by.",
      "projectSlug": "A list of project slugs to filter your results by.",
      "environment": "The environment to filter by.",
      "sort": "The field to sort the output by.",
      "sortBy": "The field to sort the output by.",
      "orderBy": "The field to sort the output by.",
      "query": "A structured query string to filter the output by.",
      "per_page": "Limit the number of rows to return in the result.",
      "cursor": "The cursor parameter is used to paginate results. See [here](https://docs.sentry.io/api/pagination/) for how to use this query parameter"
    }
  },
  "List a Repository's Commits": {
    "accessPath": [
      "listARepositorySCommits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/repos/{repo_id}/commits/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "repo_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "List a Repository's Commits",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "repo_id": "The repository ID.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List an Organization's Paginated Teams": {
    "accessPath": [
      "listAnOrganizationSPaginatedTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startIndex",
      "count",
      "filter",
      "excludedAttributes"
    ],
    "description": "Returns a paginated list of teams bound to a organization with a SCIM Groups GET Request.\n\nNote that the members field will only contain up to 10,000 members.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "startIndex": "SCIM 1-offset based index for pagination.",
      "count": "The maximum number of results the query should return, maximum of 100.",
      "filter": "A SCIM filter expression. The only operator currently supported is `eq`.",
      "excludedAttributes": "Fields that should be left off of return values. Right now the only supported field for this query is members."
    }
  },
  "Provision a New Team": {
    "accessPath": [
      "provisionANewTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "displayName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new team bound to an organization via a SCIM Groups POST\nRequest. The slug will have a normalization of uppercases/spaces to\nlowercases and dashes.\n\nNote that teams are always created with an empty member set.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Query an Individual Team": {
    "accessPath": [
      "queryAnIndividualTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id_or_slug",
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query an individual team with a SCIM Group GET Request.\n- Note that the members field will only contain up to 10000 members.",
    "parameterDescriptions": {
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Update a Team's Attributes": {
    "accessPath": [
      "updateATeamSAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "Operations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a team's attributes with a SCIM Group PATCH Request.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Delete an Individual Team": {
    "accessPath": [
      "deleteAnIndividualTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a team with a SCIM Group DELETE Request.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "List an Organization's SCIM Members": {
    "accessPath": [
      "listAnOrganizationSScimMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startIndex",
      "count",
      "filter",
      "excludedAttributes"
    ],
    "description": "Returns a paginated list of members bound to a organization with a SCIM Users GET Request.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "startIndex": "SCIM 1-offset based index for pagination.",
      "count": "The maximum number of results the query should return, maximum of 100.",
      "filter": "A SCIM filter expression. The only operator currently supported is `eq`.",
      "excludedAttributes": "Fields that should be left off of return values. Right now the only supported field for this query is members."
    }
  },
  "Provision a New Organization Member": {
    "accessPath": [
      "provisionANewOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "userName",
      "sentryOrgRole"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new Organization Member via a SCIM Users POST Request.\n\nNote that this API does not support setting secondary emails.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Query an Individual Organization Member": {
    "accessPath": [
      "queryAnIndividualOrganizationMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query an individual organization member with a SCIM User GET Request.\n- The `name` object will contain fields `firstName` and `lastName` with the values of `N/A`.\nSentry's SCIM API does not currently support these fields but returns them for compatibility purposes.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the member to query."
    }
  },
  "Update an Organization Member's Attributes": {
    "accessPath": [
      "updateAnOrganizationMemberSAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "Operations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an organization member's attributes with a SCIM PATCH Request.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the member to update."
    }
  },
  "Delete an Organization Member via SCIM": {
    "accessPath": [
      "deleteAnOrganizationMemberViaScim"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an organization member with a SCIM User DELETE Request.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "member_id": "The ID of the member to delete."
    }
  },
  "Retrieve the custom integrations created by an organization": {
    "accessPath": [
      "retrieveTheCustomIntegrationsCreatedByAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/sentry-apps/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the custom integrations for an organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Retrieve Release Health Session Statistics": {
    "accessPath": [
      "retrieveReleaseHealthSessionStatistics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/sessions/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "field",
      "start",
      "end",
      "environment",
      "statsPeriod",
      "project",
      "per_page",
      "interval",
      "groupBy",
      "orderBy",
      "includeTotals",
      "includeSeries",
      "query"
    ],
    "description": "Returns a time series of release health session statistics for projects bound to an organization.\n\nThe interval and date range are subject to certain restrictions and rounding rules.\n\nThe date range is rounded to align with the interval, and is rounded to at least one\nhour. The interval can at most be one day and at least one hour currently. It has to cleanly\ndivide one day, for rounding reasons.\n\nBecause of technical limitations, this endpoint returns\nat most 10000 data points. For example, if you select a 90 day window grouped by releases,\nyou will see at most `floor(10k / (90 + 1)) = 109` releases. To get more results, reduce the\n`statsPeriod`.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "field": "The list of fields to query.\n\nThe available fields are\n- `sum(session)`\n- `count_unique(user)`\n- `avg`, `p50`, `p75`, `p90`, `p95`, `p99`, `max` applied to `session.duration`. For example, `p99(session.duration)`. Session duration is [no longer being recorded](https://github.com/getsentry/sentry/discussions/42716) as of on Jan 12, 2023. Returned data may be incomplete.\n- `crash_rate`, `crash_free_rate` applied to `user` or `session`. For example, `crash_free_rate(user)`\n",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "environment": "The name of environments to filter by.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n",
      "per_page": "The number of groups to return per request.",
      "interval": "Resolution of the time series, given in the same format as `statsPeriod`.\n\nThe default and\n        the minimum interval is `1h`.",
      "groupBy": "The list of properties to group by.\n\nThe available groupBy conditions are `project`,\n        `release`, `environment` and `session.status`.",
      "orderBy": "An optional field to order by, which must be one of the fields provided in `field`. Use `-`\n        for descending order, for example, `-sum(session)`",
      "includeTotals": "Specify `0` to exclude totals from the response. The default is `1`",
      "includeSeries": "Specify `0` to exclude series from the response. The default is `1`",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n"
    }
  },
  "Resolve a Short ID": {
    "accessPath": [
      "resolveAShortId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/shortids/{issue_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "collapse"
    ],
    "description": "Resolve a short ID to the project slug and group details.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The short ID of the issue to resolve.",
      "collapse": "Fields to remove from the response to improve query performance."
    }
  },
  "Retrieve an Organization's Events Count by Project": {
    "accessPath": [
      "retrieveAnOrganizationSEventsCountByProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/stats-summary/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "field",
      "statsPeriod",
      "interval",
      "start",
      "end",
      "project",
      "category",
      "outcome",
      "reason",
      "download"
    ],
    "description": "Query summarized event counts by project for your Organization. Also see https://docs.sentry.io/api/organizations/retrieve-event-counts-for-an-organization-v2/ for reference.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "field": "the `sum(quantity)` field is bytes for attachments, and all others the 'event' count for those types of events.\n\n`sum(times_seen)` sums the number of times an event has been seen. For 'normal' event types, this will be equal to `sum(quantity)` for now. For sessions, quantity will sum the total number of events seen in a session, while `times_seen` will be the unique number of sessions. and for attachments, `times_seen` will be the total number of attachments, while quantity will be the total sum of attachment bytes.\n\n* `sum(quantity)`\n* `sum(times_seen)`",
      "statsPeriod": "This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`.",
      "interval": "This is the resolution of the time series, given in the same format as `statsPeriod`. The default resolution is `1h` and the minimum resolution is currently restricted to `1h` as well. Intervals larger than `1d` are not supported, and the interval has to cleanly divide one day.",
      "start": "This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.",
      "end": "This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.",
      "project": "The ID of the projects to filter by.",
      "category": "If filtering by attachments, you cannot filter by any other category due to quantity values becoming nonsensical (combining bytes and event counts).\n\nIf filtering by `error`, it will automatically add `default` and `security` as we currently roll those two categories into `error` for displaying.\n\n* `error`\n* `transaction`\n* `attachment`\n* `replays`\n* `profiles`",
      "outcome": "See https://docs.sentry.io/product/stats/ for more information on outcome statuses.\n\n* `accepted`\n* `filtered`\n* `rate_limited`\n* `invalid`\n* `abuse`\n* `client_discard`\n* `cardinality_limited`",
      "reason": "The reason field will contain why an event was filtered/dropped.",
      "download": "Download the API response in as a csv file"
    }
  },
  "Retrieve Event Counts for an Organization (v2)": {
    "accessPath": [
      "retrieveEventCountsForAnOrganizationV2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/stats_v2/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "groupBy",
      "field",
      "statsPeriod",
      "interval",
      "start",
      "end",
      "project",
      "category",
      "outcome",
      "reason"
    ],
    "description": "Query event counts for your Organization.\nSelect a field, define a date range, and group or filter by columns.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "groupBy": "can pass multiple groupBy parameters to group by multiple, e.g. `groupBy=project&groupBy=outcome` to group by multiple dimensions. Note that grouping by project can cause missing rows if the number of projects / interval is large. If you have a large number of projects, we recommend filtering and querying by them individually.Also note that grouping by projects does not currently support timeseries interval responses and will instead be a sum of the projectover the entire period specified.",
      "field": "the `sum(quantity)` field is bytes for attachments, and all others the 'event' count for those types of events.\n\n`sum(times_seen)` sums the number of times an event has been seen. For 'normal' event types, this will be equal to `sum(quantity)` for now. For sessions, quantity will sum the total number of events seen in a session, while `times_seen` will be the unique number of sessions. and for attachments, `times_seen` will be the total number of attachments, while quantity will be the total sum of attachment bytes.\n\n* `sum(quantity)`\n* `sum(times_seen)`",
      "statsPeriod": "This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`.",
      "interval": "This is the resolution of the time series, given in the same format as `statsPeriod`. The default resolution is `1h` and the minimum resolution is currently restricted to `1h` as well. Intervals larger than `1d` are not supported, and the interval has to cleanly divide one day.",
      "start": "This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.",
      "end": "This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.",
      "project": "The ID of the projects to filter by.\n\nUse `-1` to include all accessible projects.",
      "category": "Filter by data category. Each category represents a different type of data:\n\n- `error`: Error events (includes `default` and `security` categories)\n- `transaction`: Transaction events\n- `attachment`: File attachments (note: cannot be combined with other categories since quantity represents bytes)\n- `replay`: Session replay events\n- `profile`: Performance profiles\n- `profile_duration`: Profile duration data (note: cannot be combined with other categories since quantity represents milliseconds)\n- `profile_duration_ui`: Profile duration (UI) data (note: cannot be combined with other categories since quantity represents milliseconds)\n- `profile_chunk`: Profile chunk data\n- `profile_chunk_ui`: Profile chunk (UI) data\n- `monitor`: Cron monitor events\n\n* `error`\n* `transaction`\n* `attachment`\n* `replay`\n* `profile`\n* `profile_duration`\n* `profile_duration_ui`\n* `profile_chunk`\n* `profile_chunk_ui`\n* `monitor`",
      "outcome": "See https://docs.sentry.io/product/stats/ for more information on outcome statuses.\n\n* `accepted`\n* `filtered`\n* `rate_limited`\n* `invalid`\n* `abuse`\n* `client_discard`\n* `cardinality_limited`",
      "reason": "The reason field will contain why an event was filtered/dropped."
    }
  },
  "List an Organization's Teams": {
    "accessPath": [
      "listAnOrganizationSTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/teams/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "detailed",
      "cursor"
    ],
    "description": "Returns a list of teams bound to a organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "detailed": "\nSpecify `\"0\"` to return team details that do not include projects.\n",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a New Team": {
    "accessPath": [
      "createANewTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/teams/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new team bound to an organization. Requires at least one of the `name`\nor `slug` body params to be set.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "List a User's Teams for an Organization": {
    "accessPath": [
      "listAUserSTeamsForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/user-teams/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of teams the user has access to in the specified organization.\nNote that this endpoint is restricted to [user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens).",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Fetch Alerts": {
    "accessPath": [
      "fetchAlerts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sortBy",
      "query",
      "id",
      "project"
    ],
    "description": "Returns a list of alerts for a given organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "sortBy": "The field to sort results by. If not specified, the results are sorted by id.\n\nAvailable fields are:\n- `name`\n- `id`\n- `dateCreated`\n- `dateUpdated`\n- `connectedDetectors`\n- `actions`\n- `priorityDetector`\n\nPrefix with `-` to sort in descending order.\n    ",
      "query": "An optional search query for filtering alerts.",
      "id": "The ID of the alert you'd like to query.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n"
    }
  },
  "Create an Alert for an Organization": {
    "accessPath": [
      "createAnAlertForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "id",
      "enabled",
      "detector_ids",
      "config",
      "environment",
      "triggers",
      "action_filters",
      "owner"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates an alert for an organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to."
    }
  },
  "Mutate an Organization's Alerts": {
    "accessPath": [
      "mutateAnOrganizationSAlerts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "id",
      "project"
    ],
    "description": "Bulk enable or disable alerts for a given Organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "query": "An optional search query for filtering alerts.",
      "id": "The ID of the alert you'd like to query.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n"
    }
  },
  "Bulk Delete Alerts": {
    "accessPath": [
      "bulkDeleteAlerts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "id",
      "project"
    ],
    "description": "Bulk delete alerts for a given organization",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "query": "An optional search query for filtering alerts.",
      "id": "The ID of the alert you'd like to query.",
      "project": "The IDs of projects to filter by. `-1` means all available projects.\nFor example, the following are valid parameters:\n- `/?project=1234&project=56789`\n- `/?project=-1`\n"
    }
  },
  "Fetch an Alert": {
    "accessPath": [
      "fetchAnAlert"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/{workflow_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "workflow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns an alert.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "workflow_id": "The ID of the alert you'd like to query."
    }
  },
  "Update an Alert by ID": {
    "accessPath": [
      "updateAnAlertById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "id",
      "enabled",
      "detector_ids",
      "config",
      "environment",
      "triggers",
      "action_filters",
      "owner"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/{workflow_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "workflow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates an alert.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "workflow_id": "The ID of the alert you'd like to query."
    }
  },
  "Delete an Alert": {
    "accessPath": [
      "deleteAnAlert"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/workflows/{workflow_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "workflow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deletes an alert.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "workflow_id": "The ID of the alert you'd like to query."
    }
  },
  "Retrieve a Project": {
    "accessPath": [
      "retrieveAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return details on an individual project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Update a Project": {
    "accessPath": [
      "updateAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "isBookmarked",
      "name",
      "slug",
      "platform",
      "subjectPrefix",
      "subjectTemplate",
      "resolveAge",
      "highlightContext",
      "highlightTags",
      "scmSourceContextEnabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update various attributes and configurable settings for the given project.\n\nNote that solely having the **`project:read`** scope restricts updatable settings to\n`isBookmarked`, `autofixAutomationTuning`, `seerScannerAutomation`,\n`preprodSizeStatusChecksEnabled`, `preprodSizeStatusChecksRules`,\n`preprodSizeEnabledQuery`, `preprodDistributionEnabledQuery`,\n`preprodSizeEnabledByCustomer`, `preprodDistributionEnabledByCustomer`,\nand `preprodDistributionPrCommentsEnabledByCustomer`.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Delete a Project": {
    "accessPath": [
      "deleteAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Schedules a project for deletion.\n\nDeletion happens asynchronously and therefore is not immediate. However once deletion has\nbegun the state of a project changes and will be hidden from most public views.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "List a Project's Environments": {
    "accessPath": [
      "listAProjectSEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "visibility"
    ],
    "description": "Lists a project's environments.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "visibility": "The visibility of the environments to filter by. Defaults to `visible`."
    }
  },
  "Retrieve a Project Environment": {
    "accessPath": [
      "retrieveAProjectEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "environment"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return details on a project environment.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "environment": "The name of the environment."
    }
  },
  "Update a Project Environment": {
    "accessPath": [
      "updateAProjectEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "isHidden"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "environment"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the visibility for a project environment.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "environment": "The name of the environment."
    }
  },
  "List a Project's Error Events": {
    "accessPath": [
      "listAProjectSErrorEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/events/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "statsPeriod",
      "start",
      "end",
      "cursor",
      "full",
      "sample"
    ],
    "description": "Return a list of events bound to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "full": "Specify true to include the full event body, including the stacktrace, in the event payload.",
      "sample": "Return events in pseudo-random order. This is deterministic so an identical query will always return the same events in the same order."
    }
  },
  "Retrieve an Event for a Project": {
    "accessPath": [
      "retrieveAnEventForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Return details on an individual event.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "event_id": "The ID of the event. It is a 32-character hexadecimal string as reported by the client.",
      "environment": "The name of environments to filter by."
    }
  },
  "Debug Issues Related to Source Maps for a Given Event": {
    "accessPath": [
      "debugIssuesRelatedToSourceMapsForAGivenEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/source-map-debug/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "frame_idx",
      "exception_idx"
    ],
    "description": "Return a list of source map errors for a given event.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "event_id": "The ID of the event. It is a 32-character hexadecimal string as reported by the client.",
      "frame_idx": "Index of the frame that should be used for source map resolution.",
      "exception_idx": "Index of the exception that should be used for source map resolution."
    }
  },
  "List a Project's Debug Information Files": {
    "accessPath": [
      "listAProjectSDebugInformationFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/files/dsyms/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "debug_id",
      "code_id",
      "file_formats",
      "cursor"
    ],
    "description": "Retrieve a list of debug information files for a given project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "query": "Substring filter matched against object name, debug ID, code ID, CPU name, and file headers.",
      "debug_id": "Filter results to debug information files matching the given debug ID.",
      "code_id": "Filter results to debug information files matching the given code ID.",
      "file_formats": "Restrict results to one or more file formats.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List a Project's Data Filters": {
    "accessPath": [
      "listAProjectSDataFilters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a list of filters for a given project.\n`active` will be either a boolean or a list for the legacy browser filters.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Update an Inbound Data Filter": {
    "accessPath": [
      "updateAnInboundDataFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "active",
      "subfilters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/{filter_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "filter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update various inbound data filters for a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "filter_id": "The type of filter toggle to update. The options are:\n- `browser-extensions` - Filter out errors known to be caused by browser extensions.\n- `localhost` - Filter out events coming from localhost. This applies to both IPv4 (``127.0.0.1``)\nand IPv6 (``::1``) addresses.\n- `filtered-transaction` - Filter out transactions for healthcheck and ping endpoints.\n- `web-crawlers` - Filter out known web crawlers. Some crawlers may execute pages in incompatible\nways which cause errors that are unlikely to be seen by a normal user.\n- `legacy-browser` - Filter out known errors from legacy browsers. Older browsers often give less\naccurate information, and while they may report valid issues, the context to understand them is\nincorrect or missing.\n"
    }
  },
  "List a Project's Client Keys": {
    "accessPath": [
      "listAProjectSClientKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "status"
    ],
    "description": "Return a list of client keys bound to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "status": "\nFilter client keys by `active` or `inactive`. Defaults to returning all\nkeys if not specified.\n"
    }
  },
  "Create a New Client Key": {
    "accessPath": [
      "createANewClientKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "rateLimit",
      "useCase"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new client key bound to a project.  The key's secret and public key\nare generated by the server.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve a Client Key": {
    "accessPath": [
      "retrieveAClientKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a client key bound to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "key_id": "The ID of the client key"
    }
  },
  "Update a Client Key": {
    "accessPath": [
      "updateAClientKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "isActive",
      "rateLimit",
      "browserSdkVersion",
      "dynamicSdkLoaderOptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update various settings for a client key.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "key_id": "The ID of the key to update."
    }
  },
  "Delete a Client Key": {
    "accessPath": [
      "deleteAClientKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "key_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a client key for a given project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "key_id": "The ID of the key to delete."
    }
  },
  "List a Project's Organization Members": {
    "accessPath": [
      "listAProjectSOrganizationMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/members/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of active organization members that belong to any team assigned to the project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve a Monitor for a Project": {
    "accessPath": [
      "retrieveAMonitorForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves details for a monitor.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor."
    }
  },
  "Update a Monitor for a Project": {
    "accessPath": [
      "updateAMonitorForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "project",
      "name",
      "config",
      "slug",
      "status",
      "owner",
      "is_muted"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a monitor.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor."
    }
  },
  "Delete a Monitor or Monitor Environments for a Project": {
    "accessPath": [
      "deleteAMonitorOrMonitorEnvironmentsForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Delete a monitor or monitor environments.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor.",
      "environment": "The name of environments to filter by."
    }
  },
  "Retrieve Check-Ins for a Monitor by Project": {
    "accessPath": [
      "retrieveCheckInsForAMonitorByProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "monitor_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a list of check-ins for a monitor",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "monitor_id_or_slug": "The ID or slug of the monitor."
    }
  },
  "Retrieve Ownership Configuration for a Project": {
    "accessPath": [
      "retrieveOwnershipConfigurationForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns details on a project's ownership configuration.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Update Ownership Configuration for a Project": {
    "accessPath": [
      "updateOwnershipConfigurationForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "raw",
      "fallthrough",
      "autoAssignment",
      "codeownersAutoSync"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates ownership configurations for a project. Note that only the\nattributes submitted are modified.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve Size Analysis status check rules for a project": {
    "accessPath": [
      "retrieveSizeAnalysisStatusCheckRulesForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-check-rules/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the current Size Analysis status check rules configured for a project.\n\nUse this endpoint after receiving a `size_analysis.completed` webhook when you\nwant external CI to evaluate the same Size Analysis status check thresholds that\nSentry uses. The endpoint returns the current project configuration, not a\nhistorical snapshot from when the webhook was emitted.\n\nThe response includes whether status check enforcement is enabled and the\nnormalized rule list Sentry uses when evaluating Size Analysis thresholds.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules: []` means there are no configured thresholds to evaluate.\n- `value` is returned as a string. For `absolute` and `absolute_diff`\n  measurements it is a byte value; for `relative_diff` it is a percentage.\n- `filterQuery` is the original configured filter string.\n- `filters` is the machine-readable version of `filterQuery`.\n- `filters: []` means the rule has no filters and applies to all builds.\n- `filters: null` means the saved filter query could not be parsed; Sentry's\n  status check trigger treats that rule as non-matching.\n\nRule evaluation semantics:\n\n- Threshold comparisons are strict: a rule triggers only when the computed value\n  is greater than the configured threshold, not greater than or equal to it.\n- `absolute_diff` and `relative_diff` require a matching base metric/build.\n- `relative_diff` does not trigger when the base size is zero.\n- `artifactType` identifies the artifact scope the rule evaluates.\n  `main_artifact`, `watch_artifact`, `android_dynamic_feature_artifact`,\n  and `app_clip_artifact` target their matching artifact metric.\n  `all_artifacts` evaluates all available artifact metrics.\n- Rule filters support the keys `app_id`, `git_head_ref`,\n  `build_configuration_name`, and `platform_name`.\n- Filter objects are combined with AND. Multiple `conditions` inside one\n  filter object are combined with OR.\n- Each condition uses `values`; single-value operators still return a\n  one-item array.\n- Values in `filters` are decoded literal values for exact/simple operators,\n  not query syntax. For example, `app_id:\\*com` in `filterQuery` becomes\n  `values: [\"*com\"]` with `operator: \"equals\"`.\n- The same key can appear in more than one filter object when positive and\n  negative conditions both exist; those filter objects are still combined with\n  AND.\n- Supported filter operators are `equals`, `notEquals`, `in`, `notIn`,\n  `contains`, `notContains`, `startsWith`, `notStartsWith`, `endsWith`,\n  `notEndsWith`, `matches`, and `notMatches`.\n- `matches` and `notMatches` values use Sentry wildcard pattern syntax, not\n  regular expressions. `*` matches zero or more characters, escaped `\\*`\n  matches a literal asterisk, and a pattern without `*` is an exact match.\n- `in` and `notIn` are evaluated as one condition against all values, matching\n  Sentry's status check trigger behavior.\n- A rule applies only when the build metadata matches all filters. If a\n  referenced metadata key is missing, the filter does not match, even for\n  negated operators.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve Snapshot status check rules for a project": {
    "accessPath": [
      "retrieveSnapshotStatusCheckRulesForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-check-rules/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the current Snapshot status check rules configured for a project.\n\nUse this endpoint when external CI needs to evaluate the same Snapshot\nchange-type rules that Sentry uses. The endpoint returns the current\nproject configuration, not a historical snapshot from when a build was\nprocessed.\n\nThe response includes whether status check enforcement is enabled and the\nSnapshot change types that fail the status check.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules` contains one boolean per Snapshot change type.\n- `failOnAdded`, `failOnRemoved`, `failOnChanged`, and `failOnRenamed`\n  indicate which unapproved change types fail the status check.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Get the latest installable build for a project": {
    "accessPath": [
      "getTheLatestInstallableBuildForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/build-distribution/latest/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "appId",
      "platform",
      "buildVersion",
      "buildNumber",
      "mainBinaryIdentifier",
      "buildConfiguration",
      "codesigningType",
      "installGroups"
    ],
    "description": "Get the latest installable build for a project.\n\nReturns the latest installable build matching filter criteria.\nWhen buildVersion is provided, also returns the current build and\nwhether an update is available.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "appId": "App identifier (exact match).",
      "platform": "Platform: \"apple\" or \"android\".",
      "buildVersion": "Current build version. When provided, enables check-for-updates mode.",
      "buildNumber": "Current build number. Either this or mainBinaryIdentifier must be provided when buildVersion is set.",
      "mainBinaryIdentifier": "UUID of the main binary (e.g. Mach-O UUID for Apple builds). Either this or buildNumber must be provided when buildVersion is set.",
      "buildConfiguration": "Filter by build configuration name (exact match).",
      "codesigningType": "Filter by code signing type.",
      "installGroups": "Filter by install group name (repeatable for multiple groups)."
    }
  },
  "Upload a Snapshot": {
    "accessPath": [
      "uploadASnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/snapshots/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a new snapshot with image metadata.\n\nThe request body is a JSON object containing `app_id` (required),\n`images` (required, a mapping of filenames to image metadata objects),\nand optional VCS fields (`head_sha`, `base_sha`, `provider`,\n`head_repo_name`, `head_ref`, `base_repo_name`, `base_ref`, `pr_number`).\n\nWhen VCS info with a `base_sha` is provided and a matching base snapshot\nexists, a comparison is automatically triggered.\n\nThis endpoint requires a bearer token with `project:write` access.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Delete a Replay Instance": {
    "accessPath": [
      "deleteAReplayInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "replay_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a replay.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string."
    }
  },
  "List Clicked Nodes": {
    "accessPath": [
      "listClickedNodes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/clicks/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "replay_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "environment",
      "per_page",
      "query"
    ],
    "description": "Retrieve a collection of RRWeb DOM node-ids and the timestamp they were clicked.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "environment": "The name of environments to filter by.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100.",
      "query": "Filters results by using [query syntax](/product/sentry-basics/search/).\n\nExample: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`\n"
    }
  },
  "List Recording Segments": {
    "accessPath": [
      "listRecordingSegments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "replay_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "per_page"
    ],
    "description": "Return a collection of replay recording segments.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.",
      "per_page": "Limit the number of rows to return in the result. Default and maximum allowed is 100."
    }
  },
  "Retrieve a Recording Segment": {
    "accessPath": [
      "retrieveARecordingSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/{segment_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "replay_id",
      "segment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a replay recording segment.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
      "segment_id": "The ID of the segment you'd like to retrieve."
    }
  },
  "List Users Who Have Viewed a Replay": {
    "accessPath": [
      "listUsersWhoHaveViewedAReplay"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/viewed-by/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "replay_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a list of users who have viewed a replay.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "replay_id": "The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string."
    }
  },
  "List Replay Batch-Deletion Jobs": {
    "accessPath": [
      "listReplayBatchDeletionJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a collection of replay delete jobs.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Create Replay Batch Deletion Job": {
    "accessPath": [
      "createReplayBatchDeletionJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new replay deletion job.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve a Replay Batch-Deletion Job": {
    "accessPath": [
      "retrieveAReplayBatchDeletionJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/{job_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch a replay delete job instance.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "job_id": "The ID of the replay deletion job you'd like to retrieve."
    }
  },
  "Link a Repository to a Project": {
    "accessPath": [
      "linkARepositoryToAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "repositoryId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link a repository to a project. The repository must already exist\nin the organization (connected via a VCS integration). Idempotent:\nreturns 200 if the link already exists, 201 if created.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Retrieve a Project's Symbol Sources": {
    "accessPath": [
      "retrieveAProjectSSymbolSources"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id"
    ],
    "description": "List custom symbol sources configured for a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "id": "The ID of the source to look up. If this is not provided, all sources are returned."
    }
  },
  "Add a Symbol Source to a Project": {
    "accessPath": [
      "addASymbolSourceToAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "name",
      "id",
      "layout",
      "filters",
      "url",
      "username",
      "password",
      "bucket",
      "region",
      "access_key",
      "secret_key",
      "prefix",
      "client_email",
      "private_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a custom symbol source to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to."
    }
  },
  "Update a Project's Symbol Source": {
    "accessPath": [
      "updateAProjectSSymbolSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "name",
      "id",
      "layout",
      "filters",
      "url",
      "username",
      "password",
      "bucket",
      "region",
      "access_key",
      "secret_key",
      "prefix",
      "client_email",
      "private_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [
      "id"
    ],
    "queryParameterKeys": [
      "id"
    ],
    "argumentNames": {
      "query:id": "queryId"
    },
    "description": "Update a custom symbol source in a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "id": "The ID of the source to update."
    }
  },
  "Delete a Symbol Source from a Project": {
    "accessPath": [
      "deleteASymbolSourceFromAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id"
    ],
    "description": "Delete a custom symbol source from a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "id": "The ID of the source to delete."
    }
  },
  "List a Project's Teams": {
    "accessPath": [
      "listAProjectSTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of teams that have access to this project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Add a Team to a Project": {
    "accessPath": [
      "addATeamToAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Give a team access to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Delete a Team from a Project": {
    "accessPath": [
      "deleteATeamFromAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke a team's access to a project.\n\nNote that Team Admins can only revoke access to teams they are admins of.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "project_id_or_slug": "The ID or slug of the project the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "List Seer AI Models": {
    "accessPath": [
      "listSeerAiModels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/seer/models/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get list of actively used LLM model names from Seer.\n\nReturns the list of AI models that are currently used in production in Seer.\nThis endpoint does not require authentication and can be used to discover which models Seer uses.\n\nRequests to this endpoint should use the region-specific domain\neg. `us.sentry.io` or `de.sentry.io`"
  },
  "Retrieve a custom integration by ID or slug.": {
    "accessPath": [
      "retrieveACustomIntegrationByIdOrSlug"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/sentry-apps/{sentry_app_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sentry_app_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a custom integration.",
    "parameterDescriptions": {
      "sentry_app_id_or_slug": "The ID or slug of the custom integration."
    }
  },
  "Update an existing custom integration.": {
    "accessPath": [
      "updateAnExistingCustomIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "scopes",
      "author",
      "events",
      "schema",
      "webhookUrl",
      "redirectUrl",
      "isInternal",
      "isAlertable",
      "overview",
      "verifyInstall",
      "allowedOrigins"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/sentry-apps/{sentry_app_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sentry_app_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing custom integration.",
    "parameterDescriptions": {
      "sentry_app_id_or_slug": "The ID or slug of the custom integration."
    }
  },
  "Delete a custom integration.": {
    "accessPath": [
      "deleteACustomIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/sentry-apps/{sentry_app_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sentry_app_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a custom integration.",
    "parameterDescriptions": {
      "sentry_app_id_or_slug": "The ID or slug of the custom integration."
    }
  },
  "Retrieve a Team": {
    "accessPath": [
      "retrieveATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "expand",
      "collapse"
    ],
    "description": "Return details on an individual team.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "expand": "\nList of strings to opt in to additional data. Supports `projects`, `externalTeams`.\n",
      "collapse": "\nList of strings to opt out of certain pieces of data. Supports `organization`.\n"
    }
  },
  "Update a Team": {
    "accessPath": [
      "updateATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update various attributes and configurable settings for the given\nteam.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Delete a Team": {
    "accessPath": [
      "deleteATeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Schedules a team for deletion.\n\n**Note:** Deletion happens asynchronously and therefore is not\nimmediate. Teams will have their slug released while waiting for deletion.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Create an External Team": {
    "accessPath": [
      "createAnExternalTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "external_name",
      "provider",
      "integration_id",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link a team from an external provider to a Sentry team.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "Update an External Team": {
    "accessPath": [
      "updateAnExternalTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "external_name",
      "provider",
      "integration_id",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug",
      "external_team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a team in an external provider that is currently linked to a Sentry team.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "external_team_id": "The ID of the external team object. This is returned when creating an external team."
    }
  },
  "Delete an External Team": {
    "accessPath": [
      "deleteAnExternalTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug",
      "external_team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete the link between a team from an external provider and a Sentry team.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "external_team_id": "The ID of the external team object. This is returned when creating an external team."
    }
  },
  "List a Team's Members": {
    "accessPath": [
      "listATeamSMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/members/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "List all members on a team.\n\nThe response will not include members with pending invites.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List a Team's Projects": {
    "accessPath": [
      "listATeamSProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/projects/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of projects bound to a team.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a New Project": {
    "accessPath": [
      "createANewProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "slug",
      "platform",
      "default_rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/teams/{organization_id_or_slug}/{team_id_or_slug}/projects/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "team_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new project bound to a team.\n\n        Note: If your organization has disabled member project creation, the `org:write` or `team:admin` scope is required.\n        ",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "team_id_or_slug": "The ID or slug of the team the resource belongs to."
    }
  },
  "List an Organization's Repositories": {
    "accessPath": [
      "listAnOrganizationSRepositories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/repos/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of version control repositories for a given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The organization short name.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List a Project's Users": {
    "accessPath": [
      "listAProjectSUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/users/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "cursor"
    ],
    "description": "Return a list of users seen within this project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "query": "Limit results to users matching the given query. Prefixes should be used to suggest the field to match on: `id`, `email`, `username`, `ip`. For example, `query=email:foo@example.com`",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List a Tag's Values": {
    "accessPath": [
      "listATagSValues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/tags/{key}/values/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of values associated with this key.  The `query`\nparameter can be used to to perform a \"contains\" match on\nvalues. \n\nWhen [paginated](/api/pagination) can return at most 1000 values.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "key": "The tag key to look up.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Retrieve Event Counts for a Project": {
    "accessPath": [
      "retrieveEventCountsForAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/stats/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "stat",
      "since",
      "until",
      "resolution"
    ],
    "description": "Caution\nThis endpoint may change in the future without  notice.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "stat": "The name of the stat to query `(\"received\", \"rejected\", \"blacklisted\", \"generated\")`.",
      "since": "A timestamp to set the start of the query in seconds since UNIX epoch.",
      "until": "A timestamp to set the end of the query in seconds since UNIX epoch.",
      "resolution": "An explicit resolution to search for (one of `10s`, `1h`, and `1d`)."
    }
  },
  "List a Project's User Feedback": {
    "accessPath": [
      "listAProjectSUserFeedback"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of user feedback items within this project.\n\n*This list does not include submissions from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget). This is because it is based on an older format called User Reports - read more [here](https://develop.sentry.dev/application/feedback-architecture/#user-reports). To return a list of user feedback items from the widget, please use the [issue API](https://docs.sentry.io/api/events/list-a-projects-issues/) with the filter `issue.category:feedback`.*",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Submit User Feedback": {
    "accessPath": [
      "submitUserFeedback"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_id",
      "name",
      "email",
      "comments"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "*This endpoint is DEPRECATED. We document it here for older SDKs and users who are still migrating to the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) or [API](https://docs.sentry.io/platforms/javascript/user-feedback/#user-feedback-api)(multi-platform). If you are a new user, do not use this endpoint - unless you don't have a JS frontend, and your platform's SDK does not offer a feedback API.*\n\nFeedback must be received by the server no more than 30 minutes after the event was saved.\n\nAdditionally, within 5 minutes of submitting feedback it may also be overwritten. This is useful in situations where you may need to retry sending a request due to network failures.\n\nIf feedback is rejected due to a mutability threshold, a 409 status code will be returned.\n\nNote: Feedback may be submitted with DSN authentication (see auth documentation).",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project."
    }
  },
  "List a Project's Service Hooks": {
    "accessPath": [
      "listAProjectSServiceHooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of service hooks bound to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the client keys belong to.",
      "project_id_or_slug": "The ID or slug of the project the client keys belong to.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Register a New Service Hook": {
    "accessPath": [
      "registerANewServiceHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "events"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Register a new service hook on a project.\n\nEvents include:\n\n- event.alert: An alert is generated for an event (via rules).\n- event.created: A new event has been processed.\n\nThis endpoint requires the 'servicehooks' feature to be enabled for your project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the client keys belong to.",
      "project_id_or_slug": "The ID or slug of the project the client keys belong to."
    }
  },
  "Retrieve a Service Hook": {
    "accessPath": [
      "retrieveAServiceHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a service hook bound to a project.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the client keys belong to.",
      "project_id_or_slug": "The ID or slug of the project the client keys belong to.",
      "hook_id": "The GUID of the service hook."
    }
  },
  "Update a Service Hook": {
    "accessPath": [
      "updateAServiceHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "events"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a service hook.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the client keys belong to.",
      "project_id_or_slug": "The ID or slug of the project the client keys belong to.",
      "hook_id": "The GUID of the service hook."
    }
  },
  "Remove a Service Hook": {
    "accessPath": [
      "removeAServiceHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a service hook.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the client keys belong to.",
      "project_id_or_slug": "The ID or slug of the project the client keys belong to.",
      "hook_id": "The GUID of the service hook."
    }
  },
  "List a Project's Issues": {
    "accessPath": [
      "listAProjectSIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "statsPeriod",
      "shortIdLookup",
      "query",
      "hashes",
      "cursor"
    ],
    "description": "**Deprecated**: This endpoint has been replaced with the [Organization Issues endpoint](/api/events/list-an-organizations-issues/) which\nsupports filtering on project and additional functionality.\n\nReturn a list of issues (groups) bound to a project.  All parameters are supplied as query string parameters. \n\n A default query of ``is:unresolved`` is applied. To return results with other statuses send an new query value (i.e. ``?query=`` for all results).\n\nThe ``statsPeriod`` parameter can be used to select the timeline stats which should be present. Possible values are: ``\"\"`` (disable),``\"24h\"`` (default), ``\"14d\"``\n\nUser feedback items from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) are built off the issue platform, so to return a list of user feedback items for a specific project, filter for `issue.category:feedback`.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the issues belong to.",
      "project_id_or_slug": "The ID or slug of the project the issues belong to.",
      "statsPeriod": "An optional stat period (can be one of `\"24h\"`, `\"14d\"`, and `\"\"`), defaults to \"24h\" if not provided.",
      "shortIdLookup": "If this is set to true then short IDs are looked up by this function as well. This can cause the return value of the function to return an event issue of a different project which is why this is an opt-in. Set to 1 to enable.",
      "query": "An optional Sentry structured search query. If not provided an implied `\"is:unresolved\"` is assumed.",
      "hashes": "A list of hashes of groups to return. Is not compatible with 'query' parameter. The maximum number of hashes that can be sent is 100. If more are sent, only the first 100 will be used.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Bulk Mutate a List of Issues": {
    "accessPath": [
      "bulkMutateAListOfIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "statusDetails",
      "ignoreDuration",
      "isPublic",
      "merge",
      "assignedTo",
      "hasSeen",
      "isBookmarked"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [
      "status"
    ],
    "queryParameterKeys": [
      "id",
      "status"
    ],
    "argumentNames": {
      "query:status": "queryStatus"
    },
    "description": "Bulk mutate various attributes on issues.  The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be modified.\n\n- For non-status updates, the `id` query parameter is required.\n- For status updates, the `id` query parameter may be omitted\nfor a batch \"update all\" query.\n- An optional `status` query parameter may be used to restrict\nmutations to only events with the given status.\n\nThe following attributes can be modified and are supplied as JSON object in the body:\n\nIf any IDs are out of scope this operation will succeed without any data mutation.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the issues belong to.",
      "project_id_or_slug": "The ID or slug of the project the issues belong to.",
      "id": "A list of IDs of the issues to be mutated. This parameter shall be repeated for each issue. It is optional only if a status is mutated in which case an implicit update all is assumed.",
      "status": "Optionally limits the query to issues of the specified status. Valid values are `\"resolved\"`, `\"reprocessing\"`, `\"unresolved\"`, and `\"ignored\"`."
    }
  },
  "Bulk Remove a List of Issues": {
    "accessPath": [
      "bulkRemoveAListOfIssues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id"
    ],
    "description": "Permanently remove the given issues. The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be removed.\n\nOnly queries by 'id' are accepted.\n\nIf any IDs are out of scope this operation will succeed without any data mutation.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the issues belong to.",
      "project_id_or_slug": "The ID or slug of the project the issues belong to.",
      "id": "A list of IDs of the issues to be removed. This parameter shall be repeated for each issue, e.g. `?id=1&id=2&id=3`. If this parameter is not provided, it will attempt to remove the first 1000 issues."
    }
  },
  "List a Tag's Values for an Issue": {
    "accessPath": [
      "listATagSValuesForAnIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/values/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "issue_id",
      "organization_id_or_slug",
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort",
      "environment"
    ],
    "description": "Returns a list of values associated with this key for an issue.\nReturns at most 1000 values when paginated.",
    "parameterDescriptions": {
      "issue_id": "The ID of the issue you'd like to query.",
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "key": "The tag key to look the values up for.",
      "sort": "Sort order of the resulting tag values. Prefix with '-' for descending order. Default is '-id'.",
      "environment": "The name of environments to filter by."
    }
  },
  "List an Issue's Hashes": {
    "accessPath": [
      "listAnIssueSHashes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/hashes/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "full",
      "cursor"
    ],
    "description": "This endpoint lists an issue's hashes, which are the generated checksums used to aggregate individual events.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the event belongs to.",
      "issue_id": "The ID of the issue to retrieve.",
      "full": "If this is set to true, the event payload will include the full event body, including the stacktrace. Set to 1 to enable.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List an Organization's Releases": {
    "accessPath": [
      "listAnOrganizationSReleases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "cursor"
    ],
    "description": "Return a list of releases for a given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "query": "This parameter can be used to create a \"starts with\" filter for the version.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create a New Release for an Organization": {
    "accessPath": [
      "createANewReleaseForAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "version",
      "projects",
      "ref",
      "url",
      "dateReleased",
      "commits",
      "refs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new release for the given organization.  Releases are used by\nSentry to improve its error reporting abilities by correlating\nfirst seen events with the release that might have introduced the\nproblem.\nReleases are also necessary for source maps and other debug features\nthat require manual upload for functioning well.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization."
    }
  },
  "List an Organization's Release Files": {
    "accessPath": [
      "listAnOrganizationSReleaseFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/files/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of files for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "version": "The version identifier of the release.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Upload a New Organization Release File": {
    "accessPath": [
      "uploadANewOrganizationReleaseFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "name",
      "dist",
      "header"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/files/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a new file for the given release.\n\nUnlike other API requests, files must be uploaded using the traditional multipart/form-data content-type.\n\nRequests to this endpoint should use the region-specific domain eg. `us.sentry.io` or `de.sentry.io`.\n\nThe optional 'name' attribute should reflect the absolute path that this file will be referenced as. For example, in the case of JavaScript you might specify the full web URI.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "version": "The version identifier of the release."
    }
  },
  "List a Project's Release Files": {
    "accessPath": [
      "listAProjectSReleaseFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of files for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "version": "The version identifier of the release.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Upload a New Project Release File": {
    "accessPath": [
      "uploadANewProjectReleaseFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "name",
      "dist",
      "header"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a new file for the given release.\n\nUnlike other API requests, files must be uploaded using the traditional multipart/form-data content-type.\n\nRequests to this endpoint should use the region-specific domain eg. `us.sentry.io` or `de.sentry.io`\n\nThe optional 'name' attribute should reflect the absolute path that this file will be referenced as. For example, in the case of JavaScript you might specify the full web URI.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "version": "The version identifier of the release."
    }
  },
  "Retrieve an Organization Release's File": {
    "accessPath": [
      "retrieveAnOrganizationReleaseSFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "download"
    ],
    "description": "Retrieve a file for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to retrieve.",
      "download": "If this is set to true, then the response payload will be the raw file contents. Otherwise, the response will be the file metadata as JSON."
    }
  },
  "Update an Organization Release File": {
    "accessPath": [
      "updateAnOrganizationReleaseFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "dist"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an organization release file.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to retrieve."
    }
  },
  "Delete an Organization Release's File": {
    "accessPath": [
      "deleteAnOrganizationReleaseSFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a file for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the release belongs to.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to delete."
    }
  },
  "Retrieve a Project Release's File": {
    "accessPath": [
      "retrieveAProjectReleaseSFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "download"
    ],
    "description": "Retrieve a file for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to retrieve.",
      "download": "If this is set to true, then the response payload will be the raw file contents. Otherwise, the response will be the file metadata as JSON."
    }
  },
  "Update a Project Release File": {
    "accessPath": [
      "updateAProjectReleaseFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "dist"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a project release file.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization.",
      "project_id_or_slug": "The ID or slug of the project.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to retrieve."
    }
  },
  "Delete a Project Release's File": {
    "accessPath": [
      "deleteAProjectReleaseSFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version",
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a file for a given release.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the release belongs to.",
      "project_id_or_slug": "The ID or slug of the project.",
      "version": "The version identifier of the release.",
      "file_id": "The ID of the file to delete."
    }
  },
  "List an Organization Release's Commits": {
    "accessPath": [
      "listAnOrganizationReleaseSCommits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/commits/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "List an organization release's commits.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the release belongs to.",
      "version": "The version identifier of the release.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "List a Project Release's Commits": {
    "accessPath": [
      "listAProjectReleaseSCommits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/commits/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "project_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "List a project release's commits.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the release belongs to.",
      "project_id_or_slug": "The ID or slug of the project the release belongs to.",
      "version": "The version identifier of the release.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Retrieve Files Changed in a Release's Commits": {
    "accessPath": [
      "retrieveFilesChangedInAReleaseSCommits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/releases/{version}/commitfiles/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve files changed in a release's commits",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the release belongs to.",
      "version": "The version identifier of the release."
    }
  },
  "List an Organization's Integration Platform Installations": {
    "accessPath": [
      "listAnOrganizationSIntegrationPlatformInstallations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/sentry-app-installations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Return a list of integration platform installations for a given organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The organization short name.",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Create or update an External Issue": {
    "accessPath": [
      "createOrUpdateAnExternalIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "issueId",
      "webUrl",
      "project",
      "identifier"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/sentry-app-installations/{uuid}/external-issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or update an external issue from an integration platform integration.",
    "parameterDescriptions": {
      "uuid": "The uuid of the integration platform integration."
    }
  },
  "Delete an External Issue": {
    "accessPath": [
      "deleteAnExternalIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/sentry-app-installations/{uuid}/external-issues/{external_issue_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid",
      "external_issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an external issue.",
    "parameterDescriptions": {
      "uuid": "The uuid of the integration platform integration.",
      "external_issue_id": "The ID of the external issue."
    }
  },
  "Enable Spike Protection": {
    "accessPath": [
      "enableSpikeProtection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "projects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/spike-protections/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enables Spike Protection feature for some of the projects within the organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the projects belong to"
    }
  },
  "Disable Spike Protection": {
    "accessPath": [
      "disableSpikeProtection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "projects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/spike-protections/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disables Spike Protection feature for some of the projects within the organization.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the projects belong to"
    }
  },
  "Retrieve an Issue": {
    "accessPath": [
      "retrieveAnIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment",
      "expand",
      "collapse"
    ],
    "description": "Return details on an individual issue, including its basic stats, comment\nand user-report counts, and a summary of the latest event.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query.",
      "environment": "The name of environments to filter by.",
      "expand": "Additional data to include in the response.",
      "collapse": "Fields to remove from the response to improve query performance."
    }
  },
  "Update an Issue": {
    "accessPath": [
      "updateAnIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbox",
      "status",
      "statusDetails",
      "substatus",
      "hasSeen",
      "isBookmarked",
      "isPublic",
      "isSubscribed",
      "merge",
      "discard",
      "assignedTo",
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an individual issue's attributes. Only the attributes submitted\nare modified.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query."
    }
  },
  "Remove an Issue": {
    "accessPath": [
      "removeAnIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Asynchronously queue an individual issue for deletion.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query."
    }
  },
  "Retrieve Seer Issue Fix State": {
    "accessPath": [
      "retrieveSeerIssueFixState"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the current detailed state of an issue fix process for a specific issue including:\n\n- Current status\n- Steps performed and their outcomes\n- Repository information and permissions\n- Root Cause Analysis\n- Proposed Solution\n- Generated code changes\n\nThis endpoint although documented is still experimental and the payload may change in the future.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query."
    }
  },
  "Start Seer Issue Fix": {
    "accessPath": [
      "startSeerIssueFix"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "step",
      "stopping_point",
      "run_id",
      "integration_id",
      "provider",
      "user_context",
      "repo_name",
      "insert_index",
      "referrer"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger a Seer Issue Fix run for a specific issue.\n\nThe issue fix process can:\n- Identify the root cause of the issue\n- Propose a solution\n- Generate code changes\n- Create a pull request with the fix\n\nThe process runs asynchronously, and you can get the state using the GET endpoint.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query."
    }
  },
  "List an Issue's Events": {
    "accessPath": [
      "listAnIssueSEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/events/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "statsPeriod",
      "environment",
      "full",
      "sample",
      "query",
      "cursor"
    ],
    "description": "Return a list of error events bound to an issue",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query.",
      "start": "The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "end": "The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.",
      "statsPeriod": "The period of time for the query, will override the start & end parameters, a number followed by one of:\n- `d` for days\n- `h` for hours\n- `m` for minutes\n- `s` for seconds\n- `w` for weeks\n\nFor example, `24h`, to mean query data starting from 24 hours ago to now.",
      "environment": "The name of environments to filter by.",
      "full": "Specify true to include the full event body, including the stacktrace, in the event payload.",
      "sample": "Return events in pseudo-random order. This is deterministic so an identical query will always return the same events in the same order.",
      "query": "An optional search query for filtering events. See [search syntax](https://docs.sentry.io/concepts/search/) and queryable event properties at [Sentry Search Documentation](https://docs.sentry.io/concepts/search/searchable-properties/events/) for more information. An example query might be `query=transaction:foo AND release:abc`",
      "cursor": "A pointer to the last object fetched and its sort order; used to retrieve the next or previous results."
    }
  },
  "Retrieve an Issue Event": {
    "accessPath": [
      "retrieveAnIssueEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/events/{event_id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id",
      "event_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Retrieves the details of an issue event.",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query.",
      "event_id": "The ID of the event to retrieve, or 'latest', 'oldest', or 'recommended'.",
      "environment": "The name of environments to filter by."
    }
  },
  "Retrieve custom integration issue links for the given Sentry issue": {
    "accessPath": [
      "retrieveCustomIntegrationIssueLinksForTheGivenSentryIssue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/external-issues/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id_or_slug",
      "issue_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve custom integration issue links for the given Sentry issue",
    "parameterDescriptions": {
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "issue_id": "The ID of the issue you'd like to query."
    }
  },
  "Retrieve Tag Details": {
    "accessPath": [
      "retrieveTagDetails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/0/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "issue_id",
      "organization_id_or_slug",
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment"
    ],
    "description": "Return a list of values associated with this key for an issue. When paginated can return at most 1000 values.",
    "parameterDescriptions": {
      "issue_id": "The ID of the issue you'd like to query.",
      "organization_id_or_slug": "The ID or slug of the organization the resource belongs to.",
      "key": "The tag key to look the values up for.",
      "environment": "The name of environments to filter by."
    }
  }
} satisfies ToolRuntimeMetadataMap;
