import type { InteractionExpiry, InteractionGroup, InteractionLimitResponse, SimpleUser } from "./schemas.js";

export type InteractionsOperations = {
  /**
   * Shows which type of GitHub user can interact with this organization and when the restriction expires. If there is no restrictions, you will see an empty response.
   * @see https://docs.github.com/rest/interactions/orgs#get-interaction-restrictions-for-an-organization
   */
  getRestrictionsForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<InteractionLimitResponse | { [key: string]: unknown }>;

  /**
   * Temporarily restricts interactions to a certain type of GitHub user in any public repository in the given organization. You must be an organization owner to set these restrictions. Setting the interaction limit at the organization level will overwrite any interaction limits that are set for individual repositories owned by the organization.
   * @see https://docs.github.com/rest/interactions/orgs#set-interaction-restrictions-for-an-organization
   */
  setRestrictionsForOrg: (input: {
    limit: InteractionGroup;
    expiry?: InteractionExpiry;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<InteractionLimitResponse>;

  /**
   * Removes all interaction restrictions from public repositories in the given organization. You must be an organization owner to remove restrictions.
   * @see https://docs.github.com/rest/interactions/orgs#remove-interaction-restrictions-for-an-organization
   */
  removeRestrictionsForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Shows which type of GitHub user can interact with this repository and when the restriction expires. If there are no restrictions, you will see an empty response.
   * @see https://docs.github.com/rest/interactions/repos#get-interaction-restrictions-for-a-repository
   */
  getRestrictionsForRepo: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<InteractionLimitResponse | { [key: string]: unknown }>;

  /**
   * Temporarily restricts interactions to a certain type of GitHub user within the given repository. You must have owner or admin access to set these restrictions. If an interaction limit is set for the user or organization that owns this repository, you will receive a `409 Conflict` response and will not be able to use this endpoint to change the interaction limit for a single repository.
   * @see https://docs.github.com/rest/interactions/repos#set-interaction-restrictions-for-a-repository
   */
  setRestrictionsForRepo: (input: {
    limit: InteractionGroup;
    expiry?: InteractionExpiry;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<InteractionLimitResponse>;

  /**
   * Removes all interaction restrictions from the given repository. You must have owner or admin access to remove restrictions. If the interaction limit is set for the user or organization that owns this repository, you will receive a `409 Conflict` response and will not be able to use this endpoint to change the interaction limit for a single repository.
   * @see https://docs.github.com/rest/interactions/repos#remove-interaction-restrictions-for-a-repository
   */
  removeRestrictionsForRepo: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Lists the users that are on the pull request creation cap bypass list for a repository. Users on this list can create pull requests regardless of any configured pull request creation cap.  Only users with maintainer permissions can view the bypass list.
   * @see https://docs.github.com/rest/interactions/repos#get-pull-request-creation-cap-bypass-list-for-a-repository
   */
  getPullRequestBypassListForRepo: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Adds users to the pull request creation cap bypass list for a repository. Users on this list can create pull requests regardless of any configured pull request creation cap.  Only users with maintainer permissions can modify the bypass list. You can add a maximum of 100 users per request. The bypass list can only hold a maximum of 100 users.
   * @see https://docs.github.com/rest/interactions/repos#add-users-to-the-pull-request-creation-cap-bypass-list-for-a-repository
   */
  setPullRequestBypassListForRepo: (input: {
    /** A list of user logins to add or remove from the bypass list. */
    users: (string)[];
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Removes users from the pull request creation cap bypass list for a repository. Removed users will be subject to any configured pull request creation cap.  Only users with maintainer permissions can modify the bypass list. You can remove a maximum of 100 users per request.
   * @see https://docs.github.com/rest/interactions/repos#remove-users-from-the-pull-request-creation-cap-bypass-list-for-a-repository
   */
  removePullRequestBypassListForRepo: (input: {
    /** A list of user logins to add or remove from the bypass list. */
    users: (string)[];
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Gets the pull request creation cap configuration for a repository. The cap limits the number of open pull requests a user can have at one time.  Only users with admin access to the repository can view the cap configuration.
   * @see https://docs.github.com/rest/interactions/repos#get-pull-request-creation-cap-for-a-repository
   */
  getPullRequestCreationCapForRepo: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<{ enabled: boolean; max_open_pull_requests: number }>;

  /**
   * Updates the pull request creation cap for a repository. The cap limits the number of open pull requests a user can have at one time.  Only users with admin access to the repository can configure the cap.
   * @see https://docs.github.com/rest/interactions/repos#update-pull-request-creation-cap-for-a-repository
   */
  updatePullRequestCreationCapForRepo: (input: {
    /** Whether the pull request creation cap is enabled */
    enabled: boolean;
    /** The maximum number of open pull requests a user can have at one time */
    max_open_pull_requests?: number;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<{ enabled: boolean; max_open_pull_requests: number }>;

  /**
   * Shows which type of GitHub user can interact with your public repositories and when the restriction expires.
   * @see https://docs.github.com/rest/interactions/user#get-interaction-restrictions-for-your-public-repositories
   */
  getRestrictionsForAuthenticatedUser: () => Promise<InteractionLimitResponse | { [key: string]: unknown }>;

  /**
   * Temporarily restricts which type of GitHub user can interact with your public repositories. Setting the interaction limit at the user level will overwrite any interaction limits that are set for individual repositories owned by the user.
   * @see https://docs.github.com/rest/interactions/user#set-interaction-restrictions-for-your-public-repositories
   */
  setRestrictionsForAuthenticatedUser: (input: {
    limit: InteractionGroup;
    expiry?: InteractionExpiry;
  }) => Promise<InteractionLimitResponse>;

  /**
   * Removes any interaction restrictions from your public repositories.
   * @see https://docs.github.com/rest/interactions/user#remove-interaction-restrictions-from-your-public-repositories
   */
  removeRestrictionsForAuthenticatedUser: () => Promise<undefined>;
};
