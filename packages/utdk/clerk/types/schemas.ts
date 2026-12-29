export type JwksEd25519PublicKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "OKP";
  crv: "Ed25519";
  x: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksEcdsaPublicKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "EC";
  crv: string;
  x: string;
  y: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksRsaPublicKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "RSA";
  n: string;
  e: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksEd25519PrivateKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "OKP";
  crv: "Ed25519";
  x: string;
  d: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksEcdsaPrivateKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "EC";
  crv: string;
  x: string;
  y: string;
  d: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksRsaPrivateKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "RSA";
  n: string;
  e: string;
  d: string;
  p: string;
  q: string;
  dp?: string;
  dq?: string;
  qi?: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type JwksSymmetricKey = {
  kid: string;
  alg: string;
  use: string;
  kty: "oct";
  k: string;
  x5c?: (string)[];
  x5t?: string;
  "x5t#S256"?: string;
  x5u?: string;
};

export type Jwks = {
  keys?: (JwksEd25519PublicKey | JwksEcdsaPublicKey | JwksRsaPublicKey | JwksEd25519PrivateKey | JwksEcdsaPrivateKey | JwksRsaPrivateKey | JwksSymmetricKey)[];
};

export type SessionActivityResponse = {
  object: string;
  id: string;
  device_type?: string;
  is_mobile: boolean;
  browser_name?: string;
  browser_version?: string;
  ip_address?: string;
  city?: string;
  country?: string;
};

export type SessionTask = {
  key: string;
};

export type Session = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "session";
  id: string;
  user_id: string;
  client_id: string;
  actor?: { [key: string]: unknown } | null;
  status: "active" | "revoked" | "ended" | "expired" | "removed" | "abandoned" | "replaced" | "pending";
  last_active_organization_id?: string | null;
  last_active_at: number;
  latest_activity?: SessionActivityResponse;
  /** Unix timestamp in milliseconds of expiration.  */
  expire_at: number;
  /** Unix timestamp in milliseconds of abandonment.  */
  abandon_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of creation.  */
  created_at: number;
  tasks?: (SessionTask)[] | null;
};

export type Client = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "client";
  /** String representing the identifier of the session.  */
  id: string;
  /** Unix timestamp in milliseconds when this client was revoked. */
  revoked_at?: number | null;
  session_ids: (string)[];
  sessions: (Session)[];
  sign_in_id: string | null;
  sign_up_id: string | null;
  /** Last active session_id.  */
  last_active_session_id: string | null;
  /** The authentication strategy that was last used to authenticate the user on this client.  */
  last_authentication_strategy: string | null;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of creation.  */
  created_at: number;
};

export type ClerkError = {
  message: string;
  long_message: string;
  code: string;
  meta?: { [key: string]: unknown };
};

export type Session2 = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "session";
  id: string;
  user_id: string;
  client_id: string;
  actor?: { [key: string]: unknown } | null;
  status: "active" | "revoked" | "ended" | "expired" | "removed" | "abandoned" | "replaced";
  last_active_organization_id?: string | null;
  last_active_at: number;
  latest_activity?: SessionActivityResponse;
  /** Unix timestamp in milliseconds of expiration.  */
  expire_at: number;
  /** Unix timestamp in milliseconds of abandonment.  */
  abandon_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of creation.  */
  created_at: number;
};

export type Client2 = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "client";
  /** String representing the identifier of the session.  */
  id: string;
  /** Unix timestamp in milliseconds when this client was revoked. */
  revoked_at?: number | null;
  session_ids: (string)[];
  sessions: (Session2)[];
  sign_in_id: string | null;
  sign_up_id: string | null;
  /** Last active session_id.  */
  last_active_session_id: string | null;
  /** The authentication strategy that was last used to authenticate the user on this client.  */
  last_authentication_strategy: string | null;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of creation.  */
  created_at: number;
};

export type VerificationOtp = {
  object?: "verification_otp";
  status: "unverified" | "verified" | "failed" | "expired";
  strategy: "phone_code" | "email_code" | "reset_password_email_code";
  attempts: number | null;
  expire_at: number | null;
  /** The delivery channel of the code (phone codes only). */
  channel?: string | null;
  verified_at_client?: string | null;
};

export type VerificationAdmin = {
  object?: "verification_admin";
  status: "verified";
  strategy: "admin";
  attempts: number | null;
  expire_at: number | null;
  verified_at_client?: string | null;
};

export type VerificationFromOauth = {
  object?: "verification_from_oauth";
  status: "unverified" | "verified";
  strategy: string;
  error?: ClerkError | null;
  expire_at: number | null;
  attempts: number | null;
  verified_at_client?: string | null;
};

