export type ClaimResponse = {
  audience?: (string)[];
  audience_updated_at?: string;
  org_id: string;
  project_id?: string;
  ttl?: JsonDuration;
  ttl_updated_at?: string;
};

export type JsonDuration = string;

export type PatchClaimsRequest = {
  audience?: (string)[];
  ttl?: JsonDuration;
};

export type BundleDiff = {
  created?: (string)[];
  deleted?: (string)[];
  modified?: (string)[];
};

export type BundlePayload = {
  policies?: { [key: string]: string | undefined };
};

export type Decision = {
  enabled_rules?: (string)[];
  hard_failures?: (Violation)[];
  reason?: string;
  soft_failures?: (Violation)[];
  status: string;
};

export type DecisionLog = {
  created_at?: string;
  decision?: Decision;
  id?: string;
  metadata?: { build_number?: number; project_id?: string; ssh_rerun?: boolean; vcs?: { branch?: string; origin_repository_url?: string; release_tag?: string; target_repository_url?: string } };
  /** policy-name-to-hash-map */
  policies?: { [key: string]: string | undefined };
  time_taken_ms?: number;
};

export type DecisionSettings = {
  enabled?: boolean;
};

export type Policy = {
  content?: string;
  created_at?: string;
  created_by?: string;
  name?: string;
};

export type PolicyBundle = { [key: string]: unknown };

export type Violation = {
  reason: string;
  rule: string;
};

export type Group = {
  /** Unique identifier for group */
  id?: string;
  /** Name of group */
  name?: string;
  /** Description field on group */
  description?: string;
};

export type Groups = {
  items?: (Group)[];
  next_page_token?: string | null;
  total_count?: number;
};

export type ContextList = {
  items: ({ id: string; name: string; created_at: string })[];
  /** A token to pass as a `page-token` query parameter to return the next page of results. */
  next_page_token: string | null;
};

export type ContextCreated = {
  /** The user defined name of the context. */
  name: string;
  owner: { id: string; type?: "account" | "organization" } | { slug: string; type?: "organization" };
};

/** message response */
export type DeleteContextResponse = {
  /** A human-readable message */
  message: string;
};

export type Context = {
  /** The unique ID of the context. */
  id: string;
  /** The user defined name of the context. */
  name: string;
  /** The date and time the context was created. */
  created_at: string;
};

export type ContextProjectRestrictionsList = {
  items?: ({ context_id?: string; id?: string; project_id?: string; name?: string; restriction_type?: "project" | "expression" | "group"; restriction_value?: string })[];
  /** Token that can be used to retrieve next page of results */
  next_page_token?: string | null;
};

export type EnvVarList = {
  items: ({ variable: string; created_at: string; updated_at: string; context_id: string })[];
  /** A token to pass as a `page-token` query parameter to return the next page of results. */
  next_page_token: string | null;
};

/** message response */
export type DeleteEnvVar = {
  /** A human-readable message */
  message: string;
};

export type UpdateEnvVar = { variable: string; created_at: string; updated_at: string; context_id: string } | { message: string };

export type ProjectSettings = {
  advanced?: { autocancel_builds?: boolean; build_fork_prs?: boolean; build_prs_only?: boolean; disable_ssh?: boolean; forks_receive_secret_env_vars?: boolean; oss?: boolean; set_github_status?: boolean; setup_workflows?: boolean; write_settings_requires_admin?: boolean; pr_only_branch_overrides?: (string)[] };
};

export type RestrictionCreated = {
  /** UUID of the project restriction */
  id?: string;
  /** Deprecated - For "project" restrictions read the project ID from "restriction_value" instead.  UUID of the project used in a project restriction.  */
  project_id?: string;
  /** Contains a human-readable reference for the restriction. For "project" restrictions this is the name of the project.  May be null.  */
  name?: string;
  /** Type of the restriction */
  restriction_type?: "project" | "expression" | "group";
  /** Value used to evaluate the restriction */
  restriction_value?: string;
};

export type RestrictionDeleted = {
  /** Response message */
  message?: string;
};

export type UsageExportJob = {
  usage_export_job_id: string;
  state: "created" | "processing" | "failed" | "completed";
  start: string;
  end: string;
  /** A list of pre signed urls that the client can use to download the results of a Usage Export. */
  download_urls: (string)[];
};

export type GetUsageExportJobStatus = {
  usage_export_job_id: string;
  state: "created" | "processing" | "failed" | "completed";
  /** A list of pre signed urls that the client can use to download the results of a Usage Export. */
  download_urls: (string)[];
  error_reason?: string;
};

export type TriggerPipelineRequest = {
  /** The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines. */
  definition_id?: string;
  config?: { branch?: string; tag?: string };
  checkout?: { branch?: string; tag?: string };
  /** An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.  */
  parameters?: { [key: string]: unknown };
};

