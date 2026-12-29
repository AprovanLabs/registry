import type { CreateSegmentResponseSuccess, GetSegmentResponseSuccess, ListContactsResponseSuccess, ListSegmentsResponseSuccess, RemoveSegmentResponseSuccess, UpdateSegmentResponseSuccess } from "./schemas.js";

export type SegmentsOperations = {
  /**
   * Retrieve a list of segments
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListSegmentsResponseSuccess>;

  /**
   * Create a new segment
   */
  create: (input: {
    /** The name of the segment. */
    name: string;
    /** The ID of the audience this segment belongs to. */
    audience_id?: string;
    /** Filter conditions for the segment. */
    filter?: { [key: string]: unknown };
  }) => Promise<CreateSegmentResponseSuccess>;

  /**
   * Retrieve a single segment
   */
  get: (input: {
    /** The Segment ID. */
    id: string;
  }) => Promise<GetSegmentResponseSuccess>;

  /**
   * Update an existing segment
   */
  update: (input: {
    /** The name of the segment. */
    name: string;
    /** The Segment ID. */
    id: string;
  }) => Promise<UpdateSegmentResponseSuccess>;

  /**
   * Remove an existing segment
   */
  remove: (input: {
    /** The Segment ID. */
    id: string;
  }) => Promise<RemoveSegmentResponseSuccess>;

  /**
   * Retrieve a list of contacts in a segment
   */
  listContacts: (input: {
    /** The Segment ID. */
    id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListContactsResponseSuccess>;
};
