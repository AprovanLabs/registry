/** Geo targeting information for the short link in JSON format `{[COUNTRY]: https://example.com }`. See https://d.to/geo for more information. */
export type LinkGeoTargeting = { [key: string]: string | undefined } | null;

export type AnalyticsCount = {
  /** The total number of clicks */
  clicks: number;
  /** The total number of leads */
  leads: number;
  /** The total number of sales */
  sales: number;
  /** The total amount of sales, in cents */
  saleAmount: number;
};

export type AnalyticsTimeseries = {
  /** The starting timestamp of the interval */
  start: string;
  /** The number of clicks in the interval */
  clicks: number;
  /** The number of leads in the interval */
  leads: number;
  /** The number of sales in the interval */
  sales: number;
  /** The total amount of sales in the interval, in cents */
  saleAmount: number;
};

export type AnalyticsContinents = {
  /** The 2-letter ISO 3166-1 code representing the continent associated with the location of the user. */
  continent: "AF" | "AN" | "AS" | "EU" | "NA" | "OC" | "SA";
  /** The number of clicks from this continent */
  clicks: number;
  /** The number of leads from this continent */
  leads: number;
  /** The number of sales from this continent */
  sales: number;
  /** The total amount of sales from this continent, in cents */
  saleAmount: number;
};

export type AnalyticsCountries = {
  /** The 2-letter ISO 3166-1 country code of the country. Learn more: https://d.to/geo */
  country: string;
  region: "*";
  city: "*";
  /** The number of clicks from this country */
  clicks: number;
  /** The number of leads from this country */
  leads: number;
  /** The number of sales from this country */
  sales: number;
  /** The total amount of sales from this country, in cents */
  saleAmount: number;
};

export type AnalyticsRegions = {
  /** The 2-letter ISO 3166-1 country code of the country. Learn more: https://d.to/geo */
  country: string;
  /** The 2-letter ISO 3166-2 region code of the region. */
  region: string;
  city: "*";
  /** The number of clicks from this region */
  clicks: number;
  /** The number of leads from this region */
  leads: number;
  /** The number of sales from this region */
  sales: number;
  /** The total amount of sales from this region, in cents */
  saleAmount: number;
};

export type AnalyticsCities = {
  /** The 2-letter ISO 3166-1 country code of the country where this city is located. Learn more: https://d.to/geo */
  country: string;
  /** The 2-letter ISO 3166-2 region code representing the region associated with the location of the user. */
  region: string;
  /** The name of the city */
  city: string;
  /** The number of clicks from this city */
  clicks: number;
  /** The number of leads from this city */
  leads: number;
  /** The number of sales from this city */
  sales: number;
  /** The total amount of sales from this city, in cents */
  saleAmount: number;
};

export type AnalyticsDevices = {
  /** The name of the device */
  device: string;
  /** The number of clicks from this device */
  clicks: number;
  /** The number of leads from this device */
  leads: number;
  /** The number of sales from this device */
  sales: number;
  /** The total amount of sales from this device, in cents */
  saleAmount: number;
};

export type AnalyticsBrowsers = {
  /** The name of the browser */
  browser: string;
  /** The number of clicks from this browser */
  clicks: number;
  /** The number of leads from this browser */
  leads: number;
  /** The number of sales from this browser */
  sales: number;
  /** The total amount of sales from this browser, in cents */
  saleAmount: number;
};

export type AnalyticsOs = {
  /** The name of the OS */
  os: string;
  /** The number of clicks from this OS */
  clicks: number;
  /** The number of leads from this OS */
  leads: number;
  /** The number of sales from this OS */
  sales: number;
  /** The total amount of sales from this OS, in cents */
  saleAmount: number;
};

export type AnalyticsTriggers = {
  /** The type of trigger method: link click, QR scan, page view, deep link or direct attribution */
  trigger: "qr" | "link" | "pageview" | "deeplink" | "direct";
  /** The number of clicks from this trigger method */
  clicks: number;
  /** The number of leads from this trigger method */
  leads: number;
  /** The number of sales from this trigger method */
  sales: number;
  /** The total amount of sales from this trigger method, in cents */
  saleAmount: number;
};

export type AnalyticsEventNames = {
  /** The name of the conversion event (lead or sale) */
  eventName: string;
  /** The number of clicks from this event name */
  clicks: number;
  /** The number of leads from this event name */
  leads: number;
  /** The number of sales from this event name */
  sales: number;
  /** The total amount of sales from this event name, in cents */
  saleAmount: number;
};

