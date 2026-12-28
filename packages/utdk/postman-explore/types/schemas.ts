/** A public entity (collection, workspace, API, or flow) on the Postman API Network */
export type NetworkEntity = {
  /** Internal network entity ID */
  id?: number;
  /** Unique entity identifier (format varies by type) */
  entityId?: string;
  entityType?: "collection" | "workspace" | "api" | "flow";
  /** Display name of the entity */
  name?: string;
  /** Short summary */
  summary?: string;
  /** Full description (may contain HTML/Markdown) */
  description?: string;
  type?: "public";
  metrics?: (Metric)[];
  publisherType?: "team" | "user";
  publisherId?: number;
  createdBy?: number;
  createdAt?: string;
  updatedAt?: string;
  categories?: (CategorySummary)[];
  tags?: (string)[];
  meta?: { publisherId?: string; workspaceId?: string; publisherType?: string; workspaceSlug?: string };
  /** URL to view this entity on postman.com */
  redirectURL?: string;
  /** V2 URL with slug-based path */
  redirectURLV2?: string;
};

export type Metric = {
  metricName?: "forkCount" | "monthForkCount" | "monthViewCount" | "monthWatchCount" | "publicViewCount" | "viewCount" | "watchCount" | "weekForkCount" | "weekViewCount" | "weekWatchCount";
  metricValue?: number;
};

export type CategorySummary = {
  id?: number;
  slug?: string;
  name?: string;
  isDeleted?: boolean;
};

export type Category = {
  id?: number;
  name?: string;
  summary?: string;
  description?: string;
  heroImageURL?: string;
  iconURL?: string;
  slug?: string;
  createdAt?: string;
  updatedAt?: string;
  publicURL?: string;
};

export type Team = {
  id?: string;
  name?: string;
  description?: string;
  categories?: (CategorySummary)[];
  tags?: (string)[];
  profileURL?: string;
  publicURL?: string;
  createdAt?: string;
  updatedAt?: string;
  metrics?: ({ team?: string; viewCount?: number; teamPublisherScore?: number; apinetworkentityCount?: number; collectionCount?: number; apiCount?: number; workspaceCount?: number })[];
};

export type SearchRequest = {
  /** Search query text */
  queryText: string;
  /** Number of results to return */
  size: number;
  /** Pagination offset */
  from?: number;
  /** Search domain scope */
  domain?: "all" | "public";
  /** Entity types to search across */
  queryIndices: ("runtime.collection" | "collaboration.workspace" | "runtime.request" | "flow.flow" | "apinetwork.team")[];
  mergeEntities?: boolean;
  nested?: boolean;
  nonNestedRequests?: boolean;
  /** Additional filters (empty object for no filters) */
  filter?: { [key: string]: unknown };
};

export type SearchResult = {
  /** Relevance score */
  score?: number;
  /** Normalized relevance score */
  normalizedScore?: number;
  document?: { id?: string; name?: string; summary?: string; entityType?: "collection" | "workspace" | "request" | "flow" | "team"; documentType?: string; isPublic?: boolean; isPublisherVerified?: boolean; publisherName?: string; publisherHandle?: string; publisherType?: "team" | "user"; publisherLogo?: string; categories?: ({ [key: string]: unknown })[]; tags?: (string)[]; views?: number; forkCount?: number; watcherCount?: number; requestCount?: number; workspaces?: ({ id?: string; name?: string; slug?: string; visibilityStatus?: string })[] };
};

export type NetworkEntityListResponse = {
  data?: (NetworkEntity)[];
  meta?: { limit?: number; offset?: number; count?: number; totalCount?: number; publisherInfo?: { [key: string]: unknown }; model?: string; action?: string };
};

export type EntityCountResponse = {
  data?: { apiCount?: number; collectionCount?: number; flowCount?: number; notebookCount?: number; workspaceCount?: number; teamCount?: number };
  meta?: { [key: string]: unknown };
};

export type CategoryListResponse = {
  data?: (Category)[];
};

export type CategoryDetailResponse = {
  data?: Category;
};

export type TeamListResponse = {
  data?: (Team)[];
};

export type SearchResponse = {
  data?: (SearchResult)[];
  meta?: { total?: number; nextCursor?: string };
};

export type ErrorResponse = {
  name?: string;
  message?: string;
};

export type RateLimitError = {
  error?: "rateLimited";
  message?: string;
};
