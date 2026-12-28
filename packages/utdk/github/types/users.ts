import type { Email, GpgKey, Hovercard, Key, KeySimple, PrivateUser, PublicUser, SimpleUser, SocialAccount, SshSigningKey } from "./schemas.js";

export type UsersOperations = {
  /**
   * OAuth app tokens and personal access tokens (classic) need the `user` scope in order for the response to include private profile information.
   * @see https://docs.github.com/rest/users/users#get-the-authenticated-user
   */
  getAuthenticated: () => Promise<PrivateUser | PublicUser>;

  /**
   * **Note:** If your email is set to private and you send an `email` parameter as part of this request to update your profile, your privacy settings are still enforced: the email address will not be displayed on your public profile or via the API.
   * @see https://docs.github.com/rest/users/users#update-the-authenticated-user
   */
  updateAuthenticated: (input: {
    /** The new name of the user. */
    name?: string;
    /** The publicly visible email address of the user. */
    email?: string;
    /** The new blog URL of the user. */
    blog?: string;
    /** The new Twitter username of the user. */
    twitter_username?: string | null;
    /** The new company of the user. */
    company?: string;
    /** The new location of the user. */
    location?: string;
    /** The new hiring availability of the user. */
    hireable?: boolean;
    /** The new short biography of the user. */
    bio?: string;
  }) => Promise<PrivateUser>;

  /**
   * List the users you've blocked on your personal account.
   * @see https://docs.github.com/rest/users/blocking#list-users-blocked-by-the-authenticated-user
   */
  listBlockedByAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Returns a 204 if the given user is blocked by the authenticated user. Returns a 404 if the given user is not blocked by the authenticated user, or if the given user account has been identified as spam by GitHub.
   * @see https://docs.github.com/rest/users/blocking#check-if-a-user-is-blocked-by-the-authenticated-user
   */
  checkBlocked: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Blocks the given user and returns a 204. If the authenticated user cannot block the given user a 422 is returned.
   * @see https://docs.github.com/rest/users/blocking#block-a-user
   */
  block: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Unblocks the given user and returns a 204.
   * @see https://docs.github.com/rest/users/blocking#unblock-a-user
   */
  unblock: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Sets the visibility for your primary email addresses.
   * @see https://docs.github.com/rest/users/emails#set-primary-email-visibility-for-the-authenticated-user
   */
  setPrimaryEmailVisibilityForAuthenticatedUser: (input: {
    /** Denotes whether an email is publicly visible. */
    visibility: "public" | "private";
  }) => Promise<(Email)[]>;

  /**
   * Lists all of your email addresses, and specifies which one is visible to the public.  OAuth app tokens and personal access tokens (classic) need the `user:email` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/emails#list-email-addresses-for-the-authenticated-user
   */
  listEmailsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(Email)[]>;

  /**
   * OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/emails#add-an-email-address-for-the-authenticated-user
   */
  addEmailForAuthenticatedUser: (input: {
    body?: { emails: (string)[] } | (string)[] | string;
  }) => Promise<(Email)[]>;

  /**
   * OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/emails#delete-an-email-address-for-the-authenticated-user
   */
  deleteEmailForAuthenticatedUser: (input: {
    body?: { emails: (string)[] } | (string)[] | string;
  }) => Promise<undefined>;

  /**
   * Lists the people following the authenticated user.
   * @see https://docs.github.com/rest/users/followers#list-followers-of-the-authenticated-user
   */
  listFollowersForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Lists the people who the authenticated user follows.
   * @see https://docs.github.com/rest/users/followers#list-the-people-the-authenticated-user-follows
   */
  listFollowedByAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Check if a person is followed by the authenticated user
   * @see https://docs.github.com/rest/users/followers#check-if-a-person-is-followed-by-the-authenticated-user
   */
  checkPersonIsFollowedByAuthenticated: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Note that you'll need to set `Content-Length` to zero when calling out to this endpoint. For more information, see "[HTTP verbs](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#http-method)."  OAuth app tokens and personal access tokens (classic) need the `user:follow` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/followers#follow-a-user
   */
  follow: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * OAuth app tokens and personal access tokens (classic) need the `user:follow` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/followers#unfollow-a-user
   */
  unfollow: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Lists the current user's GPG keys.  OAuth app tokens and personal access tokens (classic) need the `read:gpg_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/gpg-keys#list-gpg-keys-for-the-authenticated-user
   */
  listGpgKeysForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(GpgKey)[]>;

  /**
   * Adds a GPG key to the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `write:gpg_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/gpg-keys#create-a-gpg-key-for-the-authenticated-user
   */
  createGpgKeyForAuthenticatedUser: (input: {
    /** A descriptive name for the new key. */
    name?: string;
    /** A GPG key in ASCII-armored format. */
    armored_public_key: string;
  }) => Promise<GpgKey>;

  /**
   * View extended details for a single GPG key.  OAuth app tokens and personal access tokens (classic) need the `read:gpg_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/gpg-keys#get-a-gpg-key-for-the-authenticated-user
   */
  getGpgKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the GPG key. */
    gpg_key_id: number;
  }) => Promise<GpgKey>;

  /**
   * Removes a GPG key from the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `admin:gpg_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/gpg-keys#delete-a-gpg-key-for-the-authenticated-user
   */
  deleteGpgKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the GPG key. */
    gpg_key_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the public SSH keys for the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `read:public_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/keys#list-public-ssh-keys-for-the-authenticated-user
   */
  listPublicSshKeysForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(Key)[]>;

  /**
   * Adds a public SSH key to the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `write:public_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/keys#create-a-public-ssh-key-for-the-authenticated-user
   */
  createPublicSshKeyForAuthenticatedUser: (input: {
    /** A descriptive name for the new key. */
    title?: string;
    /** The public SSH key to add to your GitHub account. */
    key: string;
  }) => Promise<Key>;

  /**
   * View extended details for a single public SSH key.  OAuth app tokens and personal access tokens (classic) need the `read:public_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/keys#get-a-public-ssh-key-for-the-authenticated-user
   */
  getPublicSshKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the key. */
    key_id: number;
  }) => Promise<Key>;

  /**
   * Removes a public SSH key from the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `admin:public_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/keys#delete-a-public-ssh-key-for-the-authenticated-user
   */
  deletePublicSshKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the key. */
    key_id: number;
  }) => Promise<undefined>;

  /**
   * Lists your publicly visible email address, which you can set with the [Set primary email visibility for the authenticated user](https://docs.github.com/rest/users/emails#set-primary-email-visibility-for-the-authenticated-user) endpoint.  OAuth app tokens and personal access tokens (classic) need the `user:email` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/emails#list-public-email-addresses-for-the-authenticated-user
   */
  listPublicEmailsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(Email)[]>;

  /**
   * Lists all of your social accounts.
   * @see https://docs.github.com/rest/users/social-accounts#list-social-accounts-for-the-authenticated-user
   */
  listSocialAccountsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SocialAccount)[]>;

  /**
   * Add one or more social accounts to the authenticated user's profile.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/social-accounts#add-social-accounts-for-the-authenticated-user
   */
  addSocialAccountForAuthenticatedUser: (input: {
    /** Full URLs for the social media profiles to add. */
    account_urls: (string)[];
  }) => Promise<(SocialAccount)[]>;

  /**
   * Deletes one or more social accounts from the authenticated user's profile.  OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/social-accounts#delete-social-accounts-for-the-authenticated-user
   */
  deleteSocialAccountForAuthenticatedUser: (input: {
    /** Full URLs for the social media profiles to delete. */
    account_urls: (string)[];
  }) => Promise<undefined>;

  /**
   * Lists the SSH signing keys for the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `read:ssh_signing_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/ssh-signing-keys#list-ssh-signing-keys-for-the-authenticated-user
   */
  listSshSigningKeysForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SshSigningKey)[]>;

  /**
   * Creates an SSH signing key for the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `write:ssh_signing_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/ssh-signing-keys#create-a-ssh-signing-key-for-the-authenticated-user
   */
  createSshSigningKeyForAuthenticatedUser: (input: {
    /** A descriptive name for the new key. */
    title?: string;
    /** The public SSH key to add to your GitHub account. For more information, see "[Checking for existing SSH keys](https://docs.github.com/authentication/connecting-to-github-with-ssh/checking-for-existing-ssh-keys)." */
    key: string;
  }) => Promise<SshSigningKey>;

  /**
   * Gets extended details for an SSH signing key.  OAuth app tokens and personal access tokens (classic) need the `read:ssh_signing_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/ssh-signing-keys#get-an-ssh-signing-key-for-the-authenticated-user
   */
  getSshSigningKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the SSH signing key. */
    ssh_signing_key_id: number;
  }) => Promise<SshSigningKey>;

  /**
   * Deletes an SSH signing key from the authenticated user's GitHub account.  OAuth app tokens and personal access tokens (classic) need the `admin:ssh_signing_key` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/ssh-signing-keys#delete-an-ssh-signing-key-for-the-authenticated-user
   */
  deleteSshSigningKeyForAuthenticatedUser: (input: {
    /** The unique identifier of the SSH signing key. */
    ssh_signing_key_id: number;
  }) => Promise<undefined>;

  /**
   * Provides publicly available information about someone with a GitHub account. This method takes their durable user `ID` instead of their `login`, which can change over time.  If you are requesting information about an [Enterprise Managed User](https://docs.github.com/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/about-enterprise-managed-users), or a GitHub App bot that is installed in an organization that uses Enterprise Managed Users, your requests must be authenticated as a user or GitHub App that has access to the organization to view that account's information. If you are not authorized, the request will return a `404 Not Found` status.  The `email` key in the following response is the publicly visible email address from your GitHub [profile page](https://github.com/settings/profile). When setting up your profile, you can select a primary email address to be public which provides an email entry for this endpoint. If you do not set a public email address for `email`, then it will have a value of `null`. You only see publicly visible email addresses when authenticated with GitHub. For more information, see [Authentication](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#authentication).  The Emails API enables you to list all of your email addresses, and toggle a primary email to be visible publicly. For more information, see [Emails API](https://docs.github.com/rest/users/emails).
   * @see https://docs.github.com/rest/users/users#get-a-user-using-their-id
   */
  getById: (input: {
    /** account_id parameter */
    account_id: number;
  }) => Promise<PrivateUser | PublicUser>;

  /**
   * Lists all users, in the order that they signed up on GitHub. This list includes personal user accounts and organization accounts.  Note: Pagination is powered exclusively by the `since` parameter. Use the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers) to get the URL for the next page of users.
   * @see https://docs.github.com/rest/users/users#list-users
   */
  list: (input: {
    /** A user ID. Only return users with an ID greater than this ID. */
    since?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Provides publicly available information about someone with a GitHub account.  If you are requesting information about an [Enterprise Managed User](https://docs.github.com/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/about-enterprise-managed-users), or a GitHub App bot that is installed in an organization that uses Enterprise Managed Users, your requests must be authenticated as a user or GitHub App that has access to the organization to view that account's information. If you are not authorized, the request will return a `404 Not Found` status.  The `email` key in the following response is the publicly visible email address from your GitHub [profile page](https://github.com/settings/profile). When setting up your profile, you can select a primary email address to be public which provides an email entry for this endpoint. If you do not set a public email address for `email`, then it will have a value of `null`. You only see publicly visible email addresses when authenticated with GitHub. For more information, see [Authentication](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#authentication).  The Emails API enables you to list all of your email addresses, and toggle a primary email to be visible publicly. For more information, see [Emails API](https://docs.github.com/rest/users/emails).
   * @see https://docs.github.com/rest/users/users#get-a-user
   */
  getByUsername: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<PrivateUser | PublicUser>;

  /**
   * List a collection of artifact attestations associated with any entry in a list of subject digests owned by a user.  The collection of attestations returned by this endpoint is filtered according to the authenticated user's permissions; if the authenticated user cannot read a repository, the attestations associated with that repository will not be included in the response. In addition, when using a fine-grained access token the `attestations:read` permission is required.  **Please note:** in order to offer meaningful security benefits, an attestation's signature and timestamps **must** be cryptographically verified, and the identity of the attestation signer **must** be validated. Attestations can be verified using the [GitHub CLI `attestation verify` command](https://cli.github.com/manual/gh_attestation_verify). For more information, see [our guide on how to use artifact attestations to establish a build's provenance](https://docs.github.com/actions/security-guides/using-artifact-attestations-to-establish-provenance-for-builds).
   * @see https://docs.github.com/rest/users/attestations#list-attestations-by-bulk-subject-digests
   */
  listAttestationsBulk: (input: {
    /** List of subject digests to fetch attestations for. */
    subject_digests: (string)[];
    /** Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types. */
    predicate_type?: string;
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
  }) => Promise<{ attestations_subject_digests?: { [key: string]: ({ bundle?: { mediaType?: string; verificationMaterial?: { [key: string]: unknown }; dsseEnvelope?: { [key: string]: unknown } }; repository_id?: number; bundle_url?: string })[] | null | undefined }; page_info?: { has_next?: boolean; has_previous?: boolean; next?: string; previous?: string } }>;

  /**
   * Delete artifact attestations in bulk by either subject digests or unique ID.
   * @see https://docs.github.com/rest/users/attestations#delete-attestations-in-bulk
   */
  deleteAttestationsBulk: (input: {
    /** The request body must include either `subject_digests` or `attestation_ids`, but not both. */
    body: { subject_digests: (string)[] } | { attestation_ids: (number)[] };
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<undefined>;

  /**
   * Delete an artifact attestation by subject digest.
   * @see https://docs.github.com/rest/users/attestations#delete-attestations-by-subject-digest
   */
  deleteAttestationsBySubjectDigest: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** Subject Digest */
    subject_digest: string;
  }) => Promise<undefined>;

  /**
   * Delete an artifact attestation by unique ID that is associated with a repository owned by a user.
   * @see https://docs.github.com/rest/users/attestations#delete-attestations-by-id
   */
  deleteAttestationsById: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** Attestation ID */
    attestation_id: number;
  }) => Promise<undefined>;

  /**
   * List a collection of artifact attestations with a given subject digest that are associated with repositories owned by a user.  The collection of attestations returned by this endpoint is filtered according to the authenticated user's permissions; if the authenticated user cannot read a repository, the attestations associated with that repository will not be included in the response. In addition, when using a fine-grained access token the `attestations:read` permission is required.  **Please note:** in order to offer meaningful security benefits, an attestation's signature and timestamps **must** be cryptographically verified, and the identity of the attestation signer **must** be validated. Attestations can be verified using the [GitHub CLI `attestation verify` command](https://cli.github.com/manual/gh_attestation_verify). For more information, see [our guide on how to use artifact attestations to establish a build's provenance](https://docs.github.com/actions/security-guides/using-artifact-attestations-to-establish-provenance-for-builds).
   * @see https://docs.github.com/rest/users/attestations#list-attestations
   */
  listAttestations: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** Subject Digest */
    subject_digest: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types. */
    predicate_type?: string;
  }) => Promise<{ attestations?: ({ bundle?: { mediaType?: string; verificationMaterial?: { [key: string]: unknown }; dsseEnvelope?: { [key: string]: unknown } }; repository_id?: number; bundle_url?: string; initiator?: string })[] }>;

  /**
   * Lists the people following the specified user.
   * @see https://docs.github.com/rest/users/followers#list-followers-of-a-user
   */
  listFollowersForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Lists the people who the specified user follows.
   * @see https://docs.github.com/rest/users/followers#list-the-people-a-user-follows
   */
  listFollowingForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SimpleUser)[]>;

  /**
   * Check if a user follows another user
   * @see https://docs.github.com/rest/users/followers#check-if-a-user-follows-another-user
   */
  checkFollowingForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    target_user: string;
  }) => Promise<undefined>;

  /**
   * Lists the GPG keys for a user. This information is accessible by anyone.
   * @see https://docs.github.com/rest/users/gpg-keys#list-gpg-keys-for-a-user
   */
  listGpgKeysForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(GpgKey)[]>;

  /**
   * Provides hovercard information. You can find out more about someone in relation to their pull requests, issues, repositories, and organizations.    The `subject_type` and `subject_id` parameters provide context for the person's hovercard, which returns more information than without the parameters. For example, if you wanted to find out more about `octocat` who owns the `Spoon-Knife` repository, you would use a `subject_type` value of `repository` and a `subject_id` value of `1300192` (the ID of the `Spoon-Knife` repository).  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/users/users#get-contextual-information-for-a-user
   */
  getContextForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** Identifies which additional information you'd like to receive about the person's hovercard. Can be `organization`, `repository`, `issue`, `pull_request`. **Required** when using `subject_id`. */
    subject_type?: "organization" | "repository" | "issue" | "pull_request";
    /** Uses the ID for the `subject_type` you specified. **Required** when using `subject_type`. */
    subject_id?: string;
  }) => Promise<Hovercard>;

  /**
   * Lists the _verified_ public SSH keys for a user. This is accessible by anyone.
   * @see https://docs.github.com/rest/users/keys#list-public-keys-for-a-user
   */
  listPublicKeysForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(KeySimple)[]>;

  /**
   * Lists social media accounts for a user. This endpoint is accessible by anyone.
   * @see https://docs.github.com/rest/users/social-accounts#list-social-accounts-for-a-user
   */
  listSocialAccountsForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SocialAccount)[]>;

  /**
   * Lists the SSH signing keys for a user. This operation is accessible by anyone.
   * @see https://docs.github.com/rest/users/ssh-signing-keys#list-ssh-signing-keys-for-a-user
   */
  listSshSigningKeysForUser: (input: {
    /** The handle for the GitHub user account. */
    username: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(SshSigningKey)[]>;
};