export type VerificationTicket = {
  object?: "verification_ticket";
  status: "unverified" | "verified" | "expired";
  strategy: "ticket";
  attempts: number | null;
  expire_at: number | null;
  verified_at_client?: string | null;
};

export type VerificationSaml = {
  object?: "verification_saml";
  status: "unverified" | "verified" | "failed" | "expired" | "transferable";
  strategy: "saml";
  external_verification_redirect_url?: string | null;
  error?: ClerkError | null;
  expire_at?: number | null;
  attempts: number | null;
  verified_at_client?: string | null;
};

export type VerificationEmailLink = {
  object?: "verification_email_link";
  status: "unverified" | "verified" | "failed" | "expired";
  strategy: "email_link";
  attempts: number | null;
  expire_at: number | null;
  verified_at_client?: string | null;
};

export type VerificationScim = {
  object?: "verification_scim";
  status: "verified";
  strategy: "scim";
  attempts: number | null;
  expire_at: number | null;
};

export type IdentificationLink = {
  type: string;
  id: string;
};

export type EmailAddress = {
  id?: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "email_address";
  email_address: string;
  reserved: boolean;
  verification: VerificationOtp | VerificationAdmin | VerificationFromOauth | VerificationTicket | VerificationSaml | VerificationEmailLink | VerificationScim | null;
  linked_to: (IdentificationLink)[];
  /** Indicates whether this email address domain matches an active enterprise connection.  */
  matches_sso_connection?: boolean;
  /** Unix timestamp of creation  */
  created_at: number;
  /** Unix timestamp of creation  */
  updated_at: number;
};

export type DeletedObject = {
  object: string;
  id?: string;
  slug?: string;
  deleted: boolean;
  external_id?: string;
};

export type PhoneNumber = {
  id?: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "phone_number";
  phone_number: string;
  reserved_for_second_factor?: boolean;
  default_second_factor?: boolean;
  reserved: boolean;
  verification: VerificationOtp | VerificationAdmin | null;
  linked_to: (IdentificationLink)[];
  backup_codes?: (string)[] | null;
  /** Unix timestamp of creation  */
  created_at: number;
  /** Unix timestamp of creation  */
  updated_at: number;
};

export type Token = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "token";
  /** String representing the encoded JSON Web Token (JWT) value.  */
  jwt: string;
};

export type Cookies = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "cookies";
  /** Array of cookie directives. */
  cookies: (string)[];
};

export type SessionRefresh = Token | Cookies;

/** A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client. */
export type Reverification = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "reverification";
  id: string;
  session_id: string;
  user_id: string;
  /** The level used for the reverification */
  level: "first_factor" | "second_factor" | "multi_factor";
  status: "needs_first_factor" | "needs_second_factor" | "complete";
  /** Unix timestamp (ms) of the first factor verification, or null if not verified.  */
  first_factor_verified_at: number | null;
  /** Unix timestamp (ms) of the second factor verification, or null if not verified.  */
  second_factor_verified_at: number | null;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
};

export type VerificationWeb3 = {
  object?: "verification_web3";
  status: "unverified" | "verified" | "failed" | "expired";
  strategy: "web3_metamask_signature" | "web3_base_signature" | "web3_coinbase_wallet_signature" | "web3_okx_wallet_signature" | "web3_solana_signature";
  nonce?: string | null;
  message?: string | null;
  attempts: number | null;
  expire_at: number | null;
  verified_at_client?: string | null;
};

export type Web3Wallet = {
  id?: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "web3_wallet";
  web3_wallet: string;
  verification: VerificationWeb3 | VerificationAdmin | null;
  /** Unix timestamp of creation  */
  created_at: number;
  /** Unix timestamp of creation  */
  updated_at: number;
};

export type VerificationPasskey = {
  object?: "verification_passkey";
  status: "verified";
  strategy: "passkey";
  nonce?: "nonce";
  message?: string | null;
  attempts: number | null;
  expire_at: number | null;
  verified_at_client?: string | null;
};

export type Passkey = {
  id?: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "passkey";
  name: string;
  /** Unix timestamp of when the passkey was last used.  */
  last_used_at: number;
  verification: VerificationPasskey | null;
};

export type VerificationOauth = {
  object?: "verification_oauth";
  status: "unverified" | "verified" | "failed" | "expired" | "transferable";
  strategy: string;
  external_verification_redirect_url?: string;
  error?: ClerkError | null;
  expire_at: number;
  attempts: number | null;
  verified_at_client?: string | null;
};

