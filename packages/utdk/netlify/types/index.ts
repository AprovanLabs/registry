

export type NetlifyClient = {
  /**
   * **Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.
   */
  listSites: (input: {
    name?: string;
    filter?: "all" | "owner" | "guest";
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; state?: string; plan?: string; name?: string; custom_domain?: string; domain_aliases?: (string)[]; branch_deploy_custom_domain?: string; deploy_preview_custom_domain?: string; password?: string; notification_email?: string; url?: string; ssl_url?: string; admin_url?: string; screenshot_url?: string; created_at?: string; updated_at?: string; user_id?: string; session_id?: string; ssl?: boolean; force_ssl?: boolean; managed_dns?: boolean; deploy_url?: string; published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }; account_id?: string; account_name?: string; account_slug?: string; git_provider?: string; deploy_hook?: string; capabilities?: { [key: string]: { [key: string]: unknown } | undefined }; processing_settings?: { html?: { pretty_urls?: boolean } }; build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean }; id_domain?: string; default_hooks_data?: { access_token?: string }; build_image?: string; prerender?: string; functions_region?: string; prevent_non_git_prod_deploys?: boolean })[]>;

  /**
   * **Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.
   */
  createSite: (input: {
    id?: string;
    state?: string;
    plan?: string;
    name?: string;
    custom_domain?: string;
    domain_aliases?: (string)[];
    branch_deploy_custom_domain?: string;
    deploy_preview_custom_domain?: string;
    password?: string;
    notification_email?: string;
    url?: string;
    ssl_url?: string;
    admin_url?: string;
    screenshot_url?: string;
    created_at?: string;
    updated_at?: string;
    user_id?: string;
    session_id?: string;
    ssl?: boolean;
    force_ssl?: boolean;
    managed_dns?: boolean;
    deploy_url?: string;
    published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] };
    account_id?: string;
    account_name?: string;
    account_slug?: string;
    git_provider?: string;
    deploy_hook?: string;
    capabilities?: { [key: string]: { [key: string]: unknown } | undefined };
    processing_settings?: { html?: { pretty_urls?: boolean } };
    build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean };
    id_domain?: string;
    default_hooks_data?: { access_token?: string };
    build_image?: string;
    prerender?: string;
    functions_region?: string;
    prevent_non_git_prod_deploys?: boolean;
    repo?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean };
    configure_dns?: boolean;
  }) => Promise<{ id?: string; state?: string; plan?: string; name?: string; custom_domain?: string; domain_aliases?: (string)[]; branch_deploy_custom_domain?: string; deploy_preview_custom_domain?: string; password?: string; notification_email?: string; url?: string; ssl_url?: string; admin_url?: string; screenshot_url?: string; created_at?: string; updated_at?: string; user_id?: string; session_id?: string; ssl?: boolean; force_ssl?: boolean; managed_dns?: boolean; deploy_url?: string; published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }; account_id?: string; account_name?: string; account_slug?: string; git_provider?: string; deploy_hook?: string; capabilities?: { [key: string]: { [key: string]: unknown } | undefined }; processing_settings?: { html?: { pretty_urls?: boolean } }; build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean }; id_domain?: string; default_hooks_data?: { access_token?: string }; build_image?: string; prerender?: string; functions_region?: string; prevent_non_git_prod_deploys?: boolean }>;

  /**
   * **Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.
   */
  getSite: (input: {
    site_id: string;
    feature_flags?: string;
  }) => Promise<{ id?: string; state?: string; plan?: string; name?: string; custom_domain?: string; domain_aliases?: (string)[]; branch_deploy_custom_domain?: string; deploy_preview_custom_domain?: string; password?: string; notification_email?: string; url?: string; ssl_url?: string; admin_url?: string; screenshot_url?: string; created_at?: string; updated_at?: string; user_id?: string; session_id?: string; ssl?: boolean; force_ssl?: boolean; managed_dns?: boolean; deploy_url?: string; published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }; account_id?: string; account_name?: string; account_slug?: string; git_provider?: string; deploy_hook?: string; capabilities?: { [key: string]: { [key: string]: unknown } | undefined }; processing_settings?: { html?: { pretty_urls?: boolean } }; build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean }; id_domain?: string; default_hooks_data?: { access_token?: string }; build_image?: string; prerender?: string; functions_region?: string; prevent_non_git_prod_deploys?: boolean }>;

  /**
   * **Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.
   */
  updateSite: (input: {
    id?: string;
    state?: string;
    plan?: string;
    name?: string;
    custom_domain?: string;
    domain_aliases?: (string)[];
    branch_deploy_custom_domain?: string;
    deploy_preview_custom_domain?: string;
    password?: string;
    notification_email?: string;
    url?: string;
    ssl_url?: string;
    admin_url?: string;
    screenshot_url?: string;
    created_at?: string;
    updated_at?: string;
    user_id?: string;
    session_id?: string;
    ssl?: boolean;
    force_ssl?: boolean;
    managed_dns?: boolean;
    deploy_url?: string;
    published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] };
    account_id?: string;
    account_name?: string;
    account_slug?: string;
    git_provider?: string;
    deploy_hook?: string;
    capabilities?: { [key: string]: { [key: string]: unknown } | undefined };
    processing_settings?: { html?: { pretty_urls?: boolean } };
    build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean };
    id_domain?: string;
    default_hooks_data?: { access_token?: string };
    build_image?: string;
    prerender?: string;
    functions_region?: string;
    prevent_non_git_prod_deploys?: boolean;
    repo?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean };
    site_id: string;
  }) => Promise<{ id?: string; state?: string; plan?: string; name?: string; custom_domain?: string; domain_aliases?: (string)[]; branch_deploy_custom_domain?: string; deploy_preview_custom_domain?: string; password?: string; notification_email?: string; url?: string; ssl_url?: string; admin_url?: string; screenshot_url?: string; created_at?: string; updated_at?: string; user_id?: string; session_id?: string; ssl?: boolean; force_ssl?: boolean; managed_dns?: boolean; deploy_url?: string; published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }; account_id?: string; account_name?: string; account_slug?: string; git_provider?: string; deploy_hook?: string; capabilities?: { [key: string]: { [key: string]: unknown } | undefined }; processing_settings?: { html?: { pretty_urls?: boolean } }; build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean }; id_domain?: string; default_hooks_data?: { access_token?: string }; build_image?: string; prerender?: string; functions_region?: string; prevent_non_git_prod_deploys?: boolean }>;

  /**
   * Delete a site
   */
  deleteSite: (input: {
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.
   */
  getEnvVars: (input: {
    /** Scope response to account_id */
    account_id: string;
    /** Filter by deploy context */
    context_name?: "all" | "dev" | "dev-server" | "branch-deploy" | "deploy-preview" | "production";
    /** Filter by scope */
    scope?: "builds" | "functions" | "runtime" | "post-processing";
    /** If specified, only return environment variables set on this site */
    site_id?: string;
  }) => Promise<({ key?: string; scopes?: ("builds" | "functions" | "runtime" | "post-processing")[]; values?: ({ id?: string; value?: string; context?: "all" | "dev" | "dev-server" | "branch-deploy" | "deploy-preview" | "production" | "branch"; context_parameter?: string })[]; is_secret?: boolean; updated_at?: string; updated_by?: { id?: string; full_name?: string; email?: string; avatar_url?: string } })[]>;

  /**
   * Returns an individual environment variable.
   */
  getEnvVar: (input: {
    /** Scope response to account_id */
    account_id: string;
    /** The environment variable key (case-sensitive) */
    key: string;
    /** If provided, return the environment variable for a specific site (no merging is performed) */
    site_id?: string;
  }) => Promise<{ key?: string; scopes?: ("builds" | "functions" | "runtime" | "post-processing")[]; values?: ({ id?: string; value?: string; context?: "all" | "dev" | "dev-server" | "branch-deploy" | "deploy-preview" | "production" | "branch"; context_parameter?: string })[]; is_secret?: boolean; updated_at?: string; updated_by?: { id?: string; full_name?: string; email?: string; avatar_url?: string } }>;

  /**
   * Search a site's functions
   */
  searchSiteFunctions: (input: {
    site_id: string;
    filter?: string;
  }) => Promise<({ branch?: string; created_at?: string; functions?: ({ [key: string]: unknown })[]; id?: string; log_type?: string; provider?: string })[]>;

  /**
   * List a site's forms
   */
  listSiteForms: (input: {
    site_id: string;
  }) => Promise<({ id?: string; site_id?: string; name?: string; paths?: (string)[]; submission_count?: number; fields?: ({ [key: string]: unknown })[]; created_at?: string })[]>;

  /**
   * Deletes a form and all of its submissions.
   */
  deleteSiteForm: (input: {
    site_id: string;
    form_id: string;
  }) => Promise<undefined>;

  /**
   * List a site's form submissions
   */
  listSiteSubmissions: (input: {
    site_id: string;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; number?: number; email?: string; name?: string; first_name?: string; last_name?: string; company?: string; summary?: string; body?: string; data?: { [key: string]: unknown }; created_at?: string; site_url?: string })[]>;

  /**
   * List a site's files
   */
  listSiteFiles: (input: {
    site_id: string;
  }) => Promise<({ id?: string; path?: string; sha?: string; mime_type?: string; size?: number })[]>;

  /**
   * _This endpoint is only available to certain sites._
   */
  listSiteAssets: (input: {
    site_id: string;
  }) => Promise<({ id?: string; site_id?: string; creator_id?: string; name?: string; state?: string; content_type?: string; url?: string; key?: string; visibility?: string; size?: number; created_at?: string; updated_at?: string })[]>;

  /**
   * _This endpoint is only available to certain sites._
   */
  createSiteAsset: (input: {
    site_id: string;
    name: string;
    size: number;
    content_type: string;
    visibility?: string;
  }) => Promise<{ form?: { url?: string; fields?: { [key: string]: string | undefined } }; asset?: { id?: string; site_id?: string; creator_id?: string; name?: string; state?: string; content_type?: string; url?: string; key?: string; visibility?: string; size?: number; created_at?: string; updated_at?: string } }>;

  /**
   * _This endpoint is only available to certain sites._
   */
  getSiteAssetInfo: (input: {
    site_id: string;
    asset_id: string;
  }) => Promise<{ id?: string; site_id?: string; creator_id?: string; name?: string; state?: string; content_type?: string; url?: string; key?: string; visibility?: string; size?: number; created_at?: string; updated_at?: string }>;

  /**
   * _This endpoint is only available to certain sites._
   */
  updateSiteAsset: (input: {
    site_id: string;
    asset_id: string;
    state: string;
  }) => Promise<{ id?: string; site_id?: string; creator_id?: string; name?: string; state?: string; content_type?: string; url?: string; key?: string; visibility?: string; size?: number; created_at?: string; updated_at?: string }>;

  /**
   * _This endpoint is only available to certain sites._
   */
  deleteSiteAsset: (input: {
    site_id: string;
    asset_id: string;
  }) => Promise<undefined>;

  /**
   * Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._
   */
  getSiteAssetPublicSignature: (input: {
    site_id: string;
    asset_id: string;
  }) => Promise<{ url?: string }>;

  /**
   * Returns the details of a file in the published deploy. With `raw` set to `true`, returns the file's contents instead, with the file's MIME type.
   */
  getSiteFileByPathName: (input: {
    site_id: string;
    file_path: string;
    raw?: boolean;
  }) => Promise<{ id?: string; path?: string; sha?: string; mime_type?: string; size?: number }>;

  /**
   * List a site's snippets
   */
  listSiteSnippets: (input: {
    site_id: string;
  }) => Promise<({ id?: number; site_id?: string; title?: string; general?: string; general_position?: string; goal?: string; goal_position?: string })[]>;

  /**
   * Create a snippet
   */
  createSiteSnippet: (input: {
    id?: number;
    site_id?: string;
    title?: string;
    general?: string;
    general_position?: string;
    goal?: string;
    goal_position?: string;
    pathSiteId: string;
  }, options?: { params: { site_id: string } }) => Promise<{ id?: number; site_id?: string; title?: string; general?: string; general_position?: string; goal?: string; goal_position?: string }>;

  /**
   * Get a snippet
   */
  getSiteSnippet: (input: {
    site_id: string;
    snippet_id: string;
  }) => Promise<{ id?: number; site_id?: string; title?: string; general?: string; general_position?: string; goal?: string; goal_position?: string }>;

  /**
   * Update a snippet
   */
  updateSiteSnippet: (input: {
    id?: number;
    site_id?: string;
    title?: string;
    general?: string;
    general_position?: string;
    goal?: string;
    goal_position?: string;
    pathSiteId: string;
    snippet_id: string;
  }, options?: { params: { site_id: string } }) => Promise<undefined>;

  /**
   * Delete a snippet
   */
  deleteSiteSnippet: (input: {
    site_id: string;
    snippet_id: string;
  }) => Promise<undefined>;

  /**
   * Get a site's metadata
   */
  getSiteMetadata: (input: {
    site_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Update a site's metadata
   */
  updateSiteMetadata: (input: {
    body: { [key: string]: unknown };
    site_id: string;
  }) => Promise<undefined>;

  /**
   * List a site's build hooks
   */
  listSiteBuildHooks: (input: {
    site_id: string;
  }) => Promise<({ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string })[]>;

  /**
   * Create a build hook
   */
  createSiteBuildHook: (input: {
    title?: string;
    branch?: string;
    site_id: string;
  }) => Promise<{ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string }>;

  /**
   * Get a build hook
   */
  getSiteBuildHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<{ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string }>;

  /**
   * Update a build hook
   */
  updateSiteBuildHook: (input: {
    title?: string;
    branch?: string;
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * Delete a build hook
   */
  deleteSiteBuildHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * List a site's deploys
   */
  listSiteDeploys: (input: {
    site_id: string;
    "deploy-previews"?: boolean;
    production?: boolean;
    state?: "new" | "pending_review" | "accepted" | "rejected" | "enqueued" | "building" | "uploading" | "uploaded" | "preparing" | "prepared" | "processing" | "processed" | "ready" | "error" | "retrying";
    branch?: string;
    "latest-published"?: boolean;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] })[]>;

  /**
   * Create a deploy
   */
  createSiteDeploy: (input: {
    /** A hash mapping file paths to SHA1 digests of the file contents. */
    files?: { [key: string]: unknown };
    /** A zip file containing the site files to deploy. Alternative to 'files'. To use this field, set Content-Type to 'application/json' and include the zip content here. Alternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).  */
    zip?: string;
    draft?: boolean;
    async?: boolean;
    functions?: { [key: string]: unknown };
    /** A hash mapping edge-function bundle formats to the code_sha of each bundle. The response's required_edge_functions lists which of these still need to be uploaded.  */
    edge_functions?: { [key: string]: unknown };
    /** The deploy's Netlify Server. A deploy has at most one. The response's required_server says whether it still needs to be uploaded.  */
    server?: { sha: string; region?: string; instance_size?: "small" | "medium" | "large"; routes?: ({ pattern?: string; literal?: string; expression?: string; methods?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS")[]; prefer_static?: boolean })[]; excluded_routes?: ({ pattern?: string; literal?: string; expression?: string })[]; runtime_version?: string; generator?: string; scale?: { min?: number; max?: number }; sticky_sessions?: boolean };
    function_schedules?: ({ name?: string; cron?: string })[];
    functions_config?: { [key: string]: { display_name?: string; generator?: string; build_data?: { [key: string]: unknown }; memory?: number; routes?: ({ pattern?: string; literal?: string; expression?: string; methods?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS")[]; prefer_static?: boolean })[]; excluded_routes?: ({ pattern?: string; literal?: string; expression?: string })[]; priority?: number; region?: string; traffic_rules?: { action?: { type?: string; config?: { to?: string; rate_limit_config?: { algorithm?: "sliding_window"; window_size?: number; window_limit?: number }; aggregate?: { keys?: ({ type?: "ip" | "domain" })[] } } } }; vcpu?: number; event_subscriptions?: (string)[] } | undefined };
    branch?: string;
    framework?: string;
    framework_version?: string;
    /** A list of deploy-specific environment variable data. Data specified this way applies only to this specific deploy and is merged into any existing environment variables set on the account and site.  Deploy-specific environment variable data takes precedence over account and site environment variable data: For example, a deploy-specific variable with the key `NODE_ENV` will take priority over any existing site- and account-level environment variable data with the key `NODE_ENV`.  Environment variable data may be provided at one of two times:  - When creating a new Deploy with deploy files (most common) - When finalizing an existing Deploy with deploy files  Once set, environment variables for a specific deploy cannot be modified. Subsequent attempts to modify environment variable data for a deploy will be ignored.  */
    environment?: ({ key: string; value: string; is_secret: boolean; scopes: ("builds" | "functions" | "runtime" | "post-processing")[] })[];
    site_id: string;
    "deploy-previews"?: boolean;
    production?: boolean;
    state?: "new" | "pending_review" | "accepted" | "rejected" | "enqueued" | "building" | "uploading" | "uploaded" | "preparing" | "prepared" | "processing" | "processed" | "ready" | "error" | "retrying";
    queryBranch?: string;
    "latest-published"?: boolean;
    title?: string;
  }, options?: { query?: { branch?: string } }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Get a site's deploy
   */
  getSiteDeploy: (input: {
    site_id: string;
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Update a deploy
   */
  updateSiteDeploy: (input: {
    /** A hash mapping file paths to SHA1 digests of the file contents. */
    files?: { [key: string]: unknown };
    /** A zip file containing the site files to deploy. Alternative to 'files'. To use this field, set Content-Type to 'application/json' and include the zip content here. Alternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).  */
    zip?: string;
    draft?: boolean;
    async?: boolean;
    functions?: { [key: string]: unknown };
    /** A hash mapping edge-function bundle formats to the code_sha of each bundle. The response's required_edge_functions lists which of these still need to be uploaded.  */
    edge_functions?: { [key: string]: unknown };
    /** The deploy's Netlify Server. A deploy has at most one. The response's required_server says whether it still needs to be uploaded.  */
    server?: { sha: string; region?: string; instance_size?: "small" | "medium" | "large"; routes?: ({ pattern?: string; literal?: string; expression?: string; methods?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS")[]; prefer_static?: boolean })[]; excluded_routes?: ({ pattern?: string; literal?: string; expression?: string })[]; runtime_version?: string; generator?: string; scale?: { min?: number; max?: number }; sticky_sessions?: boolean };
    function_schedules?: ({ name?: string; cron?: string })[];
    functions_config?: { [key: string]: { display_name?: string; generator?: string; build_data?: { [key: string]: unknown }; memory?: number; routes?: ({ pattern?: string; literal?: string; expression?: string; methods?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS")[]; prefer_static?: boolean })[]; excluded_routes?: ({ pattern?: string; literal?: string; expression?: string })[]; priority?: number; region?: string; traffic_rules?: { action?: { type?: string; config?: { to?: string; rate_limit_config?: { algorithm?: "sliding_window"; window_size?: number; window_limit?: number }; aggregate?: { keys?: ({ type?: "ip" | "domain" })[] } } } }; vcpu?: number; event_subscriptions?: (string)[] } | undefined };
    branch?: string;
    framework?: string;
    framework_version?: string;
    /** A list of deploy-specific environment variable data. Data specified this way applies only to this specific deploy and is merged into any existing environment variables set on the account and site.  Deploy-specific environment variable data takes precedence over account and site environment variable data: For example, a deploy-specific variable with the key `NODE_ENV` will take priority over any existing site- and account-level environment variable data with the key `NODE_ENV`.  Environment variable data may be provided at one of two times:  - When creating a new Deploy with deploy files (most common) - When finalizing an existing Deploy with deploy files  Once set, environment variables for a specific deploy cannot be modified. Subsequent attempts to modify environment variable data for a deploy will be ignored.  */
    environment?: ({ key: string; value: string; is_secret: boolean; scopes: ("builds" | "functions" | "runtime" | "post-processing")[] })[];
    site_id: string;
    deploy_id: string;
    commit_ref?: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Marks a deploy for deletion.
   */
  deleteSiteDeploy: (input: {
    deploy_id: string;
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Cancel a deploy
   */
  cancelSiteDeploy: (input: {
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Publishes a previous deploy of the site.
   */
  restoreSiteDeploy: (input: {
    site_id: string;
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * List a site's builds
   */
  listSiteBuilds: (input: {
    site_id: string;
    /** Filter builds by commit SHA (full SHA only; abbreviated SHAs not supported) */
    sha?: string;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; deploy_id?: string; sha?: string; done?: boolean; error?: string; created_at?: string })[]>;

  /**
   * Runs a build for a site. The build will be scheduled to run at the first opportunity, but it might not start immediately if insufficient account build capacity is available.  Files for build can be uploaded as a zipped site using one of these methods: 1. Set Content-Type to 'application/zip' and send the zip file as the raw request body 2. Set Content-Type to 'multipart/form-data' and include the zip file in the 'zip' field 
   */
  createSiteBuild: (input: {
    /** A zip file containing the site files to build. Only used with Content-Type 'multipart/form-data'. Alternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).  */
    zip?: string;
    site_id: string;
    /** If no branch is specified, it is treated as a production deploy If a branch IS specified and matches the main branch, it is also production If a branch is specified and doesn't match the main branch, it is a branch deploy */
    branch?: string;
    /** Whether to clear the build cache before building */
    clear_cache?: boolean;
    /** The commit SHA to build; when omitted, the head of the branch or pull request is fetched from the git host. Ignored for zip uploads */
    commit_sha?: string;
    /** Whether to create a draft deploy, which uses the deploy-preview context and is never published; review_id builds are always drafts */
    draft?: boolean;
    /** The build image tag to use for the build */
    image?: string;
    /** The merge/pull request ID to build; triggers a deploy preview. Ignored for zip uploads */
    review_id?: number;
    /** The build template to use for the build */
    template_id?: string;
    /** The title of the build */
    title?: string;
  }) => Promise<{ id?: string; deploy_id?: string; sha?: string; done?: boolean; error?: string; created_at?: string }>;

  /**
   * List a site's deployed branches
   */
  listSiteDeployedBranches: (input: {
    site_id: string;
  }) => Promise<({ id?: string; deploy_id?: string; name?: string; slug?: string; url?: string; ssl_url?: string })[]>;

  /**
   * [Beta] Unlinks the repo from the site.  This action will also: - Delete associated deploy keys - Delete outgoing webhooks for the repo - Delete the site's build hooks
   */
  unlinkSiteRepo: (input: {
    site_id: string;
  }) => Promise<{ id?: string; state?: string; plan?: string; name?: string; custom_domain?: string; domain_aliases?: (string)[]; branch_deploy_custom_domain?: string; deploy_preview_custom_domain?: string; password?: string; notification_email?: string; url?: string; ssl_url?: string; admin_url?: string; screenshot_url?: string; created_at?: string; updated_at?: string; user_id?: string; session_id?: string; ssl?: boolean; force_ssl?: boolean; managed_dns?: boolean; deploy_url?: string; published_deploy?: { id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }; account_id?: string; account_name?: string; account_slug?: string; git_provider?: string; deploy_hook?: string; capabilities?: { [key: string]: { [key: string]: unknown } | undefined }; processing_settings?: { html?: { pretty_urls?: boolean } }; build_settings?: { id?: number; provider?: string; deploy_key_id?: string; repo_path?: string; repo_branch?: string; dir?: string; functions_dir?: string; cmd?: string; allowed_branches?: (string)[]; public_repo?: boolean; private_logs?: boolean; repo_url?: string; env?: { [key: string]: string | undefined }; installation_id?: number; stop_builds?: boolean }; id_domain?: string; default_hooks_data?: { access_token?: string }; build_image?: string; prerender?: string; functions_region?: string; prevent_non_git_prod_deploys?: boolean }>;

  /**
   * Re-enables a site that was previously disabled by the user. Sites that were disabled for usage exceeded or marked as spam cannot be re-enabled via this endpoint.
   */
  enableSite: (input: {
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Disables a site, preventing it from serving content. The site can be re-enabled later using the enable endpoint.
   */
  disableSite: (input: {
    site_id: string;
    /** Reason for disabling the site */
    reason: string;
  }) => Promise<undefined>;

  /**
   * Get a build
   */
  getSiteBuild: (input: {
    build_id: string;
  }) => Promise<{ id?: string; deploy_id?: string; sha?: string; done?: boolean; error?: string; created_at?: string }>;

  /**
   * Add a message to a build log
   */
  updateSiteBuildLog: (input: {
    message?: string;
    error?: boolean;
    section?: "initializing" | "building" | "deploying" | "cleanup" | "postprocessing";
    build_id: string;
  }) => Promise<undefined>;

  /**
   * Mark a build as started
   */
  notifyBuildStart: (input: {
    build_id: string;
    buildbot_version?: string;
    build_version?: string;
    task_id?: string;
  }) => Promise<undefined>;

  /**
   * Get a site's DNS configuration
   */
  getDnsForSite: (input: {
    site_id: string;
  }) => Promise<({ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean })[]>;

  /**
   * Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.
   */
  configureDnsForSite: (input: {
    site_id: string;
  }) => Promise<({ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean })[]>;

  /**
   * Rolls back the production deploy to the deploy referenced by its `rollback_id`. Does nothing if the current production deploy has no `rollback_id`.
   */
  rollbackSiteDeploy: (input: {
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Get a deploy
   */
  getDeploy: (input: {
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Marks a deploy for deletion.
   */
  deleteDeploy: (input: {
    deploy_id: string;
  }) => Promise<undefined>;

  /**
   * Updates the deploy validations report for a deploy.
   */
  updateDeployValidations: (input: {
    secrets_scan?: { [key: string]: unknown };
    /** The ID of the deploy */
    deploy_id: string;
  }) => Promise<{ id?: string; deploy_id?: string; secret_scan_result?: { scannedFilesCount?: number; secretsScanMatches?: (string)[] } }>;

  /**
   * Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.
   */
  lockDeploy: (input: {
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * Unlock a deploy
   */
  unlockDeploy: (input: {
    deploy_id: string;
  }) => Promise<{ id?: string; site_id?: string; user_id?: string; build_id?: string; state?: string; name?: string; url?: string; ssl_url?: string; admin_url?: string; deploy_url?: string; deploy_ssl_url?: string; screenshot_url?: string; review_id?: number; draft?: boolean; required?: (string)[]; required_functions?: (string)[]; required_edge_functions?: (string)[]; required_server?: (string)[]; error_message?: string; branch?: string; commit_ref?: string; commit_url?: string; skipped?: boolean; created_at?: string; updated_at?: string; published_at?: string; title?: string; context?: string; locked?: boolean; review_url?: string; framework?: string; skew_protection_token?: string; function_schedules?: ({ name?: string; cron?: string })[]; functions_region?: string; functions_region_overrides?: ({ name?: string; region?: string })[] }>;

  /**
   * List a deploy's files
   */
  listDeployFiles: (input: {
    deploy_id: string;
  }) => Promise<({ id?: string; path?: string; sha?: string; mime_type?: string; size?: number })[]>;

  /**
   * Returns the file's details. With `raw` set to `true`, returns the file's contents instead, with the file's MIME type.
   */
  getDeployFileByPathName: (input: {
    deploy_id: string;
    path: string;
    raw?: boolean;
  }) => Promise<{ id?: string; path?: string; sha?: string; mime_type?: string; size?: number }>;

  /**
   * Upload a deploy file
   */
  uploadDeployFile: (input: {
    body: string;
    deploy_id: string;
    path: string;
    size?: number;
  }) => Promise<{ id?: string; path?: string; sha?: string; mime_type?: string; size?: number }>;

  /**
   * Upload a deploy function
   */
  uploadDeployFunction: (input: {
    body: string;
    deploy_id: string;
    name: string;
    runtime?: string;
    invocation_mode?: string;
    timeout?: number;
    size?: number;
    "X-Nf-Retry-Count"?: number;
  }, options?: { headers?: { "X-Nf-Retry-Count"?: number } }) => Promise<{ id?: string; name?: string; sha?: string; region?: string }>;

  /**
   * Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy declared in its `server` property. 
   */
  uploadDeployServer: (input: {
    body: string;
    deploy_id: string;
    code_sha: string;
    size?: number;
    "X-Nf-Retry-Count"?: number;
  }, options?: { headers?: { "X-Nf-Retry-Count"?: number } }) => Promise<undefined>;

  /**
   * Upload a deploy's edge functions bundle
   */
  uploadDeployEdgeFunction: (input: {
    body: string;
    deploy_id: string;
    code_sha: string;
    "X-Nf-Retry-Count"?: number;
  }, options?: { headers?: { "X-Nf-Retry-Count"?: number } }) => Promise<undefined>;

  /**
   * This is an internal-only endpoint.
   */
  updatePlugin: (input: {
    pinned_version?: string;
    site_id: string;
    package: string;
  }) => Promise<{ package?: string; pinned_version?: string }>;

  /**
   * This is an internal-only endpoint.
   */
  getLatestPluginRuns: (input: {
    site_id: string;
    packages: (string)[];
    state?: string;
  }) => Promise<({ package?: string; version?: string; state?: string; reporting_event?: string; title?: string; summary?: string; text?: string } & { deploy_id?: string })[]>;

  /**
   * This is an internal-only endpoint.
   */
  createPluginRun: (input: {
    package?: string;
    version?: string;
    state?: string;
    reporting_event?: string;
    title?: string;
    summary?: string;
    text?: string;
    deploy_id: string;
  }) => Promise<{ package?: string; version?: string; state?: string; reporting_event?: string; title?: string; summary?: string; text?: string } & { deploy_id?: string }>;

  /**
   * List a form's submissions
   */
  listFormSubmissions: (input: {
    form_id: string;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; number?: number; email?: string; name?: string; first_name?: string; last_name?: string; company?: string; summary?: string; body?: string; data?: { [key: string]: unknown }; created_at?: string; site_url?: string })[]>;

  /**
   * Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.
   */
  listHooksBySiteId: (input: {
    site_id: string;
    /** Only return hooks attached to this form. */
    form_id?: string;
    /** Only return hooks for this event name. */
    event?: string;
  }) => Promise<({ id?: string; site_id?: string; type?: string; event?: string; data?: { [key: string]: unknown }; created_at?: string; updated_at?: string; disabled?: boolean })[]>;

  /**
   * Create an outgoing hook
   */
  createHookBySiteId: (input: {
    id?: string;
    site_id?: string;
    type?: string;
    event?: string;
    data?: { [key: string]: unknown };
    created_at?: string;
    updated_at?: string;
    disabled?: boolean;
    querySiteId: string;
  }, options?: { query: { site_id: string } }) => Promise<{ id?: string; site_id?: string; type?: string; event?: string; data?: { [key: string]: unknown }; created_at?: string; updated_at?: string; disabled?: boolean }>;

  /**
   * Get an outgoing hook
   */
  getHook: (input: {
    hook_id: string;
  }) => Promise<{ id?: string; site_id?: string; type?: string; event?: string; data?: { [key: string]: unknown }; created_at?: string; updated_at?: string; disabled?: boolean }>;

  /**
   * Update an outgoing hook
   */
  updateHook: (input: {
    id?: string;
    site_id?: string;
    type?: string;
    event?: string;
    data?: { [key: string]: unknown };
    created_at?: string;
    updated_at?: string;
    disabled?: boolean;
    hook_id: string;
  }) => Promise<{ id?: string; site_id?: string; type?: string; event?: string; data?: { [key: string]: unknown }; created_at?: string; updated_at?: string; disabled?: boolean }>;

  /**
   * Delete an outgoing hook
   */
  deleteHook: (input: {
    hook_id: string;
  }) => Promise<undefined>;

  /**
   * Re-enables an outgoing hook that was disabled after repeated delivery errors.
   */
  enableHook: (input: {
    hook_id: string;
  }) => Promise<{ id?: string; site_id?: string; type?: string; event?: string; data?: { [key: string]: unknown }; created_at?: string; updated_at?: string; disabled?: boolean }>;

  /**
   * Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.
   */
  listHookTypes: (input: {
    /** Only return the hook types available to this site. */
    site_id?: string;
  }) => Promise<({ name?: string; events?: (string)[]; fields?: ({ [key: string]: unknown })[] })[]>;

  /**
   * List plans available for new teams
   */
  listAccountTypesForUser: () => Promise<({ id?: string; name?: string; description?: string; capabilities?: { [key: string]: unknown }; monthly_dollar_price?: number; yearly_dollar_price?: number; monthly_seats_addon_dollar_price?: number; yearly_seats_addon_dollar_price?: number })[]>;

  /**
   * List the current user's teams
   */
  listAccountsForUser: (input: {
    minimal?: boolean;
  }) => Promise<({ id?: string; name?: string; slug?: string; type?: string; capabilities?: { sites?: { included?: number; used?: number }; collaborators?: { included?: number; used?: number } }; billing_name?: string; billing_email?: string; billing_details?: string; billing_period?: string; payment_method_id?: string; type_name?: string; type_id?: string; owner_ids?: (string)[]; roles_allowed?: (string)[]; created_at?: string; updated_at?: string })[]>;

  /**
   * Get a team
   */
  getAccount: (input: {
    account_id: string;
  }) => Promise<{ id?: string; name?: string; slug?: string; type?: string; capabilities?: { sites?: { included?: number; used?: number }; collaborators?: { included?: number; used?: number } }; billing_name?: string; billing_email?: string; billing_details?: string; billing_period?: string; payment_method_id?: string; type_name?: string; type_id?: string; owner_ids?: (string)[]; roles_allowed?: (string)[]; created_at?: string; updated_at?: string }>;

  /**
   * List a team's audit log events
   */
  listAccountAuditEvents: (input: {
    account_id: string;
    query?: string;
    log_type?: string;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; account_id?: string; payload?: { actor_id?: string; actor_name?: string; actor_email?: string; action?: string; timestamp?: string; log_type?: string; [key: string]: { [key: string]: unknown } | string | undefined } })[]>;

  /**
   * Starts an agent run on the site.
   */
  createSiteAgentRunner: (input: {
    prompt: string;
    /** Branch to start from. Defaults to the site's production branch. */
    branch?: string;
    /** Deploy to start from. Takes precedence over `branch`. */
    deploy_id?: string;
    /** Agent to run, for example `claude` or `codex`. */
    agent?: string;
    /** Model for the agent to use. Omit to let Netlify choose. */
    model?: string;
    /** Reasoning effort. Omit to let the agent decide. */
    effort?: "low" | "medium" | "high";
    /** `normal` (the default) changes code; `ask` answers questions without changing code. */
    mode?: "normal" | "ask";
    /** The site's ID or one of its hostnames. */
    site_id: string;
  }) => Promise<{ id?: string; site_id?: string; parent_agent_runner_id?: string; state?: string; created_at?: string; updated_at?: string; done_at?: string; title?: string; branch?: string; result_branch?: string; pr_url?: string; pr_branch?: string; pr_state?: string; pr_number?: number; pr_is_being_created?: boolean; pr_error?: string; current_task?: string; result_diff?: string; sha?: string; merge_commit_sha?: string; merge_commit_error?: string; merge_commit_is_being_created?: boolean; base_deploy_id?: string; attached_file_keys?: (string)[]; active_session_created_at?: string; has_result_diff?: boolean; latest_session_deploy_id?: string; latest_session_deploy_url?: string; preview_state?: string; user?: { id?: string; full_name?: string; email?: string; avatar_url?: string } }>;

  /**
   * Get a form submission
   */
  listFormSubmission: (input: {
    submission_id: string;
    query?: string;
    page?: number;
    per_page?: number;
  }) => Promise<({ id?: string; number?: number; email?: string; name?: string; first_name?: string; last_name?: string; company?: string; summary?: string; body?: string; data?: { [key: string]: unknown }; created_at?: string; site_url?: string })[]>;

  /**
   * Delete a form submission
   */
  deleteSubmission: (input: {
    submission_id: string;
  }) => Promise<undefined>;

  /**
   * Create an add-on instance
   */
  createServiceInstance: (input: {
    body: { [key: string]: unknown };
    site_id: string;
    addon: string;
  }) => Promise<{ id?: string; url?: string; config?: { [key: string]: unknown }; external_attributes?: { [key: string]: unknown }; service_slug?: string; service_path?: string; service_name?: string; env?: { [key: string]: unknown }; snippets?: ({ [key: string]: unknown })[]; auth_url?: string; created_at?: string; updated_at?: string }>;

  /**
   * Get an add-on instance
   */
  showServiceInstance: (input: {
    site_id: string;
    addon: string;
    instance_id: string;
  }) => Promise<{ id?: string; url?: string; config?: { [key: string]: unknown }; external_attributes?: { [key: string]: unknown }; service_slug?: string; service_path?: string; service_name?: string; env?: { [key: string]: unknown }; snippets?: ({ [key: string]: unknown })[]; auth_url?: string; created_at?: string; updated_at?: string }>;

  /**
   * Update an add-on instance
   */
  updateServiceInstance: (input: {
    body: { [key: string]: unknown };
    site_id: string;
    addon: string;
    instance_id: string;
  }) => Promise<undefined>;

  /**
   * Delete an add-on instance
   */
  deleteServiceInstance: (input: {
    site_id: string;
    addon: string;
    instance_id: string;
  }) => Promise<undefined>;

  /**
   * Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.
   */
  getIdentityUser: (input: {
    site_id: string;
    /** The site's Identity instance ID, returned as `identity_instance_id` by `getSite`. */
    identity_id: string;
    /** The Identity user's UUID. */
    user_id: string;
  }) => Promise<{ id?: string; email?: string; aud?: string; role?: string; confirmed_at?: string; invited_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; app_metadata?: { provider?: string; roles?: (string)[] }; user_metadata?: { [key: string]: unknown }; created_at?: string; updated_at?: string }>;

  /**
   * Returns the one Identity user with this exact email. Matching ignores case and trailing spaces. Partial matches and pagination are not supported, and an unknown email returns 404. Agent runner tokens receive the same restricted fields as `getIdentityUser`.
   */
  lookupIdentityUser: (input: {
    email: string;
    site_id: string;
    /** The site's Identity instance ID, returned as `identity_instance_id` by `getSite`. */
    identity_id: string;
  }) => Promise<{ id?: string; email?: string; aud?: string; role?: string; confirmed_at?: string; invited_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; app_metadata?: { provider?: string; roles?: (string)[] }; user_metadata?: { [key: string]: unknown }; created_at?: string; updated_at?: string }>;

  /**
   * Get the current user
   */
  getCurrentUser: () => Promise<{ id?: string; uid?: string; full_name?: string; avatar_url?: string; email?: string; affiliate_id?: string; site_count?: number; created_at?: string; last_login?: string; login_providers?: (string)[]; onboarding_progress?: { slides?: string } }>;

  /**
   * Returns the DNS zones for the team given by `account_slug`, or all DNS zones the current user can access.
   */
  getDnsZones: (input: {
    account_slug?: string;
  }) => Promise<({ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean })[]>;

  /**
   * Create a DNS zone
   */
  createDnsZone: (input: {
    account_slug?: string;
    site_id?: string;
    name?: string;
  }) => Promise<{ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean }>;

  /**
   * Get a DNS zone
   */
  getDnsZone: (input: {
    zone_id: string;
  }) => Promise<{ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean }>;

  /**
   * Delete a DNS zone
   */
  deleteDnsZone: (input: {
    zone_id: string;
  }) => Promise<undefined>;

  /**
   * Transfer a DNS zone to another team
   */
  transferDnsZone: (input: {
    zone_id: string;
    /** the account of the dns zone */
    account_id: string;
    /** the account you want to transfer the dns zone to */
    transfer_account_id: string;
    /** the user you want to transfer the dns zone to */
    transfer_user_id: string;
  }) => Promise<{ id?: string; name?: string; errors?: (string)[]; supported_record_types?: (string)[]; user_id?: string; created_at?: string; updated_at?: string; records?: ({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]; dns_servers?: (string)[]; account_id?: string; site_id?: string; account_slug?: string; account_name?: string; domain?: string; ipv6_enabled?: boolean; dedicated?: boolean }>;

  /**
   * List a DNS zone's records
   */
  getDnsRecords: (input: {
    zone_id: string;
  }) => Promise<({ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean })[]>;

  /**
   * Create a DNS record
   */
  createDnsRecord: (input: {
    type?: string;
    hostname?: string;
    value?: string;
    ttl?: number;
    priority?: number;
    weight?: number;
    port?: number;
    flag?: number;
    tag?: string;
    zone_id: string;
  }) => Promise<{ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean }>;

  /**
   * Get a DNS record
   */
  getIndividualDnsRecord: (input: {
    zone_id: string;
    dns_record_id: string;
  }) => Promise<{ id?: string; hostname?: string; type?: string; value?: string; ttl?: number; priority?: number; dns_zone_id?: string; site_id?: string; flag?: number; tag?: string; managed?: boolean }>;

  /**
   * Delete a DNS record
   */
  deleteDnsRecord: (input: {
    zone_id: string;
    dns_record_id: string;
  }) => Promise<undefined>;

  /**
   * List a site's dev server hooks
   */
  listSiteDevServerHooks: (input: {
    site_id: string;
  }) => Promise<({ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string; type?: "new_dev_server" | "content_refresh" })[]>;

  /**
   * Create a dev server hook
   */
  createSiteDevServerHook: (input: {
    title?: string;
    branch?: string;
    type?: "new_dev_server" | "content_refresh";
    site_id: string;
  }) => Promise<{ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string; type?: "new_dev_server" | "content_refresh" }>;

  /**
   * Get a dev server hook
   */
  getSiteDevServerHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<{ id?: string; title?: string; branch?: string; url?: string; site_id?: string; created_at?: string; type?: "new_dev_server" | "content_refresh" }>;

  /**
   * Update a dev server hook
   */
  updateSiteDevServerHook: (input: {
    title?: string;
    branch?: string;
    type?: "new_dev_server" | "content_refresh";
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * Delete a dev server hook
   */
  deleteSiteDevServerHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * List a site's agent runner hooks
   */
  listSiteAgentRunnerHooks: (input: {
    site_id: string;
  }) => Promise<({ id?: string; site_id?: string; title?: string; branch?: string; prompt?: string; agent?: string; url?: string; msg?: string; created_at?: string })[]>;

  /**
   * Create an agent runner hook
   */
  createSiteAgentRunnerHook: (input: {
    title?: string;
    branch?: string;
    prompt?: string;
    agent?: string;
    site_id: string;
  }) => Promise<{ id?: string; site_id?: string; title?: string; branch?: string; prompt?: string; agent?: string; url?: string; msg?: string; created_at?: string } & { secret?: string }>;

  /**
   * Get an agent runner hook
   */
  getSiteAgentRunnerHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<{ id?: string; site_id?: string; title?: string; branch?: string; prompt?: string; agent?: string; url?: string; msg?: string; created_at?: string }>;

  /**
   * Update an agent runner hook
   */
  updateSiteAgentRunnerHook: (input: {
    title?: string;
    branch?: string;
    prompt?: string;
    agent?: string;
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * Delete an agent runner hook
   */
  deleteSiteAgentRunnerHook: (input: {
    site_id: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * Returns an AI Gateway token for a specific site
   */
  getAiGatewayToken: (input: {
    /** The site ID */
    site_id: string;
  }) => Promise<{ token?: string; url?: string; expires_at?: number }>;

  /**
   * Returns an AI Gateway token scoped to an account
   */
  getAccountAiGatewayToken: (input: {
    /** The account ID */
    account_id: string;
  }) => Promise<{ token?: string; url?: string; expires_at?: number }>;

  /**
   * Returns the database connection string for the specified site.
   */
  getSiteDatabase: (input: {
    site_id: string;
    /** The database role to use for the connection string. Defaults to netlifydb_owner if not specified. */
    role?: "netlifydb_owner" | "netlifydb_readonly";
  }) => Promise<{ connection_string?: string }>;

  /**
   * Creates a new database for the specified site. If a database already exists, returns the existing connection string. The database region defaults to the site's functions region if not specified.
   */
  createSiteDatabase: (input: {
    /** The region where the database should be created. Defaults to the site's functions region if not specified. */
    region?: string;
    site_id: string;
  }) => Promise<{ connection_string?: string }>;

  /**
   * Deletes the database and all associated branches and snapshots for the specified site.
   */
  deleteSiteDatabase: (input: {
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Creates a new database branch. If a branch already exists for the specified branch ID, returns the existing connection string.
   */
  createSiteDatabaseBranch: (input: {
    /** The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified. */
    parent_branch_id?: string;
    /** The branch identifier */
    branch_id: string;
    /** Arbitrary metadata to associate with the branch */
    metadata?: { [key: string]: unknown };
    site_id: string;
  }) => Promise<{ connection_string?: string; metadata?: { [key: string]: unknown } }>;

  /**
   * Returns all branches for the site's database with compute status and metadata.
   */
  listSiteDatabaseBranches: (input: {
    site_id: string;
  }) => Promise<{ branches?: ({ branch_id?: string; name?: string; connection_string?: string; state?: "init" | "creating" | "resetting" | "ready" | "archived"; logical_size_bytes?: number; created_at?: string; updated_at?: string; last_active_at?: string; compute?: { current_state?: "active" | "idle"; autoscaling_limit_min_cu?: number; autoscaling_limit_max_cu?: number; suspend_timeout_seconds?: number; last_active?: string }; metadata?: { [key: string]: unknown } })[] }>;

  /**
   * Returns the database branch connection string for a specific branch.
   */
  getSiteDatabaseBranch: (input: {
    site_id: string;
    /** The branch ID */
    branch_id: string;
    /** The database role to use for the connection string. Defaults to netlifydb_owner if not specified. */
    role?: "netlifydb_owner" | "netlifydb_readonly";
  }) => Promise<{ connection_string?: string; metadata?: { [key: string]: unknown } }>;

  /**
   * Deletes a database branch.
   */
  deleteSiteDatabaseBranch: (input: {
    site_id: string;
    /** The branch ID */
    branch_id: string;
  }) => Promise<undefined>;

  /**
   * Resets a non-production database branch by re-forking it from a source branch (defaults to the production branch). If the target branch is already in sync with the source, returns the existing connection string without performing a reset, unless `force=true` is passed. The production branch cannot be reset.
   */
  resetSiteDatabaseBranch: (input: {
    /** The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified. */
    source_branch_id?: string;
    site_id: string;
    /** The branch ID to reset */
    branch_id: string;
    /** If true, resets the branch even when it is already in sync with the source. */
    force?: boolean;
    /** The database role to use for the returned connection string. Defaults to netlifydb_owner if not specified. */
    role?: "netlifydb_owner" | "netlifydb_readonly";
  }) => Promise<{ reset?: boolean; connection_string?: string; metadata?: { [key: string]: unknown } }>;

  /**
   * Sets compute settings for a specific database branch, overriding project-level settings. Requires a Pro or higher plan.
   */
  setSiteDatabaseBranchComputeSettings: (input: {
    /** Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu. */
    min_cu?: number;
    /** Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0. */
    max_cu?: number;
    /** Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value. */
    sleep_timeout_seconds?: number;
    site_id: string;
    /** The branch ID */
    branch_id: string;
  }) => Promise<{ min_cu?: number; max_cu?: number; sleep_timeout_seconds?: number }>;

  /**
   * Returns the project-level compute settings for the database. Returns effective settings (custom or tier defaults). Requires a Pro or higher plan.
   */
  getSiteDatabaseComputeSettings: (input: {
    site_id: string;
  }) => Promise<{ min_cu?: number; max_cu?: number; sleep_timeout_seconds?: number }>;

  /**
   * Sets project-level compute settings for the database. Applied to new branches. Can be overridden per-branch. Requires a Pro or higher plan.
   */
  setSiteDatabaseComputeSettings: (input: {
    /** Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu. */
    min_cu?: number;
    /** Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0. */
    max_cu?: number;
    /** Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value. */
    sleep_timeout_seconds?: number;
    site_id: string;
  }) => Promise<{ min_cu?: number; max_cu?: number; sleep_timeout_seconds?: number }>;

  /**
   * Resets project-level compute settings to tier defaults. Requires a Pro or higher plan.
   */
  clearSiteDatabaseComputeSettings: (input: {
    site_id: string;
  }) => Promise<undefined>;

  /**
   * Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.
   */
  listSiteDatabaseMigrations: (input: {
    site_id: string;
    /** The branch ID to list migrations for. Defaults to "production" if not specified. */
    branch?: string;
  }) => Promise<{ migrations?: ({ version?: number; name?: string; path?: string; applied?: boolean })[] }>;

  /**
   * Returns the contents of a named migration for the specified branch.
   */
  getSiteDatabaseMigration: (input: {
    site_id: string;
    /** The migration name */
    name: string;
    /** The branch ID to look up the migration on. Defaults to the currently published deploy's branch. */
    branch?: string;
  }) => Promise<{ version?: number; name?: string; path?: string; content?: string }>;

  /**
   * Runs database migrations for the specified deploy. Finds the deploy and determines the appropriate branch.
   */
  runSiteDatabaseMigrations: (input: {
    /** If true, validates migrations without applying them. */
    dry_run?: boolean;
    site_id: string;
    /** The deploy ID to run migrations for */
    deploy_id: string;
  }) => Promise<undefined>;

  /**
   * Creates a point-in-time snapshot of a database branch. Defaults to the production branch if no branch name is specified.
   */
  createSiteDatabaseSnapshot: (input: {
    /** The ID of the branch to snapshot. Defaults to "production" if not specified. */
    branch_id?: string;
    /** A name for the snapshot */
    name?: string;
    /** Metadata associated with a snapshot */
    metadata?: { deploy?: { [key: string]: unknown }; source?: string };
    site_id: string;
  }) => Promise<{ id?: string; source_branch_id?: string; manual?: boolean; created_at?: string; expires_at?: string; timestamp?: string; metadata?: { deploy?: { [key: string]: unknown }; source?: string } }>;

  /**
   * Returns all snapshots for the site's database.
   */
  listSiteDatabaseSnapshots: (input: {
    site_id: string;
  }) => Promise<{ snapshots?: ({ id?: string; source_branch_id?: string; manual?: boolean; created_at?: string; expires_at?: string; timestamp?: string; metadata?: { deploy?: { [key: string]: unknown }; source?: string } })[] }>;

  /**
   * Deletes a database snapshot.
   */
  deleteSiteDatabaseSnapshot: (input: {
    site_id: string;
    /** The snapshot ID */
    snapshot_id: string;
  }) => Promise<undefined>;

  /**
   * Restores a snapshot to a database branch. Defaults to the production branch if no branch_name is specified.
   */
  restoreSiteDatabaseSnapshot: (input: {
    /** The ID of the branch to restore the snapshot to. Defaults to "production" if not specified. */
    branch_id?: string;
    site_id: string;
    /** The snapshot ID to restore */
    snapshot_id: string;
  }) => Promise<undefined>;
};


