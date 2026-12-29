export type WebhookSubscription = Object & { uuid?: string; url?: string; description?: string; subject_type?: "repository" | "workspace"; subject?: Object; active?: boolean; created_at?: string; events?: ("issue:comment_created" | "issue:created" | "issue:updated" | "pipeline:span_created" | "project:updated" | "pullrequest:approved" | "pullrequest:changes_request_created" | "pullrequest:changes_request_removed" | "pullrequest:comment_created" | "pullrequest:comment_deleted" | "pullrequest:comment_reopened" | "pullrequest:comment_resolved" | "pullrequest:comment_updated" | "pullrequest:created" | "pullrequest:fulfilled" | "pullrequest:push" | "pullrequest:rejected" | "pullrequest:unapproved" | "pullrequest:updated" | "repo:commit_comment_created" | "repo:commit_status_created" | "repo:commit_status_updated" | "repo:created" | "repo:deleted" | "repo:fork" | "repo:imported" | "repo:push" | "repo:transfer" | "repo:updated")[]; secret_set?: boolean; secret?: string; links?: WebhooksSubscriptionLinks; [key: string]: unknown };

/** A link to a resource related to this object. */
export type WebhooksSubscriptionLinks = {
  self?: WebhooksSubscriptionLink;
  [key: string]: unknown;
};

export type WebhooksSubscriptionLink = {
  href?: string;
};

/** A paginated list of webhook subscriptions */
export type PaginatedWebhookSubscriptions = {
  values?: (WebhookSubscription)[];
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
};

/** An event, associated with a resource or subject type. */
export type HookEvent = {
  /** The event identifier. */
  event?: "issue:comment_created" | "issue:created" | "issue:updated" | "pipeline:span_created" | "project:updated" | "pullrequest:approved" | "pullrequest:changes_request_created" | "pullrequest:changes_request_removed" | "pullrequest:comment_created" | "pullrequest:comment_deleted" | "pullrequest:comment_reopened" | "pullrequest:comment_resolved" | "pullrequest:comment_updated" | "pullrequest:created" | "pullrequest:fulfilled" | "pullrequest:push" | "pullrequest:rejected" | "pullrequest:unapproved" | "pullrequest:updated" | "repo:commit_comment_created" | "repo:commit_status_created" | "repo:commit_status_updated" | "repo:created" | "repo:deleted" | "repo:fork" | "repo:imported" | "repo:push" | "repo:transfer" | "repo:updated";
  /** The category this event belongs to. */
  category?: string;
  /** Summary of the webhook event type. */
  label?: string;
  /** More detailed description of the webhook event type. */
  description?: string;
};

/** A paginated list of webhook types available to subscribe on. */
export type PaginatedHookEvents = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collection's first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (HookEvent)[];
};

export type Pipeline = Object & { uuid?: string; build_number?: number; creator?: Account; repository?: Repository; target?: PipelineTarget; trigger?: PipelineTrigger; state?: PipelineState; variables?: (PipelineVariable)[]; created_on?: string; completed_on?: string; build_seconds_used?: number; configuration_sources?: (PipelineConfigurationSource)[]; links?: PipelinesPipelineLinks; [key: string]: unknown };

export type PipelinesLinksSectionHref = Object & { href?: string; [key: string]: unknown };

export type PipelinesPipelineLinks = Object & { self?: PipelinesLinksSectionHref; steps?: PipelinesLinksSectionHref; [key: string]: unknown };

export type PipelineTarget = Object & { [key: string]: unknown };

export type PipelineTrigger = Object & { [key: string]: unknown };

export type PipelineState = Object & { [key: string]: unknown };

export type PipelineVariable = Object & { uuid?: string; key?: string; value?: string; secured?: boolean; [key: string]: unknown };

export type PipelineStep = Object & { uuid?: string; started_on?: string; completed_on?: string; state?: PipelineStepState; image?: PipelineImage; setup_commands?: (PipelineCommand)[]; script_commands?: (PipelineCommand)[]; [key: string]: unknown };

export type PipelineStepState = Object & { [key: string]: unknown };

