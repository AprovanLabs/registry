import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listSubscribableWebhookTypes": {
    "accessPath": [
      "listSubscribableWebhookTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/hook_events/{subject_type}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subject_type"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List subscribable webhook types",
    "parameterDescriptions": {
      "subject_type": "A resource or subject type."
    }
  },
  "listRepositoriesInWorkspace": {
    "accessPath": [
      "listRepositoriesInWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role",
      "q",
      "sort"
    ],
    "description": "List repositories in a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "role": "\nFilters the result based on the authenticated user's role on each repository.\n\n* **member**: returns repositories to which the user has explicit read access\n* **contributor**: returns repositories to which the user has explicit write access\n* **admin**: returns repositories to which the user has explicit administrator access\n* **owner**: returns all repositories owned by the current user\n",
      "q": "\nQuery string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n",
      "sort": "\nField by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n        "
    }
  },
  "getRepository": {
    "accessPath": [
      "getRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a repository",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "createRepository": {
    "accessPath": [
      "createRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a repository",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateRepository": {
    "accessPath": [
      "updateRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a repository",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteRepository": {
    "accessPath": [
      "deleteRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "redirect_to"
    ],
    "description": "Delete a repository",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "redirect_to": "If a repository has been moved to a new location, use this parameter to\nshow users a friendly message in the Bitbucket UI that the repository\nhas moved to a new location. However, a GET to this endpoint will still\nreturn a 404.\n"
    }
  },
  "getCommit": {
    "accessPath": [
      "getCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "approveCommit": {
    "accessPath": [
      "approveCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "unapproveCommit": {
    "accessPath": [
      "unapproveCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unapprove a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsComments": {
    "accessPath": [
      "listCommitsComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort"
    ],
    "description": "List a commit's comments",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "Query string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n",
      "sort": "Field by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n"
    }
  },
  "createCommentForCommit": {
    "accessPath": [
      "createCommentForCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create comment for a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getCommitComment": {
    "accessPath": [
      "getCommitComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a commit comment",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateCommitComment": {
    "accessPath": [
      "updateCommitComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a commit comment",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteCommitComment": {
    "accessPath": [
      "deleteCommitComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a commit comment",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listPullRequestsThatContainCommit": {
    "accessPath": [
      "listPullRequestsThatContainCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/pullrequests",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "commit"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "pagelen"
    ],
    "description": "List pull requests that contain a commit",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces",
      "repo_slug": "The repository; either the UUID in curly braces, or the slug",
      "commit": "The SHA1 of the commit",
      "page": "Which page to retrieve",
      "pagelen": "How many pull requests to retrieve per page"
    }
  },
  "listCommitStatusesForCommit": {
    "accessPath": [
      "listCommitStatusesForCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "refname",
      "q",
      "sort"
    ],
    "description": "List commit statuses for a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "refname": "If specified, only return commit status objects that were either\ncreated without a refname, or were created with the specified refname\n",
      "q": "Query string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n",
      "sort": "Field by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\nDefaults to `created_on`.\n"
    }
  },
  "createBuildStatusForCommit": {
    "accessPath": [
      "createBuildStatusForCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a build status for a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getBuildStatusForCommit": {
    "accessPath": [
      "getBuildStatusForCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "key",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a build status for a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "key": "The build status' unique key",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateBuildStatusForCommit": {
    "accessPath": [
      "updateBuildStatusForCommit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "key",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a build status for a commit",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "key": "The build status' unique key",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommits": {
    "accessPath": [
      "listCommits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List commits",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsWithIncludeExclude": {
    "accessPath": [
      "listCommitsWithIncludeExclude"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List commits with include/exclude",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsForRevision": {
    "accessPath": [
      "listCommitsForRevision"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commits/{revision}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "revision",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List commits for revision",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "revision": "A commit SHA1 or ref name.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsForRevisionUsingIncludeExclude": {
    "accessPath": [
      "listCommitsForRevisionUsingIncludeExclude"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/commits/{revision}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "revision",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List commits for revision using include/exclude",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "revision": "A commit SHA1 or ref name.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listDefaultReviewers": {
    "accessPath": [
      "listDefaultReviewers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/default-reviewers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List default reviewers",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getDefaultReviewer": {
    "accessPath": [
      "getDefaultReviewer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "target_username",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a default reviewer",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "target_username": "This can either be the username or the UUID of the default reviewer,\nsurrounded by curly-braces, for example: `{account UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "addUserToDefaultReviewers": {
    "accessPath": [
      "addUserToDefaultReviewers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "target_username",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a user to the default reviewers",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "target_username": "This can either be the username or the UUID of the default reviewer,\nsurrounded by curly-braces, for example: `{account UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "removeUserFromDefaultReviewers": {
    "accessPath": [
      "removeUserFromDefaultReviewers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "target_username",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a user from the default reviewers",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "target_username": "This can either be the username or the UUID of the default reviewer,\nsurrounded by curly-braces, for example: `{account UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listDownloadArtifacts": {
    "accessPath": [
      "listDownloadArtifacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/downloads",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List download artifacts",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "uploadDownloadArtifact": {
    "accessPath": [
      "uploadDownloadArtifact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/downloads",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a download artifact",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getDownloadArtifactLink": {
    "accessPath": [
      "getDownloadArtifactLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/downloads/{filename}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "filename",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a download artifact link",
    "parameterDescriptions": {
      "filename": "Name of the file.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteDownloadArtifact": {
    "accessPath": [
      "deleteDownloadArtifact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/downloads/{filename}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "filename",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a download artifact",
    "parameterDescriptions": {
      "filename": "Name of the file.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsThatModifiedFile": {
    "accessPath": [
      "listCommitsThatModifiedFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/filehistory/{commit}/{path}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "path",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "renames",
      "q",
      "sort"
    ],
    "description": "List commits that modified a file",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "path": "Path to the file.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "renames": "\nWhen `true`, Bitbucket will follow the history of the file across\nrenames (this is the default behavior). This can be turned off by\nspecifying `false`.",
      "q": "\nQuery string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).",
      "sort": "\nName of a response property sort the result by as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#sorting-query-results).\n"
    }
  },
  "listRepositoryForks": {
    "accessPath": [
      "listRepositoryForks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/forks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "role",
      "q",
      "sort"
    ],
    "description": "List repository forks",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "role": "Filters the result based on the authenticated user's role on each repository.\n\n* **member**: returns repositories to which the user has explicit read access\n* **contributor**: returns repositories to which the user has explicit write access\n* **admin**: returns repositories to which the user has explicit administrator access\n* **owner**: returns all repositories owned by the current user\n",
      "q": "Query string to narrow down the response as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n",
      "sort": "Field by which the results should be sorted as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n"
    }
  },
  "forkRepository": {
    "accessPath": [
      "forkRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/forks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fork a repository",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listWebhooksForRepository": {
    "accessPath": [
      "listWebhooksForRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhooks for a repository",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`."
    }
  },
  "createWebhookForRepository": {
    "accessPath": [
      "createWebhookForRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook for a repository",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`."
    }
  },
  "getWebhookForRepository": {
    "accessPath": [
      "getWebhookForRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook for a repository",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "updateWebhookForRepository": {
    "accessPath": [
      "updateWebhookForRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook for a repository",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "deleteWebhookForRepository": {
    "accessPath": [
      "deleteWebhookForRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook for a repository",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository, surrounded by curly-braces, for example: `{repository UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "listPipelines": {
    "accessPath": [
      "listPipelines"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "creator.uuid",
      "target.ref_type",
      "target.ref_name",
      "target.branch",
      "target.commit.hash",
      "target.selector.pattern",
      "target.selector.type",
      "created_on",
      "trigger_type",
      "status",
      "sort",
      "page",
      "pagelen"
    ],
    "description": "List pipelines",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "creator.uuid": "The UUID of the creator of the pipeline to filter by.",
      "target.ref_type": "The type of the reference to filter by.",
      "target.ref_name": "The reference name to filter by.",
      "target.branch": "The name of the branch to filter by.",
      "target.commit.hash": "The revision to filter by.",
      "target.selector.pattern": "The pipeline pattern to filter by.",
      "target.selector.type": "The type of pipeline to filter by.",
      "created_on": "The creation date to filter by.",
      "trigger_type": "The trigger type to filter by.",
      "status": "The pipeline status to filter by.",
      "sort": "The attribute name to sort on.",
      "page": "The page number of elements to retrieve.",
      "pagelen": "The maximum number of results to return."
    }
  },
  "runPipeline": {
    "accessPath": [
      "runPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "merge_defaults",
      "target_branch_to_create"
    ],
    "description": "Run a pipeline",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "merge_defaults": "Whether to merge repository-level defaults into the supplied YAML. Defaults to false.",
      "target_branch_to_create": "Optional branch name to create from the requested branch or commit target."
    }
  },
  "getPipeline": {
    "accessPath": [
      "getPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a pipeline",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The pipeline UUID."
    }
  },
  "listStepsForPipeline": {
    "accessPath": [
      "listStepsForPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List steps for a pipeline",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline."
    }
  },
  "getStepOfPipeline": {
    "accessPath": [
      "getStepOfPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a step of a pipeline",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step."
    }
  },
  "getLogFileForStep": {
    "accessPath": [
      "getLogFileForStep"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/log",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get log file for a step",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step."
    }
  },
  "getLogsForBuildContainerOrService": {
    "accessPath": [
      "getLogsForBuildContainerOrService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/logs/{log_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid",
      "log_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the logs for the build container or a service container for a given step of a pipeline.",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step.",
      "log_uuid": "For the main build container specify the step UUID; for a service container specify the service container UUID"
    }
  },
  "resumePipelineStep": {
    "accessPath": [
      "resumePipelineStep"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resume a pipeline step",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step."
    }
  },
  "getSummaryOfTestReportsForGiven": {
    "accessPath": [
      "getSummaryOfTestReportsForGiven"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a summary of test reports for a given step of a pipeline.",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step."
    }
  },
  "getTestCasesForGivenStepOf": {
    "accessPath": [
      "getTestCasesForGivenStepOf"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports/test_cases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get test cases for a given step of a pipeline.",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step."
    }
  },
  "getTestCaseReasonsForGivenTest": {
    "accessPath": [
      "getTestCaseReasonsForGivenTest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports/test_cases/{test_case_uuid}/test_case_reasons",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid",
      "step_uuid",
      "test_case_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get test case reasons (output) for a given test case in a step of a pipeline.",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline.",
      "step_uuid": "The UUID of the step.",
      "test_case_uuid": "The UUID of the test case."
    }
  },
  "stopPipeline": {
    "accessPath": [
      "stopPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/stopPipeline",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "repo_slug",
      "pipeline_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop a pipeline",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "repo_slug": "The repository.",
      "pipeline_uuid": "The UUID of the pipeline."
    }
  },
  "listPullRequests": {
    "accessPath": [
      "listPullRequests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "state"
    ],
    "description": "List pull requests",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "state": "Only return pull requests that are in this state. This parameter can be repeated."
    }
  },
  "createPullRequest": {
    "accessPath": [
      "createPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a pull request",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listPullRequestActivityLog": {
    "accessPath": [
      "listPullRequestActivityLog"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/activity",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a pull request activity log",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getPullRequest": {
    "accessPath": [
      "getPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updatePullRequest": {
    "accessPath": [
      "updatePullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listPullRequestActivityLog2": {
    "accessPath": [
      "listPullRequestActivityLog2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/activity",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a pull request activity log",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "approvePullRequest": {
    "accessPath": [
      "approvePullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "unapprovePullRequest": {
    "accessPath": [
      "unapprovePullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unapprove a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommentsOnPullRequest": {
    "accessPath": [
      "listCommentsOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List comments on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "createCommentOnPullRequest": {
    "accessPath": [
      "createCommentOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a comment on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getCommentOnPullRequest": {
    "accessPath": [
      "getCommentOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a comment on a pull request",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateCommentOnPullRequest": {
    "accessPath": [
      "updateCommentOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a comment on a pull request",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteCommentOnPullRequest": {
    "accessPath": [
      "deleteCommentOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a comment on a pull request",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "resolveCommentThread": {
    "accessPath": [
      "resolveCommentThread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}/resolve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resolve a comment thread",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "reopenCommentThread": {
    "accessPath": [
      "reopenCommentThread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}/resolve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id",
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reopen a comment thread",
    "parameterDescriptions": {
      "comment_id": "The id of the comment.",
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitsOnPullRequest": {
    "accessPath": [
      "listCommitsOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/commits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List commits on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getFileConflictsForPullRequest": {
    "accessPath": [
      "getFileConflictsForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/conflicts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get file conflicts for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "declinePullRequest": {
    "accessPath": [
      "declinePullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/decline",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Decline a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listChangesInPullRequest": {
    "accessPath": [
      "listChangesInPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/diff",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List changes in a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getDiffStatForPullRequest": {
    "accessPath": [
      "getDiffStatForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/diffstat",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the diff stat for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "mergePullRequest": {
    "accessPath": [
      "mergePullRequest"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "message",
      "close_source_branch",
      "merge_strategy"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "async"
    ],
    "description": "Merge a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "async": "Default value is false.\n\n\nWhen set to true, runs merge asynchronously and\nimmediately returns a 202 with polling link to\nthe task-status API in the Location header.\n\n\nWhen set to false, runs merge and waits for it to\ncomplete, returning 200 when it succeeds. If the\nduration of the merge exceeds a timeout threshold,\nthe API returns a 202 with polling link to the\ntask-status API in the Location header."
    }
  },
  "getMergeTaskStatusForPullRequest": {
    "accessPath": [
      "getMergeTaskStatusForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/merge/task-status/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "task_id",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the merge task status for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "task_id": "ID of the merge task",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listPullRequestMergeabilityChecks": {
    "accessPath": [
      "listPullRequestMergeabilityChecks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/mergeability/checks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q"
    ],
    "description": "List pull request mergeability checks",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "Only a limited subset of BBQL is supported here. Checks that are expensive to calculate can be excluded: `type!=\"git_mergeability_check\"` skips Git conflict evaluation, and `check.kind!=\"maximum_commits_behind\"` skips the bounded Git ancestry check behind that standard merge check. Combine both with `AND` (either order). Anything else returns `400 Bad Request`."
    }
  },
  "getPatchForPullRequest": {
    "accessPath": [
      "getPatchForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/patch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the patch for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "requestChangesForPullRequest": {
    "accessPath": [
      "requestChangesForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/request-changes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Request changes for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "removeChangeRequestForPullRequest": {
    "accessPath": [
      "removeChangeRequestForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/request-changes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove change request for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listCommitStatusesForPullRequest": {
    "accessPath": [
      "listCommitStatusesForPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort"
    ],
    "description": "List commit statuses for a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "Query string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\n",
      "sort": "Field by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\nDefaults to `created_on`.\n"
    }
  },
  "listTasksOnPullRequest": {
    "accessPath": [
      "listTasksOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort",
      "pagelen"
    ],
    "description": "List tasks on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "\nQuery string to narrow down the response. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for details.",
      "sort": "\nField by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).\nDefaults to `created_on`.\n",
      "pagelen": "\nCurrent number of objects on the existing page.\nThe default value is 10 with 100 being the maximum allowed value.\nIndividual APIs may enforce different values.\n"
    }
  },
  "createTaskOnPullRequest": {
    "accessPath": [
      "createTaskOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "comment",
      "pending"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a task on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getTaskOnPullRequest": {
    "accessPath": [
      "getTaskOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "task_id",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a task on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "task_id": "The ID of the task.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateTaskOnPullRequest": {
    "accessPath": [
      "updateTaskOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "state"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "task_id",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a task on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "task_id": "The ID of the task.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteTaskOnPullRequest": {
    "accessPath": [
      "deleteTaskOnPullRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pull_request_id",
      "repo_slug",
      "task_id",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a task on a pull request",
    "parameterDescriptions": {
      "pull_request_id": "The id of the pull request.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "task_id": "The ID of the task.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listBranchesAndTags": {
    "accessPath": [
      "listBranchesAndTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort"
    ],
    "description": "List branches and tags",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "\nQuery string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).",
      "sort": "\nField by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name`\nfield is handled specially for refs in that, if specified as the sort field, it\nuses a natural sort order instead of the default lexicographical sort order. For example,\nit will return ['1.1', '1.2', '1.10'] instead of ['1.1', '1.10', '1.2']."
    }
  },
  "listOpenBranches": {
    "accessPath": [
      "listOpenBranches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort"
    ],
    "description": "List open branches",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "\nQuery string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).",
      "sort": "\nField by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name`\nfield is handled specially for branches in that, if specified as the sort field, it\nuses a natural sort order instead of the default lexicographical sort order. For example,\nit will return ['branch1', 'branch2', 'branch10'] instead of ['branch1', 'branch10', 'branch2']."
    }
  },
  "createBranch": {
    "accessPath": [
      "createBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a branch",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getBranch": {
    "accessPath": [
      "getBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/branches/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "name",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a branch",
    "parameterDescriptions": {
      "name": "The name of the branch.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteBranch": {
    "accessPath": [
      "deleteBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/branches/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "name",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a branch",
    "parameterDescriptions": {
      "name": "The name of the branch.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listTags": {
    "accessPath": [
      "listTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "sort"
    ],
    "description": "List tags",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "q": "\nQuery string to narrow down the response as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).",
      "sort": "\nField by which the results should be sorted as per\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering). The `name`\nfield is handled specially for tags in that, if specified as the sort field, it\nuses a natural sort order instead of the default lexicographical sort order. For example,\nit will return ['1.1', '1.2', '1.10'] instead of ['1.1', '1.10', '1.2']."
    }
  },
  "createTag": {
    "accessPath": [
      "createTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a tag",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getTag": {
    "accessPath": [
      "getTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/tags/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "name",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a tag",
    "parameterDescriptions": {
      "name": "The name of the tag.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteTag": {
    "accessPath": [
      "deleteTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/refs/tags/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "name",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a tag",
    "parameterDescriptions": {
      "name": "The name of the tag.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getRootDirectoryOfMainBranch": {
    "accessPath": [
      "getRootDirectoryOfMainBranch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/src",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "format"
    ],
    "description": "Get the root directory of the main branch",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "format": "Instead of returning the file's contents, return the (json) meta data for it."
    }
  },
  "createCommitByUploadingFile": {
    "accessPath": [
      "createCommitByUploadingFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/src",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "message",
      "author",
      "parents",
      "files",
      "branch"
    ],
    "description": "Create a commit by uploading a file",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "message": "The commit message. When omitted, Bitbucket uses a canned string.",
      "author": "\nThe raw string to be used as the new commit's author.\nThis string follows the format\n`Jane Doe <jane.doe@example.com>`.\n\nWhen omitted, Bitbucket uses the authenticated user's\nfull/display name and primary email address. Commits cannot\nbe created anonymously.",
      "parents": "\n#### Deprecation Notice:\nSupport for specifying multiple parent\ncommits is deprecated and will be removed in a future release.\nOnly a single SHA1 is accepted.\n\nA SHA1 of the commit that should be the parent of the newly created\ncommit. When omitted, the new commit will inherit from and\nbecome a child of the main branch's tip/HEAD commit.",
      "files": "\nOptional field that declares the files that the request is\nmanipulating. When adding a new file to a repo, or when\noverwriting an existing file, the client can just upload\nthe full contents of the file in a normal form field and\nthe use of this `files` meta data field is redundant.\nHowever, when the `files` field contains a file path that\ndoes not have a corresponding, identically-named form\nfield, then Bitbucket interprets that as the client wanting\nto replace the named file with the null set and the file is\ndeleted instead.\n\nPaths in the repo that are referenced in neither files nor\nan individual file field, remain unchanged and carry over\nfrom the parent to the new commit.\n\nThis API does not support renaming as an explicit feature.\nTo rename a file, simply delete it and recreate it under\nthe new name in the same commit.\n",
      "branch": "\nThe name of the branch that the new commit should be\ncreated on. When omitted, the commit will be created on top\nof the main branch and will become the main branch's new\nhead.\n\nWhen a branch name is provided that already exists in the\nrepo, then the commit will be created on top of that\nbranch. In this case, *if* a parent SHA1 was also provided,\nthen it is asserted that the parent is the branch's\ntip/HEAD at the time the request is made. When this is not\nthe case, a 409 is returned.\n\nWhen a new branch name is specified (that does not already\nexist in the repo), and no parent SHA1s are provided, then\nthe new commit will inherit from the current main branch's\ntip/HEAD commit, but not advance the main branch. The new\ncommit will be the new branch. When the request *also*\nspecifies a parent SHA1, then the new commit and branch\nare created directly on top of the parent commit,\nregardless of the state of the main branch.\n\nWhen a branch name is not specified, but a parent SHA1 is\nprovided, then Bitbucket asserts that it represents the\nmain branch's current HEAD/tip, or a 409 is returned.\n\nWhen a branch name is not specified and the repo is empty,\nthe new commit will become the repo's root commit and will\nbe on the main branch.\n\nWhen a branch name is specified and the repo is empty, the\nnew commit will become the repo's root commit and also\ndefine the repo's main branch going forward.\n\nThis API cannot be used to create additional root commits\nin non-empty repos.\n\nThe branch field cannot be repeated.\n\nAs a side effect, this API can be used to create a new\nbranch without modifying any files, by specifying a new\nbranch name in this field, together with `parents`, but\nomitting the `files` fields, while not sending any files.\nThis will create a new commit and branch with the same\ncontents as the first parent. The diff of this commit\nagainst its first parent will be empty.\n"
    }
  },
  "getFileOrDirectoryContents": {
    "accessPath": [
      "getFileOrDirectoryContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/src/{commit}/{path}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commit",
      "path",
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "format",
      "q",
      "sort",
      "max_depth"
    ],
    "description": "Get file or directory contents",
    "parameterDescriptions": {
      "commit": "The commit's SHA1.",
      "path": "Path to the file.",
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n",
      "format": "If 'meta' is provided, returns the (json) meta data for the contents of the file.  If 'rendered' is provided, returns the contents of a non-binary file in HTML-formatted rendered markup. The 'rendered' option only supports these filetypes: `.md`, `.markdown`, `.mkd`, `.mkdn`, `.mdown`, `.text`, `.rst`, and `.textile`. Since Git does not generally track what text encoding scheme is used, this endpoint attempts to detect the most appropriate character encoding. While usually correct, determining the character encoding can be ambiguous which in exceptional cases can lead to misinterpretation of the characters. As such, the raw element in the response object should not be treated as equivalent to the file's actual contents.",
      "q": "Optional filter expression as per [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering).",
      "sort": "Optional sorting parameter as per [filtering and sorting](/cloud/bitbucket/rest/intro/#sorting-query-results).",
      "max_depth": "If provided, returns the contents of the repository and its subdirectories recursively until the specified max_depth of nested directories. When omitted, this defaults to 1."
    }
  },
  "listRepositoriesWatchers": {
    "accessPath": [
      "listRepositoriesWatchers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/repositories/{workspace}/{repo_slug}/watchers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo_slug",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List repositories watchers",
    "parameterDescriptions": {
      "repo_slug": "This can either be the repository slug or the UUID of the repository,\nsurrounded by curly-braces, for example: `{repository UUID}`.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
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
    "routeTemplate": "/2.0/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get current user"
  },
  "listEmailAddressesForCurrentUser": {
    "accessPath": [
      "listEmailAddressesForCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/user/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List email addresses for current user"
  },
  "listWorkspacesForCurrentUser": {
    "accessPath": [
      "listWorkspacesForCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/user/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort",
      "administrator"
    ],
    "description": "List workspaces for the current user",
    "parameterDescriptions": {
      "sort": "Name of a response property to sort results (only slug is supported).",
      "administrator": "Filter workspaces based on which ones the caller has admin permissions or not."
    }
  },
  "getUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/users/{selected_user}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "selected_user"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a user",
    "parameterDescriptions": {
      "selected_user": "This can either be an Atlassian Account ID OR the UUID of the account,\nsurrounded by curly-braces, for example: `{account UUID}`.\n"
    }
  },
  "getWorkspace": {
    "accessPath": [
      "getWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listWebhooksForWorkspace": {
    "accessPath": [
      "listWebhooksForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhooks for a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`."
    }
  },
  "createWebhookForWorkspace": {
    "accessPath": [
      "createWebhookForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/workspaces/{workspace}/hooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook for a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`."
    }
  },
  "getWebhookForWorkspace": {
    "accessPath": [
      "getWebhookForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook for a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "updateWebhookForWorkspace": {
    "accessPath": [
      "updateWebhookForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/workspaces/{workspace}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook for a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "deleteWebhookForWorkspace": {
    "accessPath": [
      "deleteWebhookForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/workspaces/{workspace}/hooks/{uid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace",
      "uid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook for a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID surrounded by curly-braces, for example `{workspace UUID}`.",
      "uid": "The webhook's id."
    }
  },
  "listUsersInWorkspace": {
    "accessPath": [
      "listUsersInWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List users in a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getUserMembershipForWorkspace": {
    "accessPath": [
      "getUserMembershipForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/members/{member}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "member",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get user membership for a workspace",
    "parameterDescriptions": {
      "member": "Member's UUID or Atlassian ID.",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "listProjectsInWorkspace": {
    "accessPath": [
      "listProjectsInWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List projects in a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "createProjectInWorkspace": {
    "accessPath": [
      "createProjectInWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/2.0/workspaces/{workspace}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a project in a workspace",
    "parameterDescriptions": {
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "getProjectForWorkspace": {
    "accessPath": [
      "getProjectForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/2.0/workspaces/{workspace}/projects/{project_key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_key",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a project for a workspace",
    "parameterDescriptions": {
      "project_key": "The project in question. This is the actual `key` assigned\nto the project.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "updateProjectForWorkspace": {
    "accessPath": [
      "updateProjectForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/2.0/workspaces/{workspace}/projects/{project_key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_key",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a project for a workspace",
    "parameterDescriptions": {
      "project_key": "The project in question. This is the actual `key` assigned\nto the project.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  },
  "deleteProjectForWorkspace": {
    "accessPath": [
      "deleteProjectForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/2.0/workspaces/{workspace}/projects/{project_key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_key",
      "workspace"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a project for a workspace",
    "parameterDescriptions": {
      "project_key": "The project in question. This is the actual `key` assigned\nto the project.\n",
      "workspace": "This can either be the workspace ID (slug) or the workspace UUID\nsurrounded by curly-braces, for example: `{workspace UUID}`.\n"
    }
  }
} satisfies ToolRuntimeMetadataMap;
