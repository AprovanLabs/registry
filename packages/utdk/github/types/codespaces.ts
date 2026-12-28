import type { Codespace, CodespaceExportDetails, CodespaceMachine, CodespaceWithFullRepository, CodespacesOrgSecret, CodespacesPermissionsCheckForDevcontainer, CodespacesPublicKey, CodespacesSecret, CodespacesUserPublicKey, EmptyObject, MinimalRepository, RepoCodespacesSecret, SimpleUser } from "./schemas.js";

export type CodespacesOperations = {
  /**
   * Lists the codespaces associated to a specified organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#list-codespaces-for-the-organization
   */
  listInOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; codespaces: (Codespace)[] }>;

  /**
   * Sets which users can access codespaces in an organization. This is synonymous with granting or revoking codespaces access permissions for users according to the visibility. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#manage-access-control-for-organization-codespaces
   */
  setCodespacesAccess: (input: {
    /** Which users can access codespaces in the organization. `disabled` means that no users can access codespaces in the organization. */
    visibility: "disabled" | "selected_members" | "all_members" | "all_members_and_outside_collaborators";
    /** The usernames of the organization members who should have access to codespaces in the organization. Required when `visibility` is `selected_members`. The provided list of usernames will replace any existing value. */
    selected_usernames?: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Codespaces for the specified users will be billed to the organization.  To use this endpoint, the access settings for the organization must be set to `selected_members`. For information on how to change this setting, see "[Manage access control for organization codespaces](https://docs.github.com/rest/codespaces/organizations#manage-access-control-for-organization-codespaces)."  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#add-users-to-codespaces-access-for-an-organization
   */
  setCodespacesAccessUsers: (input: {
    /** The usernames of the organization members and outside collaborators whose codespaces should be billed to the organization. */
    selected_usernames: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Codespaces for the specified users will no longer be billed to the organization.  To use this endpoint, the access settings for the organization must be set to `selected_members`. For information on how to change this setting, see "[Manage access control for organization codespaces](https://docs.github.com/rest/codespaces/organizations#manage-access-control-for-organization-codespaces)."  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#remove-users-from-codespaces-access-for-an-organization
   */
  deleteCodespacesAccessUsers: (input: {
    /** The usernames of the organization members and outside collaborators whose codespaces should not be billed to the organization. */
    selected_usernames: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Lists all Codespaces development environment secrets available at the organization-level without revealing their encrypted values.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#list-organization-secrets
   */
  listOrgSecrets: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; secrets: (CodespacesOrgSecret)[] }>;

  /**
   * Gets a public key for an organization, which is required in order to encrypt secrets. You need to encrypt the value of a secret before you can create or update secrets. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#get-an-organization-public-key
   */
  getOrgPublicKey: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CodespacesPublicKey>;

  /**
   * Gets an organization development environment secret without revealing its encrypted value.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#get-an-organization-secret
   */
  getOrgSecret: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<CodespacesOrgSecret>;

  /**
   * Creates or updates an organization development environment secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)."  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret
   */
  createOrUpdateOrgSecret: (input: {
    /** The value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an organization public key](https://docs.github.com/rest/codespaces/organization-secrets#get-an-organization-public-key) endpoint. */
    encrypted_value?: string;
    /** The ID of the key you used to encrypt the secret. */
    key_id?: string;
    /** Which type of organization repositories have access to the organization secret. `selected` means only the repositories specified by `selected_repository_ids` can access the secret. */
    visibility: "all" | "private" | "selected";
    /** An array of repository IDs that can access the organization secret. You can only provide a list of repository IDs when the `visibility` is set to `selected`. You can manage the list of selected repositories using the [List selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#list-selected-repositories-for-an-organization-secret), [Set selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#set-selected-repositories-for-an-organization-secret), and [Remove selected repository from an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#remove-selected-repository-from-an-organization-secret) endpoints. */
    selected_repository_ids?: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<EmptyObject>;

  /**
   * Deletes an organization development environment secret using the secret name.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#delete-an-organization-secret
   */
  deleteOrgSecret: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<undefined>;

  /**
   * Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#list-selected-repositories-for-an-organization-secret
   */
  listSelectedReposForOrgSecret: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<{ total_count: number; repositories: (MinimalRepository)[] }>;

  /**
   * Replaces all repositories for an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret).  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#set-selected-repositories-for-an-organization-secret
   */
  setSelectedReposForOrgSecret: (input: {
    /** An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can add and remove individual repositories using the [Set selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#set-selected-repositories-for-an-organization-secret) and [Remove selected repository from an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#remove-selected-repository-from-an-organization-secret) endpoints. */
    selected_repository_ids: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<undefined>;

  /**
   * Adds a repository to an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret). OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#add-selected-repository-to-an-organization-secret
   */
  addSelectedRepoToOrgSecret: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Removes a repository from an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret).  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organization-secrets#remove-selected-repository-from-an-organization-secret
   */
  removeSelectedRepoFromOrgSecret: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the secret. */
    secret_name: string;
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the codespaces that a member of an organization has for repositories in that organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#list-codespaces-for-a-user-in-organization
   */
  getCodespacesForUserInOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; codespaces: (Codespace)[] }>;

  /**
   * Deletes a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#delete-a-codespace-from-the-organization
   */
  deleteFromOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Stops a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/organizations#stop-a-codespace-for-an-organization-user
   */
  stopInOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<Codespace>;

  /**
   * Lists the codespaces associated to a specified repository and the authenticated user.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#list-codespaces-in-a-repository-for-the-authenticated-user
   */
  listInRepositoryForAuthenticatedUser: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; codespaces: (Codespace)[] }>;

  /**
   * Creates a codespace owned by the authenticated user in the specified repository.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#create-a-codespace-in-a-repository
   */
  createWithRepoForAuthenticatedUser: (input: {
    /** Git ref (typically a branch name) for this codespace */
    ref?: string;
    /** The requested location for a new codespace. Best efforts are made to respect this upon creation. Assigned by IP if not provided. */
    location?: string;
    /** The geographic area for this codespace. If not specified, the value is assigned by IP. This property replaces `location`, which is closing down. */
    geo?: "EuropeWest" | "SoutheastAsia" | "UsEast" | "UsWest";
    /** IP for location auto-detection when proxying a request */
    client_ip?: string;
    /** Machine type to use for this codespace */
    machine?: string;
    /** Path to devcontainer.json config to use for this codespace */
    devcontainer_path?: string;
    /** Whether to authorize requested permissions from devcontainer.json */
    multi_repo_permissions_opt_out?: boolean;
    /** Working directory for this codespace */
    working_directory?: string;
    /** Time in minutes before codespace stops from inactivity */
    idle_timeout_minutes?: number;
    /** Display name for this codespace */
    display_name?: string;
    /** Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days). */
    retention_period_minutes?: number;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Codespace>;

  /**
   * Lists the devcontainer.json files associated with a specified repository and the authenticated user. These files specify launchpoint configurations for codespaces created within the repository.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#list-devcontainer-configurations-in-a-repository-for-the-authenticated-user
   */
  listDevcontainersInRepositoryForAuthenticatedUser: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; devcontainers: ({ path: string; name?: string; display_name?: string })[] }>;

  /**
   * List the machine types available for a given repository based on its configuration.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/machines#list-available-machine-types-for-a-repository
   */
  repoMachinesForAuthenticatedUser: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The location to check for available machines. Assigned by IP if not provided. */
    location?: string;
    /** IP for location auto-detection when proxying a request */
    client_ip?: string;
    /** The branch or commit to check for prebuild availability and devcontainer restrictions. */
    ref?: string;
  }) => Promise<{ total_count: number; machines: (CodespaceMachine)[] }>;

  /**
   * Gets the default attributes for codespaces created by the user with the repository.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#get-default-attributes-for-a-codespace
   */
  preFlightWithRepoForAuthenticatedUser: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The branch or commit to check for a default devcontainer path. If not specified, the default branch will be checked. */
    ref?: string;
    /** An alternative IP for default location auto-detection, such as when proxying a request. */
    client_ip?: string;
  }) => Promise<{ billable_owner?: SimpleUser; defaults?: { location: string; devcontainer_path: string | null } }>;

  /**
   * Checks whether the permissions defined by a given devcontainer configuration have been accepted by the authenticated user.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#check-if-permissions-defined-by-a-devcontainer-have-been-accepted-by-the-authenticated-user
   */
  checkPermissionsForDevcontainer: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The git reference that points to the location of the devcontainer configuration to use for the permission check. The value of `ref` will typically be a branch name (`heads/BRANCH_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. */
    ref: string;
    /** Path to the devcontainer.json configuration to use for the permission check. */
    devcontainer_path: string;
  }) => Promise<CodespacesPermissionsCheckForDevcontainer>;

  /**
   * Lists all development environment secrets available in a repository without revealing their encrypted values.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/repository-secrets#list-repository-secrets
   */
  listRepoSecrets: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; secrets: (RepoCodespacesSecret)[] }>;

  /**
   * Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets.  If the repository is private, OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/repository-secrets#get-a-repository-public-key
   */
  getRepoPublicKey: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<CodespacesPublicKey>;

  /**
   * Gets a single repository development environment secret without revealing its encrypted value.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/repository-secrets#get-a-repository-secret
   */
  getRepoSecret: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<RepoCodespacesSecret>;

  /**
   * Creates or updates a repository development environment secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)."  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint. The associated user must be a repository admin.
   * @see https://docs.github.com/rest/codespaces/repository-secrets#create-or-update-a-repository-secret
   */
  createOrUpdateRepoSecret: (input: {
    /** Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get a repository public key](https://docs.github.com/rest/codespaces/repository-secrets#get-a-repository-public-key) endpoint. */
    encrypted_value?: string;
    /** ID of the key you used to encrypt the secret. */
    key_id?: string;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<EmptyObject>;

  /**
   * Deletes a development environment secret in a repository using the secret name.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint. The associated user must be a repository admin.
   * @see https://docs.github.com/rest/codespaces/repository-secrets#delete-a-repository-secret
   */
  deleteRepoSecret: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<undefined>;

  /**
   * Creates a codespace owned by the authenticated user for the specified pull request.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#create-a-codespace-from-a-pull-request
   */
  createWithPrForAuthenticatedUser: (input: {
    /** The requested location for a new codespace. Best efforts are made to respect this upon creation. Assigned by IP if not provided. */
    location?: string;
    /** The geographic area for this codespace. If not specified, the value is assigned by IP. This property replaces `location`, which is closing down. */
    geo?: "EuropeWest" | "SoutheastAsia" | "UsEast" | "UsWest";
    /** IP for location auto-detection when proxying a request */
    client_ip?: string;
    /** Machine type to use for this codespace */
    machine?: string;
    /** Path to devcontainer.json config to use for this codespace */
    devcontainer_path?: string;
    /** Whether to authorize requested permissions from devcontainer.json */
    multi_repo_permissions_opt_out?: boolean;
    /** Working directory for this codespace */
    working_directory?: string;
    /** Time in minutes before codespace stops from inactivity */
    idle_timeout_minutes?: number;
    /** Display name for this codespace */
    display_name?: string;
    /** Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days). */
    retention_period_minutes?: number;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The number that identifies the pull request. */
    pull_number: number;
  }) => Promise<Codespace>;

  /**
   * Lists the authenticated user's codespaces.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#list-codespaces-for-the-authenticated-user
   */
  listForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** ID of the Repository to filter on */
    repository_id?: number;
  }) => Promise<{ total_count: number; codespaces: (Codespace)[] }>;

  /**
   * Creates a new codespace, owned by the authenticated user.  This endpoint requires either a `repository_id` OR a `pull_request` but not both.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#create-a-codespace-for-the-authenticated-user
   */
  createForAuthenticatedUser: (input: {
    body: { repository_id: number; ref?: string; location?: string; geo?: "EuropeWest" | "SoutheastAsia" | "UsEast" | "UsWest"; client_ip?: string; machine?: string; devcontainer_path?: string; multi_repo_permissions_opt_out?: boolean; working_directory?: string; idle_timeout_minutes?: number; display_name?: string; retention_period_minutes?: number } | { pull_request: { pull_request_number: number; repository_id: number }; location?: string; geo?: "EuropeWest" | "SoutheastAsia" | "UsEast" | "UsWest"; machine?: string; devcontainer_path?: string; working_directory?: string; idle_timeout_minutes?: number };
  }) => Promise<Codespace>;

  /**
   * Lists all development environment secrets available for a user's codespaces without revealing their encrypted values.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#list-secrets-for-the-authenticated-user
   */
  listSecretsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; secrets: (CodespacesSecret)[] }>;

  /**
   * Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#get-public-key-for-the-authenticated-user
   */
  getPublicKeyForAuthenticatedUser: () => Promise<CodespacesUserPublicKey>;

  /**
   * Gets a development environment secret available to a user's codespaces without revealing its encrypted value.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#get-a-secret-for-the-authenticated-user
   */
  getSecretForAuthenticatedUser: (input: {
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<CodespacesSecret>;

  /**
   * Creates or updates a development environment secret for a user's codespace with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)."  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#create-or-update-a-secret-for-the-authenticated-user
   */
  createOrUpdateSecretForAuthenticatedUser: (input: {
    /** Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get the public key for the authenticated user](https://docs.github.com/rest/codespaces/secrets#get-public-key-for-the-authenticated-user) endpoint. */
    encrypted_value?: string;
    /** ID of the key you used to encrypt the secret. */
    key_id: string;
    /** An array of repository ids that can access the user secret. You can manage the list of selected repositories using the [List selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#list-selected-repositories-for-a-user-secret), [Set selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#set-selected-repositories-for-a-user-secret), and [Remove a selected repository from a user secret](https://docs.github.com/rest/codespaces/secrets#remove-a-selected-repository-from-a-user-secret) endpoints. */
    selected_repository_ids?: (number | string)[];
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<EmptyObject>;

  /**
   * Deletes a development environment secret from a user's codespaces using the secret name. Deleting the secret will remove access from all codespaces that were allowed to access the secret.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#delete-a-secret-for-the-authenticated-user
   */
  deleteSecretForAuthenticatedUser: (input: {
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<undefined>;

  /**
   * List the repositories that have been granted the ability to use a user's development environment secret.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#list-selected-repositories-for-a-user-secret
   */
  listRepositoriesForSecretForAuthenticatedUser: (input: {
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<{ total_count: number; repositories: (MinimalRepository)[] }>;

  /**
   * Select the repositories that will use a user's development environment secret.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#set-selected-repositories-for-a-user-secret
   */
  setRepositoriesForSecretForAuthenticatedUser: (input: {
    /** An array of repository ids for which a codespace can access the secret. You can manage the list of selected repositories using the [List selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#list-selected-repositories-for-a-user-secret), [Add a selected repository to a user secret](https://docs.github.com/rest/codespaces/secrets#add-a-selected-repository-to-a-user-secret), and [Remove a selected repository from a user secret](https://docs.github.com/rest/codespaces/secrets#remove-a-selected-repository-from-a-user-secret) endpoints. */
    selected_repository_ids: (number)[];
    /** The name of the secret. */
    secret_name: string;
  }) => Promise<undefined>;

  /**
   * Adds a repository to the selected repositories for a user's development environment secret.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#add-a-selected-repository-to-a-user-secret
   */
  addRepositoryForSecretForAuthenticatedUser: (input: {
    /** The name of the secret. */
    secret_name: string;
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Removes a repository from the selected repositories for a user's development environment secret.  The authenticated user must have Codespaces access to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `codespace` or `codespace:secrets` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/secrets#remove-a-selected-repository-from-a-user-secret
   */
  removeRepositoryForSecretForAuthenticatedUser: (input: {
    /** The name of the secret. */
    secret_name: string;
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Gets information about a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#get-a-codespace-for-the-authenticated-user
   */
  getForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<Codespace>;

  /**
   * Updates a codespace owned by the authenticated user. Currently only the codespace's machine type and recent folders can be modified using this endpoint.  If you specify a new machine type it will be applied the next time your codespace is started.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#update-a-codespace-for-the-authenticated-user
   */
  updateForAuthenticatedUser: (input: {
    /** A valid machine to transition this codespace to. */
    machine?: string;
    /** Display name for this codespace */
    display_name?: string;
    /** Recently opened folders inside the codespace. It is currently used by the clients to determine the folder path to load the codespace in. */
    recent_folders?: (string)[];
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<Codespace>;

  /**
   * Deletes a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#delete-a-codespace-for-the-authenticated-user
   */
  deleteForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Triggers an export of the specified codespace and returns a URL and ID where the status of the export can be monitored.  If changes cannot be pushed to the codespace's repository, they will be pushed to a new or previously-existing fork instead.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#export-a-codespace-for-the-authenticated-user
   */
  exportForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<CodespaceExportDetails>;

  /**
   * Gets information about an export of a codespace.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#get-details-about-a-codespace-export
   */
  getExportDetailsForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
    /** The ID of the export operation, or `latest`. Currently only `latest` is currently supported. */
    export_id: string;
  }) => Promise<CodespaceExportDetails>;

  /**
   * List the machine types a codespace can transition to use.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/machines#list-machine-types-for-a-codespace
   */
  codespaceMachinesForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<{ total_count: number; machines: (CodespaceMachine)[] }>;

  /**
   * Publishes an unpublished codespace, creating a new repository and assigning it to the codespace.  The codespace's token is granted write permissions to the repository, allowing the user to push their changes.  This will fail for a codespace that is already published, meaning it has an associated repository.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#create-a-repository-from-an-unpublished-codespace
   */
  publishForAuthenticatedUser: (input: {
    /** A name for the new repository. */
    name?: string;
    /** Whether the new repository should be private. */
    private?: boolean;
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<CodespaceWithFullRepository>;

  /**
   * Starts a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#start-a-codespace-for-the-authenticated-user
   */
  startForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<Codespace>;

  /**
   * Stops a user's codespace.  OAuth app tokens and personal access tokens (classic) need the `codespace` scope to use this endpoint.
   * @see https://docs.github.com/rest/codespaces/codespaces#stop-a-codespace-for-the-authenticated-user
   */
  stopForAuthenticatedUser: (input: {
    /** The name of the codespace. */
    codespace_name: string;
  }) => Promise<Codespace>;
};