/** The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context. */
export type PipelineImage = {
  /** The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here. */
  name?: string;
  /** The username needed to authenticate with the Docker registry. Only required when using a private Docker image. */
  username?: string;
  /** The password needed to authenticate with the Docker registry. Only required when using a private Docker image. */
  password?: string;
  /** The email needed to authenticate with the Docker registry. Only required when using a private Docker image. */
  email?: string;
};

/** An executable pipeline command. */
export type PipelineCommand = {
  /** The name of the command. */
  name?: string;
  /** The executable command. */
  command?: string;
};

/** A paged list of pipelines */
export type PaginatedPipelines = {
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** The values of the current page. */
  values?: (Pipeline)[];
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
};

/** A paged list of pipeline steps. */
export type PaginatedPipelineSteps = {
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** The values of the current page. */
  values?: (PipelineStep)[];
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
};

/** Information about the source of the pipeline configuration */
export type PipelineConfigurationSource = {
  /** Identifier of the configuration source */
  source: string;
  /** Link to the configuration source view or its immediate content */
  uri: string;
};

/** A paginated list of pullrequests. */
export type PaginatedPullrequests = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Pullrequest)[];
};

/** Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`. */
export type Object = {
  type: string;
  [key: string]: unknown;
};

/** A mergeability check. The `type` identifies the concrete check and its additional fields. */
export type PullrequestMergeabilityCheck = {
  type: "pullrequest_state_check" | "current_user_permission_check" | "git_mergeability_check" | "standard_merge_check" | "custom_pre_merge_check" | "custom_on_merge_check" | "merge_queue_check";
  /** Whether this check passed. `UNKNOWN` means the check could not be evaluated; it does not establish that the pull request is mergeable. */
  status: "PASSED" | "FAILED" | "PENDING" | "SKIPPED" | "UNKNOWN";
  /** Whether this check must pass for the pull request to be mergeable. */
  required: boolean;
  /** Whether this check is currently preventing the pull request from being merged. */
  blocking: boolean;
  [key: string]: unknown;
};

/** The collection of checks that determine whether the specified pull request can be merged. Every check has a `type` identifying its shape - see `pullrequest_state_check`, `current_user_permission_check`, `git_mergeability_check`, `standard_merge_check`, `custom_merge_check`, and `merge_queue_check` for what each type covers. */
export type PullrequestMergeabilityChecks = {
  size?: number;
  values: (PullrequestMergeabilityCheck)[];
};

/** A pullrequest task create */
export type PullrequestTaskCreate = {
  /** task raw content */
  content: { raw: string };
  comment?: Comment;
  pending?: boolean;
};

/** A pullrequest task update */
export type PullrequestTaskUpdate = {
  /** task raw content */
  content?: { raw: string };
  state?: "RESOLVED" | "UNRESOLVED";
};

/** A task object. */
export type Task = {
  id?: number;
  created_on: string;
  updated_on: string;
  state: "RESOLVED" | "UNRESOLVED";
  content: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string };
  creator: Account;
  pending?: boolean;
  /** The ISO8601 timestamp for when the task was resolved. */
  resolved_on?: string;
  resolved_by?: Account;
};

/** Links related to an Account. */
export type AccountLinks = {
  avatar?: Link;
  [key: string]: unknown;
};

/** A link to a resource related to this object. */
export type Link = {
  href?: string;
  name?: string;
};

export type Account = Object & { links?: AccountLinks; created_on?: string; display_name?: string; uuid?: string; [key: string]: unknown };

/** A paginated list of accounts. */
export type PaginatedAccounts = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Account)[];
};

/** A paginated list of repositories. */
export type PaginatedRepositories = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Repository)[];
};

export type Repository = Object & { links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string }; avatar?: { href?: string; name?: string }; pullrequests?: { href?: string; name?: string }; commits?: { href?: string; name?: string }; forks?: { href?: string; name?: string }; watchers?: { href?: string; name?: string }; downloads?: { href?: string; name?: string }; clone?: ({ href?: string; name?: string })[]; hooks?: { href?: string; name?: string } }; uuid?: string; full_name?: string; is_private?: boolean; parent?: Repository; scm?: "git"; owner?: Account; name?: string; description?: string; created_on?: string; updated_on?: string; size?: number; language?: string; has_issues?: boolean; has_wiki?: boolean; fork_policy?: "allow_forks" | "no_public_forks" | "no_forks"; enforced_signed_commits?: boolean; project?: Project; mainbranch?: Branch; [key: string]: unknown };

