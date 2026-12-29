import type { Part5CollectionResponsePublicOwnerForwardPaging, Part5PublicOwner } from "./schemas.js";

export type OwnersOperations = {
  /**
   * Retrieve a paginated list of owners from your HubSpot account. This endpoint allows filtering by email and supports pagination through the 'after' parameter. You can also specify the maximum number of results per page and choose to include archived owners in the response.
   */
  list: (input: {
    /** The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results. */
    after?: string;
    /** Whether to return only results that have been archived. */
    archived?: boolean;
    /** Filter by email address (optional) */
    email?: string;
    /** The maximum number of results to display per page. */
    limit?: number;
  }) => Promise<Part5CollectionResponsePublicOwnerForwardPaging>;

  /**
   * Retrieve details of a specific owner using either their 'id' or 'userId'.
   */
  get: (input: {
    /** The unique identifier of the owner to retrieve. */
    ownerId: number;
    /** Whether to return only results that have been archived. */
    archived?: boolean;
    /** Specifies which property to use for identifying the owner. Valid values are 'id' or 'userId'. Defaults to 'id'. */
    idProperty?: "id" | "userId";
  }) => Promise<Part5PublicOwner>;
};
