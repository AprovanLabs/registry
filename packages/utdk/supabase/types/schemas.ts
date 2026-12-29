export type BranchDetailResponseOutput = {
  ref: string;
  /** Region of the branch database. */
  region: string;
  postgres_version: string;
  postgres_engine: string;
  release_channel: string;
  status: "INACTIVE" | "ACTIVE_HEALTHY" | "ACTIVE_UNHEALTHY" | "COMING_UP" | "UNKNOWN" | "GOING_DOWN" | "INIT_FAILED" | "REMOVED" | "RESTORING" | "UPGRADING" | "PAUSING" | "RESTORE_FAILED" | "RESTARTING" | "PAUSE_FAILED" | "RESIZING" | "PROMOTING" | "RIGHTSIZING";
  db_host: string;
  db_port: number;
  db_user?: string;
  db_pass?: string;
  jwt_secret?: string;
};

export type UpdateBranchBody = {
  branch_name?: string;
  git_branch?: string;
  /** This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead. */
  reset_on_push?: boolean;
  persistent?: boolean;
  status?: "CREATING_PROJECT" | "RUNNING_MIGRATIONS" | "MIGRATIONS_PASSED" | "MIGRATIONS_FAILED" | "FUNCTIONS_DEPLOYED" | "FUNCTIONS_FAILED";
  request_review?: boolean;
  /** HTTP endpoint to receive branch status updates. */
  notify_url?: string;
};

export type BranchResponseOutput = {
  id: string;
  name: string;
  project_ref: string;
  parent_project_ref: string;
  /** Region of the branch database. */
  region: string;
  is_default: boolean;
  git_branch?: string;
  pr_number?: number;
  /** This field is deprecated and will not be populated. */
  latest_check_run_id?: number;
  persistent: boolean;
  /** This field is deprecated. List action runs to get branch status instead. */
  status: "CREATING_PROJECT" | "RUNNING_MIGRATIONS" | "MIGRATIONS_PASSED" | "MIGRATIONS_FAILED" | "FUNCTIONS_DEPLOYED" | "FUNCTIONS_FAILED";
  created_at: string;
  updated_at: string;
  review_requested_at?: string;
  with_data: boolean;
  notify_url?: string;
  deletion_scheduled_at?: string;
  preview_project_status?: "INACTIVE" | "ACTIVE_HEALTHY" | "ACTIVE_UNHEALTHY" | "COMING_UP" | "UNKNOWN" | "GOING_DOWN" | "INIT_FAILED" | "REMOVED" | "RESTORING" | "UPGRADING" | "PAUSING" | "RESTORE_FAILED" | "RESTARTING" | "PAUSE_FAILED" | "RESIZING" | "PROMOTING" | "RIGHTSIZING";
};

export type BranchDeleteResponseOutput = {
  message: "ok";
};

export type V1ProjectWithDatabaseResponseOutput = {
  /** Deprecated: Use `ref` instead. */
  id: string;
  /** Project ref */
  ref: string;
  /** Deprecated: Use `organization_slug` instead. */
  organization_id: string;
  /** Organization slug */
  organization_slug: string;
  /** Name of your project */
  name: string;
  /** Region of your project */
  region: string;
  /** Creation timestamp */
  created_at: string;
  status: "INACTIVE" | "ACTIVE_HEALTHY" | "ACTIVE_UNHEALTHY" | "COMING_UP" | "UNKNOWN" | "GOING_DOWN" | "INIT_FAILED" | "REMOVED" | "RESTORING" | "UPGRADING" | "PAUSING" | "RESTORE_FAILED" | "RESTARTING" | "PAUSE_FAILED" | "RESIZING" | "PROMOTING" | "RIGHTSIZING";
  database: { host: string; version: string; postgres_engine: string; release_channel: string };
};

export type V1CreateProjectBody = {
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
};

