import type { DocumentsSource, GroupBy, RankingMetric, RetrievalMode, SearchResponse } from "./schemas.js";

export type DocumentsOperations = {
  /**
   * Search for content related to the query within the given collections.
   */
  search: (input: {
    /** Optional metadata filter string to apply to search results. Uses AIP-160 filter syntax for querying document metadata. Supports comparison operators: `=`, `!=`, `>`, `>=`, `<`, `<=` Supports logical operators: `AND`, `OR` Supports range syntax: `field:10..20` (inclusive) Examples: `author = "John"` or `year > 2020 AND category = "finance"` */
    filter?: string | null;
    group_by?: null | GroupBy;
    /** User-defined instructions to be included in the search query. Defaults to generic search instructions. */
    instructions?: string | null;
    /** The number of chunks to return. Will always return the top matching chunks. Optional, defaults to 10. */
    limit?: number | null;
    /** The query to search for which will be embedded using the same embedding model as the one used for the source to query. */
    query: string;
    ranking_metric?: null | RankingMetric;
    retrieval_mode?: null | RetrievalMode;
    /** The source to query. */
    source: DocumentsSource;
  }) => Promise<SearchResponse>;
};