export type VerificationGoogleOneTap = {
  object?: "verification_google_one_tap";
  status: "unverified" | "verified";
  strategy: "google_one_tap";
  expire_at: number | null;
  attempts: number | null;
  verified_at_client?: string | null;
  error?: ClerkError | null;
};

export type ExternalAccountWithVerification = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "external_account" | "facebook_account" | "google_account";
  id: string;
  provider: string;
  identification_id: string;
  /** The unique ID of the user in the external provider's system */
  provider_user_id: string;
  approved_scopes: string;
  email_address: string;
  /** Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified  */
  email_address_verified?: boolean | null;
  first_name: string;
  last_name: string;
  /** Please use `image_url` instead */
  avatar_url?: string;
  image_url?: string | null;
  username?: string | null;
  phone_number?: string | null;
  public_metadata: { [key: string]: unknown };
  label?: string | null;
  /** Unix timestamp of creation  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
  verification: VerificationOauth | VerificationGoogleOneTap | null;
  [key: string]: unknown;
};

export type SamlAccountConnection = {
  id: string;
  name: string;
  domain?: string;
  domains?: (string)[];
  active: boolean;
  provider: string;
  sync_user_attributes: boolean;
  allow_subdomains?: boolean;
  allow_idp_initiated?: boolean;
  disable_additional_identifications?: boolean;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
};

export type SamlAccount = {
  id: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "saml_account";
  provider: string;
  active: boolean;
  email_address: string;
  first_name?: string | null;
  last_name?: string | null;
  provider_user_id?: string | null;
  /** Unix timestamp of last authentication.  */
  last_authenticated_at?: number | null;
  public_metadata?: { [key: string]: unknown };
  verification: VerificationSaml | VerificationTicket | null;
  saml_connection?: SamlAccountConnection | null;
};

export type EnterpriseAccountConnection = {
  id: string;
  protocol: string;
  provider: string;
  name: string;
  logo_public_url: string | null;
  domain?: string;
  domains?: (string)[];
  active: boolean;
  sync_user_attributes: boolean;
  allow_subdomains: boolean;
  allow_idp_initiated: boolean;
  disable_additional_identifications: boolean;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
};

export type EnterpriseAccount = {
  id: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "enterprise_account";
  /** The authentication protocol used to sign in.  */
  protocol?: "oauth" | "saml";
  provider: string;
  active: boolean;
  email_address: string;
  first_name?: string | null;
  last_name?: string | null;
  /** The unique ID of the user in the external provider's system */
  provider_user_id?: string | null;
  enterprise_connection_id?: string | null;
  public_metadata?: { [key: string]: unknown };
  verification: VerificationTicket | VerificationSaml | VerificationOauth | null;
  enterprise_connection?: EnterpriseAccountConnection | null;
  /** Unix timestamp of last authentication.  */
  last_authenticated_at?: number | null;
};

export type Organization = {
  object: "organization";
  id: string;
  name: string;
  slug: string;
  image_url?: string;
  has_image: boolean;
  members_count?: number;
  missing_member_with_elevated_permissions?: boolean;
  pending_invitations_count?: number;
  max_allowed_memberships: number;
  admin_delete_enabled: boolean;
  /** Whether this organization can configure self-serve enterprise SSO.  */
  self_serve_sso_enabled?: boolean;
  /** Whether this organization can configure self-serve Directory Sync (SCIM).  */
  self_serve_directory_sync_enabled?: boolean;
  public_metadata: { [key: string]: unknown };
  private_metadata?: { [key: string]: unknown };
  created_by?: string;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of last activity.  */
  last_active_at?: number;
  /** The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.  */
  role_set_key?: string | null;
};

/** An organization membership with public user data populated */
export type OrganizationMembershipPublicUserData = {
  user_id: string;
  first_name: string | null;
  last_name: string | null;
  profile_image_url: string | null;
  image_url: string;
  has_image: boolean;
  identifier?: string | null;
  username?: string | null;
  banned?: boolean;
  deprovisioned?: boolean;
};

/** A user's membership in an organization */
export type OrganizationMembership = {
  id: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "organization_membership";
  role: string;
  role_name?: string;
  permissions: (string)[];
  /** Metadata saved on the organization membership, accessible from both Frontend and Backend APIs */
  public_metadata: { [key: string]: unknown };
  /** Metadata saved on the organization membership, accessible only from the Backend API */
  private_metadata?: { [key: string]: unknown };
  organization: Organization;
  public_user_data?: OrganizationMembershipPublicUserData;
  /** Unix timestamp of creation. */
  created_at: number;
  /** Unix timestamp of last update. */
  updated_at: number;
};

/** Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory. */
export type ScimUserMetadata = {
  /** The user's resource ID in this directory. */
  id: string;
  directory_name: string;
  provider: string;
  enterprise_connection_id: string | null;
  /** Omitted when groups were not loaded; an empty array means no group memberships. */
  groups?: ({ id: string; display_name: string })[];
  /** The ID of the directory the user is provisioned from.  */
  directory_id: string;
  /** Whether the directory is currently enabled.  */
  directory_enabled: boolean;
  /** The user's external ID as reported by the directory, if any.  */
  external_id: string | null;
};

export type User = {
  id: string;
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "user";
  external_id: string | null;
  primary_email_address_id: string | null;
  primary_phone_number_id: string | null;
  primary_web3_wallet_id: string | null;
  username: string | null;
  first_name: string | null;
  last_name: string | null;
  locale?: string | null;
  timezone?: string | null;
  profile_image_url?: string;
  image_url?: string;
  has_image: boolean;
  public_metadata: { [key: string]: unknown };
  private_metadata?: { [key: string]: unknown } | null;
  unsafe_metadata?: { [key: string]: unknown };
  email_addresses: (EmailAddress)[];
  phone_numbers: (PhoneNumber)[];
  web3_wallets: (Web3Wallet)[];
  passkeys: (Passkey)[];
  password_enabled: boolean;
  two_factor_enabled: boolean;
  totp_enabled: boolean;
  backup_code_enabled: boolean;
  /** Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.  */
  mfa_enabled_at: number | null;
  /** Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.  */
  mfa_disabled_at: number | null;
  /** Unix timestamp of when the user's password was last updated.  */
  password_last_updated_at?: number | null;
  external_accounts: (ExternalAccountWithVerification)[];
  saml_accounts: (SamlAccount)[];
  enterprise_accounts: (EnterpriseAccount)[];
  organization_memberships?: (OrganizationMembership)[];
  /** Unix timestamp of last sign-in.  */
  last_sign_in_at: number | null;
  /** Flag to denote whether user is banned or not.  */
  banned: boolean;
  /** Flag to denote whether user is currently locked, i.e. restricted from signing in or not.  */
  locked: boolean;
  /** Flag to denote whether user has been deprovisioned and is restricted from signing in.  */
  deprovisioned?: boolean;
  /** The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.  */
  lockout_expires_in_seconds: number | null;
  /** The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.  */
  verification_attempts_remaining: number | null;
  /** Unix timestamp of last update.  */
  updated_at: number;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** If enabled, user can delete themselves via FAPI.  */
  delete_self_enabled: boolean;
  /** If enabled, user can create organizations via FAPI.  */
  create_organization_enabled: boolean;
  /** The maximum number of organizations the user can create. 0 means unlimited.  */
  create_organizations_limit?: number | null;
  /** Unix timestamp of the latest session activity, with day precision.  */
  last_active_at: number | null;
  /** Unix timestamp of when the user accepted the legal requirements.  */
  legal_accepted_at: number | null;
  /** When set to `true`, the user will bypass Device Trust checks during sign-in. */
  bypass_client_trust?: boolean;
  /** When set to `true`, the user can sign in with a password on an instance with the Native API on, even when password sign-in is off, and skips Device Trust checks. It is the account you give App Store and Google Play reviewers. */
  app_review_account?: boolean;
  /** All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.  */
  directories?: (ScimUserMetadata)[];
  /** The most recently updated directory link. Use directories for all links. */
  directory?: ScimUserMetadata;
  /** Alias of directory. Use directories for all links. */
  scim?: ScimUserMetadata | null;
};

/** A page of users from `GET /v1/users` with `pagination=cursor`. */
export type UserCursorPage = {
  data: (User)[];
  /** Cursor information for pagination. */
  cursor: { starting_after: string | null; ending_before: string | null; has_next_page: boolean; remaining_count_exact?: number; remaining_count_at_least?: number };
};

/** The hashing algorithm that was used to generate the password digest.  The algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), `pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/), [`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2), [`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher, and `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.  Each of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information. */
export type PasswordHasher = string;

export type TotalCount = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "total_count";
  total_count: number;
};

export type CommerceMoneyResponse = {
  /** The amount in cents. */
  amount: number;
  /** The formatted amount as a string (e.g., "$49.99"). */
  amount_formatted: string;
  /** The currency code (e.g., "USD"). */
  currency: string;
  /** The currency symbol (e.g., "$"). */
  currency_symbol: string;
};

export type CommerceSubscriptionCreditResponse = {
  /** Credit amount. */
  amount?: CommerceMoneyResponse | null;
  /** Percentage of the billing cycle remaining. */
  cycle_remaining_percent?: number;
};

