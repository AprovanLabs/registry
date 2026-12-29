import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get-a-branch-config": {
    "accessPath": [
      "getABranchConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/branches/{branch_id_or_ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "branch_id_or_ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get database branch config",
    "parameterDescriptions": {
      "branch_id_or_ref": "Branch ref or deprecated branch ID"
    }
  },
  "update-a-branch-config": {
    "accessPath": [
      "updateABranchConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branch_name",
      "git_branch",
      "reset_on_push",
      "persistent",
      "status",
      "request_review",
      "notify_url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/branches/{branch_id_or_ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "branch_id_or_ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update database branch config",
    "parameterDescriptions": {
      "branch_id_or_ref": "Branch ref or deprecated branch ID"
    }
  },
  "delete-a-branch": {
    "accessPath": [
      "deleteABranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/branches/{branch_id_or_ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "branch_id_or_ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "force"
    ],
    "description": "Delete a database branch",
    "parameterDescriptions": {
      "branch_id_or_ref": "Branch ref or deprecated branch ID",
      "force": "If set to false, schedule deletion with 1-hour grace period (only when soft deletion is enabled)."
    }
  },
  "list-all-projects": {
    "accessPath": [
      "listAllProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all projects"
  },
  "create-a-project": {
    "accessPath": [
      "createAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "db_pass",
      "name",
      "organization_id",
      "organization_slug",
      "plan",
      "region",
      "region_selection",
      "kps_enabled",
      "desired_instance_size",
      "template_url",
      "release_channel",
      "postgres_engine",
      "high_availability",
      "db_sql",
      "auth_site_url",
      "data_api_exposed_schemas",
      "data_api_use_api_schema",
      "data_api_revoke_default_privileges",
      "github_installation_id",
      "github_repository_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a project"
  },
  "get-available-regions": {
    "accessPath": [
      "getAvailableRegions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/available-regions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_slug",
      "continent",
      "desired_instance_size"
    ],
    "description": "Gets the list of available regions that can be used for a new project",
    "parameterDescriptions": {
      "organization_slug": "Slug of your organization",
      "continent": "Continent code to determine regional recommendations: NA (North America), SA (South America), EU (Europe), AF (Africa), AS (Asia), OC (Oceania), AN (Antarctica)",
      "desired_instance_size": "Desired instance size. Omit this field to always default to the smallest possible size."
    }
  },
  "list-all-organizations": {
    "accessPath": [
      "listAllOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all organizations"
  },
  "create-an-organization": {
    "accessPath": [
      "createAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an organization"
  },
  "list-all-snippets": {
    "accessPath": [
      "listAllSnippets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/snippets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_ref",
      "cursor",
      "limit",
      "sort_by",
      "sort_order"
    ],
    "description": "Lists SQL snippets for the logged in user",
    "parameterDescriptions": {
      "project_ref": "Project ref"
    }
  },
  "get-a-snippet": {
    "accessPath": [
      "getASnippet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/snippets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets a specific SQL snippet"
  },
  "get-profile": {
    "accessPath": [
      "getProfile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/profile",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets the user's profile"
  },
  "list-all-branches": {
    "accessPath": [
      "listAllBranches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all database branches",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-a-branch": {
    "accessPath": [
      "createABranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branch_name",
      "git_branch",
      "is_default",
      "persistent",
      "region",
      "desired_instance_size",
      "release_channel",
      "postgres_engine",
      "secrets",
      "with_data",
      "notify_url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a database branch",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "disable-preview-branching": {
    "accessPath": [
      "disablePreviewBranching"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disables preview branching",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-a-branch": {
    "accessPath": [
      "getABranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/branches/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a database branch",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-postgrest-service-config": {
    "accessPath": [
      "getPostgrestServiceConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/postgrest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets project's postgrest config",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-postgrest-service-config": {
    "accessPath": [
      "updatePostgrestServiceConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "db_extra_search_path",
      "db_schema",
      "max_rows",
      "db_pool",
      "db_pool_acquisition_timeout",
      "db_pool_max_lifetime",
      "db_pool_max_idletime"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/postgrest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates project's postgrest config",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-project": {
    "accessPath": [
      "getProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets a specific project that belongs to the authenticated user",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-a-project": {
    "accessPath": [
      "updateAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "delete-a-project": {
    "accessPath": [
      "deleteAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deletes the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-all-secrets": {
    "accessPath": [
      "listAllSecrets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/secrets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all secrets",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "bulk-create-secrets": {
    "accessPath": [
      "bulkCreateSecrets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/secrets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create secrets",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "bulk-delete-secrets": {
    "accessPath": [
      "bulkDeleteSecrets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/secrets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk delete secrets",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "generate-typescript-types": {
    "accessPath": [
      "generateTypescriptTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/types/typescript",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "included_schemas"
    ],
    "description": "Generate TypeScript types",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-readonly-mode-status": {
    "accessPath": [
      "getReadonlyModeStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/readonly",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns project's readonly mode status",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "disable-readonly-mode-temporarily": {
    "accessPath": [
      "disableReadonlyModeTemporarily"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/readonly/temporary-disable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disables project's readonly mode for the next 15 minutes",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-services-health": {
    "accessPath": [
      "getServicesHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/health",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "services",
      "timeout_ms"
    ],
    "description": "Gets project's service health status",
    "parameterDescriptions": {
      "ref": "Project ref",
      "services": "Comma-separated list of enums or array of enums."
    }
  },
  "get-legacy-signing-key": {
    "accessPath": [
      "getLegacySigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys/legacy",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the signing key information for the JWT secret imported as signing key for this project. This endpoint will be removed in the future, check for HTTP 404 Not Found.",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-legacy-signing-key": {
    "accessPath": [
      "createLegacySigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys/legacy",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set up the project's existing JWT secret as an in_use JWT signing key. This endpoint will be removed in the future always check for HTTP 404 Not Found.",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-project-signing-keys": {
    "accessPath": [
      "getProjectSigningKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all signing keys for the project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-project-signing-key": {
    "accessPath": [
      "createProjectSigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "algorithm",
      "status",
      "private_jwk"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new signing key for the project in standby status",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-project-signing-key": {
    "accessPath": [
      "getProjectSigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get information about a signing key",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-project-signing-key": {
    "accessPath": [
      "updateProjectSigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a signing key, mainly its status",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "remove-project-signing-key": {
    "accessPath": [
      "removeProjectSigningKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/config/auth/signing-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a signing key from a project. Only possible if the key has been in revoked status for a while.",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-auth-service-config": {
    "accessPath": [
      "getAuthServiceConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets project's auth config",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-auth-service-config": {
    "accessPath": [
      "updateAuthServiceConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "site_url",
      "disable_signup",
      "jwt_exp",
      "smtp_admin_email",
      "smtp_host",
      "smtp_port",
      "smtp_user",
      "smtp_pass",
      "smtp_max_frequency",
      "smtp_sender_name",
      "mailer_allow_unverified_email_sign_ins",
      "mailer_autoconfirm",
      "mailer_subjects_invite",
      "mailer_subjects_confirmation",
      "mailer_subjects_recovery",
      "mailer_subjects_email_change",
      "mailer_subjects_magic_link",
      "mailer_subjects_reauthentication",
      "mailer_subjects_password_changed_notification",
      "mailer_subjects_email_changed_notification",
      "mailer_subjects_phone_changed_notification",
      "mailer_subjects_mfa_factor_enrolled_notification",
      "mailer_subjects_mfa_factor_unenrolled_notification",
      "mailer_subjects_identity_linked_notification",
      "mailer_subjects_identity_unlinked_notification",
      "mailer_templates_invite_content",
      "mailer_templates_confirmation_content",
      "mailer_templates_recovery_content",
      "mailer_templates_email_change_content",
      "mailer_templates_magic_link_content",
      "mailer_templates_reauthentication_content",
      "mailer_templates_password_changed_notification_content",
      "mailer_templates_email_changed_notification_content",
      "mailer_templates_phone_changed_notification_content",
      "mailer_templates_mfa_factor_enrolled_notification_content",
      "mailer_templates_mfa_factor_unenrolled_notification_content",
      "mailer_templates_identity_linked_notification_content",
      "mailer_templates_identity_unlinked_notification_content",
      "mailer_notifications_password_changed_enabled",
      "mailer_notifications_email_changed_enabled",
      "mailer_notifications_phone_changed_enabled",
      "mailer_notifications_mfa_factor_enrolled_enabled",
      "mailer_notifications_mfa_factor_unenrolled_enabled",
      "mailer_notifications_identity_linked_enabled",
      "mailer_notifications_identity_unlinked_enabled",
      "mfa_max_enrolled_factors",
      "uri_allow_list",
      "external_anonymous_users_enabled",
      "external_email_enabled",
      "external_phone_enabled",
      "saml_enabled",
      "saml_external_url",
      "security_sb_forwarded_for_enabled",
      "external_email_magic_link_disabled",
      "security_captcha_enabled",
      "security_captcha_provider",
      "security_captcha_secret",
      "sessions_timebox",
      "sessions_inactivity_timeout",
      "sessions_single_per_user",
      "sessions_tags",
      "rate_limit_anonymous_users",
      "rate_limit_email_sent",
      "rate_limit_sms_sent",
      "rate_limit_verify",
      "rate_limit_token_refresh",
      "rate_limit_otp",
      "rate_limit_web3",
      "mailer_secure_email_change_enabled",
      "refresh_token_rotation_enabled",
      "password_hibp_enabled",
      "password_min_length",
      "password_required_characters",
      "security_manual_linking_enabled",
      "security_update_password_require_reauthentication",
      "security_update_password_require_current_password",
      "security_refresh_token_reuse_interval",
      "mailer_otp_exp",
      "mailer_otp_length",
      "sms_autoconfirm",
      "sms_max_frequency",
      "sms_otp_exp",
      "sms_otp_length",
      "sms_provider",
      "sms_messagebird_access_key",
      "sms_messagebird_originator",
      "sms_test_otp",
      "sms_test_otp_valid_until",
      "sms_textlocal_api_key",
      "sms_textlocal_sender",
      "sms_twilio_account_sid",
      "sms_twilio_auth_token",
      "sms_twilio_content_sid",
      "sms_twilio_message_service_sid",
      "sms_twilio_verify_account_sid",
      "sms_twilio_verify_auth_token",
      "sms_twilio_verify_message_service_sid",
      "sms_vonage_api_key",
      "sms_vonage_api_secret",
      "sms_vonage_from",
      "sms_template",
      "hook_mfa_verification_attempt_enabled",
      "hook_mfa_verification_attempt_uri",
      "hook_mfa_verification_attempt_secrets",
      "hook_password_verification_attempt_enabled",
      "hook_password_verification_attempt_uri",
      "hook_password_verification_attempt_secrets",
      "hook_custom_access_token_enabled",
      "hook_custom_access_token_uri",
      "hook_custom_access_token_secrets",
      "hook_send_sms_enabled",
      "hook_send_sms_uri",
      "hook_send_sms_secrets",
      "hook_send_email_enabled",
      "hook_send_email_uri",
      "hook_send_email_secrets",
      "hook_before_user_created_enabled",
      "hook_before_user_created_uri",
      "hook_before_user_created_secrets",
      "hook_after_user_created_enabled",
      "hook_after_user_created_uri",
      "hook_after_user_created_secrets",
      "external_apple_enabled",
      "external_apple_client_id",
      "external_apple_email_optional",
      "external_apple_secret",
      "external_apple_additional_client_ids",
      "external_azure_enabled",
      "external_azure_client_id",
      "external_azure_email_optional",
      "external_azure_secret",
      "external_azure_url",
      "external_bitbucket_enabled",
      "external_bitbucket_client_id",
      "external_bitbucket_email_optional",
      "external_bitbucket_secret",
      "external_discord_enabled",
      "external_discord_client_id",
      "external_discord_email_optional",
      "external_discord_secret",
      "external_facebook_enabled",
      "external_facebook_client_id",
      "external_facebook_email_optional",
      "external_facebook_secret",
      "external_figma_enabled",
      "external_figma_client_id",
      "external_figma_email_optional",
      "external_figma_secret",
      "external_github_enabled",
      "external_github_client_id",
      "external_github_email_optional",
      "external_github_secret",
      "external_gitlab_enabled",
      "external_gitlab_client_id",
      "external_gitlab_email_optional",
      "external_gitlab_secret",
      "external_gitlab_url",
      "external_google_enabled",
      "external_google_client_id",
      "external_google_email_optional",
      "external_google_secret",
      "external_google_additional_client_ids",
      "external_google_skip_nonce_check",
      "external_kakao_enabled",
      "external_kakao_client_id",
      "external_kakao_email_optional",
      "external_kakao_secret",
      "external_keycloak_enabled",
      "external_keycloak_client_id",
      "external_keycloak_email_optional",
      "external_keycloak_secret",
      "external_keycloak_url",
      "external_linkedin_oidc_enabled",
      "external_linkedin_oidc_client_id",
      "external_linkedin_oidc_email_optional",
      "external_linkedin_oidc_secret",
      "external_slack_oidc_enabled",
      "external_slack_oidc_client_id",
      "external_slack_oidc_email_optional",
      "external_slack_oidc_secret",
      "external_notion_enabled",
      "external_notion_client_id",
      "external_notion_email_optional",
      "external_notion_secret",
      "external_slack_enabled",
      "external_slack_client_id",
      "external_slack_email_optional",
      "external_slack_secret",
      "external_spotify_enabled",
      "external_spotify_client_id",
      "external_spotify_email_optional",
      "external_spotify_secret",
      "external_twitch_enabled",
      "external_twitch_client_id",
      "external_twitch_email_optional",
      "external_twitch_secret",
      "external_twitter_enabled",
      "external_twitter_client_id",
      "external_twitter_email_optional",
      "external_twitter_secret",
      "external_x_enabled",
      "external_x_client_id",
      "external_x_email_optional",
      "external_x_secret",
      "external_workos_enabled",
      "external_workos_client_id",
      "external_workos_secret",
      "external_workos_url",
      "external_web3_solana_enabled",
      "external_web3_ethereum_enabled",
      "external_zoom_enabled",
      "external_zoom_client_id",
      "external_zoom_email_optional",
      "external_zoom_secret",
      "db_max_pool_size",
      "db_max_pool_size_unit",
      "api_max_request_duration",
      "mfa_totp_enroll_enabled",
      "mfa_totp_verify_enabled",
      "mfa_web_authn_enroll_enabled",
      "mfa_web_authn_verify_enabled",
      "passkey_enabled",
      "webauthn_rp_display_name",
      "webauthn_rp_id",
      "webauthn_rp_origins",
      "mfa_phone_enroll_enabled",
      "mfa_phone_verify_enabled",
      "mfa_phone_max_frequency",
      "mfa_phone_otp_length",
      "mfa_phone_template",
      "nimbus_oauth_client_id",
      "nimbus_oauth_client_secret",
      "oauth_server_enabled",
      "oauth_server_allow_dynamic_registration",
      "oauth_server_authorization_path",
      "custom_oauth_enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/config/auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates a project's auth config",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-project-tpa-integrations": {
    "accessPath": [
      "listProjectTpaIntegrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/third-party-auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lists all third-party auth integrations",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-project-tpa-integration": {
    "accessPath": [
      "createProjectTpaIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "oidc_issuer_url",
      "jwks_url",
      "custom_jwks"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/config/auth/third-party-auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates a new third-party auth integration",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-project-tpa-integration": {
    "accessPath": [
      "getProjectTpaIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/third-party-auth/{tpa_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "tpa_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a third-party integration",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "delete-project-tpa-integration": {
    "accessPath": [
      "deleteProjectTpaIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/config/auth/third-party-auth/{tpa_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "tpa_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Removes a third-party auth integration",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "pause-a-project": {
    "accessPath": [
      "pauseAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/pause",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Pauses the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "restart-a-project": {
    "accessPath": [
      "restartAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/restart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restarts the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-available-restore-versions": {
    "accessPath": [
      "listAvailableRestoreVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lists available restore versions for the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "restore-a-project": {
    "accessPath": [
      "restoreAProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restores the given project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "cancel-a-project-restoration": {
    "accessPath": [
      "cancelAProjectRestoration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/restore/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancels the given project restoration",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-migration-history": {
    "accessPath": [
      "listMigrationHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/migrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List applied migration versions",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "apply-a-migration": {
    "accessPath": [
      "applyAMigration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "name",
      "rollback"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/migrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Apply a database migration",
    "parameterDescriptions": {
      "ref": "Project ref",
      "Idempotency-Key": "A unique key to ensure the same migration is tracked only once."
    }
  },
  "upsert-a-migration": {
    "accessPath": [
      "upsertAMigration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "name",
      "rollback"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/projects/{ref}/database/migrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upsert a database migration without applying",
    "parameterDescriptions": {
      "ref": "Project ref",
      "Idempotency-Key": "A unique key to ensure the same migration is tracked only once."
    }
  },
  "rollback-migrations": {
    "accessPath": [
      "rollbackMigrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/database/migrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gte"
    ],
    "description": "Rollback database migrations and remove them from history table",
    "parameterDescriptions": {
      "ref": "Project ref",
      "gte": "Rollback migrations greater or equal to this version"
    }
  },
  "get-a-migration": {
    "accessPath": [
      "getAMigration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/migrations/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch an existing entry from migration history",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "patch-a-migration": {
    "accessPath": [
      "patchAMigration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "rollback"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/database/migrations/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Patch an existing entry in migration history",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "run-a-query": {
    "accessPath": [
      "runAQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "parameters",
      "read_only",
      "disable_statement_timeout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run sql query",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "read-only-query": {
    "accessPath": [
      "readOnlyQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "parameters",
      "disable_statement_timeout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/query/read-only",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run a sql query as supabase_read_only_user",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-database-metadata": {
    "accessPath": [
      "getDatabaseMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/context",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets database metadata for the given project.",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-all-functions": {
    "accessPath": [
      "listAllFunctions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/functions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all functions",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "bulk-update-functions": {
    "accessPath": [
      "bulkUpdateFunctions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/projects/{ref}/functions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update functions",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "delete-all-functions": {
    "accessPath": [
      "deleteAllFunctions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/functions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deletes all Edge Functions from a project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "deploy-a-function": {
    "accessPath": [
      "deployAFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "metadata"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/functions/deploy",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "slug",
      "bundleOnly",
      "forceBundle"
    ],
    "description": "Deploy a function",
    "parameterDescriptions": {
      "ref": "Project ref",
      "forceBundle": "forces bundle generation regardless of source changes\n\nTruthy values: `true`, `1`, `yes`, `on`, `y`, `enabled`\n\nFalsy values: `false`, `0`, `no`, `off`, `n`, `disabled`"
    }
  },
  "get-a-function": {
    "accessPath": [
      "getAFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/functions/{function_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "function_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a function",
    "parameterDescriptions": {
      "ref": "Project ref",
      "function_slug": "Function slug"
    }
  },
  "update-a-function": {
    "accessPath": [
      "updateAFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "body",
      "verify_jwt"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/functions/{function_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "function_slug"
    ],
    "queryConflictKeys": [
      "name",
      "verify_jwt"
    ],
    "queryParameterKeys": [
      "slug",
      "name",
      "verify_jwt",
      "import_map",
      "entrypoint_path",
      "import_map_path",
      "source_sha256",
      "ezbr_sha256"
    ],
    "argumentNames": {
      "query:name": "queryName",
      "query:verify_jwt": "queryVerifyJwt"
    },
    "description": "Update a function",
    "parameterDescriptions": {
      "ref": "Project ref",
      "function_slug": "Function slug"
    }
  },
  "delete-a-function": {
    "accessPath": [
      "deleteAFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/functions/{function_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "function_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a function",
    "parameterDescriptions": {
      "ref": "Project ref",
      "function_slug": "Function slug"
    }
  },
  "get-a-function-body": {
    "accessPath": [
      "getAFunctionBody"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/functions/{function_slug}/body",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "function_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a function body",
    "parameterDescriptions": {
      "ref": "Project ref",
      "function_slug": "Function slug"
    }
  },
  "list-all-buckets": {
    "accessPath": [
      "listAllBuckets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/storage/buckets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lists all buckets",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-all-sso-provider": {
    "accessPath": [
      "listAllSsoProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/sso/providers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lists all SSO providers",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-a-sso-provider": {
    "accessPath": [
      "createASsoProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "metadata_xml",
      "metadata_url",
      "domains",
      "attribute_mapping",
      "name_id_format",
      "dedicated_scope"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/config/auth/sso/providers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Creates a new SSO provider",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-a-sso-provider": {
    "accessPath": [
      "getASsoProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/config/auth/sso/providers/{provider_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "provider_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets a SSO provider by its UUID",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-a-sso-provider": {
    "accessPath": [
      "updateASsoProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata_xml",
      "metadata_url",
      "domains",
      "attribute_mapping",
      "name_id_format"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/projects/{ref}/config/auth/sso/providers/{provider_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "provider_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates a SSO provider by its UUID",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "delete-a-sso-provider": {
    "accessPath": [
      "deleteASsoProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{ref}/config/auth/sso/providers/{provider_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref",
      "provider_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Removes a SSO provider by its UUID",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-all-backups": {
    "accessPath": [
      "listAllBackups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/backups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lists all backups",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "restore-pitr-backup": {
    "accessPath": [
      "restorePitrBackup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "recovery_time_target_unix"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/backups/restore-pitr",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restores a PITR backup for a database",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-restore-point": {
    "accessPath": [
      "getRestorePoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/backups/restore-point",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "Get restore points for project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "create-restore-point": {
    "accessPath": [
      "createRestorePoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/backups/restore-point",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Initiates a creation of a restore point for a database",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "restore-physical-backup": {
    "accessPath": [
      "restorePhysicalBackup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/backups/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restores a physical backup for a database",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "get-backup-schedule": {
    "accessPath": [
      "getBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{ref}/database/backups/schedule",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets the backup schedule for a project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "update-backup-schedule": {
    "accessPath": [
      "updateBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "schedule_for"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{ref}/database/backups/schedule",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Updates the backup schedule time for a project",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "undo": {
    "accessPath": [
      "undo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{ref}/database/backups/undo",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ref"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Initiates an undo to a given restore point",
    "parameterDescriptions": {
      "ref": "Project ref"
    }
  },
  "list-organization-members": {
    "accessPath": [
      "listOrganizationMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{slug}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List members of an organization",
    "parameterDescriptions": {
      "slug": "Organization slug"
    }
  },
  "get-an-organization": {
    "accessPath": [
      "getAnOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets information about the organization",
    "parameterDescriptions": {
      "slug": "Organization slug"
    }
  }
} satisfies ToolRuntimeMetadataMap;