export type V1ProjectResponseOutput = {
  /** Deprecated: Use `ref` instead. */
  id: string;
  /** Project ref */
  ref: string;
  /** Deprecated: Use `organization_slug` instead. */
  organization_id: string;
  /** Organization slug */
  organization_slug: string;
  /** Name of your project */
  name: string;
  /** Region of your project */
  region: string;
  /** Creation timestamp */
  created_at: string;
  status: "INACTIVE" | "ACTIVE_HEALTHY" | "ACTIVE_UNHEALTHY" | "COMING_UP" | "UNKNOWN" | "GOING_DOWN" | "INIT_FAILED" | "REMOVED" | "RESTORING" | "UPGRADING" | "PAUSING" | "RESTORE_FAILED" | "RESTARTING" | "PAUSE_FAILED" | "RESIZING" | "PROMOTING" | "RIGHTSIZING";
};

export type RegionsInfoV1Output = {
  recommendations: { smartGroup: { name: string; code: "americas" | "emea" | "apac"; type: "smartGroup" }; specific: ({ name: string; code: "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ap-southeast-1" | "ap-northeast-1" | "ap-northeast-2" | "ap-east-1" | "ap-southeast-2" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-central-1" | "eu-central-2" | "ca-central-1" | "ap-south-1" | "sa-east-1"; type: "specific"; provider: "AWS" | "AWS_K8S" | "AWS_NIMBUS" | "AWS_SPARK"; status?: "capacity" | "other" })[] };
  all: { smartGroup: ({ name: string; code: "americas" | "emea" | "apac"; type: "smartGroup" })[]; specific: ({ name: string; code: "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ap-southeast-1" | "ap-northeast-1" | "ap-northeast-2" | "ap-east-1" | "ap-southeast-2" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-central-1" | "eu-central-2" | "ca-central-1" | "ap-south-1" | "sa-east-1"; type: "specific"; provider: "AWS" | "AWS_K8S" | "AWS_NIMBUS" | "AWS_SPARK"; status?: "capacity" | "other" })[] };
};

export type OrganizationResponseV1Output = {
  /** Deprecated: Use `slug` instead. */
  id: string;
  /** Organization slug */
  slug: string;
  name: string;
};

export type CreateOrganizationV1 = {
  name: string;
};

export type SnippetListOutput = {
  data: ({ id: string; inserted_at: string; updated_at: string; type: "sql"; visibility: "user" | "project" | "org" | "public"; name: string; description: string | null; project: { id: number; name: string }; owner: { id: number; username: string }; updated_by: { id: number; username: string }; favorite: boolean })[];
  cursor?: string;
};

export type SnippetResponseOutput = {
  id: string;
  inserted_at: string;
  updated_at: string;
  type: "sql";
  visibility: "user" | "project" | "org" | "public";
  name: string;
  description: string | null;
  project: { id: number; name: string };
  owner: { id: number; username: string };
  updated_by: { id: number; username: string };
  favorite: boolean;
  content: { favorite?: boolean; schema_version?: string; sql: string };
};

export type V1ProfileResponseOutput = {
  gotrue_id: string;
  primary_email: string | null;
  username: string;
};

export type CreateBranchBody = {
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
};

export type PostgrestConfigWithJwtSecretResponseOutput = {
  db_schema: string;
  max_rows: number;
  db_extra_search_path: string;
  /** If `null`, the value is automatically configured based on compute size. */
  db_pool: number | null;
  /** If `null`, the value is automatically configured to 10. */
  db_pool_acquisition_timeout: number | null;
  /** If `null`, the value is automatically configured to 1800. */
  db_pool_max_lifetime: number | null;
  /** If `null`, the value is automatically configured to 30. */
  db_pool_max_idletime: number | null;
  jwt_secret?: string;
};

export type V1UpdatePostgrestConfigBody = {
  db_extra_search_path?: string;
  db_schema?: string;
  max_rows?: number;
  db_pool?: number;
  db_pool_acquisition_timeout?: number;
  db_pool_max_lifetime?: number;
  db_pool_max_idletime?: number;
};

export type V1PostgrestConfigResponseOutput = {
  db_schema: string;
  max_rows: number;
  db_extra_search_path: string;
  /** If `null`, the value is automatically configured based on compute size. */
  db_pool: number | null;
  /** If `null`, the value is automatically configured to 10. */
  db_pool_acquisition_timeout: number | null;
  /** If `null`, the value is automatically configured to 1800. */
  db_pool_max_lifetime: number | null;
  /** If `null`, the value is automatically configured to 30. */
  db_pool_max_idletime: number | null;
};

export type V1ProjectRefResponseOutput = {
  id: number;
  ref: string;
  name: string;
};

export type V1UpdateProjectBody = {
  name: string;
};

export type SecretResponseOutput = {
  name: string;
  value: string;
  updated_at?: string;
};

export type CreateSecretBody = ({ name: string; value: string })[];

export type DeleteSecretsBody = (string)[];

export type TypescriptResponseOutput = {
  types: string;
};

export type ReadOnlyStatusResponseOutput = {
  enabled: boolean;
  override_enabled: boolean;
  override_active_until: string;
};

export type V1ServiceHealthResponseOutput = {
  name: "auth" | "db" | "db_postgres_user" | "pooler" | "realtime" | "rest" | "storage" | "pg_bouncer";
  /** Deprecated. Use `status` instead. */
  healthy: boolean;
  status: "COMING_UP" | "ACTIVE_HEALTHY" | "UNHEALTHY";
  info?: { name: "GoTrue"; version: string; description: string } | { healthy: boolean; db_connected: boolean; replication_connected: boolean; connected_cluster: number } | { db_schema: string };
  error?: string;
};

export type SigningKeyResponseOutput = {
  id: string;
  algorithm: "EdDSA" | "ES256" | "RS256" | "HS256";
  status: "in_use" | "previously_used" | "revoked" | "standby";
  public_jwk: unknown;
  created_at: string;
  updated_at: string;
};

export type CreateSigningKeyBody = {
  algorithm: "EdDSA" | "ES256" | "RS256" | "HS256";
  status?: "in_use" | "standby";
  private_jwk?: { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "RSA"; alg?: "RS256"; n: string; e: "AQAB"; d: string; p: string; q: string; dp: string; dq: string; qi: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "EC"; alg?: "ES256"; crv: "P-256"; x: string; y: string; d: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "OKP"; alg?: "EdDSA"; crv: "Ed25519"; x: string; d: string } | { kid?: string; use?: "sig"; key_ops?: ("sign" | "verify")[]; ext?: true; kty: "oct"; alg?: "HS256"; k: string };
};

export type SigningKeysResponseOutput = {
  keys: ({ id: string; algorithm: "EdDSA" | "ES256" | "RS256" | "HS256"; status: "in_use" | "previously_used" | "revoked" | "standby"; public_jwk: unknown; created_at: string; updated_at: string })[];
};

export type UpdateSigningKeyBody = {
  status: "in_use" | "previously_used" | "revoked" | "standby";
};

export type AuthConfigResponseOutput = {
  api_max_request_duration: number | null;
  db_max_pool_size: number | null;
  db_max_pool_size_unit: "connections" | "percent" | null | null;
  disable_signup: boolean | null;
  external_anonymous_users_enabled: boolean | null;
  external_apple_additional_client_ids: string | null;
  external_apple_client_id: string | null;
  external_apple_email_optional: boolean | null;
  external_apple_enabled: boolean | null;
  external_apple_secret: string | null;
  external_azure_client_id: string | null;
  external_azure_email_optional: boolean | null;
  external_azure_enabled: boolean | null;
  external_azure_secret: string | null;
  external_azure_url: string | null;
  external_bitbucket_client_id: string | null;
  external_bitbucket_email_optional: boolean | null;
  external_bitbucket_enabled: boolean | null;
  external_bitbucket_secret: string | null;
  external_discord_client_id: string | null;
  external_discord_email_optional: boolean | null;
  external_discord_enabled: boolean | null;
  external_discord_secret: string | null;
  external_email_enabled: boolean | null;
  external_facebook_client_id: string | null;
  external_facebook_email_optional: boolean | null;
  external_facebook_enabled: boolean | null;
  external_facebook_secret: string | null;
  external_figma_client_id: string | null;
  external_figma_email_optional: boolean | null;
  external_figma_enabled: boolean | null;
  external_figma_secret: string | null;
  external_github_client_id: string | null;
  external_github_email_optional: boolean | null;
  external_github_enabled: boolean | null;
  external_github_secret: string | null;
  external_gitlab_client_id: string | null;
  external_gitlab_email_optional: boolean | null;
  external_gitlab_enabled: boolean | null;
  external_gitlab_secret: string | null;
  external_gitlab_url: string | null;
  external_google_additional_client_ids: string | null;
  external_google_client_id: string | null;
  external_google_email_optional: boolean | null;
  external_google_enabled: boolean | null;
  external_google_secret: string | null;
  external_google_skip_nonce_check: boolean | null;
  external_kakao_client_id: string | null;
  external_kakao_email_optional: boolean | null;
  external_kakao_enabled: boolean | null;
  external_kakao_secret: string | null;
  external_keycloak_client_id: string | null;
  external_keycloak_email_optional: boolean | null;
  external_keycloak_enabled: boolean | null;
  external_keycloak_secret: string | null;
  external_keycloak_url: string | null;
  external_linkedin_oidc_client_id: string | null;
  external_linkedin_oidc_email_optional: boolean | null;
  external_linkedin_oidc_enabled: boolean | null;
  external_linkedin_oidc_secret: string | null;
  external_slack_oidc_client_id: string | null;
  external_slack_oidc_email_optional: boolean | null;
  external_slack_oidc_enabled: boolean | null;
  external_slack_oidc_secret: string | null;
  external_notion_client_id: string | null;
  external_notion_email_optional: boolean | null;
  external_notion_enabled: boolean | null;
  external_notion_secret: string | null;
  external_phone_enabled: boolean | null;
  external_slack_client_id: string | null;
  external_slack_email_optional: boolean | null;
  external_slack_enabled: boolean | null;
  external_slack_secret: string | null;
  external_spotify_client_id: string | null;
  external_spotify_email_optional: boolean | null;
  external_spotify_enabled: boolean | null;
  external_spotify_secret: string | null;
  external_twitch_client_id: string | null;
  external_twitch_email_optional: boolean | null;
  external_twitch_enabled: boolean | null;
  external_twitch_secret: string | null;
  external_twitter_client_id: string | null;
  external_twitter_email_optional: boolean | null;
  external_twitter_enabled: boolean | null;
  external_twitter_secret: string | null;
  external_x_client_id: string | null;
  external_x_email_optional: boolean | null;
  external_x_enabled: boolean | null;
  external_x_secret: string | null;
  external_workos_client_id: string | null;
  external_workos_enabled: boolean | null;
  external_workos_secret: string | null;
  external_workos_url: string | null;
  external_web3_solana_enabled: boolean | null;
  external_web3_ethereum_enabled: boolean | null;
  external_zoom_client_id: string | null;
  external_zoom_email_optional: boolean | null;
  external_zoom_enabled: boolean | null;
  external_zoom_secret: string | null;
  hook_custom_access_token_enabled: boolean | null;
  hook_custom_access_token_uri: string | null;
  hook_custom_access_token_secrets: string | null;
  hook_mfa_verification_attempt_enabled: boolean | null;
  hook_mfa_verification_attempt_uri: string | null;
  hook_mfa_verification_attempt_secrets: string | null;
  hook_password_verification_attempt_enabled: boolean | null;
  hook_password_verification_attempt_uri: string | null;
  hook_password_verification_attempt_secrets: string | null;
  hook_send_sms_enabled: boolean | null;
  hook_send_sms_uri: string | null;
  hook_send_sms_secrets: string | null;
  hook_send_email_enabled: boolean | null;
  hook_send_email_uri: string | null;
  hook_send_email_secrets: string | null;
  hook_before_user_created_enabled: boolean | null;
  hook_before_user_created_uri: string | null;
  hook_before_user_created_secrets: string | null;
  hook_after_user_created_enabled: boolean | null;
  hook_after_user_created_uri: string | null;
  hook_after_user_created_secrets: string | null;
  jwt_exp: number | null;
  mailer_allow_unverified_email_sign_ins: boolean | null;
  mailer_autoconfirm: boolean | null;
  mailer_otp_exp: number;
  mailer_otp_length: number | null;
  mailer_secure_email_change_enabled: boolean | null;
  mailer_subjects_confirmation: string | null;
  mailer_subjects_email_change: string | null;
  mailer_subjects_invite: string | null;
  mailer_subjects_magic_link: string | null;
  mailer_subjects_reauthentication: string | null;
  mailer_subjects_recovery: string | null;
  mailer_subjects_password_changed_notification: string | null;
  mailer_subjects_email_changed_notification: string | null;
  mailer_subjects_phone_changed_notification: string | null;
  mailer_subjects_mfa_factor_enrolled_notification: string | null;
  mailer_subjects_mfa_factor_unenrolled_notification: string | null;
  mailer_subjects_identity_linked_notification: string | null;
  mailer_subjects_identity_unlinked_notification: string | null;
  mailer_templates_confirmation_content: string | null;
  mailer_templates_email_change_content: string | null;
  mailer_templates_invite_content: string | null;
  mailer_templates_magic_link_content: string | null;
  mailer_templates_reauthentication_content: string | null;
  mailer_templates_recovery_content: string | null;
  mailer_templates_password_changed_notification_content: string | null;
  mailer_templates_email_changed_notification_content: string | null;
  mailer_templates_phone_changed_notification_content: string | null;
  mailer_templates_mfa_factor_enrolled_notification_content: string | null;
  mailer_templates_mfa_factor_unenrolled_notification_content: string | null;
  mailer_templates_identity_linked_notification_content: string | null;
  mailer_templates_identity_unlinked_notification_content: string | null;
  mailer_notifications_password_changed_enabled: boolean | null;
  mailer_notifications_email_changed_enabled: boolean | null;
  mailer_notifications_phone_changed_enabled: boolean | null;
  mailer_notifications_mfa_factor_enrolled_enabled: boolean | null;
  mailer_notifications_mfa_factor_unenrolled_enabled: boolean | null;
  mailer_notifications_identity_linked_enabled: boolean | null;
  mailer_notifications_identity_unlinked_enabled: boolean | null;
  mfa_max_enrolled_factors: number | null;
  mfa_totp_enroll_enabled: boolean | null;
  mfa_totp_verify_enabled: boolean | null;
  mfa_phone_enroll_enabled: boolean | null;
  mfa_phone_verify_enabled: boolean | null;
  mfa_web_authn_enroll_enabled: boolean | null;
  mfa_web_authn_verify_enabled: boolean | null;
  passkey_enabled: boolean;
  webauthn_rp_display_name: string | null;
  webauthn_rp_id: string | null;
  webauthn_rp_origins: string | null;
  mfa_phone_otp_length: number;
  mfa_phone_template: string | null;
  mfa_phone_max_frequency: number | null;
  nimbus_oauth_client_id: string | null;
  nimbus_oauth_email_optional: boolean | null;
  nimbus_oauth_client_secret: string | null;
  password_hibp_enabled: boolean | null;
  password_min_length: number | null;
  password_required_characters: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789" | "abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789" | "abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};'\\\\:\"|<>?,./`~" | "" | null | null;
  rate_limit_anonymous_users: number | null;
  rate_limit_email_sent: number | null;
  rate_limit_sms_sent: number | null;
  rate_limit_token_refresh: number | null;
  rate_limit_verify: number | null;
  rate_limit_otp: number | null;
  rate_limit_web3: number | null;
  refresh_token_rotation_enabled: boolean | null;
  saml_enabled: boolean | null;
  saml_external_url: string | null;
  saml_allow_encrypted_assertions: boolean | null;
  security_sb_forwarded_for_enabled: boolean | null;
  external_email_magic_link_disabled: boolean | null;
  security_captcha_enabled: boolean | null;
  security_captcha_provider: "turnstile" | "hcaptcha" | null | null;
  security_captcha_secret: string | null;
  security_manual_linking_enabled: boolean | null;
  security_refresh_token_reuse_interval: number | null;
  security_update_password_require_current_password: boolean | null;
  security_update_password_require_reauthentication: boolean | null;
  sessions_inactivity_timeout: number | null;
  sessions_single_per_user: boolean | null;
  sessions_tags: string | null;
  sessions_timebox: number | null;
  site_url: string | null;
  sms_autoconfirm: boolean | null;
  sms_max_frequency: number | null;
  sms_messagebird_access_key: string | null;
  sms_messagebird_originator: string | null;
  sms_otp_exp: number | null;
  sms_otp_length: number;
  sms_provider: "messagebird" | "textlocal" | "twilio" | "twilio_verify" | "vonage" | null | null;
  sms_template: string | null;
  sms_test_otp: string | null;
  sms_test_otp_valid_until: string | null;
  sms_textlocal_api_key: string | null;
  sms_textlocal_sender: string | null;
  sms_twilio_account_sid: string | null;
  sms_twilio_auth_token: string | null;
  sms_twilio_content_sid: string | null;
  sms_twilio_message_service_sid: string | null;
  sms_twilio_verify_account_sid: string | null;
  sms_twilio_verify_auth_token: string | null;
  sms_twilio_verify_message_service_sid: string | null;
  sms_vonage_api_key: string | null;
  sms_vonage_api_secret: string | null;
  sms_vonage_from: string | null;
  smtp_admin_email: string | null;
  smtp_host: string | null;
  smtp_max_frequency: number | null;
  smtp_pass: string | null;
  smtp_port: string | null;
  smtp_sender_name: string | null;
  smtp_user: string | null;
  uri_allow_list: string | null;
  oauth_server_enabled: boolean;
  oauth_server_allow_dynamic_registration: boolean;
  oauth_server_authorization_path: string | null;
  custom_oauth_enabled: boolean;
  custom_oauth_max_providers: number;
};

export type UpdateAuthConfigBody = {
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
};

export type CreateThirdPartyAuthBody = {
  oidc_issuer_url?: string;
  jwks_url?: string;
  /** Deprecated: has no effect. Signing keys are only resolved from `jwks_url` or `oidc_issuer_url`. */
  custom_jwks?: unknown;
};

export type ThirdPartyAuthOutput = {
  id: string;
  type: string;
  oidc_issuer_url?: string | null;
  jwks_url?: string | null;
  /** Deprecated: has no effect. Signing keys are only resolved from `jwks_url` or `oidc_issuer_url`. */
  custom_jwks?: unknown;
  resolved_jwks?: unknown;
  inserted_at: string;
  updated_at: string;
  resolved_at?: string | null;
};

export type GetProjectAvailableRestoreVersionsResponseOutput = {
  available_versions: ({ version: string; release_channel: "internal" | "alpha" | "beta" | "ga" | "withdrawn" | "preview"; postgres_engine: "13" | "14" | "15" | "17" | "17-oriole" })[];
};

export type V1ListMigrationsResponseOutput = ({ version: string; name?: string })[];

export type V1CreateMigrationBody = {
  query: string;
  name?: string;
  rollback?: string;
};

export type V1UpsertMigrationBody = {
  query: string;
  name?: string;
  rollback?: string;
};

export type V1GetMigrationResponseOutput = {
  version: string;
  name?: string;
  statements?: (string)[];
  rollback?: (string)[];
  created_by?: string;
  idempotency_key?: string;
};

export type V1PatchMigrationBody = {
  name?: string;
  rollback?: string;
};

export type V1RunQueryBody = {
  query: string;
  parameters?: (unknown)[];
  read_only?: boolean;
  /** Disable statement timeout for the query. Role-based or global timeout          still apply https://supabase.com/docs/guides/database/postgres/timeouts */
  disable_statement_timeout?: boolean;
};

export type V1ReadOnlyQueryBody = {
  query: string;
  parameters?: (unknown)[];
  /** Disable statement timeout for the query. Role-based or global timeout          still apply https://supabase.com/docs/guides/database/postgres/timeouts */
  disable_statement_timeout?: boolean;
};

export type GetProjectDbMetadataResponseOutput = {
  databases: ({ name: string; schemas: ({ name: string })[] })[];
};

export type FunctionResponseOutput = {
  id: string;
  slug: string;
  name: string;
  status: "ACTIVE" | "REMOVED" | "THROTTLED";
  version: number;
  created_at: number;
  updated_at: number;
  verify_jwt?: boolean;
  import_map?: boolean;
  entrypoint_path?: string;
  import_map_path?: string;
  ezbr_sha256?: string;
  source_sha256?: string;
};

export type BulkUpdateFunctionBody = ({ id: string; slug: string; name: string; status: "ACTIVE" | "REMOVED" | "THROTTLED"; version: number; created_at?: number; verify_jwt?: boolean; import_map?: boolean; entrypoint_path?: string; import_map_path?: string; ezbr_sha256?: string; source_sha256?: string })[];

export type BulkUpdateFunctionResponseOutput = {
  functions: ({ id: string; slug: string; name: string; status: "ACTIVE" | "REMOVED" | "THROTTLED"; version: number; created_at: number; updated_at: number; verify_jwt?: boolean; import_map?: boolean; entrypoint_path?: string; import_map_path?: string; ezbr_sha256?: string; source_sha256?: string })[];
};

export type FunctionDeployBody = {
  file: (string)[];
  metadata: { entrypoint_path: string; import_map_path?: string; static_patterns?: (string)[]; verify_jwt?: boolean; name?: string };
};

export type DeployFunctionResponseOutput = {
  id: string;
  slug: string;
  name: string;
  status: "ACTIVE" | "REMOVED" | "THROTTLED";
  version: number;
  created_at?: number;
  updated_at?: number;
  verify_jwt?: boolean;
  import_map?: boolean;
  entrypoint_path?: string;
  import_map_path?: string;
  ezbr_sha256?: string;
  source_sha256?: string;
};

export type FunctionSlugResponseOutput = {
  id: string;
  slug: string;
  name: string;
  status: "ACTIVE" | "REMOVED" | "THROTTLED";
  version: number;
  created_at: number;
  updated_at: number;
  verify_jwt?: boolean;
  import_map?: boolean;
  entrypoint_path?: string;
  import_map_path?: string;
  ezbr_sha256?: string;
  source_sha256?: string;
};

export type StreamableFile = { [key: string]: unknown };

export type V1UpdateFunctionBodyJson = {
  name?: string;
  body?: string;
  verify_jwt?: boolean;
};

/** Raw Brotli-compressed ESZIP binary file.  **Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`). - The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.  **Example** ```javascript import { readFile } from 'node:fs/promises'; import { brotliCompress } from 'node:zlib'; import { promisify } from 'node:util'; import { createHash } from 'node:crypto';  const compress = promisify(brotliCompress); const marker = Buffer.from('EZBR', 'ascii');  const file = await readFile('./function.eszip'); const compressed = await compress(file);  const payload = Buffer.concat([marker, compressed]);  const ezbr_sha256 = createHash('sha256')   .update(payload)   .digest('hex');  console.log(ezbr_sha256); ``` */
export type V1UpdateFunctionBodyEszip = string;

export type V1StorageBucketResponseOutput = {
  id: string;
  name: string;
  owner: string;
  created_at: string;
  updated_at: string;
  public: boolean;
};

export type CreateProviderBody = {
  /** What type of provider will be created */
  type: "saml";
  metadata_xml?: string;
  metadata_url?: string;
  domains?: (string)[];
  attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } };
  name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent";
  /** When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created. */
  dedicated_scope?: boolean;
};

export type CreateProviderResponseOutput = {
  id: string;
  domains?: ({ domain?: string; created_at?: string; updated_at?: string })[];
  created_at?: string;
  updated_at?: string;
  saml?: { entity_id: string; metadata_url?: string; metadata_xml?: string; attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } }; name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent"; dedicated_scope?: boolean | null };
};

export type ListProvidersResponseOutput = {
  items: ({ id: string; domains?: ({ domain?: string; created_at?: string; updated_at?: string })[]; created_at?: string; updated_at?: string; saml?: { entity_id: string; metadata_url?: string; metadata_xml?: string; attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } }; name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent"; dedicated_scope?: boolean | null } })[];
};

export type GetProviderResponseOutput = {
  id: string;
  domains?: ({ domain?: string; created_at?: string; updated_at?: string })[];
  created_at?: string;
  updated_at?: string;
  saml?: { entity_id: string; metadata_url?: string; metadata_xml?: string; attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } }; name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent"; dedicated_scope?: boolean | null };
};

export type UpdateProviderBody = {
  metadata_xml?: string;
  metadata_url?: string;
  domains?: (string)[];
  attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } };
  name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent";
};