export type AnalyticsReferers = {
  /** The name of the referer. If unknown, this will be `(direct)` */
  referer: string;
  /** The number of clicks from this referer */
  clicks: number;
  /** The number of leads from this referer */
  leads: number;
  /** The number of sales from this referer */
  sales: number;
  /** The total amount of sales from this referer, in cents */
  saleAmount: number;
};

export type AnalyticsRefererUrls = {
  /** The full URL of the referer. If unknown, this will be `(direct)` */
  refererUrl: string;
  /** The number of clicks from this referer to this URL */
  clicks: number;
  /** The number of leads from this referer to this URL */
  leads: number;
  /** The number of sales from this referer to this URL */
  sales: number;
  /** The total amount of sales from this referer to this URL, in cents */
  saleAmount: number;
};

export type AnalyticsTopLinks = {
  /** The unique ID of the short link */
  link: string;
  /** The unique ID of the short link */
  id: string;
  /** The domain of the short link */
  domain: string;
  /** The key of the short link */
  key: string;
  /** The short link URL */
  shortLink: string;
  /** The destination URL of the short link */
  url: string;
  /** The custom link preview title (og:title) */
  title?: string | null;
  /** The comments of the short link */
  comments?: string | null;
  /** The ID of the folder that the link belongs to (if applicable) */
  folderId?: string | null;
  /** The ID of the partner that the link belongs to (if applicable) */
  partnerId?: string | null;
  /** The creation timestamp of the short link */
  createdAt: string;
  /** The number of clicks from this link */
  clicks: number;
  /** The number of leads from this link */
  leads: number;
  /** The number of sales from this link */
  sales: number;
  /** The total amount of sales from this link, in cents */
  saleAmount: number;
};

export type AnalyticsTopUrls = {
  /** The full destination URL (including query parameters) */
  url: string;
  /** The number of clicks from this URL */
  clicks: number;
  /** The number of leads from this URL */
  leads: number;
  /** The number of sales from this URL */
  sales: number;
  /** The total amount of sales from this URL, in cents */
  saleAmount: number;
};

export type NetworkPartner = {
  /** The partner's unique ID on Dub. */
  id: string;
  /** The partner's full legal name. */
  name: string;
  /** If the partner profile type is a company, this is the partner's legal company name. */
  companyName: string | null;
  /** The partner's country (required for tax purposes). */
  country: string | null;
  /** The partner's profile type on Dub. */
  profileType: "individual" | "company";
  /** The partner's avatar image. */
  image: string | null;
  /** A brief description of the partner and their background. */
  description?: string | null;
  /** The date when the partner was created on Dub. */
  createdAt: string;
  /** The partner's network status on Dub. */
  networkStatus: "draft" | "submitted" | "approved" | "rejected" | "trusted" | "banned";
  /** The partner's monthly traffic. */
  monthlyTraffic?: "ZeroToOneThousand" | "OneThousandToTenThousand" | "TenThousandToFiftyThousand" | "FiftyThousandToOneHundredThousand" | "OneHundredThousandPlus" | null | null;
  /** The partner's preferred earning structures. */
  preferredEarningStructures?: ("Revenue_Share" | "Per_Lead" | "Per_Sale" | "Per_Click" | "One_Time_Payment")[];
  /** The partner's sales channels. */
  salesChannels?: ("Blogs" | "Coupons" | "Direct_Reselling" | "Newsletters" | "Social_Media" | "Events" | "Company_Referrals")[];
  /** The partner's identity verification status. Null means not yet initiated. */
  identityVerificationStatus: "started" | "submitted" | "approved" | "declined" | "resubmissionRequested" | "expired" | "abandoned" | "review" | null | null;
  /** The date when the partner's identity was verified. */
  identityVerifiedAt: string | null;
  /** The date when you starred the partner. */
  starredAt: string | null;
  /** The date when you invited the partner to your program. */
  invitedAt: string | null;
  /** The date when you ignored the partner. */
  ignoredAt: string | null;
  /** The date when the partner joined your program from an invite. */
  recruitedAt: string | null;
  /** The categories of the programs the partner is approved in. Only set for the `discover` status. */
  categories: ("AI" | "Development" | "Design" | "Productivity" | "Finance" | "Marketing" | "Ecommerce" | "Security" | "Education" | "Health" | "Consumer" | "Support")[];
  /** The partner's website and social profiles, including when each was verified and audience stats (subscribers, views, and posts). */
  platforms: ({ type: "website" | "youtube" | "twitter" | "linkedin" | "instagram" | "tiktok"; identifier: string; verifiedAt: string | null; subscribers: number; posts: number; views: number })[];
};

export type PartnerAnalyticsCount = {
  /** The total number of clicks */
  clicks: number;
  /** The total number of leads */
  leads: number;
  /** The total number of sales */
  sales: number;
  /** The total amount of sales, in cents */
  saleAmount: number;
  earnings: number;
};

