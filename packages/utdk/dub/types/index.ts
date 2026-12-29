import type { AnalyticsBrowsers, AnalyticsCities, AnalyticsContinents, AnalyticsCount, AnalyticsCountries, AnalyticsDevices, AnalyticsEventNames, AnalyticsOs, AnalyticsRefererUrls, AnalyticsReferers, AnalyticsRegions, AnalyticsTimeseries, AnalyticsTopLinks, AnalyticsTopUrls, AnalyticsTriggers, DiscountCodeSchema, DomainSchema, FolderSchema, LinkErrorSchema, LinkGeoTargeting, LinkSchema, LinkTagSchemaOutput, NetworkPartner, PartnerAnalyticsCount, PartnerAnalyticsTimeseries, PartnerAnalyticsTopLinks } from "./schemas.js";

export type DubClient = {
  /**
   * Retrieve a paginated list of links for the authenticated workspace.
   */
  getLinks: (input: {
    /** The domain to filter the links by. E.g. `ac.me`. If not provided, all links for the workspace will be returned. */
    domain?: string;
    /** Deprecated: Use `tagIds` instead. The tag ID to filter the links by. */
    tagId?: string;
    /** The tag IDs to filter the links by. */
    tagIds?: string | (string)[];
    /** The unique name of the tags assigned to the short link (case insensitive). */
    tagNames?: string | (string)[];
    /** The folder ID to filter the links by. */
    folderId?: string;
    /** The search term to filter the links by. The search term will be matched against the short link slug and the destination url. */
    search?: string;
    /** The user ID to filter the links by. */
    userId?: string;
    /** The ID of the tenant that created the link inside your system. If set, will only return links for the specified tenant. */
    tenantId?: string;
    /** Whether to include archived links in the response. Defaults to `false` if not provided. */
    showArchived?: boolean;
    /** DEPRECATED. Filter for links that have at least one tag assigned to them. */
    withTags?: boolean;
    /** If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`. */
    endingBefore?: string;
    /** If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`. */
    startingAfter?: string;
    /** DEPRECATED. Use `startingAfter` instead. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(LinkSchema)[]>;

  /**
   * Create a link for the authenticated workspace.
   */
  createLink: (input: {
    /** The destination URL of the short link. */
    url: string;
    /** The domain of the short link (without protocol). If not provided, the primary domain for the workspace will be used (or `dub.sh` if the workspace has no domains). */
    domain?: string;
    /** The short link slug. If not provided, a random 7-character slug will be generated. */
    key?: string;
    /** The length of the short link slug. Defaults to 7 if not provided. When used with `prefix`, the total length of the key will be `prefix.length + keyLength`. */
    keyLength?: number;
    /** The ID of the link in your database. If set, it can be used to identify the link in future API requests (must be prefixed with 'ext_' when passed as a query parameter). This key is unique across your workspace. Pass `null` or an empty string to remove it. */
    externalId?: string | null;
    /** The ID of the tenant that created the link inside your system. If set, it can be used to fetch all links for a tenant. Pass `null` or an empty string to remove it. */
    tenantId?: string | null;
    /** The ID of the program the short link is associated with. */
    programId?: string | null;
    /** The ID of the partner the short link is associated with. Pass `null` or an empty string to remove the partner. Removing the partner also removes the program association. */
    partnerId?: string | null;
    /** The prefix of the short link slug for randomly-generated keys (e.g. if prefix is `/c/`, generated keys will be in the `/c/:key` format). Will be ignored if `key` is provided. */
    prefix?: string;
    /** Whether to track conversions for the short link. Defaults to `false` if not provided. */
    trackConversion?: boolean;
    /** Whether the short link is archived. Defaults to `false` if not provided. */
    archived?: boolean;
    /** The unique IDs of the tags assigned to the short link. */
    tagIds?: string | (string)[];
    /** The unique name of the tags assigned to the short link (case insensitive). */
    tagNames?: string | (string)[];
    /** The unique ID existing folder to assign the short link to. */
    folderId?: string | null;
    /** The comments for the short link. */
    comments?: string | null;
    /** The date and time when the short link will expire at. */
    expiresAt?: string | null;
    /** The URL to redirect to when the short link has expired. */
    expiredUrl?: string | null;
    /** The password required to access the destination URL of the short link. */
    password?: string | null;
    /** Whether the short link uses Custom Link Previews feature. Defaults to `false` if not provided. */
    proxy?: boolean;
    /** The custom link preview title (og:title). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    title?: string | null;
    /** The custom link preview description (og:description). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    description?: string | null;
    /** The custom link preview image (og:image). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    image?: string | null;
    /** The custom link preview video (og:video). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    video?: string | null;
    /** Whether the short link uses link cloaking. Defaults to `false` if not provided. */
    rewrite?: boolean;
    /** The iOS destination URL for the short link for iOS device targeting. */
    ios?: string | null;
    /** The Android destination URL for the short link for Android device targeting. */
    android?: string | null;
    geo?: LinkGeoTargeting;
    /** Allow search engines to index your short link. Defaults to `false` if not provided. Learn more: https://d.to/noindex */
    doIndex?: boolean;
    /** The UTM source of the short link. If set, this will populate or override the UTM source in the destination URL. */
    utm_source?: string | null;
    /** The UTM medium of the short link. If set, this will populate or override the UTM medium in the destination URL. */
    utm_medium?: string | null;
    /** The UTM campaign of the short link. If set, this will populate or override the UTM campaign in the destination URL. */
    utm_campaign?: string | null;
    /** The UTM term of the short link. If set, this will populate or override the UTM term in the destination URL. */
    utm_term?: string | null;
    /** The UTM content of the short link. If set, this will populate or override the UTM content in the destination URL. */
    utm_content?: string | null;
    /** The referral tag of the short link. If set, this will populate or override the `ref` query parameter in the destination URL. */
    ref?: string | null;
    /** An array of A/B test URLs and the percentage of traffic to send to each URL. */
    testVariants?: ({ url: string; percentage: number })[] | null;
    /** The date and time when the tests started. */
    testStartedAt?: string | null;
    /** The date and time when the tests were or will be completed. */
    testCompletedAt?: string | null;
    /** Deprecated: Use `dashboard` instead. Whether the short link's stats are publicly accessible. Defaults to `false` if not provided. */
    publicStats?: boolean;
    /** Deprecated: Use `tagIds` instead. The unique ID of the tag assigned to the short link. */
    tagId?: string | null;
    /** Deprecated: You can now enable link.clicked webhooks for all links in a workspace or folder without passing this field manually. An array of webhook IDs to trigger when the link is clicked. These webhooks will receive click event data. */
    webhookIds?: (string)[] | null;
  }) => Promise<LinkSchema>;

  /**
   * Retrieve the number of links for the authenticated workspace.
   */
  getLinksCount: (input: {
    /** The domain to filter the links by. E.g. `ac.me`. If not provided, all links for the workspace will be returned. */
    domain?: string;
    /** Deprecated: Use `tagIds` instead. The tag ID to filter the links by. */
    tagId?: string;
    /** The tag IDs to filter the links by. */
    tagIds?: string | (string)[];
    /** The unique name of the tags assigned to the short link (case insensitive). */
    tagNames?: string | (string)[];
    /** The folder ID to filter the links by. */
    folderId?: string;
    /** The search term to filter the links by. The search term will be matched against the short link slug and the destination url. */
    search?: string;
    /** The user ID to filter the links by. */
    userId?: string;
    /** The ID of the tenant that created the link inside your system. If set, will only return links for the specified tenant. */
    tenantId?: string;
    /** Whether to include archived links in the response. Defaults to `false` if not provided. */
    showArchived?: boolean;
    /** DEPRECATED. Filter for links that have at least one tag assigned to them. */
    withTags?: boolean;
    /** The field to group the links by. */
    groupBy?: "domain" | "tagId" | "userId" | "folderId";
  }) => Promise<number>;

  /**
   * Retrieve the info for a link.
   */
  getLinkInfo: (input: {
    /** The domain of the link to retrieve. E.g. for `d.to/github`, the domain is `d.to`. */
    domain?: string;
    /** The key of the link to retrieve. E.g. for `d.to/github`, the key is `github`. */
    key?: string;
    /** The unique ID of the short link. */
    linkId?: string;
    /** This is the ID of the link in the your database. */
    externalId?: string;
  }) => Promise<LinkSchema>;

  /**
   * Update a link for the authenticated workspace. If there's no change, returns it as it is.
   */
  updateLink: (input: {
    /** The destination URL of the short link. */
    url?: string;
    /** The domain of the short link (without protocol). If not provided, the primary domain for the workspace will be used (or `dub.sh` if the workspace has no domains). */
    domain?: string;
    /** The short link slug. If not provided, a random 7-character slug will be generated. */
    key?: string;
    /** The ID of the link in your database. If set, it can be used to identify the link in future API requests (must be prefixed with 'ext_' when passed as a query parameter). This key is unique across your workspace. Pass `null` or an empty string to remove it. */
    externalId?: string | null;
    /** The ID of the tenant that created the link inside your system. If set, it can be used to fetch all links for a tenant. Pass `null` or an empty string to remove it. */
    tenantId?: string | null;
    /** The ID of the program the short link is associated with. */
    programId?: string | null;
    /** The ID of the partner the short link is associated with. Pass `null` or an empty string to remove the partner. Removing the partner also removes the program association. */
    partnerId?: string | null;
    /** Whether to track conversions for the short link. Defaults to `false` if not provided. */
    trackConversion?: boolean;
    /** Whether the short link is archived. Defaults to `false` if not provided. */
    archived?: boolean;
    /** The unique IDs of the tags assigned to the short link. */
    tagIds?: string | (string)[];
    /** The unique name of the tags assigned to the short link (case insensitive). */
    tagNames?: string | (string)[];
    /** The unique ID existing folder to assign the short link to. */
    folderId?: string | null;
    /** The comments for the short link. */
    comments?: string | null;
    /** The date and time when the short link will expire at. */
    expiresAt?: string | null;
    /** The URL to redirect to when the short link has expired. */
    expiredUrl?: string | null;
    /** The password required to access the destination URL of the short link. */
    password?: string | null;
    /** Whether the short link uses Custom Link Previews feature. Defaults to `false` if not provided. */
    proxy?: boolean;
    /** The custom link preview title (og:title). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    title?: string | null;
    /** The custom link preview description (og:description). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    description?: string | null;
    image?: string | string | null;
    /** The custom link preview video (og:video). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    video?: string | null;
    /** Whether the short link uses link cloaking. Defaults to `false` if not provided. */
    rewrite?: boolean;
    /** The iOS destination URL for the short link for iOS device targeting. */
    ios?: string | null;
    /** The Android destination URL for the short link for Android device targeting. */
    android?: string | null;
    geo?: LinkGeoTargeting;
    /** Allow search engines to index your short link. Defaults to `false` if not provided. Learn more: https://d.to/noindex */
    doIndex?: boolean;
    /** The UTM source of the short link. If set, this will populate or override the UTM source in the destination URL. */
    utm_source?: string | null;
    /** The UTM medium of the short link. If set, this will populate or override the UTM medium in the destination URL. */
    utm_medium?: string | null;
    /** The UTM campaign of the short link. If set, this will populate or override the UTM campaign in the destination URL. */
    utm_campaign?: string | null;
    /** The UTM term of the short link. If set, this will populate or override the UTM term in the destination URL. */
    utm_term?: string | null;
    /** The UTM content of the short link. If set, this will populate or override the UTM content in the destination URL. */
    utm_content?: string | null;
    /** The referral tag of the short link. If set, this will populate or override the `ref` query parameter in the destination URL. */
    ref?: string | null;
    /** An array of A/B test URLs and the percentage of traffic to send to each URL. */
    testVariants?: ({ url: string; percentage: number })[] | null;
    /** The date and time when the tests started. */
    testStartedAt?: string | null;
    /** The date and time when the tests were or will be completed. */
    testCompletedAt?: string | null;
    /** Deprecated: Use `dashboard` instead. Whether the short link's stats are publicly accessible. Defaults to `false` if not provided. */
    publicStats?: boolean;
    /** Deprecated: Use `tagIds` instead. The unique ID of the tag assigned to the short link. */
    tagId?: string | null;
    /** Deprecated: You can now enable link.clicked webhooks for all links in a workspace or folder without passing this field manually. An array of webhook IDs to trigger when the link is clicked. These webhooks will receive click event data. */
    webhookIds?: (string)[] | null;
    /** The id of the link to update. You may use either `linkId` (obtained via `/links/info` endpoint) or `externalId` prefixed with `ext_`. */
    linkId: string;
  }) => Promise<LinkSchema>;

  /**
   * Delete a link for the authenticated workspace.
   */
  deleteLink: (input: {
    /** The id of the link to delete. You may use either `linkId` (obtained via `/links/info` endpoint) or `externalId` prefixed with `ext_`. */
    linkId: string;
  }) => Promise<{ id: string }>;

  /**
   * Bulk create up to 100 links for the authenticated workspace.
   */
  bulkCreateLinks: (input: {
    body?: ({ url: string; domain?: string; key?: string; keyLength?: number; externalId?: string | null; tenantId?: string | null; programId?: string | null; partnerId?: string | null; prefix?: string; trackConversion?: boolean; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; folderId?: string | null; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; geo?: LinkGeoTargeting; doIndex?: boolean; utm_source?: string | null; utm_medium?: string | null; utm_campaign?: string | null; utm_term?: string | null; utm_content?: string | null; ref?: string | null; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null; publicStats?: boolean; tagId?: string | null; webhookIds?: (string)[] | null })[];
  }) => Promise<(LinkSchema | LinkErrorSchema)[]>;

  /**
   * Bulk update up to 100 links with the same data for the authenticated workspace.
   */
  bulkUpdateLinks: (input: {
    /** The IDs of the links to update. Takes precedence over `externalIds`. */
    linkIds?: (string)[];
    /** The external IDs of the links to update as stored in your database. */
    externalIds?: (string)[];
    data: { url?: string; tenantId?: string | null; programId?: string | null; partnerId?: string | null; trackConversion?: boolean; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; folderId?: string | null; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; geo?: LinkGeoTargeting; doIndex?: boolean; utm_source?: string | null; utm_medium?: string | null; utm_campaign?: string | null; utm_term?: string | null; utm_content?: string | null; ref?: string | null; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null; publicStats?: boolean; tagId?: string | null; webhookIds?: (string)[] | null };
  }) => Promise<(LinkSchema)[]>;

  /**
   * Bulk delete up to 100 links for the authenticated workspace.
   */
  bulkDeleteLinks: (input: {
    /** Comma-separated list of link IDs to delete. Maximum of 100 IDs. Non-existing IDs will be ignored. */
    linkIds: (string)[];
  }) => Promise<{ deletedCount: number }>;

  /**
   * Upsert a link for the authenticated workspace by its URL. If a link with the same URL already exists, return it (or update it if there are any changes). Otherwise, a new link will be created. If you pass a `partnerId` (or a `programId` with a `tenantId`), a link of that partner is matched first, then a link that has no partner. Links of other partners are not matched. If you pass a `tenantId` without a `programId`, a partner's link is matched only if the link has that `tenantId`, or if the link has no `tenantId` and its partner has it.
   */
  upsertLink: (input: {
    /** The destination URL of the short link. */
    url: string;
    /** The domain of the short link (without protocol). If not provided, the primary domain for the workspace will be used (or `dub.sh` if the workspace has no domains). */
    domain?: string;
    /** The short link slug. If not provided, a random 7-character slug will be generated. */
    key?: string;
    /** The length of the short link slug. Defaults to 7 if not provided. When used with `prefix`, the total length of the key will be `prefix.length + keyLength`. */
    keyLength?: number;
    /** The ID of the link in your database. If set, it can be used to identify the link in future API requests (must be prefixed with 'ext_' when passed as a query parameter). This key is unique across your workspace. Pass `null` or an empty string to remove it. */
    externalId?: string | null;
    /** The ID of the tenant that created the link inside your system. If set, it can be used to fetch all links for a tenant. Pass `null` or an empty string to remove it. */
    tenantId?: string | null;
    /** The ID of the program the short link is associated with. */
    programId?: string | null;
    /** The ID of the partner the short link is associated with. Pass `null` or an empty string to remove the partner. Removing the partner also removes the program association. */
    partnerId?: string | null;
    /** The prefix of the short link slug for randomly-generated keys (e.g. if prefix is `/c/`, generated keys will be in the `/c/:key` format). Will be ignored if `key` is provided. */
    prefix?: string;
    /** Whether to track conversions for the short link. Defaults to `false` if not provided. */
    trackConversion?: boolean;
    /** Whether the short link is archived. Defaults to `false` if not provided. */
    archived?: boolean;
    /** The unique IDs of the tags assigned to the short link. */
    tagIds?: string | (string)[];
    /** The unique name of the tags assigned to the short link (case insensitive). */
    tagNames?: string | (string)[];
    /** The unique ID existing folder to assign the short link to. */
    folderId?: string | null;
    /** The comments for the short link. */
    comments?: string | null;
    /** The date and time when the short link will expire at. */
    expiresAt?: string | null;
    /** The URL to redirect to when the short link has expired. */
    expiredUrl?: string | null;
    /** The password required to access the destination URL of the short link. */
    password?: string | null;
    /** Whether the short link uses Custom Link Previews feature. Defaults to `false` if not provided. */
    proxy?: boolean;
    /** The custom link preview title (og:title). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    title?: string | null;
    /** The custom link preview description (og:description). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    description?: string | null;
    /** The custom link preview image (og:image). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    image?: string | null;
    /** The custom link preview video (og:video). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
    video?: string | null;
    /** Whether the short link uses link cloaking. Defaults to `false` if not provided. */
    rewrite?: boolean;
    /** The iOS destination URL for the short link for iOS device targeting. */
    ios?: string | null;
    /** The Android destination URL for the short link for Android device targeting. */
    android?: string | null;
    geo?: LinkGeoTargeting;
    /** Allow search engines to index your short link. Defaults to `false` if not provided. Learn more: https://d.to/noindex */
    doIndex?: boolean;
    /** The UTM source of the short link. If set, this will populate or override the UTM source in the destination URL. */
    utm_source?: string | null;
    /** The UTM medium of the short link. If set, this will populate or override the UTM medium in the destination URL. */
    utm_medium?: string | null;
    /** The UTM campaign of the short link. If set, this will populate or override the UTM campaign in the destination URL. */
    utm_campaign?: string | null;
    /** The UTM term of the short link. If set, this will populate or override the UTM term in the destination URL. */
    utm_term?: string | null;
    /** The UTM content of the short link. If set, this will populate or override the UTM content in the destination URL. */
    utm_content?: string | null;
    /** The referral tag of the short link. If set, this will populate or override the `ref` query parameter in the destination URL. */
    ref?: string | null;
    /** An array of A/B test URLs and the percentage of traffic to send to each URL. */
    testVariants?: ({ url: string; percentage: number })[] | null;
    /** The date and time when the tests started. */
    testStartedAt?: string | null;
    /** The date and time when the tests were or will be completed. */
    testCompletedAt?: string | null;
    /** Deprecated: Use `dashboard` instead. Whether the short link's stats are publicly accessible. Defaults to `false` if not provided. */
    publicStats?: boolean;
    /** Deprecated: Use `tagIds` instead. The unique ID of the tag assigned to the short link. */
    tagId?: string | null;
    /** Deprecated: You can now enable link.clicked webhooks for all links in a workspace or folder without passing this field manually. An array of webhook IDs to trigger when the link is clicked. These webhooks will receive click event data. */
    webhookIds?: (string)[] | null;
  }) => Promise<LinkSchema>;

  /**
   * Retrieve clicks, leads and sales for the authenticated workspace, as a total, a timeseries or broken down by a dimension such as country or link. Narrow the results with filters such as `linkId`, `domain`, `tagId`, `folderId`, `partnerId` or `customerId`. The response shape depends on the `event` and `groupBy` query parameters.
   */
  retrieveAnalytics: (input: {
    /** The type of event to retrieve analytics for. Defaults to `clicks`. */
    event?: "clicks" | "leads" | "sales" | "composite";
    /** The parameter to group the analytics data points by. Defaults to `count` if undefined. */
    groupBy?: "count" | "timeseries" | "continents" | "regions" | "countries" | "cities" | "devices" | "browsers" | "os" | "trigger" | "triggers" | "event_names" | "referers" | "referer_urls" | "top_folders" | "top_link_tags" | "top_domains" | "top_links" | "top_urls" | "top_base_urls" | "top_partners" | "top_groups" | "top_partner_tags" | "utm_sources" | "utm_mediums" | "utm_campaigns" | "utm_terms" | "utm_contents";
    /** The domain to filter analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `dub.co`, `dub.co,google.com`, `-spam.com`. */
    domain?: string;
    /** The slug of the short link to retrieve analytics for. Must be used along with the corresponding `domain` of the short link to fetch analytics for a specific short link. */
    key?: string;
    /** The unique ID of the link to retrieve analytics for.Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `link_123`, `link_123,link_456`, `-link_789`. */
    linkId?: string;
    /** The ID of the link in the your database. Must be prefixed with 'ext_' when passed as a query parameter. */
    externalId?: string;
    /** The ID of the tenant that created the link inside your system. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tenant_123`, `tenant_123,tenant_456`, `-tenant_789`. */
    tenantId?: string;
    /** The tag ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tag_123`, `tag_123,tag_456`, `-tag_789`. */
    tagId?: string;
    /** The folder ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `folder_123`, `folder_123,folder_456`, `-folder_789`. If not provided, return analytics for all links. */
    folderId?: string;
    /** The partner tag ID(s) to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_123`, `ptag_123,ptag_456`, `-ptag_789`. */
    partnerTagId?: string;
    /** The group ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `grp_123`, `grp_123,grp_456`, `-grp_789`. */
    groupId?: string;
    /** The ID of the partner to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `pn_123`, `pn_123,pn_456`, `-pn_789`. */
    partnerId?: string;
    /** The ID of the customer to retrieve analytics for. */
    customerId?: string;
    /** The interval to retrieve analytics for. If undefined, defaults to 24h. */
    interval?: "24h" | "7d" | "30d" | "90d" | "1y" | "mtd" | "qtd" | "ytd" | "all";
    /** The start date and time when to retrieve analytics from. If set, takes precedence over `interval`. */
    start?: string;
    /** The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`. */
    end?: string;
    /** The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC. */
    timezone?: string;
    /** The country to retrieve analytics for. Must be passed as a 2-letter ISO 3166-1 country code (see https://d.to/geo). Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `US`, `US,BR,FR`, `-US`. */
    country?: string;
    /** The city to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `New York`, `New York,London`, `-New York`. */
    city?: string;
    /** The ISO 3166-2 region code to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NY`, `NY,CA`, `-NY`. */
    region?: string;
    /** The continent to retrieve analytics for. Valid values: AF, AN, AS, EU, NA, OC, SA. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NA`, `NA,EU`, `-AS`. */
    continent?: string;
    /** The device to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Desktop`, `Mobile,Tablet`, `-Mobile`. */
    device?: string;
    /** The browser to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Chrome`, `Chrome,Firefox,Safari`, `-IE`. */
    browser?: string;
    /** The OS to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Windows`, `Mac,Windows,Linux`, `-Windows`. */
    os?: string;
    /** The trigger to retrieve analytics for. Valid values: qr, link, pageview, deeplink, direct. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `qr`, `qr,link`, `-qr`. If undefined, returns all trigger types. */
    trigger?: string;
    /** The conversion event name to retrieve analytics for. Only available for lead and sale events. Supports advanced filtering: single value, multiple values (comma-separated), exclusion (prefix with `-`), or case-insensitive substring match (prefix with `~`, combine with `-` to exclude). Examples: `Sign up`, `Sign up,Purchase`, `-Sign up`, `~deposit`, `-~test`. */
    eventName?: string;
    /** The referer hostname to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google.com`, `google.com,twitter.com`, `-facebook.com`. */
    referer?: string;
    /** The full referer URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://google.com`, `https://google.com,https://twitter.com`, `-https://spam.com`. */
    refererUrl?: string;
    /** The destination URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://example.com`, `https://example.com,https://other.com`, `-https://spam.com`. */
    url?: string;
    /** The UTM source to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google`, `google,twitter`, `-spam`. */
    utm_source?: string;
    /** The UTM medium to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `cpc`, `cpc,social`, `-email`. */
    utm_medium?: string;
    /** The UTM campaign to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `summer_sale`, `summer_sale,winter_sale`, `-old_campaign`. */
    utm_campaign?: string;
    /** The UTM term to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). */
    utm_term?: string;
    /** The UTM content to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). */
    utm_content?: string;
    /** Filter for root domains. If true, filter for domains only. If false, filter for links only. If undefined, return both. */
    root?: boolean;
    /** Filter sales by type: 'new' for first-time purchases, 'recurring' for repeat purchases. If undefined, returns both. */
    saleType?: "new" | "recurring";
    /** Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'` */
    query?: string;
    /** Deprecated: This is automatically inferred from your workspace's defaultProgramId. The ID of the program to retrieve analytics for. */
    programId?: string;
    /** Deprecated: Use `tagId` instead. The tag IDs to retrieve analytics for. */
    tagIds?: string;
    /** Deprecated: Use the `trigger` field instead. Filter for QR code scans. If true, filter for QR codes only. If false, filter for links only. If undefined, return both. */
    qr?: boolean;
  }) => Promise<AnalyticsCount | (AnalyticsTimeseries)[] | (AnalyticsContinents)[] | (AnalyticsCountries)[] | (AnalyticsRegions)[] | (AnalyticsCities)[] | (AnalyticsDevices)[] | (AnalyticsBrowsers)[] | (AnalyticsOs)[] | (AnalyticsTriggers)[] | (AnalyticsEventNames)[] | (AnalyticsReferers)[] | (AnalyticsRefererUrls)[] | (AnalyticsTopLinks)[] | (AnalyticsTopUrls)[]>;

  /**
   * Retrieve a paginated list of events for the authenticated workspace.
   */
  listEvents: (input: {
    /** The type of event to retrieve analytics for. Defaults to 'clicks'. */
    event?: "clicks" | "leads" | "sales";
    /** The domain to filter analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `dub.co`, `dub.co,google.com`, `-spam.com`. */
    domain?: string;
    /** The slug of the short link to retrieve analytics for. Must be used along with the corresponding `domain` of the short link to fetch analytics for a specific short link. */
    key?: string;
    /** The unique ID of the link to retrieve analytics for.Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `link_123`, `link_123,link_456`, `-link_789`. */
    linkId?: string;
    /** The ID of the link in the your database. Must be prefixed with 'ext_' when passed as a query parameter. */
    externalId?: string;
    /** The ID of the tenant that created the link inside your system. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tenant_123`, `tenant_123,tenant_456`, `-tenant_789`. */
    tenantId?: string;
    /** The tag ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `tag_123`, `tag_123,tag_456`, `-tag_789`. */
    tagId?: string;
    /** The folder ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `folder_123`, `folder_123,folder_456`, `-folder_789`. If not provided, return analytics for all links. */
    folderId?: string;
    /** The partner tag ID(s) to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_123`, `ptag_123,ptag_456`, `-ptag_789`. */
    partnerTagId?: string;
    /** The group ID to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `grp_123`, `grp_123,grp_456`, `-grp_789`. */
    groupId?: string;
    /** The ID of the partner to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `pn_123`, `pn_123,pn_456`, `-pn_789`. */
    partnerId?: string;
    /** The ID of the customer to retrieve analytics for. */
    customerId?: string;
    /** The interval to retrieve analytics for. If undefined, defaults to 24h. */
    interval?: "24h" | "7d" | "30d" | "90d" | "1y" | "mtd" | "qtd" | "ytd" | "all";
    /** The start date and time when to retrieve analytics from. If set, takes precedence over `interval`. */
    start?: string;
    /** The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`. */
    end?: string;
    /** The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC. */
    timezone?: string;
    /** The country to retrieve analytics for. Must be passed as a 2-letter ISO 3166-1 country code (see https://d.to/geo). Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `US`, `US,BR,FR`, `-US`. */
    country?: string;
    /** The city to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `New York`, `New York,London`, `-New York`. */
    city?: string;
    /** The ISO 3166-2 region code to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NY`, `NY,CA`, `-NY`. */
    region?: string;
    /** The continent to retrieve analytics for. Valid values: AF, AN, AS, EU, NA, OC, SA. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `NA`, `NA,EU`, `-AS`. */
    continent?: string;
    /** The device to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Desktop`, `Mobile,Tablet`, `-Mobile`. */
    device?: string;
    /** The browser to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Chrome`, `Chrome,Firefox,Safari`, `-IE`. */
    browser?: string;
    /** The OS to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `Windows`, `Mac,Windows,Linux`, `-Windows`. */
    os?: string;
    /** The trigger to retrieve analytics for. Valid values: qr, link, pageview, deeplink, direct. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `qr`, `qr,link`, `-qr`. If undefined, returns all trigger types. */
    trigger?: string;
    /** The conversion event name to retrieve analytics for. Only available for lead and sale events. Supports advanced filtering: single value, multiple values (comma-separated), exclusion (prefix with `-`), or case-insensitive substring match (prefix with `~`, combine with `-` to exclude). Examples: `Sign up`, `Sign up,Purchase`, `-Sign up`, `~deposit`, `-~test`. */
    eventName?: string;
    /** The referer hostname to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google.com`, `google.com,twitter.com`, `-facebook.com`. */
    referer?: string;
    /** The full referer URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://google.com`, `https://google.com,https://twitter.com`, `-https://spam.com`. */
    refererUrl?: string;
    /** The destination URL to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `https://example.com`, `https://example.com,https://other.com`, `-https://spam.com`. */
    url?: string;
    /** The UTM source to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `google`, `google,twitter`, `-spam`. */
    utm_source?: string;
    /** The UTM medium to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `cpc`, `cpc,social`, `-email`. */
    utm_medium?: string;
    /** The UTM campaign to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `summer_sale`, `summer_sale,winter_sale`, `-old_campaign`. */
    utm_campaign?: string;
    /** The UTM term to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). */
    utm_term?: string;
    /** The UTM content to retrieve analytics for. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). */
    utm_content?: string;
    /** Filter for root domains. If true, filter for domains only. If false, filter for links only. If undefined, return both. */
    root?: boolean;
    /** Filter sales by type: 'new' for first-time purchases, 'recurring' for repeat purchases. If undefined, returns both. */
    saleType?: "new" | "recurring";
    /** Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'` */
    query?: string;
    /** Deprecated: This is automatically inferred from your workspace's defaultProgramId. The ID of the program to retrieve analytics for. */
    programId?: string;
    /** Deprecated: Use `tagId` instead. The tag IDs to retrieve analytics for. */
    tagIds?: string;
    /** Deprecated: Use the `trigger` field instead. Filter for QR code scans. If true, filter for QR codes only. If false, filter for links only. If undefined, return both. */
    qr?: boolean;
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    limit?: number;
    /** The sort order. The default is `desc`. */
    sortOrder?: "asc" | "desc";
    /** The field to sort the events by. The default is `timestamp`. */
    sortBy?: "timestamp";
    /** DEPRECATED. Use `sortOrder` instead. */
    order?: "asc" | "desc";
  }) => Promise<({ event: "click"; timestamp: string; click: { id: string; timestamp: string; url: string; country: string; city: string; region: string; continent: string; device: string; browser: string; os: string; ua?: string | null; trigger?: string | null; referer: string; refererUrl: string; qr: boolean; ip: string }; link: { id: string; domain: string; key: string; url: string; trackConversion: boolean; externalId: string | null; tenantId: string | null; programId: string | null; partnerId: string | null; archived: boolean; expiresAt: string | null; expiredUrl: string | null; disabledAt: string | null; password: string | null; proxy: boolean; title: string | null; description: string | null; image: string | null; video: string | null; rewrite: boolean; doIndex: boolean; ios: string | null; android: string | null; geo: { [key: string]: string | undefined } | null; publicStats: boolean; tags: (LinkTagSchemaOutput)[] | null; folderId: string | null; comments: string | null; shortLink: string; qrCode: string; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_term: string | null; utm_content: string | null; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt: string | null; testCompletedAt: string | null; userId: string | null; workspaceId: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number; lastClicked: string | null; createdAt: string; updatedAt: string; tagId: string | null; projectId: string; webhookIds: (string)[] }; click_id: string; link_id: string; domain: string; key: string; url: string; continent: string; country: string; city: string; device: string; browser: string; os: string; qr: number; ip: string } | { event: "lead"; timestamp: string; eventId: string; eventName: string; metadata?: unknown; click: { id: string; timestamp: string; url: string; country: string; city: string; region: string; continent: string; device: string; browser: string; os: string; ua?: string | null; trigger?: string | null; referer: string; refererUrl: string; qr: boolean; ip: string }; link: { id: string; domain: string; key: string; url: string; trackConversion: boolean; externalId: string | null; tenantId: string | null; programId: string | null; partnerId: string | null; archived: boolean; expiresAt: string | null; expiredUrl: string | null; disabledAt: string | null; password: string | null; proxy: boolean; title: string | null; description: string | null; image: string | null; video: string | null; rewrite: boolean; doIndex: boolean; ios: string | null; android: string | null; geo: { [key: string]: string | undefined } | null; publicStats: boolean; tags: (LinkTagSchemaOutput)[] | null; folderId: string | null; comments: string | null; shortLink: string; qrCode: string; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_term: string | null; utm_content: string | null; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt: string | null; testCompletedAt: string | null; userId: string | null; workspaceId: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number; lastClicked: string | null; createdAt: string; updatedAt: string; tagId: string | null; projectId: string; webhookIds: (string)[] }; customer: { id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null }; click_id: string; link_id: string; domain: string; key: string; url: string; continent: string; country: string; city: string; device: string; browser: string; os: string; qr: number; ip: string } | { event: "sale"; timestamp: string; eventId: string; eventName: string; sale: { amount: number; invoiceId: string | null; paymentProcessor: "stripe" | "shopify" | "polar" | "paddle" | "apple" | "revenuecat" | "lemonsqueezy" | "dub" | "custom"; currency: unknown }; metadata?: unknown; link: { id: string; domain: string; key: string; url: string; trackConversion: boolean; externalId: string | null; tenantId: string | null; programId: string | null; partnerId: string | null; archived: boolean; expiresAt: string | null; expiredUrl: string | null; disabledAt: string | null; password: string | null; proxy: boolean; title: string | null; description: string | null; image: string | null; video: string | null; rewrite: boolean; doIndex: boolean; ios: string | null; android: string | null; geo: { [key: string]: string | undefined } | null; publicStats: boolean; tags: (LinkTagSchemaOutput)[] | null; folderId: string | null; comments: string | null; shortLink: string; qrCode: string; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_term: string | null; utm_content: string | null; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt: string | null; testCompletedAt: string | null; userId: string | null; workspaceId: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number; lastClicked: string | null; createdAt: string; updatedAt: string; tagId: string | null; projectId: string; webhookIds: (string)[] }; click: { id: string; timestamp: string; url: string; country: string; city: string; region: string; continent: string; device: string; browser: string; os: string; ua?: string | null; trigger?: string | null; referer: string; refererUrl: string; qr: boolean; ip: string }; customer: { id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null }; saleAmount: number; invoice_id: string; payment_processor: string; click_id: string; link_id: string; domain: string; key: string; url: string; continent: string; country: string; city: string; device: string; browser: string; os: string; qr: number; ip: string })[]>;

  /**
   * Retrieve a paginated list of tags for the authenticated workspace.
   */
  getTags: (input: {
    /** The field to sort the tags by. */
    sortBy?: "name" | "createdAt";
    /** The order to sort the tags by. */
    sortOrder?: "asc" | "desc";
    /** The search term to filter the tags by. */
    search?: string;
    /** IDs of tags to filter by. */
    ids?: string | (string)[];
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(LinkTagSchemaOutput)[]>;

  /**
   * Create a tag for the authenticated workspace.
   */
  createTag: (input: {
    /** The name of the tag to create. */
    name?: string;
    /** The color of the tag. If not provided, a random color will be used from the list: red, yellow, green, blue, purple, brown, gray. */
    color?: "red" | "yellow" | "green" | "blue" | "purple" | "brown" | "gray" | "pink";
    /** The name of the tag to create. */
    tag?: string;
  }) => Promise<LinkTagSchemaOutput>;

  /**
   * Update a tag in the workspace.
   */
  updateTag: (input: {
    /** The name of the tag to create. */
    name?: string;
    /** The color of the tag. If not provided, a random color will be used from the list: red, yellow, green, blue, purple, brown, gray. */
    color?: "red" | "yellow" | "green" | "blue" | "purple" | "brown" | "gray" | "pink";
    /** The name of the tag to create. */
    tag?: string;
    /** The ID of the tag to update. */
    id: string;
  }) => Promise<LinkTagSchemaOutput>;

  /**
   * Delete a tag from the workspace. All existing links will still work, but they will no longer be associated with this tag.
   */
  deleteTag: (input: {
    /** The ID of the tag to delete. */
    id: string;
  }) => Promise<{ id: string }>;

  /**
   * Retrieve a paginated list of folders for the authenticated workspace.
   */
  listFolders: (input: {
    /** The search term to filter the folders by. */
    search?: string;
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(FolderSchema)[]>;

  /**
   * Create a folder for the authenticated workspace.
   */
  createFolder: (input: {
    /** The name of the folder. */
    name: string;
    /** The description of the folder. */
    description?: string | null;
    /** The workspace-level access level settings for the folder. Default is `write` which allows full access to the folder for all team members. The other options are `read` (view-only access) and `null` (no access) and are only available on Business plans and above. */
    accessLevel?: "write" | "read" | null | null;
  }) => Promise<FolderSchema>;

  /**
   * Update a folder in the workspace.
   */
  updateFolder: (input: {
    /** The name of the folder. */
    name?: string;
    /** The description of the folder. */
    description?: string | null;
    /** The access level of the folder within the workspace. */
    accessLevel?: "write" | "read" | null | null;
    /** The ID of the folder to update. */
    id: string;
  }) => Promise<FolderSchema>;

  /**
   * Delete a folder from the workspace. All existing links will still work, but they will no longer be associated with this folder.
   */
  deleteFolder: (input: {
    /** The ID of the folder to delete. */
    id: string;
  }) => Promise<{ id: string }>;

  /**
   * Retrieve a paginated list of domains for the authenticated workspace.
   */
  listDomains: (input: {
    /** Whether to include archived domains in the response. Defaults to `false` if not provided. */
    archived?: boolean;
    /** The search term to filter the domains by. */
    search?: string;
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(DomainSchema)[]>;

  /**
   * Create a domain for the authenticated workspace.
   */
  createDomain: (input: {
    /** Name of the domain. */
    slug: string;
    /** Redirect users to a specific URL when any link under this domain has expired. */
    expiredUrl?: string | null;
    /** Redirect users to a specific URL when a link under this domain doesn't exist. */
    notFoundUrl?: string | null;
    /** Whether to archive this domain. `false` will unarchive a previously archived domain. */
    archived?: boolean;
    /** Provide context to your teammates in the link creation modal by showing them an example of a link to be shortened. */
    placeholder?: string | null;
    /** The logo of the domain. */
    logo?: string | string | string | null;
    /** assetLinks.json configuration file (for deep link support on Android). */
    assetLinks?: string | null;
    /** apple-app-site-association configuration file (for deep link support on iOS). */
    appleAppSiteAssociation?: string | null;
  }) => Promise<DomainSchema>;

  /**
   * Update a domain for the authenticated workspace.
   */
  updateDomain: (input: {
    /** Name of the domain. */
    slug?: string;
    /** Redirect users to a specific URL when any link under this domain has expired. */
    expiredUrl?: string | null;
    /** Redirect users to a specific URL when a link under this domain doesn't exist. */
    notFoundUrl?: string | null;
    /** Whether to archive this domain. `false` will unarchive a previously archived domain. */
    archived?: boolean;
    /** Provide context to your teammates in the link creation modal by showing them an example of a link to be shortened. */
    placeholder?: string | null;
    /** The logo of the domain. */
    logo?: string | string | string | null;
    /** assetLinks.json configuration file (for deep link support on Android). */
    assetLinks?: string | null;
    /** apple-app-site-association configuration file (for deep link support on iOS). */
    appleAppSiteAssociation?: string | null;
    /** The domain name. */
    pathSlug: string;
  }, options?: { params: { slug: string } }) => Promise<DomainSchema>;

  /**
   * Delete a domain from a workspace. It cannot be undone. This will also delete all the links associated with the domain.
   */
  deleteDomain: (input: {
    /** The domain name. */
    slug: string;
  }) => Promise<{ slug: string }>;

  /**
   * Register a domain for the authenticated workspace. Only available for Enterprise Plans.
   */
  registerDomain: (input: {
    /** The domain to claim. We only support .link domains for now. */
    domain: string;
  }) => Promise<{ domain: string; status: string; expiration: number | null }>;

  /**
   * Check if a domain name is available for purchase. You can check multiple domains at once.
   */
  checkDomainStatus: (input: {
    /** The domains to search. We only support .link domains for now. */
    domains: string | (string)[];
  }) => Promise<({ domain: string; available: boolean; premium: boolean | null; prices: { registration: number | null; renewal: number | null } | null; price: string | null })[]>;

  /**
   * Track a lead for a short link.
   */
  trackLead: (input: {
    /** The unique ID of the click that the lead conversion event is attributed to. You can read this value from `dub_id` cookie. [For deferred lead tracking]: If an empty string is provided, Dub will try to find an existing customer with the provided `customerExternalId` and use the `clickId` from the customer if found. */
    clickId: string;
    /** The name of the lead event to track. Can also be used as a unique identifier to associate a given lead event for a customer for a subsequent sale event (via the `leadEventName` prop in `/track/sale`). */
    eventName: string;
    /** The unique ID of the customer in your system. Will be used to identify and attribute all future events to this customer. */
    customerExternalId: string;
    /** The name of the customer. If not passed, a random name will be generated (e.g. “Big Red Caribou”). */
    customerName?: string | null;
    /** The email address of the customer. */
    customerEmail?: string | null;
    /** The avatar URL of the customer. */
    customerAvatar?: string | null;
    /** The mode to use for tracking the lead event. `async` will not block the request; `wait` will block the request until the lead event is fully recorded in Dub; `deferred` will defer the lead event creation to a subsequent request. */
    mode?: "async" | "wait" | "deferred";
    /** The numerical value associated with this lead event (e.g., number of provisioned seats in a free trial). If defined as N, the lead event will be tracked N times. */
    eventQuantity?: number | null;
    /** Additional metadata to be stored with the lead event. Max 10,000 characters. */
    metadata?: { [key: string]: unknown } | null;
  }) => Promise<{ click: { id: string }; link: { id: string; domain: string; key: string; shortLink: string; url: string; partnerId: string | null; programId: string | null; tenantId: string | null; externalId: string | null } | null; customer: { name: string | null; email: string | null; avatar: string | null; externalId: string | null } }>;

  /**
   * Track a sale for a short link.
   */
  trackSale: (input: {
    /** The unique ID of the customer in your system. Will be used to identify and attribute all future events to this customer. */
    customerExternalId: string;
    /** The amount of the sale in cents (for all two-decimal currencies). If the sale is in a zero-decimal currency, pass the full integer value (e.g. `1580` JPY). Learn more: https://d.to/currency */
    amount: number;
    /** The currency of the sale. Accepts ISO 4217 currency codes. Sales will be automatically converted and stored as USD at the latest exchange rates. Learn more: https://d.to/currency */
    currency?: string;
    /** The name of the sale event. Recommended format: `Invoice paid` or `Subscription created`. */
    eventName?: string;
    /** The payment processor via which the sale was made. */
    paymentProcessor?: "stripe" | "shopify" | "polar" | "paddle" | "apple" | "revenuecat" | "lemonsqueezy" | "dub" | "custom";
    /** The invoice ID of the sale. Can be used as a idempotency key – only one sale event can be recorded for a given invoice ID. */
    invoiceId?: string | null;
    /** Additional metadata to be stored with the sale event. Max 10,000 characters when stringified. */
    metadata?: { [key: string]: unknown } | null;
    /** The name of the lead event that occurred before the sale (case-sensitive). This is used to associate the sale event with a particular lead event (instead of the latest lead event for a link-customer combination, which is the default behavior). For direct sale tracking, this field can also be used to specify the lead event name. */
    leadEventName?: string | null;
    /** [For direct sale tracking]: The unique ID of the click that the sale conversion event is attributed to. You can read this value from `dub_id` cookie. */
    clickId?: string | null;
    /** [For direct sale tracking]: The name of the customer. If not passed, a random name will be generated (e.g. “Big Red Caribou”). */
    customerName?: string | null;
    /** [For direct sale tracking]: The email address of the customer. */
    customerEmail?: string | null;
    /** [For direct sale tracking]: The avatar URL of the customer. */
    customerAvatar?: string | null;
    /** A unique key for this sale, up to 128 characters. A repeated key in the same workspace returns the first sale and records no new sale. Ignored when `invoiceId` is set, because the invoice ID is then the idempotency key. Keys do not expire. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ eventName: string; customer: { id: string; name: string | null; email: string | null; avatar: string | null; externalId: string | null } | null; sale: { amount: number; currency: string; paymentProcessor: string; invoiceId: string | null; metadata: { [key: string]: unknown } | null } | null }>;

  /**
   * This endpoint is used to track when a user opens your app via a Dub-powered deep link (for both iOS and Android).
   */
  trackOpen: (input: {
    /** The deep link that brought the user to the app. If left blank, Dub will fallback to probabilistic tracking by using the `dubDomain` parameter to check if there is an associated click event for the user's IP address. Learn more: https://d.to/ddl */
    deepLink?: string;
    /** Your deep link custom domain on Dub (e.g. `acme.link`). This is used in probabilistic tracking to check if there is an associated click event for the user's IP address. Learn more: https://d.to/ddl */
    dubDomain?: string;
  }) => Promise<{ clickId: string | null; link: { id: string; domain: string; key: string; url: string } | null }>;

  /**
   * Retrieve a paginated list of customers for the authenticated workspace.
   */
  getCustomers: (input: {
    /** A case-sensitive filter on the list based on the customer's `email` field. The value must be a string. Takes precedence over `externalId`. */
    email?: string;
    /** A case-sensitive filter on the list based on the customer's `externalId` field. The value must be a string. Takes precedence over `search`. */
    externalId?: string;
    /** A search query to filter customers by email, name, external ID, or customer ID. A query that equals a customer's `externalId` returns only that customer. Queries starting with `cus_` exact-match the customer's Dub ID or Stripe customer ID. Wrap the query in double quotes to match whole words only, so `"84641"` does not match the external ID `846412`. If `email` or `externalId` is provided, this will be ignored. */
    search?: string;
    /** A filter on the list based on the customer's `country` field. */
    country?: string;
    /** A filter on the list based on the customer's `linkId` field (the referral link ID). */
    linkId?: string;
    /** Program ID to filter by. */
    programId?: string;
    /** Partner ID to filter by. */
    partnerId?: string;
    /** Whether to include expanded fields on the customer (`link`, `partner`, `discount`). */
    includeExpandedFields?: boolean;
    /** The field to sort the customers by. The default is `createdAt`. */
    sortBy?: "createdAt" | "saleAmount" | "firstSaleAt" | "subscriptionCanceledAt";
    /** The sort order. The default is `desc`. */
    sortOrder?: "asc" | "desc";
    /** If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`. */
    endingBefore?: string;
    /** If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`. */
    startingAfter?: string;
    /** DEPRECATED. Use `startingAfter` instead. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null; link?: { id: string; domain: string; key: string; shortLink: string; url: string; programId: string | null } | null; programId?: string | null; partner?: { id: string; name: string; email: string | null; image: string | null } | null; discount?: { id: string; amount: number; type: "percentage" | "flat"; maxDuration: number | null; couponId: string | null; couponTestId: string | null; description?: string | null; partnersCount?: number | null } | null })[]>;

  /**
   * Retrieve a customer by ID for the authenticated workspace. To retrieve a customer by external ID, prefix the ID with `ext_`.
   */
  getCustomer: (input: {
    /** The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`). */
    id: string;
    /** Whether to include expanded fields on the customer (`link`, `partner`, `discount`). */
    includeExpandedFields?: boolean;
  }) => Promise<{ id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null; link?: { id: string; domain: string; key: string; shortLink: string; url: string; programId: string | null } | null; programId?: string | null; partner?: { id: string; name: string; email: string | null; image: string | null } | null; discount?: { id: string; amount: number; type: "percentage" | "flat"; maxDuration: number | null; couponId: string | null; couponTestId: string | null; description?: string | null; partnersCount?: number | null } | null }>;

  /**
   * Update a customer for the authenticated workspace.
   */
  updateCustomer: (input: {
    /** The customer's email address. */
    email?: string | null;
    /** The customer's name. If not provided, the email address will be used, and if email is not provided, a random name will be generated. */
    name?: string | null;
    /** The customer's avatar URL. If not provided, a random avatar will be generated. */
    avatar?: string | null;
    /** The customer's unique identifier your database. This is useful for associating subsequent conversion events from Dub's API to your internal systems. */
    externalId?: string;
    /** The customer's Stripe customer ID. This is useful for attributing recurring sale events to the partner who referred the customer. */
    stripeCustomerId?: string | null;
    /** The customer's country in ISO 3166-1 alpha-2 format. Updating this field will only affect the customer's country in Dub's system (and has no effect on existing conversion events). */
    country?: string;
    /** The date the customer canceled their subscription. Set to a timestamp to mark the subscription as canceled, or `null` to clear it (e.g. if they resubscribe). */
    subscriptionCanceledAt?: string | null;
    /** The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`). */
    id: string;
    /** Whether to include expanded fields on the customer (`link`, `partner`, `discount`). */
    includeExpandedFields?: boolean;
  }) => Promise<{ id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null; link?: { id: string; domain: string; key: string; shortLink: string; url: string; programId: string | null } | null; programId?: string | null; partner?: { id: string; name: string; email: string | null; image: string | null } | null; discount?: { id: string; amount: number; type: "percentage" | "flat"; maxDuration: number | null; couponId: string | null; couponTestId: string | null; description?: string | null; partnersCount?: number | null } | null }>;

  /**
   * Delete a customer from a workspace.
   */
  deleteCustomer: (input: {
    /** The unique ID of the customer. You may use either the customer's `id` on Dub (obtained via `/customers` endpoint) or their `externalId` (unique ID within your system, prefixed with `ext_`, e.g. `ext_123`). */
    id: string;
  }) => Promise<{ id: string }>;

  /**
   * List all partners for a partner program.
   */
  listPartners: (input: {
    /** A filter on the list based on the partner's `groupId` field. */
    groupId?: string;
    /** A filter on the list based on the partner's `status` field. */
    status?: "pending" | "approved" | "rejected" | "invited" | "declined" | "deactivated" | "banned" | "archived";
    /** A filter on the list based on the partner's `country` field. */
    country?: string;
    /** The field to sort the partners by. The default is `totalSaleAmount`. */
    sortBy?: "createdAt" | "totalClicks" | "totalLeads" | "totalConversions" | "totalSaleAmount" | "totalCommissions" | "netRevenue" | "earningsPerClick" | "averageLifetimeValue" | "clickToLeadRate" | "clickToConversionRate" | "leadToConversionRate" | "returnOnAdSpend";
    /** The sort order. The default is `desc`. */
    sortOrder?: "asc" | "desc";
    /** Filter the partner list based on the partner's `email`. The value must be a string. Takes precedence over `search`. */
    email?: string;
    /** Filter the partner list based on the partner's `tenantId`. The value must be a string. Combines with the other filters. */
    tenantId?: string;
    /** A search query to filter partners by ID, name, email, company name, description, social platforms, or referral links. Partial matches are supported. Wrap the query in double quotes to match whole words only, so `"john"` does not match `johnny`. */
    search?: string;
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; name: string; username: string | null; email: string | null; image: string | null; description?: string | null; country: string | null; companyName: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; defaultPayoutMethod: "connect" | "stablecoin" | "paypal" | "tremendous" | "wire" | null | null; paypalEmail: string | null; stripeConnectId: string | null; payoutsEnabledAt: string | null; identityVerifiedAt: string | null; programId: string; groupId?: string | null; partnerId: string; tenantId: string | null; createdAt: string; status: "pending" | "approved" | "rejected" | "invited" | "declined" | "deactivated" | "banned" | "archived"; links: ({ id: string; domain: string; key: string; shortLink: string; url: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number })[] | null; totalCommissions: number; clickRewardId?: string | null; leadRewardId?: string | null; saleRewardId?: string | null; referralRewardId?: string | null; customRewardId?: string | null; discountId?: string | null; applicationId?: string | null; bannedAt?: string | null; bannedReason?: "tos_violation" | "inappropriate_content" | "fake_traffic" | "fraud" | "spam" | "brand_abuse" | null | null; application?: { rejectionReason: "needsMoreDetail" | "doesNotMeetRequirements" | "notTheRightFit" | "other" | null | null; rejectionNote: string | null; reviewedAt: string | null } | null; tags?: ({ id: string; name: string })[]; totalClicks: number; totalLeads: number; totalConversions: number; totalSales: number; totalSaleAmount: number; netRevenue: number; earningsPerClick?: number | null; averageLifetimeValue?: number | null; clickToLeadRate?: number | null; clickToConversionRate?: number | null; leadToConversionRate?: number | null; returnOnAdSpend?: number | null; website?: string | null; youtube?: string | null; twitter?: string | null; linkedin?: string | null; instagram?: string | null; tiktok?: string | null; trustedAt?: string | null })[]>;

  /**
   * Creates a partner and enrolls them in the program. If that email is already enrolled, the enrollment is returned unchanged, except a different `tenantId` replaces the current one when it is not already associated with another partner in the program.
   */
  createPartner: (input: {
    /** The partner's full name. If undefined, the partner's email will be used in lieu of their name (e.g. `john@acme.com`) */
    name?: string | null;
    /** The partner's email address. Partners will be able to claim their profile by signing up at `partners.dub.co` with this email. */
    email: string;
    /** The partner's unique username in your system (max 100 characters). This will be used to create a short link for the partner using your program's default domain. If not provided, Dub will try to generate a username from the partner's name or email. */
    username?: string | null;
    /** The partner's avatar image. If not provided, a default avatar will be used. */
    image?: string | null;
    /** The partner's unique ID in your system. Useful for retrieving the partner's links and stats later on. If not provided, the partner will be created as a standalone partner. */
    tenantId?: string;
    /** The group ID to add the partner to. If not provided, the partner will be added to the default group. */
    groupId?: string;
    /** The IDs of the partner tags to assign when creating the partner. Existing tags are kept. Takes priority over `tagNames` only when it contains at least one ID. */
    tagIds?: (string)[];
    /** The names of the partner tags to assign when creating the partner. Existing tags are kept. Ignored only when `tagIds` contains at least one ID. */
    tagNames?: (string)[];
    /** The partner's country of residence. Must be passed as a 2-letter ISO 3166-1 country code. See https://d.to/geo for more information. */
    country?: string | null;
    /** A brief description of the partner and their background. Max 5,000 characters. */
    description?: string | null;
    /** Additional properties that you can pass to the partner's short link. Will be used to override the default link properties for this partner. */
    linkProps?: { externalId?: string | null; tenantId?: string | null; prefix?: string; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; doIndex?: boolean; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null };
  }) => Promise<{ id: string; name: string; username: string | null; email: string | null; image: string | null; description?: string | null; country: string | null; companyName: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; defaultPayoutMethod: "connect" | "stablecoin" | "paypal" | "tremendous" | "wire" | null | null; paypalEmail: string | null; stripeConnectId: string | null; payoutsEnabledAt: string | null; identityVerifiedAt: string | null; programId: string; groupId?: string | null; partnerId: string; tenantId: string | null; createdAt: string; status: "pending" | "approved" | "rejected" | "invited" | "declined" | "deactivated" | "banned" | "archived"; links: ({ id: string; domain: string; key: string; shortLink: string; url: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number })[] | null; totalCommissions: number; clickRewardId?: string | null; leadRewardId?: string | null; saleRewardId?: string | null; referralRewardId?: string | null; customRewardId?: string | null; discountId?: string | null; applicationId?: string | null; bannedAt?: string | null; bannedReason?: "tos_violation" | "inappropriate_content" | "fake_traffic" | "fraud" | "spam" | "brand_abuse" | null | null; application?: { rejectionReason: "needsMoreDetail" | "doesNotMeetRequirements" | "notTheRightFit" | "other" | null | null; rejectionNote: string | null; reviewedAt: string | null } | null; tags?: ({ id: string; name: string })[]; totalClicks: number; totalLeads: number; totalConversions: number; totalSales: number; totalSaleAmount: number; netRevenue: number; earningsPerClick?: number | null; averageLifetimeValue?: number | null; clickToLeadRate?: number | null; clickToConversionRate?: number | null; leadToConversionRate?: number | null; returnOnAdSpend?: number | null; website?: string | null; youtube?: string | null; twitter?: string | null; linkedin?: string | null; instagram?: string | null; tiktok?: string | null; trustedAt?: string | null }>;

  /**
   * Retrieve a partner's links by their partner ID or tenant ID.
   */
  retrievePartnerLinks: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
  }) => Promise<({ id: string; domain: string; key: string; shortLink: string; url: string; clicks: number; leads: number; conversions: number; sales: number; saleAmount: number })[]>;

  /**
   * Create a link for a partner that is enrolled in your program.
   */
  createPartnerLink: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
    /** The URL to shorten (if not provided, the program's default URL will be used). */
    url?: string | null;
    /** The short link slug. If not provided, a random 7-character slug will be generated. */
    key?: string;
    /** The comments for the short link. */
    comments?: string | null;
    /** Additional properties that you can pass to the partner's short link. Will be used to override the default link properties for this partner. */
    linkProps?: { externalId?: string | null; tenantId?: string | null; prefix?: string; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; doIndex?: boolean; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null };
  }) => Promise<LinkSchema>;

  /**
   * Upsert a link for a partner that is enrolled in your program. If the partner already has a link with the same URL, return it (or update it if there are any changes). Otherwise, a new link will be created.
   */
  upsertPartnerLink: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
    /** The URL to upsert for. */
    url: string;
    /** The short link slug. If not provided, a random 7-character slug will be generated. */
    key?: string;
    /** The comments for the short link. */
    comments?: string | null;
    /** Additional properties that you can pass to the partner's short link. Will be used to override the default link properties for this partner. */
    linkProps?: { externalId?: string | null; tenantId?: string | null; prefix?: string; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; doIndex?: boolean; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null };
  }) => Promise<LinkSchema>;

  /**
   * List the partners in the Dub partner network for your program. The partner network must be enabled for the program.
   */
  listNetworkPartners: (input: {
    /** Filter the list of partners by their status for your program. `discover` returns the partners that are not in your program and that you have not ignored, ranked by relevance. */
    status?: "discover" | "invited" | "recruited" | "ignored";
    /** Filter the list of partners by country (ISO 3166-1 alpha-2). */
    country?: string;
    /** Filter the list of partners by whether you starred them. Only applies to the `discover` status. */
    starred?: boolean | null;
    /** The field to sort the `discover` list by. `subscribers` needs `platform`. The other statuses are sorted by the most recent action. */
    sortBy?: "relevance" | "subscribers";
    /** Only return partners with a verified profile on this platform. */
    platform?: "website" | "youtube" | "twitter" | "linkedin" | "instagram" | "tiktok";
    /** Only return the partners with these IDs (comma-separated, up to 100). */
    partnerIds?: string | (string)[];
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(NetworkPartner)[]>;

  /**
   * Retrieve analytics for a partner within a program. The response type vary based on the `groupBy` query parameter.
   */
  retrievePartnerAnalytics: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
    /** The interval to retrieve analytics for. If undefined, defaults to 24h. */
    interval?: "24h" | "7d" | "30d" | "90d" | "1y" | "mtd" | "qtd" | "ytd" | "all";
    /** The start date and time when to retrieve analytics from. If set, takes precedence over `interval`. */
    start?: string;
    /** The end date and time when to retrieve analytics from. If not provided, defaults to the current date. If set along with `start`, takes precedence over `interval`. */
    end?: string;
    /** The IANA time zone code for aligning timeseries granularity (e.g. America/New_York). Defaults to UTC. */
    timezone?: string;
    /** Search the events by a custom metadata value. Only available for lead and sale events. Examples: `metadata['key']:'value'` */
    query?: string;
    /** The parameter to group the analytics data points by. Defaults to `count` if undefined. */
    groupBy?: "top_links" | "timeseries" | "count";
  }) => Promise<PartnerAnalyticsCount | (PartnerAnalyticsTimeseries)[] | (PartnerAnalyticsTopLinks)[]>;

  /**
   * Ban a partner from your program. This will disable all links and mark all commissions as canceled.
   */
  banPartner: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
    /** The reason for banning the partner. */
    reason: "tos_violation" | "inappropriate_content" | "fake_traffic" | "fraud" | "spam" | "brand_abuse";
    /** Whether to flag the partner for fraud review by the Dub team. */
    flagForFraud?: boolean;
    /** The reason for flagging the partner for fraud. Required when flagForFraud is true. */
    flagForFraudReason?: string;
  }) => Promise<{ partnerId: string }>;

  /**
   * This will unban the partner from your program, re-enable all their links and restore the commissions and payouts that the ban canceled.
   */
  unbanPartner: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
  }) => Promise<{ partnerId: string }>;

  /**
   * This will deactivate the partner from your program and disable all their active links. Their commissions and payouts will remain intact. You can reactivate them later if needed.
   */
  deactivatePartner: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
  }) => Promise<{ partnerId: string }>;

  /**
   * This will reactivate a deactivated partner in your program, re-enable all their links and restore the rewards and discount of their group.
   */
  reactivatePartner: (input: {
    /** The ID of the partner. Will take precedence over `tenantId` if provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
  }) => Promise<{ partnerId: string }>;

  /**
   * Attribute a partner to the partner who referred them. Both partners must be approved in your program, and a partner can only be attributed once. When `createCommissionsForPastEvents` is true and the referring partner has a partner referral reward, partner referral commissions for eligible past events are created asynchronously.
   */
  attributeReferringPartner: (input: {
    /** The ID of the partner to attribute to a referring partner. Takes precedence over `tenantId` if both are provided. */
    partnerId?: string | null;
    /** The ID in your system of the partner to attribute to a referring partner. Either `partnerId` or `tenantId` is required. */
    tenantId?: string | null;
    /** The ID of the referring partner. Takes precedence over `referredByTenantId` if both are provided. */
    referredByPartnerId?: string | null;
    /** The ID in your system of the referring partner. Either `referredByPartnerId` or `referredByTenantId` is required. */
    referredByTenantId?: string | null;
    /** Whether to create partner referral commissions for the partner's eligible past events. Skipped when the referring partner has no partner referral reward. */
    createCommissionsForPastEvents?: boolean;
  }) => Promise<{ partnerId: string; referredByPartnerId: string }>;

  /**
   * Add and remove partner tags on up to 100 partners enrolled in your program. Tags that a partner already has are not added again, and tags a partner does not have are skipped on removal. The call fails without changes if any partner is not enrolled in your program or any tag is not in your program.
   */
  updatePartnerTags: (input: {
    /** The IDs of the partners to update, up to 100. Provide either `partnerIds` or `tenantIds`, not both. */
    partnerIds?: (string)[];
    /** The tenant IDs of the partners to update, up to 100. Provide either `partnerIds` or `tenantIds`, not both. */
    tenantIds?: (string)[];
    /** The IDs of the partner tags to add to the partners, up to 10. */
    addTagIds?: (string)[];
    /** The IDs of the partner tags to remove from the partners, up to 10. */
    removeTagIds?: (string)[];
  }) => Promise<{ added: number; removed: number }>;

  /**
   * Move up to 100 partners enrolled in your program into a group. They get the group's rewards and discount. Partners already in the group are skipped, unless `disableGroupMove` is set, in which case their setting is updated and they're counted. The call fails without changes if any partner is not enrolled in your program.
   */
  updatePartnersGroup: (input: {
    /** The IDs of the partners to update, up to 100. Provide either `partnerIds` or `tenantIds`, not both. */
    partnerIds?: (string)[];
    /** The tenant IDs of the partners to update, up to 100. Provide either `partnerIds` or `tenantIds`, not both. */
    tenantIds?: (string)[];
    /** The ID of the group to move the partners to. */
    groupId: string;
    /** Whether to stop the group's move rules from moving these partners to another group. `true` turns this on and requires an Advanced plan or above. `false` turns it off on any plan, and leaving it out keeps each partner's current setting. */
    disableGroupMove?: boolean;
  }) => Promise<{ count: number }>;

  /**
   * Retrieve a paginated list of applications for your partner program. Filter by `status` to list pending, approved, or rejected applications.
   */
  listProgramApplications: (input: {
    /** A filter on the list based on the partner's `country` field. */
    country?: string;
    /** A filter on the list based on the partner's `groupId` field. */
    groupId?: string;
    /** The sort order. The default is `desc`. */
    sortOrder?: "asc" | "desc";
    /** Filter applications by name, email, or company name. Partial matches are supported. An exact partner ID is also matched. */
    search?: string;
    /** Filter applications by status. One of `pending`, `approved`, or `rejected`. Defaults to `pending`. */
    status?: "pending" | "approved" | "rejected";
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; createdAt: string; partner: { id: string; name: string; companyName: string | null; email: string | null; image: string | null; description?: string | null; country: string | null; groupId?: string | null; status: "pending" | "approved" | "rejected" | "invited" | "declined" | "deactivated" | "banned" | "archived"; website?: string | null; youtube?: string | null; twitter?: string | null; linkedin?: string | null; instagram?: string | null; tiktok?: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; defaultPayoutMethod: "connect" | "stablecoin" | "paypal" | "tremendous" | "wire" | null | null; payoutsEnabledAt: string | null; platforms?: ({ type: "website" | "youtube" | "twitter" | "linkedin" | "instagram" | "tiktok"; identifier: string; verifiedAt: string | null; subscribers: number; posts: number; views: number })[] | null }; applicationFormData: ({ label: string; value: string | null })[] | null })[]>;

  /**
   * Approve a pending partner application to your program. The partner will be enrolled in the specified group and notified of the approval.
   */
  approveProgramApplication: (input: {
    /** The ID of the partner to approve. */
    partnerId: string;
    /** The ID of the application to approve. If not provided, the partner's most recent pending or rejected application is used. For a partner who is already approved in the program, only a pending application is used. */
    applicationId?: string;
    /** The ID of the group to assign the partner to. If not provided, the partner will be assigned to the group they applied to, or the program's default group if no application group is set. */
    groupId?: string | null;
    /** The IDs of the partner tags to assign as part of approval. Existing tags are kept. Takes priority over `tagNames` only when it contains at least one ID. */
    tagIds?: (string)[];
    /** The names of the partner tags to assign as part of approval. Existing tags are kept. Ignored only when `tagIds` contains at least one ID. */
    tagNames?: (string)[];
  }) => Promise<{ partnerId: string }>;

  /**
   * Reject a pending partner application to your program. The partner will be notified via email that their application was not approved.
   */
  rejectProgramApplication: (input: {
    /** The ID of the partner to reject. */
    partnerId: string;
    /** The reason for rejecting the partner application. This will be shared with the partner via email. */
    rejectionReason?: "needsMoreDetail" | "doesNotMeetRequirements" | "notTheRightFit" | "other";
    /** Additional details about the rejection. This will be shared with the partner via email. */
    rejectionNote?: string;
    /** The mode for reapplying for the program. `instant`: The partner can reapply immediately. `standard`: The partner can reapply after 30 days. `never`: The partner can never reapply for the program. Defaults to `standard` if undefined. */
    reapplicationTimeframe?: "instant" | "standard" | "never";
    /** Whether to flag the partner for fraud review by the Dub team. Cannot be combined with `reapplicationTimeframe: instant`. */
    flagForFraud?: boolean;
    /** The reason for flagging the partner for fraud. Required when flagForFraud is true. */
    flagForFraudReason?: string;
  }) => Promise<{ partnerId: string }>;

  /**
   * Retrieve a paginated list of discount codes in a program or filtered by partner, discount, or code.
   */
  listDiscountCodes: (input: {
    /** The ID of the partner to retrieve discount codes for. If omitted, returns discount codes for the whole program. */
    partnerId?: string;
    /** Filter discount codes by discount ID. */
    discountId?: string;
    /** Filter discount codes by the alphanumeric code (e.g. `PARTNER10OFF`). */
    code?: string;
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<(DiscountCodeSchema)[]>;

  /**
   * Create a discount code for a partner. The partner's group must already have a discount assigned to it, and the discount code must be associated with a link that is not already linked with another discount code.
   */
  createDiscountCode: (input: {
    /** The discount code to create. If omitted, a unique code will be generated automatically from the partner's name. Stripe and Shopify codes can only contain letters, numbers, dashes, and underscores. Custom provider codes can contain any characters. */
    code?: string;
    /** The ID of the partner to create a discount code for. */
    partnerId: string;
    /** The ID of the partner's referral link to associate this discount code with. Each link can only have one discount code. */
    linkId: string;
  }) => Promise<DiscountCodeSchema>;

  /**
   * Delete a discount code for a partner by its unique ID or alphanumeric code. This will also disable the code in your connected discount provider (Stripe, Shopify, or custom via `disccount.deleted` webhook).
   */
  deleteDiscountCode: (input: {
    /** The unique ID (e.g. `dcode_...`) or alphanumeric code (e.g. `ABC123`) of the discount code to delete. */
    idOrCode: string;
  }) => Promise<{ id: string }>;

  /**
   * Retrieve a paginated list of commissions for your partner program.
   */
  listCommissions: (input: {
    /** Filter the list of commissions by type. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: - "sale" - "sale,lead" - "-click" */
    type?: "click" | "lead" | "sale" | "referral" | "custom";
    /** Filter the list of commissions by the associated customer. */
    customerId?: string;
    /** Filter the list of commissions by the associated payout. */
    payoutId?: string;
    /** Filter the list of commissions by the associated bounty submission. */
    bountySubmissionId?: string;
    /** Filter the list of commissions by the associated partner. When specified, takes precedence over `tenantId`. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: - "partner_abc" - "partner_abc,partner_xyz" - "-partner_abc" */
    partnerId?: string;
    /** Filter the list of commissions by the associated partner's `tenantId` (their unique ID within your database). */
    tenantId?: string;
    /** Filter the list of commissions by the associated partner group. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: - "group_abc" - "group_abc,group_xyz" - "-group_abc" */
    groupId?: string;
    /** Filter the list of commissions by the associated partner tag. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: - "ptag_abc" - "ptag_abc,ptag_xyz" - "-ptag_abc" */
    partnerTagId?: string;
    /** Filter the list of commissions by the associated invoice. Since invoiceId is unique on a per-program basis, this will only return one commission per invoice. */
    invoiceId?: string;
    /** Filter the list of commissions by their corresponding status. */
    status?: "pending" | "processed" | "paid" | "refunded" | "duplicate" | "fraud" | "canceled" | "hold";
    /** The field to sort the list of commissions by. */
    sortBy?: "createdAt" | "amount";
    /** The sort order for the list of commissions. */
    sortOrder?: "asc" | "desc";
    /** The interval to retrieve commissions for. */
    interval?: "24h" | "7d" | "30d" | "90d" | "1y" | "mtd" | "qtd" | "ytd" | "all";
    /** The start date of the date range to filter the commissions by. */
    start?: string;
    /** The end date of the date range to filter the commissions by. */
    end?: string;
    timezone?: string;
    /** Filter by lead or sale event metadata. Top-level keys only. Compares string values only — numeric and boolean metadata values are not matched. Examples: - "metadata['key']='value'" - "metadata['key']!='value'" */
    query?: string;
    /** If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`. */
    endingBefore?: string;
    /** If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`. */
    startingAfter?: string;
    /** DEPRECATED. Use `startingAfter` instead. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; type: "click" | "lead" | "sale" | "referral" | "custom"; amount: number; earnings: number; currency: string; status: "pending" | "processed" | "paid" | "refunded" | "duplicate" | "fraud" | "canceled" | "hold"; invoiceId: string | null; description: string | null; quantity: number; userId?: string | null; metadata: { [key: string]: unknown } | null; createdAt: string; updatedAt: string; paidAt: string | null; partner: { id: string; name: string; email: string | null; image: string | null; payoutsEnabledAt: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; country: string | null; groupId?: string | null }; customer?: { id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null } | null })[]>;

  /**
   * Create one or more commissions (custom, lead or sale) for a partner. Custom commissions accept a negative `amount` to create a clawback. Commission creation is processed asynchronously – use the GET /commissions endpoint or webhooks to be notified when the commission is created.
   */
  createCommission: (input: {
    body?: { type: "custom"; partnerId: string; amount: number; date?: string | null; description?: string | null } | { type: "lead"; partnerId: string; customerId?: string | null; customer?: { email?: string | null; name?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country: string } | null; linkId?: string | null; date?: string | null; lead?: { eventName?: string | null; metadata?: { [key: string]: unknown } | null } | null; leadEventDate?: string | null; leadEventName?: string | null } | { type: "sale"; partnerId: string; customerId?: string | null; customer?: { email?: string | null; name?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country: string } | null; linkId?: string | null; discountCode?: string | null; stripeInvoicesToImport?: "all" | (string)[] | null; date?: string | null; sale?: { amount?: number | null; currency?: string; eventName?: string; paymentProcessor?: "stripe" | "shopify" | "polar" | "paddle" | "apple" | "revenuecat" | "lemonsqueezy" | "dub" | "custom"; invoiceId?: string | null; metadata?: { [key: string]: unknown } | null } | null; importStripeInvoices?: boolean | null; saleEventDate?: string | null; saleAmount?: number | null; invoiceId?: string | null; productId?: string | null };
  }) => Promise<{ success: boolean; message: string }>;

  /**
   * Update an existing commission amount. This is useful for handling refunds (partial or full) or fraudulent sales.
   */
  updateCommission: (input: {
    /** The new earnings amount for the commission. Paid commissions cannot be updated. If provided, will override the earnings calculated based on the sale amount and currency. */
    earnings?: number;
    /** The new absolute amount for the sale. Paid commissions cannot be updated. */
    saleAmount?: number;
    /** Modify the current sale amount: use positive values to increase the amount, negative values to decrease it. Takes precedence over `saleAmount`. Paid commissions cannot be updated. */
    modifySaleAmount?: number;
    /** The currency of the sale amount to update. Accepts ISO 4217 currency codes. */
    currency?: string;
    /** Useful for marking a commission as pending, refunded, duplicate, canceled, fraudulent, or on hold. Takes precedence over `saleAmount` and `modifySaleAmount`. When a commission is marked as pending, refunded, duplicate, canceled, fraudulent, or on hold, it will be omitted from the payout, and the payout amount will be recalculated accordingly. To release a commission on hold, mark it as pending. Marking a commission as on hold is only available on Advanced and Enterprise plans. Paid commissions cannot be updated. */
    status?: "pending" | "refunded" | "duplicate" | "canceled" | "fraud" | "hold";
    /** Deprecated. Use `saleAmount` instead. */
    amount?: number;
    /** Deprecated. Use `modifySaleAmount` instead. */
    modifyAmount?: number;
    /** The commission's unique ID on Dub. */
    id: string;
  }) => Promise<{ id: string; type: "click" | "lead" | "sale" | "referral" | "custom"; amount: number; earnings: number; currency: string; status: "pending" | "processed" | "paid" | "refunded" | "duplicate" | "fraud" | "canceled" | "hold"; invoiceId: string | null; description: string | null; quantity: number; userId?: string | null; metadata: { [key: string]: unknown } | null; createdAt: string; updatedAt: string; paidAt: string | null; partner: { id: string; name: string; email: string | null; image: string | null; payoutsEnabledAt: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; country: string | null; groupId?: string | null }; customer?: { id: string; name?: string | null; email?: string | null; avatar?: string | null; externalId: string; stripeCustomerId?: string | null; country?: string | null; sales?: number | null; saleAmount?: number | null; createdAt: string; firstSaleAt?: string | null; subscriptionCanceledAt?: string | null } | null }>;

  /**
   * Bulk update up to 100 commissions with the same status.
   */
  bulkUpdateCommissions: (input: {
    commissionIds: (string)[];
    /** The status to apply to every commission in the batch. */
    status: "pending" | "refunded" | "duplicate" | "canceled" | "fraud" | "hold";
  }) => Promise<({ id: string; status: "pending" | "processed" | "paid" | "refunded" | "duplicate" | "fraud" | "canceled" | "hold" })[]>;

  /**
   * Retrieve a paginated list of payouts for your partner program.
   */
  listPayouts: (input: {
    /** Filter the list of payouts by their corresponding status. */
    status?: "pending" | "processing" | "processed" | "sent" | "completed" | "failed" | "canceled";
    /** Filter the list of payouts by the associated partner. When specified, takes precedence over `tenantId`. */
    partnerId?: string;
    /** Filter the list of payouts by the associated partner's `tenantId` (their unique ID within your database). */
    tenantId?: string;
    /** Filter the list of payouts by invoice ID (the unique ID of the invoice you receive for each batch payout you process on Dub). Pending payouts will not have an invoice ID. */
    invoiceId?: string;
    /** Filter the list of payouts by the associated partner group. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `group_abc`, `group_abc,group_xyz`, `-group_abc`. */
    groupId?: string;
    /** Filter the list of payouts by the associated partner tag. Supports advanced filtering: single value, multiple values (comma-separated), or exclusion (prefix with `-`). Examples: `ptag_abc`, `ptag_abc,ptag_xyz`, `-ptag_abc`. */
    partnerTagId?: string;
    /** The field to sort the list of payouts by. */
    sortBy?: "amount" | "initiatedAt" | "paidAt";
    /** The sort order for the list of payouts. */
    sortOrder?: "asc" | "desc";
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; invoiceId: string | null; amount: number; currency: string; status: "pending" | "processing" | "processed" | "sent" | "completed" | "failed" | "canceled"; description?: string | null; periodStart: string | null; periodEnd: string | null; createdAt: string; updatedAt?: string; initiatedAt: string | null; paidAt: string | null; failureReason?: string | null; mode: "internal" | "external" | null | null; method: "connect" | "stablecoin" | "paypal" | "tremendous" | "wire" | null | null; traceId?: string | null; partner: { id: string; name: string; email: string | null; image: string | null; defaultPayoutMethod: "connect" | "stablecoin" | "paypal" | "tremendous" | "wire" | null | null; payoutsEnabledAt: string | null; country: string | null; networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned"; groupId?: string | null; tenantId: string | null }; user?: { id: string; name: string | null; email: string | null; image: string | null } | null })[]>;

  /**
   * Create a referrals embed token for the given partner/tenant. The endpoint first attempts to locate an existing enrollment using the provided tenantId. If no enrollment is found, it resolves the partner by email and creates a new enrollment as needed. This results in an upsert-style flow that guarantees a valid enrollment and returns a usable embed token.
   */
  createReferralsEmbedToken: (input: {
    partnerId?: string;
    tenantId?: string;
    partner?: { name?: string | null; email: string; username?: string | null; image?: string | null; tenantId?: string; groupId?: string; tagIds?: (string)[]; tagNames?: (string)[]; country?: string | null; description?: string | null; linkProps?: { externalId?: string | null; tenantId?: string | null; prefix?: string; archived?: boolean; tagIds?: string | (string)[]; tagNames?: string | (string)[]; comments?: string | null; expiresAt?: string | null; expiredUrl?: string | null; password?: string | null; proxy?: boolean; title?: string | null; description?: string | null; image?: string | null; video?: string | null; rewrite?: boolean; ios?: string | null; android?: string | null; doIndex?: boolean; testVariants?: ({ url: string; percentage: number })[] | null; testStartedAt?: string | null; testCompletedAt?: string | null } };
  }) => Promise<{ publicToken: string; expires: string }>;

  /**
   * Retrieve a QR code for a link.
   */
  getQrCode: (input: {
    /** The URL to generate a QR code for. */
    url: string;
    /** The logo to include in the QR code. Can only be used with a paid plan on Dub. */
    logo?: string;
    /** The size of the QR code in pixels. Defaults to `600` if not provided. */
    size?: number;
    /** The level of error correction to use for the QR code. Defaults to `L` if not provided. */
    level?: "L" | "M" | "Q" | "H";
    /** The foreground color of the QR code in hex format. Defaults to `#000000` if not provided. */
    fgColor?: string;
    /** The background color of the QR code in hex format. Defaults to `#ffffff` for `png`. When omitted for `svg`, the background is transparent. */
    bgColor?: string;
    /** Whether to hide the logo in the QR code. Can only be used with a paid plan on Dub. */
    hideLogo?: boolean;
    /** The size of the margin around the QR code. Defaults to 2 if not provided. */
    margin?: number;
    /** DEPRECATED: Margin is included by default. Use the `margin` prop to customize the margin size. */
    includeMargin?: boolean;
    /** The format of the QR code. Defaults to `png` if not provided. */
    format?: "png" | "svg";
  }) => Promise<string>;

  /**
   * List all submissions for a specific bounty in your partner program.
   */
  listBountySubmissions: (input: {
    /** The unique ID of the bounty on Dub. Can be found in the URL of the bounty page, prefixed with `bnty_`. */
    bountyId: string;
    /** The status of the submissions to list. */
    status?: "draft" | "submitted" | "approved" | "rejected" | "partiallyApproved";
    /** The ID of the group to list submissions for. */
    groupId?: string;
    /** The ID of the partner to list submissions for. */
    partnerId?: string;
    /** The field to sort the submissions by. */
    sortBy?: "completedAt" | "performanceCount" | "socialMetricCount";
    /** The order to sort the submissions by. */
    sortOrder?: "asc" | "desc";
    /** The page number for pagination. The first page is `1`. */
    page?: number;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; bountyId: string; partnerId: string; description: string | null; urls: (string)[] | null; files: ({ url: string; fileName: string; size: number })[] | null; status: "draft" | "submitted" | "approved" | "rejected" | "partiallyApproved"; performanceCount: number | null; socialMetricCount: number | null; socialMetricsLastSyncedAt?: string | null; approvedSocialMetricThreshold?: number | null; createdAt: string; completedAt: string | null; reviewedAt: string | null; rejectionReason: string | null; rejectionNote: string | null; periodNumber: number })[]>;

  /**
   * Approve a bounty submission. Optionally specify a custom reward amount.
   */
  approveBountySubmission: (input: {
    /** The reward amount for the performance-based bounty. Applicable if the bounty reward amount is not set. */
    rewardAmount?: number | null;
    /** The ID of the bounty */
    bountyId: string;
    /** The ID of the bounty submission */
    submissionId: string;
  }) => Promise<{ id: string; bountyId: string; partnerId: string; description: string | null; urls: (string)[] | null; files: ({ url: string; fileName: string; size: number })[] | null; status: "draft" | "submitted" | "approved" | "rejected" | "partiallyApproved"; performanceCount: number | null; socialMetricCount: number | null; socialMetricsLastSyncedAt?: string | null; approvedSocialMetricThreshold?: number | null; createdAt: string; completedAt: string | null; reviewedAt: string | null; rejectionReason: string | null; rejectionNote: string | null; periodNumber: number }>;

  /**
   * Reject a bounty submission with a specified reason and optional note.
   */
  rejectBountySubmission: (input: {
    /** The reason for rejecting the submission. */
    rejectionReason?: "invalidProof" | "duplicateSubmission" | "outOfTimeWindow" | "didNotMeetCriteria" | "other";
    /** The note for rejecting the submission. */
    rejectionNote?: string;
    /** The ID of the bounty */
    bountyId: string;
    /** The ID of the bounty submission */
    submissionId: string;
  }) => Promise<{ id: string; bountyId: string; partnerId: string; description: string | null; urls: (string)[] | null; files: ({ url: string; fileName: string; size: number })[] | null; status: "draft" | "submitted" | "approved" | "rejected" | "partiallyApproved"; performanceCount: number | null; socialMetricCount: number | null; socialMetricsLastSyncedAt?: string | null; approvedSocialMetricThreshold?: number | null; createdAt: string; completedAt: string | null; reviewedAt: string | null; rejectionReason: string | null; rejectionNote: string | null; periodNumber: number }>;

  /**
   * Retrieve a paginated list of direct messages between your partner program and its partners, newest first.
   */
  listMessages: (input: {
    /** Only return messages with this partner. */
    partnerId?: string;
    /** Only return messages with the partner that has this ID in your system. */
    tenantId?: string;
    /** Only return messages sent by the partner (`partner`) or by your program (`program`). */
    sourceType?: "partner" | "program";
    /** Only return messages that are unread (`true`) or read (`false`) by the recipient. Without `sourceType`, this returns messages from partners. */
    unread?: boolean;
    /** If specified, the query only searches for results before this cursor. Mutually exclusive with `startingAfter`. */
    endingBefore?: string;
    /** If specified, the query only searches for results after this cursor. Mutually exclusive with `endingBefore`. */
    startingAfter?: string;
    /** The number of items per page. */
    pageSize?: number;
  }) => Promise<({ id: string; text: string; readInApp: string | null; readInEmail: string | null; createdAt: string; updatedAt: string; attachments: ({ name: string; size: number; type: string; url: string })[]; sourceType: "program" | "partner"; partner: { id: string; name: string; email: string | null; image: string | null } })[]>;

  /**
   * Send a direct message from your partner program to a partner. Until the partner replies, you can only send one message to a partner who isn't enrolled in your program. Sending a message marks the partner's unread messages to your program as read. You can send up to 10 messages a minute to the same partner.
   */
  createMessage: (input: {
    /** The ID of the partner to message. Takes precedence over `tenantId` if both are provided. */
    partnerId?: string | null;
    /** The ID of the partner in your system. If both `partnerId` and `tenantId` are not provided, an error will be thrown. */
    tenantId?: string | null;
    /** The text of the message. */
    text: string;
  }) => Promise<{ id: string; text: string; readInApp: string | null; readInEmail: string | null; createdAt: string; updatedAt: string; attachments: ({ name: string; size: number; type: string; url: string })[]; sourceType: "program" | "partner"; partner: { id: string; name: string; email: string | null; image: string | null } }>;
};

export * from "./schemas.js";
