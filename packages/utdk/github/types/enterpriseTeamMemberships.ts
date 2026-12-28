import type { SimpleUser } from "./schemas.js";

export type EnterpriseTeamMembershipsOperations = {
  /**
   * Lists all team members in an enterprise team.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#list-members-in-an-enterprise-team
   */
  list: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Add multiple team members to an enterprise team.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#bulk-add-team-members
   */
  bulkAdd: (input: {
    /** The GitHub user handles to add to the team. */
    usernames: (string)[];
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Remove multiple team members from an enterprise team.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#bulk-remove-team-members
   */
  bulkRemove: (input: {
    /** The GitHub user handles to be removed from the team. */
    usernames: (string)[];
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Returns whether the user is a member of the enterprise team.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#get-enterprise-team-membership
   */
  get: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<SimpleUser>;

  /**
   * Add a team member to an enterprise team.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#add-team-member
   */
  add: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<SimpleUser>;

  /**
   * Remove membership of a specific user from a particular team in an enterprise.
   * @see https://docs.github.com/rest/enterprise-teams/enterprise-team-members#remove-team-membership
   */
  remove: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The slug version of the enterprise team name. You can also substitute this value with the enterprise team id. */
    "enterprise-team": string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;
};