export type PartnerAnalyticsTimeseries = {
  /** The starting timestamp of the interval */
  start: string;
  /** The number of clicks in the interval */
  clicks: number;
  /** The number of leads in the interval */
  leads: number;
  /** The number of sales in the interval */
  sales: number;
  /** The total amount of sales in the interval, in cents */
  saleAmount: number;
  earnings: number;
};

export type PartnerAnalyticsTopLinks = {
  /** The unique ID of the short link */
  link: string;
  /** The unique ID of the short link */
  id: string;
  /** The domain of the short link */
  domain: string;
  /** The key of the short link */
  key: string;
  /** The short link URL */
  shortLink: string;
  /** The destination URL of the short link */
  url: string;
  /** The custom link preview title (og:title) */
  title?: string | null;
  /** The comments of the short link */
  comments?: string | null;
  /** The ID of the folder that the link belongs to (if applicable) */
  folderId?: string | null;
  /** The ID of the partner that the link belongs to (if applicable) */
  partnerId?: string | null;
  /** The creation timestamp of the short link */
  createdAt: string;
  /** The number of clicks from this link */
  clicks: number;
  /** The number of leads from this link */
  leads: number;
  /** The number of sales from this link */
  sales: number;
  /** The total amount of sales from this link, in cents */
  saleAmount: number;
  earnings: number;
};

export type LinkSchema = {
  /** The unique ID of the short link. */
  id: string;
  /** The domain of the short link. If not provided, the primary domain for the workspace will be used (or `dub.sh` if the workspace has no domains). */
  domain: string;
  /** The short link slug. If not provided, a random 7-character slug will be generated. */
  key: string;
  /** The destination URL of the short link. */
  url: string;
  /** Whether to track conversions for the short link. */
  trackConversion: boolean;
  /** The ID of the link in your database. If set, it can be used to identify the link in future API requests (must be prefixed with 'ext_' when passed as a query parameter). This key is unique across your workspace. */
  externalId: string | null;
  /** The ID of the tenant that created the link inside your system. If set, it can be used to fetch all links for a tenant. */
  tenantId: string | null;
  /** The ID of the program the short link is associated with. */
  programId: string | null;
  /** The ID of the partner the short link is associated with. */
  partnerId: string | null;
  /** Whether the short link is archived. */
  archived: boolean;
  /** The date and time when the short link will expire in ISO-8601 format. */
  expiresAt: string | null;
  /** The URL to redirect to when the short link has expired. */
  expiredUrl: string | null;
  /** The date and time when the short link was disabled. When a short link is disabled, it will redirect to its domain's not found URL, and its stats will be excluded from your overall stats. */
  disabledAt: string | null;
  /** The password required to access the destination URL of the short link. */
  password: string | null;
  /** Whether the short link uses Custom Link Previews feature. */
  proxy: boolean;
  /** The title of the short link. Will be used for Custom Link Previews if `proxy` is true. */
  title: string | null;
  /** The description of the short link. Will be used for Custom Link Previews if `proxy` is true. */
  description: string | null;
  /** The image of the short link. Will be used for Custom Link Previews if `proxy` is true. */
  image: string | null;
  /** The custom link preview video (og:video). Will be used for Custom Link Previews if `proxy` is true. Learn more: https://d.to/og */
  video: string | null;
  /** Whether the short link uses link cloaking. */
  rewrite: boolean;
  /** Whether to allow search engines to index the short link. */
  doIndex: boolean;
  /** The iOS destination URL for the short link for iOS device targeting. */
  ios: string | null;
  /** The Android destination URL for the short link for Android device targeting. */
  android: string | null;
  /** Geo targeting information for the short link in JSON format `{[COUNTRY]: https://example.com }`. See https://d.to/geo for more information. */
  geo: { [key: string]: string | undefined } | null;
  /** Whether the short link's stats are publicly accessible. */
  publicStats: boolean;
  /** The tags assigned to the short link. */
  tags: (LinkTagSchemaOutput)[] | null;
  /** The unique ID of the folder assigned to the short link. */
  folderId: string | null;
  /** The comments for the short link. */
  comments: string | null;
  /** The full URL of the short link, including the https protocol (e.g. `https://dub.sh/try`). */
  shortLink: string;
  /** The full URL of the QR code for the short link (e.g. `https://api.dub.co/qr?url=https://dub.sh/try`). */
  qrCode: string;
  /** The UTM source of the short link. */
  utm_source: string | null;
  /** The UTM medium of the short link. */
  utm_medium: string | null;
  /** The UTM campaign of the short link. */
  utm_campaign: string | null;
  /** The UTM term of the short link. */
  utm_term: string | null;
  /** The UTM content of the short link. */
  utm_content: string | null;
  /** An array of A/B test URLs and the percentage of traffic to send to each URL. */
  testVariants?: ({ url: string; percentage: number })[] | null;
  /** The date and time when the tests started. */
  testStartedAt?: string | null;
  /** The date and time when the tests were or will be completed. */
  testCompletedAt?: string | null;
  /** The user ID of the creator of the short link. */
  userId: string | null;
  /** The workspace ID of the short link. */
  workspaceId: string;
  /** The number of clicks on the short link. */
  clicks: number;
  /** The number of leads the short link has generated. */
  leads: number;
  /** The number of leads that converted to paying customers. */
  conversions: number;
  /** The total number of sales (includes recurring sales) generated by the short link. */
  sales: number;
  /** The total dollar value of sales (in cents) generated by the short link. */
  saleAmount: number;
  /** The date and time when the short link was last clicked. */
  lastClicked: string | null;
  /** The date and time when the short link was created. */
  createdAt: string;
  /** The date and time when the short link was last updated. */
  updatedAt: string;
  /** Deprecated: Use `tags` instead. The unique ID of the tag assigned to the short link. */
  tagId: string | null;
  /** Deprecated: Use `workspaceId` instead. The project ID of the short link. */
  projectId: string;
  /** Deprecated: You can now enable link.clicked webhooks for all links in a workspace or folder without passing this field manually. An array of webhook IDs to trigger when the link is clicked. These webhooks will receive click event data. */
  webhookIds: (string)[];
};

