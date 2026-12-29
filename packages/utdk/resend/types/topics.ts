import type { CreateTopicResponseSuccess, GetTopicResponseSuccess, ListTopicsResponseSuccess, RemoveTopicResponseSuccess, UpdateTopicResponseSuccess } from "./schemas.js";

export type TopicsOperations = {
  /**
   * Retrieve a list of topics
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListTopicsResponseSuccess>;

  /**
   * Create a new topic
   */
  create: (input: {
    /** The name of the topic. Max 50 characters. */
    name: string;
    /** The default subscription status for the topic. Cannot be changed after creation. */
    default_subscription: "opt_in" | "opt_out";
    /** A description of the topic. Max 200 characters. */
    description?: string;
    /** The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts. */
    visibility?: "public" | "private";
  }) => Promise<CreateTopicResponseSuccess>;

  /**
   * Retrieve a single topic
   */
  get: (input: {
    /** The Topic ID. */
    id: string;
  }) => Promise<GetTopicResponseSuccess>;

  /**
   * Update an existing topic
   */
  update: (input: {
    /** The name of the topic. Max 50 characters. */
    name?: string;
    /** A description of the topic. Max 200 characters. */
    description?: string;
    /** The visibility of the topic. */
    visibility?: "public" | "private";
    /** The Topic ID. */
    id: string;
  }) => Promise<UpdateTopicResponseSuccess>;

  /**
   * Remove an existing topic
   */
  remove: (input: {
    /** The Topic ID. */
    id: string;
  }) => Promise<RemoveTopicResponseSuccess>;
};
