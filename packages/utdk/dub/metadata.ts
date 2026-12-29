import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getLinks": {
    "accessPath": [
      "getLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domain",
      "tagId",
      "tagIds",
      "tagNames",
      "folderId",
      "search",
      "userId",
      "tenantId",
      "showArchived",
      "withTags",
      "endingBefore",
      "startingAfter",
      "page",
      "pageSize"
    ],
    "encodings": {
      "query:tagIds": {
        "explode": false
      },
      "query:tagNames": {
        "explode": false
      }
    },
    "description": "List links",
    "parameterDescriptions": {
      "domain": "The domain to filter the links by. E.g. `ac.me`. If not provided, all links for the workspace will be returned.",
      "tagId": "Deprecated: Use `tagIds` instead. The tag ID to filter the links by.",
      "tagIds": "The tag IDs to filter the links by.",
      "tagNames": "The unique name of the tags assigned to the short link (case insensitive).",
      "folderId": "The folder ID to filter the links by.",
      "search": "The search term to filter the links by. The search term will be matched against the short link slug and the destination url.",
      "userId": "The user ID to filter the links by.",
      "tenantId": "The ID of the tenant that created the link inside your system. If set, will only return links for the specified tenant.",
      "showArchived": "Whether to include archived links in the response. Defaults to `false` if not provided.",
      "withTags": "DEPRECATED. Filter for links that have at least one tag assigned to them.",
      "endingBefore": "If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`.",
      "startingAfter": "If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`.",
      "page": "DEPRECATED. Use `startingAfter` instead.",
      "pageSize": "The number of items per page."
    }
  },
  "createLink": {
    "accessPath": [
      "createLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "domain",
      "key",
      "keyLength",
      "externalId",
      "tenantId",
      "programId",
      "partnerId",
      "prefix",
      "trackConversion",
      "archived",
      "tagIds",
      "tagNames",
      "folderId",
      "comments",
      "expiresAt",
      "expiredUrl",
      "password",
      "proxy",
      "title",
      "description",
      "image",
      "video",
      "rewrite",
      "ios",
      "android",
      "geo",
      "doIndex",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "ref",
      "testVariants",
      "testStartedAt",
      "testCompletedAt",
      "publicStats",
      "tagId",
      "webhookIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a link"
  },
  "getLinksCount": {
    "accessPath": [
      "getLinksCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/links/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domain",
      "tagId",
      "tagIds",
      "tagNames",
      "folderId",
      "search",
      "userId",
      "tenantId",
      "showArchived",
      "withTags",
      "groupBy"
    ],
    "encodings": {
      "query:tagIds": {
        "explode": false
      },
      "query:tagNames": {
        "explode": false
      }
    },
    "description": "Count links",
    "parameterDescriptions": {
      "domain": "The domain to filter the links by. E.g. `ac.me`. If not provided, all links for the workspace will be returned.",
      "tagId": "Deprecated: Use `tagIds` instead. The tag ID to filter the links by.",
      "tagIds": "The tag IDs to filter the links by.",
      "tagNames": "The unique name of the tags assigned to the short link (case insensitive).",
      "folderId": "The folder ID to filter the links by.",
      "search": "The search term to filter the links by. The search term will be matched against the short link slug and the destination url.",
      "userId": "The user ID to filter the links by.",
      "tenantId": "The ID of the tenant that created the link inside your system. If set, will only return links for the specified tenant.",
      "showArchived": "Whether to include archived links in the response. Defaults to `false` if not provided.",
      "withTags": "DEPRECATED. Filter for links that have at least one tag assigned to them.",
      "groupBy": "The field to group the links by."
    }
  },
  "getLinkInfo": {
    "accessPath": [
      "getLinkInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/links/info",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domain",
      "key",
      "linkId",
      "externalId"
    ],
    "description": "Retrieve a link",
    "parameterDescriptions": {
      "linkId": "The unique ID of the short link.",
      "externalId": "This is the ID of the link in the your database."
    }
  },
  "updateLink": {
    "accessPath": [
      "updateLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "domain",
      "key",
      "externalId",
      "tenantId",
      "programId",
      "partnerId",
      "trackConversion",
      "archived",
      "tagIds",
      "tagNames",
      "folderId",
      "comments",
      "expiresAt",
      "expiredUrl",
      "password",
      "proxy",
      "title",
      "description",
      "image",
      "video",
      "rewrite",
      "ios",
      "android",
      "geo",
      "doIndex",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "ref",
      "testVariants",
      "testStartedAt",
      "testCompletedAt",
      "publicStats",
      "tagId",
      "webhookIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/links/{linkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "linkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a link",
    "parameterDescriptions": {
      "linkId": "The id of the link to update. You may use either `linkId` (obtained via `/links/info` endpoint) or `externalId` prefixed with `ext_`."
    }
  },
  "deleteLink": {
    "accessPath": [
      "deleteLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/links/{linkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "linkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a link",
    "parameterDescriptions": {
      "linkId": "The id of the link to delete. You may use either `linkId` (obtained via `/links/info` endpoint) or `externalId` prefixed with `ext_`."
    }
  },
  "bulkCreateLinks": {
    "accessPath": [
      "bulkCreateLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/links/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create links"
  },
  "bulkUpdateLinks": {
    "accessPath": [
      "bulkUpdateLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "linkIds",
      "externalIds",
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/links/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update links"
  },
  "bulkDeleteLinks": {
    "accessPath": [
      "bulkDeleteLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/links/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "linkIds"
    ],
    "encodings": {
      "query:linkIds": {
        "explode": false
      }
    },
    "description": "Bulk delete links",
    "parameterDescriptions": {
      "linkIds": "Comma-separated list of link IDs to delete. Maximum of 100 IDs. Non-existing IDs will be ignored."
    }
  },
  "upsertLink": {
    "accessPath": [
      "upsertLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "domain",
      "key",
      "keyLength",
      "externalId",
      "tenantId",
      "programId",
      "partnerId",
      "prefix",
      "trackConversion",
      "archived",
      "tagIds",
      "tagNames",
      "folderId",
      "comments",
      "expiresAt",
      "expiredUrl",
      "password",
      "proxy",
      "title",
      "description",
      "image",
      "video",
      "rewrite",
      "ios",
      "android",
      "geo",
      "doIndex",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "ref",
      "testVariants",
      "testStartedAt",
      "testCompletedAt",
      "publicStats",
      "tagId",
      "webhookIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/links/upsert",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upsert a link"
  },
  "retrieveAnalytics": {
    "accessPath": [
      "retrieveAnalytics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/analytics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event",
      "groupBy",
      "domain",
      "key",
      "linkId",
      "externalId",
      "tenantId",
      "tagId",
      "folderId",
      "partnerTagId",
      "groupId",
      "partnerId",
      "customerId",
      "interval",
      "start",
      "end",
      "timezone",
      "country",
      "city",
      "region",
      "continent",
      "device",
      "browser",
      "os",
      "trigger",
      "eventName",
      "referer",
      "refererUrl",
      "url",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "root",
      "saleType",
      "query",
      "programId",
      "tagIds",
      "qr"
    ],
    "description": "Retrieve analytics",
    "parameterDescriptions": {
      "event": "The type of event to retrieve analytics for. Defaults to `clicks`.",
      "groupBy": "The parameter to group the analytics data points by. Defaults to `count` if undefined.",
      "domain": "The domain to filter analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `dub.co`, `dub.co,google.com`, `-spam.com`.",
      "key": "The slug of the short link to retrieve analytics for. Must be used along with the corresponding `domain` of the short link to fetch analytics for a specific short link.",
      "linkId": "The unique ID of the link to retrieve analytics for.Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `link_123`, `link_123,link_456`, `-link_789`.",
      "externalId": "The ID of the link in the your database. Must be prefixed with 'ext_' when passed as a query parameter.",
      "tenantId": "The ID of the tenant that created the link inside your system. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tenant_123`, `tenant_123,tenant_456`, `-tenant_789`.",
      "tagId": "The tag ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tag_123`, `tag_123,tag_456`, `-tag_789`.",
      "folderId": "The folder ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `folder_123`, `folder_123,folder_456`, `-folder_789`. If not provided, return analytics for all links.",
      "partnerTagId": "The partner tag ID(s) to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_123`, `ptag_123,ptag_456`, `-ptag_789`.",
      "groupId": "The group ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `grp_123`, `grp_123,grp_456`, `-grp_789`.",
      "partnerId": "The ID of the partner to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `pn_123`, `pn_123,pn_456`, `-pn_789`.",
      "customerId": "The ID of the customer to retrieve analytics for.",
      "interval": "The interval to retrieve analytics for. If undefined, defaults to 24h.",
      "start": "The start date and time when to retrieve analytics from. If set, takes precedence over `interval`.",
      "end": "The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`.",
      "timezone": "The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC.",
      "country": "The country to retrieve analytics for. Must be passed as a 2-letter ISO 3166-1 country code (see https://d.to/geo). Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `US`, `US,BR,FR`, `-US`.",
      "city": "The city to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `New York`, `New York,London`, `-New York`.",
      "region": "The ISO 3166-2 region code to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NY`, `NY,CA`, `-NY`.",
      "continent": "The continent to retrieve analytics for. Valid values: AF, AN, AS, EU, NA, OC, SA. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NA`, `NA,EU`, `-AS`.",
      "device": "The device to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Desktop`, `Mobile,Tablet`, `-Mobile`.",
      "browser": "The browser to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Chrome`, `Chrome,Firefox,Safari`, `-IE`.",
      "os": "The OS to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Windows`, `Mac,Windows,Linux`, `-Windows`.",
      "trigger": "The trigger to retrieve analytics for. Valid values: qr, link, pageview, deeplink, direct. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `qr`, `qr,link`, `-qr`. If undefined, returns all trigger types.",
      "eventName": "The conversion event name to retrieve analytics for. Only available for lead and sale events. Supports advanced filtering: single value, multiple values (comma-separated), exclusion (prefix with `-`), or case-insensitive substring match (prefix with `~`, combine with `-` to exclude). Examples: `Sign up`, `Sign up,Purchase`, `-Sign up`, `~deposit`, `-~test`.",
      "referer": "The referer hostname to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google.com`, `google.com,twitter.com`, `-facebook.com`.",
      "refererUrl": "The full referer URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://google.com`, `https://google.com,https://twitter.com`, `-https://spam.com`.",
      "url": "The destination URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://example.com`, `https://example.com,https://other.com`, `-https://spam.com`.",
      "utm_source": "The UTM source to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google`, `google,twitter`, `-spam`.",
      "utm_medium": "The UTM medium to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `cpc`, `cpc,social`, `-email`.",
      "utm_campaign": "The UTM campaign to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `summer_sale`, `summer_sale,winter_sale`, `-old_campaign`.",
      "utm_term": "The UTM term to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).",
      "utm_content": "The UTM content to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).",
      "root": "Filter for root domains. If true, filter for domains only. If false, filter for links only. If undefined, return both.",
      "saleType": "Filter sales by type: 'new' for first-time purchases, 'recurring' for repeat purchases. If undefined, returns both.",
      "query": "Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'`",
      "programId": "Deprecated: This is automatically inferred from your workspace's defaultProgramId. The ID of the program to retrieve analytics for.",
      "tagIds": "Deprecated: Use `tagId` instead. The tag IDs to retrieve analytics for.",
      "qr": "Deprecated: Use the `trigger` field instead. Filter for QR code scans. If true, filter for QR codes only. If false, filter for links only. If undefined, return both."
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
    "routeTemplate": "/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event",
      "domain",
      "key",
      "linkId",
      "externalId",
      "tenantId",
      "tagId",
      "folderId",
      "partnerTagId",
      "groupId",
      "partnerId",
      "customerId",
      "interval",
      "start",
      "end",
      "timezone",
      "country",
      "city",
      "region",
      "continent",
      "device",
      "browser",
      "os",
      "trigger",
      "eventName",
      "referer",
      "refererUrl",
      "url",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "root",
      "saleType",
      "query",
      "programId",
      "tagIds",
      "qr",
      "page",
      "limit",
      "sortOrder",
      "sortBy",
      "order"
    ],
    "description": "List events",
    "parameterDescriptions": {
      "event": "The type of event to retrieve analytics for. Defaults to 'clicks'.",
      "domain": "The domain to filter analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `dub.co`, `dub.co,google.com`, `-spam.com`.",
      "key": "The slug of the short link to retrieve analytics for. Must be used along with the corresponding `domain` of the short link to fetch analytics for a specific short link.",
      "linkId": "The unique ID of the link to retrieve analytics for.Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `link_123`, `link_123,link_456`, `-link_789`.",
      "externalId": "The ID of the link in the your database. Must be prefixed with 'ext_' when passed as a query parameter.",
      "tenantId": "The ID of the tenant that created the link inside your system. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tenant_123`, `tenant_123,tenant_456`, `-tenant_789`.",
      "tagId": "The tag ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tag_123`, `tag_123,tag_456`, `-tag_789`.",
      "folderId": "The folder ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `folder_123`, `folder_123,folder_456`, `-folder_789`. If not provided, return analytics for all links.",
      "partnerTagId": "The partner tag ID(s) to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_123`, `ptag_123,ptag_456`, `-ptag_789`.",
      "groupId": "The group ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `grp_123`, `grp_123,grp_456`, `-grp_789`.",
      "partnerId": "The ID of the partner to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `pn_123`, `pn_123,pn_456`, `-pn_789`.",
      "customerId": "The ID of the customer to retrieve analytics for.",
      "interval": "The interval to retrieve analytics for. If undefined, defaults to 24h.",
      "start": "The start date and time when to retrieve analytics from. If set, takes precedence over `interval`.",
      "end": "The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`.",
      "timezone": "The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC.",
      "country": "The country to retrieve analytics for. Must be passed as a 2-letter ISO 3166-1 country code (see https://d.to/geo). Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `US`, `US,BR,FR`, `-US`.",
      "city": "The city to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `New York`, `New York,London`, `-New York`.",
      "region": "The ISO 3166-2 region code to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NY`, `NY,CA`, `-NY`.",
      "continent": "The continent to retrieve analytics for. Valid values: AF, AN, AS, EU, NA, OC, SA. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NA`, `NA,EU`, `-AS`.",
      "device": "The device to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Desktop`, `Mobile,Tablet`, `-Mobile`.",
      "browser": "The browser to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Chrome`, `Chrome,Firefox,Safari`, `-IE`.",
      "os": "The OS to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Windows`, `Mac,Windows,Linux`, `-Windows`.",
      "trigger": "The trigger to retrieve analytics for. Valid values: qr, link, pageview, deeplink, direct. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `qr`, `qr,link`, `-qr`. If undefined, returns all trigger types.",
      "eventName": "The conversion event name to retrieve analytics for. Only available for lead and sale events. Supports advanced filtering: single value, multiple values (comma-separated), exclusion (prefix with `-`), or case-insensitive substring match (prefix with `~`, combine with `-` to exclude). Examples: `Sign up`, `Sign up,Purchase`, `-Sign up`, `~deposit`, `-~test`.",
      "referer": "The referer hostname to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google.com`, `google.com,twitter.com`, `-facebook.com`.",
      "refererUrl": "The full referer URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://google.com`, `https://google.com,https://twitter.com`, `-https://spam.com`.",
      "url": "The destination URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://example.com`, `https://example.com,https://other.com`, `-https://spam.com`.",
      "utm_source": "The UTM source to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google`, `google,twitter`, `-spam`.",
      "utm_medium": "The UTM medium to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `cpc`, `cpc,social`, `-email`.",
      "utm_campaign": "The UTM campaign to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `summer_sale`, `summer_sale,winter_sale`, `-old_campaign`.",
      "utm_term": "The UTM term to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).",
      "utm_content": "The UTM content to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).",
      "root": "Filter for root domains. If true, filter for domains only. If false, filter for links only. If undefined, return both.",
      "saleType": "Filter sales by type: 'new' for first-time purchases, 'recurring' for repeat purchases. If undefined, returns both.",
      "query": "Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'`",
      "programId": "Deprecated: This is automatically inferred from your workspace's defaultProgramId. The ID of the program to retrieve analytics for.",
      "tagIds": "Deprecated: Use `tagId` instead. The tag IDs to retrieve analytics for.",
      "qr": "Deprecated: Use the `trigger` field instead. Filter for QR code scans. If true, filter for QR codes only. If false, filter for links only. If undefined, return both.",
      "limit": "The number of items per page.",
      "sortOrder": "The sort order. The default is `desc`.",
      "sortBy": "The field to sort the events by. The default is `timestamp`.",
      "order": "DEPRECATED. Use `sortOrder` instead."
    }
  },
  "getTags": {
    "accessPath": [
      "getTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sortBy",
      "sortOrder",
      "search",
      "ids",
      "page",
      "pageSize"
    ],
    "description": "List tags",
    "parameterDescriptions": {
      "sortBy": "The field to sort the tags by.",
      "sortOrder": "The order to sort the tags by.",
      "search": "The search term to filter the tags by.",
      "ids": "IDs of tags to filter by.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createTag": {
    "accessPath": [
      "createTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a tag"
  },
  "updateTag": {
    "accessPath": [
      "updateTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/tags/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a tag",
    "parameterDescriptions": {
      "id": "The ID of the tag to update."
    }
  },
  "deleteTag": {
    "accessPath": [
      "deleteTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/tags/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a tag",
    "parameterDescriptions": {
      "id": "The ID of the tag to delete."
    }
  },
  "listFolders": {
    "accessPath": [
      "listFolders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/folders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "search",
      "page",
      "pageSize"
    ],
    "description": "List folders",
    "parameterDescriptions": {
      "search": "The search term to filter the folders by.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createFolder": {
    "accessPath": [
      "createFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "accessLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/folders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a folder"
  },
  "updateFolder": {
    "accessPath": [
      "updateFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "accessLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/folders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a folder",
    "parameterDescriptions": {
      "id": "The ID of the folder to update."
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
    "routeTemplate": "/folders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a folder",
    "parameterDescriptions": {
      "id": "The ID of the folder to delete."
    }
  },
  "listDomains": {
    "accessPath": [
      "listDomains"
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
      "archived",
      "search",
      "page",
      "pageSize"
    ],
    "description": "List domains",
    "parameterDescriptions": {
      "archived": "Whether to include archived domains in the response. Defaults to `false` if not provided.",
      "search": "The search term to filter the domains by.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createDomain": {
    "accessPath": [
      "createDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "expiredUrl",
      "notFoundUrl",
      "archived",
      "placeholder",
      "logo",
      "assetLinks",
      "appleAppSiteAssociation"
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
    "description": "Create a domain"
  },
  "updateDomain": {
    "accessPath": [
      "updateDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "expiredUrl",
      "notFoundUrl",
      "archived",
      "placeholder",
      "logo",
      "assetLinks",
      "appleAppSiteAssociation"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/domains/{slug}",
    "pathConflictKeys": [
      "slug"
    ],
    "pathParameterKeys": [
      "slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "argumentNames": {
      "path:slug": "pathSlug"
    },
    "description": "Update a domain",
    "parameterDescriptions": {
      "slug": "The domain name."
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
    "routeTemplate": "/domains/{slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a domain",
    "parameterDescriptions": {
      "slug": "The domain name."
    }
  },
  "registerDomain": {
    "accessPath": [
      "registerDomain"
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
    "routeTemplate": "/domains/register",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Register a domain"
  },
  "checkDomainStatus": {
    "accessPath": [
      "checkDomainStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/domains/status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domains"
    ],
    "encodings": {
      "query:domains": {
        "explode": false
      }
    },
    "description": "Check the availability of one or more domains",
    "parameterDescriptions": {
      "domains": "The domains to search. We only support .link domains for now."
    }
  },
  "trackLead": {
    "accessPath": [
      "trackLead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "clickId",
      "eventName",
      "customerExternalId",
      "customerName",
      "customerEmail",
      "customerAvatar",
      "mode",
      "eventQuantity",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/track/lead",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Track a lead"
  },
  "trackSale": {
    "accessPath": [
      "trackSale"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customerExternalId",
      "amount",
      "currency",
      "eventName",
      "paymentProcessor",
      "invoiceId",
      "metadata",
      "leadEventName",
      "clickId",
      "customerName",
      "customerEmail",
      "customerAvatar"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/track/sale",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Track a sale",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key for this sale, up to 128 characters. A repeated key in the same workspace returns the first sale and records no new sale. Ignored when `invoiceId` is set, because the invoice ID is then the idempotency key. Keys do not expire."
    }
  },
  "trackOpen": {
    "accessPath": [
      "trackOpen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "deepLink",
      "dubDomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/track/open",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Track a deep link open event"
  },
  "getCustomers": {
    "accessPath": [
      "getCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/customers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "externalId",
      "search",
      "country",
      "linkId",
      "programId",
      "partnerId",
      "includeExpandedFields",
      "sortBy",
      "sortOrder",
      "endingBefore",
      "startingAfter",
      "page",
      "pageSize"
    ],
    "description": "List customers",
    "parameterDescriptions": {
      "email": "A case-sensitive filter on the list based on the customer's `email` field. The value must be a string. Takes precedence over `externalId`.",
      "externalId": "A case-sensitive filter on the list based on the customer's `externalId` field. The value must be a string. Takes precedence over `search`.",
      "search": "A search query to filter customers by email, name, external ID, or customer ID. A query that equals a customer's `externalId` returns only that customer. Queries starting with `cus_` exact-match the customer's Dub ID or Stripe customer ID. Wrap the query in double quotes to match whole words only, so `\"84641\"` does not match the external ID `846412`. If `email` or `externalId` is provided, this will be ignored.",
      "country": "A filter on the list based on the customer's `country` field.",
      "linkId": "A filter on the list based on the customer's `linkId` field (the referral link ID).",
      "programId": "Program ID to filter by.",
      "partnerId": "Partner ID to filter by.",
      "includeExpandedFields": "Whether to include expanded fields on the customer (`link`, `partner`, `discount`).",
      "sortBy": "The field to sort the customers by. The default is `createdAt`.",
      "sortOrder": "The sort order. The default is `desc`.",
      "endingBefore": "If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`.",
      "startingAfter": "If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`.",
      "page": "DEPRECATED. Use `startingAfter` instead.",
      "pageSize": "The number of items per page."
    }
  },
  "getCustomer": {
    "accessPath": [
      "getCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/customers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includeExpandedFields"
    ],
    "description": "Retrieve a customer",
    "parameterDescriptions": {
      "id": "The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`).",
      "includeExpandedFields": "Whether to include expanded fields on the customer (`link`, `partner`, `discount`)."
    }
  },
  "updateCustomer": {
    "accessPath": [
      "updateCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "name",
      "avatar",
      "externalId",
      "stripeCustomerId",
      "country",
      "subscriptionCanceledAt"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/customers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includeExpandedFields"
    ],
    "description": "Update a customer",
    "parameterDescriptions": {
      "id": "The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`).",
      "includeExpandedFields": "Whether to include expanded fields on the customer (`link`, `partner`, `discount`)."
    }
  },
  "deleteCustomer": {
    "accessPath": [
      "deleteCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/customers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a customer",
    "parameterDescriptions": {
      "id": "The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`)."
    }
  },
  "listPartners": {
    "accessPath": [
      "listPartners"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/partners",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "groupId",
      "status",
      "country",
      "sortBy",
      "sortOrder",
      "email",
      "tenantId",
      "search",
      "page",
      "pageSize"
    ],
    "description": "List partners",
    "parameterDescriptions": {
      "groupId": "A filter on the list based on the partner's `groupId` field.",
      "status": "A filter on the list based on the partner's `status` field.",
      "country": "A filter on the list based on the partner's `country` field.",
      "sortBy": "The field to sort the partners by. The default is `totalSaleAmount`.",
      "sortOrder": "The sort order. The default is `desc`.",
      "email": "Filter the partner list based on the partner's `email`. The value must be a string. Takes precedence over `search`.",
      "tenantId": "Filter the partner list based on the partner's `tenantId`. The value must be a string. Combines with the other filters.",
      "search": "A search query to filter partners by ID, name, email, company name, description, social platforms, or referral links. Partial matches are supported. Wrap the query in double quotes to match whole words only, so `\"john\"` does not match `johnny`.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createPartner": {
    "accessPath": [
      "createPartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "email",
      "username",
      "image",
      "tenantId",
      "groupId",
      "tagIds",
      "tagNames",
      "country",
      "description",
      "linkProps"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or update a partner"
  },
  "retrievePartnerLinks": {
    "accessPath": [
      "retrievePartnerLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/partners/links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "partnerId",
      "tenantId"
    ],
    "description": "List links for a partner",
    "parameterDescriptions": {
      "partnerId": "The ID of the partner. Will take precedence over `tenantId` if provided.",
      "tenantId": "The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown."
    }
  },
  "createPartnerLink": {
    "accessPath": [
      "createPartnerLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "url",
      "key",
      "comments",
      "linkProps"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a link for a partner"
  },
  "upsertPartnerLink": {
    "accessPath": [
      "upsertPartnerLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "url",
      "key",
      "comments",
      "linkProps"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/partners/links/upsert",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upsert a link for a partner"
  },
  "listNetworkPartners": {
    "accessPath": [
      "listNetworkPartners"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/partners/network",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "country",
      "starred",
      "sortBy",
      "platform",
      "partnerIds",
      "page",
      "pageSize"
    ],
    "description": "List partners in the network",
    "parameterDescriptions": {
      "status": "Filter the list of partners by their status for your program. `discover` returns the partners that are not in your program and that you have not ignored, ranked by relevance.",
      "country": "Filter the list of partners by country (ISO 3166-1 alpha-2).",
      "starred": "Filter the list of partners by whether you starred them. Only applies to the `discover` status.",
      "sortBy": "The field to sort the `discover` list by. `subscribers` needs `platform`. The other statuses are sorted by the most recent action.",
      "platform": "Only return partners with a verified profile on this platform.",
      "partnerIds": "Only return the partners with these IDs (comma-separated, up to 100).",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "retrievePartnerAnalytics": {
    "accessPath": [
      "retrievePartnerAnalytics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/partners/analytics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "partnerId",
      "tenantId",
      "interval",
      "start",
      "end",
      "timezone",
      "query",
      "groupBy"
    ],
    "description": "Retrieve analytics for a partner",
    "parameterDescriptions": {
      "partnerId": "The ID of the partner. Will take precedence over `tenantId` if provided.",
      "tenantId": "The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown.",
      "interval": "The interval to retrieve analytics for. If undefined, defaults to 24h.",
      "start": "The start date and time when to retrieve analytics from. If set, takes precedence over `interval`.",
      "end": "The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`.",
      "timezone": "The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC.",
      "query": "Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'`",
      "groupBy": "The parameter to group the analytics data points by. Defaults to `count` if undefined."
    }
  },
  "banPartner": {
    "accessPath": [
      "banPartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "reason",
      "flagForFraud",
      "flagForFraudReason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/ban",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ban a partner"
  },
  "unbanPartner": {
    "accessPath": [
      "unbanPartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/unban",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unban a partner"
  },
  "deactivatePartner": {
    "accessPath": [
      "deactivatePartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/deactivate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deactivate a partner"
  },
  "reactivatePartner": {
    "accessPath": [
      "reactivatePartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/reactivate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reactivate a partner"
  },
  "attributeReferringPartner": {
    "accessPath": [
      "attributeReferringPartner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "referredByPartnerId",
      "referredByTenantId",
      "createCommissionsForPastEvents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/attribute-referring-partner",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Attribute a referring partner"
  },
  "updatePartnerTags": {
    "accessPath": [
      "updatePartnerTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerIds",
      "tenantIds",
      "addTagIds",
      "removeTagIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/update-tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the tags of partners"
  },
  "updatePartnersGroup": {
    "accessPath": [
      "updatePartnersGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerIds",
      "tenantIds",
      "groupId",
      "disableGroupMove"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/partners/update-group",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the group of partners"
  },
  "listProgramApplications": {
    "accessPath": [
      "listProgramApplications"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/program-applications",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "country",
      "groupId",
      "sortOrder",
      "search",
      "status",
      "page",
      "pageSize"
    ],
    "description": "List program applications",
    "parameterDescriptions": {
      "country": "A filter on the list based on the partner's `country` field.",
      "groupId": "A filter on the list based on the partner's `groupId` field.",
      "sortOrder": "The sort order. The default is `desc`.",
      "search": "Filter applications by name, email, or company name. Partial matches are supported. An exact partner ID is also matched.",
      "status": "Filter applications by status. One of `pending`, `approved`, or `rejected`. Defaults to `pending`.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "approveProgramApplication": {
    "accessPath": [
      "approveProgramApplication"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "applicationId",
      "groupId",
      "tagIds",
      "tagNames"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/program-applications/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a program application"
  },
  "rejectProgramApplication": {
    "accessPath": [
      "rejectProgramApplication"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "rejectionReason",
      "rejectionNote",
      "reapplicationTimeframe",
      "flagForFraud",
      "flagForFraudReason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/program-applications/reject",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reject a program application"
  },
  "listDiscountCodes": {
    "accessPath": [
      "listDiscountCodes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/discount-codes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "partnerId",
      "discountId",
      "code",
      "page",
      "pageSize"
    ],
    "description": "List discount codes",
    "parameterDescriptions": {
      "partnerId": "The ID of the partner to retrieve discount codes for. If omitted, returns discount codes for the whole program.",
      "discountId": "Filter discount codes by discount ID.",
      "code": "Filter discount codes by the alphanumeric code (e.g. `PARTNER10OFF`).",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createDiscountCode": {
    "accessPath": [
      "createDiscountCode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "code",
      "partnerId",
      "linkId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/discount-codes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a discount code"
  },
  "deleteDiscountCode": {
    "accessPath": [
      "deleteDiscountCode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/discount-codes/{idOrCode}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrCode"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a discount code",
    "parameterDescriptions": {
      "idOrCode": "The unique ID (e.g. `dcode_...`) or alphanumeric code (e.g. `ABC123`) of the discount code to delete."
    }
  },
  "listCommissions": {
    "accessPath": [
      "listCommissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/commissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "customerId",
      "payoutId",
      "bountySubmissionId",
      "partnerId",
      "tenantId",
      "groupId",
      "partnerTagId",
      "invoiceId",
      "status",
      "sortBy",
      "sortOrder",
      "interval",
      "start",
      "end",
      "timezone",
      "query",
      "endingBefore",
      "startingAfter",
      "page",
      "pageSize"
    ],
    "description": "List commissions",
    "parameterDescriptions": {
      "type": "Filter the list of commissions by type.\nSupports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples:\n- \"sale\"\n- \"sale,lead\"\n- \"-click\"",
      "customerId": "Filter the list of commissions by the associated customer.",
      "payoutId": "Filter the list of commissions by the associated payout.",
      "bountySubmissionId": "Filter the list of commissions by the associated bounty submission.",
      "partnerId": "Filter the list of commissions by the associated partner. When specified, takes precedence over `tenantId`.\nSupports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).\nExamples:\n- \"partner_abc\"\n- \"partner_abc,partner_xyz\"\n- \"-partner_abc\"",
      "tenantId": "Filter the list of commissions by the associated partner's `tenantId` (their unique ID within your database).",
      "groupId": "Filter the list of commissions by the associated partner group.\nSupports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples:\n- \"group_abc\"\n- \"group_abc,group_xyz\"\n- \"-group_abc\"",
      "partnerTagId": "Filter the list of commissions by the associated partner tag.\nSupports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`).\nExamples:\n- \"ptag_abc\"\n- \"ptag_abc,ptag_xyz\"\n- \"-ptag_abc\"",
      "invoiceId": "Filter the list of commissions by the associated invoice. Since invoiceId is unique on a per-program basis, this will only return one commission per invoice.",
      "status": "Filter the list of commissions by their corresponding status.",
      "sortBy": "The field to sort the list of commissions by.",
      "sortOrder": "The sort order for the list of commissions.",
      "interval": "The interval to retrieve commissions for.",
      "start": "The start date of the date range to filter the commissions by.",
      "end": "The end date of the date range to filter the commissions by.",
      "query": "Filter by lead or sale event metadata. Top-level keys only. Compares string values only — numeric and boolean metadata values are not matched.\nExamples:\n- \"metadata['key']='value'\"\n- \"metadata['key']!='value'\"",
      "endingBefore": "If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`.",
      "startingAfter": "If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`.",
      "page": "DEPRECATED. Use `startingAfter` instead.",
      "pageSize": "The number of items per page."
    }
  },
  "createCommission": {
    "accessPath": [
      "createCommission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/commissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a commission"
  },
  "updateCommission": {
    "accessPath": [
      "updateCommission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "earnings",
      "saleAmount",
      "modifySaleAmount",
      "currency",
      "status",
      "amount",
      "modifyAmount"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/commissions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a commission",
    "parameterDescriptions": {
      "id": "The commission's unique ID on Dub."
    }
  },
  "bulkUpdateCommissions": {
    "accessPath": [
      "bulkUpdateCommissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "commissionIds",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/commissions/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update commissions"
  },
  "listPayouts": {
    "accessPath": [
      "listPayouts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/payouts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "partnerId",
      "tenantId",
      "invoiceId",
      "groupId",
      "partnerTagId",
      "sortBy",
      "sortOrder",
      "page",
      "pageSize"
    ],
    "description": "List payouts",
    "parameterDescriptions": {
      "status": "Filter the list of payouts by their corresponding status.",
      "partnerId": "Filter the list of payouts by the associated partner. When specified, takes precedence over `tenantId`.",
      "tenantId": "Filter the list of payouts by the associated partner's `tenantId` (their unique ID within your database).",
      "invoiceId": "Filter the list of payouts by invoice ID (the unique ID of the invoice you receive for each batch payout you process on Dub). Pending payouts will not have an invoice ID.",
      "groupId": "Filter the list of payouts by the associated partner group. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `group_abc`, `group_abc,group_xyz`, `-group_abc`.",
      "partnerTagId": "Filter the list of payouts by the associated partner tag. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_abc`, `ptag_abc,ptag_xyz`, `-ptag_abc`.",
      "sortBy": "The field to sort the list of payouts by.",
      "sortOrder": "The sort order for the list of payouts.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "createReferralsEmbedToken": {
    "accessPath": [
      "createReferralsEmbedToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "partner"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/tokens/embed/referrals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a referrals embed token"
  },
  "getQRCode": {
    "accessPath": [
      "getQrCode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/qr",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "url",
      "logo",
      "size",
      "level",
      "fgColor",
      "bgColor",
      "hideLogo",
      "margin",
      "includeMargin",
      "format"
    ],
    "description": "Retrieve a QR code",
    "parameterDescriptions": {
      "url": "The URL to generate a QR code for.",
      "logo": "The logo to include in the QR code. Can only be used with a paid plan on Dub.",
      "size": "The size of the QR code in pixels. Defaults to `600` if not provided.",
      "level": "The level of error correction to use for the QR code. Defaults to `L` if not provided.",
      "fgColor": "The foreground color of the QR code in hex format. Defaults to `#000000` if not provided.",
      "bgColor": "The background color of the QR code in hex format. Defaults to `#ffffff` for `png`. When omitted for `svg`, the background is transparent.",
      "hideLogo": "Whether to hide the logo in the QR code. Can only be used with a paid plan on Dub.",
      "margin": "The size of the margin around the QR code. Defaults to 2 if not provided.",
      "includeMargin": "DEPRECATED: Margin is included by default. Use the `margin` prop to customize the margin size.",
      "format": "The format of the QR code. Defaults to `png` if not provided."
    }
  },
  "listBountySubmissions": {
    "accessPath": [
      "listBountySubmissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/bounties/{bountyId}/submissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "bountyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "groupId",
      "partnerId",
      "sortBy",
      "sortOrder",
      "page",
      "pageSize"
    ],
    "description": "List submissions for a bounty",
    "parameterDescriptions": {
      "bountyId": "The unique ID of the bounty on Dub. Can be found in the URL of the bounty page, prefixed with `bnty_`.",
      "status": "The status of the submissions to list.",
      "groupId": "The ID of the group to list submissions for.",
      "partnerId": "The ID of the partner to list submissions for.",
      "sortBy": "The field to sort the submissions by.",
      "sortOrder": "The order to sort the submissions by.",
      "page": "The page number for pagination. The first page is `1`.",
      "pageSize": "The number of items per page."
    }
  },
  "approveBountySubmission": {
    "accessPath": [
      "approveBountySubmission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "rewardAmount"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/bounties/{bountyId}/submissions/{submissionId}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "bountyId",
      "submissionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a bounty submission",
    "parameterDescriptions": {
      "bountyId": "The ID of the bounty",
      "submissionId": "The ID of the bounty submission"
    }
  },
  "rejectBountySubmission": {
    "accessPath": [
      "rejectBountySubmission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "rejectionReason",
      "rejectionNote"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/bounties/{bountyId}/submissions/{submissionId}/reject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "bountyId",
      "submissionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reject a bounty submission",
    "parameterDescriptions": {
      "bountyId": "The ID of the bounty",
      "submissionId": "The ID of the bounty submission"
    }
  },
  "listMessages": {
    "accessPath": [
      "listMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "partnerId",
      "tenantId",
      "sourceType",
      "unread",
      "endingBefore",
      "startingAfter",
      "pageSize"
    ],
    "description": "List messages",
    "parameterDescriptions": {
      "partnerId": "Only return messages with this partner.",
      "tenantId": "Only return messages with the partner that has this ID in your system.",
      "sourceType": "Only return messages sent by the partner (`partner`) or by your program (`program`).",
      "unread": "Only return messages that are unread (`true`) or read (`false`) by the recipient. Without `sourceType`, this returns messages from partners.",
      "endingBefore": "If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`.",
      "startingAfter": "If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`.",
      "pageSize": "The number of items per page."
    }
  },
  "createMessage": {
    "accessPath": [
      "createMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "partnerId",
      "tenantId",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a message to a partner"
  }
} satisfies ToolRuntimeMetadataMap;
