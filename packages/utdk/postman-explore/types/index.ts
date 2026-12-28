import type { CategoryDetailResponse, CategoryListResponse, EntityCountResponse, NetworkEntityListResponse, SearchResponse, TeamListResponse } from "./schemas.js";

export type PostmanExploreClient = {
  /**
   * List public collections, workspaces, APIs, or flows with optional sorting, category filtering, and pagination. This is the primary browse endpoint powering postman.com/explore/collections. 
   */
  listNetworkEntities: (input: {
    /** Type of entity to browse */
    entityType: "collection" | "workspace" | "api" | "flow";
    /** Number of results per page */
    limit?: number;
    /** Pagination offset */
    offset?: number;
    /** Sort order for results */
    sort?: "popular" | "recent" | "featured" | "new" | "week" | "alltime";
    /** Filter by category ID (numeric, from categories endpoint) */
    categoryId?: number;
  }) => Promise<NetworkEntityListResponse>;

  /**
   * Returns aggregate counts of collections, workspaces, APIs, flows, notebooks, and teams.
   */
  getNetworkEntityCounts: (input: {
    flattenAPIVersions?: boolean;
  }) => Promise<EntityCountResponse>;

  /**
   * Search for collections, workspaces, requests, flows, and teams by text query. Supports filtering by entity type via queryIndices and pagination via from/size. This powers the search bar at postman.com/search. 
   */
  searchAll: (input: {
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
  }) => Promise<SearchResponse>;

  /**
   * Returns all categories used to organize the API network (e.g., AI, Communication, DevOps).
   */
  listCategories: (input: {
    /** Sort order */
    sort?: "spotlighted";
  }) => Promise<CategoryListResponse>;

  /**
   * Returns full details for a category by its URL slug.
   */
  getCategory: (input: {
    /** Category URL slug (e.g., artificial-intelligence, devops) */
    slug: string;
  }) => Promise<CategoryDetailResponse>;

  /**
   * Returns teams that publish collections and APIs on the network.
   */
  listTeams: (input: {
    limit?: number;
    sort?: "popular";
  }) => Promise<TeamListResponse>;
};

export * from "./schemas.js";