export type FeatureResponse = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "feature";
  /** Unique identifier for the feature. */
  id: string;
  /** The name of the feature. */
  name: string;
  /** The description of the feature. */
  description: string;
  /** The URL-friendly slug for the feature. */
  slug: string;
  /** The URL of the feature's avatar image. */
  avatar_url: string;
};

export type CommercePlan = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "commerce_plan";
  /** Unique identifier for the commerce plan. */
  id: string;
  /** The name of the commerce plan. */
  name: string;
  fee: CommerceMoneyResponse | null;
  annual_monthly_fee: CommerceMoneyResponse | null;
  annual_fee: CommerceMoneyResponse | null;
  /** The amount in cents for the plan. */
  amount: number;
  /** The formatted amount as a string (e.g., "$49.99"). */
  amount_formatted: string;
  /** The monthly amount in cents when billed annually. */
  annual_monthly_amount: number;
  /** The formatted annual monthly amount as a string. */
  annual_monthly_amount_formatted: string;
  /** The total annual amount in cents. */
  annual_amount: number;
  /** The formatted annual amount as a string. */
  annual_amount_formatted: string;
  /** The currency symbol (e.g., "$"). */
  currency_symbol: string;
  /** The currency code (e.g., "USD"). */
  currency: string;
  /** The description of the commerce plan. */
  description: string;
  /** The ID of the product this plan belongs to. */
  product_id: string;
  /** Whether this is the default plan. */
  is_default: boolean;
  /** Whether this is a recurring plan. */
  is_recurring: boolean;
  /** Whether this plan is publicly visible. */
  publicly_visible: boolean;
  /** Whether this plan has a base fee. */
  has_base_fee: boolean;
  /** The types of payers that can use this plan. */
  payer_type: (string)[];
  /** The payer type this plan is designed for. */
  for_payer_type: string;
  /** The URL-friendly slug for the plan. */
  slug: string;
  /** The URL of the plan's avatar image. */
  avatar_url: string;
  /** The billing period for the plan. */
  period?: string;
  /** The billing interval. */
  interval?: number;
  /** The features included in this plan. */
  features: (FeatureResponse)[];
  /** Whether free trial is enabled for this plan. */
  free_trial_enabled?: boolean;
  /** Number of free trial days for this plan. */
  free_trial_days?: number | null;
};

export type CommercePaymentSourceResponse = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "commerce_source";
  /** Unique identifier for the payment source. */
  id: string;
  /** Unique identifier for the payer. */
  payer_id: string;
  /** The payment method type. */
  payment_method: "card" | "apple_pay" | "google_pay";
  /** Whether this is the default payment source for the payer. */
  is_default?: boolean | null;
  /** The payment gateway. */
  gateway: string;
  /** External ID in the payment gateway. */
  gateway_external_id: string;
  /** External account ID in the payment gateway. */
  gateway_external_account_id?: string | null;
  /** Last 4 digits of the card (for card payment sources). */
  last4: string;
  /** Status of the payment source. */
  status: "active" | "disconnected";
  /** Type of wallet (if applicable). */
  wallet_type: string;
  /** Type of card (if applicable). */
  card_type: string;
  /** Card expiration year (for card payment sources). */
  expiry_year?: number;
  /** Card expiration month (for card payment sources). */
  expiry_month?: number;
  /** Unix timestamp (in milliseconds) when the payment source was created. */
  created_at: number;
  /** Unix timestamp (in milliseconds) when the payment source was last updated. */
  updated_at: number;
  /** Whether this payment source can be removed. */
  is_removable?: boolean | null;
};

export type CommercePerUnitTotalTier = {
  /** Units billed in this tier; null means unlimited. */
  quantity?: number | null;
  /** Price charged per block in this tier. */
  fee_per_block: CommerceMoneyResponse;
  /** Total charge for this tier. */
  total: CommerceMoneyResponse;
};

export type CommercePerUnitTotal = {
  /** Name of the billable unit (for example, `seats`). */
  name: string;
  /** Number of units included in each pricing block. */
  block_size: number;
  /** Computed totals for each pricing tier. */
  tiers: (CommercePerUnitTotalTier)[];
};

export type CommerceProrationCreditDetailResponse = {
  amount: CommerceMoneyResponse;
  cycle_days_remaining: number;
  cycle_days_total: number;
  cycle_remaining_percent: number;
};

export type CommercePayerCreditResponse = {
  remaining_balance: CommerceMoneyResponse;
  applied_amount: CommerceMoneyResponse;
};