export type Comment = Object & { id?: number; created_on?: string; updated_on?: string; content?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string }; user?: Account; deleted?: boolean; parent?: Comment; inline?: { from?: number; to?: number; start_from?: number; start_to?: number; path: string }; links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string }; code?: { href?: string; name?: string } }; [key: string]: unknown };

export type Commitstatus = Object & { links?: { self?: { href?: string; name?: string }; commit?: { href?: string; name?: string } }; key: string; refname?: string; url?: string; state: "FAILED" | "INPROGRESS" | "STOPPED" | "SUCCESSFUL"; name?: string; description?: string; created_on?: string; updated_on?: string; [key: string]: unknown };

/** A paginated list of commit status objects. */
export type PaginatedCommitstatuses = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Commitstatus)[];
};

/** A paginated list of projects */
export type PaginatedProjects = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Project)[];
};

export type Team = Account & { links?: TeamLinks; [key: string]: unknown };

export type TeamLinks = AccountLinks & { self?: Link; html?: Link; members?: Link; projects?: Link; repositories?: Link; [key: string]: unknown };

export type Project = Object & { links?: { html?: { href?: string; name?: string }; avatar?: { href?: string; name?: string } }; uuid?: string; key?: string; owner?: Team; name?: string; description?: string; is_private?: boolean; created_on?: string; updated_on?: string; has_publicly_visible_repos?: boolean; enforced_signed_commits?: boolean; [key: string]: unknown };

/** The resolution object for a Comment. */
export type CommentResolution = {
  type: string;
  user?: Account;
  /** The ISO8601 timestamp the resolution was created. */
  created_on?: string;
  [key: string]: unknown;
};

/** A paginated list of pullrequest comments. */
export type PaginatedPullrequestComments = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (PullrequestComment)[];
};

/** A paginated list of tasks. */
export type PaginatedTasks = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (PullrequestCommentTask)[];
};

export type Participant = Object & { user?: Account; role?: "PARTICIPANT" | "REVIEWER"; approved?: boolean; state?: "approved" | "changes_requested" | null; participated_on?: string; [key: string]: unknown };

/** The metadata that describes a pull request merge. */
export type PullrequestMergeParameters = {
  type: string;
  /** The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB. */
  message?: string;
  /** Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False */
  close_source_branch?: boolean;
  /** The merge strategy that will be used to merge the pull request. */
  merge_strategy?: "merge_commit" | "squash" | "fast_forward" | "squash_fast_forward" | "rebase_fast_forward" | "rebase_merge";
  [key: string]: unknown;
};

export type PullrequestEndpoint = {
  repository?: Repository;
  branch?: { name?: string; merge_strategies?: ("merge_commit" | "squash" | "fast_forward" | "squash_fast_forward" | "rebase_fast_forward" | "rebase_merge")[]; default_merge_strategy?: string };
  commit?: { hash?: string };
};

export type Pullrequest = Object & { links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string }; commits?: { href?: string; name?: string }; approve?: { href?: string; name?: string }; diff?: { href?: string; name?: string }; diffstat?: { href?: string; name?: string }; comments?: { href?: string; name?: string }; activity?: { href?: string; name?: string }; merge?: { href?: string; name?: string }; decline?: { href?: string; name?: string }; mergeability_checks?: { href?: string; name?: string } }; id?: number; title?: string; rendered?: { title?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string }; description?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string }; reason?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string } }; summary?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string }; state?: "OPEN" | "MERGED" | "DECLINED" | "SUPERSEDED"; author?: Account; source?: PullrequestEndpoint; destination?: PullrequestEndpoint; merge_commit?: { hash?: string }; comment_count?: number; task_count?: number; close_source_branch?: boolean; closed_by?: Account; reason?: string; created_on?: string; updated_on?: string; closed_on?: string; reviewers?: (Account)[]; participants?: (Participant)[]; draft?: boolean; queued?: boolean; [key: string]: unknown };

export type PullrequestTask = Task & { links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string } } };

export type Author = Object & { raw?: string; user?: Account; [key: string]: unknown };

