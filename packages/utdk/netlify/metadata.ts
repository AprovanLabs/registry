import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listSites": {
    "accessPath": [
      "listSites"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "filter",
      "page",
      "per_page"
    ],
    "description": "List sites"
  },
  "createSite": {
    "accessPath": [
      "createSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "state",
      "plan",
      "name",
      "custom_domain",
      "domain_aliases",
      "branch_deploy_custom_domain",
      "deploy_preview_custom_domain",
      "password",
      "notification_email",
      "url",
      "ssl_url",
      "admin_url",
      "screenshot_url",
      "created_at",
      "updated_at",
      "user_id",
      "session_id",
      "ssl",
      "force_ssl",
      "managed_dns",
      "deploy_url",
      "published_deploy",
      "account_id",
      "account_name",
      "account_slug",
      "git_provider",
      "deploy_hook",
      "capabilities",
      "processing_settings",
      "build_settings",
      "id_domain",
      "default_hooks_data",
      "build_image",
      "prerender",
      "functions_region",
      "prevent_non_git_prod_deploys",
      "repo"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "configure_dns"
    ],
    "description": "Create a site"
  },
  "getSite": {
    "accessPath": [
      "getSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "feature_flags"
    ],
    "description": "Get a site"
  },
  "updateSite": {
    "accessPath": [
      "updateSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "state",
      "plan",
      "name",
      "custom_domain",
      "domain_aliases",
      "branch_deploy_custom_domain",
      "deploy_preview_custom_domain",
      "password",
      "notification_email",
      "url",
      "ssl_url",
      "admin_url",
      "screenshot_url",
      "created_at",
      "updated_at",
      "user_id",
      "session_id",
      "ssl",
      "force_ssl",
      "managed_dns",
      "deploy_url",
      "published_deploy",
      "account_id",
      "account_name",
      "account_slug",
      "git_provider",
      "deploy_hook",
      "capabilities",
      "processing_settings",
      "build_settings",
      "id_domain",
      "default_hooks_data",
      "build_image",
      "prerender",
      "functions_region",
      "prevent_non_git_prod_deploys",
      "repo"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/sites/{site_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a site"
  },
  "deleteSite": {
    "accessPath": [
      "deleteSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a site"
  },
  "getEnvVars": {
    "accessPath": [
      "getEnvVars"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/env",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "context_name",
      "scope",
      "site_id"
    ],
    "description": "List environment variables for a team or site",
    "parameterDescriptions": {
      "account_id": "Scope response to account_id",
      "context_name": "Filter by deploy context",
      "scope": "Filter by scope",
      "site_id": "If specified, only return environment variables set on this site"
    }
  },
  "getEnvVar": {
    "accessPath": [
      "getEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/env/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id",
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "site_id"
    ],
    "description": "Get an environment variable",
    "parameterDescriptions": {
      "account_id": "Scope response to account_id",
      "key": "The environment variable key (case-sensitive)",
      "site_id": "If provided, return the environment variable for a specific site (no merging is performed)"
    }
  },
  "searchSiteFunctions": {
    "accessPath": [
      "searchSiteFunctions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/functions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter"
    ],
    "description": "Search a site's functions"
  },
  "listSiteForms": {
    "accessPath": [
      "listSiteForms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/forms",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's forms"
  },
  "deleteSiteForm": {
    "accessPath": [
      "deleteSiteForm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/forms/{form_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "form_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a form"
  },
  "listSiteSubmissions": {
    "accessPath": [
      "listSiteSubmissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/submissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page"
    ],
    "description": "List a site's form submissions"
  },
  "listSiteFiles": {
    "accessPath": [
      "listSiteFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's files"
  },
  "listSiteAssets": {
    "accessPath": [
      "listSiteAssets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/assets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's assets"
  },
  "createSiteAsset": {
    "accessPath": [
      "createSiteAsset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/assets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "size",
      "content_type",
      "visibility"
    ],
    "description": "Create a site asset"
  },
  "getSiteAssetInfo": {
    "accessPath": [
      "getSiteAssetInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/assets/{asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site asset"
  },
  "updateSiteAsset": {
    "accessPath": [
      "updateSiteAsset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/assets/{asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "state"
    ],
    "description": "Update a site asset's state"
  },
  "deleteSiteAsset": {
    "accessPath": [
      "deleteSiteAsset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/assets/{asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a site asset"
  },
  "getSiteAssetPublicSignature": {
    "accessPath": [
      "getSiteAssetPublicSignature"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/assets/{asset_id}/public_signature",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site asset's URL"
  },
  "getSiteFileByPathName": {
    "accessPath": [
      "getSiteFileByPathName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/files/{file_path}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "file_path"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "raw"
    ],
    "description": "Get a site file by path"
  },
  "listSiteSnippets": {
    "accessPath": [
      "listSiteSnippets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/snippets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's snippets"
  },
  "createSiteSnippet": {
    "accessPath": [
      "createSiteSnippet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "site_id",
      "title",
      "general",
      "general_position",
      "goal",
      "goal_position"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/snippets",
    "pathConflictKeys": [
      "site_id"
    ],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "argumentNames": {
      "path:site_id": "pathSiteId"
    },
    "description": "Create a snippet"
  },
  "getSiteSnippet": {
    "accessPath": [
      "getSiteSnippet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/snippets/{snippet_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "snippet_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a snippet"
  },
  "updateSiteSnippet": {
    "accessPath": [
      "updateSiteSnippet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "site_id",
      "title",
      "general",
      "general_position",
      "goal",
      "goal_position"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/snippets/{snippet_id}",
    "pathConflictKeys": [
      "site_id"
    ],
    "pathParameterKeys": [
      "site_id",
      "snippet_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "argumentNames": {
      "path:site_id": "pathSiteId"
    },
    "description": "Update a snippet"
  },
  "deleteSiteSnippet": {
    "accessPath": [
      "deleteSiteSnippet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/snippets/{snippet_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "snippet_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a snippet"
  },
  "getSiteMetadata": {
    "accessPath": [
      "getSiteMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site's metadata"
  },
  "updateSiteMetadata": {
    "accessPath": [
      "updateSiteMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a site's metadata"
  },
  "listSiteBuildHooks": {
    "accessPath": [
      "listSiteBuildHooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/build_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's build hooks"
  },
  "createSiteBuildHook": {
    "accessPath": [
      "createSiteBuildHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/build_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a build hook"
  },
  "getSiteBuildHook": {
    "accessPath": [
      "getSiteBuildHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/build_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a build hook"
  },
  "updateSiteBuildHook": {
    "accessPath": [
      "updateSiteBuildHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/build_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a build hook"
  },
  "deleteSiteBuildHook": {
    "accessPath": [
      "deleteSiteBuildHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/build_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a build hook"
  },
  "listSiteDeploys": {
    "accessPath": [
      "listSiteDeploys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "deploy-previews",
      "production",
      "state",
      "branch",
      "latest-published",
      "page",
      "per_page"
    ],
    "description": "List a site's deploys"
  },
  "createSiteDeploy": {
    "accessPath": [
      "createSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files",
      "zip",
      "draft",
      "async",
      "functions",
      "edge_functions",
      "server",
      "function_schedules",
      "functions_config",
      "branch",
      "framework",
      "framework_version",
      "environment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [
      "branch"
    ],
    "queryParameterKeys": [
      "deploy-previews",
      "production",
      "state",
      "branch",
      "latest-published",
      "title"
    ],
    "argumentNames": {
      "query:branch": "queryBranch"
    },
    "description": "Create a deploy"
  },
  "getSiteDeploy": {
    "accessPath": [
      "getSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site's deploy"
  },
  "updateSiteDeploy": {
    "accessPath": [
      "updateSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files",
      "zip",
      "draft",
      "async",
      "functions",
      "edge_functions",
      "server",
      "function_schedules",
      "functions_config",
      "branch",
      "framework",
      "framework_version",
      "environment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "commit_ref"
    ],
    "description": "Update a deploy"
  },
  "deleteSiteDeploy": {
    "accessPath": [
      "deleteSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a site's deploy"
  },
  "cancelSiteDeploy": {
    "accessPath": [
      "cancelSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a deploy"
  },
  "restoreSiteDeploy": {
    "accessPath": [
      "restoreSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/deploys/{deploy_id}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore a previous deploy"
  },
  "listSiteBuilds": {
    "accessPath": [
      "listSiteBuilds"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/builds",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sha",
      "page",
      "per_page"
    ],
    "description": "List a site's builds",
    "parameterDescriptions": {
      "sha": "Filter builds by commit SHA (full SHA only; abbreviated SHAs not supported)"
    }
  },
  "createSiteBuild": {
    "accessPath": [
      "createSiteBuild"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "zip"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/builds",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch",
      "clear_cache",
      "commit_sha",
      "draft",
      "image",
      "review_id",
      "template_id",
      "title"
    ],
    "description": "Start a build",
    "parameterDescriptions": {
      "branch": "If no branch is specified, it is treated as a production deploy If a branch IS specified and matches the main branch, it is also production If a branch is specified and doesn't match the main branch, it is a branch deploy",
      "clear_cache": "Whether to clear the build cache before building",
      "commit_sha": "The commit SHA to build; when omitted, the head of the branch or pull request is fetched from the git host. Ignored for zip uploads",
      "draft": "Whether to create a draft deploy, which uses the deploy-preview context and is never published; review_id builds are always drafts",
      "image": "The build image tag to use for the build",
      "review_id": "The merge/pull request ID to build; triggers a deploy preview. Ignored for zip uploads",
      "template_id": "The build template to use for the build",
      "title": "The title of the build"
    }
  },
  "listSiteDeployedBranches": {
    "accessPath": [
      "listSiteDeployedBranches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/deployed-branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's deployed branches"
  },
  "unlinkSiteRepo": {
    "accessPath": [
      "unlinkSiteRepo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/unlink_repo",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlink a site's repository"
  },
  "enableSite": {
    "accessPath": [
      "enableSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/enable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enable a site"
  },
  "disableSite": {
    "accessPath": [
      "disableSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/disable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reason"
    ],
    "description": "Disable a site",
    "parameterDescriptions": {
      "reason": "Reason for disabling the site"
    }
  },
  "getSiteBuild": {
    "accessPath": [
      "getSiteBuild"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/builds/{build_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "build_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a build"
  },
  "updateSiteBuildLog": {
    "accessPath": [
      "updateSiteBuildLog"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message",
      "error",
      "section"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/builds/{build_id}/log",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "build_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a message to a build log"
  },
  "notifyBuildStart": {
    "accessPath": [
      "notifyBuildStart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/builds/{build_id}/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "build_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "buildbot_version",
      "build_version",
      "task_id"
    ],
    "description": "Mark a build as started"
  },
  "getDNSForSite": {
    "accessPath": [
      "getDnsForSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site's DNS configuration"
  },
  "configureDNSForSite": {
    "accessPath": [
      "configureDnsForSite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Configure a site's DNS"
  },
  "rollbackSiteDeploy": {
    "accessPath": [
      "rollbackSiteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/rollback",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Roll back a site's production deploy"
  },
  "getDeploy": {
    "accessPath": [
      "getDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/deploys/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a deploy"
  },
  "deleteDeploy": {
    "accessPath": [
      "deleteDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/deploys/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a deploy"
  },
  "updateDeployValidations": {
    "accessPath": [
      "updateDeployValidations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "secrets_scan"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/validations_report",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a deploy's validations report",
    "parameterDescriptions": {
      "deploy_id": "The ID of the deploy"
    }
  },
  "lockDeploy": {
    "accessPath": [
      "lockDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/lock",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lock a deploy"
  },
  "unlockDeploy": {
    "accessPath": [
      "unlockDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/unlock",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlock a deploy"
  },
  "listDeployFiles": {
    "accessPath": [
      "listDeployFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a deploy's files"
  },
  "getDeployFileByPathName": {
    "accessPath": [
      "getDeployFileByPathName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/files/{path}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "path"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "raw"
    ],
    "description": "Get a deploy file by path"
  },
  "uploadDeployFile": {
    "accessPath": [
      "uploadDeployFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/octet-stream",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/files/{path}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "path"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "size"
    ],
    "description": "Upload a deploy file"
  },
  "uploadDeployFunction": {
    "accessPath": [
      "uploadDeployFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/octet-stream",
    "effect": "action",
    "headerParameterKeys": [
      "X-Nf-Retry-Count"
    ],
    "method": "PUT",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/functions/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "runtime",
      "invocation_mode",
      "timeout",
      "size"
    ],
    "description": "Upload a deploy function"
  },
  "uploadDeployServer": {
    "accessPath": [
      "uploadDeployServer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/octet-stream",
    "effect": "action",
    "headerParameterKeys": [
      "X-Nf-Retry-Count"
    ],
    "method": "PUT",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/server/{code_sha}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "code_sha"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "size"
    ],
    "description": "Upload a deploy's Netlify Server bundle"
  },
  "uploadDeployEdgeFunction": {
    "accessPath": [
      "uploadDeployEdgeFunction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/octet-stream",
    "effect": "action",
    "headerParameterKeys": [
      "X-Nf-Retry-Count"
    ],
    "method": "PUT",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/edge_functions/{code_sha}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id",
      "code_sha"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a deploy's edge functions bundle"
  },
  "updatePlugin": {
    "accessPath": [
      "updatePlugin"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "pinned_version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/plugins/{package}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "package"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a site's build plugin"
  },
  "getLatestPluginRuns": {
    "accessPath": [
      "getLatestPluginRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/plugin_runs/latest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "packages",
      "state"
    ],
    "encodings": {
      "query:packages": {
        "explode": false
      }
    },
    "description": "List a site's latest build plugin runs"
  },
  "createPluginRun": {
    "accessPath": [
      "createPluginRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "package",
      "version",
      "state",
      "reporting_event",
      "title",
      "summary",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/deploys/{deploy_id}/plugin_runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a build plugin run"
  },
  "listFormSubmissions": {
    "accessPath": [
      "listFormSubmissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/forms/{form_id}/submissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "form_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page"
    ],
    "description": "List a form's submissions"
  },
  "listHooksBySiteId": {
    "accessPath": [
      "listHooksBySiteId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "site_id",
      "form_id",
      "event"
    ],
    "description": "List a site's outgoing hooks",
    "parameterDescriptions": {
      "form_id": "Only return hooks attached to this form.",
      "event": "Only return hooks for this event name."
    }
  },
  "createHookBySiteId": {
    "accessPath": [
      "createHookBySiteId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "site_id",
      "type",
      "event",
      "data",
      "created_at",
      "updated_at",
      "disabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [
      "site_id"
    ],
    "queryParameterKeys": [
      "site_id"
    ],
    "argumentNames": {
      "query:site_id": "querySiteId"
    },
    "description": "Create an outgoing hook"
  },
  "getHook": {
    "accessPath": [
      "getHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/hooks/{hook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an outgoing hook"
  },
  "updateHook": {
    "accessPath": [
      "updateHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "site_id",
      "type",
      "event",
      "data",
      "created_at",
      "updated_at",
      "disabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/hooks/{hook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an outgoing hook"
  },
  "deleteHook": {
    "accessPath": [
      "deleteHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/hooks/{hook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an outgoing hook"
  },
  "enableHook": {
    "accessPath": [
      "enableHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/hooks/{hook_id}/enable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Re-enable an outgoing hook"
  },
  "listHookTypes": {
    "accessPath": [
      "listHookTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/hooks/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "site_id"
    ],
    "description": "List outgoing hook types",
    "parameterDescriptions": {
      "site_id": "Only return the hook types available to this site."
    }
  },
  "listAccountTypesForUser": {
    "accessPath": [
      "listAccountTypesForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List plans available for new teams"
  },
  "listAccountsForUser": {
    "accessPath": [
      "listAccountsForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "minimal"
    ],
    "description": "List the current user's teams"
  },
  "getAccount": {
    "accessPath": [
      "getAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a team"
  },
  "listAccountAuditEvents": {
    "accessPath": [
      "listAccountAuditEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/audit",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "log_type",
      "page",
      "per_page"
    ],
    "description": "List a team's audit log events"
  },
  "createSiteAgentRunner": {
    "accessPath": [
      "createSiteAgentRunner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "prompt",
      "branch",
      "deploy_id",
      "agent",
      "model",
      "effort",
      "mode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runners",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Start an agent run on a site",
    "parameterDescriptions": {
      "site_id": "The site's ID or one of its hostnames."
    }
  },
  "listFormSubmission": {
    "accessPath": [
      "listFormSubmission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/submissions/{submission_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "submission_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page",
      "per_page"
    ],
    "description": "Get a form submission"
  },
  "deleteSubmission": {
    "accessPath": [
      "deleteSubmission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/submissions/{submission_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "submission_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a form submission"
  },
  "createServiceInstance": {
    "accessPath": [
      "createServiceInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/services/{addon}/instances",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "addon"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an add-on instance"
  },
  "showServiceInstance": {
    "accessPath": [
      "showServiceInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/services/{addon}/instances/{instance_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "addon",
      "instance_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an add-on instance"
  },
  "updateServiceInstance": {
    "accessPath": [
      "updateServiceInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/services/{addon}/instances/{instance_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "addon",
      "instance_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an add-on instance"
  },
  "deleteServiceInstance": {
    "accessPath": [
      "deleteServiceInstance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/services/{addon}/instances/{instance_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "addon",
      "instance_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an add-on instance"
  },
  "getIdentityUser": {
    "accessPath": [
      "getIdentityUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/identity/{identity_id}/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "identity_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Identity user",
    "parameterDescriptions": {
      "identity_id": "The site's Identity instance ID, returned as `identity_instance_id` by `getSite`.",
      "user_id": "The Identity user's UUID."
    }
  },
  "lookupIdentityUser": {
    "accessPath": [
      "lookupIdentityUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/identity/{identity_id}/users/lookup",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "identity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Look up an Identity user by email",
    "parameterDescriptions": {
      "identity_id": "The site's Identity instance ID, returned as `identity_instance_id` by `getSite`."
    }
  },
  "getCurrentUser": {
    "accessPath": [
      "getCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the current user"
  },
  "getDnsZones": {
    "accessPath": [
      "getDnsZones"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/dns_zones",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "account_slug"
    ],
    "description": "List DNS zones"
  },
  "createDnsZone": {
    "accessPath": [
      "createDnsZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "account_slug",
      "site_id",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/dns_zones",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a DNS zone"
  },
  "getDnsZone": {
    "accessPath": [
      "getDnsZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a DNS zone"
  },
  "deleteDnsZone": {
    "accessPath": [
      "deleteDnsZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a DNS zone"
  },
  "transferDnsZone": {
    "accessPath": [
      "transferDnsZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}/transfer",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "account_id",
      "transfer_account_id",
      "transfer_user_id"
    ],
    "description": "Transfer a DNS zone to another team",
    "parameterDescriptions": {
      "account_id": "the account of the dns zone",
      "transfer_account_id": "the account you want to transfer the dns zone to",
      "transfer_user_id": "the user you want to transfer the dns zone to"
    }
  },
  "getDnsRecords": {
    "accessPath": [
      "getDnsRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}/dns_records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a DNS zone's records"
  },
  "createDnsRecord": {
    "accessPath": [
      "createDnsRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "hostname",
      "value",
      "ttl",
      "priority",
      "weight",
      "port",
      "flag",
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}/dns_records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a DNS record"
  },
  "getIndividualDnsRecord": {
    "accessPath": [
      "getIndividualDnsRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}/dns_records/{dns_record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id",
      "dns_record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a DNS record"
  },
  "deleteDnsRecord": {
    "accessPath": [
      "deleteDnsRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/dns_zones/{zone_id}/dns_records/{dns_record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zone_id",
      "dns_record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a DNS record"
  },
  "listSiteDevServerHooks": {
    "accessPath": [
      "listSiteDevServerHooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/dev_server_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's dev server hooks"
  },
  "createSiteDevServerHook": {
    "accessPath": [
      "createSiteDevServerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/dev_server_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a dev server hook"
  },
  "getSiteDevServerHook": {
    "accessPath": [
      "getSiteDevServerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/dev_server_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a dev server hook"
  },
  "updateSiteDevServerHook": {
    "accessPath": [
      "updateSiteDevServerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/dev_server_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a dev server hook"
  },
  "deleteSiteDevServerHook": {
    "accessPath": [
      "deleteSiteDevServerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/dev_server_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a dev server hook"
  },
  "listSiteAgentRunnerHooks": {
    "accessPath": [
      "listSiteAgentRunnerHooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runner_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a site's agent runner hooks"
  },
  "createSiteAgentRunnerHook": {
    "accessPath": [
      "createSiteAgentRunnerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch",
      "prompt",
      "agent"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runner_hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an agent runner hook"
  },
  "getSiteAgentRunnerHook": {
    "accessPath": [
      "getSiteAgentRunnerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runner_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an agent runner hook"
  },
  "updateSiteAgentRunnerHook": {
    "accessPath": [
      "updateSiteAgentRunnerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "branch",
      "prompt",
      "agent"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runner_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an agent runner hook"
  },
  "deleteSiteAgentRunnerHook": {
    "accessPath": [
      "deleteSiteAgentRunnerHook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/agent_runner_hooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an agent runner hook"
  },
  "getAIGatewayToken": {
    "accessPath": [
      "getAiGatewayToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/ai-gateway/token",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a site's AI Gateway token",
    "parameterDescriptions": {
      "site_id": "The site ID"
    }
  },
  "getAccountAIGatewayToken": {
    "accessPath": [
      "getAccountAiGatewayToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{account_id}/ai-gateway/token",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a team's AI Gateway token",
    "parameterDescriptions": {
      "account_id": "The account ID"
    }
  },
  "getSiteDatabase": {
    "accessPath": [
      "getSiteDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role"
    ],
    "description": "Get a site database",
    "parameterDescriptions": {
      "role": "The database role to use for the connection string. Defaults to netlifydb_owner if not specified."
    }
  },
  "createSiteDatabase": {
    "accessPath": [
      "createSiteDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "region"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a site database"
  },
  "deleteSiteDatabase": {
    "accessPath": [
      "deleteSiteDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/database",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a site database"
  },
  "createSiteDatabaseBranch": {
    "accessPath": [
      "createSiteDatabaseBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent_branch_id",
      "branch_id",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a database branch"
  },
  "listSiteDatabaseBranches": {
    "accessPath": [
      "listSiteDatabaseBranches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List database branches"
  },
  "getSiteDatabaseBranch": {
    "accessPath": [
      "getSiteDatabaseBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branch/{branch_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "branch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role"
    ],
    "description": "Get a database branch",
    "parameterDescriptions": {
      "branch_id": "The branch ID",
      "role": "The database role to use for the connection string. Defaults to netlifydb_owner if not specified."
    }
  },
  "deleteSiteDatabaseBranch": {
    "accessPath": [
      "deleteSiteDatabaseBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branch/{branch_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "branch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a database branch",
    "parameterDescriptions": {
      "branch_id": "The branch ID"
    }
  },
  "resetSiteDatabaseBranch": {
    "accessPath": [
      "resetSiteDatabaseBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "source_branch_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branch/{branch_id}/reset",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "branch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "force",
      "role"
    ],
    "description": "Reset a database branch",
    "parameterDescriptions": {
      "branch_id": "The branch ID to reset",
      "force": "If true, resets the branch even when it is already in sync with the source.",
      "role": "The database role to use for the returned connection string. Defaults to netlifydb_owner if not specified."
    }
  },
  "setSiteDatabaseBranchComputeSettings": {
    "accessPath": [
      "setSiteDatabaseBranchComputeSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "min_cu",
      "max_cu",
      "sleep_timeout_seconds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/database/branch/{branch_id}/compute/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "branch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set a database branch's compute settings",
    "parameterDescriptions": {
      "branch_id": "The branch ID"
    }
  },
  "getSiteDatabaseComputeSettings": {
    "accessPath": [
      "getSiteDatabaseComputeSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/compute/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get database compute settings"
  },
  "setSiteDatabaseComputeSettings": {
    "accessPath": [
      "setSiteDatabaseComputeSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "min_cu",
      "max_cu",
      "sleep_timeout_seconds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sites/{site_id}/database/compute/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set database compute settings"
  },
  "clearSiteDatabaseComputeSettings": {
    "accessPath": [
      "clearSiteDatabaseComputeSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/database/compute/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reset database compute settings to defaults"
  },
  "listSiteDatabaseMigrations": {
    "accessPath": [
      "listSiteDatabaseMigrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/migrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch"
    ],
    "description": "List database migrations",
    "parameterDescriptions": {
      "branch": "The branch ID to list migrations for. Defaults to \"production\" if not specified."
    }
  },
  "getSiteDatabaseMigration": {
    "accessPath": [
      "getSiteDatabaseMigration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/migrations/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch"
    ],
    "description": "Get a database migration",
    "parameterDescriptions": {
      "name": "The migration name",
      "branch": "The branch ID to look up the migration on. Defaults to the currently published deploy's branch."
    }
  },
  "runSiteDatabaseMigrations": {
    "accessPath": [
      "runSiteDatabaseMigrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "dry_run"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database/migrations/{deploy_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "deploy_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run database migrations for a deploy",
    "parameterDescriptions": {
      "deploy_id": "The deploy ID to run migrations for"
    }
  },
  "createSiteDatabaseSnapshot": {
    "accessPath": [
      "createSiteDatabaseSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branch_id",
      "name",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database/snapshot",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a database snapshot"
  },
  "listSiteDatabaseSnapshots": {
    "accessPath": [
      "listSiteDatabaseSnapshots"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sites/{site_id}/database/snapshots",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List database snapshots"
  },
  "deleteSiteDatabaseSnapshot": {
    "accessPath": [
      "deleteSiteDatabaseSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sites/{site_id}/database/snapshot/{snapshot_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "snapshot_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a database snapshot",
    "parameterDescriptions": {
      "snapshot_id": "The snapshot ID"
    }
  },
  "restoreSiteDatabaseSnapshot": {
    "accessPath": [
      "restoreSiteDatabaseSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branch_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sites/{site_id}/database/snapshot/{snapshot_id}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "site_id",
      "snapshot_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore a database snapshot",
    "parameterDescriptions": {
      "snapshot_id": "The snapshot ID to restore"
    }
  }
} satisfies ToolRuntimeMetadataMap;