export type PipelineNotTriggeredResponse = {
  /** A message indicating the reason why a pipeline was not triggered */
  message?: string;
};

export type PipelineTriggeredResponse = {
  state?: "created" | "errored" | "setup-pending" | "setup" | "pending";
  created_at?: string;
  number?: number;
  id?: string;
};

export type PipelineDefinition = {
  /** The unique ID of the pipeline definition. */
  id?: string;
  /** The name of the pipeline definition. */
  name?: string;
  /** The description of the pipeline definition. */
  description?: string;
  /** The date and time the pipeline definition was created. */
  created_at?: string;
  /** The resource that stores the CircleCI config YAML used for this pipeline definition. */
  config_source?: { provider?: string; repo?: PipelineDefinitionRepo; file_path?: string };
  /** The resource to be used when running the `checkout` command. */
  checkout_source?: { provider?: string; repo?: PipelineDefinitionRepo };
};

export type PipelineDefinitionRepo = {
  /** The fully-qualified name of the repository. */
  full_name?: string;
  /** External identifier for the repository, as defined by the respective version control provider. */
  external_id?: string;
};

export type PipelineDefinitionList = {
  items?: (PipelineDefinition)[];
};

export type CreatePipelineDefinitionRequest = {
  /** The name of the pipeline definition. */
  name: string;
  /** The description of the pipeline definition. */
  description?: string;
  config_source: { provider: "github_app" | "github_server"; repo: { external_id: string }; file_path: string } | { provider: "circleci"; file_path: string };
  /** The resource to be used when running the `checkout` command. */
  checkout_source: { provider: "github_app" | "github_server"; repo: { external_id: string } };
};

export type UpdatePipelineDefinitionRequest = {
  /** The name of the pipeline definition. */
  name?: string;
  /** The description of the pipeline definition. */
  description?: string;
  /** The resource that stores the CircleCI config YAML used for this pipeline definition. */
  config_source?: { file_path?: string };
  /** The resource to be used when running the `checkout` command. */
  checkout_source?: { provider?: string; repo?: { external_id?: string } };
};

export type PipelineDefinitionDeleted = {
  /** Response message */
  message?: string;
};

export type Trigger = {
  /** The unique ID of the trigger. */
  id?: string;
  /** The name of the event that will trigger the pipeline. */
  event_name?: string;
  /** The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.) */
  event_source?: { provider?: string; repo?: { full_name?: string; external_id?: string }; webhook?: { url?: string; sender?: string }; schedule?: { cron_expression?: string; attribution_actor?: { id?: string } } };
  event_preset?: TriggerEventPreset;
  /** The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used. */
  checkout_ref?: string;
  /** The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used. */
  config_ref?: string;
  /** Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`. */
  disabled?: boolean;
  /** Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`. */
  parameters?: { [key: string]: unknown };
};

/** The name of the event preset to use when filtering events for this trigger.  When `event_source.provider` is `github_app` or `github_server`, all preset values are supported.  When `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.  Not applicable when `event_source.provider` is `webhook` or `schedule`. */
export type TriggerEventPreset = "all-pushes" | "only-tags" | "default-branch-pushes" | "only-build-prs" | "only-open-prs" | "only-labeled-prs" | "only-merged-prs" | "only-ready-for-review-prs" | "only-build-pushes-to-non-draft-prs" | "only-merged-or-closed-prs" | "pr-comment-equals-run-ci" | "non-draft-pr-opened" | "pushes-to-merge-queues";

export type TriggerList = {
  items?: (Trigger)[];
};

export type CreateTriggerRequest = {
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
};

export type UpdateTriggerRequest = {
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
};

export type TriggerDeleted = {
  /** Response message */
  message?: string;
};

export type RollbackProjectRequest = {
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
};

export type RollbackProjectResponse = {
  /** The ID of the rollback pipeline or the command created to handle the rollback */
  id?: string;
  /** The type of the rollback */
  rollback_type?: string;
};

export type Label = {
  /** The key of the label */
  key?: string;
  /** The value of the label */
  value?: string;
};

export type Component = {
  /** The component ID */
  id?: string;
  /** The component name */
  name?: string;
  /** The project ID of the component */
  project_id?: string;
  /** The labels associated with the component */
  labels?: (Label)[];
  /** The number of releases for this component */
  release_count?: number;
  /** The time when the component was created */
  created_at?: string;
  /** The time when the component was updated */
  updated_at?: string;
};

export type PaginatedComponentList = {
  items?: (Component)[];
  /** The pagination token to use when fetching the next page in this result set. */
  next_page_token?: string | null;
};

