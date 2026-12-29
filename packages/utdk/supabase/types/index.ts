import type { AuthConfigResponseOutput, BranchDeleteResponseOutput, BranchDetailResponseOutput, BranchResponseOutput, BulkUpdateFunctionBody, BulkUpdateFunctionResponseOutput, CreateProviderResponseOutput, CreateSecretBody, DeleteProviderResponseOutput, DeleteSecretsBody, DeployFunctionResponseOutput, FunctionResponseOutput, FunctionSlugResponseOutput, GetProjectAvailableRestoreVersionsResponseOutput, GetProjectDbMetadataResponseOutput, GetProviderResponseOutput, ListProvidersResponseOutput, OrganizationResponseV1Output, PostgrestConfigWithJwtSecretResponseOutput, ReadOnlyStatusResponseOutput, RegionsInfoV1Output, SecretResponseOutput, SigningKeyResponseOutput, SigningKeysResponseOutput, SnippetListOutput, SnippetResponseOutput, StreamableFile, ThirdPartyAuthOutput, TypescriptResponseOutput, UpdateProviderResponseOutput, V1BackupScheduleResponseOutput, V1BackupsResponseOutput, V1GetMigrationResponseOutput, V1ListMigrationsResponseOutput, V1OrganizationMemberResponseOutput, V1OrganizationSlugResponseOutput, V1PostgrestConfigResponseOutput, V1ProfileResponseOutput, V1ProjectRefResponseOutput, V1ProjectResponseOutput, V1ProjectWithDatabaseResponseOutput, V1RestorePointResponse, V1ServiceHealthResponseOutput, V1StorageBucketResponseOutput } from "./schemas.js";