export type FolderSchema = {
  /** The unique ID of the folder. */
  id: string;
  /** The name of the folder. */
  name: string;
  /** The description of the folder. */
  description: string | null;
  type: "default" | "mega";
  /** The workspace-level access level settings for the folder. Default is `write` which allows full access to the folder for all team members. The other options are `read` (view-only access) and `null` (no access) and are only available on Business plans and above. */
  accessLevel: "write" | "read" | null | null;
  /** The date the folder was created. */
  createdAt: string;
  /** The date the folder was updated. */
  updatedAt: string;
};

export type DomainSchema = {
  /** The unique identifier of the domain. */
  id: string;
  /** The domain name. */
  slug: string;
  /** Whether the domain is verified. */
  verified: boolean;
  /** Whether the domain is the primary domain for the workspace. */
  primary: boolean;
  /** Whether the domain is archived. */
  archived: boolean;
  /** Provide context to your teammates in the link creation modal by showing them an example of a link to be shortened. */
  placeholder: string | null;
  /** The URL to redirect to when a link under this domain has expired. */
  expiredUrl: string | null;
  /** The URL to redirect to when a link under this domain doesn't exist. */
  notFoundUrl: string | null;
  /** The logo of the domain. */
  logo: string | null;
  /** assetLinks.json configuration file (for deep link support on Android). */
  assetLinks: string | null;
  /** apple-app-site-association configuration file (for deep link support on iOS). */
  appleAppSiteAssociation: string | null;
  /** The date the domain was created. */
  createdAt: string;
  /** The date the domain was last updated. */
  updatedAt: string;
  /** The registered domain record. */
  registeredDomain: { id: string; autoRenewalDisabledAt: string | null; createdAt: string; expiresAt: string; renewalFee: number } | null;
};

export type DiscountCodeSchema = {
  /** The unique ID of the discount code. */
  id: string;
  /** The alphanumeric discount code that customers can apply at checkout. */
  code: string;
  /** The ID of the discount this code belongs to. */
  discountId: string | null;
  /** The ID of the partner this discount code is assigned to. */
  partnerId: string;
  /** The ID of the partner's referral link this discount code is associated with. */
  linkId: string;
  /** When this discount code was disabled, which happens when a partner is banned or deactivated. We don't delete the discount code to avoid another partner claiming a banned/deactivated code (abuse vector). */
  disabledAt?: string | null;
};

export type LinkTagSchemaOutput = {
  /** The unique ID of the tag. */
  id: string;
  /** The name of the tag. */
  name: string;
  /** The color of the tag. */
  color: "red" | "yellow" | "green" | "blue" | "purple" | "brown" | "gray" | "pink";
};

export type LinkErrorSchema = {
  /** The link that caused the error. */
  link: unknown;
  /** The error message. */
  error: string;
  /** The error code. */
  code: "bad_request" | "unauthorized" | "forbidden" | "exceeded_limit" | "not_found" | "conflict" | "invite_pending" | "invite_expired" | "unprocessable_entity" | "rate_limit_exceeded" | "internal_server_error" | "service_unavailable";
};
