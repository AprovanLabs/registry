import type { ArtifactDeploymentRecord, CustomProperty, CustomPropertyValue, HookDelivery, HookDeliveryItem, ImmutableReleasesOrganizationSettings, Installation, IssueField, IssueType, MinimalRepository, OrgHook, OrgMembership, OrgRepoCustomPropertyValues, OrganizationFull, OrganizationInvitation, OrganizationProgrammaticAccessGrant, OrganizationProgrammaticAccessGrantRequest, OrganizationRole, OrganizationSimple, RulesetVersion, RulesetVersionWithState, SimpleUser, Team, TeamRoleAssignment, TeamSimple, UserRoleAssignment, WebhookConfig, WebhookConfigContentType, WebhookConfigInsecureSsl, WebhookConfigSecret, WebhookConfigUrl } from "./schemas.js";

export type OrgsOperations = {
  /**
   * Lists all organizations, in the order that they were created.  > [!NOTE] > Pagination is powered exclusively by the `since` parameter. Use the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers) to get the URL for the next page of organizations.
   * @see https://docs.github.com/rest/orgs/orgs#list-organizations
   */
  list: (input: {
    /** An organization ID. Only return organizations with an ID greater than this ID. */
    since?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<(OrganizationSimple)[]>;

  /**
   * Gets information about an organization.  When the value of `two_factor_requirement_enabled` is `true`, the organization requires all members, billing managers, outside collaborators, guest collaborators, repository collaborators, or everyone with access to any repository within the organization to enable [two-factor authentication](https://docs.github.com/articles/securing-your-account-with-two-factor-authentication-2fa/).  To see the full details about an organization, the authenticated user must be an organization owner.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to see the full details about an organization.  To see information about an organization's GitHub plan, GitHub Apps need the `Organization plan` permission.
   * @see https://docs.github.com/rest/orgs/orgs#get-an-organization
   */
  get: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrganizationFull>;

  /**
   * > [!WARNING] > **Closing down notice:** GitHub will replace and discontinue `members_allowed_repository_creation_type` in favor of more granular permissions. The new input parameters are `members_can_create_public_repositories`, `members_can_create_private_repositories` for all organizations and `members_can_create_internal_repositories` for organizations associated with an enterprise account using GitHub Enterprise Cloud or GitHub Enterprise Server 2.20+. For more information, see the [blog post](https://developer.github.com/changes/2019-12-03-internal-visibility-changes).  > [!WARNING] > **Closing down notice:** Code security product enablement for new repositories through the organization API is closing down. Please use [code security configurations](https://docs.github.com/rest/code-security/configurations#set-a-code-security-configuration-as-a-default-for-an-organization) to set defaults instead. For more information on setting a default security configuration, see the [changelog](https://github.blog/changelog/2024-07-09-sunsetting-security-settings-defaults-parameters-in-the-organizations-rest-api/).  Updates the organization's profile and member privileges.  The authenticated user must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` or `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#update-an-organization
   */
  update: (input: {
    /** Billing email address. This address is not publicized. */
    billing_email?: string;
    /** The company name. */
    company?: string;
    /** The publicly visible email address. */
    email?: string;
    /** The Twitter username of the company. */
    twitter_username?: string;
    /** The location. */
    location?: string;
    /** The shorthand name of the company. */
    name?: string;
    /** The description of the company. The maximum size is 160 characters. */
    description?: string;
    /** Whether an organization can use organization projects. */
    has_organization_projects?: boolean;
    /** Whether repositories that belong to the organization can use repository projects. */
    has_repository_projects?: boolean;
    /** Default permission level members have for organization repositories. */
    default_repository_permission?: "read" | "write" | "admin" | "none";
    /** Whether of non-admin organization members can create repositories. **Note:** A parameter can override this parameter. See `members_allowed_repository_creation_type` in this table for details. */
    members_can_create_repositories?: boolean;
    /** Whether organization members can create internal repositories, which are visible to all enterprise members. You can only allow members to create internal repositories if your organization is associated with an enterprise account using GitHub Enterprise Cloud or GitHub Enterprise Server 2.20+. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation. */
    members_can_create_internal_repositories?: boolean;
    /** Whether organization members can create private repositories, which are visible to organization members with permission. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation. */
    members_can_create_private_repositories?: boolean;
    /** Whether organization members can create public repositories, which are visible to anyone. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation. */
    members_can_create_public_repositories?: boolean;
    /** Specifies which types of repositories non-admin organization members can create. `private` is only available to repositories that are part of an organization on GitHub Enterprise Cloud.  **Note:** This parameter is closing down and will be removed in the future. Its return value ignores internal repositories. Using this parameter overrides values set in `members_can_create_repositories`. See the parameter deprecation notice in the operation description for details. */
    members_allowed_repository_creation_type?: "all" | "private" | "none";
    /** Whether organization members can create GitHub Pages sites. Existing published sites will not be impacted. */
    members_can_create_pages?: boolean;
    /** Whether organization members can create public GitHub Pages sites. Existing published sites will not be impacted. */
    members_can_create_public_pages?: boolean;
    /** Whether organization members can create private GitHub Pages sites. Existing published sites will not be impacted. */
    members_can_create_private_pages?: boolean;
    /** Whether organization members can fork private organization repositories. */
    members_can_fork_private_repositories?: boolean;
    /** Whether contributors to organization repositories are required to sign off on commits they make through GitHub's web interface. */
    web_commit_signoff_required?: boolean;
    blog?: string;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether GitHub Advanced Security is automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    advanced_security_enabled_for_new_repositories?: boolean;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether Dependabot alerts are automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    dependabot_alerts_enabled_for_new_repositories?: boolean;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether Dependabot security updates are automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    dependabot_security_updates_enabled_for_new_repositories?: boolean;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether dependency graph is automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    dependency_graph_enabled_for_new_repositories?: boolean;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether secret scanning is automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    secret_scanning_enabled_for_new_repositories?: boolean;
    /** **Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead.  Whether secret scanning push protection is automatically enabled for new repositories and repositories transferred to this organization.  To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  You can check which security and analysis features are currently enabled by using a `GET /orgs/{org}` request. */
    secret_scanning_push_protection_enabled_for_new_repositories?: boolean;
    /** Whether a custom link is shown to contributors who are blocked from pushing a secret by push protection. */
    secret_scanning_push_protection_custom_link_enabled?: boolean;
    /** If `secret_scanning_push_protection_custom_link_enabled` is true, the URL that will be displayed to contributors who are blocked from pushing a secret. */
    secret_scanning_push_protection_custom_link?: string;
    /** Controls whether or not deploy keys may be added and used for repositories in the organization. */
    deploy_keys_enabled_for_repositories?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrganizationFull>;

  /**
   * Deletes an organization and all its repositories.  The organization login will be unavailable for 90 days after deletion.  Please review the Terms of Service regarding account deletion before using this endpoint:  https://docs.github.com/site-policy/github-terms/github-terms-of-service
   * @see https://docs.github.com/rest/orgs/orgs#delete-an-organization
   */
  delete: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Create or update deployment records for an artifact associated with an organization. This endpoint allows you to record information about a specific artifact, such as its name, digest, environments, cluster, and deployment. The deployment name has to be uniqe within a cluster (i.e a combination of logical, physical environment and cluster) as it identifies unique deployment. Multiple requests for the same combination of logical, physical environment, cluster and deployment name will only create one record, successive request will update the existing record. This allows for a stable tracking of a deployment where the actual deployed artifact can change over time.
   * @see https://docs.github.com/rest/orgs/artifact-metadata#create-an-artifact-deployment-record
   */
  createArtifactDeploymentRecord: (input: {
    /** The name of the artifact. */
    name: string;
    /** The hex encoded digest of the artifact. */
    digest: string;
    /** The artifact version. */
    version?: string;
    /** The status of the artifact. Can be either deployed or decommissioned. */
    status: "deployed" | "decommissioned";
    /** The stage of the deployment. */
    logical_environment: string;
    /** The physical region of the deployment. */
    physical_environment?: string;
    /** The deployment cluster. */
    cluster?: string;
    /** The unique identifier for the deployment represented by the new record. To accommodate differing containers and namespaces within a cluster, the following format is recommended: {namespaceName}-{deploymentName}-{containerName}.  */
    deployment_name: string;
    /** The tags associated with the deployment. */
    tags?: { [key: string]: string | undefined };
    /** A list of runtime risks associated with the deployment. */
    runtime_risks?: ("critical-resource" | "internet-exposed" | "lateral-movement" | "sensitive-data")[];
    /** The name of the GitHub repository associated with the artifact. This should be used when there are no provenance attestations available for the artifact. The repository must belong to the organization specified in the path parameter.  If a provenance attestation is available for the artifact, the API will use the repository information from the attestation instead of this parameter. */
    github_repository?: string;
    /** If true, the endpoint will return the created or updated record in the response body.  */
    return_records?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ total_count: number; deployment_records?: (ArtifactDeploymentRecord)[] }>;

  /**
   * Set deployment records for a given cluster. If proposed records in the 'deployments' field have identical 'cluster', 'logical_environment', 'physical_environment', and 'deployment_name' values as existing records, the existing records will be updated. If no existing records match, new records will be created. Note: Artifacts are uniquely identified by the combination of their repository and digest fields. If two entries in the deployments array resolve to the same repository and have identical digest fields but differing name and version fields, the endpoint will use the artifact name and version from the record processed first, since a single artifact (identified by repository and digest) can only have one name and version.
   * @see https://docs.github.com/rest/orgs/artifact-metadata#set-cluster-deployment-records
   */
  setClusterDeploymentRecords: (input: {
    /** The stage of the deployment. */
    logical_environment: string;
    /** The physical region of the deployment. */
    physical_environment?: string;
    /** The list of deployments to record. */
    deployments: ({ name: string; digest: string; version?: string; status?: "deployed" | "decommissioned"; deployment_name: string; github_repository?: string; tags?: { [key: string]: string | undefined }; runtime_risks?: ("critical-resource" | "internet-exposed" | "lateral-movement" | "sensitive-data")[] })[];
    /** If true, the endpoint will return the set records in the response body  */
    return_records?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The cluster name. */
    cluster: string;
  }) => Promise<{ total_count: number; deployment_records?: (ArtifactDeploymentRecord)[] }>;

  /**
   * Create metadata storage records for artifacts associated with an organization. This endpoint will create a new artifact storage record on behalf of any artifact matching the provided digest and associated with a repository owned by the organization.
   * @see https://docs.github.com/rest/orgs/artifact-metadata#create-artifact-metadata-storage-record
   */
  createArtifactStorageRecord: (input: {
    /** The name of the artifact. */
    name: string;
    /** The digest of the artifact (algorithm:hex-encoded-digest). */
    digest: string;
    /** The artifact version. */
    version?: string;
    /** The URL where the artifact is stored. */
    artifact_url?: string;
    /** The path of the artifact. */
    path?: string;
    /** The base URL of the artifact registry. */
    registry_url: string;
    /** The repository name within the registry. */
    repository?: string;
    /** The status of the artifact (e.g., active, inactive). */
    status?: "active" | "eol" | "deleted";
    /** The name of the GitHub repository associated with the artifact. This should be used when there are no provenance attestations available for the artifact. The repository must belong to the organization specified in the path parameter.  If a provenance attestation is available for the artifact, the API will use the repository information from the attestation instead of this parameter. */
    github_repository?: string;
    /** If true, the endpoint will return the created record in the response body.  */
    return_records?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ total_count: number; storage_records?: ({ id?: number; name?: string; digest?: string; artifact_url?: string | null; registry_url?: string; repository?: string | null; status?: string; created_at?: string; updated_at?: string })[] }>;

  /**
   * List deployment records for an artifact metadata associated with an organization.
   * @see https://docs.github.com/rest/orgs/artifact-metadata#list-artifact-deployment-records
   */
  listArtifactDeploymentRecords: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The SHA256 digest of the artifact, in the form `sha256:HEX_DIGEST`. */
    subject_digest: string;
  }) => Promise<{ total_count?: number; deployment_records?: (ArtifactDeploymentRecord)[] }>;

  /**
   * List artifact storage records with a given subject digest for repositories owned by an organization.  Results are filtered by the authenticated user's permissions; records for repositories the user cannot read are omitted. Fine-grained access tokens require the `artifact-metadata:read` permission.
   * @see https://docs.github.com/rest/orgs/artifact-metadata#list-artifact-storage-records
   */
  listArtifactStorageRecords: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`. */
    subject_digest: string;
  }) => Promise<{ total_count?: number; storage_records?: ({ id?: number; name?: string; digest?: string; artifact_url?: string; registry_url?: string; repository?: string; status?: string; created_at?: string; updated_at?: string })[] }>;

  /**
   * List a collection of artifact attestations associated with any entry in a list of subject digests owned by an organization.  The collection of attestations returned by this endpoint is filtered according to the authenticated user's permissions; if the authenticated user cannot read a repository, the attestations associated with that repository will not be included in the response. In addition, when using a fine-grained access token the `attestations:read` permission is required.  **Please note:** in order to offer meaningful security benefits, an attestation's signature and timestamps **must** be cryptographically verified, and the identity of the attestation signer **must** be validated. Attestations can be verified using the [GitHub CLI `attestation verify` command](https://cli.github.com/manual/gh_attestation_verify). For more information, see [our guide on how to use artifact attestations to establish a build's provenance](https://docs.github.com/actions/security-guides/using-artifact-attestations-to-establish-provenance-for-builds).
   * @see https://docs.github.com/rest/orgs/attestations#list-attestations-by-bulk-subject-digests
   */
  listAttestationsBulk: (input: {
    /** List of subject digests to fetch attestations for. */
    subject_digests: (string)[];
    /** Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types. */
    predicate_type?: string;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
  }) => Promise<{ attestations_subject_digests?: { [key: string]: ({ bundle?: { mediaType?: string; verificationMaterial?: { [key: string]: unknown }; dsseEnvelope?: { [key: string]: unknown } }; repository_id?: number; bundle_url?: string })[] | null | undefined }; page_info?: { has_next?: boolean; has_previous?: boolean; next?: string; previous?: string } }>;

  /**
   * Delete artifact attestations in bulk by either subject digests or unique ID.
   * @see https://docs.github.com/rest/orgs/attestations#delete-attestations-in-bulk
   */
  deleteAttestationsBulk: (input: {
    /** The request body must include either `subject_digests` or `attestation_ids`, but not both. */
    body: { subject_digests: (string)[] } | { attestation_ids: (number)[] };
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Delete an artifact attestation by subject digest.
   * @see https://docs.github.com/rest/orgs/attestations#delete-attestations-by-subject-digest
   */
  deleteAttestationsBySubjectDigest: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Subject Digest */
    subject_digest: string;
  }) => Promise<undefined>;

  /**
   * List repositories owned by the provided organization that have created at least one attested artifact Results will be sorted in ascending order by repository ID
   * @see https://docs.github.com/rest/orgs/attestations#list-attestation-repositories
   */
  listAttestationRepositories: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types. */
    predicate_type?: string;
  }) => Promise<({ id?: number; name?: string })[]>;

  /**
   * Delete an artifact attestation by unique ID that is associated with a repository owned by an org.
   * @see https://docs.github.com/rest/orgs/attestations#delete-attestations-by-id
   */
  deleteAttestationsById: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Attestation ID */
    attestation_id: number;
  }) => Promise<undefined>;

  /**
   * List a collection of artifact attestations with a given subject digest that are associated with repositories owned by an organization.  The collection of attestations returned by this endpoint is filtered according to the authenticated user's permissions; if the authenticated user cannot read a repository, the attestations associated with that repository will not be included in the response. In addition, when using a fine-grained access token the `attestations:read` permission is required.  **Please note:** in order to offer meaningful security benefits, an attestation's signature and timestamps **must** be cryptographically verified, and the identity of the attestation signer **must** be validated. Attestations can be verified using the [GitHub CLI `attestation verify` command](https://cli.github.com/manual/gh_attestation_verify). For more information, see [our guide on how to use artifact attestations to establish a build's provenance](https://docs.github.com/actions/security-guides/using-artifact-attestations-to-establish-provenance-for-builds).
   * @see https://docs.github.com/rest/orgs/attestations#list-attestations
   */
  listAttestations: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`. */
    subject_digest: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types. */
    predicate_type?: string;
  }) => Promise<{ attestations?: ({ bundle?: { mediaType?: string; verificationMaterial?: { [key: string]: unknown }; dsseEnvelope?: { [key: string]: unknown } } | null; repository_id?: number; bundle_url?: string; initiator?: string })[] }>;

  /**
   * List the users blocked by an organization.
   * @see https://docs.github.com/rest/orgs/blocking#list-users-blocked-by-an-organization
   */
  listBlockedUsers: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Returns a 204 if the given user is blocked by the given organization. Returns a 404 if the organization is not blocking the user, or if the user account has been identified as spam by GitHub.
   * @see https://docs.github.com/rest/orgs/blocking#check-if-a-user-is-blocked-by-an-organization
   */
  checkBlockedUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Blocks the given user on behalf of the specified organization and returns a 204. If the organization cannot block the given user a 422 is returned.
   * @see https://docs.github.com/rest/orgs/blocking#block-a-user-from-an-organization
   */
  blockUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Unblocks the given user on behalf of the specified organization.
   * @see https://docs.github.com/rest/orgs/blocking#unblock-a-user-from-an-organization
   */
  unblockUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * The return hash contains `failed_at` and `failed_reason` fields which represent the time at which the invitation failed and the reason for the failure.
   * @see https://docs.github.com/rest/orgs/members#list-failed-organization-invitations
   */
  listFailedInvitations: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(OrganizationInvitation)[]>;

  /**
   * List webhooks for an organization.  The authenticated user must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#list-organization-webhooks
   */
  listWebhooks: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(OrgHook)[]>;

  /**
   * Create a hook that posts payloads in JSON format.  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#create-an-organization-webhook
   */
  createWebhook: (input: {
    /** Must be passed as "web". */
    name: string;
    /** Key/value pairs to provide settings for this webhook. */
    config: { url: WebhookConfigUrl; content_type?: WebhookConfigContentType; secret?: WebhookConfigSecret; insecure_ssl?: WebhookConfigInsecureSsl; username?: string; password?: string };
    /** Determines what [events](https://docs.github.com/webhooks/event-payloads) the hook is triggered for. Set to `["*"]` to receive all possible events. */
    events?: (string)[];
    /** Determines if notifications are sent when the webhook is triggered. Set to `true` to send notifications. */
    active?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrgHook>;

  /**
   * Returns a webhook configured in an organization. To get only the webhook `config` properties, see "[Get a webhook configuration for an organization](/rest/orgs/webhooks#get-a-webhook-configuration-for-an-organization).  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#get-an-organization-webhook
   */
  getWebhook: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<OrgHook>;

  /**
   * Updates a webhook configured in an organization. When you update a webhook, the `secret` will be overwritten. If you previously had a `secret` set, you must provide the same `secret` or set a new `secret` or the secret will be removed. If you are only updating individual webhook `config` properties, use "[Update a webhook configuration for an organization](/rest/orgs/webhooks#update-a-webhook-configuration-for-an-organization)".  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#update-an-organization-webhook
   */
  updateWebhook: (input: {
    /** Key/value pairs to provide settings for this webhook. */
    config?: { url: WebhookConfigUrl; content_type?: WebhookConfigContentType; secret?: WebhookConfigSecret; insecure_ssl?: WebhookConfigInsecureSsl };
    /** Determines what [events](https://docs.github.com/webhooks/event-payloads) the hook is triggered for. */
    events?: (string)[];
    /** Determines if notifications are sent when the webhook is triggered. Set to `true` to send notifications. */
    active?: boolean;
    name?: string;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<OrgHook>;

  /**
   * Delete a webhook for an organization.  The authenticated user must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#delete-an-organization-webhook
   */
  deleteWebhook: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<undefined>;

  /**
   * Returns the webhook configuration for an organization. To get more information about the webhook, including the `active` state and `events`, use "[Get an organization webhook ](/rest/orgs/webhooks#get-an-organization-webhook)."  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#get-a-webhook-configuration-for-an-organization
   */
  getWebhookConfigForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<WebhookConfig>;

  /**
   * Updates the webhook configuration for an organization. To update more information about the webhook, including the `active` state and `events`, use "[Update an organization webhook ](/rest/orgs/webhooks#update-an-organization-webhook)."  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#update-a-webhook-configuration-for-an-organization
   */
  updateWebhookConfigForOrg: (input: {
    url?: WebhookConfigUrl;
    content_type?: WebhookConfigContentType;
    secret?: WebhookConfigSecret;
    insecure_ssl?: WebhookConfigInsecureSsl;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<WebhookConfig>;

  /**
   * Returns a list of webhook deliveries for a webhook configured in an organization.  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#list-deliveries-for-an-organization-webhook
   */
  listWebhookDeliveries: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** Used for pagination: the starting delivery from which the page of deliveries is fetched. Refer to the `link` header for the next and previous page cursors. */
    cursor?: string;
    /** Returns webhook deliveries filtered by delivery outcome classification based on `status_code` range. A `status` of `success` returns deliveries with a `status_code` in the 200-399 range (inclusive). A `status` of `failure` returns deliveries with a `status_code` in the 400-599 range (inclusive). */
    status?: "success" | "failure";
  }) => Promise<(HookDeliveryItem)[]>;

  /**
   * Returns a delivery for a webhook configured in an organization.  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#get-a-webhook-delivery-for-an-organization-webhook
   */
  getWebhookDelivery: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
    delivery_id: number;
  }) => Promise<HookDelivery>;

  /**
   * Redeliver a delivery for a webhook configured in an organization.  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#redeliver-a-delivery-for-an-organization-webhook
   */
  redeliverWebhookDelivery: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
    delivery_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * This will trigger a [ping event](https://docs.github.com/webhooks/#ping-event) to be sent to the hook.  You must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need `admin:org_hook` scope. OAuth apps cannot list, view, or edit webhooks that they did not create and users cannot list, view, or edit webhooks that were created by OAuth apps.
   * @see https://docs.github.com/rest/orgs/webhooks#ping-an-organization-webhook
   */
  pingWebhook: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery. */
    hook_id: number;
  }) => Promise<undefined>;

  /**
   * Lists all GitHub Apps in an organization. The installation count includes all GitHub Apps installed on repositories in the organization.  The authenticated user must be an organization owner to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:read` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#list-app-installations-for-an-organization
   */
  listAppInstallations: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; installations: (Installation)[] }>;

  /**
   * The return hash contains a `role` field which refers to the Organization Invitation role and will be one of the following values: `direct_member`, `admin`, `billing_manager`, or `hiring_manager`. If the invitee is not a GitHub member, the `login` field in the return hash will be `null`.
   * @see https://docs.github.com/rest/orgs/members#list-pending-organization-invitations
   */
  listPendingInvitations: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** Filter invitations by their member role. */
    role?: "all" | "admin" | "direct_member" | "billing_manager" | "hiring_manager";
    /** Filter invitations by their invitation source. */
    invitation_source?: "all" | "member" | "scim";
  }) => Promise<(OrganizationInvitation)[]>;

  /**
   * Invite people to an organization by using their GitHub user ID or their email address. In order to create invitations in an organization, the authenticated user must be an organization owner.  This endpoint triggers [notifications](https://docs.github.com/github/managing-subscriptions-and-notifications-on-github/about-notifications). Creating content too quickly using this endpoint may result in secondary rate limiting. For more information, see "[Rate limits for the API](https://docs.github.com/rest/using-the-rest-api/rate-limits-for-the-rest-api#about-secondary-rate-limits)" and "[Best practices for using the REST API](https://docs.github.com/rest/guides/best-practices-for-using-the-rest-api)."
   * @see https://docs.github.com/rest/orgs/members#create-an-organization-invitation
   */
  createInvitation: (input: {
    /** **Required unless you provide `email`**. GitHub user ID for the person you are inviting. */
    invitee_id?: number;
    /** **Required unless you provide `invitee_id`**. Email address of the person you are inviting, which can be an existing GitHub user. */
    email?: string;
    /** The role for the new member.   * `admin` - Organization owners with full administrative rights to the organization and complete access to all repositories and teams.    * `direct_member` - Non-owner organization members with ability to see other members and join teams by invitation.    * `billing_manager` - Non-owner organization members with ability to manage the billing settings of your organization.   * `reinstate` - The previous role assigned to the invitee before they were removed from your organization. Can be one of the roles listed above. Only works if the invitee was previously part of your organization. */
    role?: "admin" | "direct_member" | "billing_manager" | "reinstate";
    /** Specify IDs for the teams you want to invite new members to. */
    team_ids?: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrganizationInvitation>;

  /**
   * Cancel an organization invitation. In order to cancel an organization invitation, the authenticated user must be an organization owner.  This endpoint triggers [notifications](https://docs.github.com/github/managing-subscriptions-and-notifications-on-github/about-notifications).
   * @see https://docs.github.com/rest/orgs/members#cancel-an-organization-invitation
   */
  cancelInvitation: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the invitation. */
    invitation_id: number;
  }) => Promise<undefined>;

  /**
   * List all teams associated with an invitation. In order to see invitations in an organization, the authenticated user must be an organization owner.
   * @see https://docs.github.com/rest/orgs/members#list-organization-invitation-teams
   */
  listInvitationTeams: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the invitation. */
    invitation_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(Team)[]>;

  /**
   * Lists all issue fields for an organization. OAuth app tokens and personal access tokens (classic) need the read:org scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-fields#list-issue-fields-for-an-organization
   */
  listIssueFields: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(IssueField)[]>;

  /**
   * Creates a new issue field for an organization.  You can find out more about issue fields in [Managing issue fields in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-fields#create-issue-field-for-an-organization
   */
  createIssueField: (input: {
    /** Name of the issue field. */
    name: string;
    /** Description of the issue field. */
    description?: string | null;
    /** The data type of the issue field. */
    data_type: "text" | "date" | "single_select" | "multi_select" | "number";
    /** The visibility of the issue field. Can be `organization_members_only` (visible only within the organization) or `all` (visible to all users who can see issues). Only used when the visibility settings feature is enabled. Defaults to `organization_members_only`. */
    visibility?: "organization_members_only" | "all";
    /** Options for select fields. Required when data_type is 'single_select' or 'multi_select'. */
    options?: ({ name: string; description?: string | null; color: "gray" | "blue" | "green" | "yellow" | "orange" | "red" | "pink" | "purple"; priority: number })[] | null;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<IssueField>;

  /**
   * Updates an issue field for an organization.  You can find out more about issue fields in [Managing issue fields in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-fields#update-issue-field-for-an-organization
   */
  updateIssueField: (input: {
    /** Name of the issue field. */
    name?: string;
    /** Description of the issue field. */
    description?: string | null;
    /** The visibility of the issue field. Can be `organization_members_only` (visible only within the organization) or `all` (visible to all users who can see issues). Only used when the visibility settings feature is enabled. */
    visibility?: "organization_members_only" | "all";
    /** Options for select fields. Only applicable when updating single_select or multi_select fields. When provided, this array **replaces** the entire existing set of options rather than adding to or updating individual options. To retain or update an existing option, include it in the array with its `id`. Options sent without an `id` are treated as new options and may cause existing options to be deleted and recreated. */
    options?: ({ id?: number; name: string; description?: string | null; color: "gray" | "blue" | "green" | "yellow" | "orange" | "red" | "pink" | "purple"; priority: number })[];
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the issue field. */
    issue_field_id: number;
  }) => Promise<IssueField>;

  /**
   * Deletes an issue field for an organization.  You can find out more about issue fields in [Managing issue fields in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-fields#delete-issue-field-for-an-organization
   */
  deleteIssueField: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the issue field. */
    issue_field_id: number;
  }) => Promise<undefined>;

  /**
   * Lists all issue types for an organization. OAuth app tokens and personal access tokens (classic) need the read:org scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-types#list-issue-types-for-an-organization
   */
  listIssueTypes: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(IssueType)[]>;

  /**
   * Create a new issue type for an organization.  You can find out more about issue types in [Managing issue types in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/configuring-issues/managing-issue-types-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-types#create-issue-type-for-an-organization
   */
  createIssueType: (input: {
    /** Name of the issue type. */
    name: string;
    /** Whether or not the issue type is enabled at the organization level. */
    is_enabled: boolean;
    /** Description of the issue type. */
    description?: string | null;
    /** Color for the issue type. */
    color?: "gray" | "blue" | "green" | "yellow" | "orange" | "red" | "pink" | "purple" | null;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<IssueType>;

  /**
   * Updates an issue type for an organization.  You can find out more about issue types in [Managing issue types in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/configuring-issues/managing-issue-types-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-types#update-issue-type-for-an-organization
   */
  updateIssueType: (input: {
    /** Name of the issue type. */
    name: string;
    /** Whether or not the issue type is enabled at the organization level. */
    is_enabled: boolean;
    /** Description of the issue type. */
    description?: string | null;
    /** Color for the issue type. */
    color?: "gray" | "blue" | "green" | "yellow" | "orange" | "red" | "pink" | "purple" | null;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the issue type. */
    issue_type_id: number;
  }) => Promise<IssueType>;

  /**
   * Deletes an issue type for an organization.  You can find out more about issue types in [Managing issue types in an organization](https://docs.github.com/issues/tracking-your-work-with-issues/configuring-issues/managing-issue-types-in-an-organization).  To use this endpoint, the authenticated user must be an administrator for the organization. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/issue-types#delete-issue-type-for-an-organization
   */
  deleteIssueType: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the issue type. */
    issue_type_id: number;
  }) => Promise<undefined>;

  /**
   * List all users who are members of an organization. If the authenticated user is also a member of this organization then both concealed and public members will be returned.
   * @see https://docs.github.com/rest/orgs/members#list-organization-members
   */
  listMembers: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Filter members returned in the list. `2fa_disabled` means that only members without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only members with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned. These options are only available for organization owners. */
    filter?: "2fa_disabled" | "2fa_insecure" | "all";
    /** Filter members returned by their role. */
    role?: "all" | "admin" | "member";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Check if a user is, publicly or privately, a member of the organization.
   * @see https://docs.github.com/rest/orgs/members#check-organization-membership-for-a-user
   */
  checkMembershipForUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Removing a user from this list will remove them from all teams and they will no longer have any access to the organization's repositories.  > [!NOTE] > If a user has both direct membership in the organization as well as indirect membership via an enterprise team, only their direct membership will be removed. Their indirect membership via an enterprise team remains until the user is removed from the enterprise team.
   * @see https://docs.github.com/rest/orgs/members#remove-an-organization-member
   */
  removeMember: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * In order to get a user's membership with an organization, the authenticated user must be an organization member. The `state` parameter in the response can be used to identify the user's membership status.
   * @see https://docs.github.com/rest/orgs/members#get-organization-membership-for-a-user
   */
  getMembershipForUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<OrgMembership>;

  /**
   * Only authenticated organization owners can add a member to the organization or update the member's role.  *   If the authenticated user is _adding_ a member to the organization, the invited user will receive an email inviting them to the organization. The user's [membership status](https://docs.github.com/rest/orgs/members#get-organization-membership-for-a-user) will be `pending` until they accept the invitation.      *   Authenticated users can _update_ a user's membership by passing the `role` parameter. If the authenticated user changes a member's role to `admin`, the affected user will receive an email notifying them that they've been made an organization owner. If the authenticated user changes an owner's role to `member`, no email will be sent.  **Rate limits**  To prevent abuse, organization owners are limited to creating 50 organization invitations for an organization within a 24 hour period. If the organization is more than one month old or on a paid plan, the limit is 500 invitations per 24 hour period.
   * @see https://docs.github.com/rest/orgs/members#set-organization-membership-for-a-user
   */
  setMembershipForUser: (input: {
    /** The role to give the user in the organization. Can be one of:    * `admin` - The user will become an owner of the organization.    * `member` - The user will become a non-owner member of the organization. */
    role?: "admin" | "member";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<OrgMembership>;

  /**
   * In order to remove a user's membership with an organization, the authenticated user must be an organization owner.  If the specified user is an active member of the organization, this will remove them from the organization. If the specified user has been invited to the organization, this will cancel their invitation. The specified user will receive an email notification in both cases.  > [!NOTE] > If a user has both direct membership in the organization as well as indirect membership via an enterprise team, only their direct membership will be removed. Their indirect membership via an enterprise team remains until the user is removed from the enterprise team.
   * @see https://docs.github.com/rest/orgs/members#remove-organization-membership-for-a-user
   */
  removeMembershipForUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Lists the organization roles available in this organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  To use this endpoint, the authenticated user must be one of:  - An administrator for the organization. - An organization member (or a member of a team) assigned a custom organization role that includes the **View organization roles** (`read_organization_custom_org_role`) permission. For more information, see "[Permissions for organization access](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-custom-organization-roles#permissions-for-organization-access)."  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#get-all-organization-roles-for-an-organization
   */
  listOrgRoles: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ total_count?: number; roles?: (OrganizationRole)[] }>;

  /**
   * Removes all assigned organization roles from a team. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#remove-all-organization-roles-for-a-team
   */
  revokeAllOrgRolesTeam: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The slug of the team name. */
    team_slug: string;
  }) => Promise<undefined>;

  /**
   * Assigns an organization role to a team in an organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#assign-an-organization-role-to-a-team
   */
  assignTeamToOrgRole: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The slug of the team name. */
    team_slug: string;
    /** The unique identifier of the role. */
    role_id: number;
  }) => Promise<undefined>;

  /**
   * Removes an organization role from a team. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#remove-an-organization-role-from-a-team
   */
  revokeOrgRoleTeam: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The slug of the team name. */
    team_slug: string;
    /** The unique identifier of the role. */
    role_id: number;
  }) => Promise<undefined>;

  /**
   * Revokes all assigned organization roles from a user. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#remove-all-organization-roles-for-a-user
   */
  revokeAllOrgRolesUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Assigns an organization role to a member of an organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#assign-an-organization-role-to-a-user
   */
  assignUserToOrgRole: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the role. */
    role_id: number;
  }) => Promise<undefined>;

  /**
   * Remove an organization role from a user. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  The authenticated user must be an administrator for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#remove-an-organization-role-from-a-user
   */
  revokeOrgRoleUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The unique identifier of the role. */
    role_id: number;
  }) => Promise<undefined>;

  /**
   * Gets an organization role that is available to this organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  To use this endpoint, the authenticated user must be one of:  - An administrator for the organization. - An organization member (or a member of a team) assigned a custom organization role that includes the **View organization roles** (`read_organization_custom_org_role`) permission. For more information, see "[Permissions for organization access](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-custom-organization-roles#permissions-for-organization-access)."  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#get-an-organization-role
   */
  getOrgRole: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the role. */
    role_id: number;
  }) => Promise<OrganizationRole>;

  /**
   * Lists the teams that are assigned to an organization role. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  To use this endpoint, you must be an administrator for the organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#list-teams-that-are-assigned-to-an-organization-role
   */
  listOrgRoleTeams: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the role. */
    role_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(TeamRoleAssignment)[]>;

  /**
   * Lists organization members that are assigned to an organization role. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)."  To use this endpoint, you must be an administrator for the organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/organization-roles#list-users-that-are-assigned-to-an-organization-role
   */
  listOrgRoleUsers: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the role. */
    role_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(UserRoleAssignment)[]>;

  /**
   * List all users who are outside collaborators of an organization.
   * @see https://docs.github.com/rest/orgs/outside-collaborators#list-outside-collaborators-for-an-organization
   */
  listOutsideCollaborators: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Filter the list of outside collaborators. `2fa_disabled` means that only outside collaborators without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only outside collaborators with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned. */
    filter?: "2fa_disabled" | "2fa_insecure" | "all";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * When an organization member is converted to an outside collaborator, they'll only have access to the repositories that their current team membership allows. The user will no longer be a member of the organization. For more information, see "[Converting an organization member to an outside collaborator](https://docs.github.com/articles/converting-an-organization-member-to-an-outside-collaborator/)". Converting an organization member to an outside collaborator may be restricted by enterprise administrators. For more information, see "[Enforcing repository management policies in your enterprise](https://docs.github.com/admin/policies/enforcing-policies-for-your-enterprise/enforcing-repository-management-policies-in-your-enterprise#enforcing-a-policy-for-inviting-outside-collaborators-to-repositories)."
   * @see https://docs.github.com/rest/orgs/outside-collaborators#convert-an-organization-member-to-outside-collaborator
   */
  convertMemberToOutsideCollaborator: (input: {
    /** When set to `true`, the request will be performed asynchronously. Returns a 202 status code when the job is successfully queued. */
    async?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Removing a user from this list will remove them from all the organization's repositories.
   * @see https://docs.github.com/rest/orgs/outside-collaborators#remove-outside-collaborator-from-an-organization
   */
  removeOutsideCollaborator: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Lists requests from organization members to access organization resources with a fine-grained personal access token.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#list-requests-to-access-organization-resources-with-fine-grained-personal-access-tokens
   */
  listPatGrantRequests: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The property by which to sort the results. */
    sort?: "created_at";
    /** The direction to sort the results by. */
    direction?: "asc" | "desc";
    /** A list of owner usernames to use to filter the results. */
    owner?: (string)[];
    /** The name of the repository to use to filter the results. */
    repository?: string;
    /** The permission to use to filter the results. */
    permission?: string;
    /** Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. */
    last_used_before?: string;
    /** Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. */
    last_used_after?: string;
    /** The ID of the token */
    token_id?: (string)[];
  }) => Promise<(OrganizationProgrammaticAccessGrantRequest)[]>;

  /**
   * Approves or denies multiple pending requests to access organization resources via a fine-grained personal access token.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#review-requests-to-access-organization-resources-with-fine-grained-personal-access-tokens
   */
  reviewPatGrantRequestsInBulk: (input: {
    /** Unique identifiers of the requests for access via fine-grained personal access token. Must be formed of between 1 and 100 `pat_request_id` values. */
    pat_request_ids?: (number)[];
    /** Action to apply to the requests. */
    action: "approve" | "deny";
    /** Reason for approving or denying the requests. Max 1024 characters. */
    reason?: string | null;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Approves or denies a pending request to access organization resources via a fine-grained personal access token.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#review-a-request-to-access-organization-resources-with-a-fine-grained-personal-access-token
   */
  reviewPatGrantRequest: (input: {
    /** Action to apply to the request. */
    action: "approve" | "deny";
    /** Reason for approving or denying the request. Max 1024 characters. */
    reason?: string | null;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Unique identifier of the request for access via fine-grained personal access token. */
    pat_request_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the repositories a fine-grained personal access token request is requesting access to.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#list-repositories-requested-to-be-accessed-by-a-fine-grained-personal-access-token
   */
  listPatGrantRequestRepositories: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Unique identifier of the request for access via fine-grained personal access token. */
    pat_request_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MinimalRepository)[]>;

  /**
   * Lists approved fine-grained personal access tokens owned by organization members that can access organization resources.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#list-fine-grained-personal-access-tokens-with-access-to-organization-resources
   */
  listPatGrants: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The property by which to sort the results. */
    sort?: "created_at";
    /** The direction to sort the results by. */
    direction?: "asc" | "desc";
    /** A list of owner usernames to use to filter the results. */
    owner?: (string)[];
    /** The name of the repository to use to filter the results. */
    repository?: string;
    /** The permission to use to filter the results. */
    permission?: string;
    /** Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. */
    last_used_before?: string;
    /** Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. */
    last_used_after?: string;
    /** The ID of the token */
    token_id?: (string)[];
  }) => Promise<(OrganizationProgrammaticAccessGrant)[]>;

  /**
   * Updates the access organization members have to organization resources via fine-grained personal access tokens. Limited to revoking a token's existing access.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#update-the-access-to-organization-resources-via-fine-grained-personal-access-tokens
   */
  updatePatAccesses: (input: {
    /** Action to apply to the fine-grained personal access token. */
    action: "revoke";
    /** The IDs of the fine-grained personal access tokens. */
    pat_ids: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Updates the access an organization member has to organization resources via a fine-grained personal access token. Limited to revoking the token's existing access. Limited to revoking a token's existing access.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#update-the-access-a-fine-grained-personal-access-token-has-to-organization-resources
   */
  updatePatAccess: (input: {
    /** Action to apply to the fine-grained personal access token. */
    action: "revoke";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the fine-grained personal access token. */
    pat_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the repositories a fine-grained personal access token has access to.  Only GitHub Apps can use this endpoint.
   * @see https://docs.github.com/rest/orgs/personal-access-tokens#list-repositories-a-fine-grained-personal-access-token-has-access-to
   */
  listPatGrantRepositories: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** Unique identifier of the fine-grained personal access token. */
    pat_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MinimalRepository)[]>;

  /**
   * Gets all custom properties defined for an organization. Organization members can read these properties.
   * @see https://docs.github.com/rest/orgs/custom-properties#get-all-custom-properties-for-an-organization
   */
  customPropertiesForReposGetOrganizationDefinitions: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(CustomProperty)[]>;

  /**
   * Creates new or updates existing custom properties defined for an organization in a batch.  If the property already exists, the existing property will be replaced with the new values. Missing optional values will fall back to default values, previous values will be overwritten. E.g. if a property exists with `values_editable_by: org_and_repo_actors` and it's updated without specifying `values_editable_by`, it will be updated to default value `org_actors`.  To use this endpoint, the authenticated user must be one of:   - An administrator for the organization.   - A user, or a user on a team, with the fine-grained permission of `custom_properties_org_definitions_manager` in the organization.
   * @see https://docs.github.com/rest/orgs/custom-properties#create-or-update-custom-properties-for-an-organization
   */
  customPropertiesForReposCreateOrUpdateOrganizationDefinitions: (input: {
    /** The array of custom properties to create or update. */
    properties: (CustomProperty)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(CustomProperty)[]>;

  /**
   * Gets a custom property that is defined for an organization. Organization members can read these properties.
   * @see https://docs.github.com/rest/orgs/custom-properties#get-a-custom-property-for-an-organization
   */
  customPropertiesForReposGetOrganizationDefinition: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The custom property name */
    custom_property_name: string;
  }) => Promise<CustomProperty>;

  /**
   * Creates a new or updates an existing custom property that is defined for an organization.  To use this endpoint, the authenticated user must be one of: - An administrator for the organization. - A user, or a user on a team, with the fine-grained permission of `custom_properties_org_definitions_manager` in the organization.
   * @see https://docs.github.com/rest/orgs/custom-properties#create-or-update-a-custom-property-for-an-organization
   */
  customPropertiesForReposCreateOrUpdateOrganizationDefinition: (input: {
    /** The type of the value for the property */
    value_type: "string" | "single_select" | "multi_select" | "true_false" | "url";
    /** Whether the property is required. */
    required?: boolean;
    /** Default value of the property */
    default_value?: string | (string)[] | null;
    /** Short description of the property */
    description?: string | null;
    /** An ordered list of the allowed values of the property. The property can have up to 200 allowed values. */
    allowed_values?: (string)[] | null;
    /** Who can edit the values of the property */
    values_editable_by?: "org_actors" | "org_and_repo_actors" | null;
    /** Whether setting properties values is mandatory */
    require_explicit_values?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The custom property name */
    custom_property_name: string;
  }) => Promise<CustomProperty>;

  /**
   * Removes a custom property that is defined for an organization.  To use this endpoint, the authenticated user must be one of:   - An administrator for the organization.   - A user, or a user on a team, with the fine-grained permission of `custom_properties_org_definitions_manager` in the organization.
   * @see https://docs.github.com/rest/orgs/custom-properties#remove-a-custom-property-for-an-organization
   */
  customPropertiesForReposDeleteOrganizationDefinition: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The custom property name */
    custom_property_name: string;
  }) => Promise<undefined>;

  /**
   * Lists organization repositories with all of their custom property values. Organization members can read these properties.
   * @see https://docs.github.com/rest/orgs/custom-properties#list-custom-property-values-for-organization-repositories
   */
  customPropertiesForReposGetOrganizationValues: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** Finds repositories in the organization with a query containing one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching for repositories](https://docs.github.com/articles/searching-for-repositories/)" for a detailed list of qualifiers. */
    repository_query?: string;
  }) => Promise<(OrgRepoCustomPropertyValues)[]>;

  /**
   * Create new or update existing custom property values for repositories in a batch that belong to an organization. Each target repository will have its custom property values updated to match the values provided in the request.  A maximum of 30 repositories can be updated in a single request.  Using a value of `null` for a custom property will remove or 'unset' the property value from the repository.  To use this endpoint, the authenticated user must be one of:   - An administrator for the organization.   - A user, or a user on a team, with the fine-grained permission of `custom_properties_org_values_editor` in the organization.
   * @see https://docs.github.com/rest/orgs/custom-properties#create-or-update-custom-property-values-for-organization-repositories
   */
  customPropertiesForReposCreateOrUpdateOrganizationValues: (input: {
    /** The names of repositories that the custom property values will be applied to. */
    repository_names: (string)[];
    /** List of custom property names and associated values to apply to the repositories. */
    properties: (CustomPropertyValue)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Members of an organization can choose to have their membership publicized or not.
   * @see https://docs.github.com/rest/orgs/members#list-public-organization-members
   */
  listPublicMembers: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Check if the provided user is a public member of the organization.
   * @see https://docs.github.com/rest/orgs/members#check-public-organization-membership-for-a-user
   */
  checkPublicMembershipForUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * The user can publicize their own membership. (A user cannot publicize the membership for another user.)  Note that you'll need to set `Content-Length` to zero when calling out to this endpoint. For more information, see "[HTTP method](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#http-method)."
   * @see https://docs.github.com/rest/orgs/members#set-public-organization-membership-for-the-authenticated-user
   */
  setPublicMembershipForAuthenticatedUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Removes the public membership for the authenticated user from the specified organization, unless public visibility is enforced by default.
   * @see https://docs.github.com/rest/orgs/members#remove-public-organization-membership-for-the-authenticated-user
   */
  removePublicMembershipForAuthenticatedUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Get the history of an organization ruleset.
   * @see https://docs.github.com/rest/orgs/rules#get-organization-ruleset-history
   */
  getOrgRulesetHistory: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The ID of the ruleset. */
    ruleset_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(RulesetVersion)[]>;

  /**
   * Get a version of an organization ruleset.
   * @see https://docs.github.com/rest/orgs/rules#get-organization-ruleset-version
   */
  getOrgRulesetVersion: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The ID of the ruleset. */
    ruleset_id: number;
    /** The ID of the version */
    version_id: number;
  }) => Promise<RulesetVersionWithState>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed starting January 1, 2026. Please use the "[Organization Roles](https://docs.github.com/rest/orgs/organization-roles)" endpoints instead.
   * @see https://docs.github.com/rest/orgs/security-managers#list-security-manager-teams
   */
  listSecurityManagerTeams: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(TeamSimple)[]>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed starting January 1, 2026. Please use the "[Organization Roles](https://docs.github.com/rest/orgs/organization-roles)" endpoints instead.
   * @see https://docs.github.com/rest/orgs/security-managers#add-a-security-manager-team
   */
  addSecurityManagerTeam: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The slug of the team name. */
    team_slug: string;
  }) => Promise<undefined>;

  /**
   * > [!WARNING] > **Closing down notice:** This operation is closing down and will be removed starting January 1, 2026. Please use the "[Organization Roles](https://docs.github.com/rest/orgs/organization-roles)" endpoints instead.
   * @see https://docs.github.com/rest/orgs/security-managers#remove-a-security-manager-team
   */
  removeSecurityManagerTeam: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The slug of the team name. */
    team_slug: string;
  }) => Promise<undefined>;

  /**
   * Gets the immutable releases policy for repositories in an organization.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#get-immutable-releases-settings-for-an-organization
   */
  getImmutableReleasesSettings: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<ImmutableReleasesOrganizationSettings>;

  /**
   * Sets the immutable releases policy for repositories in an organization.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#set-immutable-releases-settings-for-an-organization
   */
  setImmutableReleasesSettings: (input: {
    /** The policy that controls how immutable releases are enforced in the organization. */
    enforced_repositories: "all" | "none" | "selected";
    /** An array of repository ids for which immutable releases enforcement should be applied. You can only provide a list of repository ids when the `enforced_repositories` is set to `selected`. You can add and remove individual repositories using the [Enable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#enable-a-selected-repository-for-immutable-releases-in-an-organization) and [Disable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#disable-a-selected-repository-for-immutable-releases-in-an-organization) endpoints. */
    selected_repository_ids?: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * List all of the repositories that have been selected for immutable releases enforcement in an organization.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#list-selected-repositories-for-immutable-releases-enforcement
   */
  getImmutableReleasesSettingsRepositories: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<{ total_count: number; repositories: (MinimalRepository)[] }>;

  /**
   * Replaces all repositories that have been selected for immutable releases enforcement in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#set-selected-repositories-for-immutable-releases-enforcement
   */
  setImmutableReleasesSettingsRepositories: (input: {
    /** An array of repository ids for which immutable releases enforcement should be applied. You can only provide a list of repository ids when the `enforced_repositories` is set to `selected`. You can add and remove individual repositories using the [Enable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#enable-a-selected-repository-for-immutable-releases-in-an-organization) and [Disable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#disable-a-selected-repository-for-immutable-releases-in-an-organization) endpoints. */
    selected_repository_ids: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Adds a repository to the list of selected repositories that are enforced for immutable releases in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#enable-a-selected-repository-for-immutable-releases-in-an-organization
   */
  enableSelectedRepositoryImmutableReleasesOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Removes a repository from the list of selected repositories that are enforced for immutable releases in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`.  OAuth tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#disable-a-selected-repository-for-immutable-releases-in-an-organization
   */
  disableSelectedRepositoryImmutableReleasesOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * > [!WARNING] > **Closing down notice:** The ability to enable or disable a security feature for all eligible repositories in an organization is closing down. Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. For more information, see the [changelog](https://github.blog/changelog/2024-07-22-deprecation-of-api-endpoint-to-enable-or-disable-a-security-feature-for-an-organization/).  Enables or disables the specified security feature for all eligible repositories in an organization. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)."  The authenticated user must be an organization owner or be member of a team with the security manager role to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:org`, `write:org`, or `repo` scopes to use this endpoint.
   * @see https://docs.github.com/rest/orgs/orgs#enable-or-disable-a-security-feature-for-an-organization
   */
  enableOrDisableSecurityProductOnAllOrgRepos: (input: {
    /** CodeQL query suite to be used. If you specify the `query_suite` parameter, the default setup will be configured with this query suite only on all repositories that didn't have default setup already configured. It will not change the query suite on repositories that already have default setup configured. If you don't specify any `query_suite` in your request, the preferred query suite of the organization will be applied. */
    query_suite?: "default" | "extended";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The security feature to enable or disable. */
    security_product: "dependency_graph" | "dependabot_alerts" | "dependabot_security_updates" | "advanced_security" | "code_scanning_default_setup" | "secret_scanning" | "secret_scanning_push_protection";
    /** The action to take.  `enable_all` means to enable the specified security feature for all repositories in the organization. `disable_all` means to disable the specified security feature for all repositories in the organization. */
    enablement: "enable_all" | "disable_all";
  }) => Promise<undefined>;

  /**
   * Lists all of the authenticated user's organization memberships.
   * @see https://docs.github.com/rest/orgs/members#list-organization-memberships-for-the-authenticated-user
   */
  listMembershipsForAuthenticatedUser: (input: {
    /** Indicates the state of the memberships to return. If not specified, the API returns both active and pending memberships. */
    state?: "active" | "pending";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(OrgMembership)[]>;

  /**
   * If the authenticated user is an active or pending member of the organization, this endpoint will return the user's membership. If the authenticated user is not affiliated with the organization, a `404` is returned. This endpoint will return a `403` if the request is made by a GitHub App that is blocked by the organization.
   * @see https://docs.github.com/rest/orgs/members#get-an-organization-membership-for-the-authenticated-user
   */
  getMembershipForAuthenticatedUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrgMembership>;

  /**
   * Converts the authenticated user to an active member of the organization, if that user has a pending invitation from the organization.
   * @see https://docs.github.com/rest/orgs/members#update-an-organization-membership-for-the-authenticated-user
   */
  updateMembershipForAuthenticatedUser: (input: {
    /** The state that the membership should be in. Only `"active"` will be accepted. */
    state: "active";
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OrgMembership>;

  /**
   * List organizations for the authenticated user.  For OAuth app tokens and personal access tokens (classic), this endpoint only lists organizations that your authorization allows you to operate on in some way (e.g., you can list teams with `read:org` scope, you can publicize your organization membership with `user` scope, etc.). Therefore, this API requires at least `user` or `read:org` scope for OAuth app tokens and personal access tokens (classic). Requests with insufficient scope will receive a `403 Forbidden` response.  > [!NOTE] > Requests using a fine-grained access token will receive a `200 Success` response with an empty list.
   * @see https://docs.github.com/rest/orgs/orgs#list-organizations-for-the-authenticated-user
   */
  listForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(OrganizationSimple)[]>;

  /**
   * List [public organization memberships](https://docs.github.com/articles/publicizing-or-concealing-organization-membership) for the specified user.  This method only lists _public_ memberships, regardless of authentication. If you need to fetch all of the organization memberships (public and private) for the authenticated user, use the [List organizations for the authenticated user](https://docs.github.com/rest/orgs/orgs#list-organizations-for-the-authenticated-user) API instead.
   * @see https://docs.github.com/rest/orgs/orgs#list-organizations-for-a-user
   */
  listForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(OrganizationSimple)[]>;
};
