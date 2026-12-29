import type { AllowlistIdentifier, BlocklistIdentifier, BlocklistIdentifiers, Client, Client2, CommerceCreditBalanceResponse, CommerceCreditLedgerResponse, CommerceSubscription, DeletedObject, EmailAddress, Invitation, Jwks, OAuthAccessToken, Organization, OrganizationCursorPage, OrganizationDomain, OrganizationDomains, OrganizationInvitation, OrganizationInvitations, OrganizationInvitationsWithPublicOrganizationData, OrganizationMembership, OrganizationMemberships, OrganizationWithLogo, Organizations, OrganizationsWithoutTotalCount, PasswordHasher, PhoneNumber, ReassignmentMappings, Reverification, Session, SessionRefresh, SvixUrl, TotalCount, User, UserCursorPage } from "./schemas.js";

export type ClerkClient = {
  /**
   * Retrieve the JSON Web Key Set of the instance
   */
  getJwks: () => Promise<Jwks>;

  /**
   * Verifies the client in the provided token
   */
  verifyClient: (input: {
    /** A JWT that represents the active client. */
    token: string;
  }) => Promise<Client>;

  /**
   * Returns the details of a client.
   */
  getClient: (input: {
    /** Client ID. */
    client_id: string;
  }) => Promise<Client>;

  /**
   * Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe. Returns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration. To sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.
   */
  revokeClient: (input: {
    client_id: string;
  }) => Promise<Client2>;

  /**
   * Create a new email address
   */
  createEmailAddress: (input: {
    /** The ID representing the user */
    user_id: string;
    /** The new email address. Must adhere to the RFC 5322 specification for email address format. */
    email_address: string;
    /** When created, the email address will be marked as verified. */
    verified?: boolean | null;
    /** Create this email address as the primary email address for the user. Default: false, unless it is the first email address. */
    primary?: boolean | null;
    /** If set to `true` and the email address is created as the user's new primary, the previous primary email address is notified of the change. By default, no notification is sent. */
    notify_primary_email_address_changed?: boolean | null;
  }) => Promise<EmailAddress>;

  /**
   * Returns the details of an email address.
   */
  getEmailAddress: (input: {
    /** The ID of the email address to retrieve */
    email_address_id: string;
  }) => Promise<EmailAddress>;

  /**
   * Updates an email address.
   */
  updateEmailAddress: (input: {
    /** The email address will be marked as verified. */
    verified?: boolean | null;
    /** Set this email address as the primary email address for the user. */
    primary?: boolean | null;
    /** If set to `true` and this update makes the email address the user's new primary, the previous primary email address is notified of the change. By default, no notification is sent. */
    notify_primary_email_address_changed?: boolean | null;
    /** The ID of the email address to update */
    email_address_id: string;
  }) => Promise<EmailAddress>;

  /**
   * Delete the email address with the given ID
   */
  deleteEmailAddress: (input: {
    /** The ID of the email address to delete */
    email_address_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Sends a one-time code to the given email address so that a backend can verify the user controls it (for example, in a custom, backend-driven sign-in flow). The code is tracked on its own verification; confirm it with attempt_verification.
   */
  prepareEmailAddressVerification: (input: {
    /** The ID of the email address to send the verification code to */
    email_address_id: string;
  }) => Promise<{ object?: string; id?: string; status?: string; strategy?: string; attempts?: number | null; expire_at?: number | null; channel?: string | null }>;

  /**
   * Checks a one-time code against the verification identified by verification_id, and returns the verification with its updated status (`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a backend driving its own frontend can react on every attempt — an incorrect or expired code is reported through the status, not as an error. Resubmitting a verification whose code was already accepted is rejected with a `verification_already_verified` error. If the code is correct and the email address is not already verified, it is also marked as verified as a side effect (just as it would be in a frontend verification flow); an already verified email address is left unchanged. It never creates a session; to sign the user in afterwards, mint a sign-in token.
   */
  attemptEmailAddressVerification: (input: {
    /** The ID of the verification to check, such as one returned by prepare_verification */
    verification_id: string;
    /** The verification code that was sent to the email address */
    code: string;
    /** When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked. Has no effect on instances with user lockout disabled. To enforce lockout across a password check and a sign-in token, set this parameter on both requests. */
    honor_lockout?: boolean;
    /** The ID of the email address whose code is being verified */
    email_address_id: string;
  }) => Promise<{ object?: string; id?: string; status?: string; strategy?: string; attempts?: number | null; expire_at?: number | null; channel?: string | null }>;

  /**
   * Replaces all of the user's email addresses with a single primary email address. By default the new email address is created verified, with the admin verification strategy. When `identification_status` is `reserved` it is created reserved instead: unverified but usable for sign-in and locked so no other user can claim it. When it is `unverified` the address is neither usable for sign-in nor locked. Any existing email addresses are deleted. If an existing email address is linked to a connected account, the request is rejected; remove the connected account first.  **Warning:** `identification_status: unverified` can lock the user out of their account. An unverified email address cannot be used to sign in, so if the user has no other verified or reserved identifier, deleting their existing email addresses leaves them unable to authenticate — and unable to verify the new address, since that requires signing in. Recovery then requires another admin API call.
   */
  replaceUserEmailAddress: (input: {
    /** The new email address. Must adhere to the RFC 5322 specification for email address format. */
    email_address: string;
    /** Controls the status of the replacement email address. Defaults to `verified`. Set to `reserved` to create it reserved (unverified but usable for sign-in and locked so no other user can claim it), or to `unverified` to create it neither usable for sign-in nor locked.  **Warning:** `unverified` can lock the user out of their account. An unverified email address cannot be used to sign in, so if the user has no other verified or reserved identifier, they will be unable to authenticate and unable to verify this address. Prefer `reserved` unless you specifically need the address left unclaimed — for example so that another user can also hold it until one of them verifies it. */
    identification_status?: "verified" | "reserved" | "unverified";
    /** If set to `true`, the user's previous primary email address is notified that the primary email address has changed. No notification is sent when the replacement is the user's current primary email address. By default, no notification is sent. */
    notify_primary_email_address_changed?: boolean | null;
    /** The ID of the user whose email address to replace */
    user_id: string;
  }) => Promise<EmailAddress>;

  /**
   * Replaces all of the user's phone numbers with a single primary phone number. By default the new phone number is created verified, with the admin verification strategy. When `identification_status` is `reserved` it is created reserved instead: unverified but usable for sign-in and locked so no other user can claim it. When it is `unverified` the phone number is neither usable for sign-in nor locked. The new phone number is never reserved for second factor. Any existing phone numbers are deleted; replacing a phone number that is reserved for second factor disables the user's MFA.  **Warning:** `identification_status: unverified` can lock the user out of their account. An unverified phone number cannot be used to sign in, so if the user has no other verified or reserved identifier, deleting their existing phone numbers leaves them unable to authenticate — and unable to verify the new number, since that requires signing in. Recovery then requires another admin API call.
   */
  replaceUserPhoneNumber: (input: {
    /** The new phone number. Must adhere to the E.164 standard for phone number format. */
    phone_number: string;
    /** Controls the status of the replacement phone number. Defaults to `verified`. Set to `reserved` to create it reserved (unverified but usable for sign-in and locked so no other user can claim it), or to `unverified` to create it neither usable for sign-in nor locked.  **Warning:** `unverified` can lock the user out of their account. An unverified phone number cannot be used to sign in, so if the user has no other verified or reserved identifier, they will be unable to authenticate and unable to verify this number. Prefer `reserved` unless you specifically need the number left unclaimed — for example so that another user can also hold it until one of them verifies it. */
    identification_status?: "verified" | "reserved" | "unverified";
    /** The ID of the user whose phone number to replace */
    user_id: string;
  }) => Promise<PhoneNumber>;

  /**
   * Returns a list of sessions matching the provided criteria. The sessions are returned sorted by creation date, with the newest sessions appearing first.  Note: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.  **Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however moving forward at least one of `client_id` or `user_id` parameters should be provided.
   */
  getSessionList: (input: {
    /** List sessions for the given client */
    client_id?: string;
    /** List sessions for the given user */
    user_id?: string;
    /** Filter sessions by the provided status */
    status?: "abandoned" | "active" | "ended" | "expired" | "removed" | "replaced" | "revoked";
    /** Whether to paginate the results. If true, the results will be paginated. If false, the results will not be paginated. */
    paginated?: boolean;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<(Session)[]>;

  /**
   * Create a new active session for the provided user ID.  **This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend, we recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.
   */
  createSession: (input: {
    /** The ID representing the user */
    user_id: string;
    /** The ID of the organization to set as active for this session */
    active_organization_id?: string;
  }) => Promise<Session>;

  /**
   * Retrieve the details of a session
   */
  getSession: (input: {
    /** The ID of the session */
    session_id: string;
  }) => Promise<Session>;

  /**
   * Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.  `expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.  Only active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.  Take the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.  Requires a plan that includes custom session duration.
   */
  updateSession: (input: {
    /** When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`). Must be at least 5 minutes and at most 10 years from now. */
    expire_at: string;
    /** The ID of the session */
    session_id: string;
  }) => Promise<Session>;

  /**
   * Refreshes a session by creating a new session token. A 401 is returned when there are validation errors, which signals the SDKs to fall back to the handshake flow.
   */
  refreshSession: (input: {
    /** The JWT that is sent via the `__session` cookie from your frontend. Note: this JWT must be associated with the supplied session ID. */
    expired_token: string;
    /** The refresh token from the `__refresh` cookie set via FAPI's handshake flow. */
    refresh_token: string;
    /** The origin of the request. */
    request_origin: string;
    /** The headers of the request. */
    request_headers?: { [key: string]: unknown } | null;
    /** The format of the response. */
    format?: "token" | "cookie" | null;
    /** The IP address of the request. */
    request_originating_ip?: string | null;
    /** The ID of the session */
    session_id: string;
  }) => Promise<SessionRefresh>;

  /**
   * Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids). 
   */
  getReverification: (input: {
    /** The ID of the session the reverification belongs to */
    session_id: string;
    /** The ID of the reverification */
    reverification_id: string;
  }) => Promise<Reverification>;

  /**
   * Sets the status of a session as "revoked", which is an unauthenticated state. In multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.
   */
  revokeSession: (input: {
    /** When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked. Device Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected. For a session that a native application received through hosted auth, this also forgets the browser the user signed in on. The user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email. A value that is not a boolean returns a 422 and does not revoke the session. */
    reset_device_trust?: boolean;
    /** Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`. */
    reset_client_trust?: boolean;
    /** The ID of the session */
    session_id: string;
  }) => Promise<Session>;

  /**
   * Creates a session JSON Web Token (JWT) based on a session.
   */
  createSessionToken: (input: {
    /** Use this parameter to override the default session token lifetime. */
    expires_in_seconds?: number | null;
    /** The ID of the session */
    session_id: string;
  }) => Promise<{ object?: "token"; jwt?: string }>;

  /**
   * Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance
   */
  createSessionTokenFromTemplate: (input: {
    /** Use this parameter to override the JWT lifetime. */
    expires_in_seconds?: number | null;
    /** The ID of the session */
    session_id: string;
    /** The name of the JWT template defined in your instance (e.g. `custom_hasura`). */
    template_name: string;
  }) => Promise<{ object?: "token"; jwt?: string }>;

  /**
   * Returns a list of all users. The users are returned sorted by creation date, with the newest users appearing first.  To walk more than a few pages, paginate with `starting_after` rather than `offset`. A cursor page costs the same no matter how far into the list it sits, while a large `offset` has to walk and discard every row before it, so it gets progressively slower and eventually times out. Cursor pagination requires the `created_at` ordering, which is the default.
   */
  getUserList: (input: {
    /** Returns users with the specified email addresses. Accepts up to 100 email addresses. Any email addresses not found are ignored. */
    email_address?: (string)[];
    /** Returns users with the specified phone numbers. Accepts up to 100 phone numbers. Any phone numbers not found are ignored. */
    phone_number?: (string)[];
    /** Returns users with the specified external IDs. For each external ID, the `+` and `-` can be prepended to the ID, which denote whether the respective external ID should be included or excluded from the result set. Accepts up to 100 external IDs. Any external IDs not found are ignored. */
    external_id?: (string)[];
    /** Returns users with the specified usernames. Accepts up to 100 usernames. Any usernames not found are ignored. */
    username?: (string)[];
    /** Returns users with the specified web3 wallet addresses. Accepts up to 100 web3 wallet addresses. Any web3 wallet addresses not found are ignored. */
    web3_wallet?: (string)[];
    /** Returns users with the user IDs specified. For each user ID, the `+` and `-` can be prepended to the ID, which denote whether the respective user ID should be included or excluded from the result set. Accepts up to 100 user IDs. Any user IDs not found are ignored. */
    user_id?: (string)[];
    /** Returns users that have memberships to the given organizations. For each organization ID, the `+` and `-` can be prepended to the ID, which denote whether the respective organization should be included or excluded from the result set. Accepts up to 100 organization IDs. */
    organization_id?: (string)[];
    /** Returns users that match the given query. For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names. The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well. */
    query?: string;
    /** Returns users with emails that match the given query, via case-insensitive partial match. For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`. */
    email_address_query?: string;
    /** Returns users with phone numbers that match the given query, via case-insensitive partial match. For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`. */
    phone_number_query?: string;
    /** Returns users with usernames that match the given query, via case-insensitive partial match. For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`. */
    username_query?: string;
    /** Returns users with names that match the given query, via case-insensitive partial match. */
    name_query?: string;
    /** Returns users which are either banned (`banned=true`) or not banned (`banned=false`). */
    banned?: boolean;
    /** Returns users whose last session activity was before the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23. */
    last_active_at_before?: number;
    /** Returns users whose last session activity was after the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23. */
    last_active_at_after?: number;
    /** Returns users that had session activity since the given date. Example: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day. Deprecated in favor of `last_active_at_after`. */
    last_active_at_since?: number;
    /** Returns users who have been created before the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created before 2024-10-29. */
    created_at_before?: number;
    /** Returns users who have been created after the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created after 2024-10-29. */
    created_at_after?: number;
    /** Returns users whose last sign-in was before the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last sign-in was before 2023-11-23. */
    last_sign_in_at_before?: number;
    /** Returns users whose last sign-in was after the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last sign-in was after 2023-11-23. */
    last_sign_in_at_after?: number;
    /** Returns users with external accounts for the specified OAuth provider. Must be used in combination with the `provider_user_id` parameter. For example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345. */
    provider?: string;
    /** Returns users with the specified provider user IDs for a specific provider. Must be used in combination with the `provider` parameter. For example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345. Accepts up to 100 provider user IDs. Any provider user IDs not found are ignored. */
    provider_user_id?: (string)[];
    /** Returns users matching every one of the given metadata filters. Repeat it once per filter; each value is a JSON object with these fields:  - `scope` (required): `public`, `private` or `unsafe`, the metadata to match against. - `key` (required): a dot-separated path into the metadata, e.g. `settings.theme`. Escape a   literal dot in a key as `\.`. - `match` (required): `exists` matches users holding the key, whether it holds a value or nested   keys. `equals` matches the whole value, case-insensitively. - `value`: required for `equals`; not allowed for `exists`. - `negate`: `true` inverts the filter. With `exists` it returns the users who do not hold the   key. With `equals` it returns the users who hold the key with a different value.  Other fields are rejected.  With `metadata`, `offset` plus `limit` cannot exceed 1000, and `starting_after` is not accepted. `GET /v1/users/count` does not accept `metadata`.  Results are eventually consistent. A user created, updated or deleted a short time ago may not yet be reflected in which users are returned or in their order. To read a user right after writing it, fetch it by ID. */
    metadata?: (string)[];
    /** When `true`, each user includes `directories`, their Directory Sync links and the groups they belong to in each directory. */
    include_directory_data?: boolean;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
    /** A cursor for pagination: the `id` of the last user on the previous page. Returns the users that follow it.  **Requires ordering by `created_at`** — that is, `order_by` omitted, or set to `created_at`, `+created_at` or `-created_at`. Any other `order_by` value is rejected with a 422: the other orderings sort by a value that is neither unique per user nor immutable, so a cursor over them would skip or repeat users.  Cannot be combined with a non-zero `offset`, which is also a 422. Keep every other parameter identical across requests, and stop when a page returns fewer than `limit` users. */
    starting_after?: string;
    /** `cursor` pages by cursor, with any `order_by` and any filter, including `metadata`. The response is then an object in place of the array of users: `data` holds the users, and `cursor` is `{"starting_after": <string or null>, "ending_before": <string or null>, "has_next_page": <boolean>}`. Pass its `starting_after` back as `starting_after` for the next page, or its `ending_before` back as `ending_before` for the previous one, keeping every other parameter identical. Stop when `has_next_page` is `false`; `ending_before` is null on the first page. In this mode `starting_after` is that cursor, not a user ID; a cursor from a different `order_by` is rejected with a 422, as is a non-zero `offset`.  Results in this mode are eventually consistent. A user created, updated or deleted a short time ago may not yet be reflected in which users are returned, in their order, or in any count. To read a user right after writing it, fetch it by ID.  Without this parameter the list pages by offset, and `starting_after` takes a user ID. `offset` pages the same way, except that it does not accept `starting_after`. */
    pagination?: "offset" | "cursor";
    /** With `pagination=cursor`, the `cursor.ending_before` of a previous response. Returns the page before it, in the same order. Cannot be combined with `starting_after`, and a cursor from a different `order_by` is rejected with a 422. A previous page can hold fewer than `limit` users even when more precede it. */
    ending_before?: string;
    /** With `pagination=cursor`, also counts the users from the start of this page onward, this page included. On the first page that is every user the request matches.  A number counts up to that many. The response's `cursor` then carries one of two fields: `remaining_count_exact` when there are fewer users than the number given, and otherwise `remaining_count_at_least`, a lower bound. May return a lower count than requested. Larger numbers make the request slower.  `exact` counts them all, with no ceiling, and the `cursor` carries `remaining_count_exact`. The count takes longer the more users match, and a request whose count does not finish in time is rejected with a 422 `users_exact_count_timed_out`; retry it with a number, or without this parameter.  The count is computed separately from the page and is subject to the same delay. Treat it as a close estimate: it can differ slightly from the number of users that paging through the results returns. */
    remaining_count?: "100" | "1000" | "10000" | "exact";
    /** Allows to return users in a particular order. At the moment, you can order the returned users by their `created_at`,`updated_at`,`email_address`,`web3wallet`,`first_name`,`last_name`,`phone_number`,`username`,`last_active_at`,`last_sign_in_at`. In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by. For example, if you want users to be returned in descending order according to their `created_at` property, you can use `-created_at`. If you don't use `+` or `-`, then `+` is implied. We only support one `order_by` parameter, and if multiple `order_by` parameters are provided, we will only keep the first one. For example, if you pass `order_by=username&order_by=created_at`, we will consider only the first `order_by` parameter, which is `username`. The `created_at` parameter will be ignored in this case. Only the `created_at` orderings can be combined with `starting_after` cursor pagination; see that parameter. */
    order_by?: string;
  }) => Promise<(User)[] | UserCursorPage>;

  /**
   * Creates a new user. Your user management settings determine how you should setup your user model.  By default, any email address and phone number created using this method is marked as verified. Use the `email_address_identification_status` and `phone_number_identification_status` arrays to instead create some or all of them as reserved (unverified but usable for sign-in and locked so no other user can claim them).  Note: If you are performing a migration, check out our guide on [zero downtime migrations](https://clerk.com/docs/deployments/migrate-overview).  The following rate limit rules apply to this endpoint: 1000 requests per 10 seconds for production instances and 100 requests per 10 seconds for development instances
   */
  createUser: (input: {
    /** The ID of the user as used in your external systems or your previous authentication solution. Must be unique across your instance. */
    external_id?: string | null;
    /** The first name to assign to the user */
    first_name?: string | null;
    /** The last name to assign to the user */
    last_name?: string | null;
    /** The locale to assign to the user (e.g., "en-US", "fr-FR") */
    locale?: string | null;
    /** The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in. */
    timezone?: string | null;
    /** Email addresses to add to the user. Must be unique across your instance. The first email address will be set as the user's primary email address. Created verified by default; see `email_address_identification_status` to create them reserved. */
    email_address?: (string)[];
    /** Controls the status each email address is created with. Runs parallel to `email_address`: when provided, it must contain exactly one item per email address, applied by position. When omitted or empty, every email address is created `verified`. Set an item to `reserved` to create the corresponding email address reserved instead (unverified but usable for sign-in and locked so no other user can claim it). */
    email_address_identification_status?: ("verified" | "reserved")[];
    /** Phone numbers to add to the user. Must be unique across your instance. The first phone number will be set as the user's primary phone number. Created verified by default; see `phone_number_identification_status` to create them reserved. */
    phone_number?: (string)[];
    /** Controls the status each phone number is created with. Runs parallel to `phone_number`: when provided, it must contain exactly one item per phone number, applied by position. When omitted or empty, every phone number is created `verified`. Set an item to `reserved` to create the corresponding phone number reserved instead (unverified but usable for sign-in and locked so no other user can claim it). */
    phone_number_identification_status?: ("verified" | "reserved")[];
    /** Web3 wallets to add to the user. Must be unique across your instance. The first wallet will be set as the user's primary wallet. */
    web3_wallet?: (string)[];
    /** The username to give to the user. It must be unique across your instance. */
    username?: string | null;
    /** The plaintext password to give the user. Must be at least 8 characters long, and cannot be in any list of hacked passwords. */
    password?: string | null;
    /** In case you already have the password digests and not the passwords, you can use them for the newly created user via this property. The digests should be generated with one of the supported algorithms. The hashing algorithm can be specified using the `password_hasher` property. */
    password_digest?: string | null;
    password_hasher?: PasswordHasher;
    /** When set to `true` all password checks are skipped. It is recommended to use this method only when migrating plaintext passwords to Clerk. Upon migration the user base should be prompted to pick stronger password. */
    skip_password_checks?: boolean | null;
    /** When set to `true`, `password` is not required anymore when creating the user and can be omitted. This is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords. Please note that you cannot use this flag if password is the only way for a user to sign into your instance. */
    skip_password_requirement?: boolean | null;
    /** When set to `true`, the instance's restrictions are not applied to this user. Those settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up. Use this when your backend is creating a user it already trusts, such as during a migration or from an admin tool. */
    skip_restriction_checks?: boolean | null;
    /** In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it. Please note that currently the supported options are: * Period: 30 seconds * Code length: 6 digits * Algorithm: SHA1 */
    totp_secret?: string | null;
    /** If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them. You must provide the backup codes in plain format or the corresponding bcrypt digest. */
    backup_codes?: (string)[];
    /** Metadata saved on the user, that is visible to both your Frontend and Backend APIs */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user, that is only visible to your Backend API */
    private_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user, that can be updated from both the Frontend and Backend APIs. Note: Since this data can be modified from the frontend, it is not guaranteed to be safe. */
    unsafe_metadata?: { [key: string]: unknown };
    /** If enabled, user can delete themselves via FAPI.  */
    delete_self_enabled?: boolean | null;
    /** A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    legal_accepted_at?: string | null;
    /** When set to `true` all legal checks are skipped. It is not recommended to skip legal checks unless you are migrating a user to Clerk. */
    skip_legal_checks?: boolean | null;
    /** When set to `true`, identification types are not enforced. At least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username). Users created without required identification types cannot use those authentication strategies It is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk. */
    skip_user_requirement?: boolean | null;
    /** If enabled, user can create organizations via FAPI.  */
    create_organization_enabled?: boolean | null;
    /** The maximum number of organizations the user can create. 0 means unlimited.  */
    create_organizations_limit?: number | null;
    /** A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    created_at?: string | null;
    /** When set to `true`, the user will bypass Device Trust checks during sign-in. */
    bypass_client_trust?: boolean | null;
    /** When set to `true`, the user can sign in with a password on an instance with the Native API on, even when password sign-in is off, and skips Device Trust checks. Use it for the account you give App Store and Google Play reviewers. Turning it on requires the Native API, a password, and an instance that does not require multi-factor authentication. */
    app_review_account?: boolean | null;
    /** When set to `true`, the user is created already banned and cannot sign in. Requires the same plan support as the ban user endpoint. */
    banned?: boolean | null;
    /** When set to `true`, the user is created already locked. Requires the user lockout feature to be enabled on the instance. */
    locked?: boolean | null;
  }) => Promise<User>;

  /**
   * Returns a total count of all users that match the given filtering criteria.
   */
  getUsersCount: (input: {
    /** Counts users with the specified email addresses. Accepts up to 100 email addresses. Any email addresses not found are ignored. */
    email_address?: (string)[];
    /** Counts users with the specified phone numbers. Accepts up to 100 phone numbers. Any phone numbers not found are ignored. */
    phone_number?: (string)[];
    /** Counts users with the specified external IDs. Accepts up to 100 external IDs. Any external IDs not found are ignored. */
    external_id?: (string)[];
    /** Counts users with the specified usernames. Accepts up to 100 usernames. Any usernames not found are ignored. */
    username?: (string)[];
    /** Counts users with the specified web3 wallet addresses. Accepts up to 100 web3 wallet addresses. Any web3 wallet addresses not found are ignored. */
    web3_wallet?: (string)[];
    /** Counts users with the user IDs specified. Accepts up to 100 user IDs. Any user IDs not found are ignored. */
    user_id?: (string)[];
    /** Returns users that have memberships to the given organizations. For each organization ID, the `+` and `-` can be prepended to the ID, which denote whether the respective organization should be included or excluded from the result set. Accepts up to 100 organization IDs. */
    organization_id?: (string)[];
    /** Counts users that match the given query. For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names. The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well. */
    query?: string;
    /** Counts users with emails that match the given query, via case-insensitive partial match. For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`, and will be included in the resulting count. */
    email_address_query?: string;
    /** Counts users with phone numbers that match the given query, via case-insensitive partial match. For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`, and will be included in the resulting count. */
    phone_number_query?: string;
    /** Counts users with usernames that match the given query, via case-insensitive partial match. For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`, and will be included in the resulting count. */
    username_query?: string;
    /** Returns users with names that match the given query, via case-insensitive partial match. */
    name_query?: string;
    /** Counts users which are either banned (`banned=true`) or not banned (`banned=false`). */
    banned?: boolean;
    /** Returns users whose last session activity was before the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23. */
    last_active_at_before?: number;
    /** Returns users whose last session activity was after the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23. */
    last_active_at_after?: number;
    /** Returns users that had session activity since the given date. Example: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day. Deprecated in favor of `last_active_at_after`. */
    last_active_at_since?: number;
    /** Returns users who have been created before the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created before 2024-10-29. */
    created_at_before?: number;
    /** Returns users who have been created after the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created after 2024-10-29. */
    created_at_after?: number;
    /** Counts users whose last sign-in was before the given date (with millisecond precision). Example: use 1700690400000 to count users whose last sign-in was before 2023-11-23. */
    last_sign_in_at_before?: number;
    /** Counts users whose last sign-in was after the given date (with millisecond precision). Example: use 1700690400000 to count users whose last sign-in was after 2023-11-23. */
    last_sign_in_at_after?: number;
    /** Counts users with external accounts for the specified OAuth provider. Must be used in combination with the `provider_user_id` parameter. For example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345. Accepts up to 100 providers. */
    provider?: string;
    /** Counts users with the specified provider user IDs for a specific provider. Must be used in combination with the `provider` parameter. For example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345. Accepts up to 100 provider user IDs. Any provider user IDs not found are ignored. */
    provider_user_id?: (string)[];
  }) => Promise<TotalCount>;

  /**
   * Retrieve the details of a user
   */
  getUser: (input: {
    /** The ID of the user to retrieve */
    user_id: string;
    /** When `true`, the user includes `directories`, their Directory Sync links and the groups they belong to in each directory. */
    include_directory_data?: boolean;
  }) => Promise<User>;

  /**
   * Update a user's attributes.  You can set the user's primary contact identifiers (email address and phone numbers) by updating the `primary_email_address_id` and `primary_phone_number_id` attributes respectively. Both IDs should correspond to verified identifications that belong to the user.  You can remove a user's username by setting the username attribute to null or the blank string "". This is a destructive action; the identification will be deleted forever. Usernames can be removed only if they are optional in your instance settings and there's at least one other identifier which can be used for authentication.  This endpoint allows changing a user's password. When passing the `password` parameter directly you have two further options. You can ignore the password policy checks for your instance by setting the `skip_password_checks` parameter to `true`. You can also choose to sign the user out of all their active sessions on any device once the password is updated. Just set `sign_out_of_other_sessions` to `true`.
   */
  updateUser: (input: {
    /** The ID of the user as used in your external systems or your previous authentication solution. Must be unique across your instance. */
    external_id?: string | null;
    /** The first name to assign to the user */
    first_name?: string | null;
    /** The last name to assign to the user */
    last_name?: string | null;
    /** The locale to assign to the user (e.g., "en-US", "fr-FR") */
    locale?: string | null;
    /** The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in. */
    timezone?: string | null;
    /** The ID of the email address to set as primary. It must be verified, and present on the current user. */
    primary_email_address_id?: string | null;
    /** If set to `true`, the user will be notified that their primary email address has changed. By default, no notification is sent. */
    notify_primary_email_address_changed?: boolean | null;
    /** The ID of the phone number to set as primary. It must be verified, and present on the current user. */
    primary_phone_number_id?: string | null;
    /** The ID of the web3 wallets to set as primary. It must be verified, and present on the current user. */
    primary_web3_wallet_id?: string | null;
    /** The username to give to the user. It must be unique across your instance. */
    username?: string | null;
    /** The ID of the image to set as the user's profile image */
    profile_image_id?: string | null;
    /** The plaintext password to give the user. Must be at least 8 characters long, and cannot be in any list of hacked passwords. */
    password?: string | null;
    /** In case you already have the password digests and not the passwords, you can use them for the newly created user via this property. The digests should be generated with one of the supported algorithms. The hashing algorithm can be specified using the `password_hasher` property. */
    password_digest?: string;
    password_hasher?: PasswordHasher;
    /** Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`. */
    skip_password_checks?: boolean | null;
    /** Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`. */
    sign_out_of_other_sessions?: boolean | null;
    /** When set to `true`, also forgets all of the user's devices. The user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email. This parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated. */
    reset_device_trust?: boolean | null;
    /** Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`. */
    reset_client_trust?: boolean | null;
    /** In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it. Please note that currently the supported options are: * Period: 30 seconds * Code length: 6 digits * Algorithm: SHA1 */
    totp_secret?: string | null;
    /** If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them. You must provide the backup codes in plain format or the corresponding bcrypt digest. */
    backup_codes?: (string)[];
    /** Metadata saved on the user, that is visible to both your Frontend and Backend APIs. Deprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely. */
    public_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the user, that is only visible to your Backend API. Deprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely. */
    private_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the user, that can be updated from both the Frontend and Backend APIs. Note: Since this data can be modified from the frontend, it is not guaranteed to be safe. Deprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely. */
    unsafe_metadata?: { [key: string]: unknown } | null;
    /** If true, the user can delete themselves with the Frontend API. */
    delete_self_enabled?: boolean | null;
    /** If true, the user can create organizations with the Frontend API. */
    create_organization_enabled?: boolean | null;
    /** A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    legal_accepted_at?: string | null;
    /** When set to `true` all legal checks are skipped. It is not recommended to skip legal checks unless you are migrating a user to Clerk. */
    skip_legal_checks?: boolean | null;
    /** The maximum number of organizations the user can create. 0 means unlimited. */
    create_organizations_limit?: number | null;
    /** A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    created_at?: string | null;
    /** When set to `true`, the user will bypass Device Trust checks during sign-in. */
    bypass_client_trust?: boolean | null;
    /** When set to `true`, the user can sign in with a password on an instance with the Native API on, even when password sign-in is off, and skips Device Trust checks. Use it for the account you give App Store and Google Play reviewers. Turning it on requires the Native API, a password, and an instance that does not require multi-factor authentication. */
    app_review_account?: boolean | null;
    /** The ID of the user to update */
    user_id: string;
  }) => Promise<User>;

  /**
   * Delete the specified user
   */
  deleteUser: (input: {
    /** The ID of the user to delete */
    user_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Marks the given user as banned, which means that all their sessions and OAuth grants are revoked and they are not allowed to sign in again. Revoked OAuth grants are not restored if the user is unbanned.
   */
  banUser: (input: {
    /** The ID of the user to ban */
    user_id: string;
  }) => Promise<User>;

  /**
   * Removes the ban mark from the given user.
   */
  unbanUser: (input: {
    /** The ID of the user to unban */
    user_id: string;
  }) => Promise<User>;

  /**
   * Marks multiple users as banned, which means that all their sessions are revoked and they are not allowed to sign in again.
   */
  usersBan: (input: {
    /** Array of user IDs to ban */
    user_ids: (string)[];
  }) => Promise<(User)[]>;

  /**
   * Removes the ban mark from multiple users.
   */
  usersUnban: (input: {
    /** Array of user IDs to unban */
    user_ids: (string)[];
  }) => Promise<(User)[]>;

  /**
   * Marks the given user as locked, which means they are not allowed to sign in again until the lock expires. Lock duration can be configured in the instance's restrictions settings.
   */
  lockUser: (input: {
    /** The ID of the user to lock */
    user_id: string;
  }) => Promise<User>;

  /**
   * Removes the lock from the given user.
   */
  unlockUser: (input: {
    /** The ID of the user to unlock */
    user_id: string;
  }) => Promise<User>;

  /**
   * Moves the identifications, connected accounts, passkeys, TOTP, backup codes, organization memberships, membership requests, suggestions and metadata of the user in `from_user_id` onto the user in the path, then deletes the `from_user_id` user. Where both users have a value, the user in the path keeps its own. First and last name, profile image, `external_id`, and the password are taken from the `from_user_id` user only where the user in the path has none, so if it has no password, the `from_user_id` user's password signs in to it afterwards. When both users have the same identifier, the verified copy is kept. The `from_user_id` user's sessions are revoked. With `dry_run`, the merge is computed and returned but nothing is changed.  A merge cannot be undone. The response's `deleted_user` is the `from_user_id` user as it was before the merge, so store it if you may need it. It does not include passwords, TOTP secrets, backup codes, passkeys or connected-account tokens, which cannot be restored. Use `dry_run` to preview a merge.  The merge sends a `user.merged` webhook alongside `user.updated` and `user.deleted`. Webhooks are not delivered in order, so `user.updated` (the user now owning the `from_user_id` user's emails) can arrive before `user.deleted`; handle `user.merged` by moving the `from_user_id` user's data to the user rather than relying on that order. Moved organization memberships keep their ID, so their `organizationMembership.updated` webhook carries the same membership ID with a different user.  Some users cannot be merged. The request then fails with a 409 `user_merge_not_allowed` error whose `meta.reasons` lists every reason that applies: - `user_banned`, `from_user_banned`: either user is banned. - `user_directory_managed`, `from_user_directory_managed`: either user is linked to a SCIM directory. - `from_user_enterprise_account`: the `from_user_id` user has a SAML or enterprise SSO account. - `from_user_billing_payer`: the `from_user_id` user is a billing payer. - `from_user_student_pack`: the `from_user_id` user has claimed a student pack. - `too_many_resources`: the users have too many identifications and organization memberships, requests   and suggestions combined to merge in one request. This reason is returned on its own. - `same_user`: `from_user_id` is the user in the path.
   */
  mergeUser: (input: {
    /** The ID of the user to merge into the user in the path. This user is deleted. */
    from_user_id: string;
    /** Return the merged user without changing anything. */
    dry_run?: boolean;
    /** The ID of the user that remains after the merge */
    user_id: string;
  }) => Promise<{ user: User; deleted_user: User }>;

  /**
   * Update a user's profile image
   */
  setUserProfileImage: (input: {
    file?: string;
    /** The ID of the user to update the profile image for */
    user_id: string;
  }) => Promise<User>;

  /**
   * Delete a user's profile image
   */
  deleteUserProfileImage: (input: {
    /** The ID of the user to delete the profile image for */
    user_id: string;
  }) => Promise<User>;

  /**
   * Replace a user's metadata attributes with the provided values.  Unlike `PATCH /v1/users/{user_id}/metadata` (merge semantics), this endpoint replaces the supplied metadata fields entirely — the prior contents of each supplied field are discarded. Fields omitted from the request body are left unchanged.  Prefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly intend to overwrite a metadata field wholesale.
   */
  replaceUserMetadata: (input: {
    /** Metadata saved on the user, that is visible to both your frontend and backend. The existing value will be replaced entirely with the new object. */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user that is only visible to your backend. The existing value will be replaced entirely with the new object. */
    private_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user, that can be updated from both the Frontend and Backend APIs. The existing value will be replaced entirely with the new object.  Note: Since this data can be modified from the frontend, it is not guaranteed to be safe. */
    unsafe_metadata?: { [key: string]: unknown };
    /** The ID of the user whose metadata will be replaced */
    user_id: string;
  }) => Promise<User>;

  /**
   * Update a user's metadata attributes by merging existing values with the provided parameters.  This endpoint behaves differently than the *Update a user* endpoint. Metadata values will not be replaced entirely. Instead, a deep merge will be performed. Deep means that any nested JSON objects will be merged as well.  You can remove metadata keys at any level by setting their value to `null`.
   */
  updateUserMetadata: (input: {
    /** Metadata saved on the user, that is visible to both your frontend and backend. The new object will be merged with the existing value. */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user that is only visible to your backend. The new object will be merged with the existing value. */
    private_metadata?: { [key: string]: unknown };
    /** Metadata saved on the user, that can be updated from both the Frontend and Backend APIs. The new object will be merged with the existing value.  Note: Since this data can be modified from the frontend, it is not guaranteed to be safe. */
    unsafe_metadata?: { [key: string]: unknown };
    /** The ID of the user whose metadata will be updated and merged */
    user_id: string;
  }) => Promise<User>;

  /**
   * Retrieves the billing subscription for the specified user. This includes subscription details, active plans, billing information, and payment status. The subscription contains subscription items which represent the individual plans the user is subscribed to.
   */
  getUserBillingSubscription: (input: {
    /** The ID of the user whose subscription to retrieve */
    user_id: string;
  }) => Promise<CommerceSubscription>;

  /**
   * Retrieves the current credit balance for the specified user. Credits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges
   */
  getUserBillingCreditBalance: (input: {
    /** The ID of the user whose credit balance to retrieve */
    user_id: string;
  }) => Promise<CommerceCreditBalanceResponse>;

  /**
   * Increases or decreases the credit balance for the specified user. Each adjustment is recorded as a ledger entry. The idempotency_key parameter ensures that duplicate requests are safely handled.
   */
  adjustUserBillingCreditBalance: (input: {
    /** The credit amount in cents. Must be greater than zero. */
    amount: number;
    /** Whether to increase or decrease the credit balance. */
    action: "increase" | "decrease";
    /** The currency code (e.g. "USD"). Defaults to USD if not provided. */
    currency?: string;
    /** A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry. */
    idempotency_key: string;
    /** An optional note to attach to the ledger entry. */
    note?: string;
    /** The ID of the user whose credit balance to adjust */
    user_id: string;
  }) => Promise<CommerceCreditLedgerResponse>;

  /**
   * Fetch the corresponding OAuth access token for a user that has previously authenticated with a particular OAuth provider. For OAuth 2.0, if the access token has expired and we have a corresponding refresh token, the access token will be refreshed transparently the new one will be returned. If another request is still refreshing the token, this endpoint may return HTTP 409 with the `resource_locked` error code. Retry the request after a short delay.
   */
  getOAuthAccessToken: (input: {
    /** The ID of the user for which to retrieve the OAuth access token */
    user_id: string;
    /** The ID of the OAuth provider (e.g. `oauth_google`) */
    provider: string;
    /** Whether to paginate the results. If true, the results will be paginated. If false, the results will not be paginated. */
    paginated?: boolean;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OAuthAccessToken>;

  /**
   * Retrieve a paginated list of the user's organization memberships
   */
  usersGetOrganizationMemberships: (input: {
    /** The ID of the user whose organization memberships we want to retrieve */
    user_id: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationMemberships>;

  /**
   * Retrieve a paginated list of the user's organization invitations
   */
  usersGetOrganizationInvitations: (input: {
    /** The ID of the user whose organization invitations we want to retrieve */
    user_id: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
    /** Filter organization invitations based on their status */
    status?: "pending" | "accepted" | "revoked" | "expired";
  }) => Promise<OrganizationInvitationsWithPublicOrganizationData>;

  /**
   * Removes the password credential from the given user. This is a privileged operation and does not require the user's current password. Password removal is allowed even when the user has no other sign-in method configured.  If the user does not have a password, the user is returned unchanged and no password-deletion or user-update event is emitted. By default, existing sessions remain active. Set `sign_out_of_other_sessions` to `true` to revoke sessions active when the request is processed.
   */
  removeUserPassword: (input: {
    /** Set to `true` to revoke all of the user's active sessions after removing the password. */
    sign_out_of_other_sessions?: boolean;
    /** The ID of the user whose password to remove */
    user_id: string;
  }) => Promise<User>;

  /**
   * Check that the user's password matches the supplied input. Useful for custom auth flows and re-verification.
   */
  verifyPassword: (input: {
    /** The user password to verify */
    password: string;
    /** When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked. Has no effect on instances with user lockout disabled. To enforce lockout across a password check and a sign-in token, set this parameter on both requests. */
    honor_lockout?: boolean;
    /** The ID of the user for whom to verify the password */
    user_id: string;
  }) => Promise<{ verified?: boolean }>;

  /**
   * Verify that the provided TOTP or backup code is valid for the user. Verifying a backup code will result it in being consumed (i.e. it will become invalid). Useful for custom auth flows and re-verification.
   */
  verifyTotp: (input: {
    /** The TOTP or backup code to verify */
    code: string;
    /** When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked. Has no effect on instances with user lockout disabled. To enforce lockout across a password check and a sign-in token, set this parameter on both requests. */
    honor_lockout?: boolean;
    /** The ID of the user for whom to verify the TOTP */
    user_id: string;
  }) => Promise<{ verified?: boolean; code_type?: "totp" | "backup_code" }>;

  /**
   * Disable all of a user's MFA methods (e.g. OTP sent via SMS, TOTP on their authenticator app) at once.
   */
  disableMfa: (input: {
    /** The ID of the user whose MFA methods are to be disabled */
    user_id: string;
  }) => Promise<{ user_id?: string }>;

  /**
   * Disable all of a user's backup codes.
   */
  deleteBackupCode: (input: {
    /** The ID of the user whose backup codes are to be deleted. */
    user_id: string;
  }) => Promise<{ user_id?: string }>;

  /**
   * Delete the passkey identification for a given user. The user is notified through email or SMS unless the passkey registration was never completed.
   */
  userPasskeyDelete: (input: {
    /** The ID of the user that owns the passkey identity */
    user_id: string;
    /** The ID of the passkey identity to be deleted */
    passkey_identification_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Delete the web3 wallet identification for a given user.
   */
  userWeb3WalletDelete: (input: {
    /** The ID of the user that owns the web3 wallet */
    user_id: string;
    /** The ID of the web3 wallet identity to be deleted */
    web3_wallet_identification_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Deletes all of the user's TOTPs.
   */
  deleteTotp: (input: {
    /** The ID of the user whose TOTPs are to be deleted */
    user_id: string;
  }) => Promise<{ user_id?: string }>;

  /**
   * Delete an external account by ID.
   */
  deleteExternalAccount: (input: {
    /** The ID of the user's external account */
    user_id: string;
    /** The ID of the external account to delete */
    external_account_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Returns non-revoked invitations for your application, sorted by creation date. Without `limit`, `offset` or `paginated=true`, returns at most 500 invitations.
   */
  listInvitations: (input: {
    /** Filter invitations based on their status */
    status?: "pending" | "accepted" | "revoked" | "expired";
    /** Filter invitations based on their `email_address` or `id` */
    query?: string;
    /** Returns invitations with the specified email addresses. Accepts up to 100 email addresses. */
    email_address?: (string)[];
    /** Allows to return invitations in a particular order. At the moment, you can order the returned invitations either by their `created_at`, `email_address` or `expires_at`. In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by. For example, if you want invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`. If you don't use `+` or `-`, then `+` is implied. Defaults to `-created_at`. */
    order_by?: string;
    /** Whether to paginate the results. If true, the results will be paginated. If false, the results will not be paginated. */
    paginated?: boolean;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<(Invitation)[]>;

  /**
   * Creates a new invitation for the given email address and sends the invitation email. Keep in mind that you cannot create an invitation if there is already one for the given email address. Also, trying to create an invitation for an email address that already exists in your application will result to an error.
   */
  createInvitation: (input: {
    /** The email address the invitation will be sent to */
    email_address: string;
    /** Metadata that will be attached to the newly created invitation. The value of this property should be a well-formed JSON object. Once the user accepts the invitation and signs up, these metadata will end up in the user's public metadata. */
    public_metadata?: { [key: string]: unknown };
    /** Optional URL which specifies where to redirect the user once they click the invitation link. This is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components. */
    redirect_url?: string;
    /** Optional flag which denotes whether an email invitation should be sent to the given email address. Defaults to `true`. */
    notify?: boolean | null;
    /** Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user. */
    ignore_existing?: boolean | null;
    /** The number of days the invitation will be valid for. By default, the invitation expires after 30 days. */
    expires_in_days?: number | null;
    /** The slug of the email template to use for the invitation email. */
    template_slug?: "invitation" | "waitlist_invitation";
  }) => Promise<Invitation>;

  /**
   * Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the invitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any of the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please note that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.  This endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.
   */
  createBulkInvitations: (input: {
    body?: ({ email_address: string; public_metadata?: { [key: string]: unknown } | null; redirect_url?: string | null; notify?: boolean | null; ignore_existing?: boolean | null; expires_in_days?: number | null; template_slug?: "invitation" | "waitlist_invitation" })[];
  }) => Promise<(Invitation)[]>;

  /**
   * Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient. Unlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up. Other records that contain the same email address, such as users or organization invitations, are not affected. Invitations of any status can be deleted.
   */
  deleteInvitation: (input: {
    /** The ID of the invitation to delete */
    invitation_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Revokes the given invitation. Revoking an invitation will prevent the user from using the invitation link that was sent to them. However, it doesn't prevent the user from signing up if they follow the sign up flow. Only active (i.e. non-revoked) invitations can be revoked.
   */
  revokeInvitation: (input: {
    /** The ID of the invitation to be revoked */
    invitation_id: string;
  }) => Promise<Invitation & { revoked?: true; status?: "revoked" }>;

  /**
   * This request returns the list of organization invitations for the instance. Results can be paginated using the optional `limit` and `offset` query parameters. You can filter them by providing the 'status' query parameter, that accepts multiple values. You can change the order by providing the 'order' query parameter, that accepts multiple values. You can filter by the invited user email address providing the `query` query parameter. The organization invitations are ordered by descending creation date by default.
   */
  listInstanceOrganizationInvitations: (input: {
    /** Allows to return organization invitations in a particular order. At the moment, you can order the returned organization invitations either by their `created_at` or `email_address`. In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by. For example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`. If you don't use `+` or `-`, then `+` is implied. Defaults to `-created_at`. */
    order_by?: string;
    /** Filter organization invitations based on their status */
    status?: "pending" | "accepted" | "revoked" | "expired";
    /** Filter organization invitations based on their `email_address` */
    query?: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationInvitationsWithPublicOrganizationData>;

  /**
   * Get a list of all identifiers allowed to sign up to an instance
   */
  listAllowlistIdentifiers: (input: {
    /** Whether to paginate the results. If true, the results will be paginated. If false, the results will not be paginated. */
    paginated?: boolean;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<(AllowlistIdentifier)[]>;

  /**
   * Create an identifier allowed to sign up to an instance
   */
  createAllowlistIdentifier: (input: {
    /** The identifier to be added in the allow-list. This can be an email address, a phone number, or a web3 wallet. */
    identifier: string;
    /** This flag denotes whether the given identifier will receive an invitation to join the application. Note that this only works for email address and phone number identifiers. */
    notify?: boolean;
  }) => Promise<AllowlistIdentifier>;

  /**
   * Delete an identifier from the instance allow-list
   */
  deleteAllowlistIdentifier: (input: {
    /** The ID of the identifier to delete from the allow-list */
    identifier_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Get a list of all identifiers which are not allowed to access an instance
   */
  listBlocklistIdentifiers: () => Promise<BlocklistIdentifiers>;

  /**
   * Create an identifier that is blocked from accessing an instance
   */
  createBlocklistIdentifier: (input: {
    /** The identifier to be added in the block-list. This can be an email address, a phone number, or a web3 wallet. */
    identifier: string;
  }) => Promise<BlocklistIdentifier>;

  /**
   * Delete an identifier from the instance block-list
   */
  deleteBlocklistIdentifier: (input: {
    /** The ID of the identifier to delete from the block-list */
    identifier_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Create a Svix app and associate it with the current instance
   */
  createSvixApp: () => Promise<SvixUrl>;

  /**
   * Delete a Svix app and disassociate it from the current instance
   */
  deleteSvixApp: () => Promise<undefined>;

  /**
   * Generate a new URL for accessing the Svix's management dashboard for that particular instance
   */
  generateSvixAuthUrl: () => Promise<SvixUrl>;

  /**
   * This request returns the list of organizations for an instance. Results can be paginated using the optional `limit` and `offset` query parameters. The organizations are ordered by descending creation date. Most recent organizations will be returned first.  To walk more than a few pages, pass `pagination=cursor` and page with `starting_after` rather than `offset`. A cursor page costs the same no matter how far into the list it sits, while a large `offset` has to walk and discard every row before it. Cursor pagination requires the `created_at` ordering, which is the default.
   */
  listOrganizations: (input: {
    /** Flag to denote whether the member counts of each organization should be included in the response or not. */
    include_members_count?: boolean;
    /** Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization. */
    include_missing_member_with_elevated_permissions?: boolean;
    /** Returns organizations with ID, name, or slug that match the given query. Uses exact match for organization ID and partial match for name and slug. */
    query?: string;
    /** Returns organizations that include any of the specified user IDs as members. Any user IDs not found are ignored. For each user ID, the `+` and `-` can be prepended to the ID, which denote whether the respective organization should be included or excluded from the result set. */
    user_id?: (string)[];
    /** Returns organizations with the organization IDs specified. Any organization IDs not found are ignored. For each organization ID, the `+` and `-` can be prepended to the ID, which denote whether the respective organization should be included or excluded from the result set. Accepts up to 100 organization IDs. Example: ?organization_id=+org_1&organization_id=-org_2 */
    organization_id?: (string)[];
    /** Allows to return organizations in a particular order. At the moment, you can order the returned organizations either by their `name`, `created_at` or `members_count`. In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by. For example, if you want organizations to be returned in descending order according to their `created_at` property, you can use `-created_at`. If you don't use `+` or `-`, then `+` is implied. Defaults to `-created_at`. Only the `created_at` orderings can be combined with `pagination=cursor`; see that parameter. */
    order_by?: string;
    /** Returns organizations matching every one of the given metadata filters. Repeat it once per filter; each value is a JSON object with these fields:  - `scope` (required): `public` or `private`, the metadata to match against. - `key` (required): a case-sensitive, dot-separated path into the metadata, e.g. `billing.tier`. Escape a   literal dot in a key as `\.` and a backslash as `\\`. - `match` (required): `exists` matches organizations holding the key. `equals` matches a scalar value or   an array element, case-sensitively; `"250"` and `"true"` also match the JSON number and boolean. - `value`: required for `equals`; not allowed for `exists`. - `negate`: `true` inverts the filter. With `exists` it returns the organizations that do not hold the   key. With `equals` it returns the organizations that hold the key with a different value.  Other fields are rejected.  With `metadata`, the response has no `total_count`, `offset` plus `limit` cannot exceed 1000, and `starting_after` requires `pagination=cursor`. */
    metadata?: (string)[];
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
    /** `cursor` pages by cursor, with any filter, including `metadata`. The response then has no `total_count`: `data` holds the organizations, and `cursor` is `{"starting_after": <string or null>, "ending_before": null, "has_next_page": <boolean>}`. Pass its `starting_after` back as `starting_after` for the next page, keeping every other parameter identical, and stop when `has_next_page` is `false`. Only forward paging is supported.  **Requires ordering by `created_at`**: `order_by` omitted, or set to `created_at`, `+created_at` or `-created_at`. Any other `order_by` value is rejected with a 422, as is a non-zero `offset`.  `offset` pages by offset, the default, and does not accept `starting_after`. */
    pagination?: "offset" | "cursor";
    /** With `pagination=cursor`, the `cursor.starting_after` of the previous response: the `id` of the last organization on the previous page. Returns the organizations that follow it. An `id` that is not an organization of this instance is rejected with a 422. */
    starting_after?: string;
  }) => Promise<Organizations | OrganizationsWithoutTotalCount | OrganizationCursorPage>;

  /**
   * Creates a new organization with the given name for an instance. You can specify an optional slug for the new organization. If provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-". Organization slugs must be unique for the instance. You can provide additional metadata for the organization and set any custom attribute you want. Organizations support private and public metadata. Private metadata can only be accessed from the Backend API. Public metadata can be accessed from the Backend API, and are read-only from the Frontend API. The `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization) the next time they create a session, presuming they don't explicitly set a different organization as active before then.
   */
  createOrganization: (input: {
    /** The name of the new organization. May not contain URLs or HTML. Max length: 256 */
    name: string;
    /** The ID of the User who will become the administrator for the new organization */
    created_by?: string | null;
    /** Metadata saved on the organization, accessible only from the Backend API */
    private_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API */
    public_metadata?: { [key: string]: unknown } | null;
    /** A slug for the new organization. Can contain only lowercase alphanumeric characters and the dash "-". Must be unique for the instance. This field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs). */
    slug?: string | null;
    /** The maximum number of memberships allowed for this organization */
    max_allowed_memberships?: number | null;
    /** A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    created_at?: string | null;
    /** The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization. */
    role_set_key?: string | null;
  }) => Promise<Organization>;

  /**
   * Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.
   */
  getOrganization: (input: {
    /** The ID or slug of the organization */
    organization_id: string;
    /** Flag to denote whether or not the organization's members count should be included in the response. */
    include_members_count?: boolean;
    /** Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization. */
    include_missing_member_with_elevated_permissions?: boolean;
  }) => Promise<Organization>;

  /**
   * Updates an existing organization
   */
  updateOrganization: (input: {
    /** Metadata saved on the organization, that is visible to both your frontend and backend. Deprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely. */
    public_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the organization that is only visible to your backend. Deprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely. */
    private_metadata?: { [key: string]: unknown } | null;
    /** The new name of the organization. May not contain URLs or HTML. Max length: 256 */
    name?: string | null;
    /** The new slug of the organization, which needs to be unique in the instance */
    slug?: string | null;
    /** The maximum number of memberships allowed for this organization */
    max_allowed_memberships?: number | null;
    /** If true, an admin can delete this organization with the Frontend API. */
    admin_delete_enabled?: boolean | null;
    /** Whether this organization can configure self-serve enterprise SSO. */
    self_serve_sso_enabled?: boolean | null;
    /** Whether this organization can configure self-serve Directory Sync (SCIM). */
    self_serve_directory_sync_enabled?: boolean | null;
    /** A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`). */
    created_at?: string | null;
    /** The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization. */
    role_set_key?: string | null;
    /** Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set. Every role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422. Mapping a role that both role sets include moves its members to the destination role. Memberships are reassigned asynchronously after the response. */
    reassignment_mappings?: ReassignmentMappings | null;
    /** The ID of the organization to update */
    organization_id: string;
  }) => Promise<Organization>;

  /**
   * Deletes the given organization. Please note that deleting an organization will also delete all memberships and invitations. This is not reversible.  After the organization is deleted, any user's active sessions that contain the deleted organization will be cleared.
   */
  deleteOrganization: (input: {
    /** The ID of the organization to delete */
    organization_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Replace an organization's metadata attributes with the provided values. Unlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this endpoint replaces the supplied metadata fields entirely — the prior contents of each supplied field are discarded. Fields omitted from the request body are left unchanged. Prefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly intend to overwrite a metadata field wholesale.
   */
  replaceOrganizationMetadata: (input: {
    /** Metadata saved on the organization, that is visible to both your frontend and backend. The existing value will be replaced entirely with the new object. */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the organization that is only visible to your backend. The existing value will be replaced entirely with the new object. */
    private_metadata?: { [key: string]: unknown };
    /** The ID of the organization whose metadata will be replaced */
    organization_id: string;
  }) => Promise<Organization>;

  /**
   * Update organization metadata attributes by merging existing values with the provided parameters. Metadata values will be updated via a deep merge. Deep meaning that any nested JSON objects will be merged as well. You can remove metadata keys at any level by setting their value to `null`.
   */
  mergeOrganizationMetadata: (input: {
    /** Metadata saved on the organization, that is visible to both your frontend and backend. The new object will be merged with the existing value. */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the organization that is only visible to your backend. The new object will be merged with the existing value. */
    private_metadata?: { [key: string]: unknown };
    /** The ID of the organization for which metadata will be merged or updated */
    organization_id: string;
  }) => Promise<Organization>;

  /**
   * Set or replace an organization's logo, by uploading an image file. This endpoint uses the `multipart/form-data` request content type and accepts a file of image type. The file size cannot exceed 10MB. Only the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.
   */
  uploadOrganizationLogo: (input: {
    /** The ID of the user that will be credited with the image upload. */
    uploader_user_id?: string;
    file: string;
    /** The ID of the organization for which to upload a logo */
    organization_id: string;
  }) => Promise<OrganizationWithLogo>;

  /**
   * Delete the organization's logo.
   */
  deleteOrganizationLogo: (input: {
    /** The ID of the organization for which the logo will be deleted. */
    organization_id: string;
  }) => Promise<Organization>;

  /**
   * Retrieves the billing subscription for the specified organization. This includes subscription details, active plans, billing information, and payment status. The subscription contains subscription items which represent the individual plans the organization is subscribed to.
   */
  getOrganizationBillingSubscription: (input: {
    /** The ID of the organization whose subscription to retrieve */
    organization_id: string;
  }) => Promise<CommerceSubscription>;

  /**
   * Retrieves the current credit balance for the specified organization. Credits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.
   */
  getOrganizationBillingCreditBalance: (input: {
    /** The ID of the organization whose credit balance to retrieve */
    organization_id: string;
  }) => Promise<CommerceCreditBalanceResponse>;

  /**
   * Increases or decreases the credit balance for the specified organization. Each adjustment is recorded as a ledger entry. The idempotency_key parameter ensures that duplicate requests are safely handled.
   */
  adjustOrganizationBillingCreditBalance: (input: {
    /** The credit amount in cents. Must be greater than zero. */
    amount: number;
    /** Whether to increase or decrease the credit balance. */
    action: "increase" | "decrease";
    /** The currency code (e.g. "USD"). Defaults to USD if not provided. */
    currency?: string;
    /** A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry. */
    idempotency_key: string;
    /** An optional note to attach to the ledger entry. */
    note?: string;
    /** The ID of the organization whose credit balance to adjust */
    organization_id: string;
  }) => Promise<CommerceCreditLedgerResponse>;

  /**
   * This request returns the list of organization invitations. Results can be paginated using the optional `limit` and `offset` query parameters. You can filter them by providing the 'status' query parameter, that accepts multiple values. The organization invitations are ordered by descending creation date. Most recent invitations will be returned first. Any invitations created as a result of an Organization Domain are not included in the results.
   */
  listOrganizationInvitations: (input: {
    /** The organization ID. */
    organization_id: string;
    /** Filter organization invitations based on their status */
    status?: "pending" | "accepted" | "revoked" | "expired";
    /** Returns organization invitations inviting the specified email address. */
    email_address?: string;
    /** Allows to return organization invitations in a particular order. You can order the returned organization invitations either by their `created_at` or `email_address`. In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by. For example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`. If you don't use `+` or `-`, then `+` is implied. Defaults to `-created_at`. */
    order_by?: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationInvitations>;

  /**
   * Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization. You can specify the `role` for the invited organization member.  New organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.  The request body supports passing an optional `redirect_url` parameter. When the invited user clicks the link to accept the invitation, they will be redirected to the URL provided. Use this parameter to implement a custom invitation acceptance flow.  You can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. That user must be a member with administrator privileges in the organization. Only "admin" members can create organization invitations.  You can optionally provide public and private metadata for the organization invitation. The public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend. When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
   */
  createOrganizationInvitation: (input: {
    /** The email address of the new member that is going to be invited to the organization */
    email_address: string;
    /** The ID of the user that invites the new member to the organization. Must be an administrator in the organization. */
    inviter_user_id?: string | null;
    /** The role of the new member in the organization */
    role: string;
    /** Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API. When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership. */
    public_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API. When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership. */
    private_metadata?: { [key: string]: unknown } | null;
    /** Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email. */
    redirect_url?: string | null;
    /** The number of days the invitation will be valid for. By default, the invitation has a 30 days expire. */
    expires_in_days?: number | null;
    /** Optional flag which denotes whether an email invitation should be sent to the given email address. Defaults to `true`. */
    notify?: boolean | null;
    /** The ID of the organization for which to send the invitation */
    organization_id: string;
  }) => Promise<OrganizationInvitation>;

  /**
   * Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.  This endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.  You can specify a different `role` for each invited organization member. New organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee. The request body supports passing an optional `redirect_url` parameter for each invitation. When the invited user clicks the link to accept the invitation, they will be redirected to the provided URL. Use this parameter to implement a custom invitation acceptance flow. You can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation can have a different inviter user. Inviter users must be members with administrator privileges in the organization. Only "admin" members can create organization invitations. You can optionally provide public and private metadata for each organization invitation. The public metadata are visible by both the Frontend and the Backend, whereas the private metadata are only visible by the Backend. When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
   */
  createOrganizationInvitationBulk: (input: {
    body: ({ email_address: string; inviter_user_id?: string | null; role: string; public_metadata?: { [key: string]: unknown } | null; private_metadata?: { [key: string]: unknown } | null; redirect_url?: string | null; expires_in_days?: number | null; notify?: boolean | null })[];
    /** The organization ID. */
    organization_id: string;
  }) => Promise<OrganizationInvitations>;

  /**
   * Use this request to get an existing organization invitation by ID.
   */
  getOrganizationInvitation: (input: {
    /** The organization ID. */
    organization_id: string;
    /** The organization invitation ID. */
    invitation_id: string;
  }) => Promise<OrganizationInvitation>;

  /**
   * Use this request to revoke a previously issued organization invitation. Revoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation. Only organization invitations with "pending" status can be revoked. The request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation. Only users with "admin" role can revoke invitations.
   */
  revokeOrganizationInvitation: (input: {
    /** The ID of the user that revokes the invitation. Must be an administrator in the organization. */
    requesting_user_id?: string | null;
    /** The organization ID. */
    organization_id: string;
    /** The organization invitation ID. */
    invitation_id: string;
  }) => Promise<OrganizationInvitation>;

  /**
   * Retrieves all user memberships for the given organization
   */
  listOrganizationMemberships: (input: {
    /** The organization ID. */
    organization_id: string;
    /** Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username. By prepending one of those values with + or -, we can choose to sort in ascending (ASC) or descending (DESC) order." */
    order_by?: string;
    /** Returns users with the user IDs specified. For each user ID, the `+` and `-` can be prepended to the ID, which denote whether the respective user ID should be included or excluded from the result set. Accepts up to 100 user IDs. Any user IDs not found are ignored. */
    user_id?: (string)[];
    /** Returns users with the specified email addresses. Accepts up to 100 email addresses. Any email addresses not found are ignored. */
    email_address?: (string)[];
    /** Returns users with the specified phone numbers. Accepts up to 100 phone numbers. Any phone numbers not found are ignored. */
    phone_number?: (string)[];
    /** Returns users with the specified usernames. Accepts up to 100 usernames. Any usernames not found are ignored. */
    username?: (string)[];
    /** Returns users with the specified web3 wallet addresses. Accepts up to 100 web3 wallet addresses. Any web3 wallet addresses not found are ignored. */
    web3_wallet?: (string)[];
    /** Returns users with the specified roles. Accepts up to 100 roles. Any roles not found are ignored. */
    role?: (string)[];
    /** Returns users that match the given query. For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names. The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well. */
    query?: string;
    /** Returns users with emails that match the given query, via case-insensitive partial match. For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`. */
    email_address_query?: string;
    /** Returns users with phone numbers that match the given query, via case-insensitive partial match. For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`. */
    phone_number_query?: string;
    /** Returns users with usernames that match the given query, via case-insensitive partial match. For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`. */
    username_query?: string;
    /** Returns users with names that match the given query, via case-insensitive partial match. */
    name_query?: string;
    /** Returns users whose last session activity was before the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23. */
    last_active_at_before?: number;
    /** Returns users whose last session activity was after the given date (with millisecond precision). Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23. */
    last_active_at_after?: number;
    /** Returns users who have been created before the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created before 2024-10-29. */
    created_at_before?: number;
    /** Returns users who have been created after the given date (with millisecond precision). Example: use 1730160000000 to retrieve users who have been created after 2024-10-29. */
    created_at_after?: number;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationMemberships>;

  /**
   * Adds a user as a member to the given organization. Only users in the same instance as the organization can be added as members.  This organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization) the next time they create a session, presuming they don't explicitly set a different organization as active before then.
   */
  createOrganizationMembership: (input: {
    /** The ID of the user that will be added as a member in the organization. The user needs to exist in the same instance as the organization and must not be a member of the given organization already. */
    user_id: string;
    /** The role that the new member will have in the organization. */
    role: string;
    /** Metadata saved on the organization membership, that is visible to both your frontend and backend. */
    public_metadata?: { [key: string]: unknown } | null;
    /** Metadata saved on the organization membership that is only visible to your backend. */
    private_metadata?: { [key: string]: unknown } | null;
    /** The ID of the organization where the new membership will be created */
    organization_id: string;
  }) => Promise<OrganizationMembership>;

  /**
   * Updates the properties of an existing organization membership
   */
  updateOrganizationMembership: (input: {
    /** The new role of the given membership. */
    role: string;
    /** The ID of the organization to which this membership belongs */
    organization_id: string;
    /** The ID of the user to which this membership belongs */
    user_id: string;
  }) => Promise<OrganizationMembership>;

  /**
   * Removes the given membership from the organization
   */
  deleteOrganizationMembership: (input: {
    /** The ID of the organization to which this membership belongs */
    organization_id: string;
    /** The ID of the user to which this membership belongs */
    user_id: string;
  }) => Promise<OrganizationMembership>;

  /**
   * Update an organization membership's metadata attributes by merging existing values with the provided parameters. Metadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well. You can remove metadata keys at any level by setting their value to `null`.
   */
  updateOrganizationMembershipMetadata: (input: {
    /** Metadata saved on the organization membership, that is visible to both your frontend and backend. The new object will be merged with the existing value. */
    public_metadata?: { [key: string]: unknown };
    /** Metadata saved on the organization membership that is only visible to your backend. The new object will be merged with the existing value. */
    private_metadata?: { [key: string]: unknown };
    /** The ID of the organization to which this membership belongs */
    organization_id: string;
    /** The ID of the user to which this membership belongs */
    user_id: string;
  }) => Promise<OrganizationMembership>;

  /**
   * Get a list of all domains of an organization.
   */
  listOrganizationDomains: (input: {
    /** The organization ID. */
    organization_id: string;
    /** Filter domains by their verification status. `true` or `false` */
    verified?: string;
    /** Filter domains by their enrollment mode. Accepts `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`. Prefix a value with `-` to exclude it instead (e.g. `-enterprise_sso`). Include and exclude filters can be combined and compose as AND. */
    enrollment_mode?: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationDomains>;

  /**
   * Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.
   */
  createOrganizationDomain: (input: {
    /** The name of the new domain */
    name?: string;
    /** The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso` */
    enrollment_mode?: string;
    /** The status of domain's verification. Defaults to true */
    verified?: boolean | null;
    /** The ID of the organization where the new domain will be created. */
    organization_id: string;
  }) => Promise<OrganizationDomain>;

  /**
   * Updates the properties of an existing organization domain.
   */
  updateOrganizationDomain: (input: {
    /** The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso` */
    enrollment_mode?: string | null;
    /** The status of the domain's verification */
    verified?: boolean | null;
    /** The ID of the organization to which the domain belongs */
    organization_id: string;
    /** The ID of the domain */
    domain_id: string;
  }) => Promise<OrganizationDomain>;

  /**
   * Removes the given domain from the organization.
   */
  deleteOrganizationDomain: (input: {
    /** The ID of the organization to which the domain belongs */
    organization_id: string;
    /** The ID of the domain */
    domain_id: string;
  }) => Promise<DeletedObject>;

  /**
   * Flips the organization domain's ownership state to verified via the manual override path, bypassing the self-serve TXT DNS challenge. The domain row records strategy=`manual_override` and an `organization_domain.ownership_verified` audit event is emitted with the same strategy.  Idempotent: re-calling on an already-verified domain returns the current ownership state without re-emitting the audit event.
   */
  verifyOrganizationDomainOwnership: (input: {
    /** The ID of the organization to which the domain belongs */
    organization_id: string;
    /** The ID of the domain */
    domain_id: string;
  }) => Promise<OrganizationDomain>;

  /**
   * Retrieves all organization user memberships for the given instance.
   */
  instanceGetOrganizationMemberships: (input: {
    /** Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username. By prepending one of those values with + or -, we can choose to sort in ascending (ASC) or descending (DESC) order. */
    order_by?: string;
    /** Applies a limit to the number of results returned. Can be used for paginating the results together with `offset`. */
    limit?: number;
    /** Skip the first `offset` results when paginating. Needs to be an integer greater or equal to zero. To be used in conjunction with `limit`. */
    offset?: number;
  }) => Promise<OrganizationMemberships>;
};

export * from "./schemas.js";