export type Version = {
  /** The version name */
  name?: string;
  /** The ID of the environment in which the version has been deployed */
  environment_id?: string;
  /** The namespace in which the version was deployed */
  namespace?: string;
  /** Whether the version is live or not */
  is_live?: boolean;
  /** The ID of the pipeline that deployed the version */
  pipeline_id?: string;
  /** The ID of the CircleCI workflow that deployed the version */
  workflow_id?: string;
  /** The ID of the CircleCI job that deployed the version */
  job_id?: string;
  /** The number of the CircleCI job that deployed the version */
  job_number?: number;
  /** The time at which the version was last deployed */
  last_deployed_at?: string;
};

export type PaginatedComponentVersionList = {
  items?: (Version)[];
  /** The pagination token to use when fetching the next page in this result set. */
  next_page_token?: string | null;
};

export type Environment = {
  /** The time when the environment was created */
  created_at?: string;
  /** Short description given to the environment */
  description?: string;
  /** The environment ID */
  id?: string;
  /** The labels associated to the environment */
  labels?: (Label)[];
  /** The environment name */
  name?: string;
  /** The time when the environment was updated */
  updated_at?: string;
};

export type PaginatedEnvironmentList = {
  items?: (Environment)[];
  /** The pagination token to use when fetching the next page in this result set. */
  next_page_token?: string | null;
};

export type Exporter = {
  /** The exporter ID. */
  id?: string;
  /** The organization ID that owns this exporter. */
  org_id?: string;
  /** The OTLP endpoint to send spans to. */
  endpoint?: string;
  /** The OTLP transport to use when exporting data. */
  protocol?: "grpc" | "http";
  /** Whether to use an insecure connection to the endpoint. */
  insecure?: boolean;
  /** Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses. */
  headers?: { [key: string]: string | undefined };
  /** A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected. */
  issues?: (string)[];
};

export type ExporterList = (Exporter)[];

export type CreateExporterRequest = {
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
};

export type Webhook = {
  /** The unique ID of the webhook. */
  id: string;
  /** Name of the webhook. */
  name: string;
  /** URL to deliver the webhook to. Note: protocol must be included as well (only https is supported). */
  url: string;
  /** Whether to enforce TLS certificate verification when delivering the webhook. */
  verify_tls: boolean;
  /** Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request. */
  signing_secret: string;
  /** Events that will trigger the webhook. */
  events: ("workflow-completed" | "job-completed")[];
  scope: WebhookScope;
  /** Whether the webhook is enabled. */
  is_enabled: boolean;
  /** The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API. */
  auto_disabled_at: string | null;
  /** The date and time the webhook was created. */
  created_at: string;
  /** The date and time the webhook was last updated. */
  updated_at: string;
};

export type WebhookList = {
  items: (Webhook)[];
  /** A token to pass as a `page-token` query parameter to return the next page of results. */
  next_page_token: string | null;
};

/** The scope in which the relevant events that will trigger webhooks. */
export type WebhookScope = {
  /** ID of the scope being used (at the moment, only project ID is supported). */
  id: string;
  /** Type of the scope being used. */
  type: string;
};

/** The scope in which the relevant events that will trigger webhooks. */
export type CreateWebhookScope = {
  /** ID of the scope being used (at the moment, only project ID is supported). */
  id: string;
  /** Type of the scope being used. */
  type: "project";
};

/** The parameters for a create webhook request. */
export type CreateWebhookRequest = {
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
};

/** The parameters for an update webhook request. */
export type UpdateWebhookRequest = {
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
};

export type WebhookDeleted = {
  /** Response message. */
  message?: string;
};

export type PipelineValues = { [key: string]: unknown };

export type Workflow = {
  /** The ID of the pipeline this workflow belongs to. */
  pipeline_id: string;
  /** The ID of the user who canceled the workflow. */
  canceled_by?: string;
  /** The unique ID of the workflow. */
  id: string;
  /** Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N. */
  auto_rerun_number?: number;
  /** The name of the workflow. */
  name: string;
  /** The project-slug for the pipeline this workflow belongs to. */
  project_slug: string;
  /** The ID of the user associated with the error on the workflow. */
  errored_by?: string;
  /** Tag used for the workflow. */
  tag?: "setup" | null;
  /** The current status of the workflow. */
  status: "success" | "canceled" | "error" | "failed" | "failing" | "not_run" | "on_hold" | "running" | "unauthorized";
  /** The ID of the user who started the workflow. */
  started_by: string;
  /** The maximum number of auto reruns specified for the workflow. */
  max_auto_reruns?: number;
  /** The number of the pipeline this workflow belongs to. */
  pipeline_number: number;
  /** The date and time the workflow was created. */
  created_at: string;
  /** The date and time the workflow stopped. */
  stopped_at: string | null;
};

export type GetJobResponse = {
  id: string;
  name: string;
  /** The number of the job. */
  job_number?: number;
  /** The type of the job. */
  type?: string;
  status: string;
  project_id: string;
  pipeline_id: string;
  workflow_id: string;
  started_at?: string;
  stopped_at?: string;
};
