import type { CountOrganizationResponse, CountResponse, CurrentUserResponse, GroupResponse, GroupsCountObject, GroupsResponse, JobStatusResponse, MacroApplyTicketResponse, MacroInput, MacroObject, MacroResponse, MacrosResponse, OrganizationCreateInput, OrganizationResponse, OrganizationUpdateInput, OrganizationsResponse, SearchResponse, TagsByObjectIdResponse, TicketAuditsResponseNoneCursor, TicketCommentsResponse, TicketFieldsResponse, TicketMetricsByTicketMetricIdResponse, TicketObject, TicketResponse, TicketUpdateResponse, TicketsResponse, TicketsUpdateRequest, UserBrandSeparationInput, UserInput, UserResponse, UserUpdateInput, UsersResponse, ViewInput, ViewResponse, ViewUpdateInput, ViewsCountResponse, ViewsResponse } from "./schemas.js";

export type ZendeskClient = {
  /**
   * #### Pagination  * Cursor pagination (recommended) * Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Admins * Agents 
   */
  listGroups: (input: {
    /** Whether to exclude deleted entities */
    exclude_deleted?: boolean;
    /** Sideloads to include in the response. Accepts a comma-separated list of values.  */
    include?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
  }) => Promise<GroupsResponse>;

  /**
   * #### Allowed For  * Admins * Agents assigned to a custom role with permissions to manage groups (Enterprise only) 
   */
  createGroup: (input: {
    group: { description?: string; is_public?: boolean; name: string };
  }) => Promise<GroupResponse>;

  /**
   * #### Allowed For  * Admins * Agents 
   */
  showGroupById: (input: {
    /** The ID of the group */
    group_id: number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values.  */
    include?: string;
  }) => Promise<GroupResponse>;

  /**
   * #### Allowed For  * Admins 
   */
  updateGroup: (input: {
    group: { description?: string; is_public?: boolean; name?: string };
    /** The ID of the group */
    group_id: number;
  }) => Promise<GroupResponse>;

  /**
   * #### Allowed For  * Admins * Agents assigned to a custom role with permissions to manage groups (Enterprise only) 
   */
  deleteGroup: (input: {
    /** The ID of the group */
    group_id: number;
  }) => Promise<undefined>;

  /**
   * Returns an approximate count of groups. If the count exceeds 100,000, it is updated every 24 hours.  The `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.  **Note**: When the count exceeds 100,000, `refreshed_at` may occasionally be null. This indicates that the count is being updated in the background, and the `value` property of the `count` object is limited to 100,000 until the update is complete.  #### Allowed For  * Admins * Agents 
   */
  countGroups: () => Promise<GroupsCountObject>;

  /**
   * Lists all shared and personal macros available to the current user. For admins, the API returns all macros for the account, including the personal macros of agents and other admins.  #### Pagination  - Cursor pagination (recommended) - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For * Agents 
   */
  listMacros: (input: {
    /** A sideload to include in the response. See [Sideloads](#sideloads-2) */
    include?: string;
    /** Filter macros by access. Possible values are "personal", "agents", "shared", or "account". The "agents" value returns all personal macros for the account's agents and is only available to admins. */
    access?: string;
    /** Filter by active macros if true or inactive macros if false */
    active?: boolean;
    /** Filter macros by category */
    category?: number;
    /** Filter macros by group */
    group_id?: number;
    /** If true, returns only macros that can be applied to tickets. If false, returns all macros the current user can manage. Default is false */
    only_viewable?: boolean;
    /** Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", "usage_7d", or "usage_30d". Defaults to alphabetical */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
    /** Sort order for cursor pagination. Possible values are "alphabetical", "position", "created_at", or "updated_at". Prefix with a dash (`-`) for descending order. Example: "-updated_at". Usage-based sorts (`sort_by=usage_*`) are not supported with cursor pagination.  */
    sort?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
  }) => Promise<MacrosResponse>;

  /**
   * #### Allowed For * Agents 
   */
  createMacro: (input: {
    macro?: MacroInput;
  }) => Promise<{ macro?: MacroObject }>;

  /**
   * #### Allowed For * Agents 
   */
  showMacro: (input: {
    /** The ID of the macro */
    macro_id: number;
  }) => Promise<MacroResponse>;

  /**
   * #### Allowed For * Agents 
   */
  updateMacro: (input: {
    macro?: MacroInput;
    /** The ID of the macro */
    macro_id: number;
  }) => Promise<{ macro?: MacroObject }>;

  /**
   * #### Allowed For * Agents, with restrictions applying on certain actions 
   */
  deleteMacro: (input: {
    /** The ID of the macro */
    macro_id: number;
  }) => Promise<undefined>;

  /**
   * Returns the changes the macro would make to a ticket. It doesn't actually change a ticket. You can use the response data in a subsequent API call to the [Tickets](/api-reference/ticketing/tickets/tickets/) endpoint to update the ticket.  The response includes only the ticket fields that would be changed by the macro. To get the full ticket object after the macro is applied, see [Show Ticket After Changes](#show-ticket-after-changes).  #### Allowed For * Agents 
   */
  showChangesToTicket: (input: {
    /** The ID of the macro */
    macro_id: number;
    /** If true, normalizes the newline formatting of the macro's comment to more closely match the formatting produced by the ticket comment editor */
    normalize_comment?: boolean;
  }) => Promise<MacroApplyTicketResponse>;

  /**
   * Lists all active shared and personal macros available to the current user.  #### Allowed For * Agents 
   */
  listActiveMacros: (input: {
    /** A sideload to include in the response. See [Sideloads](#sideloads-2) */
    include?: string;
    /** Filter macros by access. Possible values are "personal", "agents", "shared", or "account". The "agents" value returns all personal macros for the account's agents and is only available to admins. */
    access?: string;
    /** Filter macros by category */
    category?: number;
    /** Filter macros by group */
    group_id?: number;
    /** Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", "usage_7d", or "usage_30d". Defaults to alphabetical */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Sort order for cursor pagination. Possible values are "alphabetical", "position", "created_at", or "updated_at". Prefix with a dash (`-`) for descending order. Example: "-updated_at".  */
    sort?: string;
  }) => Promise<MacrosResponse>;

  /**
   * #### Pagination  * Offset pagination only  See [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).  #### Allowed For * Agents 
   */
  searchMacro: (input: {
    /** A sideload to include in the response. See [Sideloads](#sideloads-2) */
    include?: string;
    /** Filter macros by access. Possible values are "personal", "agents", "shared", or "account". The "agents" value returns all personal macros for the account's agents and is only available to admins. */
    access?: string;
    /** Filter by active macros if true or inactive macros if false */
    active?: boolean;
    /** Filter macros by category */
    category?: number;
    /** Filter macros by group */
    group_id?: number;
    /** If true, returns only macros that can be applied to tickets. If false, returns all macros the current user can manage. Default is false */
    only_viewable?: boolean;
    /** Possible values are "alphabetical", "created_at", "updated_at", or "position". Defaults to alphabetical */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
    /** Query string used to find macros with matching titles */
    query: string;
  }) => Promise<MacrosResponse>;

  /**
   * #### Pagination  * Cursor pagination (recommended) * Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Agents, with certain restrictions  If the agent has a custom agent role that restricts their access to only users in their own organization, a 403 Forbidden error is returned. See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help. 
   */
  listOrganizations: (input: {
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
  }) => Promise<OrganizationsResponse>;

  /**
   * You must provide a unique `name` for each organization. Normally the system doesn't allow records to be created with identical names. However, a race condition can occur if you make two or more identical POSTs very close to each other, causing the records to have identical organization names.  **Note**: Leading and trailing whitespace in `name` is automatically trimmed before validation. This means that names differing only by whitespace are treated as duplicates. For example, "API Company" and "API Company " are considered the same name.  #### Allowed For  * Admins * Agents assigned to a custom role with permissions to manage organizations (Enterprise only) 
   */
  createOrganization: (input: {
    organization: OrganizationCreateInput;
  }) => Promise<OrganizationResponse>;

  /**
   * #### Allowed For  * Admins * Agents 
   */
  showOrganization: (input: {
    /** The ID of an organization */
    organization_id: number;
    /** Include additional related data. Supported values: `lookup_relationship_fields`.  */
    include?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
  }) => Promise<OrganizationResponse>;

  /**
   * #### Allowed For  * Admins * Agents  Agents with no permissions restrictions can only update "notes" on organizations.  **Note:** Updating an organization's `domain_names` property overwrites all existing `domain_names` values. To prevent this, submit a complete list of `domain_names` for the organization in your request.  #### Example Request  ```js {   "organization": {     "notes": "Something interesting"   } } ``` 
   */
  updateOrganization: (input: {
    organization?: OrganizationUpdateInput;
    /** The ID of an organization */
    organization_id: number;
  }) => Promise<OrganizationResponse>;

  /**
   * #### Allowed For  * Admins * Agents assigned to a custom role with permissions to manage organizations (Enterprise only) 
   */
  deleteOrganization: (input: {
    /** The ID of an organization */
    organization_id: number;
  }) => Promise<undefined>;

  /**
   * Returns a list of tickets for a specific organization.  #### Pagination  - Cursor pagination (recommended) - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  #### Allowed For  * Agents 
   */
  listOrganizationTickets: (input: {
    /** The ID of an organization */
    organization_id: number;
  }) => Promise<TicketsResponse>;

  /**
   * Returns a list of users for a specific organization.  #### Pagination  * Cursor pagination (recommended) * Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Admins, Agents and Light Agents 
   */
  listOrganizationUsers: (input: {
    /** The ID of an organization */
    organization_id: number;
    /** Filters the results by role. Possible values are "end-user", "agent", "admin", or a custom role name  */
    role?: string;
    /** Filters the results by more than one role using the format `role[]={role}&role[]={role}`  */
    "role[]"?: (string)[];
    /** For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request */
    permission_set?: number;
    /** List users by external id. External id has to be unique for each user under the same account. */
    external_id?: string;
    /** The field to sort users by */
    sort_by?: "id" | "name" | "created_at" | "updated_at";
    /** The sort order */
    sort_order?: "asc" | "desc";
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
  }) => Promise<UsersResponse>;

  /**
   * Returns an approximate count of organizations. If the count exceeds 100,000, it is updated every 24 hours.  The `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.  When the count exceeds 100,000, the `refreshed_at` property may occasionally be null. This indicates that the count is being updated in the background and the `value` property of the `count` object is limited to 100,000 until the update is complete.  #### Allowed For  * Agents 
   */
  countOrganizations: (input: {
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
  }) => Promise<CountOrganizationResponse>;

  /**
   * Returns an array of organizations matching the criteria. You may search by an organization's `external_id` or `name`, but not both:  #### Searching by `external_id`  If you set the `external_id` value of an organization to associate it to an external record, you can use it to search for the organization.  For an organization to be returned, its `external_id` must exactly match the value provided (case insensitive).  #### Searching by `name`  For an organization to be returned, its `name` must exactly match the value provided (case insensitive).  #### Allowed For:  * Admins * Agents assigned to a custom role with permissions to add or modify organizations (Enterprise only)  See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help. 
   */
  searchOrganizations: (input: {
    /** The external id of an organization */
    external_id?: number;
    /** The name of an organization */
    name?: string;
  }) => Promise<OrganizationsResponse>;

  /**
   * Accepts a comma-separated list of up to 100 organization ids or external ids.  #### Allowed For  * Admins * Agents 
   */
  showManyOrganizations: (input: {
    /** A list of organization ids */
    ids?: string;
    /** A list of external ids */
    external_ids?: string;
  }) => Promise<OrganizationsResponse>;

  /**
   * Returns the search results. See [Query syntax](#query-syntax) for details on the `query` parameter.  Use the ampersand character (&) to append the `sort_by` or `sort_order` parameters to the URL.  For examples, see [Searching with Zendesk API](/documentation/ticketing/using-the-zendesk-api/searching-with-the-zendesk-api).  This endpoint has its own rate limit. The rate limit counts towards the global API rate limit. See [Limits](#limits).  #### Allowed For  * Agents  #### Pagination  * Offset pagination only  Offset pagination may result in duplicate results when paging. You can also use the [Export Search Results](/api-reference/ticketing/ticket-management/search/#export-search-results) endpoint, which uses cursor-based pagination and doesn't return duplicate results. See [Using cursor pagination](/api-reference/introduction/pagination/#using-cursor-pagination) for more information.   #### Errors JSON Format  Errors are represented as JSON objects which have the following keys:  | Name                  | Type                 | Comment | --------------------- | ---------------------| -------------------- | error                 | string               | The type of error. Examples: "unavailable", "invalid" | description           | string               |  ##### Example Error ```js {   "error": "unavailable",   "description": "Sorry, we could not complete your search query. Please try again in a moment." } ``` 
   */
  search: (input: {
    /** The search query. See [Query basics](#query-basics) above. For details on the query syntax, see the [Zendesk Support search reference](https://support.zendesk.com/hc/en-us/articles/4408886879258) */
    query: string;
    /** One of `updated_at`, `created_at`, `priority`, `status`, or `ticket_type`. Defaults to sorting by relevance */
    sort_by?: string;
    /** One of `asc` or `desc`.  Defaults to `desc` */
    sort_order?: string;
    /** When brand separation is enabled, scopes user results to the specified brand. This parameter applies only when the account has brand separation enabled (`brand_user_separation_eap`). Non-user document types are unaffected.  Accepted values:  * "all" — apply no brand scoping. * 0 — return only account-scoped (brand-less) end users; all agents and admins remain visible. * A numeric brand id — if the brand has user separation enabled, return that   brand's end users plus the agents with membership in that brand and all admins.   If the brand's users are account-scoped, return the account-scoped end users, any end   users still indexed with the brand, and all agents and admins. A brand id that does   not exist on the account matches no users.  Any other value returns 400 Bad Request, whether or not brand separation is enabled.  Omitting `brand_id` applies no brand scoping; this endpoint does not fall back to the account's default brand_id behavior. Use the users search and autocomplete endpoints for that fallback.  The query keyword forms (`query=type:user brand_id:{brand_id}` and `brand:{brand_id}`) continue to work. They match the brand id as indexed on every document type, so agents and admins match only through their brand memberships. When brand separation is enabled and the brand's users are account-scoped, they also match every account-scoped end user, and a negated keyword (`-brand_id:{brand_id}`) excludes those end users too.  */
    brand_id?: "all" | number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. The available sideloads depend on the search result types.  */
    include?: string;
  }) => Promise<SearchResponse>;

  /**
   * Returns a list of all system and custom ticket fields in your account.  For end users, only the ticket fields with visible_in_portal set to true are returned.  Cursor pagination returns a maximum of 100 records per page and fields are returned in the order specified by their id.  If the results are not paginated, every field is returned in the response and fields are returned in the order specified by the position.  You can adjust the position of ticket fields by:  - Using the [Update Ticket Field](/api-reference/ticketing/tickets/ticket_fields/#update-ticket-field) endpoint - Using the [Reorder Ticket Fields](/api-reference/ticketing/tickets/ticket_fields/#reorder-ticket-fields) endpoint - Ticket Fields page in the Admin Center (**Admin Center** > **Manage** > **Ticket** > **Fields** > **Actions** > **Edit order**)  These adjustments determine the order in which fields are displayed in various locations. For accounts without access to multiple ticket forms, the order will also be used to display field values within tickets. However, for accounts with access to multiple ticket forms, the field order on the ticket page is defined within each form.  Consider caching this resource to use with the [Tickets](/api-reference/ticketing/tickets/tickets/#json-format) API.  #### Pagination  - Cursor pagination (recommended) - No pagination  See [Pagination](/api-reference/introduction/pagination/).  #### Sideloads  The following sideloads are supported:  | Name             | Will sideload | ---------------- | ------------- | users            | The user or users that created the ticket field  #### Allowed For  * Anyone 
   */
  listTicketFields: (input: {
    /** Forces the `title_in_portal` property to return a dynamic content variant for the specified locale.  Only accepts [active locale ids](/api-reference/ticketing/account-configuration/locales/#list-locales). Example: `locale="de"`.  */
    locale?: string;
    /** Displays the `creator_user_id` and `creator_app_name` properties. If the ticket field is created  by an app, `creator_app_name` is the name of the app and `creator_user_id` is `-1`. If the ticket field  is not created by an app, `creator_app_name` is null  */
    creator?: boolean;
    /** If true, includes the count of active ticket forms associated with each ticket field in the response.  */
    active_forms_count?: boolean;
    /** If true, returns only system ticket fields.  */
    only_system_fields?: boolean;
    /** If true, includes the `relationship_target_publicly_listable` property on each lookup and multi-lookup field that targets a custom object. The property is true when anonymous users can read the target custom object's records. See [Anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access).  */
    include_anonymous_availability?: boolean;
    /** Cursor-based pagination parameters (JSON:API style).  Supports nested parameters: - `page[size]` - Number of records per page (default varies by endpoint, typically 100) - `page[after]` - Cursor token to fetch records after this position - `page[before]` - Cursor token to fetch records before this position  Example: `?page[size]=50&page[after]=eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9`  */
    page?: { after?: string; before?: string; size?: number };
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
  }) => Promise<TicketFieldsResponse>;

  /**
   * List Tickets
   */
  listTickets: (input: {
    /** Lists tickets by external id. External ids don't have to be unique for each ticket. As a result, the request may return multiple tickets with the same external id. */
    external_id?: string;
    /** Sort by */
    sort_by?: "id" | "subject" | "deleted_at" | "created_at" | "updated_at" | "status" | "requester" | "requester.name" | "group" | "assignee" | "assignee.name";
    /** Sort order. Defaults to "asc" */
    sort_order?: "asc" | "desc";
    /** Lists tickets by support type. Possible values are "all", "agent", or "ai_agent". Defaults to "agent"  */
    support_type_scope?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
  }) => Promise<TicketsResponse>;

  /**
   * Create Ticket
   */
  createTicket: (input: {
    /** System metadata for the request, typically set by internal clients */
    system_metadata?: { [key: string]: unknown };
    ticket: TicketObject;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
  }) => Promise<TicketResponse>;

  /**
   * Returns a number of ticket properties, but doesn't include the full comment thread. The initial comment is available in the ticket's [description property](/api-reference/ticketing/tickets/tickets/#json-format). To retrieve all the ticket's comments, use [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments).  #### Allowed For * Agents
   */
  getTicket: (input: {
    /** The ID of the ticket */
    ticket_id: number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
    /** When true, returns a reduced ticket payload (omits null custom fields). */
    reduced_payload_size?: boolean;
    /** When true, removes duplicate custom field entries from the response. */
    remove_duplicate_fields?: boolean;
  }) => Promise<TicketResponse>;

  /**
   * Update Ticket
   */
  updateTicket: (input: {
    /** System metadata for the request, typically set by internal clients */
    system_metadata?: { [key: string]: unknown };
    ticket?: TicketObject;
    /** The ID of the ticket */
    ticket_id: number;
    [key: string]: unknown;
  }) => Promise<TicketUpdateResponse>;

  /**
   * #### Allowed For  * Admins * Agents with permission to delete tickets  Agent delete permissions are set in Support. See [Deleting tickets](https://support.zendesk.com/hc/en-us/articles/4408883872538) in the Support Help Center.  #### Ticket deletion rate limit  You can delete 400 tickets every 1 minute using this endpoint. The rate limiting mechanism behaves as described in [Rate limits](/api-reference/introduction/rate-limits/) in the API introduction. Zendesk recommends that you obey the Retry-After header values. To delete many tickets, you may use [Bulk Delete Tickets](/api-reference/ticketing/tickets/tickets/#bulk-delete-tickets).
   */
  deleteTicket: (input: {
    /** The ID of the ticket */
    ticket_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the audits for a specified ticket.  #### Pagination  - Cursor pagination (recommended) - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  **Note**: Audits for [Archived Tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) do not support pagination for this endpoint.  #### Allowed for  * Agents 
   */
  listAuditsForTicket: (input: {
    /** The ID of the ticket */
    ticket_id: number;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** A comma-separated list of sideloads to include in the response.  */
    include?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
    /** Filter audit events by type. Use the format `filter_events[]=Type1&filter_events[]=Type2`. */
    filter_events?: (string)[];
    /** Sort order. Defaults to "asc" */
    sort_order?: "asc" | "desc";
  }) => Promise<TicketAuditsResponseNoneCursor>;

  /**
   * Returns the comments added to the ticket.  Each comment may include a `content_url` for an attachment or a `recording_url` for a voice comment that points to a file that may be hosted externally. For security reasons, take care not to inadvertently send Zendesk authentication credentials to third parties when attempting to access these files. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/).  #### Pagination  - Cursor pagination (recommended) - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Sorting  By default, comments are sorted by creation date in ascending order.  When using cursor pagination, use the following parameter to change the sort order:  | Name   | Type   | Required | Comments | ------ | ------ | -------- | -------- | `sort` | string | no       | Possible values are "created_at" (ascending order) or "-created_at" (descending order)  When using offset pagination, use the following parameters to change the sort order:  | Name         | Type   | Required | Comments | ------------ | ------ | -------- | -------- | `sort_order` | string | no       | One of `asc`, `desc`. Defaults to `asc`  #### Allowed For  * Agents 
   */
  listTicketComments: (input: {
    /** The ID of the ticket */
    ticket_id: number;
    /** Default is false. When true, inline images are also listed as attachments in the response */
    include_inline_images?: boolean;
    /** Accepts "users". Use this parameter to list email CCs by side-loading users. Example: `?include=users`. **Note**: If the comment source is email, a deleted user will be represented as the CCd email address. If the comment source is anything else, a deleted user will be represented as the user name. */
    include?: string;
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Sort order. Defaults to "asc" */
    sort_order?: "asc" | "desc";
    /** Cursor pagination sort value. Use `created_at` for ascending order or `-created_at` for descending order */
    sort?: "created_at" | "-created_at";
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
  }) => Promise<TicketCommentsResponse>;

  /**
   * Returns the metrics for a specific ticket.  #### Allowed For  * Agents 
   */
  showTicketMetricsByTicket: (input: {
    /** The ID of the ticket */
    ticket_id: number;
  }) => Promise<TicketMetricsByTicketMetricIdResponse>;

  /**
   * #### Allowed For  * Agents 
   */
  listResourceTags: (input: {
    /** The ID of the ticket */
    ticket_id: number;
  }) => Promise<TagsByObjectIdResponse>;

  /**
   * #### Allowed For  * Agents 
   */
  setTagsTicket: (input: {
    /** An array of tag strings, or a single string. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters, downcased and de-duplicated. **`null` is destructive**: it replaces the stored tags with nothing, clearing every tag. An empty array, an empty string and omitting the property entirely all do the same. Clearing every tag is the only thing `null` can mean here  */
    tags?: (string)[] | null | string;
    /** The ID of the ticket */
    ticket_id: number;
  }) => Promise<TagsByObjectIdResponse>;

  /**
   * You can also add tags to multiple tickets with the [Update Many Tickets](/api-reference/ticketing/tickets/tickets/#update-many-tickets) endpoint.  #### Safe Update  If the same ticket is updated by multiple API requests at the same time, some tags could be lost because of ticket update collisions. Include `updated_stamp` and `safe_update` properties in the request body to make a safe update.  For `updated_stamp`, retrieve and specify the ticket's latest `updated_at` timestamp. The tag update only occurs if the `updated_stamp` timestamp matches the ticket's actual `updated_at` timestamp at the time of the request. If the timestamps don't match (in other words, if the ticket was updated since you retrieved the ticket's last `updated_at` timestamp), the request returns a 409 Conflict error.  #### Example  ```js {   "tags": ["customer"],   "updated_stamp":"2019-09-12T21:45:16Z",   "safe_update":"true" } ```  For details, see [Protecting against ticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions).  #### Allowed For  * Agents 
   */
  putTagsTicket: (input: {
    /** Write only. When `true`, protects against ticket update collisions. Requires `updated_stamp`; sending `safe_update` without it returns a `409` on every resource. `false` has the same effect as omitting the property or sending `null`: no collision check is performed. Only affects the outcome for tickets. See [Protecting against ticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)  */
    safe_update?: boolean | null;
    /** The tags to add to the ones already applied. An array of tag strings, or a single string. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters, downcased and de-duplicated. `null`, an empty array, an empty string and omitting the property are all accepted and leave the existing tags unchanged. Unlike the Set Tags operation, nothing here can clear a tag  */
    tags?: (string)[] | null | string;
    /** Write only. The resource's last known `updated_at`. The update is applied only if it still matches, otherwise the request returns a `409`. `null` has the same effect as omitting the property: it is ignored unless `safe_update` is set, in which case the request returns a `409`. Only affects the outcome for tickets. See the `safe_update` property  */
    updated_stamp?: string | null;
    /** Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets */
    via?: { author_zrn?: string | null; channel?: string | null } | null;
    /** The ID of the ticket */
    ticket_id: number;
  }) => Promise<TagsByObjectIdResponse>;

  /**
   * Returns an approximate count of tickets in the account. If the count exceeds 100,000, it is updated every 24 hours.  `ccd` lists tickets that the specified user is cc'd on.  The `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.  **Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null. This indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.  #### Allowed For * Agents
   */
  countTickets: () => Promise<{ count?: { refreshed_at?: string; value?: number } }>;

  /**
   * Accepts an array of up to 100 ticket objects. **Note**: Every ticket created with this endpoint may be affected by your business rules, which can include sending email notifications to your end users. If you are importing historical tickets or creating more than 1000 tickets, consider using the [Ticket Bulk Import](/api-reference/ticketing/tickets/ticket_import/#ticket-bulk-import) endpoint.  This endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information. The example response shows the `job_status` returned by the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint after the job completes. It does not show the immediate response from this endpoint.  #### Allowed For * Agents
   */
  ticketsCreateMany: (input: {
    tickets?: (TicketObject)[];
  }) => Promise<JobStatusResponse>;

  /**
   * Accepts a comma-separated list of ticket ids to return.  This endpoint will return up to 100 tickets records.  #### Allowed For * Agents
   */
  ticketsShowMany: (input: {
    /** Comma-separated list of ticket ids */
    ids: string;
    /** A comma-separated list of sideloads to include.  */
    include?: string;
  }) => Promise<TicketsResponse>;

  /**
   * Accepts an array of up to 100 ticket objects, or a comma-separated list of up to 100 ticket ids.
   */
  ticketsUpdateMany: (input: {
    body: TicketsUpdateRequest;
    /** Comma-separated list of ticket ids */
    ids?: string;
  }) => Promise<JobStatusResponse>;

  /**
   * #### Pagination  * Cursor pagination (recommended) * Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Admins, Agents and Light Agents 
   */
  listUsers: (input: {
    /** Filters the results by role. Possible values are "end-user", "agent", "admin", or a custom role name  */
    role?: string;
    /** Filters the results by more than one role using the format `role[]={role}&role[]={role}`  */
    "role[]"?: (string)[];
    /** For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request */
    permission_set?: number;
    /** List users by external id. External id has to be unique for each user under the same account. */
    external_id?: string;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Field to sort results by. Prefix with `-` for descending order.  When used with cursor pagination, this determines the cursor ordering.  Example: `?sort=name` or `?sort=-created_at`  */
    sort?: string;
    /** When true, includes `has_more` indicator in the cursor pagination response meta.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_boundary_indicators?: boolean;
    /** When true, includes cursor values for each item in the cursor pagination response.  Only valid with cursor pagination (page[size], page[after], page[before]).  */
    include_item_cursors?: boolean;
    /** When brand separation is enabled, scopes the listing to users belonging to the specified brand. Only applicable when the account has brand separation enabled.  Accepted values:  * "all" — return all users across all brands (no brand filtering applied). * 0 — return only account-scoped (brand-less) end users plus all agents and admins. * A numeric brand id — if the brand has user separation enabled, return   end users belonging to that brand plus the agents with membership in   that brand and all admins. If the brand does not have user separation   enabled, the request falls back to account scope (0).  If `brand_id` is omitted, the account's `brand_user_separation_scope_query_default` [brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands) decides the scope. If it's set to `"error"`, the request is rejected with `400 Bad Request`. Agent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved scope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.  */
    brand_id?: "all" | number;
  }) => Promise<UsersResponse>;

  /**
   * Create User
   */
  createUser: (input: {
    user: UserInput;
  }) => Promise<UserResponse>;

  /**
   * #### Allowed For  * Agents 
   */
  getUser: (input: {
    /** The id of the user */
    user_id: number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
  }) => Promise<UserResponse>;

  /**
   * Updates a user. 
   */
  updateUser: (input: {
    user: UserUpdateInput & { separation?: UserBrandSeparationInput | { scope: "account" }; [key: string]: unknown };
    /** The id of the user */
    user_id: number;
  }) => Promise<UserResponse>;

  /**
   * Deletes the user and associated records from the account.  **Warning**:  * Deleted users are not recoverable. * Both agents and administrators can soft delete users in the agent interface in Zendesk Support. Agents with permission can delete end users, while administrators can delete all users except the account owner.  To comply with GDPR, a further step is needed. See [Permanently Delete User](/api-reference/ticketing/users/users/#permanently-delete-user).  #### Allowed For  * Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members 
   */
  deleteUser: (input: {
    /** The id of the user */
    user_id: number;
  }) => Promise<UserResponse>;

  /**
   * List User Requested Tickets
   */
  listUserRequestedTickets: (input: {
    /** The id of the user */
    user_id: number;
    /** Sort by */
    sort_by?: "id" | "subject" | "deleted_at" | "created_at" | "updated_at" | "status" | "requester" | "requester.name" | "group" | "assignee" | "assignee.name";
    /** Sort order. Defaults to "asc" */
    sort_order?: "asc" | "desc";
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
    /** If true, excludes archived tickets from the results.  */
    exclude_archived?: boolean;
    /** If true, excludes the total count from the results.  */
    exclude_count?: boolean;
  }) => Promise<TicketsResponse>;

  /**
   * Returns an approximate count of users. If the count exceeds 100,000, it is updated every 24 hours.  The response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.  **Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null. This indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.  #### Allowed For  * Admins, Agents and Light Agents 
   */
  countUsers: (input: {
    /** Filters the results by role. Possible values are "end-user", "agent", "admin", or a custom role name  */
    role?: string;
    /** Filters the results by more than one role using the format `role[]={role}&role[]={role}`  */
    "role[]"?: (string)[];
    /** For custom roles which is available on the Enterprise plan and above. You can only filter by one role ID per request */
    permission_set?: number;
    /** When brand separation is enabled, scopes the count to users belonging to the specified brand. Only applicable when the account has brand separation enabled.  Accepted values:  * "all" — count all users across all brands (no brand filtering applied). * 0 — count only account-scoped (brand-less) end users plus all agents and admins. * A numeric brand id — if the brand has user separation enabled, count   end users belonging to that brand plus the agents with membership in   that brand and all admins. If the brand does not have user separation   enabled, the request falls back to account scope (0).  If `brand_id` is omitted, the account's `brand_user_separation_scope_query_default` [brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands) decides the scope. If it's set to `"error"`, the request is rejected with `400 Bad Request`. Agent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved scope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.  */
    brand_id?: "all" | number;
  }) => Promise<CountResponse>;

  /**
   * Creates a user if the user does not already exist, or updates an existing user identified by e-mail address or external ID.  If you don't specify a role parameter, the new user is assigned the role of end user.  If you need to create users without sending out a verification email, include a `"skip_verify_email": true` property in the body.  #### External ID Case Sensitivity  When providing an external id to identify an existing user to update, the search for the user record is not case sensitive.  However, if an existing user is found, the system will update the user's external id to match the case of the external id used to find the user.  #### Response Status Code  - If the user already exists in Zendesk, a successful request returns a 200 OK status code. - If the user does not exist in Zendesk and is created, the request returns a 201 Created status code. - In both cases, the API responds with a JSON body containing the full user object, which includes the user's id and the fully-resolved URL to the user resource.  Example response: ```json {   "user": {     "id": 8929981612030,     "url": "https://{subdomain}.zendesk.com/api/v2/users/8929981612030",   ...   } } ```  #### Allowed For  * Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members 
   */
  createOrUpdateUser: (input: {
    user: UserInput;
  }) => Promise<UserResponse>;

  /**
   * The endpoint returns [user information](/api-reference/ticketing/users/users/) and an `authenticity_token`.  #### Allowed For  * Anonymous users  #### Authenticity Token  Zendesk API calls made by end users from a Zendesk help center must include `authenticity_token` in the `X-CSRF-Token` HTTP header. This helps prevent [cross-site request forgery (CSRF)](https://en.wikipedia.org/wiki/Cross-site_request_forgery) attacks.  For an example using an authenticity token, see the AJAX request in the [Upgrading from Templating API v1](https://developer.zendesk.com/documentation/help_center/help-center-templates/v1#jquery) documentation. 
   */
  showCurrentUser: (input: {
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
  }) => Promise<CurrentUserResponse>;

  /**
   * Returns an array of users who meet the search criteria.  Returns up to 100 records per page to a maximum of 10,000 records per query. See [Using offset pagination](/api-reference/introduction/pagination/#using-offset-pagination).  #### Pagination  * Offset pagination only  See [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).  #### Allowed For  * Agents 
   */
  searchUsers: (input: {
    /** Page number for offset-based pagination (non-negative integer). */
    page?: number;
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
    /** The `query` parameter supports the Zendesk search syntax for more advanced user searches. It can specify a partial or full value of any user property, including name, email address, notes, or phone. Example: `query="jdoe"`. See the [Search API](/api-reference/ticketing/ticket-management/search/).  */
    query?: string;
    /** The `external_id` parameter does not support the search syntax. It only accepts ids.  */
    external_id?: string;
    /** When brand separation is enabled, scopes the search to users belonging to the specified brand. Only applicable when the account has brand separation enabled.  Accepted values:  * "all" — search all users across all brands (no brand filtering applied). * 0 — restrict the search to account-scoped (brand-less) users only. * A numeric brand id — if the brand has user separation enabled, search   returns end users belonging to that brand plus the agents with membership   in that brand and all admins. If the brand does not have user separation   enabled, the request falls back to account scope (0).  If `brand_id` is omitted, the account's `brand_user_separation_scope_query_default` [brand setting](/api-reference/ticketing/account-configuration/account_settings/#brands) decides the scope. If it's set to `"error"`, the request is rejected with `400 Bad Request`. Agent Workspace, other signed-in Zendesk sessions and internal Zendesk requests always use `all`. The resolved scope is returned in the `X-Zendesk-Brand-Id-Scope-Resolved` response header.  */
    brand_id?: "all" | number;
    /** A comma-separated list of sideloads to include in the response.  */
    include?: string;
  }) => Promise<UsersResponse>;

  /**
   * Accepts a comma-separated list of up to 100 user ids or external ids.  #### Allowed For:  * Agents 
   */
  showManyUsers: (input: {
    /** Accepts a comma-separated list of up to 100 user ids.  */
    ids?: string;
    /** Accepts a comma-separated list of up to 100 external ids.  */
    external_ids?: string;
    /** If true, returns inactive or deleted users.  */
    include_deleted?: boolean;
    /** When brand separation is enabled and `external_ids` is provided, scopes the lookup to users belonging to the specified brand. Only applicable when the account has brand separation enabled. Omitting `brand_id` always uses account scope (0), regardless of account or Agent Workspace defaults.  Accepted values when used with `external_ids`:  * 0 — restrict the lookup to account-scoped (brand-less) users only. * A numeric brand id — if the brand has user separation enabled, return   only users belonging to that brand; account-scoped agents and admins   are excluded. If the brand does not have user separation enabled, the   request resolves to account scope (0), including account-scoped agents   and end users. * "all" — invalid for `show_many` lookups.  When `ids` is provided instead of `external_ids`, numeric brand scopes are accepted but filtering is not applied because user IDs are globally unique. `brand_id=all` is rejected consistently with the other many-user endpoints.  */
    brand_id?: number;
    /** Sideloads to include in the response. Accepts a comma-separated list of values. See [Sideloading](/documentation/api-basics/working-with-data/side_loading/#supported-endpoints).  */
    include?: string;
  }) => Promise<UsersResponse>;

  /**
   * Lists shared and personal views available to the current user.  #### Sideloads  The following sideloads are supported:  | Name             | Will sideload | ---------------- | ------------- | app_installation | The app installation that requires each view, if present | permissions      | The permissions for each view  #### Pagination  - Cursor pagination (recommended) - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Agents 
   */
  listViews: (input: {
    /** Only views with given access. May be "personal", "shared", or "account" */
    access?: string;
    /** Only active views if true, inactive views if false */
    active?: boolean;
    /** Only views belonging to given group */
    group_id?: number;
    /** The sort parameter used with cursor pagination. Defaults to "created_at". Prefix with '-' for descending order */
    sort?: string;
    /** The sort_by parameter used with offset pagination. Possible values are "alphabetical", "created_at", or "updated_at". Defaults to "position" */
    sort_by?: string;
    /** The sort_order parameter used with offset pagination. One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
    /** Pagination parameter. Supports both traditional offset and cursor-based pagination:  - Traditional: `?page=2` (integer page number) - Cursor: `?page[size]=50&page[after]=cursor` (deepObject with size, after, before)  These are mutually exclusive - use one format or the other, not both.  */
    page?: number | { after?: string; before?: string; size?: number };
    /** Number of records to return per page.  Note: Default and maximum values vary by endpoint. Check endpoint-specific documentation for limits.  */
    per_page?: number;
  }) => Promise<ViewsResponse>;

  /**
   * #### Allowed For  * Agents  #### JSON Format  The JSON format consists of one property, a `view` object that lists the values to set when the view is created.  **Note**: The request must include at least one condition in the `all` array that checks one of the following fields: `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.  | Name        | Description | ----------- | ----------- | title       | Required. The title of the view | all         | Required. An array of one or more conditions. A ticket must meet all of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) | any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) | description | The description of the view | active      | Allowed values are true or false. Determines if the view is displayed or not | output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description", "priority"]}`. See [View columns](#view-columns) | restriction | An object that describes who can access the view. To give all agents access to the view, omit this property  The `restriction` object has the following properties.  | Name | Comment | ---- | ------- | type | Allowed values are "Group" or "User" | id   | The numeric ID of a single group or user | ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`  If `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.  #### Example Request Body  ```js {   "view": {     "title": "Kelly's tickets",     "raw_title": "{{dc.tickets_assigned_to_kelly}}",     "description": "Tickets that are assigned to Kelly",     "active": true,     "restriction": {       "type": "User",       "id": "213977756"     },     "all": [       {         "field": "status",         "operator": "less_than",         "value": "solved"       },       {         "field": "group_id",         "operator": "is",         "value": "24000932"       },       {         "field": "custom_fields_360011872073",         "operator": "is",         "value": "Canada"       },       ...     ],     "output": {       "columns": ["status", "requester", "assignee"],       "group_by": "assignee",       "group_order": "desc",       "sort_by": "status",       "sort_order": "desc"     }   } } ```  #### View columns  The `output` request parameter lets you specify what columns to include in the view in the agent interface. Example: `"output": {"columns": ["status", "description", "priority"]}`. The following table lists possible columns for views in the agent UI and the corresponding values in the `columns` array.  For custom fields, specify the id of the custom field in the `columns` array.  You can specify a total of 10 columns to a view.  | View column title in UI     | Value                | |---------------------------- | -------------------- | | Assigned                    | `assigned`           | | Assignee                    | `assignee`           | | Due Date                    | `due_date`           | | Group                       | `group`              | | ID                          | `nice_id`            | | Updated                     | `updated`            | | Assignee updated            | `updated_assignee`   | | Requester updated           | `updated_requester`  | | Updater                     | `updated_by_type`    | | Organization                | `organization`       | | Priority                    | `priority`           | | Requested                   | `created`            | | Requester                   | `requester`          | | Requester language          | `locale_id`          | | Satisfaction                | `satisfaction_score` | | Solved                      | `solved`             | | Status category             | `status`             | | Subject                     | `description`        | | Submitter                   | `submitter`          | | Ticket form                 | `ticket_form`        | | Type                        | `type`               | | Brand                       | `brand`              | | Ticket status               | `custom_status_id`   |  #### View sorting  You can group and sort items in the view by adding items to the `output` parameter:  | Attribute                   | Description |-----------------------------| ----------- | `group_by`, `sort_by`       | Sort or group the tickets by a column in the [View columns](#view-columns) table. The `description`, `submitter` and `custom_status_id` columns are not supported | `group_order`, `sort_order` | Either "asc" or "desc" 
   */
  createView: (input: {
    view: ViewInput;
  }) => Promise<ViewResponse>;

  /**
   * In addition to numeric IDs, the `view_id` path parameter accepts the string aliases `"incoming"`, `"my"`, and `"my_groups"` to retrieve the corresponding built-in views.  #### Allowed For  * Agents 
   */
  showView: (input: {
    /** The ID of the view, or one of the string aliases `"incoming"`, `"my"`, or `"my_groups"`. */
    view_id: number | "incoming" | "my" | "my_groups";
    /** A comma-separated list of sideloads to include in the response.  */
    include?: string;
  }) => Promise<ViewResponse>;

  /**
   * #### Allowed For  * Agents  #### JSON Format   The PUT request takes one property, a `view` object that lists the values to update. All properties are optional.  **Note**: Updating a condition updates the containing array, clearing the other conditions. Include all your conditions when updating any condition.  | Name        | Description | ----------- | ----------- | title       | The title of the view | all         | An array of one or more conditions. A ticket must meet all the conditions to be included in the view. The PUT request replaces all existing conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) | any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. At least one `all` condition must be defined with the `any` conditions. The PUT request replaces all existing `any` conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) | active      | Allowed values are true or false. Determines if the view is displayed or not | output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description," "priority"]}`. See [View columns](#view-columns) | restriction | An object that describes who can access the view. To give all agents access to the view, omit this property  The `restriction` object has the following properties.  | Name | Comment | ---- | ------- | type | Allowed values are "Group" or "User" | id   | The numeric ID of a single group or user | ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`  If `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.  You can also update how items are sorted and grouped. See [View sorting](#view-sorting) in Create View.  #### Example Request Body  ```js {   "view": {     "title": "Code red tickets",     "restriction": {       "type": "Group",       "ids": [10052, 10057, 10062, 10002]     },     "all": [       {         "field": "priority",         "operator": "is",         "value": "urgent"       }     ],     "output": {       "columns": ["status", "requester", "assignee", "updated"]     }   } } ``` 
   */
  updateView: (input: {
    view: ViewUpdateInput;
    /** The ID of the view, or one of the string aliases `"incoming"`, `"my"`, or `"my_groups"`. */
    view_id: number | "incoming" | "my" | "my_groups";
  }) => Promise<ViewResponse>;

  /**
   * #### Allowed For * Agents 
   */
  deleteView: (input: {
    /** The ID of the view, or one of the string aliases `"incoming"`, `"my"`, or `"my_groups"`. */
    view_id: number | "incoming" | "my" | "my_groups";
  }) => Promise<undefined>;

  /**
   * #### Allowed For  * Agents  #### Pagination * Cursor pagination (recommended) * Offset pagination  See [Pagination](/api-reference/introduction/pagination/). 
   */
  listTicketsFromView: (input: {
    /** The ID of the view, or one of the string aliases `"incoming"`, `"my"`, or `"my_groups"`. */
    view_id: number | "incoming" | "my" | "my_groups";
    /** Sort or group the tickets by a column in the [View columns](#view-columns) table. The `subject` and `submitter` columns are not supported */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
  }) => Promise<TicketsResponse>;

  /**
   * Lists active shared and personal views available to the current user.  #### Sideloads  The following sideloads are supported:  | Name             | Will sideload | ---------------- | ------------- | app_installation | The app installation that requires each view, if present | permissions      | The permissions for each view  #### Pagination  - Offset pagination  See [Pagination](/api-reference/introduction/pagination/).  Returns a maximum of 100 records per page.  #### Allowed For  * Agents 
   */
  listActiveViews: (input: {
    /** Only views with given access. May be "personal", "shared", or "account" */
    access?: string;
    /** Only views belonging to given group */
    group_id?: number;
    /** Possible values are "alphabetical", "created_at", or "updated_at". Defaults to "position" */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
  }) => Promise<ViewsResponse>;

  /**
   * Returns an approximate count of shared and personal views available to the current user. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.  The `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.  **Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null. This indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.  #### Allowed For * Agents
   */
  countViews: () => Promise<ViewsCountResponse>;

  /**
   * #### Pagination  * Offset pagination only  See [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).  #### Allowed For  * Agents  #### Sideloads  The following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).  | Name             | Will sideload | ---------------- | ------------- | app_installation | The app installation that requires each view, if present | permissions      | The permissions for each view 
   */
  searchViews: (input: {
    /** Query string used to find all views with matching title */
    query: string;
    /** Filter views by access. May be "personal", "shared", or "account" */
    access?: string;
    /** Filter by active views if true or inactive views if false */
    active?: boolean;
    /** Filter views by group */
    group_id?: number;
    /** Possible values are "alphabetical", "created_at", "updated_at", and "position". If unspecified, the views are sorted by relevance */
    sort_by?: string;
    /** One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others */
    sort_order?: string;
    /** A sideload to include in the response. See [Sideloads](#sideloads-3) */
    include?: string;
  }) => Promise<ViewsResponse>;

  /**
   * #### Allowed For  * Agents  #### Sideloads  The following sideloads are supported:  | Name             | Will sideload | ---------------- | ------------- | app_installation | The app installation that requires each view, if present | permissions      | The permissions for each view 
   */
  listViewsById: (input: {
    /** List of view's ids separated by commas. */
    ids: string;
    /** Only active views if true, inactive views if false */
    active?: boolean;
  }) => Promise<ViewsResponse>;
};

export * from "./schemas.js";
