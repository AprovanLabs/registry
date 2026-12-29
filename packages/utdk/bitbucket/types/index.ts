import type { Account, Branch, Comment, CommentResolution, Commit, CommitComment, Commitstatus, PaginatedAccounts, PaginatedBranches, PaginatedChangeset, PaginatedCommitComments, PaginatedCommitstatuses, PaginatedFiles, PaginatedHookEvents, PaginatedPipelineSteps, PaginatedPipelines, PaginatedProjects, PaginatedPullrequestComments, PaginatedPullrequests, PaginatedRefs, PaginatedRepositories, PaginatedTags, PaginatedTasks, PaginatedTreeentries, PaginatedWebhookSubscriptions, PaginatedWorkspaceAccess, PaginatedWorkspaceMemberships, Participant, Pipeline, PipelineStep, Project, Pullrequest, PullrequestComment, PullrequestCommentTask, PullrequestMergeabilityChecks, Repository, Tag, WebhookSubscription, Workspace, WorkspaceMembership } from "./schemas.js";

export type BitbucketClient = {
  /**
   * Returns a paginated list of all valid webhook events for the specified entity. **The team and user webhooks are deprecated, and you should use workspace instead. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).** This is public data that does not require any scopes or authentication. NOTE: The example response is a truncated response object for the `workspace` `subject_type`. We return the same structure for the other `subject_type` objects.
   */
  listSubscribableWebhookTypes: (input: {
    /** A resource or subject type. */
    subject_type: "repository" | "workspace";
  }) => Promise<PaginatedHookEvents>;

  /**
   * Returns a paginated list of all repositories owned by the specified workspace.  The result can be narrowed down based on the authenticated user's role.  E.g. with `?role=contributor`, only those repositories that the authenticated user has write access to are returned (this includes any repo the user is an admin on, as that implies write access).  This endpoint also supports filtering and sorting of the results. See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.
   */
  listRepositoriesInWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  Filters the result based on the authenticated user's role on each repository.  * **member**: returns repositories to which the user has explicit read access * **contributor**: returns repositories to which the user has explicit write access * **admin**: returns repositories to which the user has explicit administrator access * **owner**: returns all repositories owned by the current user  */
    role?: "admin" | "contributor" | "member" | "owner";
    /**  Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    q?: string;
    /**  Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).          */
    sort?: string;
  }) => Promise<PaginatedRepositories>;

  /**
   * Returns the object describing this repository.
   */
  getRepository: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Repository>;

  /**
   * Creates a new repository.  Note: In order to set the project for the newly created repository, pass in either the project key or the project UUID as part of the request body as shown in the examples below:  ``` $ curl -X POST -H "Content-Type: application/json" -d '{     "scm": "git",     "project": {         "key": "MARS"     } }' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding ```  or  ``` $ curl -X POST -H "Content-Type: application/json" -d '{     "scm": "git",     "project": {         "key": "{ba516952-992a-4c2d-acbd-17d502922f96}"     } }' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding ```  The project must be assigned for all repositories. If the project is not provided, the repository is automatically assigned to the oldest project in the workspace.  Note: In order to require signed commits for the newly created repository, pass in `enforced_signed_commits` as part of the request body as shown in the example below. This requires the workspace to be on a Premium plan. Cannot be disabled while the setting is enforced at the project or workspace level.  ``` $ curl -X POST -H "Content-Type: application/json" -d '{     "enforced_signed_commits": true }' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding ```  Note: In the examples above, the workspace ID `teamsinspace`, and/or the repository name `hablanding` can be replaced by UUIDs.
   */
  createRepository: (input: {
    body?: Repository;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Repository>;

  /**
   * Since this endpoint can be used to both update and to create a repository, the request body depends on the intent.  #### Creation  See the POST documentation for the repository endpoint for an example of the request body.  #### Update  Note: Changing the `name` of the repository will cause the location to be changed. This is because the URL of the repo is derived from the name (a process called slugification). In such a scenario, it is possible for the request to fail if the newly created slug conflicts with an existing repository's slug. But if there is no conflict, the new location will be returned in the `Location` header of the response.  Note: Changing the `enforced_signed_commits` setting requires the workspace to be on a Premium plan. Cannot be disabled while the setting is enforced at the project or workspace level.
   */
  updateRepository: (input: {
    body?: Repository;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Repository>;

  /**
   * Deletes the repository. This is an irreversible operation.  This does not affect its forks.
   */
  deleteRepository: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** If a repository has been moved to a new location, use this parameter to show users a friendly message in the Bitbucket UI that the repository has moved to a new location. However, a GET to this endpoint will still return a 404.  */
    redirect_to?: string;
  }) => Promise<undefined>;

  /**
   * Returns the specified commit.
   */
  getCommit: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Commit>;

  /**
   * Approve the specified commit as the authenticated user.  This operation is only available to users that have explicit access to the repository. In contrast, just the fact that a repository is publicly accessible to users does not give them the ability to approve commits.
   */
  approveCommit: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Participant>;

  /**
   * Redact the authenticated user's approval of the specified commit.  This operation is only available to users that have explicit access to the repository. In contrast, just the fact that a repository is publicly accessible to users does not give them the ability to approve commits.
   */
  unapproveCommit: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the commit's comments.  This includes both global and inline comments.  The default sorting is oldest to newest and can be overridden with the `sort` query parameter.
   */
  listCommitsComments: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    q?: string;
    /** Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    sort?: string;
  }) => Promise<PaginatedCommitComments>;

  /**
   * Creates new comment on the specified commit.  To post a reply to an existing comment, include the `parent.id` field:  ``` $ curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/db9ba1e031d07a02603eae0e559a7adc010257fc/comments/ \   -X POST -u jdoe \   -H 'Content-Type: application/json' \   -d '{"content": {"raw": "One more thing!"},        "parent": {"id": 5728901}}' ```
   */
  createCommentForCommit: (input: {
    body: CommitComment;
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the specified commit comment.
   */
  getCommitComment: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<CommitComment>;

  /**
   * Used to update the contents of a comment. Only the content of the comment can be updated.  ``` $ curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/7f71b5/comments/5728901 \   -X PUT -u jdoe \   -H 'Content-Type: application/json' \   -d '{"content": {"raw": "One more thing!"}' ```
   */
  updateCommitComment: (input: {
    body: CommitComment;
    /** The id of the comment. */
    comment_id: number;
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Deletes the specified commit comment.  Note that deleting comments that have visible replies that point to them will not really delete the resource. This is to retain the integrity of the original comment tree. Instead, the `deleted` element is set to `true` and the content is blanked out. The comment will continue to be returned by the collections and self endpoints.
   */
  deleteCommitComment: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of all pull requests as part of which this commit was reviewed. Pull Request Commit Links app must be installed first before using this API; installation automatically occurs when 'Go to pull request' is clicked from the web interface for a commit's details.
   */
  listPullRequestsThatContainCommit: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces */
    workspace: string;
    /** The repository; either the UUID in curly braces, or the slug */
    repo_slug: string;
    /** The SHA1 of the commit */
    commit: string;
    /** Which page to retrieve */
    page?: number;
    /** How many pull requests to retrieve per page */
    pagelen?: number;
  }) => Promise<PaginatedPullrequests>;

  /**
   * Returns all statuses (e.g. build results) for a specific commit.
   */
  listCommitStatusesForCommit: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** If specified, only return commit status objects that were either created without a refname, or were created with the specified refname  */
    refname?: string;
    /** Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    q?: string;
    /** Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). Defaults to `created_on`.  */
    sort?: string;
  }) => Promise<PaginatedCommitstatuses>;

  /**
   * Creates a new build status against the specified commit.  If the specified key already exists, the existing status object will be overwritten.  Example:  ``` curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repo/commit/e10dae226959c2194f2b07b077c07762d93821cf/statuses/build/           -X POST -u jdoe -H 'Content-Type: application/json'           -d '{     "key": "MY-BUILD",     "state": "SUCCESSFUL",     "description": "42 tests passed",     "url": "https://www.example.org/my-build-result"   }' ```  When creating a new commit status, you can use a URI template for the URL. Templates are URLs that contain variable names that Bitbucket will evaluate at runtime whenever the URL is displayed anywhere similar to parameter substitution in [Bitbucket Connect](https://developer.atlassian.com/bitbucket/concepts/context-parameters.html). For example, one could use `https://foo.com/builds/{repository.full_name}` which Bitbucket will turn into `https://foo.com/builds/foo/bar` at render time. The context variables available are `repository` and `commit`.  To associate a commit status to a pull request, the refname field must be set to the source branch of the pull request.  Example: ``` curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repo/commit/e10dae226959c2194f2b07b077c07762d93821cf/statuses/build/           -X POST -u jdoe -H 'Content-Type: application/json'           -d '{     "key": "MY-BUILD",     "state": "SUCCESSFUL",     "description": "42 tests passed",     "url": "https://www.example.org/my-build-result",     "refname": "my-pr-branch"   }' ```
   */
  createBuildStatusForCommit: (input: {
    body?: Commitstatus;
    /** The commit's SHA1. */
    commit: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Commitstatus>;

  /**
   * Returns the specified build status for a commit.
   */
  getBuildStatusForCommit: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** The build status' unique key */
    key: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Commitstatus>;

  /**
   * Used to update the current status of a build status object on the specific commit.  This operation can also be used to change other properties of the build status:  * `state` * `name` * `description` * `url` * `refname`  The `key` cannot be changed.
   */
  updateBuildStatusForCommit: (input: {
    body?: Commitstatus;
    /** The commit's SHA1. */
    commit: string;
    /** The build status' unique key */
    key: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Commitstatus>;

  /**
   * These are the repository's commits. They are paginated and returned in reverse chronological order, similar to the output of `git log`. Like these tools, the DAG can be filtered.  #### GET /repositories/{workspace}/{repo_slug}/commits/  Returns all commits in the repo in topological order (newest commit first). All branches and tags are included (similar to `git log --all`).  #### GET /repositories/{workspace}/{repo_slug}/commits/?exclude=master  Returns all commits in the repo that are not on master (similar to `git log --all ^master`).  #### GET /repositories/{workspace}/{repo_slug}/commits/?include=foo&include=bar&exclude=fu&exclude=fubar  Returns all commits that are on refs `foo` or `bar`, but not on `fu` or `fubar` (similar to `git log foo bar ^fu ^fubar`).  An optional `path` parameter can be specified that will limit the results to commits that affect that path. `path` can either be a file or a directory. If a directory is specified, commits are returned that have modified any file in the directory tree rooted by `path`. It is important to note that if the `path` parameter is specified, the commits returned by this endpoint may no longer be a DAG, parent commits that do not modify the path will be omitted from the response.  #### GET /repositories/{workspace}/{repo_slug}/commits/?path=README.md&include=foo&include=bar&exclude=master  Returns all commits that are on refs `foo` or `bar`, but not on `master` that changed the file README.md.  #### GET /repositories/{workspace}/{repo_slug}/commits/?path=src/&include=foo&include=bar&exclude=master  Returns all commits that are on refs `foo` or `bar`, but not on `master` that changed to a file in any file in the directory src or its children.  Because the response could include a very large number of commits, it is paginated. Follow the 'next' link in the response to navigate to the next page of commits. As with other paginated resources, do not construct your own links.  When the include and exclude parameters are more than can fit in a query string, clients can use a `x-www-form-urlencoded` POST instead.
   */
  listCommits: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedChangeset>;

  /**
   * Identical to `GET /repositories/{workspace}/{repo_slug}/commits`, except that POST allows clients to place the include and exclude parameters in the request body to avoid URL length issues.  **Note that this resource does NOT support new commit creation.**
   */
  listCommitsWithIncludeExclude: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedChangeset>;

  /**
   * These are the repository's commits. They are paginated and returned in reverse chronological order, similar to the output of `git log`. Like these tools, the DAG can be filtered.  #### GET /repositories/{workspace}/{repo_slug}/commits/master  Returns all commits on ref `master` (similar to `git log master`).  #### GET /repositories/{workspace}/{repo_slug}/commits/dev?include=foo&exclude=master  Returns all commits on ref `dev` or `foo`, except those that are reachable on `master` (similar to `git log dev foo ^master`).  An optional `path` parameter can be specified that will limit the results to commits that affect that path. `path` can either be a file or a directory. If a directory is specified, commits are returned that have modified any file in the directory tree rooted by `path`. It is important to note that if the `path` parameter is specified, the commits returned by this endpoint may no longer be a DAG, parent commits that do not modify the path will be omitted from the response.  #### GET /repositories/{workspace}/{repo_slug}/commits/dev?path=README.md&include=foo&include=bar&exclude=master  Returns all commits that are on refs `dev` or `foo` or `bar`, but not on `master` that changed the file README.md.  #### GET /repositories/{workspace}/{repo_slug}/commits/dev?path=src/&include=foo&exclude=master  Returns all commits that are on refs `dev` or `foo`, but not on `master` that changed to a file in any file in the directory src or its children.  Because the response could include a very large number of commits, it is paginated. Follow the 'next' link in the response to navigate to the next page of commits. As with other paginated resources, do not construct your own links.  When the include and exclude parameters are more than can fit in a query string, clients can use a `x-www-form-urlencoded` POST instead.
   */
  listCommitsForRevision: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** A commit SHA1 or ref name. */
    revision: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedChangeset>;

  /**
   * Identical to `GET /repositories/{workspace}/{repo_slug}/commits/{revision}`, except that POST allows clients to place the include and exclude parameters in the request body to avoid URL length issues.  **Note that this resource does NOT support new commit creation.**
   */
  listCommitsForRevisionUsingIncludeExclude: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** A commit SHA1 or ref name. */
    revision: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedChangeset>;

  /**
   * Returns the repository's default reviewers.  These are the users that are automatically added as reviewers on every new pull request that is created. To obtain the repository's default reviewers as well as the default reviewers inherited from the project, use the [effective-default-reveiwers](#api-repositories-workspace-repo-slug-effective-default-reviewers-get) endpoint.
   */
  listDefaultReviewers: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedAccounts>;

  /**
   * Returns the specified reviewer.  This can be used to test whether a user is among the repository's default reviewers list. A 404 indicates that that specified user is not a default reviewer.
   */
  getDefaultReviewer: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the username or the UUID of the default reviewer, surrounded by curly-braces, for example: `{account UUID}`.  */
    target_username: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Account>;

  /**
   * Adds the specified user to the repository's list of default reviewers.  This method is idempotent. Adding a user a second time has no effect.
   */
  addUserToDefaultReviewers: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the username or the UUID of the default reviewer, surrounded by curly-braces, for example: `{account UUID}`.  */
    target_username: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Account>;

  /**
   * Removes a default reviewer from the repository.
   */
  removeUserFromDefaultReviewers: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the username or the UUID of the default reviewer, surrounded by curly-braces, for example: `{account UUID}`.  */
    target_username: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of download links associated with the repository.
   */
  listDownloadArtifacts: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Upload new download artifacts.  To upload files, perform a `multipart/form-data` POST containing one or more `files` fields:      $ echo Hello World > hello.txt     $ curl -s -u jdoe -X POST https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/downloads -F files=@hello.txt  When a file is uploaded with the same name as an existing artifact, then the existing file will be replaced.
   */
  uploadDownloadArtifact: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Return a redirect to the contents of a download artifact.  This endpoint returns the actual file contents and not the artifact's metadata.      $ curl -s -L https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/downloads/hello.txt     Hello World
   */
  getDownloadArtifactLink: (input: {
    /** Name of the file. */
    filename: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<unknown>;

  /**
   * Deletes the specified download artifact from the repository.
   */
  deleteDownloadArtifact: (input: {
    /** Name of the file. */
    filename: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of commits that modified the specified file.  Commits are returned in reverse chronological order. This is roughly equivalent to the following commands:      $ git log --follow --date-order <sha> <path>  By default, Bitbucket will follow renames and the path name in the returned entries reflects that. This can be turned off using the `?renames=false` query parameter.  Results are returned in descending chronological order by default, and like most endpoints you can [filter and sort](/cloud/bitbucket/rest/intro/#filtering) the response to only provide exactly the data you want.  The example response returns commits made before 2011-05-18 against a file named `README.rst`. The results are filtered to only return the path and date. This request can be made using:  ``` $ curl 'https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/filehistory/master/README.rst'\   '?fields=values.next,values.path,values.commit.date&q=commit.date<=2011-05-18' ```  In the response you can see that the file was renamed to `README.rst` by the commit made on 2011-05-16, and was previously named `README.txt`.
   */
  listCommitsThatModifiedFile: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** Path to the file. */
    path: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  When `true`, Bitbucket will follow the history of the file across renames (this is the default behavior). This can be turned off by specifying `false`. */
    renames?: string;
    /**  Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). */
    q?: string;
    /**  Name of a response property sort the result by as per [filtering and sorting](/cloud/bitbucket/rest/intro/#sorting-query-results).  */
    sort?: string;
  }) => Promise<PaginatedFiles>;

  /**
   * Returns a paginated list of all the forks of the specified repository.
   */
  listRepositoryForks: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Filters the result based on the authenticated user's role on each repository.  * **member**: returns repositories to which the user has explicit read access * **contributor**: returns repositories to which the user has explicit write access * **admin**: returns repositories to which the user has explicit administrator access * **owner**: returns all repositories owned by the current user  */
    role?: "admin" | "contributor" | "member" | "owner";
    /** Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    q?: string;
    /** Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    sort?: string;
  }) => Promise<PaginatedRepositories>;

  /**
   * Creates a new fork of the specified repository.  #### Forking a repository  To create a fork, specify the workspace explicitly as part of the request body:  ``` $ curl -X POST -u jdoe https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/forks \   -H 'Content-Type: application/json' -d '{     "name": "my-repository-fork",     "workspace": {       "slug": "my-workspace"     } }' ```  To fork a repository into the same workspace, also specify a new `name`.  When you specify a value for `name`, it will also affect the `slug`. The `slug` is reflected in the repository URL of the new fork. It is derived from `name` by substituting non-ASCII characters, removes whitespace, and changes characters to lower case. For example, `My repo` would turn into `my_repo`.  You need contributor access to create new forks within a workspace.   #### Change the properties of a new fork  By default the fork inherits most of its properties from the parent. However, since the optional POST body document follows the normal `repository` JSON schema and you can override the new fork's properties.  Properties that can be overridden include:  * description * fork_policy * language * mainbranch * is_private (note that a private repo's fork_policy might prohibit   the creation of public forks, in which `is_private=False` would fail) * has_issues (to initialize or disable the new repo's issue tracker --   note that the actual contents of the parent repository's issue   tracker are not copied during forking) * has_wiki (to initialize or disable the new repo's wiki --   note that the actual contents of the parent repository's wiki are not   copied during forking) * project (when forking into a private project, the fork's `is_private`   must be `true`)  Properties that cannot be modified include:  * scm * parent * full_name
   */
  forkRepository: (input: {
    body?: Repository;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Repository>;

  /**
   * Returns a paginated list of webhooks installed on this repository. 
   */
  listWebhooksForRepository: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`. */
    repo_slug: string;
  }) => Promise<PaginatedWebhookSubscriptions>;

  /**
   * Creates a new webhook on the specified repository.  Workspace webhooks are fired for events from all repositories contained by that workspace.  Example: ``` $ curl -X POST -u credentials -H 'Content-Type: application/json'   https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks   -d '     {       "description": "Webhook Description",       "url": "https://example.com/",       "active": true,       "secret": "this is a really bad secret",       "events": [         "repo:push",         "issue:created",         "issue:updated"       ]     }' ```  When the `secret` is provided it will be used as the key to generate a HMAC digest value sent in the `X-Hub-Signature` header at delivery time. Passing a `null` or empty `secret` or not passing a `secret` will leave the webhook's secret unset. Bitbucket only generates the `X-Hub-Signature` when the webhook's secret is set.  This call requires the webhook scope, as well as any scope that applies to the events that the webhook subscribes to. In the example above that means: `webhook`, `repository` and `issue`.  The `url` must properly resolve and cannot be an internal, non-routed address. 
   */
  createWebhookForRepository: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`. */
    repo_slug: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Returns the webhook with the specified id installed on the specified repository. 
   */
  getWebhookForRepository: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`. */
    repo_slug: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Updates the specified webhook subscription.  The following properties can be mutated:  * `description` * `url` * `secret` * `active` * `events`  The hook's secret is used as a key to generate the HMAC hex digest sent in the `X-Hub-Signature` header at delivery time. This signature is only generated when the hook has a secret.  Set the hook's secret by passing the new value in the `secret` field. Passing a `null` value in the `secret` field will remove the secret from the hook. The hook's secret can be left unchanged by not passing the `secret` field in the request. 
   */
  updateWebhookForRepository: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`. */
    repo_slug: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Deletes the specified webhook subscription from the given repository. 
   */
  deleteWebhookForRepository: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`. */
    repo_slug: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<undefined>;

  /**
   * Find pipelines in a repository.  Note that unlike other endpoints in the Bitbucket API, this endpoint utilizes query parameters to allow filtering and sorting of returned results. See [query parameters](#api-repositories-workspace-repo-slug-pipelines-get-request-Query%20parameters) for specific details. 
   */
  listPipelines: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the creator of the pipeline to filter by. */
    "creator.uuid"?: string;
    /** The type of the reference to filter by. */
    "target.ref_type"?: "BRANCH" | "TAG" | "ANNOTATED_TAG";
    /** The reference name to filter by. */
    "target.ref_name"?: string;
    /** The name of the branch to filter by. */
    "target.branch"?: string;
    /** The revision to filter by. */
    "target.commit.hash"?: string;
    /** The pipeline pattern to filter by. */
    "target.selector.pattern"?: string;
    /** The type of pipeline to filter by. */
    "target.selector.type"?: "BRANCH" | "TAG" | "CUSTOM" | "PULLREQUESTS" | "DEFAULT";
    /** The creation date to filter by. */
    created_on?: string;
    /** The trigger type to filter by. */
    trigger_type?: "PUSH" | "MANUAL" | "SCHEDULED" | "PARENT_STEP";
    /** The pipeline status to filter by. */
    status?: "PARSING" | "PENDING" | "PAUSED" | "HALTED" | "BUILDING" | "ERROR" | "PASSED" | "FAILED" | "STOPPED" | "UNKNOWN";
    /** The attribute name to sort on. */
    sort?: "creator.uuid" | "created_on" | "run_creation_date";
    /** The page number of elements to retrieve. */
    page?: number;
    /** The maximum number of results to return. */
    pagelen?: number;
  }) => Promise<PaginatedPipelines>;

  /**
   * Endpoint to create and initiate a pipeline. There are a number of different options to initiate a pipeline, where the payload of the request will determine which type of pipeline will be instantiated.  ## Trigger a pipeline for a branch  One way to trigger pipelines is by specifying the branch for which you want to trigger a pipeline. The specified branch will be used to determine which pipeline definition from the `bitbucket-pipelines.yml` file will be applied to initiate the pipeline. The pipeline will then do a clone of the repository and checkout the latest revision of the specified branch.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "ref_type": "branch",           "type": "pipeline_ref_target",           "ref_name": "master"         }       }' ```  ## Trigger a pipeline for a commit on a branch or tag  You can initiate a pipeline for a specific commit and in the context of a specified reference (e.g. a branch, tag or bookmark). The specified reference will be used to determine which pipeline definition from the bitbucket-pipelines.yml file will be applied to initiate the pipeline. The pipeline will clone the repository and then do a checkout the specified reference.  The following reference types are supported:  * `branch` * `named_branch` * `bookmark`  * `tag`  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "commit": {             "type": "commit",             "hash": "ce5b7431602f7cbba007062eeb55225c6e18e956"           },           "ref_type": "branch",           "type": "pipeline_ref_target",           "ref_name": "master"         }       }' ```  ## Trigger a specific pipeline definition for a commit  You can trigger a specific pipeline that is defined in your `bitbucket-pipelines.yml` file for a specific commit. In addition to the commit revision, you specify the type and pattern of the selector that identifies the pipeline definition. The resulting pipeline will then clone the repository and checkout the specified revision.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "commit": {             "hash":"a3c4e02c9a3755eccdc3764e6ea13facdf30f923",             "type":"commit"           },           "selector": {             "type":"custom",             "pattern":"Deploy to production"           },           "type":"pipeline_commit_target"         }       }' ```  ## Trigger a specific pipeline definition for a commit on a branch or tag  You can trigger a specific pipeline that is defined in your `bitbucket-pipelines.yml` file for a specific commit in the context of a specified reference. In addition to the commit revision, you specify the type and pattern of the selector that identifies the pipeline definition, as well as the reference information. The resulting pipeline will then clone the repository a checkout the specified reference.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "commit": {             "hash":"a3c4e02c9a3755eccdc3764e6ea13facdf30f923",             "type":"commit"           },           "selector": {             "type": "custom",             "pattern": "Deploy to production"           },           "type": "pipeline_ref_target",           "ref_name": "master",           "ref_type": "branch"         }       }' ```  ## Trigger a custom pipeline with variables  In addition to triggering a custom pipeline that is defined in your `bitbucket-pipelines.yml` file as shown in the examples above, you can specify variables that will be available for your build. In the request, provide a list of variables, specifying the following for each variable: key, value, and whether it should be secured or not (this field is optional and defaults to not secured).  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "type": "pipeline_ref_target",           "ref_type": "branch",           "ref_name": "master",           "selector": {             "type": "custom",             "pattern": "Deploy to production"           }         },         "variables": [           {             "key": "var1key",             "value": "var1value",             "secured": true           },           {             "key": "var2key",             "value": "var2value"           }         ]       }' ```  ## Trigger a pull request pipeline  You can also initiate a pipeline for a specific pull request.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/json' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \       -d '       {         "target": {           "type": "pipeline_pullrequest_target",           "source": "pull-request-branch",           "destination": "master",           "destination_commit": {             "hash": "9f848b7"           },           "commit": {             "hash": "1a372fc"           },           "pullrequest": {             "id": "3"           },           "selector": {             "type": "pull-requests",             "pattern": "**"           }         }       }' ```  # On-demand pipeline  By default, pipelines run using the YAML in the repository’s `bitbucket-pipelines.yml` configuration file. With an _on-demand_ pipeline, you include the pipeline’s YAML in the request body. That YAML applies only to that run and overrides the YAML in `bitbucket-pipelines.yml`.  Just like with regular pipelines, there is a number of different options to initiate an on-demand pipeline. However, since the payload contains YAML configuration in this case, _query parameters_ are used to supply the necessary metadata to determine which type of pipeline will be instantiated. These query parameters are derived from the JSON equivalent by turning each property into a key-value pair with the JSON path of the property as the new key.  ## Optional on-demand query parameters  Use `merge_defaults=true` to merge repository-level defaults into the supplied YAML. Pipelines merges `image`, `options`, `clone`, `export`, `labels`, and definitions. The supplied YAML still controls pipeline steps.  Use `target_branch_to_create` to create a branch from the requested branch or commit target before the run starts. Pipelines then uses the new branch as the on-demand pipeline target.  ## Trigger on-demand pipeline for a branch  You can initiate an on-demand pipeline for a specific branch. This branch will be used to determine which pipeline definition from the supplied YAML configuration will be applied to initiate the pipeline. The pipeline will then do a clone of the repository and check out the latest revision of the specified branch.  To trigger an on-demand pipeline for a _branch_ the requesting user must have **write permission** for that branch (which can be limited by [branch restrictions](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)).  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/yaml' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master \       -d ' pipelines:   default:     - step:         script:           - echo This is an on-demand pipeline' ```  ## Trigger on-demand pipeline for a commit on a branch or tag  You can initiate an on-demand pipeline for a specific commit and in the context of a specified reference (branch or tag). The specified reference will be used to determine which pipeline definition from the supplied YAML configuration will be applied to initiate the pipeline. The pipeline will clone the repository and check out the specified reference.  To trigger an on-demand pipeline for a _branch_ the requesting user must have **write permission** for that branch (which can be limited by [branch restrictions](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)).  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/yaml' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master&target.commit.hash=ce5b7431602f7cbba007062eeb55225c6e18e956 \       -d ' pipelines:   default:     - step:         script:           - echo This is an on-demand pipeline' ```  ## Trigger a specific on-demand pipeline definition for a commit  You can trigger a specific pipeline that is defined in the supplied YAML configuration for a specific commit. In addition to the commit revision, you specify the type and pattern of the selector that identifies the pipeline definition. The resulting pipeline will then clone the repository and checkout the specified revision.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/yaml' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_commit_target&target.commit.hash=a3c4e02c9a3755eccdc3764e6ea13facdf30f923&target.selector.type=custom&target.selector.pattern=security-scan \       -d ' pipelines:   custom:     security-scan:       - step:           script:             - echo Run on-demand security scan ```  ## Trigger a custom on-demand pipeline with variables  In addition to triggering a custom on-demand pipeline that is defined in the supplied YAML configuration as shown in the examples above, you can specify variables that will be available for your build. In the request, provide each variable as an indexed set of query parameters representing its key, value, and whether it should be secured or not (this field is optional and defaults to not secured).  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/yaml' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master&target.selector.type=custom&target.selector.pattern=security-scan&variables[0].key=var1key&variables[0].value=var1value&variables[0].secured=true&variables[1].key=var2key&variables[1].value=var2value \       -d ' pipelines:   custom:     security-scan:       - variables:           - name: var1key           - name: var2key       - step:           script:             - echo Run on-demand security scan' ```  ## Trigger a pull request pipeline  You can also initiate an on-demand pipeline for a specific pull request.  ### Example  ``` $ curl -X POST -is -u '{atlassian_account_email}:{api_token}' \       -H 'Content-Type: application/yaml' \       https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_pullrequest_target&target.source=pull-request-branch&target.destination=destination&target.destination_commit.hash=9f848b7&target.commit.hash=1a372fc&target.pullrequest.id=3&target.selector.type=pull-requests&target.selector.pattern=** \       -d ' pipelines:   pull-requests:     "**":       - step:           script:             - echo This is an on-demand pipeline' ``` 
   */
  runPipeline: (input: {
    body: Pipeline;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** Whether to merge repository-level defaults into the supplied YAML. Defaults to false. */
    merge_defaults?: boolean;
    /** Optional branch name to create from the requested branch or commit target. */
    target_branch_to_create?: string;
  }) => Promise<Pipeline>;

  /**
   * Retrieve a specified pipeline
   */
  getPipeline: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The pipeline UUID. */
    pipeline_uuid: string;
  }) => Promise<Pipeline>;

  /**
   * Find steps for the given pipeline.
   */
  listStepsForPipeline: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
  }) => Promise<PaginatedPipelineSteps>;

  /**
   * Retrieve a given step of a pipeline.
   */
  getStepOfPipeline: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
  }) => Promise<PipelineStep>;

  /**
   * Retrieve the log file for a given step of a pipeline.  This endpoint supports (and encourages!) the use of [HTTP Range requests](https://tools.ietf.org/html/rfc7233) to deal with potentially very large log files.
   */
  getLogFileForStep: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
  }) => Promise<undefined>;

  /**
   * Retrieve the log file for a build container or service container.  This endpoint supports (and encourages!) the use of [HTTP Range requests](https://tools.ietf.org/html/rfc7233) to deal with potentially very large log files.
   */
  getLogsForBuildContainerOrService: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
    /** For the main build container specify the step UUID; for a service container specify the service container UUID */
    log_uuid: string;
  }) => Promise<undefined>;

  /**
   * Resume execution of a paused or halted step in a pipeline.  A step can be resumed only when it is pending (`state.name` is `PENDING`) and its `state.stage.name` is `PAUSED` or `HALTED`. 
   */
  resumePipelineStep: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
  }) => Promise<undefined>;

  /**
   * Get a summary of test reports for a given step of a pipeline.
   */
  getSummaryOfTestReportsForGiven: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
  }) => Promise<undefined>;

  /**
   * Get test cases for a given step of a pipeline.
   */
  getTestCasesForGivenStepOf: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
  }) => Promise<undefined>;

  /**
   * Get test case reasons (output) for a given test case in a step of a pipeline.
   */
  getTestCaseReasonsForGivenTest: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
    /** The UUID of the step. */
    step_uuid: string;
    /** The UUID of the test case. */
    test_case_uuid: string;
  }) => Promise<undefined>;

  /**
   * Signal the stop of a pipeline and all of its steps that not have completed yet.
   */
  stopPipeline: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The repository. */
    repo_slug: string;
    /** The UUID of the pipeline. */
    pipeline_uuid: string;
  }) => Promise<undefined>;

  /**
   * Returns all pull requests on the specified repository.  By default only open pull requests are returned. This can be controlled using the `state` query parameter. To retrieve pull requests that are in one of multiple states, repeat the `state` parameter for each individual state.  This endpoint also supports filtering and sorting of the results. See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.
   */
  listPullRequests: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Only return pull requests that are in this state. This parameter can be repeated. */
    state?: "OPEN" | "MERGED" | "DECLINED" | "SUPERSEDED";
  }) => Promise<PaginatedPullrequests>;

  /**
   * Creates a new pull request where the destination repository is this repository and the author is the authenticated user.  The minimum required fields to create a pull request are `title` and `source`, specified by a branch name.  ``` curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests \     -u my-username:my-password \     --request POST \     --header 'Content-Type: application/json' \     --data '{         "title": "My Title",         "source": {             "branch": {                 "name": "staging"             }         }     }' ```  If the pull request's `destination` is not specified, it will default to the `repository.mainbranch`. To open a pull request to a different branch, say from a feature branch to a staging branch, specify a `destination` (same format as the `source`):  ``` {     "title": "My Title",     "source": {         "branch": {             "name": "my-feature-branch"         }     },     "destination": {         "branch": {             "name": "staging"         }     } } ```  Reviewers can be specified by adding an array of user objects as the `reviewers` property.  ``` {     "title": "My Title",     "source": {         "branch": {             "name": "my-feature-branch"         }     },     "reviewers": [         {             "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"         }     ] } ```  Other fields:  * `description` - a string * `close_source_branch` - boolean that specifies if the source branch should be closed upon merging * `draft` - boolean that specifies whether the pull request is a draft
   */
  createPullRequest: (input: {
    body?: Pullrequest;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Pullrequest>;

  /**
   * Returns a paginated list of the pull request's activity log.  The activity log includes reviewer comments, updates, approvals and change requests.  Comments created on a file or a line of code have an inline property.  Comment example: ``` {     "pagelen": 20,     "values": [         {             "comment": {                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695/comments/118571088"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695/_/diff#comment-118571088"                     }                 },                 "deleted": false,                 "pullrequest": {                     "type": "pullrequest",                     "id": 5695,                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                         },                         "html": {                             "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                         }                     },                     "title": "Add my feature"                 },                 "content": {                     "raw": "inline with to a dn from lines",                     "markup": "markdown",                     "html": "<p>inline with to a dn from lines</p>",                     "type": "rendered"                 },                 "created_on": "2019-09-27T00:33:46.039178+00:00",                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "created_on": "2019-09-27T00:33:46.039178+00:00",                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "updated_on": "2019-09-27T00:33:46.055384+00:00",                 "inline": {                     "context_lines": "",                     "to": null,                     "path": "",                     "outdated": false,                     "from": 211                 },                 "type": "pullrequest_comment",                 "id": 118571088             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```  Updates include a state property of OPEN, MERGED, or DECLINED.  Update example: ``` {     "pagelen": 20,     "values": [         {             "update": {                 "description": "",                 "title": "Add my feature",                 "destination": {                     "commit": {                         "type": "commit",                         "hash": "6a2c16e4a152",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/6a2c16e4a152"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository/commits/6a2c16e4a152"                             }                         }                     },                     "branch": {                         "name": "master"                     },                     "repository": {                         "name": "my-repository",                         "type": "repository",                         "full_name": "my-workspace/my-repository",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository"                             },                             "avatar": {                                 "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"                             }                         },                         "uuid": "{}"                     }                 },                 "reason": "",                 "source": {                     "commit": {                         "type": "commit",                         "hash": "728c8bad1813",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/728c8bad1813"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository/commits/728c8bad1813"                             }                         }                     },                     "branch": {                         "name": "my-feature-branch"                     },                     "repository": {                         "name": "my-repository",                         "type": "repository",                         "full_name": "my-workspace/my-repository",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository"                             },                             "avatar": {                                 "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"                             }                         },                         "uuid": "{}"                     }                 },                 "state": "OPEN",                 "author": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "date": "2019-05-10T06:48:25.305565+00:00"             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```  Approval example: ``` {     "pagelen": 20,     "values": [         {             "approval": {                 "date": "2019-09-27T00:37:19.849534+00:00",                 "pullrequest": {                     "type": "pullrequest",                     "id": 5695,                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                         },                         "html": {                             "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                         }                     },                     "title": "Add my feature"                 },                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 }             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```
   */
  listPullRequestActivityLog: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the specified pull request.
   */
  getPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Pullrequest>;

  /**
   * Mutates the specified pull request.  This can be used to change the pull request's branches or description.  Only open pull requests can be mutated.
   */
  updatePullRequest: (input: {
    body?: Pullrequest;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Pullrequest>;

  /**
   * Returns a paginated list of the pull request's activity log.  The activity log includes reviewer comments, updates, approvals and change requests.  Comments created on a file or a line of code have an inline property.  Comment example: ``` {     "pagelen": 20,     "values": [         {             "comment": {                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695/comments/118571088"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695/_/diff#comment-118571088"                     }                 },                 "deleted": false,                 "pullrequest": {                     "type": "pullrequest",                     "id": 5695,                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                         },                         "html": {                             "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                         }                     },                     "title": "Add my feature"                 },                 "content": {                     "raw": "inline with to a dn from lines",                     "markup": "markdown",                     "html": "<p>inline with to a dn from lines</p>",                     "type": "rendered"                 },                 "created_on": "2019-09-27T00:33:46.039178+00:00",                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "created_on": "2019-09-27T00:33:46.039178+00:00",                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "updated_on": "2019-09-27T00:33:46.055384+00:00",                 "inline": {                     "context_lines": "",                     "to": null,                     "path": "",                     "outdated": false,                     "from": 211                 },                 "type": "pullrequest_comment",                 "id": 118571088             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```  Updates include a state property of OPEN, MERGED, or DECLINED.  Update example: ``` {     "pagelen": 20,     "values": [         {             "update": {                 "description": "",                 "title": "Add my feature",                 "destination": {                     "commit": {                         "type": "commit",                         "hash": "6a2c16e4a152",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/6a2c16e4a152"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository/commits/6a2c16e4a152"                             }                         }                     },                     "branch": {                         "name": "master"                     },                     "repository": {                         "name": "my-repository",                         "type": "repository",                         "full_name": "my-workspace/my-repository",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository"                             },                             "avatar": {                                 "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"                             }                         },                         "uuid": "{}"                     }                 },                 "reason": "",                 "source": {                     "commit": {                         "type": "commit",                         "hash": "728c8bad1813",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/728c8bad1813"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository/commits/728c8bad1813"                             }                         }                     },                     "branch": {                         "name": "my-feature-branch"                     },                     "repository": {                         "name": "my-repository",                         "type": "repository",                         "full_name": "my-workspace/my-repository",                         "links": {                             "self": {                                 "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository"                             },                             "html": {                                 "href": "https://bitbucket.org/my-workspace/my-repository"                             },                             "avatar": {                                 "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"                             }                         },                         "uuid": "{}"                     }                 },                 "state": "OPEN",                 "author": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 },                 "date": "2019-05-10T06:48:25.305565+00:00"             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```  Approval example: ``` {     "pagelen": 20,     "values": [         {             "approval": {                 "date": "2019-09-27T00:37:19.849534+00:00",                 "pullrequest": {                     "type": "pullrequest",                     "id": 5695,                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                         },                         "html": {                             "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                         }                     },                     "title": "Add my feature"                 },                 "user": {                     "display_name": "Name Lastname",                     "uuid": "{}",                     "links": {                         "self": {                             "href": "https://api.bitbucket.org/2.0/users/%7B%7D"                         },                         "html": {                             "href": "https://bitbucket.org/%7B%7D/"                         },                         "avatar": {                             "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"                         }                     },                     "type": "user",                     "nickname": "Name",                     "account_id": ""                 }             },             "pull_request": {                 "type": "pullrequest",                 "id": 5695,                 "links": {                     "self": {                         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests/5695"                     },                     "html": {                         "href": "https://bitbucket.org/my-workspace/my-repository/pull-requests/5695"                     }                 },                 "title": "Add my feature"             }         }     ] } ```
   */
  listPullRequestActivityLog2: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Approve the specified pull request as the authenticated user.
   */
  approvePullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Participant>;

  /**
   * Redact the authenticated user's approval of the specified pull request.
   */
  unapprovePullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of the pull request's comments.  This includes both global, inline comments and replies.  The default sorting is oldest to newest and can be overridden with the `sort` query parameter.  This endpoint also supports filtering and sorting of the results. See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.
   */
  listCommentsOnPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedPullrequestComments>;

  /**
   * Creates a new pull request comment.  Returns the newly created pull request comment.
   */
  createCommentOnPullRequest: (input: {
    body: PullrequestComment;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestComment>;

  /**
   * Returns a specific pull request comment.
   */
  getCommentOnPullRequest: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestComment>;

  /**
   * Updates a specific pull request comment.
   */
  updateCommentOnPullRequest: (input: {
    body: PullrequestComment;
    /** The id of the comment. */
    comment_id: number;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestComment>;

  /**
   * Deletes a specific pull request comment.
   */
  deleteCommentOnPullRequest: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Resolve a comment thread
   */
  resolveCommentThread: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<CommentResolution>;

  /**
   * Reopen a comment thread
   */
  reopenCommentThread: (input: {
    /** The id of the comment. */
    comment_id: number;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of the pull request's commits.  These are the commits that are being merged into the destination branch when the pull requests gets accepted.
   */
  listCommitsOnPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Redirects to the [repository file conflicts](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-file-conflicts-spec-get) with the revspec that corresponds to the pull request.
   */
  getFileConflictsForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<unknown>;

  /**
   * Declines the pull request.
   */
  declinePullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Pullrequest>;

  /**
   * Redirects to the [repository diff](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diff-spec-get) with the revspec that corresponds to the pull request.
   */
  listChangesInPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<unknown>;

  /**
   * Redirects to the [repository diffstat](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diffstat-spec-get) with the revspec that corresponds to the pull request.
   */
  getDiffStatForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<unknown>;

  /**
   * Merges the pull request.  If the destination branch has an active merge queue, the pull request is added to the queue instead. The API returns a 202 with a polling link to the task-status API in the Location header, even when `async` is false. Calling it again on a queued pull request returns the same link.  Merge queues support the `merge_commit`, `squash` and `rebase_merge` strategies. If no strategy is given, the queue's default is used.
   */
  mergePullRequest: (input: {
    type: string;
    /** The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB. */
    message?: string;
    /** Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False */
    close_source_branch?: boolean;
    /** The merge strategy that will be used to merge the pull request. */
    merge_strategy?: "merge_commit" | "squash" | "fast_forward" | "squash_fast_forward" | "rebase_fast_forward" | "rebase_merge";
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Default value is false.   When set to true, runs merge asynchronously and immediately returns a 202 with polling link to the task-status API in the Location header.   When set to false, runs merge and waits for it to complete, returning 200 when it succeeds. If the duration of the merge exceeds a timeout threshold, the API returns a 202 with polling link to the task-status API in the Location header. */
    async?: boolean;
    [key: string]: unknown;
  }) => Promise<Pullrequest>;

  /**
   * When merging a pull request takes too long, the client receives a task ID along with a 202 status code. The task ID can be used in a call to this endpoint to check the status of a merge task.  ``` curl -X GET https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id> ```  If the merge task is not yet finished, a PENDING status will be returned.  ``` HTTP/2 200 {     "task_status": "PENDING",     "links": {         "self": {             "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id>"         }     } } ```  If the merge was successful, a SUCCESS status will be returned.  ``` HTTP/2 200 {     "task_status": "SUCCESS",     "links": {         "self": {             "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id>"         }     },     "merge_result": <the merged pull request object> } ```  If the merge task failed, an error will be returned.  ``` {     "type": "error",     "error": {         "message": "<error message>"     } } ```  If the pull request was added to a merge queue, the task reports its landing through the queue. A PENDING status is returned while it is in the queue, with a `queued_pullrequest` object once the queue has it. A SUCCESS status is returned once it merges, and an error if it leaves the queue without merging. The error message can contain Markdown.  Unknown or expired task IDs return a PENDING status.
   */
  getMergeTaskStatusForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** ID of the merge task */
    task_id: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the mergeability checks Bitbucket performs for this pull request, and whether each one currently allows the pull request to be merged - simulating what the merge endpoint checks before actually merging.  Checks cover pull request state, the current user's merge permissions, Git conflicts, configured standard and custom merge checks, and merge queue status when available. Each check's `blocking` attribute indicates whether it currently prevents merging. A failed check does not necessarily block a merge.  `pullrequest_state_check`, `current_user_permission_check`, and `git_mergeability_check` cover state, permission, and Git eligibility. One `standard_merge_check` is included per configured branch/merge restriction, and one `custom_pre_merge_check`/`custom_on_merge_check` per activated custom check - both omitted entirely, not reported as passing, when not configured. Not exhaustive: conditions Bitbucket can't evaluate without attempting the merge (e.g. dependency-merge requirements) aren't included. See `PullRequestMergeabilityCheckSchema` for per-check fields, and `q` below to exclude the checks that are expensive to evaluate.  For repositories with merge queues enabled, a `merge_queue_check` reports queue availability and whether the pull request is already queued. It is included for open, non-draft pull requests when the destination branch requires queueing, and for already-queued pull requests with a configured queue. The check is omitted when no merge queue is configured for the destination branch. When the check is present, `merge_queue` contains that configured queue's UUID, name and state. Already-queued pull requests return their blocking state check and any applicable queue check, without evaluating Git or other merge checks. A failed queue configuration read fails the whole request with `500`, as for custom merge check results.  Returns `500` if custom merge checks are configured but their results aren't currently retrievable, since the real merge action requires them too and would fail the same way.
   */
  listPullRequestMergeabilityChecks: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Only a limited subset of BBQL is supported here. Checks that are expensive to calculate can be excluded: `type!="git_mergeability_check"` skips Git conflict evaluation, and `check.kind!="maximum_commits_behind"` skips the bounded Git ancestry check behind that standard merge check. Combine both with `AND` (either order). Anything else returns `400 Bad Request`. */
    q?: string;
  }) => Promise<PullrequestMergeabilityChecks>;

  /**
   * Redirects to the [repository patch](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-patch-spec-get) with the revspec that corresponds to pull request.
   */
  getPatchForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<unknown>;

  /**
   * Request changes for a pull request
   */
  requestChangesForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Participant>;

  /**
   * Remove change request for a pull request
   */
  removeChangeRequestForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns all statuses (e.g. build results) for the given pull request.
   */
  listCommitStatusesForPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).  */
    q?: string;
    /** Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). Defaults to `created_on`.  */
    sort?: string;
  }) => Promise<PaginatedCommitstatuses>;

  /**
   * Returns a paginated list of the pull request's tasks.  This endpoint supports filtering and sorting of the results by the 'task' field. See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.
   */
  listTasksOnPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  Query string to narrow down the response. See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for details. */
    q?: string;
    /**  Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). Defaults to `created_on`.  */
    sort?: string;
    /**  Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.  */
    pagelen?: number;
  }) => Promise<PaginatedTasks>;

  /**
   * Creates a new pull request task.  Returns the newly created pull request task.  Tasks can optionally be created in relation to a comment specified by the comment's ID which will cause the task to appear below the comment on a pull request when viewed in Bitbucket.
   */
  createTaskOnPullRequest: (input: {
    /** task raw content */
    content: { raw: string };
    comment?: Comment;
    pending?: boolean;
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestCommentTask>;

  /**
   * Returns a specific pull request task.
   */
  getTaskOnPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** The ID of the task. */
    task_id: number;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestCommentTask>;

  /**
   * Updates a specific pull request task.
   */
  updateTaskOnPullRequest: (input: {
    /** task raw content */
    content?: { raw: string };
    state?: "RESOLVED" | "UNRESOLVED";
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** The ID of the task. */
    task_id: number;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PullrequestCommentTask>;

  /**
   * Deletes a specific pull request task.
   */
  deleteTaskOnPullRequest: (input: {
    /** The id of the pull request. */
    pull_request_id: number;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** The ID of the task. */
    task_id: number;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the branches and tags in the repository.  By default, results will be in the order the underlying source control system returns them and identical to the ordering one sees when running "$ git show-ref". Note that this follows simple lexical ordering of the ref names.  This can be undesirable as it does apply any natural sorting semantics, meaning for instance that refs are sorted ["branch1", "branch10", "branch2", "v10", "v11", "v9"] instead of ["branch1", "branch2", "branch10", "v9", "v10", "v11"].  Sorting can be changed using the ?sort= query parameter. When using ?sort=name to explicitly sort on ref name, Bitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.
   */
  listBranchesAndTags: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). */
    q?: string;
    /**  Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name` field is handled specially for refs in that, if specified as the sort field, it uses a natural sort order instead of the default lexicographical sort order. For example, it will return ['1.1', '1.2', '1.10'] instead of ['1.1', '1.10', '1.2']. */
    sort?: string;
  }) => Promise<PaginatedRefs>;

  /**
   * Returns a list of all open branches within the specified repository. Results will be in the order the source control manager returns them.  Branches support [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) that can be used to search for specific branches. For instance, to find all branches that have "stab" in their name:  ``` curl -s https://api.bitbucket.org/2.0/repositories/atlassian/aui/refs/branches -G --data-urlencode 'q=name ~ "stab"' ```  By default, results will be in the order the underlying source control system returns them and identical to the ordering one sees when running "$ git branch --list". Note that this follows simple lexical ordering of the ref names.  This can be undesirable as it does apply any natural sorting semantics, meaning for instance that tags are sorted ["v10", "v11", "v9"] instead of ["v9", "v10", "v11"].  Sorting can be changed using the ?q= query parameter. When using ?q=name to explicitly sort on ref name, Bitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.
   */
  listOpenBranches: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). */
    q?: string;
    /**  Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name` field is handled specially for branches in that, if specified as the sort field, it uses a natural sort order instead of the default lexicographical sort order. For example, it will return ['branch1', 'branch2', 'branch10'] instead of ['branch1', 'branch10', 'branch2']. */
    sort?: string;
  }) => Promise<PaginatedBranches>;

  /**
   * Creates a new branch in the specified repository.  The payload of the POST should consist of a JSON document that contains the name of the tag and the target hash.  ``` curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/refs/branches \ -s -u jdoe -X POST -H "Content-Type: application/json" \ -d '{     "name" : "my-new-branch",     "target" : {         "hash" : "default",     } }' ```  This call requires authentication. Private repositories require the caller to authenticate with an account that has appropriate authorization.  The branch name should not include any prefixes (e.g. refs/heads). This endpoint does support using short hash prefixes for the commit hash, but it may return a 400 response if the provided prefix is ambiguous. Using a full commit hash is the preferred approach.
   */
  createBranch: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Branch>;

  /**
   * Returns a branch object within the specified repository.  This call requires authentication. Private repositories require the caller to authenticate with an account that has appropriate authorization.  For Git, the branch name should not include any prefixes (e.g. refs/heads).
   */
  getBranch: (input: {
    /** The name of the branch. */
    name: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Branch>;

  /**
   * Delete a branch in the specified repository.  The main branch is not allowed to be deleted and will return a 400 response.  The branch name should not include any prefixes (e.g. refs/heads).
   */
  deleteBranch: (input: {
    /** The name of the branch. */
    name: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * Returns the tags in the repository.  By default, results will be in the order the underlying source control system returns them and identical to the ordering one sees when running "$ git tag --list". Note that this follows simple lexical ordering of the ref names.  This can be undesirable as it does apply any natural sorting semantics, meaning for instance that tags are sorted ["v10", "v11", "v9"] instead of ["v9", "v10", "v11"].  Sorting can be changed using the ?sort= query parameter. When using ?sort=name to explicitly sort on ref name, Bitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.
   */
  listTags: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /**  Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). */
    q?: string;
    /**  Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name` field is handled specially for tags in that, if specified as the sort field, it uses a natural sort order instead of the default lexicographical sort order. For example, it will return ['1.1', '1.2', '1.10'] instead of ['1.1', '1.10', '1.2']. */
    sort?: string;
  }) => Promise<PaginatedTags>;

  /**
   * Creates a new annotated tag in the specified repository.  The payload of the POST should consist of a JSON document that contains the name of the tag and the target hash.  ``` curl https://api.bitbucket.org/2.0/repositories/jdoe/myrepo/refs/tags \ -s -u jdoe -X POST -H "Content-Type: application/json" \ -d '{     "name" : "new-tag-name",     "target" : {         "hash" : "a1b2c3d4e5f6",     } }' ```  This endpoint does support using short hash prefixes for the commit hash, but it may return a 400 response if the provided prefix is ambiguous. Using a full commit hash is the preferred approach.  A message for the tag object may optionally be provided. If it is omitted or the provided message is empty, a default message of "Added tag <tagname> for changeset <shorthash>" will be used.
   */
  createTag: (input: {
    body: Tag;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Tag>;

  /**
   * Returns the specified tag.  ``` $ curl -s https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/refs/tags/3.8 -G | jq . {   "name": "3.8",   "links": {     "commits": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commits/3.8"     },     "self": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/refs/tags/3.8"     },     "html": {       "href": "https://bitbucket.org/my-workspace/my-repository/commits/tag/3.8"     }   },   "tagger": {     "raw": "Jane Doe <jane.doe@example.com>",     "type": "author",     "user": {       "username": "jdoe",       "nickname": "jdoe",       "display_name": "Jane Doe",       "type": "user",       "uuid": "{a295f8a8-5876-4d43-89b5-3ad8c6c3c51d}",       "links": {         "self": {           "href": "https://api.bitbucket.org/2.0/users/jdoe"         },         "html": {           "href": "https://bitbucket.org/jdoe/"         },         "avatar": {           "href": "https://bitbucket.org/account/jdoe/avatar/32/"         }       }     }   },   "date": "2016-05-01T18:52:25+00:00",   "message": "Added tag 3.8 for changeset f85de28eae32",   "type": "tag",   "target": {     "hash": "f85de28eae32e7d3064b1a1321309071bbaaa069",     "repository": {       "links": {         "self": {           "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository"         },         "html": {           "href": "https://bitbucket.org/my-workspace/my-repository"         },         "avatar": {           "href": "https://bitbucket.org/my-workspace/my-repository/avatar/32/"         }       },       "type": "repository",       "name": "my-repository",       "full_name": "my-workspace/my-repository",       "uuid": "{c75687fb-e99d-4579-9087-190dbd406d30}"     },     "links": {       "self": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/f85de28eae32e7d3064b1a1321309071bbaaa069"       },       "comments": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/comments"       },       "patch": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/patch/f85de28eae32e7d3064b1a1321309071bbaaa069"       },       "html": {         "href": "https://bitbucket.org/my-workspace/my-repository/commits/f85de28eae32e7d3064b1a1321309071bbaaa069"       },       "diff": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/diff/f85de28eae32e7d3064b1a1321309071bbaaa069"       },       "approve": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/approve"       },       "statuses": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/statuses"       }     },     "author": {       "raw": "Jane Doe <jane.doe@example.com>",       "type": "author",       "user": {         "username": "jdoe",         "nickname": "jdoe",         "display_name": "Jane Doe",         "type": "user",         "uuid": "{a295f8a8-5876-4d43-89b5-3ad8c6c3c51d}",         "links": {           "self": {             "href": "https://api.bitbucket.org/2.0/users/jdoe"           },           "html": {             "href": "https://bitbucket.org/jdoe/"           },           "avatar": {             "href": "https://bitbucket.org/account/jdoe/avatar/32/"           }         }       }     },     "parents": [       {         "hash": "9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2",         "type": "commit",         "links": {           "self": {             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2"           },           "html": {             "href": "https://bitbucket.org/my-workspace/my-repository/commits/9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2"           }         }       }     ],     "date": "2016-05-01T04:21:17+00:00",     "message": "debian: alphabetize build deps",     "type": "commit"   } } ```
   */
  getTag: (input: {
    /** The name of the tag. */
    name: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Tag>;

  /**
   * Delete a tag in the specified repository.  The tag name should not include any prefixes (e.g. refs/tags).
   */
  deleteTag: (input: {
    /** The name of the tag. */
    name: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;

  /**
   * This endpoint redirects the client to the directory listing of the root directory on the main branch.  This is equivalent to directly hitting [/2.0/repositories/{username}/{repo_slug}/src/{commit}/{path}](src/%7Bcommit%7D/%7Bpath%7D) without having to know the name or SHA1 of the repo's main branch.  To create new commits, [POST to this endpoint](#post)
   */
  getRootDirectoryOfMainBranch: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** Instead of returning the file's contents, return the (json) meta data for it. */
    format?: "meta";
  }) => Promise<PaginatedTreeentries>;

  /**
   * This endpoint is used to create new commits in the repository by uploading files.  To add a new file to a repository:  ``` $ curl https://api.bitbucket.org/2.0/repositories/username/slug/src \   -F /repo/path/to/image.png=@image.png ```  This will create a new commit on top of the main branch, inheriting the contents of the main branch, but adding (or overwriting) the `image.png` file to the repository in the `/repo/path/to` directory.  To create a commit that deletes files, use the `files` parameter:  ``` $ curl https://api.bitbucket.org/2.0/repositories/username/slug/src \   -F files=/file/to/delete/1.txt \   -F files=/file/to/delete/2.txt ```  You can add/modify/delete multiple files in a request. Rename/move a file by deleting the old path and adding the content at the new path.  This endpoint accepts `multipart/form-data` (as in the examples above), as well as `application/x-www-form-urlencoded`.  Note: `multipart/form-data` is currently not supported by Forge apps for this API.  #### multipart/form-data  A `multipart/form-data` post contains a series of "form fields" that identify both the individual files that are being uploaded, as well as additional, optional meta data.  Files are uploaded in file form fields (those that have a `Content-Disposition` parameter) whose field names point to the remote path in the repository where the file should be stored. Path field names are always interpreted to be absolute from the root of the repository, regardless whether the client uses a leading slash (as the above `curl` example did).  File contents are treated as bytes and are not decoded as text.  The commit message, as well as other non-file meta data for the request, is sent along as normal form field elements. Meta data fields share the same namespace as the file objects. For `multipart/form-data` bodies that should not lead to any ambiguity, as the `Content-Disposition` header will contain the `filename` parameter to distinguish between a file named "message" and the commit message field.  #### application/x-www-form-urlencoded  It is also possible to upload new files using a simple `application/x-www-form-urlencoded` POST. This can be convenient when uploading pure text files:  ``` $ curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src \   --data-urlencode "/path/to/me.txt=Lorem ipsum." \   --data-urlencode "message=Initial commit" \   --data-urlencode "author=Jane Doe <jane.doe@example.com>" ```  There could be a field name clash if a client were to upload a file named "message", as this filename clashes with the meta data property for the commit message. To avoid this and to upload files whose names clash with the meta data properties, use a leading slash for the files, e.g. `curl --data-urlencode "/message=file contents"`.  When an explicit slash is omitted for a file whose path matches that of a meta data parameter, then it is interpreted as meta data, not as a file.  #### Executables and links  While this API aims to facilitate the most common use cases, it is possible to perform some more advanced operations like creating a new symlink in the repository, or creating an executable file.  Files can be supplied with a `x-attributes` value in the `Content-Disposition` header. For example, to upload an executable file, as well as create a symlink from `README.txt` to `README`:  ``` --===============1438169132528273974== Content-Type: text/plain; charset="us-ascii" MIME-Version: 1.0 Content-Transfer-Encoding: 7bit Content-ID: "bin/shutdown.sh" Content-Disposition: attachment; filename="shutdown.sh"; x-attributes:"executable"  #!/bin/sh halt  --===============1438169132528273974== Content-Type: text/plain; charset="us-ascii" MIME-Version: 1.0 Content-Transfer-Encoding: 7bit Content-ID: "/README.txt" Content-Disposition: attachment; filename="README.txt"; x-attributes:"link"  README --===============1438169132528273974==-- ```  Links are files that contain the target path and have `x-attributes:"link"` set.  When overwriting links with files, or vice versa, the newly uploaded file determines both the new contents, as well as the attributes. That means uploading a file without specifying `x-attributes="link"` will create a regular file, even if the parent commit hosted a symlink at the same path.  The same applies to executables. When modifying an existing executable file, the form-data file element must include `x-attributes="executable"` in order to preserve the executable status of the file.  Note that this API does not support the creation or manipulation of subrepos / submodules.
   */
  createCommitByUploadingFile: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** The commit message. When omitted, Bitbucket uses a canned string. */
    message?: string;
    /**  The raw string to be used as the new commit's author. This string follows the format `Jane Doe <jane.doe@example.com>`.  When omitted, Bitbucket uses the authenticated user's full/display name and primary email address. Commits cannot be created anonymously. */
    author?: string;
    /**  #### Deprecation Notice: Support for specifying multiple parent commits is deprecated and will be removed in a future release. Only a single SHA1 is accepted.  A SHA1 of the commit that should be the parent of the newly created commit. When omitted, the new commit will inherit from and become a child of the main branch's tip/HEAD commit. */
    parents?: string;
    /**  Optional field that declares the files that the request is manipulating. When adding a new file to a repo, or when overwriting an existing file, the client can just upload the full contents of the file in a normal form field and the use of this `files` meta data field is redundant. However, when the `files` field contains a file path that does not have a corresponding, identically-named form field, then Bitbucket interprets that as the client wanting to replace the named file with the null set and the file is deleted instead.  Paths in the repo that are referenced in neither files nor an individual file field, remain unchanged and carry over from the parent to the new commit.  This API does not support renaming as an explicit feature. To rename a file, simply delete it and recreate it under the new name in the same commit.  */
    files?: string;
    /**  The name of the branch that the new commit should be created on. When omitted, the commit will be created on top of the main branch and will become the main branch's new head.  When a branch name is provided that already exists in the repo, then the commit will be created on top of that branch. In this case, *if* a parent SHA1 was also provided, then it is asserted that the parent is the branch's tip/HEAD at the time the request is made. When this is not the case, a 409 is returned.  When a new branch name is specified (that does not already exist in the repo), and no parent SHA1s are provided, then the new commit will inherit from the current main branch's tip/HEAD commit, but not advance the main branch. The new commit will be the new branch. When the request *also* specifies a parent SHA1, then the new commit and branch are created directly on top of the parent commit, regardless of the state of the main branch.  When a branch name is not specified, but a parent SHA1 is provided, then Bitbucket asserts that it represents the main branch's current HEAD/tip, or a 409 is returned.  When a branch name is not specified and the repo is empty, the new commit will become the repo's root commit and will be on the main branch.  When a branch name is specified and the repo is empty, the new commit will become the repo's root commit and also define the repo's main branch going forward.  This API cannot be used to create additional root commits in non-empty repos.  The branch field cannot be repeated.  As a side effect, this API can be used to create a new branch without modifying any files, by specifying a new branch name in this field, together with `parents`, but omitting the `files` fields, while not sending any files. This will create a new commit and branch with the same contents as the first parent. The diff of this commit against its first parent will be empty.  */
    branch?: string;
  }) => Promise<undefined>;

  /**
   * This endpoints is used to retrieve the contents of a single file, or the contents of a directory at a specified revision.  #### Raw file contents  When `path` points to a file, this endpoint returns the raw contents. The response's Content-Type is derived from the filename extension (not from the contents). The file contents are not processed and no character encoding/recoding is performed and as a result no character encoding is included as part of the Content-Type.  The `Content-Disposition` header will be "attachment" to prevent browsers from running executable files.  If the file is managed by LFS, then a 301 redirect pointing to Atlassian's media services platform is returned.  The response includes an ETag that is based on the contents of the file and its attributes. This means that an empty `__init__.py` always returns the same ETag, regardless on the directory it lives in, or the commit it is on.  #### File meta data  When the request for a file path includes the query parameter `?format=meta`, instead of returning the file's raw contents, Bitbucket instead returns the JSON object describing the file's properties:  ```javascript $ curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef/tests/__init__.py?format=meta {   "links": {     "self": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py"     },     "meta": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py?format=meta"     }   },   "path": "tests/__init__.py",   "commit": {     "type": "commit",     "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",     "links": {       "self": {         "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"       },       "html": {         "href": "https://bitbucket.org/my-workspace/my-repository/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"       }     }   },   "attributes": [],   "type": "commit_file",   "size": 0 } ```  File objects contain an `attributes` element that contains a list of possible modifiers. Currently defined values are:  * `link` -- indicates that the entry is a symbolic link. The contents     of the file represent the path the link points to. * `executable` -- indicates that the file has the executable bit set. * `subrepository` -- indicates that the entry points to a submodule or     subrepo. The contents of the file is the SHA1 of the repository     pointed to. * `binary` -- indicates whether Bitbucket thinks the file is binary.  This endpoint can provide an alternative to how a HEAD request can be used to check for the existence of a file, or a file's size without incurring the overhead of receiving its full contents.   #### Directory listings  When `path` points to a directory instead of a file, the response is a paginated list of directory and file objects in the same order as the underlying SCM system would return them.  For example:  ```javascript $ curl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef/tests {   "pagelen": 10,   "values": [     {       "path": "tests/test_project",       "type": "commit_directory",       "links": {         "self": {           "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/"         },         "meta": {           "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/?format=meta"         }       },       "commit": {         "type": "commit",         "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",         "links": {           "self": {             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"           },           "html": {             "href": "https://bitbucket.org/my-workspace/my-repository/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"           }         }       }     },     {       "links": {         "self": {           "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py"         },         "meta": {           "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py?format=meta"         }       },       "path": "tests/__init__.py",       "commit": {         "type": "commit",         "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",         "links": {           "self": {             "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"           },           "html": {             "href": "https://bitbucket.org/my-workspace/my-repository/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"           }         }       },       "attributes": [],       "type": "commit_file",       "size": 0     }   ],   "page": 1,   "size": 2 } ```  When listing the contents of the repo's root directory, the use of a trailing slash at the end of the URL is required.  The response by default is not recursive, meaning that only the direct contents of a path are returned. The response does not recurse down into subdirectories. In order to "walk" the entire directory tree, the client can either parse each response and follow the `self` links of each `commit_directory` object, or can specify a `max_depth` to recurse to.  The max_depth parameter will do a breadth-first search to return the contents of the subdirectories up to the depth specified. Breadth-first search was chosen as it leads to the least amount of file system operations for git. If the `max_depth` parameter is specified to be too large, the call will time out and return a 555.  Each returned object is either a `commit_file`, or a `commit_directory`, both of which contain a `path` element. This path is the absolute path from the root of the repository. Each object also contains a `commit` object which embeds the commit the file is on. Note that this is merely the commit that was used in the URL. It is *not* the commit that last modified the file.  Directory objects have 2 representations. Their `self` link returns the paginated contents of the directory. The `meta` link on the other hand returns the actual `directory` object itself, e.g.:  ```javascript {   "path": "tests/test_project",   "type": "commit_directory",   "links": {     "self": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/"     },     "meta": {       "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/?format=meta"     }   },   "commit": { ... } } ```  #### Querying, filtering and sorting  Like most API endpoints, this API supports the Bitbucket querying/filtering syntax and so you could filter a directory listing to only include entries that match certain criteria. For instance, to list all binary files over 1kb use the expression:  `size > 1024 and attributes = "binary"`  which after urlencoding yields the query string:  `?q=size%3E1024+and+attributes%3D%22binary%22`  To change the ordering of the response, use the `?sort` parameter:  `.../src/eefd5ef/?sort=-size`  See [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.
   */
  getFileOrDirectoryContents: (input: {
    /** The commit's SHA1. */
    commit: string;
    /** Path to the file. */
    path: string;
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
    /** If 'meta' is provided, returns the (json) meta data for the contents of the file.  If 'rendered' is provided, returns the contents of a non-binary file in HTML-formatted rendered markup. The 'rendered' option only supports these filetypes: `.md`, `.markdown`, `.mkd`, `.mkdn`, `.mdown`, `.text`, `.rst`, and `.textile`. Since Git does not generally track what text encoding scheme is used, this endpoint attempts to detect the most appropriate character encoding. While usually correct, determining the character encoding can be ambiguous which in exceptional cases can lead to misinterpretation of the characters. As such, the raw element in the response object should not be treated as equivalent to the file's actual contents. */
    format?: "meta" | "rendered";
    /** Optional filter expression as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). */
    q?: string;
    /** Optional sorting parameter as per [filtering and sorting](/cloud/bitbucket/rest/intro/#sorting-query-results). */
    sort?: string;
    /** If provided, returns the contents of the repository and its subdirectories recursively until the specified max_depth of nested directories. When omitted, this defaults to 1. */
    max_depth?: number;
  }) => Promise<PaginatedTreeentries>;

  /**
   * Returns a paginated list of all the watchers on the specified repository.
   */
  listRepositoriesWatchers: (input: {
    /** This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.  */
    repo_slug: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedAccounts>;

  /**
   * Returns the currently logged in user.
   */
  getCurrentUser: () => Promise<Account>;

  /**
   * Returns all the authenticated user's email addresses. Both confirmed and unconfirmed.
   */
  listEmailAddressesForCurrentUser: () => Promise<unknown>;

  /**
   * Returns an object for each workspace accessible to the caller. This object also contains details on whether the caller has admin permissions on the workspace (`"administrator" = true`) or not (`"administrator" = false`).  Queries support filtering based on administrator permissions, [sorting](/cloud/bitbucket/rest/intro/#sorting-query-results) or [filtering](/cloud/bitbucket/rest/intro/#filtering) by `slug`. Results can be [paginated](/cloud/bitbucket/rest/intro/#pagination).
   */
  listWorkspacesForCurrentUser: (input: {
    /** Name of a response property to sort results (only slug is supported). */
    sort?: string;
    /** Filter workspaces based on which ones the caller has admin permissions or not. */
    administrator?: boolean;
  }) => Promise<PaginatedWorkspaceAccess>;

  /**
   * Gets the public information associated with a user account.  If the user's profile is private, `location`, `website` and `created_on` elements are omitted.  Note that the user object returned by this operation is changing significantly, due to privacy changes. See the [announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-changes-gdpr/#changes-to-bitbucket-user-objects) for details.
   */
  getUser: (input: {
    /** This can either be an Atlassian Account ID OR the UUID of the account, surrounded by curly-braces, for example: `{account UUID}`.  */
    selected_user: string;
  }) => Promise<Account>;

  /**
   * Returns the requested workspace.
   */
  getWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Workspace>;

  /**
   * Returns a paginated list of webhooks installed on this workspace.
   */
  listWebhooksForWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
  }) => Promise<PaginatedWebhookSubscriptions>;

  /**
   * Creates a new webhook on the specified workspace.  Workspace webhooks are fired for events from all repositories contained by that workspace.  Example: ``` $ curl -X POST -u credentials -H 'Content-Type: application/json'   https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks   -d '     {       "description": "Webhook Description",       "url": "https://example.com/",       "active": true,       "secret": "this is a really bad secret",       "events": [         "repo:push",         "issue:created",         "issue:updated"       ]     }' ```  When the `secret` is provided it will be used as the key to generate a HMAC digest value sent in the `X-Hub-Signature` header at delivery time. Passing a `null` or empty `secret` or not passing a `secret` will leave the webhook's secret unset. Bitbucket only generates the `X-Hub-Signature` when the webhook's secret is set.  This call requires the webhook scope, as well as any scope that applies to the events that the webhook subscribes to. In the example above that means: `webhook`, `repository` and `issue`.  The `url` must properly resolve and cannot be an internal, non-routed address.  Only workspace owners can install webhooks on workspaces. 
   */
  createWebhookForWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Returns the webhook with the specified id installed on the specified workspace. 
   */
  getWebhookForWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Updates the specified webhook subscription.  The following properties can be mutated:  * `description` * `url` * `secret` * `active` * `events`  The hook's secret is used as a key to generate the HMAC hex digest sent in the X-Hub-Signature header at delivery time. This signature is only generated when the hook has a secret.  Set the hook's secret by passing the new value in the secret field . Passing a null value in the secret field will remove the secret from the hook. The hook's secret can be left unchanged by not passing the secret field in the request. 
   */
  updateWebhookForWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<WebhookSubscription>;

  /**
   * Deletes the specified webhook subscription from the given workspace. 
   */
  deleteWebhookForWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`. */
    workspace: string;
    /** The webhook's id. */
    uid: string;
  }) => Promise<undefined>;

  /**
   * Returns all members of the requested workspace.  This endpoint additionally supports [filtering](/cloud/bitbucket/rest/intro/#filtering) by email address, if called by a workspace administrator, integration or workspace access token. This is done by adding the following query string parameter:  * `q=user.email IN ("user1@org.com","user2@org.com")`  When filtering by email, you can query up to 90 addresses at a time. Note that the query parameter values need to be URL escaped, so the final query string should be:  * `q=user.email%20IN%20(%22user1@org.com%22,%22user2@org.com%22)`  Email addresses that you filter by (and only these email addresses) can be included in the response using the `fields` query parameter:  * `&fields=+values.user.email` - add the `email` field to the default `user` response object * `&fields=values.user.email,values.user.account_id` - only return user email addresses and account IDs  Once again, all query parameter values must be URL escaped.
   */
  listUsersInWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedWorkspaceMemberships>;

  /**
   * Returns the workspace membership, which includes a `User` object for the member and a `Workspace` object for the requested workspace.
   */
  getUserMembershipForWorkspace: (input: {
    /** Member's UUID or Atlassian ID. */
    member: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<WorkspaceMembership>;

  /**
   * Returns the list of projects in this workspace.
   */
  listProjectsInWorkspace: (input: {
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<PaginatedProjects>;

  /**
   * Creates a new project.  Note: Setting `enforced_signed_commits` requires the workspace to be on a Premium plan. Cannot be disabled while the setting is enforced at the workspace level.  Note that the avatar has to be embedded as either a data-url or a URL to an external image as shown in the examples below:  ``` $ body=$(cat << EOF {     "name": "Mars Project",     "key": "MARS",     "description": "Software for colonizing mars.",     "links": {         "avatar": {             "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."         }     },     "is_private": false } EOF ) $ curl -H "Content-Type: application/json" \        -X POST \        -d "$body" \        https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq . {   // Serialized project document } ```  or even:  ``` $ body=$(cat << EOF {     "name": "Mars Project",     "key": "MARS",     "description": "Software for colonizing mars.",     "links": {         "avatar": {             "href": "http://i.imgur.com/72tRx4w.gif"         }     },     "is_private": false } EOF ) $ curl -H "Content-Type: application/json" \        -X POST \        -d "$body" \        https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq . {   // Serialized project document } ```
   */
  createProjectInWorkspace: (input: {
    body: Project;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Project>;

  /**
   * Returns the requested project.
   */
  getProjectForWorkspace: (input: {
    /** The project in question. This is the actual `key` assigned to the project.  */
    project_key: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Project>;

  /**
   * Since this endpoint can be used to both update and to create a project, the request body depends on the intent.  #### Creation  See the POST documentation for the project collection for an example of the request body.  Note: The `key` should not be specified in the body of request (since it is already present in the URL). The `name` is required, everything else is optional.  #### Update  See the POST documentation for the project collection for an example of the request body.  Note: The key is not required in the body (since it is already in the URL). The key may be specified in the body, if the intent is to change the key itself. In such a scenario, the location of the project is changed and is returned in the `Location` header of the response.  Note: Changing the `enforced_signed_commits` setting requires the workspace to be on a Premium plan. Cannot be disabled while the setting is enforced at the workspace level.
   */
  updateProjectForWorkspace: (input: {
    body: Project;
    /** The project in question. This is the actual `key` assigned to the project.  */
    project_key: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<Project>;

  /**
   * Deletes this project. This is an irreversible operation.  You cannot delete a project that still contains repositories. To delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete) or transfer the repositories first.  Example: ``` $ curl -X DELETE https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects/PROJ ```
   */
  deleteProjectForWorkspace: (input: {
    /** The project in question. This is the actual `key` assigned to the project.  */
    project_key: string;
    /** This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example: `{workspace UUID}`.  */
    workspace: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