export type CommerceCreditsResponse = {
  proration: CommerceProrationCreditDetailResponse | null;
  payer: CommercePayerCreditResponse | null;
  total: CommerceMoneyResponse;
};

export type CommerceProrationDiscountResponse = {
  amount: CommerceMoneyResponse;
  cycle_days_passed: number;
  cycle_days_total: number;
  cycle_passed_percent: number;
};

export type CommerceDiscountsResponse = {
  proration: CommerceProrationDiscountResponse | null;
  total: CommerceMoneyResponse;
};

export type CommerceTotalsResponse = {
  subtotal: CommerceMoneyResponse;
  base_fee: CommerceMoneyResponse;
  tax_total: CommerceMoneyResponse;
  grand_total: CommerceMoneyResponse;
  per_unit_totals?: (CommercePerUnitTotal)[];
  credits?: CommerceCreditsResponse | null;
  discounts?: CommerceDiscountsResponse | null;
};

export type CommerceSubscriptionItemNextPaymentResponse = {
  /** Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount. */
  amount?: CommerceMoneyResponse | null;
  /** Unix timestamp (in milliseconds) for the next payment date. */
  date?: number | null;
  /** Per-unit total breakdown (for example, seats) for the next payment. */
  per_unit_totals?: (CommercePerUnitTotal)[];
  /** Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed. */
  totals?: CommerceTotalsResponse | null;
};

export type CommercePayerResponse = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "commerce_payer";
  /** Unique identifier for the payer. */
  id: string;
  /** Unique identifier for the Clerk instance. */
  instance_id: string;
  /** User ID for user-type payers. */
  user_id?: string;
  /** First name of the payer. */
  first_name: string;
  /** Last name of the payer. */
  last_name: string;
  /** Email address of the payer. */
  email: string;
  /** Organization ID for org-type payers. */
  organization_id?: string;
  /** Organization name for org-type payers. */
  organization_name?: string;
  /** URL of the payer's image/avatar. */
  image_url: string;
  /** Current credits balance for the payer. */
  credits_balance?: CommerceMoneyResponse;
  /** Unix timestamp (in milliseconds) when the payer was created. */
  created_at: number;
  /** Unix timestamp (in milliseconds) when the payer was last updated. */
  updated_at: number;
};

export type CommerceSubscriptionItem = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "commerce_subscription_item";
  /** Unique identifier for the subscription item. */
  id: string;
  /** Unique identifier for the Clerk instance. */
  instance_id: string;
  /** Current status of the subscription item. */
  status: "active" | "ended" | "past_due" | "upcoming" | "incomplete" | "abandoned";
  /** Credit information (only available in PaymentAttempt events). */
  credit?: CommerceSubscriptionCreditResponse | null;
  /** Unique identifier for the associated plan. */
  plan_id: string;
  /** Unique identifier for the associated price */
  price_id?: string;
  /** The associated commerce plan. */
  plan: CommercePlan | null;
  /** The billing period for this subscription. */
  plan_period: "month" | "annual";
  /** Unique identifier for the payment source. */
  payment_source_id: string;
  /** The payment source associated with this subscription. */
  payment_source?: CommercePaymentSourceResponse | null;
  /** Total amount paid over the lifetime of this subscription. */
  lifetime_paid?: CommerceMoneyResponse | null;
  /** Current amount for this subscription. */
  amount?: CommerceMoneyResponse | null;
  /** Information about the next invoice. */
  next_invoice?: CommerceSubscriptionItemNextPaymentResponse | null;
  /** Information about the next payment. */
  next_payment?: CommerceSubscriptionItemNextPaymentResponse | null;
  /** Unique identifier for the payer. */
  payer_id: string;
  /** The payer associated with this subscription. */
  payer?: CommercePayerResponse | null;
  /** Whether this subscription is currently on a free trial. */
  is_free_trial: boolean;
  /** Unix timestamp (in milliseconds) when the current period started. */
  period_start?: number | null;
  /** Unix timestamp (in milliseconds) when the current period ends. */
  period_end?: number | null;
  /** Date used for proration calculations. */
  proration_date: string;
  /** Unix timestamp (in milliseconds) when the subscription was canceled. */
  canceled_at?: number | null;
  /** Unix timestamp (in milliseconds) when the subscription became past due. */
  past_due_at?: number | null;
  /** Unix timestamp (in milliseconds) when the subscription ended. */
  ended_at?: number | null;
  /** Unix timestamp (in milliseconds) when the subscription was created. */
  created_at: number;
  /** Unix timestamp (in milliseconds) when the subscription was last updated. */
  updated_at: number;
};

