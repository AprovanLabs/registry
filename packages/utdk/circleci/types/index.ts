import type { BundleDiff, ClaimResponse, Component, Context, ContextList, ContextProjectRestrictionsList, CreateWebhookScope, Decision, DecisionLog, DecisionSettings, DeleteContextResponse, DeleteEnvVar, EnvVarList, Environment, Exporter, ExporterList, GetJobResponse, GetUsageExportJobStatus, Group, Groups, JsonDuration, PaginatedComponentList, PaginatedComponentVersionList, PaginatedEnvironmentList, PipelineDefinition, PipelineDefinitionDeleted, PipelineDefinitionList, PipelineNotTriggeredResponse, PipelineValues, Policy, PolicyBundle, ProjectSettings, RestrictionCreated, RestrictionDeleted, RollbackProjectResponse, Trigger, TriggerDeleted, TriggerEventPreset, TriggerList, UpdateEnvVar, UsageExportJob, Webhook, WebhookDeleted, WebhookList, Workflow } from "./schemas.js";

export type CircleciClient = {
  /**
   * Get summary metrics and trends for a project at workflow and branch level.              Workflow runs going back at most 90 days are included in the aggregation window.              Trends are only supported upto last 30 days.              Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.
   */
  getProjectWorkflowsPageData: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The time window used to calculate summary metrics. If not provided, defaults to last-90-days */
    "reporting-window"?: "last-7-days" | "last-90-days" | "last-24-hours" | "last-30-days" | "last-60-days";
    /** The names of VCS branches to include in branch-level workflow metrics. */
    branches?: { [key: string]: unknown };
    /** The names of workflows to include in workflow-level metrics. */
    "workflow-names"?: { [key: string]: unknown };
  }) => Promise<{ org_id?: unknown; project_id?: unknown; project_data?: { metrics: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number }; trends: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number } }; project_workflow_data?: ({ workflow_name: string; metrics: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number }; trends: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number } })[]; project_workflow_branch_data?: ({ workflow_name: string; branch: string; metrics: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number }; trends: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number } })[]; all_branches?: (string)[]; all_workflows?: (string)[] }>;

  /**
   * Same as getProjectWorkflowsPageData, but takes reporting-window, branches and workflow-names in a JSON request body instead of the query string.              Workflow runs going back at most 90 days are included in the aggregation window.              Trends are only supported upto last 30 days.              Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.
   */
  getProjectWorkflowsPageDataByFilters: (input: {
    /** The time window used to calculate summary metrics. If not provided, defaults to last-90-days */
    "reporting-window"?: "last-7-days" | "last-90-days" | "last-24-hours" | "last-30-days" | "last-60-days";
    /** The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch. */
    branches?: (string)[];
    /** The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows. */
    "workflow-names"?: (string)[];
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ org_id?: unknown; project_id?: unknown; project_data?: { metrics: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number }; trends: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number } }; project_workflow_data?: ({ workflow_name: string; metrics: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number }; trends: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number } })[]; project_workflow_branch_data?: ({ workflow_name: string; branch: string; metrics: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number }; trends: { total_credits_used: number; p95_duration_secs: number; total_runs: number; success_rate: number } })[]; all_branches?: (string)[]; all_workflows?: (string)[] }>;

  /**
   * Get timeseries data for all jobs within a workflow. Hourly granularity data is only retained for 48 hours while daily granularity data is retained for 90 days.
   */
  getJobTimeseries: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the workflow. */
    "workflow-name": string;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
    /** The granularity for which to query timeseries data. */
    granularity?: "daily" | "hourly";
    /** Include only executions that started at or after this date. This must be specified if an end-date is provided. */
    "start-date"?: string;
    /** Include only executions that started before this date. This date can be at most 90 days after the start-date. */
    "end-date"?: string;
  }) => Promise<{ next_page_token: string; items: ({ name: string; min_started_at: string; max_ended_at: string; timestamp: string; metrics: { total_runs: number; failed_runs: number; successful_runs: number; throughput: number; median_credits_used: number; total_credits_used: number; duration_metrics: { min: number; median: number; max: number; p95: number; total: number } } })[] }>;

  /**
   * Gets aggregated summary metrics with trends for the entire org.               Also gets aggregated metrics and trends for each project belonging to the org.
   */
  getOrgSummaryData: (input: {
    /** Org slug in the form `vcs-slug/org-name`. The `/` characters may be URL-escaped. */
    "org-slug": string;
    /** The time window used to calculate summary metrics. If not provided, defaults to last-90-days */
    "reporting-window"?: "last-7-days" | "last-90-days" | "last-24-hours" | "last-30-days" | "last-60-days";
    /** List of project names. */
    "project-names"?: { [key: string]: unknown };
  }) => Promise<{ org_data: { metrics: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number }; trends: { total_runs: number; total_duration_secs: number; total_credits_used: number; success_rate: number; throughput: number } }; org_project_data: ({ project_name: string; metrics: { total_credits_used: number; total_duration_secs: number; total_runs: number; success_rate: number }; trends: { total_credits_used: number; total_duration_secs: number; total_runs: number; success_rate: number } })[]; all_projects: (string)[] }>;

  /**
   * Get a list of all branches for a specified project. The list will only contain branches currently available within Insights. The maximum number of branches returned by this endpoint is 5,000.
   */
  getAllInsightsBranches: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of a workflow. If not passed we will scope the API call to the project. */
    "workflow-name"?: string;
  }) => Promise<{ org_id: unknown; project_id: unknown; branches: (string)[] }>;

  /**
   * Get a list of flaky tests for a given project. Flaky tests are branch agnostic.              A flaky test is a test that passed and failed in the same commit.
   */
  getFlakyTests: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ "flaky-tests": ({ "time-wasted"?: number & number; "workflow-created-at": string; "workflow-id": unknown; classname: string; "pipeline-number": number & number; "workflow-name": string; "test-name": string; "job-name": string; "job-number": number & number; "times-flaked": number; source: string; file: string })[]; "total-flaky-tests": number }>;

  /**
   * Get summary metrics for a project's workflows.  Workflow runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours.  Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.
   */
  getProjectWorkflowMetrics: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
    /** Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter. */
    "all-branches"?: boolean;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
    /** The time window used to calculate summary metrics. If not provided, defaults to last-90-days */
    "reporting-window"?: "last-7-days" | "last-90-days" | "last-24-hours" | "last-30-days" | "last-60-days";
  }) => Promise<{ items: ({ name: string; metrics: { total_runs: number; successful_runs: number; mttr: number; total_credits_used: number; failed_runs: number; success_rate: number; duration_metrics: { min: number; mean: number; median: number; p95: number; max: number; standard_deviation: number }; total_recoveries: number; throughput: number }; window_start: string; window_end: string; project_id: unknown })[]; next_page_token: string }>;

  /**
   * Get recent runs of a workflow. Runs going back at most 90 days are returned. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.
   */
  getProjectWorkflowRuns: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the workflow. */
    "workflow-name": string;
    /** Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter. */
    "all-branches"?: boolean;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
    /** Include only executions that started at or after this date. This must be specified if an end-date is provided. */
    "start-date"?: string;
    /** Include only executions that started before this date. This date can be at most 90 days after the start-date. */
    "end-date"?: string;
  }) => Promise<{ items: ({ id: string; branch: string; duration: number; created_at: string; stopped_at: string; credits_used: number; status: "success" | "failed" | "error" | "canceled" | "unauthorized"; is_approval: boolean })[]; next_page_token: string }>;

  /**
   * Get summary metrics for a project workflow's jobs. Job runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.
   */
  getProjectWorkflowJobMetrics: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the workflow. */
    "workflow-name": string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
    /** Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter. */
    "all-branches"?: boolean;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
    /** The time window used to calculate summary metrics. If not provided, defaults to last-90-days */
    "reporting-window"?: "last-7-days" | "last-90-days" | "last-24-hours" | "last-30-days" | "last-60-days";
    /** The name of the jobs you would like to filter from your workflow. If not specified, all workflow jobs will be returned. The job name can either be the full job name or just a substring of the job name. */
    "job-name"?: string;
  }) => Promise<{ items: ({ name: string; metrics: { total_runs: number; failed_runs: number; successful_runs: number; duration_metrics: { min: number; mean: number; median: number; p95: number; max: number; standard_deviation: number }; success_rate: number; total_credits_used: number; throughput: number }; window_start: string; window_end: string })[]; next_page_token: string }>;

  /**
   * Get the metrics and trends for a particular workflow on a single branch or all branches
   */
  getWorkflowSummary: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the workflow. */
    "workflow-name": string;
    /** Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter. */
    "all-branches"?: boolean;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
  }) => Promise<{ metrics: { total_runs: number; successful_runs: number; mttr: number; total_credits_used: number; failed_runs: number; success_rate: number; completed_runs: number; window_start: string; duration_metrics: { min: number; mean: number; median: number; p95: number; max: number; standard_deviation: number }; window_end: string; throughput: number }; trends: { total_runs: number; failed_runs: number; success_rate: number; p95_duration_secs: number; median_duration_secs: number; total_credits_used: number; mttr: number; throughput: number }; workflow_names: (string)[] }>;

  /**
   * Get test metrics for a project's workflows. Currently tests metrics are calculated based on 10 most recent workflow runs.
   */
  getProjectWorkflowTestMetrics: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the workflow. */
    "workflow-name": string;
    /** The name of a vcs branch. If not passed we will scope the API call to the default branch. */
    branch?: string;
    /** Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter. */
    "all-branches"?: boolean;
  }) => Promise<{ average_test_count: number; most_failed_tests: ({ p95_duration: number; total_runs: number; classname: string; failed_runs: number; flaky: boolean; source: string; file: string; job_name: string; test_name: string })[]; most_failed_tests_extra: number; slowest_tests: ({ p95_duration: number; total_runs: number; classname: string; failed_runs: number; flaky: boolean; source: string; file: string; job_name: string; test_name: string })[]; slowest_tests_extra: number; total_test_runs: number; test_runs: ({ pipeline_number: number; workflow_id: unknown; success_rate: number; test_counts: { error: number; failure: number; skipped: number; success: number; total: number } })[] }>;

  /**
   * Cancel job with a given job ID.
   */
  cancelJobByJobId: (input: {
    /** The unique ID of the job. */
    "job-id": string;
  }) => Promise<{ message: string }>;

  /**
   * Provides information about the user that is currently signed in.
   */
  getCurrentUser: () => Promise<{ avatar_url: string; id: string; login: string; name: string }>;

  /**
   * Provides the set of organizations of which a user is a member or a collaborator.  The set of organizations that a user can collaborate on is composed of:  * Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub) * The parent organization of repository that the user can collaborate on, but is not necessarily a member of * The organization of the current user's account
   */
  getCollaborations: () => Promise<({ id: string; "vcs-type": string; name: string; avatar_url: string; slug: string })[]>;

  /**
   * Create a new organization. For VCS providers (GitHub/Bitbucket), this validates access and syncs org data. For standalone orgs, this creates a new CircleCI organization.
   */
  createOrganization: (input: {
    /** The name of the organization. */
    name: string;
    /** The version control system type for the organization. */
    vcs_type: "github" | "bitbucket" | "circleci";
  }) => Promise<{ id: string; name: string; slug: string; vcs_type: "github" | "bitbucket" | "circleci"; avatar_url?: string }>;

  /**
   * Retrieve an organization by slug or ID
   */
  getOrganization: (input: {
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
  }) => Promise<{ id: string; name: string; slug: string; vcs_type: "github" | "bitbucket" | "circleci"; avatar_url?: string }>;

  /**
   * Delete an organization. This action will delete all projects including all build data for the organization.
   */
  deleteOrganization: (input: {
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
  }) => Promise<{ message: string }>;

  /**
   * Create a new project. Works for all organization types.
   */
  createProject: (input: {
    /** The name of the project */
    name: string;
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
  }) => Promise<{ slug: string; name: string; id: string; organization_name: string; organization_slug: string; organization_id: string; vcs_info: { vcs_url: string; provider: "Bitbucket" | "CircleCI" | "GitHub"; default_branch: string } }>;

  /**
   * List the entries in the org's URL Orb allow-list
   */
  listUrlOrbAllowListEntries: (input: {
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
  }) => Promise<{ items: ({ id: string; name: string; prefix: unknown; auth: "github-oauth" | "none" | "bitbucket-oauth" | "github-app" })[] }>;

  /**
   * Create a new URL Orb allow-list entry
   */
  createUrlOrbAllowListEntry: (input: {
    /** Name of the URL orb allow-list entry. */
    name: string;
    /** URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry. */
    prefix: unknown;
    /** An authentication method to use for fetching URL orb references that match this allow-list entry's prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none". */
    auth: "github-oauth" | "none" | "bitbucket-oauth" | "github-app";
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
  }) => Promise<{ id: string; message: string }>;

  /**
   * Remove an entry from the org's URL orb allow-list
   */
  removeUrlOrbAllowListEntry: (input: {
    /** Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug-or-id": string;
    /** URL orb allow-list entry UUID. */
    "allow-list-entry-id": string;
  }) => Promise<{ id: string; message: string }>;

  /**
   * Returns all pipelines for the most recently built projects (max 250) you follow in an organization.
   */
  listPipelines: (input: {
    /** Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings). */
    "org-slug"?: string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
    /** Only include entries created by your user. */
    mine?: boolean;
  }) => Promise<{ items: ({ id: string; errors: ({ type: "config" | "invalid-trigger-setup" | "config-fetch" | "timeout" | "permission" | "other" | "trigger-rule" | "plan"; message: string })[]; project_slug: string; updated_at?: string; number: number; trigger_parameters?: { [key: string]: string | number | boolean | { [key: string]: unknown } | undefined }; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; created_at: string; warnings: ({ type: string; message: string; description: string; url?: string })[]; trigger: { type: "scheduled_pipeline" | "explicit" | "api" | "webhook"; received_at: string; actor: { login: string; avatar_url: string } }; vcs?: { provider_name: string; target_repository_url: string; branch?: string; review_id?: string; review_url?: string; revision: string; tag?: string; commit?: { subject: string; body: string }; origin_repository_url: string } })[]; next_page_token: string }>;

  /**
   * Continue a pipeline from the setup phase. For information on using pipeline parameters with dynamic configuration, see the [Pipeline values and parameters](https://circleci.com/docs/pipeline-variables/#pipeline-parameters-and-dynamic-configuration) docs.
   */
  continuePipeline: (input: {
    /** A pipeline continuation key. */
    "continuation-key": string;
    /** A configuration string for the pipeline. */
    configuration: string;
    /** An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length. */
    parameters?: { [key: string]: number | string | boolean | undefined };
  }) => Promise<{ message: string }>;

  /**
   * Returns a pipeline by the pipeline ID.
   */
  getPipelineById: (input: {
    /** The unique ID of the pipeline. */
    "pipeline-id": string;
  }) => Promise<{ id: string; errors: ({ type: "config" | "invalid-trigger-setup" | "config-fetch" | "timeout" | "permission" | "other" | "trigger-rule" | "plan"; message: string })[]; project_slug: string; updated_at?: string; number: number; trigger_parameters?: { [key: string]: string | number | boolean | { [key: string]: unknown } | undefined }; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; created_at: string; warnings: ({ type: string; message: string; description: string; url?: string })[]; trigger: { type: "scheduled_pipeline" | "explicit" | "api" | "webhook"; received_at: string; actor: { login: string; avatar_url: string } }; vcs?: { provider_name: string; target_repository_url: string; branch?: string; review_id?: string; review_url?: string; revision: string; tag?: string; commit?: { subject: string; body: string }; origin_repository_url: string } }>;

  /**
   * Returns a pipeline's configuration by ID.
   */
  getPipelineConfigById: (input: {
    /** The unique ID of the pipeline. */
    "pipeline-id": string;
  }) => Promise<{ source: string; compiled: string; "setup-config"?: string; "compiled-setup-config"?: string }>;

  /**
   * Returns a paginated list of workflows by pipeline ID.
   */
  listWorkflowsByPipelineId: (input: {
    /** The unique ID of the pipeline. */
    "pipeline-id": string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
  }) => Promise<{ items: ({ pipeline_id: string; canceled_by?: string; id: string; auto_rerun_number?: number; name: string; project_slug: string; errored_by?: string; tag?: "setup"; status: "success" | "running" | "not_run" | "failed" | "error" | "failing" | "on_hold" | "canceled" | "unauthorized"; started_by: string; max_auto_reruns?: number; pipeline_number: number; created_at: string; stopped_at: string })[]; next_page_token: string }>;

  /**
   * Retrieves a project by project slug.
   */
  getProjectBySlug: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ slug: string; name: string; id: string; organization_name: string; organization_slug: string; organization_id: string; vcs_info: { vcs_url: string; provider: "Bitbucket" | "CircleCI" | "GitHub"; default_branch: string } }>;

  /**
   * Deletes a project by project slug
   */
  deleteProjectBySlug: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ message: string }>;

  /**
   * Returns a sequence of checkout keys for `:project`.
   */
  listCheckoutKeys: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The fingerprint digest type to return. This may be either `md5` or `sha256`. If not passed, defaults to `md5`. */
    digest?: "sha256" | "md5";
  }) => Promise<{ items: ({ "public-key": string; type: "deploy-key" | "github-user-key"; fingerprint: string; preferred: boolean; "created-at": string })[]; next_page_token: string }>;

  /**
   * Not available to projects that use GitLab or GitHub App. Creates a new checkout key. This API request is only usable with a user API token.                            Please ensure that you have authorized your account with GitHub before creating user keys.                            This is necessary to give CircleCI the permission to create a user key associated with                            your GitHub user account. You can find this page by visiting Project Settings > Checkout SSH Keys
   */
  createCheckoutKey: (input: {
    /** The type of checkout key to create. This may be either `deploy-key` or `user-key`. */
    type: "user-key" | "deploy-key";
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ "public-key": string; type: "deploy-key" | "github-user-key"; fingerprint: string; preferred: boolean; "created-at": string }>;

  /**
   * Returns an individual checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.
   */
  getCheckoutKey: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** An SSH key fingerprint. */
    fingerprint: string;
  }) => Promise<{ "public-key": string; type: "deploy-key" | "github-user-key"; fingerprint: string; preferred: boolean; "created-at": string }>;

  /**
   * Deletes the checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.
   */
  deleteCheckoutKey: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** An SSH key fingerprint. */
    fingerprint: string;
  }) => Promise<{ message: string }>;

  /**
   * Returns four 'x' characters, in addition to the last four ASCII characters of the value, consistent with the display of environment variable values on the CircleCI website.
   */
  listEnvVars: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ items: ({ name: string; value: string; "created-at"?: unknown })[]; next_page_token: string }>;

  /**
   * Creates a new environment variable.
   */
  createEnvVar: (input: {
    /** The name of the environment variable. */
    name: string;
    /** The value of the environment variable. */
    value: string;
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ name: string; value: string; "created-at"?: unknown }>;

  /**
   * Returns the masked value of environment variable :name.
   */
  getEnvVar: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the environment variable. */
    name: string;
  }) => Promise<{ name: string; value: string; "created-at"?: unknown }>;

  /**
   * Deletes the environment variable named :name.
   */
  deleteEnvVar: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of the environment variable. */
    name: string;
  }) => Promise<{ message: string }>;

  /**
   * Cancel job with a given job number.
   */
  cancelJobByJobNumber: (input: {
    /** The number of the job. */
    "job-number": unknown;
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ message: string }>;

  /**
   * Returns all pipelines for this project.
   */
  listPipelinesForProject: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The name of a vcs branch. */
    branch?: string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
  }) => Promise<{ items: ({ id: string; errors: ({ type: "config" | "invalid-trigger-setup" | "config-fetch" | "timeout" | "permission" | "other" | "trigger-rule" | "plan"; message: string })[]; project_slug: string; updated_at?: string; number: number; trigger_parameters?: { [key: string]: string | number | boolean | { [key: string]: unknown } | undefined }; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; created_at: string; warnings: ({ type: string; message: string; description: string; url?: string })[]; trigger: { type: "scheduled_pipeline" | "explicit" | "api" | "webhook"; received_at: string; actor: { login: string; avatar_url: string } }; vcs?: { provider_name: string; target_repository_url: string; branch?: string; review_id?: string; review_url?: string; revision: string; tag?: string; commit?: { subject: string; body: string }; origin_repository_url: string } })[]; next_page_token: string }>;

  /**
   * **[This endpoint is superseded by the [new Trigger Pipeline API](#tag/Pipeline/operation/triggerPipelineRun), which supports all organization and pipeline types except GitLab.]** Triggers a new pipeline on the project. Does not support triggering pipelines integrated with GitLab or GitHub App.
   */
  triggerPipeline: (input: {
    /** The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only). */
    branch?: string;
    /** The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. */
    tag?: string;
    /** An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length. */
    parameters?: { [key: string]: number | string | boolean | undefined };
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ id: string; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; number: number; created_at: string }>;

  /**
   * Returns a sequence of all pipelines for this project triggered by the user.
   */
  listMyPipelines: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
  }) => Promise<{ items: ({ id: string; errors: ({ type: "config" | "invalid-trigger-setup" | "config-fetch" | "timeout" | "permission" | "other" | "trigger-rule" | "plan"; message: string })[]; project_slug: string; updated_at?: string; number: number; trigger_parameters?: { [key: string]: string | number | boolean | { [key: string]: unknown } | undefined }; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; created_at: string; warnings: ({ type: string; message: string; description: string; url?: string })[]; trigger: { type: "scheduled_pipeline" | "explicit" | "api" | "webhook"; received_at: string; actor: { login: string; avatar_url: string } }; vcs?: { provider_name: string; target_repository_url: string; branch?: string; review_id?: string; review_url?: string; revision: string; tag?: string; commit?: { subject: string; body: string }; origin_repository_url: string } })[]; next_page_token: string }>;

  /**
   * Returns a pipeline by the pipeline number.
   */
  getPipelineByNumber: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** The number of the pipeline. */
    "pipeline-number": unknown;
  }) => Promise<{ id: string; errors: ({ type: "config" | "invalid-trigger-setup" | "config-fetch" | "timeout" | "permission" | "other" | "trigger-rule" | "plan"; message: string })[]; project_slug: string; updated_at?: string; number: number; trigger_parameters?: { [key: string]: string | number | boolean | { [key: string]: unknown } | undefined }; state: "created" | "errored" | "setup-pending" | "setup" | "pending"; created_at: string; warnings: ({ type: string; message: string; description: string; url?: string })[]; trigger: { type: "scheduled_pipeline" | "explicit" | "api" | "webhook"; received_at: string; actor: { login: string; avatar_url: string } }; vcs?: { provider_name: string; target_repository_url: string; branch?: string; review_id?: string; review_url?: string; revision: string; tag?: string; commit?: { subject: string; body: string }; origin_repository_url: string } }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  For a given project, returns all schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. Does not return schedule triggers associated with GitHub App pipelines. To fetch schedule triggers associated with GitHub App pipelines, use the [List pipeline definition triggers](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/listPipelineDefinitionTriggers) endpoint.
   */
  listSchedulesForProject: (input: {
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
    /** A token to retrieve the next page of results. */
    "page-token"?: string;
  }) => Promise<{ items: ({ id: string; timetable: { "per-hour": number; "hours-of-day": (number)[]; "days-of-week": ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] } | { "per-hour": number; "hours-of-day": (number)[]; "days-of-month": (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] }; "updated-at": string; name: string; "created-at": string; "project-slug": string; parameters: { [key: string]: number | string | boolean | undefined }; actor: { avatar_url: string; id: string; login: string; name: string }; description: string })[]; next_page_token: string }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Creates a schedule and returns the created schedule. Available only on organizations of type `bitbucket` and `github`, and for the latter will exclusively create schedule triggers associated with the GitHub OAuth pipeline definition. For projects of type `circleci`, or to create schedule triggers for GitHub App pipeline definitions, use the [Create trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/createTrigger) endpoint.
   */
  createSchedule: (input: {
    /** Name of the schedule. */
    name: string;
    /** Timetable that specifies when a schedule triggers. */
    timetable: { "per-hour": number; "hours-of-day": (number)[]; "days-of-week": ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] } | { "per-hour": number; "hours-of-day": (number)[]; "days-of-month": (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] };
    /** The attribution-actor of the scheduled pipeline. */
    "attribution-actor": "current" | "system";
    /** Pipeline parameters represented as key-value pairs. Must contain branch or tag. */
    parameters: { [key: string]: number | string | boolean | undefined };
    /** Description of the schedule. */
    description?: string;
    /** Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings). */
    "project-slug": string;
  }) => Promise<{ id: string; timetable: { "per-hour": number; "hours-of-day": (number)[]; "days-of-week": ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] } | { "per-hour": number; "hours-of-day": (number)[]; "days-of-month": (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] }; "updated-at": string; name: string; "created-at": string; "project-slug": string; parameters: { [key: string]: number | string | boolean | undefined }; actor: { avatar_url: string; id: string; login: string; name: string }; description: string }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Get a schedule by id.
   */
  getScheduleById: (input: {
    /** The unique ID of the schedule. */
    "schedule-id": string;
  }) => Promise<{ id: string; timetable: { "per-hour": number; "hours-of-day": (number)[]; "days-of-week": ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] } | { "per-hour": number; "hours-of-day": (number)[]; "days-of-month": (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] }; "updated-at": string; name: string; "created-at": string; "project-slug": string; parameters: { [key: string]: number | string | boolean | undefined }; actor: { avatar_url: string; id: string; login: string; name: string }; description: string }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Updates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.
   */
  updateSchedule: (input: {
    /** Description of the schedule. */
    description?: string;
    /** Name of the schedule. */
    name?: string;
    /** Timetable that specifies when a schedule triggers. */
    timetable?: { "per-hour"?: number; "hours-of-day"?: (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] };
    /** The attribution-actor of the scheduled pipeline. */
    "attribution-actor"?: "current" | "system";
    /** Pipeline parameters represented as key-value pairs. Must contain branch or tag. */
    parameters?: { [key: string]: number | string | boolean | undefined };
    /** The unique ID of the schedule. */
    "schedule-id": string;
  }) => Promise<{ id: string; timetable: { "per-hour": number; "hours-of-day": (number)[]; "days-of-week": ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; "days-of-month"?: (number)[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] } | { "per-hour": number; "hours-of-day": (number)[]; "days-of-month": (number)[]; "days-of-week"?: ("TUE" | "SAT" | "SUN" | "MON" | "THU" | "WED" | "FRI")[]; months?: ("MAR" | "NOV" | "DEC" | "JUN" | "MAY" | "OCT" | "FEB" | "APR" | "SEP" | "AUG" | "JAN" | "JUL")[] }; "updated-at": string; name: string; "created-at": string; "project-slug": string; parameters: { [key: string]: number | string | boolean | undefined }; actor: { avatar_url: string; id: string; login: string; name: string }; description: string }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Deletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.
   */
  deleteScheduleById: (input: {
    /** The unique ID of the schedule. */
    "schedule-id": string;
  }) => Promise<{ message: string }>;

  /**
   * Provides information about the user with the given ID.
   */
  getUser: (input: {
    /** The unique ID of the user. */
    id: string;
  }) => Promise<{ avatar_url: string; id: string; login: string; name: string }>;

  /**
   * Approves a pending approval job in a workflow.
   */
  approvePendingApprovalJobById: (input: {
    /** The ID of the job being approved. */
    approval_request_id: string;
    /** The unique ID of the workflow. */
    id: string;
  }) => Promise<{ message: string }>;

  /**
   * Cancels a running workflow.
   */
  cancelWorkflow: (input: {
    /** The unique ID of the workflow. */
    id: string;
  }) => Promise<{ message: string }>;

  /**
   * Returns a sequence of jobs for a workflow.
   */
  listWorkflowJobs: (input: {
    /** The unique ID of the workflow. */
    id: string;
  }) => Promise<{ items: ({ canceled_by?: string; dependencies: (string)[]; job_number?: number; id: string; started_at: string; name: string; approved_by?: string; project_slug: string; status: "success" | "running" | "not_run" | "failed" | "retried" | "queued" | "not_running" | "infrastructure_fail" | "timedout" | "on_hold" | "terminated-unknown" | "blocked" | "canceled" | "unauthorized"; type: "build" | "approval"; requires?: { [key: string]: ("success" | "not_run" | "failed" | "canceled" | "unauthorized")[] | undefined }; stopped_at?: string; approval_request_id?: string })[]; next_page_token: string }>;

  /**
   * Reruns a workflow.
   */
  rerunWorkflow: (input: {
    /** Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter. */
    enable_ssh?: boolean;
    /** Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter. */
    from_failed?: boolean;
    /** A list of job IDs to rerun. */
    jobs?: (string)[];
    /** Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter. */
    sparse_tree?: boolean;
    /** The unique ID of the workflow. */
    id: string;
  }) => Promise<{ workflow_id: string }>;

  /**
   * Fetches org-level custom claims of OIDC identity tokens
   */
  getOrgClaims: (input: {
    orgID: string;
  }) => Promise<ClaimResponse>;

  /**
   * Creates/Updates org-level custom claims of OIDC identity tokens
   */
  patchOrgClaims: (input: {
    audience?: (string)[];
    ttl?: JsonDuration;
    orgID: string;
  }) => Promise<ClaimResponse>;

  /**
   * Deletes org-level custom claims of OIDC identity tokens
   */
  deleteOrgClaims: (input: {
    orgID: string;
    /** comma separated list of claims to delete. Valid values are "audience" and "ttl". */
    claims: string;
  }) => Promise<ClaimResponse>;

  /**
   * Fetches project-level custom claims of OIDC identity tokens
   */
  getProjectClaims: (input: {
    orgID: string;
    projectID: string;
  }) => Promise<ClaimResponse>;

  /**
   * Creates/Updates project-level custom claims of OIDC identity tokens
   */
  patchProjectClaims: (input: {
    audience?: (string)[];
    ttl?: JsonDuration;
    orgID: string;
    projectID: string;
  }) => Promise<ClaimResponse>;

  /**
   * Deletes project-level custom claims of OIDC identity tokens
   */
  deleteProjectClaims: (input: {
    orgID: string;
    projectID: string;
    /** comma separated list of claims to delete. Valid values are "audience" and "ttl". */
    claims: string;
  }) => Promise<ClaimResponse>;

  /**
   * This endpoint will return a list of decision audit logs that were made using this owner's policies.
   */
  getDecisionLogs: (input: {
    ownerID: string;
    context: string;
    /** Return decisions matching this decision status. */
    status?: string;
    /** Return decisions made after this date. */
    after?: string;
    /** Return decisions made before this date. */
    before?: string;
    /** Return decisions made on this branch. */
    branch?: string;
    /** Return decisions made for this project. */
    project_id?: string;
    /** Return decisions made for this build number. */
    build_number?: string;
    /** Sets the offset when retrieving the decisions, for paging. */
    offset?: number;
  }) => Promise<(DecisionLog)[]>;

  /**
   * This endpoint will evaluate input data (config+metadata) against owner's stored policies and return a decision.
   */
  makeDecision: (input: {
    input: string;
    metadata?: { [key: string]: unknown };
    ownerID: string;
    context: string;
  }) => Promise<Decision>;

  /**
   * This endpoint retrieves the current decision settings (eg enable/disable policy evaluation)
   */
  getDecisionSettings: (input: {
    ownerID: string;
    context: string;
  }) => Promise<DecisionSettings>;

  /**
   * This endpoint allows modifying decision settings (eg enable/disable policy evaluation)
   */
  setDecisionSettings: (input: {
    enabled?: boolean;
    ownerID: string;
    context: string;
  }) => Promise<DecisionSettings>;

  /**
   * This endpoint will retrieve a decision for a given decision log ID
   */
  getDecisionLog: (input: {
    ownerID: string;
    context: string;
    decisionID: string;
  }) => Promise<DecisionLog>;

  /**
   * This endpoint will retrieve a policy bundle for a given decision log ID
   */
  getDecisionLogPolicyBundle: (input: {
    ownerID: string;
    context: string;
    decisionID: string;
  }) => Promise<PolicyBundle>;

  /**
   * This endpoint will retrieve a policy bundle
   */
  getPolicyBundle: (input: {
    ownerID: string;
    context: string;
  }) => Promise<PolicyBundle>;

  /**
   * This endpoint replaces the current policy bundle with the provided policy bundle
   */
  createPolicyBundle: (input: {
    policies?: { [key: string]: string | undefined };
    ownerID: string;
    context: string;
    dry?: boolean;
  }) => Promise<BundleDiff>;

  /**
   * This endpoint will retrieve a policy document.
   */
  getPolicyDocument: (input: {
    ownerID: string;
    context: string;
    /** the policy name set by the rego policy_name rule */
    policyName: string;
  }) => Promise<Policy>;

  /**
   * List all contexts for an owner.
   */
  listContexts: (input: {
    /** The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server. */
    "owner-id"?: string;
    /** A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server. */
    "owner-slug"?: string;
    /** The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server. */
    "owner-type"?: "account" | "organization";
    /** A token to specify which page of results to fetch. */
    "page-token"?: string;
  }) => Promise<ContextList>;

  /**
   * Creates a new context in the specified organization.
   */
  createContext: (input: {
    /** The user defined name of the context. */
    name: string;
    owner: { id: string; type?: "account" | "organization" } | { slug: string; type?: "organization" };
  }) => Promise<{ id: string; name: string; created_at: string }>;

  /**
   * Returns basic information about a context.
   */
  getContext: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
  }) => Promise<Context>;

  /**
   * Delete a context by its ID. Will also delete all environment variables inside the context.
   */
  deleteContext: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
  }) => Promise<DeleteContextResponse>;

  /**
   * List information about environment variables in a context, not including their values.
   */
  listEnvironmentVariablesFromContext: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
    /** A token to specify which page of results to fetch. */
    "page-token"?: string;
  }) => Promise<EnvVarList>;

  /**
   * Create or update an environment variable within a context. Returns information about the environment variable, not including its value.
   */
  addEnvironmentVariableToContext: (input: {
    /** The value of the environment variable */
    value: string;
    /** An opaque identifier of a context. */
    context_id: string;
    /** The name of the environment variable. */
    env_var_name: string;
  }) => Promise<UpdateEnvVar>;

  /**
   * Delete an environment variable from a context.
   */
  deleteEnvironmentVariableFromContext: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
    /** The name of the environment variable. */
    env_var_name: string;
  }) => Promise<DeleteEnvVar>;

  /**
   * Gets a list of project and expression restrictions associated with a context.
   */
  getContextRestrictions: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
  }) => Promise<ContextProjectRestrictionsList>;

  /**
   * Creates project or expression restriction on a context.
   */
  createContextRestriction: (input: {
    /** Type of the restriction. */
    restriction_type?: "project" | "expression" | "group";
    /** Value used to evaluate the restriction. If the `restriction_type` is `project`, this will be the project UUID. If the `restriction_type` is `expression`, this will be the expression rule.  */
    restriction_value?: string;
    /** An opaque identifier of a context. */
    context_id: string;
  }) => Promise<RestrictionCreated>;

  /**
   * Deletes a project, expression or group restriction from a context.
   */
  deleteContextRestriction: (input: {
    /** An opaque identifier of a context. */
    context_id: string;
    /** An opaque identifier of a context restriction. */
    restriction_id: string;
  }) => Promise<RestrictionDeleted>;

  /**
   * Returns a list of the advanced settings for a CircleCI project, whether enabled (true) or not (false).
   */
  getProjectSettings: (input: {
    /** The first segment of the slash-separated project slug, as shown in Project Settings > Overview. */
    provider: "github" | "gh" | "bitbucket" | "bb" | "circleci";
    /** The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`). */
    organization: string;
    /** The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`). */
    project: string;
  }) => Promise<ProjectSettings>;

  /**
   * Updates one or more of the advanced settings for a CircleCI project.
   */
  patchProjectSettings: (input: {
    advanced?: { autocancel_builds?: boolean; build_fork_prs?: boolean; build_prs_only?: boolean; disable_ssh?: boolean; forks_receive_secret_env_vars?: boolean; oss?: boolean; set_github_status?: boolean; setup_workflows?: boolean; write_settings_requires_admin?: boolean; pr_only_branch_overrides?: (string)[] };
    /** The first segment of the slash-separated project slug, as shown in Project Settings > Overview. */
    provider: "github" | "gh" | "bitbucket" | "bb" | "circleci";
    /** The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`). */
    organization: string;
    /** The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`). */
    project: string;
  }) => Promise<ProjectSettings>;

  /**
   * **CircleCI Server:** Use this endpoint to get the ID of a security group (a GitHub Enterprise team) for a context restriction. Pass the returned `id` as `restriction_value`, with `restriction_type` set to `group`, to [Create context restriction](https://circleci.com/docs/api/v2/index.html#tag/Context/operation/createContextRestriction).  Get all the groups in an organization.
   */
  getOrganizationGroups: (input: {
    /** An opaque identifier of an organization. */
    org_id: string;
    /** The number of results per page. */
    limit?: number;
    /** A token to specify which page of results to fetch. */
    "page-token"?: string;
  }) => Promise<Groups>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Create a new group under the organization. Currently only supported for standalone organizations.
   */
  createOrganizationGroup: (input: {
    /** Name of the group */
    name: string;
    /** Description to describe the group */
    description?: string;
    /** An opaque identifier of an organization. */
    org_id: string;
  }) => Promise<Group>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Get details for a group in an organization. Currently only supported for standalone organizations.
   */
  getGroup: (input: {
    /** An opaque identifier of an organization. */
    org_id: string;
    /** An opaque identifier of a group. */
    group_id: string;
  }) => Promise<Group>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Delete a group in an organization. This will remove all members from the group as well, and the subsequent role grants tied to the group. Currently only supported for standalone organizations.
   */
  deleteGroup: (input: {
    /** An opaque identifier of an organization. */
    org_id: string;
    /** An opaque identifier of a group. */
    group_id: string;
  }) => Promise<{ message?: string }>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.  Submits a request to create a usage export for an organization.
   */
  createUsageExport: (input: {
    /** The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago. */
    start: string;
    /** The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`. */
    end: string;
    shared_org_ids?: (string)[];
    /** An opaque identifier of an organization. */
    org_id: string;
  }) => Promise<UsageExportJob>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.  Gets a usage export for an organization.
   */
  getUsageExport: (input: {
    /** An opaque identifier of an organization. */
    org_id: string;
    /** An opaque identifier of a usage export job. */
    usage_export_job_id: string;
  }) => Promise<GetUsageExportJobStatus>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server. To trigger a pipeline on Server, use [Trigger a new pipeline](https://circleci.com/docs/api/v2/index.html#tag/Pipeline/operation/triggerPipeline).  Trigger a pipeline given a pipeline definition ID. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, or `bitbucket_oauth`.  The slash-separated project slug is shown in Project Settings > Overview.  Depending on the organization type, the project slug may have a human-readable format (`vcs_type/org_name/project_name`) or be an opaque string (e.g. `circleci/43G3lM5RtfFE7v5sa4nWAU/44n9wujWcTnVZ2b5S8Fnat`).
   */
  triggerPipelineRun: (input: {
    /** The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines. */
    definition_id?: string;
    config?: { branch?: string; tag?: string };
    checkout?: { branch?: string; tag?: string };
    /** An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.  */
    parameters?: { [key: string]: unknown };
    /** The first segment of the slash-separated project slug, as shown in Project Settings > Overview. */
    provider: "github" | "gh" | "bitbucket" | "bb" | "circleci";
    /** The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`). */
    organization: string;
    /** The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`). */
    project: string;
  }) => Promise<PipelineNotTriggeredResponse>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  List all pipeline definitions for a given project. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  listPipelineDefinitions: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
  }) => Promise<PipelineDefinitionList>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Create a pipeline definition for a given project. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  createPipelineDefinition: (input: {
    /** The name of the pipeline definition. */
    name: string;
    /** The description of the pipeline definition. */
    description?: string;
    config_source: { provider: "github_app" | "github_server"; repo: { external_id: string }; file_path: string } | { provider: "circleci"; file_path: string };
    /** The resource to be used when running the `checkout` command. */
    checkout_source: { provider: "github_app" | "github_server"; repo: { external_id: string } };
    /** An opaque identifier of a project. */
    project_id: string;
  }) => Promise<PipelineDefinition>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Get details for a pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, `bitbucket_oauth` or `gitlab`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  getPipelineDefinition: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a pipeline definition. */
    pipeline_definition_id: string;
  }) => Promise<PipelineDefinition>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Update pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  updatePipelineDefinition: (input: {
    /** The name of the pipeline definition. */
    name?: string;
    /** The description of the pipeline definition. */
    description?: string;
    /** The resource that stores the CircleCI config YAML used for this pipeline definition. */
    config_source?: { file_path?: string };
    /** The resource to be used when running the `checkout` command. */
    checkout_source?: { provider?: string; repo?: { external_id?: string } };
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a pipeline definition. */
    pipeline_definition_id: string;
  }) => Promise<PipelineDefinition>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Delete pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  deletePipelineDefinition: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a pipeline definition. */
    pipeline_definition_id: string;
  }) => Promise<PipelineDefinitionDeleted>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  List all triggers for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  listPipelineDefinitionTriggers: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a pipeline definition. */
    pipeline_definition_id: string;
  }) => Promise<TriggerList>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Create a trigger for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  createTrigger: (input: {
    /** The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`. */
    event_source: { provider: string; repo?: { external_id: string }; webhook?: { sender?: string }; schedule?: { cron_expression?: string; attribution_actor?: "current" | "system" } };
    /** The event preset to use for this trigger.  - **`github_app` / `github_server`**: Optional. All preset values are supported. - **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted. - **`webhook` / `schedule`**: Not applicable. Must be omitted. */
    event_preset?: TriggerEventPreset;
    /** The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted. */
    checkout_ref?: string;
    /** The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted. */
    config_ref?: string;
    /** The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers. */
    event_name?: string;
    /** Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`. */
    disabled?: boolean;
    /** Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`. */
    parameters?: { [key: string]: unknown };
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a pipeline definition. */
    pipeline_definition_id: string;
  }) => Promise<Trigger>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Get details for a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  getTrigger: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a trigger. */
    trigger_id: string;
  }) => Promise<Trigger>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Update a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  updateTrigger: (input: {
    event_preset?: TriggerEventPreset;
    /** The ref to use when checking out code for pipeline runs created from this trigger. */
    checkout_ref?: string;
    /** The ref to use when fetching config for pipeline runs created from this trigger. */
    config_ref?: string;
    /** The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers. */
    event_name?: string;
    /** A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`. */
    disabled?: boolean;
    event_source?: { webhook?: { sender?: string }; schedule?: { cron_expression?: string; attribution_actor?: "current" | "system" } };
    /** Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`. */
    parameters?: { [key: string]: unknown };
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a trigger. */
    trigger_id: string;
  }) => Promise<Trigger>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Delete a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.
   */
  deleteTrigger: (input: {
    /** An opaque identifier of a project. */
    project_id: string;
    /** An opaque identifier of a trigger. */
    trigger_id: string;
  }) => Promise<TriggerDeleted>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Performs a rollback operation by triggering a rollback pipeline.
   */
  rollbackProject: (input: {
    /** The component name */
    component_name: string;
    /** The current version */
    current_version: string;
    /** The environment name */
    environment_name: string;
    /** The namespace */
    namespace?: string;
    /** The extra parameters for the rollback pipeline */
    parameters?: { [key: string]: unknown };
    /** The reason for the rollback */
    reason?: string;
    /** The target version */
    target_version: string;
    /** An opaque identifier of a project. */
    project_id: string;
  }) => Promise<RollbackProjectResponse>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Allows listing environments for a given organization ID.
   */
  listEnvironments: (input: {
    /** An opaque identifier of an organization used in query parameters. */
    "org-id": string;
    /** The number of results per page. */
    "page-size": number;
    /** A token to specify which page of results to fetch. */
    "page-token"?: string;
  }) => Promise<PaginatedEnvironmentList>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Allows getting an environment for a given environment ID.
   */
  getEnvironment: (input: {
    /** An opaque identifier of an environment. */
    environment_id: string;
  }) => Promise<Environment>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Allows for listing of components for a given organization ID.
   */
  listComponents: (input: {
    /** An opaque identifier of an organization used in query parameters. */
    "org-id": string;
    /** An opaque identifier of an project used in query parameters. */
    "project-id"?: string;
    /** The number of results per page. */
    "page-size": number;
    /** A token to specify which page of results to fetch. */
    "page-token"?: string;
  }) => Promise<PaginatedComponentList>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  Get the details of a component by ID.
   */
  getComponent: (input: {
    /** An opaque identifier of a component. */
    component_id: string;
  }) => Promise<Component>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  List the versions for a component.
   */
  listComponentVersions: (input: {
    /** An opaque identifier of a component. */
    component_id: string;
    /** An opaque identifier of an environment used in query parameters. */
    "environment-id"?: string;
  }) => Promise<PaginatedComponentVersionList>;

  /**
   * Get a list of outbound webhooks that match the given scope-type and scope-id.
   */
  getWebhooks: (input: {
    /** ID of the scope being used (at the moment, only project ID is supported). */
    "scope-id": string;
    /** Type of the scope being used (at the moment, only project is supported). */
    "scope-type": "project";
    /** Return only enabled (`true`) or only disabled (`false`) webhooks. Omit it to return every webhook. */
    "is-enabled"?: boolean;
  }) => Promise<WebhookList>;

  /**
   * Creates an outbound webhook for the given scope.
   */
  createWebhook: (input: {
    /** Name of the webhook. */
    name: string;
    /** Events that will trigger the webhook. */
    events: ("workflow-completed" | "job-completed")[];
    /** URL to deliver the webhook to. Note: protocol must be included as well (only https is supported). */
    url: string;
    /** Whether to enforce TLS certificate verification when delivering the webhook. */
    "verify-tls": boolean;
    /** Secret used to build an HMAC hash of the payload and passed as a header in the webhook request. */
    "signing-secret": string;
    /** Whether the webhook is enabled. Defaults to true. */
    "is-enabled"?: boolean;
    scope: CreateWebhookScope;
  }) => Promise<Webhook>;

  /**
   * Get an outbound webhook by id.
   */
  getWebhookById: (input: {
    /** An opaque identifier of a webhook. */
    webhook_id: string;
  }) => Promise<Webhook>;

  /**
   * Updates an existing outbound webhook by its unique ID.
   */
  updateWebhook: (input: {
    /** Name of the webhook. */
    name?: string;
    /** Events that will trigger the webhook. */
    events?: ("workflow-completed" | "job-completed")[];
    /** URL to deliver the webhook to. Note: protocol must be included as well (only https is supported). */
    url?: string;
    /** Secret used to build an HMAC hash of the payload and passed as a header in the webhook request. */
    "signing-secret"?: string;
    /** Whether to enforce TLS certificate verification when delivering the webhook. */
    "verify-tls"?: boolean;
    /** Whether the webhook is enabled. Omit it to keep the current value. */
    "is-enabled"?: boolean;
    /** An opaque identifier of a webhook. */
    webhook_id: string;
  }) => Promise<Webhook>;

  /**
   * Deletes an existing outbound webhook by its unique ID.
   */
  deleteWebhook: (input: {
    /** An opaque identifier of a webhook. */
    webhook_id: string;
  }) => Promise<WebhookDeleted>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  [__EXPERIMENTAL__] Returns a list of OTLP exporter configurations for the given organization.
   */
  listOtelExporters: (input: {
    /** An opaque identifier of an organization used in query parameters. */
    "org-id": string;
  }) => Promise<ExporterList>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  [__EXPERIMENTAL__] Creates a new OTLP exporter configuration for the given organization. A maximum of 5 exporter configurations are allowed per organization.
   */
  createOtelExporter: (input: {
    /** The organization ID to create the exporter for. */
    org_id: string;
    /** The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required. */
    endpoint: string;
    /** The OTLP transport to use when exporting data. */
    protocol: "grpc" | "http";
    /** Whether to use an insecure connection to the endpoint. */
    insecure?: boolean;
    /** Additional headers to include in export requests. */
    headers?: { [key: string]: string | undefined };
  }) => Promise<Exporter>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server.  [__EXPERIMENTAL__] Deletes an OTLP exporter configuration by ID.
   */
  deleteOtelExporter: (input: {
    /** The ID of an OTLP exporter configuration. */
    otel_exporter_id: string;
  }) => Promise<undefined>;

  /**
   * Returns a map of pipeline values by pipeline ID. For more information see the [pipeline values reference page](https://circleci.com/docs/variables/#pipeline-values).
   */
  getPipelineValuesById: (input: {
    /** An opaque identifier of a pipeline. */
    pipeline_id: string;
  }) => Promise<PipelineValues>;

  /**
   * Returns summary fields of a workflow by ID.
   */
  getWorkflowById: (input: {
    /** The unique ID of the workflow. */
    id: string;
  }) => Promise<Workflow>;

  /**
   * **CircleCI Server:** This endpoint is not available on CircleCI Server. To get job details on Server, use `GET /project/{project-slug}/job/{job-number}`.  Gets a job's metadata by its unique ID, including its name, job number, type, status, and associated resource IDs.
   */
  getJob: (input: {
    /** An opaque identifier of a job. */
    job_id: string;
  }) => Promise<GetJobResponse>;
};

export * from "./schemas.js";