export type UpdateProviderResponseOutput = {
  id: string;
  domains?: ({ domain?: string; created_at?: string; updated_at?: string })[];
  created_at?: string;
  updated_at?: string;
  saml?: { entity_id: string; metadata_url?: string; metadata_xml?: string; attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } }; name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent" };
};

export type DeleteProviderResponseOutput = {
  id: string;
  domains?: ({ domain?: string; created_at?: string; updated_at?: string })[];
  created_at?: string;
  updated_at?: string;
  saml?: { entity_id: string; metadata_url?: string; metadata_xml?: string; attribute_mapping?: { keys: { [key: string]: { name?: string; names?: (string)[]; array?: boolean; default?: { [key: string]: unknown } | number | string | boolean } | undefined } }; name_id_format?: "urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified" | "urn:oasis:names:tc:SAML:2.0:nameid-format:transient" | "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" | "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent"; dedicated_scope?: boolean | null };
};

export type V1BackupsResponseOutput = {
  region: string;
  walg_enabled: boolean;
  pitr_enabled: boolean;
  backups: ({ id: number; is_physical_backup: boolean; status: "COMPLETED" | "FAILED" | "PENDING" | "REMOVED" | "ARCHIVED" | "CANCELLED"; inserted_at: string })[];
  physical_backup_data: { earliest_physical_backup_date_unix?: number; latest_physical_backup_date_unix?: number };
};

