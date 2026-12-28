import type { CopilotSpace, CopilotSpaceCollaborator, CopilotSpaceResource } from "./schemas.js";

export type CopilotSpacesOperations = {
  /**
   * Lists Copilot Spaces owned by an organization. The authenticated user must have read access to the organization's Copilot Spaces.  Only Spaces that are readable by the authenticated user are returned. This includes public Spaces and internal Spaces if the user is a member of the organization.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in a space; spaces with inaccessible resources are omitted from the response.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#list-organization-copilot-spaces
   */
  listForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. */
    after?: string;
  }) => Promise<{ spaces: (CopilotSpace)[] }>;

  /**
   * Creates a new Copilot Space owned by an organization. The authenticated user must have permissions to create spaces in the organization.  Organization members with appropriate permissions can create Copilot Spaces to be shared within their organization.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by the submitted resources.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#create-an-organization-copilot-space
   */
  createForOrg: (input: {
    /** The name of the Copilot Space. */
    name: string;
    /** A description of the Copilot Space. */
    description?: string;
    /** General instructions for the Copilot Space. */
    general_instructions?: string;
    /** The base role that determines default permissions for organization members. - `no_access`: No default access (default) - `reader`: Organization members can read the space - `writer`: Organization members can read and edit the space - `admin`: Organization members have full admin access to the space */
    base_role?: "reader" | "writer" | "admin" | "no_access";
    /** Resources to attach to the space. */
    resources_attributes?: ({ resource_type?: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request" | "media_content" | "uploaded_text_file"; metadata?: { repository_id?: number; file_path?: string; text?: string; name?: string; number?: number } })[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CopilotSpace>;

  /**
   * Gets details about a specific Copilot Space owned by an organization. The authenticated user must have read access to the Space.  Internal Spaces require the authenticated user to be a member of the organization or have been granted read permissions.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#get-an-organization-copilot-space
   */
  getForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpace>;

  /**
   * Updates a Copilot Space owned by an organization. The authenticated user must have permissions to update spaces in the organization.  Organization members with appropriate permissions can update Copilot Spaces owned by their organization.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space, including any being added or updated.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#set-an-organization-copilot-space
   */
  updateForOrg: (input: {
    /** The name of the Copilot Space. */
    name?: string;
    /** A description of the Copilot Space. */
    description?: string;
    /** General instructions for the Copilot Space. */
    general_instructions?: string;
    /** The base role that determines default permissions for organization members. Changing this field requires admin permissions. - `no_access`: No default access (default) - `reader`: Organization members can read the space - `writer`: Organization members can read and edit the space - `admin`: Organization members have full admin access to the space */
    base_role?: "reader" | "writer" | "admin" | "no_access";
    /** Resources to attach to the space. */
    resources_attributes?: ({ resource_type?: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request" | "media_content" | "uploaded_text_file"; metadata?: { repository_id?: number; file_path?: string; text?: string; name?: string; number?: number } })[];
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpace>;

  /**
   * Deletes a Copilot Space owned by an organization. The authenticated user must have permissions to delete spaces in the organization.  **Warning:** This action is permanent and cannot be undone. Deleting a Copilot Space will remove all associated resources and configurations.  Organization members with appropriate permissions can delete Copilot Spaces owned by their organization.  OAuth app tokens and personal access tokens (classic) need both the `read:org` and `repo` scopes to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#delete-an-organization-copilot-space
   */
  deleteForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<undefined>;

  /**
   * Lists all collaborators for a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view collaborators.  Each collaborator entry specifies which user or team has access to the space and at what level (reader, writer, or admin). The space owner (organization) is excluded from this list.  **Note:** Team collaborators listed here are teams that are defined in the organization.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#list-collaborators-for-an-organization-copilot-space
   */
  listCollaboratorsForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<{ collaborators: (CopilotSpaceCollaborator)[] }>;

  /**
   * Adds a collaborator (user or team) to a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators.  **Note:** When adding users as collaborators, they must already be members of the organization. When adding teams as collaborators, they must be defined in the organization.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#add-a-collaborator-to-an-organization-copilot-space
   */
  addCollaboratorForOrg: (input: {
    /** The type of actor (user or team). */
    actor_type: "User" | "Team";
    /** The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted. */
    actor_identifier: string;
    /** The role to grant to the collaborator. */
    role: "reader" | "writer" | "admin";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpaceCollaborator>;

  /**
   * Updates the role of a collaborator for a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#set-a-collaborator-role-for-an-organization-copilot-space
   */
  updateCollaboratorForOrg: (input: {
    /** The new role to grant to the collaborator. Use `no_access` to remove the collaborator. */
    role: "reader" | "writer" | "admin" | "no_access";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The type of actor (user or team). */
    actor_type: "User" | "Team";
    /** The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted. */
    actor_identifier: string;
  }) => Promise<CopilotSpaceCollaborator>;

  /**
   * Removes a collaborator from a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#remove-a-collaborator-from-an-organization-copilot-space
   */
  removeCollaboratorForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The type of actor (user or team). */
    actor_type: "User" | "Team";
    /** The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted. */
    actor_identifier: string;
  }) => Promise<undefined>;

  /**
   * Lists all resources attached to a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view the space.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/resources#list-resources-for-an-organization-copilot-space
   */
  listResourcesForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<{ resources: (CopilotSpaceResource)[] }>;

  /**
   * Creates a new resource in a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space.  The following resource types are supported: `repository`, `github_file`, `free_text`, `github_issue`, `github_pull_request`. The `uploaded_text_file` and `media_content` types are not supported via this endpoint.  For `github_file` resources, if a resource with the same repository, file path, and SHA already exists, the existing resource is returned with a `200` status.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space, including the resource being created.
   * @see https://docs.github.com/rest/copilot-spaces/resources#create-a-resource-for-an-organization-copilot-space
   */
  createResourceForOrg: (input: {
    /** The type of resource to create. */
    resource_type: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request";
    /** Resource-specific metadata. */
    metadata: { [key: string]: unknown };
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Gets a specific resource attached to a Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view the space.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/resources#get-a-resource-for-an-organization-copilot-space
   */
  getResourceForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Updates the metadata of a resource in a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space, including the resource being updated.
   * @see https://docs.github.com/rest/copilot-spaces/resources#set-a-resource-for-an-organization-copilot-space
   */
  updateResourceForOrg: (input: {
    /** Updated resource-specific metadata. */
    metadata?: { [key: string]: unknown };
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Deletes a resource from a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.  Fine-grained tokens and GitHub App user access tokens must have been granted access to the organization that owns the space. They must also have been granted access to every repository referenced by resources in the space.
   * @see https://docs.github.com/rest/copilot-spaces/resources#delete-a-resource-from-an-organization-copilot-space
   */
  deleteResourceForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<undefined>;

  /**
   * Lists Copilot Spaces owned by a user. The authenticated user must have read access to the user's Copilot Spaces.  Only Spaces that are readable by the authenticated user are returned. This includes the user's own spaces, and public user spaces when accessing another user's spaces.  OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#list-copilot-spaces-for-a-user
   */
  listForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. */
    after?: string;
  }) => Promise<{ spaces: (CopilotSpace)[] }>;

  /**
   * Creates a new Copilot Space owned by a user. Only the authenticated user can create spaces for their own account.  Users can create personal Copilot Spaces for their individual use.  OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#create-a-copilot-space-for-a-user
   */
  createForUser: (input: {
    /** The name of the Copilot Space. */
    name: string;
    /** A description of the Copilot Space. */
    description?: string;
    /** General instructions for the Copilot Space. */
    general_instructions?: string;
    /** The base role that determines default permissions for the space. - `no_access`: No default access (default) - `reader`: Makes the space publicly readable Note: User spaces do not support writer or admin base roles. */
    base_role?: "reader" | "no_access";
    /** Resources to attach to the space. */
    resources_attributes?: ({ resource_type?: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request" | "media_content" | "uploaded_text_file"; metadata?: { repository_id?: number; file_path?: string; text?: string; name?: string; number?: number } })[];
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<CopilotSpace>;

  /**
   * Gets details about a specific Copilot Space owned by a user. The authenticated user must have read access to the Space.  Private user spaces require the authenticated user to be the owner of the space. Public user spaces are accessible to any authenticated user.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#get-a-copilot-space-for-a-user
   */
  getForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpace>;

  /**
   * Updates a Copilot Space owned by a user. Only the authenticated user can update spaces for their own account.  Users can update their personal Copilot Spaces.  OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#set-a-copilot-space-for-a-user
   */
  updateForUser: (input: {
    /** The name of the Copilot Space. */
    name?: string;
    /** A description of the Copilot Space. */
    description?: string;
    /** General instructions for the Copilot Space. */
    general_instructions?: string;
    /** The base role that determines default permissions for the space. Changing this field requires admin permissions. - `no_access`: No default access (default) - `reader`: Makes the space publicly readable Note: User spaces do not support writer or admin base roles. */
    base_role?: "reader" | "no_access";
    /** Resources to attach to the space. */
    resources_attributes?: ({ resource_type?: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request" | "media_content" | "uploaded_text_file"; metadata?: { repository_id?: number; file_path?: string; text?: string; name?: string; number?: number } })[];
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpace>;

  /**
   * Deletes a Copilot Space owned by a user. The authenticated user must be the owner of the space.  **Warning:** This action is permanent and cannot be undone. Deleting a space will remove all associated resources and configurations.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/copilot-spaces#delete-a-copilot-space-for-a-user
   */
  deleteForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<undefined>;

  /**
   * Lists all collaborators for a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space.  Each collaborator entry specifies which user has access to the space and at what level (reader, writer, or admin). The space owner is excluded from this list.  Team collaborators are not supported for user-owned Copilot Spaces.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#list-collaborators-for-a-copilot-space-for-a-user
   */
  listCollaboratorsForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<{ collaborators: (CopilotSpaceCollaborator)[] }>;

  /**
   * Adds a collaborator to a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space.  Team collaborators are not supported for user-owned Copilot Spaces.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#add-a-collaborator-to-a-copilot-space-for-a-user
   */
  addCollaboratorForUser: (input: {
    /** The type of actor (must be `User` for user-owned spaces; `Team` will be rejected). */
    actor_type: "User" | "Team";
    /** The username of the collaborator. The numeric user ID is also accepted. */
    actor_identifier: string;
    /** The role to grant to the collaborator. */
    role: "reader" | "writer" | "admin";
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpaceCollaborator>;

  /**
   * Updates the role of a collaborator for a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#set-a-collaborator-role-for-a-copilot-space-for-a-user
   */
  updateCollaboratorForUser: (input: {
    /** The new role to grant to the collaborator. Use `no_access` to remove the collaborator. */
    role: "reader" | "writer" | "admin" | "no_access";
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The type of actor (must be `User` for user-owned spaces; `Team` will be rejected). */
    actor_type: "User" | "Team";
    /** The username of the collaborator. The numeric user ID is also accepted. */
    actor_identifier: string;
  }) => Promise<CopilotSpaceCollaborator>;

  /**
   * Removes a collaborator from a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/collaborators#remove-a-collaborator-from-a-copilot-space-for-a-user
   */
  removeCollaboratorForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The type of actor (must be `User` for user-owned spaces; `Team` will be rejected). */
    actor_type: "User" | "Team";
    /** The username of the collaborator. The numeric user ID is also accepted. */
    actor_identifier: string;
  }) => Promise<undefined>;

  /**
   * Lists all resources attached to a specific Copilot Space owned by a user. The authenticated user must have appropriate permissions to view the space.  OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/resources#list-resources-for-a-copilot-space-for-a-user
   */
  listResourcesForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<{ resources: (CopilotSpaceResource)[] }>;

  /**
   * Creates a new resource in a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space.  The following resource types are supported: `repository`, `github_file`, `free_text`, `github_issue`, `github_pull_request`. The `uploaded_text_file` and `media_content` types are not supported via this endpoint.  For `github_file` resources, if a resource with the same repository, file path, and SHA already exists, the existing resource is returned with a `200` status.  OAuth app tokens and personal access tokens (classic) need the `write:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/resources#create-a-resource-for-a-copilot-space-for-a-user
   */
  createResourceForUser: (input: {
    /** The type of resource to create. */
    resource_type: "repository" | "github_file" | "free_text" | "github_issue" | "github_pull_request";
    /** Resource-specific metadata. */
    metadata: { [key: string]: unknown };
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Gets a specific resource attached to a Copilot Space owned by a user. The authenticated user must have appropriate permissions to view the space.  OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/resources#get-a-resource-for-a-copilot-space-for-a-user
   */
  getResourceForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Updates the metadata of a resource in a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space.  OAuth app tokens and personal access tokens (classic) need the `write:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/resources#set-a-resource-for-a-copilot-space-for-a-user
   */
  updateResourceForUser: (input: {
    /** Updated resource-specific metadata. */
    metadata?: { [key: string]: unknown };
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<CopilotSpaceResource>;

  /**
   * Deletes a resource from a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space.  OAuth app tokens and personal access tokens (classic) need the `write:user` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot-spaces/resources#delete-a-resource-from-a-copilot-space-for-a-user
   */
  deleteResourceForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the Copilot Space. */
    space_number: number;
    /** The unique identifier of the resource. */
    space_resource_id: number;
  }) => Promise<undefined>;
};