export type SupabaseClient = {
  /**
   * Fetches configurations of the specified database branch
   */
  getABranchConfig: (input: {
    /** Branch ref or deprecated branch ID */
    branch_id_or_ref: string | string;
  }) => Promise<BranchDetailResponseOutput>;

  /**
   * Updates the configuration of the specified database branch
   */
  updateABranchConfig: (input: {
    branch_name?: string;
    git_branch?: string;
    /** This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead. */
    reset_on_push?: boolean;
    persistent?: boolean;
    status?: "CREATING_PROJECT" | "RUNNING_MIGRATIONS" | "MIGRATIONS_PASSED" | "MIGRATIONS_FAILED" | "FUNCTIONS_DEPLOYED" | "FUNCTIONS_FAILED";
    request_review?: boolean;
    /** HTTP endpoint to receive branch status updates. */
    notify_url?: string;
    /** Branch ref or deprecated branch ID */
    branch_id_or_ref: string | string;
  }) => Promise<BranchResponseOutput>;

  /**
   * Deletes the specified database branch. By default, deletes immediately. Use force=false to schedule deletion with 1-hour grace period (only when soft deletion is enabled).
   */
  deleteABranch: (input: {
    /** Branch ref or deprecated branch ID */
    branch_id_or_ref: string | string;
    /** If set to false, schedule deletion with 1-hour grace period (only when soft deletion is enabled). */
    force?: string;
  }) => Promise<BranchDeleteResponseOutput>;

  /**
   * Returns a list of all projects you've previously created.
   */
  listAllProjects: () => Promise<(V1ProjectWithDatabaseResponseOutput)[]>;

  /**
   * Create a project
   */
  createAProject: (input: {
    /** Database password */
    db_pass: string;
    /** Name of your project */
    name: string;
    /** Deprecated: Use `organization_slug` instead. */
    organization_id?: string;
    /** Organization slug */
    organization_slug: string;
    /** Subscription Plan is now set on organization level and is ignored in this request */
    plan?: "free" | "pro";
    /** Region you want your server to reside in. Use region_selection instead. */
    region?: "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ap-east-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-northeast-2" | "ap-southeast-2" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-central-1" | "eu-central-2" | "ca-central-1" | "ap-south-1" | "sa-east-1";
    /** Region selection. Only one of region or region_selection can be specified. */
    region_selection?: { type: "specific"; code: "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ap-east-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-northeast-2" | "ap-southeast-2" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-central-1" | "eu-central-2" | "ca-central-1" | "ap-south-1" | "sa-east-1" } | { type: "smartGroup"; code: "americas" | "emea" | "apac" };
    /** This field is deprecated and is ignored in this request */
    kps_enabled?: boolean;
    /** Desired instance size. Omit this field to always default to the smallest possible size. */
    desired_instance_size?: "nano" | "micro" | "small" | "medium" | "large" | "xlarge" | "2xlarge" | "4xlarge" | "8xlarge" | "12xlarge" | "16xlarge" | "24xlarge" | "24xlarge_optimized_memory" | "24xlarge_optimized_cpu" | "24xlarge_high_memory" | "48xlarge" | "48xlarge_optimized_memory" | "48xlarge_optimized_cpu" | "48xlarge_high_memory";
    /** Template URL used to create the project from the CLI. */
    template_url?: string;
    release_channel?: null;
    postgres_engine?: null;
    /** [Experimental] Whether to enable high availability for the project. */
    high_availability?: boolean;
    /** Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations */
    db_sql?: string;
    /** URL of the authentication site. */
    auth_site_url?: string;
    /** Schemas exposed by the data API. */
    data_api_exposed_schemas?: (string)[];
    /** Whether to use the API schema for the data API. */
    data_api_use_api_schema?: boolean;
    /** Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden. */
    data_api_revoke_default_privileges?: boolean;
    /** GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard. */
    github_installation_id?: number;
    /** GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard. */
    github_repository_id?: number;
  }) => Promise<V1ProjectResponseOutput>;

  /**
   * This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.  This endpoint is currently in its **Beta** stage.
   */
  getAvailableRegions: (input: {
    /** Slug of your organization */
    organization_slug: string;
    /** Continent code to determine regional recommendations: NA (North America), SA (South America), EU (Europe), AF (Africa), AS (Asia), OC (Oceania), AN (Antarctica) */
    continent?: "NA" | "SA" | "EU" | "AF" | "AS" | "OC" | "AN";
    /** Desired instance size. Omit this field to always default to the smallest possible size. */
    desired_instance_size?: "nano" | "micro" | "small" | "medium" | "large" | "xlarge" | "2xlarge" | "4xlarge" | "8xlarge" | "12xlarge" | "16xlarge" | "24xlarge" | "24xlarge_optimized_memory" | "24xlarge_optimized_cpu" | "24xlarge_high_memory" | "48xlarge" | "48xlarge_optimized_memory" | "48xlarge_optimized_cpu" | "48xlarge_high_memory";
  }) => Promise<RegionsInfoV1Output>;

  /**
   * Returns a list of organizations that you currently belong to.
   */
  listAllOrganizations: () => Promise<(OrganizationResponseV1Output)[]>;

  /**
   * Create an organization
   */
  createAnOrganization: (input: {
    name: string;
  }) => Promise<OrganizationResponseV1Output>;

  /**
   * Lists SQL snippets for the logged in user
   */
  listAllSnippets: (input: {
    /** Project ref */
    project_ref?: string;
    cursor?: string;
    limit?: string;
    sort_by?: "name" | "inserted_at";
    sort_order?: "asc" | "desc";
  }) => Promise<SnippetListOutput>;

  /**
   * Gets a specific SQL snippet
   */
  getASnippet: (input: {
    id: string;
  }) => Promise<SnippetResponseOutput>;

  /**
   * Gets the user's profile
   */
  getProfile: () => Promise<V1ProfileResponseOutput>;

  /**
   * Returns all database branches of the specified project.
   */
  listAllBranches: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<(BranchResponseOutput)[]>;

  /**
   * Creates a database branch from the specified project.
   */
  createABranch: (input: {
    branch_name: string;
    git_branch?: string;
    is_default?: boolean;
    persistent?: boolean;
    region?: string;
    desired_instance_size?: "pico" | "nano" | "micro" | "small" | "medium" | "large" | "xlarge" | "2xlarge" | "4xlarge" | "8xlarge" | "12xlarge" | "16xlarge" | "24xlarge" | "24xlarge_optimized_memory" | "24xlarge_optimized_cpu" | "24xlarge_high_memory" | "48xlarge" | "48xlarge_optimized_memory" | "48xlarge_optimized_cpu" | "48xlarge_high_memory";
    /** Release channel. If not provided, GA will be used. */
    release_channel?: "internal" | "alpha" | "beta" | "ga" | "withdrawn" | "preview";
    /** Postgres engine version. If not provided, the latest version will be used. */
    postgres_engine?: "15" | "17" | "17-oriole";
    secrets?: { [key: string]: string | undefined };
    with_data?: boolean;
    /** HTTP endpoint to receive branch status updates. */
    notify_url?: string;
    /** Project ref */
    ref: string;
  }) => Promise<BranchResponseOutput>;

  /**
   * Disables preview branching for the specified project
   */
  disablePreviewBranching: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Fetches the specified database branch by its name.
   */
  getABranch: (input: {
    /** Project ref */
    ref: string;
    name: string;
  }) => Promise<BranchResponseOutput>;

  /**
   * Gets project's postgrest config
   */
  getPostgrestServiceConfig: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<PostgrestConfigWithJwtSecretResponseOutput>;

  /**
   * Updates project's postgrest config
   */
  updatePostgrestServiceConfig: (input: {
    db_extra_search_path?: string;
    db_schema?: string;
    max_rows?: number;
    db_pool?: number;
    db_pool_acquisition_timeout?: number;
    db_pool_max_lifetime?: number;
    db_pool_max_idletime?: number;
    /** Project ref */
    ref: string;
  }) => Promise<V1PostgrestConfigResponseOutput>;

  /**
   * Gets a specific project that belongs to the authenticated user
   */
  getProject: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<V1ProjectWithDatabaseResponseOutput>;

  /**
   * Updates the given project
   */
  updateAProject: (input: {
    name: string;
    /** Project ref */
    ref: string;
  }) => Promise<V1ProjectRefResponseOutput>;

  /**
   * Deletes the given project
   */
  deleteAProject: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<V1ProjectRefResponseOutput>;

  /**
   * Returns all secrets you've previously added to the specified project.
   */
  listAllSecrets: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<(SecretResponseOutput)[]>;

  /**
   * Creates multiple secrets and adds them to the specified project.
   */
  bulkCreateSecrets: (input: {
    body: CreateSecretBody;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Deletes all secrets with the given names from the specified project
   */
  bulkDeleteSecrets: (input: {
    body: DeleteSecretsBody;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Returns the TypeScript types of your schema for use with supabase-js.
   */
  generateTypescriptTypes: (input: {
    /** Project ref */
    ref: string;
    included_schemas?: string;
  }) => Promise<TypescriptResponseOutput>;

  /**
   * Returns project's readonly mode status
   */
  getReadonlyModeStatus: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<ReadOnlyStatusResponseOutput>;

  /**
   * Disables project's readonly mode for the next 15 minutes
   */
  disableReadonlyModeTemporarily: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Gets project's service health status
   */
  getServicesHealth: (input: {
    /** Project ref */
    ref: string;
    /** Comma-separated list of enums or array of enums. */
    services: string | ("auth" | "db" | "db_postgres_user" | "pooler" | "realtime" | "rest" | "storage" | "pg_bouncer")[];
    timeout_ms?: number;
  }) => Promise<(V1ServiceHealthResponseOutput)[]>;

  /**
   * Get the signing key information for the JWT secret imported as signing key for this project. This endpoint will be removed in the future, check for HTTP 404 Not Found.
   */
  getLegacySigningKey: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * Set up the project's existing JWT secret as an in_use JWT signing key. This endpoint will be removed in the future always check for HTTP 404 Not Found.
   */
  createLegacySigningKey: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * List all signing keys for the project
   */
  getProjectSigningKeys: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeysResponseOutput>;

  /**
   * Create a new signing key for the project in standby status
   */
  createProjectSigningKey: (input: {
    algorithm: "EdDSA" | "ES256" | "RS256" | "HS256";
    status?: "in_use" | "standby";
    private_jwk?: { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "RSA"; alg?: "RS256"; n: string; e: "AQAB"; d: string; p: string; q: string; dp: string; dq: string; qi: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "EC"; alg?: "ES256"; crv: "P-256"; x: string; y: string; d: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "OKP"; alg?: "EdDSA"; crv: "Ed25519"; x: string; d: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "oct"; alg?: "HS256"; k: string };
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * Get information about a signing key
   */
  getProjectSigningKey: (input: {
    id: string;
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * Update a signing key, mainly its status
   */
  updateProjectSigningKey: (input: {
    status: "in_use" | "previously_used" | "revoked" | "standby";
    id: string;
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * Remove a signing key from a project. Only possible if the key has been in revoked status for a while.
   */
  removeProjectSigningKey: (input: {
    id: string;
    /** Project ref */
    ref: string;
  }) => Promise<SigningKeyResponseOutput>;

  /**
   * Gets project's auth config
   */
  getAuthServiceConfig: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<AuthConfigResponseOutput>;

  /**
   * Updates a project's auth config
   */
  updateAuthServiceConfig: (input: {
    site_url?: string | null;
    disable_signup?: boolean | null;
    jwt_exp?: number | null;
    smtp_admin_email?: string | null;
    smtp_host?: string | null;
    smtp_port?: string | null;
    smtp_user?: string | null;
    smtp_pass?: string | null;
    smtp_max_frequency?: number | null;
    smtp_sender_name?: string | null;
    mailer_allow_unverified_email_sign_ins?: boolean | null;
    mailer_autoconfirm?: boolean | null;
    mailer_subjects_invite?: string | null;
    mailer_subjects_confirmation?: string | null;
    mailer_subjects_recovery?: string | null;
    mailer_subjects_email_change?: string | null;
    mailer_subjects_magic_link?: string | null;
    mailer_subjects_reauthentication?: string | null;
    mailer_subjects_password_changed_notification?: string | null;
    mailer_subjects_email_changed_notification?: string | null;
    mailer_subjects_phone_changed_notification?: string | null;
    mailer_subjects_mfa_factor_enrolled_notification?: string | null;
    mailer_subjects_mfa_factor_unenrolled_notification?: string | null;
    mailer_subjects_identity_linked_notification?: string | null;
    mailer_subjects_identity_unlinked_notification?: string | null;
    mailer_templates_invite_content?: string | null;
    mailer_templates_confirmation_content?: string | null;
    mailer_templates_recovery_content?: string | null;
    mailer_templates_email_change_content?: string | null;
    mailer_templates_magic_link_content?: string | null;
    mailer_templates_reauthentication_content?: string | null;
    mailer_templates_password_changed_notification_content?: string | null;
    mailer_templates_email_changed_notification_content?: string | null;
    mailer_templates_phone_changed_notification_content?: string | null;
    mailer_templates_mfa_factor_enrolled_notification_content?: string | null;
    mailer_templates_mfa_factor_unenrolled_notification_content?: string | null;
    mailer_templates_identity_linked_notification_content?: string | null;
    mailer_templates_identity_unlinked_notification_content?: string | null;
    mailer_notifications_password_changed_enabled?: boolean | null;
    mailer_notifications_email_changed_enabled?: boolean | null;
    mailer_notifications_phone_changed_enabled?: boolean | null;
    mailer_notifications_mfa_factor_enrolled_enabled?: boolean | null;
    mailer_notifications_mfa_factor_unenrolled_enabled?: boolean | null;
    mailer_notifications_identity_linked_enabled?: boolean | null;
    mailer_notifications_identity_unlinked_enabled?: boolean | null;
    mfa_max_enrolled_factors?: number | null;
    uri_allow_list?: string | null;
    external_anonymous_users_enabled?: boolean | null;
    external_email_enabled?: boolean | null;
    external_phone_enabled?: boolean | null;
    saml_enabled?: boolean | null;
    saml_external_url?: string | null;
    security_sb_forwarded_for_enabled?: boolean | null;
    external_email_magic_link_disabled?: boolean;
    security_captcha_enabled?: boolean | null;
    security_captcha_provider?: "turnstile" | "hcaptcha" | null | null;
    security_captcha_secret?: string | null;
    /** Session timebox in hours. Maximum 8760 hours (1 year). */
    sessions_timebox?: number | null;
    /** Session inactivity timeout in hours. Maximum 8760 hours (1 year). */
    sessions_inactivity_timeout?: number | null;
    sessions_single_per_user?: boolean | null;
    sessions_tags?: string | null;
    rate_limit_anonymous_users?: number | null;
    rate_limit_email_sent?: number | null;
    rate_limit_sms_sent?: number | null;
    rate_limit_verify?: number | null;
    rate_limit_token_refresh?: number | null;
    rate_limit_otp?: number | null;
    rate_limit_web3?: number | null;
    mailer_secure_email_change_enabled?: boolean | null;
    refresh_token_rotation_enabled?: boolean | null;
    password_hibp_enabled?: boolean | null;
    password_min_length?: number | null;
    password_required_characters?: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789" | "abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789" | "abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};'\\\\:\"|<>?,./`~" | "" | null | null;
    security_manual_linking_enabled?: boolean | null;
    security_update_password_require_reauthentication?: boolean | null;
    /** Require the user's current password when updating their password. */
    security_update_password_require_current_password?: boolean | null;
    /** Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes). */
    security_refresh_token_reuse_interval?: number | null;
    mailer_otp_exp?: number;
    mailer_otp_length?: number | null;
    sms_autoconfirm?: boolean | null;
    sms_max_frequency?: number | null;
    sms_otp_exp?: number | null;
    sms_otp_length?: number;
    sms_provider?: "messagebird" | "textlocal" | "twilio" | "twilio_verify" | "vonage" | null | null;
    sms_messagebird_access_key?: string | null;
    sms_messagebird_originator?: string | null;
    sms_test_otp?: string | null;
    sms_test_otp_valid_until?: string | null;
    sms_textlocal_api_key?: string | null;
    sms_textlocal_sender?: string | null;
    sms_twilio_account_sid?: string | null;
    sms_twilio_auth_token?: string | null;
    sms_twilio_content_sid?: string | null;
    sms_twilio_message_service_sid?: string | null;
    sms_twilio_verify_account_sid?: string | null;
    sms_twilio_verify_auth_token?: string | null;
    sms_twilio_verify_message_service_sid?: string | null;
    sms_vonage_api_key?: string | null;
    sms_vonage_api_secret?: string | null;
    sms_vonage_from?: string | null;
    sms_template?: string | null;
    hook_mfa_verification_attempt_enabled?: boolean | null;
    hook_mfa_verification_attempt_uri?: string | null;
    hook_mfa_verification_attempt_secrets?: string | null;
    hook_password_verification_attempt_enabled?: boolean | null;
    hook_password_verification_attempt_uri?: string | null;
    hook_password_verification_attempt_secrets?: string | null;
    hook_custom_access_token_enabled?: boolean | null;
    hook_custom_access_token_uri?: string | null;
    hook_custom_access_token_secrets?: string | null;
    hook_send_sms_enabled?: boolean | null;
    hook_send_sms_uri?: string | null;
    hook_send_sms_secrets?: string | null;
    hook_send_email_enabled?: boolean | null;
    hook_send_email_uri?: string | null;
    hook_send_email_secrets?: string | null;
    hook_before_user_created_enabled?: boolean | null;
    hook_before_user_created_uri?: string | null;
    hook_before_user_created_secrets?: string | null;
    hook_after_user_created_enabled?: boolean | null;
    hook_after_user_created_uri?: string | null;
    hook_after_user_created_secrets?: string | null;
    external_apple_enabled?: boolean | null;
    external_apple_client_id?: string | null;
    external_apple_email_optional?: boolean | null;
    external_apple_secret?: string | null;
    external_apple_additional_client_ids?: string | null;
    external_azure_enabled?: boolean | null;
    external_azure_client_id?: string | null;
    external_azure_email_optional?: boolean | null;
    external_azure_secret?: string | null;
    external_azure_url?: string | null;
    external_bitbucket_enabled?: boolean | null;
    external_bitbucket_client_id?: string | null;
    external_bitbucket_email_optional?: boolean | null;
    external_bitbucket_secret?: string | null;
    external_discord_enabled?: boolean | null;
    external_discord_client_id?: string | null;
    external_discord_email_optional?: boolean | null;
    external_discord_secret?: string | null;
    external_facebook_enabled?: boolean | null;
    external_facebook_client_id?: string | null;
    external_facebook_email_optional?: boolean | null;
    external_facebook_secret?: string | null;
    external_figma_enabled?: boolean | null;
    external_figma_client_id?: string | null;
    external_figma_email_optional?: boolean | null;
    external_figma_secret?: string | null;
    external_github_enabled?: boolean | null;
    external_github_client_id?: string | null;
    external_github_email_optional?: boolean | null;
    external_github_secret?: string | null;
    external_gitlab_enabled?: boolean | null;
    external_gitlab_client_id?: string | null;
    external_gitlab_email_optional?: boolean | null;
    external_gitlab_secret?: string | null;
    external_gitlab_url?: string | null;
    external_google_enabled?: boolean | null;
    external_google_client_id?: string | null;
    external_google_email_optional?: boolean | null;
    external_google_secret?: string | null;
    external_google_additional_client_ids?: string | null;
    external_google_skip_nonce_check?: boolean | null;
    external_kakao_enabled?: boolean | null;
    external_kakao_client_id?: string | null;
    external_kakao_email_optional?: boolean | null;
    external_kakao_secret?: string | null;
    external_keycloak_enabled?: boolean | null;
    external_keycloak_client_id?: string | null;
    external_keycloak_email_optional?: boolean | null;
    external_keycloak_secret?: string | null;
    external_keycloak_url?: string | null;
    external_linkedin_oidc_enabled?: boolean | null;
    external_linkedin_oidc_client_id?: string | null;
    external_linkedin_oidc_email_optional?: boolean | null;
    external_linkedin_oidc_secret?: string | null;
    external_slack_oidc_enabled?: boolean | null;
    external_slack_oidc_client_id?: string | null;
    external_slack_oidc_email_optional?: boolean | null;
    external_slack_oidc_secret?: string | null;
    external_notion_enabled?: boolean | null;
    external_notion_client_id?: string | null;
    external_notion_email_optional?: boolean | null;
    external_notion_secret?: string | null;
    external_slack_enabled?: boolean | null;
    external_slack_client_id?: string | null;
    external_slack_email_optional?: boolean | null;
    external_slack_secret?: string | null;
    external_spotify_enabled?: boolean | null;
    external_spotify_client_id?: string | null;
    external_spotify_email_optional?: boolean | null;
    external_spotify_secret?: string | null;
    external_twitch_enabled?: boolean | null;
    external_twitch_client_id?: string | null;
    external_twitch_email_optional?: boolean | null;
    external_twitch_secret?: string | null;
    external_twitter_enabled?: boolean | null;
    external_twitter_client_id?: string | null;
    external_twitter_email_optional?: boolean | null;
    external_twitter_secret?: string | null;
    external_x_enabled?: boolean | null;
    external_x_client_id?: string | null;
    external_x_email_optional?: boolean | null;
    external_x_secret?: string | null;
    external_workos_enabled?: boolean | null;
    external_workos_client_id?: string | null;
    external_workos_secret?: string | null;
    external_workos_url?: string | null;
    external_web3_solana_enabled?: boolean | null;
    external_web3_ethereum_enabled?: boolean | null;
    external_zoom_enabled?: boolean | null;
    external_zoom_client_id?: string | null;
    external_zoom_email_optional?: boolean | null;
    external_zoom_secret?: string | null;
    db_max_pool_size?: number | null;
    db_max_pool_size_unit?: "connections" | "percent" | null | null;
    api_max_request_duration?: number | null;
    mfa_totp_enroll_enabled?: boolean | null;
    mfa_totp_verify_enabled?: boolean | null;
    mfa_web_authn_enroll_enabled?: boolean | null;
    mfa_web_authn_verify_enabled?: boolean | null;
    passkey_enabled?: boolean;
    webauthn_rp_display_name?: string | null;
    webauthn_rp_id?: string | null;
    webauthn_rp_origins?: string | null;
    mfa_phone_enroll_enabled?: boolean | null;
    mfa_phone_verify_enabled?: boolean | null;
    mfa_phone_max_frequency?: number | null;
    mfa_phone_otp_length?: number | null;
    mfa_phone_template?: string | null;
    nimbus_oauth_client_id?: string | null;
    nimbus_oauth_client_secret?: string | null;
    oauth_server_enabled?: boolean | null;
    oauth_server_allow_dynamic_registration?: boolean | null;
    oauth_server_authorization_path?: string | null;
    custom_oauth_enabled?: boolean;
    /** Project ref */
    ref: string;
  }) => Promise<AuthConfigResponseOutput>;

  /**
   * Lists all third-party auth integrations
   */
  listProjectTpaIntegrations: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<(ThirdPartyAuthOutput)[]>;

  /**
   * Creates a new third-party auth integration
   */
  createProjectTpaIntegration: (input: {
    oidc_issuer_url?: string;
    jwks_url?: string;
    /** Deprecated: has no effect. Signing keys are only resolved from `jwks_url` or `oidc_issuer_url`. */
    custom_jwks?: unknown;
    /** Project ref */
    ref: string;
  }) => Promise<ThirdPartyAuthOutput>;

  /**
   * Get a third-party integration
   */
  getProjectTpaIntegration: (input: {
    /** Project ref */
    ref: string;
    tpa_id: string;
  }) => Promise<ThirdPartyAuthOutput>;

  /**
   * Removes a third-party auth integration
   */
  deleteProjectTpaIntegration: (input: {
    /** Project ref */
    ref: string;
    tpa_id: string;
  }) => Promise<ThirdPartyAuthOutput>;

  /**
   * Pauses the given project
   */
  pauseAProject: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Restarts the given project
   */
  restartAProject: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Lists available restore versions for the given project
   */
  listAvailableRestoreVersions: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<GetProjectAvailableRestoreVersionsResponseOutput>;

  /**
   * Restores the given project
   */
  restoreAProject: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Cancels the given project restoration
   */
  cancelAProjectRestoration: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * List applied migration versions
   */
  listMigrationHistory: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<V1ListMigrationsResponseOutput>;

  /**
   * Apply a database migration
   */
  applyAMigration: (input: {
    query: string;
    name?: string;
    rollback?: string;
    /** Project ref */
    ref: string;
    /** A unique key to ensure the same migration is tracked only once. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<undefined>;

  /**
   * Upsert a database migration without applying
   */
  upsertAMigration: (input: {
    query: string;
    name?: string;
    rollback?: string;
    /** Project ref */
    ref: string;
    /** A unique key to ensure the same migration is tracked only once. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<undefined>;

  /**
   * Rollback database migrations and remove them from history table
   */
  rollbackMigrations: (input: {
    /** Project ref */
    ref: string;
    /** Rollback migrations greater or equal to this version */
    gte: string;
  }) => Promise<undefined>;

  /**
   * Fetch an existing entry from migration history
   */
  getAMigration: (input: {
    /** Project ref */
    ref: string;
    version: string;
  }) => Promise<V1GetMigrationResponseOutput>;

  /**
   * Patch an existing entry in migration history
   */
  patchAMigration: (input: {
    name?: string;
    rollback?: string;
    /** Project ref */
    ref: string;
    version: string;
  }) => Promise<undefined>;

  /**
   * This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.  This endpoint is currently in its **Beta** stage.
   */
  runAQuery: (input: {
    query: string;
    parameters?: (unknown)[];
    read_only?: boolean;
    /** Disable statement timeout for the query. Role-based or global timeout          still apply https://supabase.com/docs/guides/database/postgres/timeouts */
    disable_statement_timeout?: boolean;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * All entity references must be schema qualified.  This endpoint is currently in its **Beta** stage.
   */
  readOnlyQuery: (input: {
    query: string;
    parameters?: (unknown)[];
    /** Disable statement timeout for the query. Role-based or global timeout          still apply https://supabase.com/docs/guides/database/postgres/timeouts */
    disable_statement_timeout?: boolean;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.
   */
  getDatabaseMetadata: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<GetProjectDbMetadataResponseOutput>;

  /**
   * Returns all functions you've previously added to the specified project.
   */
  listAllFunctions: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<(FunctionResponseOutput)[]>;

  /**
   * Bulk update functions. It will create a new function or replace existing. The operation is idempotent. NOTE: You will need to manually bump the version.
   */
  bulkUpdateFunctions: (input: {
    body: BulkUpdateFunctionBody;
    /** Project ref */
    ref: string;
  }) => Promise<BulkUpdateFunctionResponseOutput>;

  /**
   * Deletes all Edge Functions from a project
   */
  deleteAllFunctions: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * A new endpoint to deploy functions. It will create if function does not exist.
   */
  deployAFunction: (input: {
    file: (string)[];
    metadata: { entrypoint_path: string; import_map_path?: string; static_patterns?: (string)[]; verify_jwt?: boolean; name?: string };
    /** Project ref */
    ref: string;
    slug?: string;
    bundleOnly?: string;
    /** forces bundle generation regardless of source changes  Truthy values: `true`, `1`, `yes`, `on`, `y`, `enabled`  Falsy values: `false`, `0`, `no`, `off`, `n`, `disabled` */
    forceBundle?: string;
  }) => Promise<DeployFunctionResponseOutput>;

  /**
   * Retrieves a function with the specified slug and project.
   */
  getAFunction: (input: {
    /** Project ref */
    ref: string;
    /** Function slug */
    function_slug: string;
  }) => Promise<FunctionSlugResponseOutput>;

  /**
   * Updates a function with the specified slug and project.
   */
  updateAFunction: (input: {
    name?: string;
    body?: string;
    verify_jwt?: boolean;
    /** Project ref */
    ref: string;
    /** Function slug */
    function_slug: string;
    slug?: string;
    queryName?: string;
    queryVerifyJwt?: string;
    import_map?: string;
    entrypoint_path?: string;
    import_map_path?: string;
    source_sha256?: string;
    ezbr_sha256?: string;
  }, options?: { query?: { name?: string; verify_jwt?: string } }) => Promise<FunctionSlugResponseOutput>;

  /**
   * Deletes a function with the specified slug from the specified project.
   */
  deleteAFunction: (input: {
    /** Project ref */
    ref: string;
    /** Function slug */
    function_slug: string;
  }) => Promise<undefined>;

  /**
   * Retrieves a function body for the specified slug and project.
   */
  getAFunctionBody: (input: {
    /** Project ref */
    ref: string;
    /** Function slug */
    function_slug: string;
  }) => Promise<StreamableFile>;

  /**
   * Lists all buckets
   */
  listAllBuckets: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<(V1StorageBucketResponseOutput)[]>;

  /**
   * Lists all SSO providers
   */
  listAllSsoProvider: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<ListProvidersResponseOutput>;

  /**
   * Creates a new SSO provider
   */
  createASsoProvider: (input: {
    /** What type of provider will be created */
    type: "saml";
    metadata_xml?: string;
    metadata_url?: string;
    domains?: (string)[];
    attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } };
    name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent";
    /** When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created. */
    dedicated_scope?: boolean;
    /** Project ref */
    ref: string;
  }) => Promise<CreateProviderResponseOutput>;

  /**
   * Gets a SSO provider by its UUID
   */
  getASsoProvider: (input: {
    /** Project ref */
    ref: string;
    provider_id: string;
  }) => Promise<GetProviderResponseOutput>;

  /**
   * Updates a SSO provider by its UUID
   */
  updateASsoProvider: (input: {
    metadata_xml?: string;
    metadata_url?: string;
    domains?: (string)[];
    attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } };
    name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent";
    /** Project ref */
    ref: string;
    provider_id: string;
  }) => Promise<UpdateProviderResponseOutput>;

  /**
   * Removes a SSO provider by its UUID
   */
  deleteASsoProvider: (input: {
    /** Project ref */
    ref: string;
    provider_id: string;
  }) => Promise<DeleteProviderResponseOutput>;

  /**
   * Lists all backups
   */
  listAllBackups: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<V1BackupsResponseOutput>;

  /**
   * Restores a PITR backup for a database
   */
  restorePitrBackup: (input: {
    recovery_time_target_unix: number;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Get restore points for project
   */
  getRestorePoint: (input: {
    /** Project ref */
    ref: string;
    name?: string;
  }) => Promise<V1RestorePointResponse>;

  /**
   * Initiates a creation of a restore point for a database
   */
  createRestorePoint: (input: {
    name: string;
    /** Project ref */
    ref: string;
  }) => Promise<V1RestorePointResponse>;

  /**
   * Restores a physical backup for a database
   */
  restorePhysicalBackup: (input: {
    id: number;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * Gets the backup schedule for a project
   */
  getBackupSchedule: (input: {
    /** Project ref */
    ref: string;
  }) => Promise<V1BackupScheduleResponseOutput>;

  /**
   * Sets the time at which the daily backup runs. The change takes effect on the next backup window that includes the new time. If the new time has already passed for today, the first backup at the new time will occur the following day. It can only be updated 3 times per 24 hours.
   */
  updateBackupSchedule: (input: {
    /** Time of day to schedule daily backups, in UTC. Format: HH:MM:SS. */
    schedule_for: string;
    /** Project ref */
    ref: string;
  }) => Promise<V1BackupScheduleResponseOutput>;

  /**
   * Initiates an undo to a given restore point
   */
  undo: (input: {
    name: string;
    /** Project ref */
    ref: string;
  }) => Promise<undefined>;

  /**
   * List members of an organization
   */
  listOrganizationMembers: (input: {
    /** Organization slug */
    slug: string;
  }) => Promise<(V1OrganizationMemberResponseOutput)[]>;

  /**
   * Gets information about the organization
   */
  getAnOrganization: (input: {
    /** Organization slug */
    slug: string;
  }) => Promise<V1OrganizationSlugResponseOutput>;
};

export * from "./schemas.js";