export type V1RestorePitrBody = {
  recovery_time_target_unix: number;
};

export type V1RestorePointPostBody = {
  name: string;
};

export type V1RestorePointResponse = {
  name: string;
  status: "AVAILABLE" | "PENDING" | "REMOVED" | "FAILED";
  completed_on: string | null;
};

export type V1RestoreBackupBody = {
  id: number;
};

export type V1BackupScheduleResponseOutput = {
  /** Time of day to schedule daily backups, in UTC. Format: HH:MM:SS. */
  schedule_for: string;
  /** Timestamp of when the backup schedule was last updated. */
  updated_at: string;
};

export type V1UpdateBackupScheduleBody = {
  /** Time of day to schedule daily backups, in UTC. Format: HH:MM:SS. */
  schedule_for: string;
};

export type V1UndoBody = {
  name: string;
};

export type V1OrganizationMemberResponseOutput = {
  user_id: string;
  user_name: string;
  email?: string;
  role_name?: string;
  mfa_enabled: boolean;
  avatar_url: string | null;
};

export type V1OrganizationSlugResponseOutput = {
  id: string;
  name: string;
  plan?: "free" | "pro" | "team" | "enterprise" | "platform";
  opt_in_tags: ("AI_SQL_GENERATOR_OPT_IN" | "AI_DATA_GENERATOR_OPT_IN" | "AI_LOG_GENERATOR_OPT_IN")[];
  allowed_release_channels: ("internal" | "alpha" | "beta" | "ga" | "withdrawn" | "preview")[];
};