export type CommerceSubscriptionNextPayment = {
  /** Unix timestamp (milliseconds) of the next payment. */
  time: number;
  /** Unix timestamp (milliseconds) of the next payment date. */
  date: number;
  /** Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount. */
  amount: CommerceMoneyResponse;
  /** Per-unit total breakdown (for example, seats) for the next payment. */
  per_unit_totals?: (CommercePerUnitTotal)[];
  /** Breakdown of the recurring amount that will be billed at renewal for the earliest upcoming item (base fee + per-unit charges). Tax and credits are not previewed. */
  totals?: CommerceTotalsResponse | null;
};

export type CommerceSubscription = {
  /** String representing the object's type. Objects of the same type share the same value. */
  object: "commerce_subscription";
  /** Unique identifier for the commerce subscription. */
  id: string;
  /** The ID of the instance this subscription belongs to. */
  instance_id: string;
  /** The current status of the subscription. */
  status: "active" | "past_due" | "canceled" | "ended" | "abandoned" | "incomplete";
  /** The ID of the payer for this subscription. */
  payer_id: string;
  /** Unix timestamp (milliseconds) of creation. */
  created_at: number;
  /** Unix timestamp (milliseconds) of last update. */
  updated_at: number;
  /** Unix timestamp (milliseconds) when the subscription became active. */
  active_at?: number | null;
  /** Unix timestamp (milliseconds) when the subscription became past due. */
  past_due_at?: number | null;
  /** Array of subscription items in this subscription. */
  subscription_items: (CommerceSubscriptionItem)[];
  /** Information about the next scheduled payment. */
  next_payment?: CommerceSubscriptionNextPayment;
  /** Whether the payer is eligible for a free trial. */
  eligible_for_free_trial?: boolean | null;
};

export type CommerceCreditBalanceResponse = {
  /** String representing the object's type. Always "commerce_credit_balance". */
  object: string;
  /** The current credit balance. Null when the payer has never had credits. */
  balance: CommerceMoneyResponse | null;
};

export type AdjustCreditBalanceRequest = {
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
};

export type CommerceCreditLedgerResponse = {
  /** String representing the object's type. Always "commerce_credit_ledger". */
  object: string;
  /** Unique identifier for the ledger entry. */
  id: string;
  /** The ID of the payer whose balance was adjusted. */
  payer_id: string;
  /** The credit amount with formatting. Positive for increases, negative for decreases. */
  amount: CommerceMoneyResponse;
  /** The type of source that originated the adjustment (e.g. "grant"). */
  source_type: string;
  /** The ID of the source that originated the adjustment. */
  source_id: string;
  /** An optional note attached to the ledger entry. */
  note?: string | null;
  /** Timestamp when the ledger entry was created. */
  created_at: string;
};

export type OAuthAccessToken = ({ object: "oauth_access_token"; external_account_id: string; provider_user_id: string; token: string; expires_at: number | null; provider: string; public_metadata: { [key: string]: unknown }; label: string | null; scopes?: (string)[]; id_token?: string; token_secret?: string })[];

export type OrganizationMemberships = {
  data: (OrganizationMembership)[];
  /** Total number of organization memberships  */
  total_count: number;
};

/** An organization inviter's public user data */
export type OrganizationInvitationPublicUserData = {
  user_id: string;
  first_name: string | null;
  last_name: string | null;
  image_url: string;
  has_image: boolean;
  identifier: string;
};

export type OrganizationInvitationPublicOrganizationData = {
  id: string;
  name: string;
  slug: string;
  image_url?: string;
  has_image: boolean;
};

/** An organization invitation with public organization data populated */
export type OrganizationInvitationWithPublicOrganizationData = { object?: "organization_invitation"; id?: string; email_address?: string; role?: string; role_name?: string; organization_id?: string; inviter_id?: string | null; public_inviter_data?: OrganizationInvitationPublicUserData; status?: string; public_metadata?: { [key: string]: unknown }; private_metadata?: { [key: string]: unknown }; url?: string | null; expires_at?: number | null; created_at?: number; updated_at?: number } & { public_organization_data?: OrganizationInvitationPublicOrganizationData };

export type OrganizationInvitationsWithPublicOrganizationData = {
  data: (OrganizationInvitationWithPublicOrganizationData)[];
  /** Total number of organization invitations  */
  total_count: number;
};

export type Invitation = {
  object: "invitation";
  id: string;
  email_address: string;
  public_metadata: { [key: string]: unknown };
  revoked?: boolean;
  status: "pending" | "accepted" | "revoked" | "expired";
  url?: string;
  /** Unix timestamp of expiration.  */
  expires_at?: number | null;
  /** Unix timestamp of creation.  */
  created_at: number;
  /** Unix timestamp of last update.  */
  updated_at: number;
};