export type BaseCommit = Object & { hash?: string; date?: string; author?: Author; committer?: Committer; message?: string; summary?: { raw?: string; markup?: "markdown" | "creole" | "plaintext"; html?: string }; parents?: (BaseCommit)[]; [key: string]: unknown };

export type Committer = Object & { raw?: string; user?: Account; [key: string]: unknown };

/** A paginated list of commits. */
export type PaginatedChangeset = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (BaseCommit)[];
};

/** A paginated list of commit comments. */
export type PaginatedCommitComments = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (CommitComment)[];
};

/** A file object, representing a file at a commit in a repository */
export type CommitFile = {
  type: string;
  /** The path in the repository */
  path?: string;
  commit?: Commit;
  attributes?: "link" | "executable" | "subrepository" | "binary" | "lfs";
  /** The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path. */
  escaped_path?: string;
  [key: string]: unknown;
};

/** A paginated list of commit_file objects. */
export type PaginatedFiles = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (CommitFile)[];
};

/** A paginated list of refs. */
export type PaginatedRefs = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Ref)[];
};

/** Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`. */
export type Treeentry = {
  type: string;
  /** The path in the repository */
  path?: string;
  commit?: Commit;
  [key: string]: unknown;
};

/** A paginated list of commit_file and/or commit_directory objects. */
export type PaginatedTreeentries = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Treeentry)[];
};

/** A ref object, representing a branch or tag in a repository. */
export type Ref = {
  type: string;
  links?: { self?: { href?: string; name?: string }; commits?: { href?: string; name?: string }; html?: { href?: string; name?: string } };
  /** The name of the ref. */
  name?: string;
  target?: Commit;
  [key: string]: unknown;
};

export type WorkspaceAccess = Object & { administrator?: boolean; workspace?: WorkspaceBase; [key: string]: unknown };

export type WorkspaceBase = Object & { links?: { avatar?: { href?: string; name?: string }; self?: { href?: string; name?: string } }; uuid?: string; slug?: string; [key: string]: unknown };

/** A paginated list of workspace permissions. */
export type PaginatedWorkspaceAccess = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (WorkspaceAccess)[];
};

/** A paginated list of workspace memberships. */
export type PaginatedWorkspaceMemberships = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (WorkspaceMembership)[];
};

export type WorkspaceMembership = Object & { links?: { self?: { href?: string; name?: string } }; user?: Account; workspace?: Workspace; [key: string]: unknown };

export type Workspace = Object & { links?: { avatar?: { href?: string; name?: string }; html?: { href?: string; name?: string }; members?: { href?: string; name?: string }; owners?: { href?: string; name?: string }; projects?: { href?: string; name?: string }; repositories?: { href?: string; name?: string }; snippets?: { href?: string; name?: string }; self?: { href?: string; name?: string } }; uuid?: string; name?: string; slug?: string; is_private?: boolean; is_personal?: boolean; enforced_signed_commits?: boolean; is_privacy_enforced?: boolean; forking_mode?: "allow_forks" | "internal_only"; created_on?: string; updated_on?: string; [key: string]: unknown };

export type PullrequestComment = Comment & { pullrequest?: Pullrequest; resolution?: CommentResolution; pending?: boolean; [key: string]: unknown };

export type PullrequestCommentTask = PullrequestTask & { comment?: Comment };

export type Branch = Ref & { merge_strategies?: ("merge_commit" | "squash" | "fast_forward" | "squash_fast_forward" | "rebase_fast_forward" | "rebase_merge")[]; default_merge_strategy?: string; [key: string]: unknown };

export type CommitComment = Comment & { commit?: Commit; [key: string]: unknown };

/** A paginated list of branches. */
export type PaginatedBranches = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Branch)[];
};

/** A paginated list of tags. */
export type PaginatedTags = {
  /** Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute. */
  size?: number;
  /** Page number of the current results. This is an optional element that is not provided in all responses. */
  page?: number;
  /** Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values. */
  pagelen?: number;
  /** Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs. */
  next?: string;
  /** Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs. */
  previous?: string;
  values?: (Tag)[];
};

export type Commit = BaseCommit & { repository?: Repository; participants?: (Participant)[]; [key: string]: unknown };

export type Tag = Ref & { message?: string; date?: string; tagger?: Author; [key: string]: unknown };