export type AllowlistIdentifier = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object?: "allowlist_identifier";
  id?: string;
  invitation_id?: string;
  /** An email address or a phone number.  */
  identifier?: string;
  identifier_type?: "email_address" | "phone_number" | "web3_wallet";
  instance_id?: string;
  /** Unix timestamp of creation  */
  created_at?: number;
  /** Unix timestamp of last update.  */
  updated_at?: number;
};

export type BlocklistIdentifier = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object?: "blocklist_identifier";
  id?: string;
  /** An email address, email domain, phone number or web3 wallet.  */
  identifier?: string;
  identifier_type?: "email_address" | "phone_number" | "web3_wallet";
  instance_id?: string;
  /** Unix timestamp of creation  */
  created_at?: number;
  /** Unix timestamp of last update.  */
  updated_at?: number;
};

export type BlocklistIdentifiers = {
  data: (BlocklistIdentifier)[];
  /** Total number of blocklist identifiers  */
  total_count: number;
};

export type SvixUrl = {
  svix_url: string;
};

export type Organizations = {
  data: (Organization)[];
  /** Total number of organizations  */
  total_count: number;
};

/** A page of organizations from `GET /v1/organizations` with `metadata`, served without a count. */
export type OrganizationsWithoutTotalCount = {
  data: (Organization)[];
};

/** A page of organizations from `GET /v1/organizations` with `pagination=cursor`. */
export type OrganizationCursorPage = {
  data: (Organization)[];
  /** Cursor information for pagination. */
  cursor: { starting_after: string | null; ending_before: string | null; has_next_page: boolean };
};

/** Mappings from source role keys to destination role keys for role reassignment */
export type ReassignmentMappings = { [key: string]: string | undefined };

export type OrganizationWithLogo = Organization & { logo_url?: string; image_url: string; has_image: boolean };

/** An organization invitation */
export type OrganizationInvitation = {
  /** String representing the object's type. Objects of the same type share the same value.  */
  object: "organization_invitation";
  id: string;
  email_address: string;
  role: string;
  role_name: string;
  organization_id?: string;
  inviter_id: string | null;
  public_inviter_data: OrganizationInvitationPublicUserData;
  status?: string;
  public_metadata: { [key: string]: unknown };
  private_metadata?: { [key: string]: unknown };
  url: string | null;
  /** Unix timestamp of expiration. */
  expires_at: number | null;
  /** Unix timestamp of creation. */
  created_at: number;
  /** Unix timestamp of last update. */
  updated_at: number;
};

export type OrganizationInvitations = {
  data: (OrganizationInvitation)[];
  /** Total number of organization invitations  */
  total_count: number;
};

/** The verification object from an organization domain */
export type OrganizationDomainVerification = {
  /** Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`. */
  status: string;
  /** Name of the strategy used to verify the domain */
  strategy: string;
  /** How many attempts have been made to verify the domain */
  attempts: number | null;
  /** Unix timestamp of when the verification will expire */
  expire_at: number | null;
  /** Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.  */
  verified_at: number | null;
};

/** An organization domain */
export type OrganizationDomain = {
  /** String representing the object's type. Objects of the same type share the same value. Always `organization_domain`  */
  object: "organization_domain";
  /** Unique identifier for the organization domain */
  id: string;
  /** Unique identifier for the organization */
  organization_id: string;
  /** Name of the organization domain */
  name: string;
  /** Mode of enrollment for the domain */
  enrollment_mode: "manual_invitation" | "automatic_invitation" | "automatic_suggestion" | "enterprise_sso";
  /** Affiliation email address for the domain, if available. */
  affiliation_email_address: string | null;
  /** Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).  */
  affiliation_verification: OrganizationDomainVerification | null;
  /** Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.  */
  ownership_verification: OrganizationDomainVerification | null;
  /** Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.  */
  verification: OrganizationDomainVerification | null;
  /** Total number of pending invitations associated with this domain */
  total_pending_invitations: number;
  /** Total number of pending suggestions associated with this domain */
  total_pending_suggestions: number;
  /** Public organization data associated with this domain */
  public_organization_data?: OrganizationInvitationPublicOrganizationData | null;
  /** Unix timestamp when the domain was created */
  created_at: number;
  /** Unix timestamp of the last update to the domain */
  updated_at: number;
};

export type OrganizationDomains = {
  data: (OrganizationDomain)[];
  /** Total number of organization domains  */
  total_count: number;
};
