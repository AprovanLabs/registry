import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getProjectWorkflowsPageData": {
    "accessPath": [
      "getProjectWorkflowsPageData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/pages/{project-slug}/summary",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reporting-window",
      "branches",
      "workflow-names"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get summary metrics and trends for a project across it's workflows and branches",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "reporting-window": "The time window used to calculate summary metrics. If not provided, defaults to last-90-days",
      "branches": "The names of VCS branches to include in branch-level workflow metrics.",
      "workflow-names": "The names of workflows to include in workflow-level metrics."
    }
  },
  "getProjectWorkflowsPageDataByFilters": {
    "accessPath": [
      "getProjectWorkflowsPageDataByFilters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reporting-window",
      "branches",
      "workflow-names"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/insights/pages/{project-slug}/summary",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get summary metrics and trends for a project across its workflows and branches, with the filters in the request body",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "getJobTimeseries": {
    "accessPath": [
      "getJobTimeseries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/time-series/{project-slug}/workflows/{workflow-name}/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "workflow-name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch",
      "granularity",
      "start-date",
      "end-date"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Job timeseries data",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of the workflow.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch.",
      "granularity": "The granularity for which to query timeseries data.",
      "start-date": "Include only executions that started at or after this date. This must be specified if an end-date is provided.",
      "end-date": "Include only executions that started before this date. This date can be at most 90 days after the start-date."
    }
  },
  "getOrgSummaryData": {
    "accessPath": [
      "getOrgSummaryData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{org-slug}/summary",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reporting-window",
      "project-names"
    ],
    "encodings": {
      "path:org-slug": {
        "multiSegment": true
      }
    },
    "description": "Get summary metrics with trends for the entire org, and for each project.",
    "parameterDescriptions": {
      "org-slug": "Org slug in the form `vcs-slug/org-name`. The `/` characters may be URL-escaped.",
      "reporting-window": "The time window used to calculate summary metrics. If not provided, defaults to last-90-days",
      "project-names": "List of project names."
    }
  },
  "getAllInsightsBranches": {
    "accessPath": [
      "getAllInsightsBranches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/branches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workflow-name"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get all branches for a project",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of a workflow. If not passed we will scope the API call to the project."
    }
  },
  "getFlakyTests": {
    "accessPath": [
      "getFlakyTests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/flaky-tests",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get flaky tests for a project",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "getProjectWorkflowMetrics": {
    "accessPath": [
      "getProjectWorkflowMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/workflows",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token",
      "all-branches",
      "branch",
      "reporting-window"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get summary metrics for a project's workflows",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "page-token": "A token to retrieve the next page of results.",
      "all-branches": "Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch.",
      "reporting-window": "The time window used to calculate summary metrics. If not provided, defaults to last-90-days"
    }
  },
  "getProjectWorkflowRuns": {
    "accessPath": [
      "getProjectWorkflowRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/workflows/{workflow-name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "workflow-name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "all-branches",
      "branch",
      "page-token",
      "start-date",
      "end-date"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get recent runs of a workflow",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of the workflow.",
      "all-branches": "Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch.",
      "page-token": "A token to retrieve the next page of results.",
      "start-date": "Include only executions that started at or after this date. This must be specified if an end-date is provided.",
      "end-date": "Include only executions that started before this date. This date can be at most 90 days after the start-date."
    }
  },
  "getProjectWorkflowJobMetrics": {
    "accessPath": [
      "getProjectWorkflowJobMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/workflows/{workflow-name}/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "workflow-name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token",
      "all-branches",
      "branch",
      "reporting-window",
      "job-name"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get summary metrics for a project workflow's jobs.",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of the workflow.",
      "page-token": "A token to retrieve the next page of results.",
      "all-branches": "Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch.",
      "reporting-window": "The time window used to calculate summary metrics. If not provided, defaults to last-90-days",
      "job-name": "The name of the jobs you would like to filter from your workflow. If not specified, all workflow jobs will be returned. The job name can either be the full job name or just a substring of the job name."
    }
  },
  "getWorkflowSummary": {
    "accessPath": [
      "getWorkflowSummary"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/workflows/{workflow-name}/summary",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "workflow-name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "all-branches",
      "branch"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get metrics and trends for workflows",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of the workflow.",
      "all-branches": "Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch."
    }
  },
  "getProjectWorkflowTestMetrics": {
    "accessPath": [
      "getProjectWorkflowTestMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/insights/{project-slug}/workflows/{workflow-name}/test-metrics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "workflow-name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch",
      "all-branches"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get test metrics for a project's workflows",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "workflow-name": "The name of the workflow.",
      "branch": "The name of a vcs branch. If not passed we will scope the API call to the default branch.",
      "all-branches": "Whether to retrieve data for all branches combined. Use either this parameter OR the branch name parameter."
    }
  },
  "cancelJobByJobID": {
    "accessPath": [
      "cancelJobByJobId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/jobs/{job-id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel job by job ID",
    "parameterDescriptions": {
      "job-id": "The unique ID of the job."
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
    "routeTemplate": "/api/v2/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "User Information"
  },
  "getCollaborations": {
    "accessPath": [
      "getCollaborations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/me/collaborations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Collaborations"
  },
  "createOrganization": {
    "accessPath": [
      "createOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "vcs_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/organization",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new organization"
  },
  "getOrganization": {
    "accessPath": [
      "getOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an organization",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings)."
    }
  },
  "deleteOrganization": {
    "accessPath": [
      "deleteOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an organization",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings)."
    }
  },
  "createProject": {
    "accessPath": [
      "createProject"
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
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}/project",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new project",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings)."
    }
  },
  "listURLOrbAllowListEntries": {
    "accessPath": [
      "listUrlOrbAllowListEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}/url-orb-allow-list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List the entries in the org's URL Orb allow-list",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings)."
    }
  },
  "createURLOrbAllowListEntry": {
    "accessPath": [
      "createUrlOrbAllowListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "prefix",
      "auth"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}/url-orb-allow-list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new URL Orb allow-list entry",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings)."
    }
  },
  "removeURLOrbAllowListEntry": {
    "accessPath": [
      "removeUrlOrbAllowListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/organization/{org-slug-or-id}/url-orb-allow-list/{allow-list-entry-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org-slug-or-id",
      "allow-list-entry-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an entry from the org's URL orb allow-list",
    "parameterDescriptions": {
      "org-slug-or-id": "Org UUID or slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).",
      "allow-list-entry-id": "URL orb allow-list entry UUID."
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
    "routeTemplate": "/api/v2/pipeline",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-slug",
      "page-token",
      "mine"
    ],
    "description": "Get a list of pipelines",
    "parameterDescriptions": {
      "org-slug": "Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).",
      "page-token": "A token to retrieve the next page of results.",
      "mine": "Only include entries created by your user."
    }
  },
  "continuePipeline": {
    "accessPath": [
      "continuePipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "continuation-key",
      "configuration",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/pipeline/continue",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Continue a pipeline"
  },
  "getPipelineById": {
    "accessPath": [
      "getPipelineById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pipeline/{pipeline-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pipeline-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a pipeline by ID",
    "parameterDescriptions": {
      "pipeline-id": "The unique ID of the pipeline."
    }
  },
  "getPipelineConfigById": {
    "accessPath": [
      "getPipelineConfigById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pipeline/{pipeline-id}/config",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pipeline-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a pipeline's configuration",
    "parameterDescriptions": {
      "pipeline-id": "The unique ID of the pipeline."
    }
  },
  "listWorkflowsByPipelineId": {
    "accessPath": [
      "listWorkflowsByPipelineId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pipeline/{pipeline-id}/workflow",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pipeline-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token"
    ],
    "description": "Get a pipeline's workflows",
    "parameterDescriptions": {
      "pipeline-id": "The unique ID of the pipeline.",
      "page-token": "A token to retrieve the next page of results."
    }
  },
  "getProjectBySlug": {
    "accessPath": [
      "getProjectBySlug"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get a project",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "deleteProjectBySlug": {
    "accessPath": [
      "deleteProjectBySlug"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/project/{project-slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Delete a project",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "listCheckoutKeys": {
    "accessPath": [
      "listCheckoutKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/checkout-key",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "digest"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get all checkout keys",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "digest": "The fingerprint digest type to return. This may be either `md5` or `sha256`. If not passed, defaults to `md5`."
    }
  },
  "createCheckoutKey": {
    "accessPath": [
      "createCheckoutKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{project-slug}/checkout-key",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Create a new checkout key",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "getCheckoutKey": {
    "accessPath": [
      "getCheckoutKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/checkout-key/{fingerprint}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "fingerprint"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get a checkout key",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "fingerprint": "An SSH key fingerprint."
    }
  },
  "deleteCheckoutKey": {
    "accessPath": [
      "deleteCheckoutKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/project/{project-slug}/checkout-key/{fingerprint}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "fingerprint"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Delete a checkout key",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "fingerprint": "An SSH key fingerprint."
    }
  },
  "listEnvVars": {
    "accessPath": [
      "listEnvVars"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/envvar",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "List all environment variables",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "createEnvVar": {
    "accessPath": [
      "createEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{project-slug}/envvar",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Create an environment variable",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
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
    "routeTemplate": "/api/v2/project/{project-slug}/envvar/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get a masked environment variable",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "name": "The name of the environment variable."
    }
  },
  "deleteEnvVar": {
    "accessPath": [
      "deleteEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/project/{project-slug}/envvar/{name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Delete an environment variable",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "name": "The name of the environment variable."
    }
  },
  "cancelJobByJobNumber": {
    "accessPath": [
      "cancelJobByJobNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{project-slug}/job/{job-number}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job-number",
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Cancel job by job number",
    "parameterDescriptions": {
      "job-number": "The number of the job.",
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "listPipelinesForProject": {
    "accessPath": [
      "listPipelinesForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/pipeline",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "branch",
      "page-token"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get all pipelines",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "branch": "The name of a vcs branch.",
      "page-token": "A token to retrieve the next page of results."
    }
  },
  "triggerPipeline": {
    "accessPath": [
      "triggerPipeline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "branch",
      "tag",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{project-slug}/pipeline",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Trigger a new pipeline",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "listMyPipelines": {
    "accessPath": [
      "listMyPipelines"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/pipeline/mine",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get your pipelines",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "page-token": "A token to retrieve the next page of results."
    }
  },
  "getPipelineByNumber": {
    "accessPath": [
      "getPipelineByNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/pipeline/{pipeline-number}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug",
      "pipeline-number"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Get a pipeline by pipeline number",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "pipeline-number": "The number of the pipeline."
    }
  },
  "listSchedulesForProject": {
    "accessPath": [
      "listSchedulesForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{project-slug}/schedule",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token"
    ],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "List schedule triggers",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).",
      "page-token": "A token to retrieve the next page of results."
    }
  },
  "createSchedule": {
    "accessPath": [
      "createSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "timetable",
      "attribution-actor",
      "parameters",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{project-slug}/schedule",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "encodings": {
      "path:project-slug": {
        "multiSegment": true
      }
    },
    "description": "Create a schedule",
    "parameterDescriptions": {
      "project-slug": "Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings)."
    }
  },
  "getScheduleById": {
    "accessPath": [
      "getScheduleById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/schedule/{schedule-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.",
    "parameterDescriptions": {
      "schedule-id": "The unique ID of the schedule."
    }
  },
  "updateSchedule": {
    "accessPath": [
      "updateSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "name",
      "timetable",
      "attribution-actor",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/schedule/{schedule-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a schedule",
    "parameterDescriptions": {
      "schedule-id": "The unique ID of the schedule."
    }
  },
  "deleteScheduleById": {
    "accessPath": [
      "deleteScheduleById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/schedule/{schedule-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a schedule",
    "parameterDescriptions": {
      "schedule-id": "The unique ID of the schedule."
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
    "routeTemplate": "/api/v2/user/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "User Information",
    "parameterDescriptions": {
      "id": "The unique ID of the user."
    }
  },
  "approvePendingApprovalJobById": {
    "accessPath": [
      "approvePendingApprovalJobById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/workflow/{id}/approve/{approval_request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "approval_request_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a job",
    "parameterDescriptions": {
      "approval_request_id": "The ID of the job being approved.",
      "id": "The unique ID of the workflow."
    }
  },
  "cancelWorkflow": {
    "accessPath": [
      "cancelWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/workflow/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a workflow",
    "parameterDescriptions": {
      "id": "The unique ID of the workflow."
    }
  },
  "listWorkflowJobs": {
    "accessPath": [
      "listWorkflowJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/workflow/{id}/job",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workflow's jobs",
    "parameterDescriptions": {
      "id": "The unique ID of the workflow."
    }
  },
  "rerunWorkflow": {
    "accessPath": [
      "rerunWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enable_ssh",
      "from_failed",
      "jobs",
      "sparse_tree"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/workflow/{id}/rerun",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rerun a workflow",
    "parameterDescriptions": {
      "id": "The unique ID of the workflow."
    }
  },
  "GetOrgClaims": {
    "accessPath": [
      "getOrgClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/org/{orgID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get org-level claims"
  },
  "PatchOrgClaims": {
    "accessPath": [
      "patchOrgClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "audience",
      "ttl"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/org/{orgID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Patch org-level claims"
  },
  "DeleteOrgClaims": {
    "accessPath": [
      "deleteOrgClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/org/{orgID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "claims"
    ],
    "description": "Delete org-level claims",
    "parameterDescriptions": {
      "claims": "comma separated list of claims to delete. Valid values are \"audience\" and \"ttl\"."
    }
  },
  "GetProjectClaims": {
    "accessPath": [
      "getProjectClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/org/{orgID}/project/{projectID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID",
      "projectID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get project-level claims"
  },
  "PatchProjectClaims": {
    "accessPath": [
      "patchProjectClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "audience",
      "ttl"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/org/{orgID}/project/{projectID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID",
      "projectID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Patch project-level claims"
  },
  "DeleteProjectClaims": {
    "accessPath": [
      "deleteProjectClaims"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/org/{orgID}/project/{projectID}/oidc-custom-claims",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "orgID",
      "projectID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "claims"
    ],
    "description": "Delete project-level claims",
    "parameterDescriptions": {
      "claims": "comma separated list of claims to delete. Valid values are \"audience\" and \"ttl\"."
    }
  },
  "GetDecisionLogs": {
    "accessPath": [
      "getDecisionLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "after",
      "before",
      "branch",
      "project_id",
      "build_number",
      "offset"
    ],
    "description": "Retrieves the owner's decision audit logs.",
    "parameterDescriptions": {
      "status": "Return decisions matching this decision status.",
      "after": "Return decisions made after this date.",
      "before": "Return decisions made before this date.",
      "branch": "Return decisions made on this branch.",
      "project_id": "Return decisions made for this project.",
      "build_number": "Return decisions made for this build number.",
      "offset": "Sets the offset when retrieving the decisions, for paging."
    }
  },
  "MakeDecision": {
    "accessPath": [
      "makeDecision"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Makes a decision"
  },
  "GetDecisionSettings": {
    "accessPath": [
      "getDecisionSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the decision settings"
  },
  "SetDecisionSettings": {
    "accessPath": [
      "setDecisionSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set the decision settings"
  },
  "GetDecisionLog": {
    "accessPath": [
      "getDecisionLog"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision/{decisionID}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context",
      "decisionID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves the owner's decision audit log by given decisionID"
  },
  "GetDecisionLogPolicyBundle": {
    "accessPath": [
      "getDecisionLogPolicyBundle"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/decision/{decisionID}/policy-bundle",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context",
      "decisionID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves Policy Bundle for a given decision log ID"
  },
  "GetPolicyBundle": {
    "accessPath": [
      "getPolicyBundle"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/policy-bundle",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves Policy Bundle"
  },
  "CreatePolicyBundle": {
    "accessPath": [
      "createPolicyBundle"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "policies"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/policy-bundle",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "dry"
    ],
    "description": "Creates policy bundle for the context"
  },
  "GetPolicyDocument": {
    "accessPath": [
      "getPolicyDocument"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/owner/{ownerID}/context/{context}/policy-bundle/{policyName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerID",
      "context",
      "policyName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieves a policy document",
    "parameterDescriptions": {
      "policyName": "the policy name set by the rego policy_name rule"
    }
  },
  "listContexts": {
    "accessPath": [
      "listContexts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/context",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "owner-id",
      "owner-slug",
      "owner-type",
      "page-token"
    ],
    "description": "List contexts",
    "parameterDescriptions": {
      "owner-id": "The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.",
      "owner-slug": "A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.",
      "owner-type": "The type of the owner. Defaults to \"organization\". Use \"account\" if you are using CircleCI server.",
      "page-token": "A token to specify which page of results to fetch."
    }
  },
  "createContext": {
    "accessPath": [
      "createContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "owner"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/context",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new context"
  },
  "getContext": {
    "accessPath": [
      "getContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/context/{context_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a context",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context."
    }
  },
  "deleteContext": {
    "accessPath": [
      "deleteContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/context/{context_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a context",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context."
    }
  },
  "listEnvironmentVariablesFromContext": {
    "accessPath": [
      "listEnvironmentVariablesFromContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/context/{context_id}/environment-variable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page-token"
    ],
    "description": "List environment variables",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context.",
      "page-token": "A token to specify which page of results to fetch."
    }
  },
  "addEnvironmentVariableToContext": {
    "accessPath": [
      "addEnvironmentVariableToContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/context/{context_id}/environment-variable/{env_var_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id",
      "env_var_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update an environment variable",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context.",
      "env_var_name": "The name of the environment variable."
    }
  },
  "deleteEnvironmentVariableFromContext": {
    "accessPath": [
      "deleteEnvironmentVariableFromContext"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/context/{context_id}/environment-variable/{env_var_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id",
      "env_var_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove an environment variable",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context.",
      "env_var_name": "The name of the environment variable."
    }
  },
  "getContextRestrictions": {
    "accessPath": [
      "getContextRestrictions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/context/{context_id}/restrictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get context restrictions",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context."
    }
  },
  "createContextRestriction": {
    "accessPath": [
      "createContextRestriction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "restriction_type",
      "restriction_value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/context/{context_id}/restrictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create context restriction",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context."
    }
  },
  "deleteContextRestriction": {
    "accessPath": [
      "deleteContextRestriction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/context/{context_id}/restrictions/{restriction_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "context_id",
      "restriction_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete context restriction",
    "parameterDescriptions": {
      "context_id": "An opaque identifier of a context.",
      "restriction_id": "An opaque identifier of a context restriction."
    }
  },
  "getProjectSettings": {
    "accessPath": [
      "getProjectSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/project/{provider}/{organization}/{project}/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider",
      "organization",
      "project"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get project settings",
    "parameterDescriptions": {
      "provider": "The first segment of the slash-separated project slug, as shown in Project Settings > Overview.",
      "organization": "The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`).",
      "project": "The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`)."
    }
  },
  "patchProjectSettings": {
    "accessPath": [
      "patchProjectSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "advanced"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/project/{provider}/{organization}/{project}/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider",
      "organization",
      "project"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update project settings",
    "parameterDescriptions": {
      "provider": "The first segment of the slash-separated project slug, as shown in Project Settings > Overview.",
      "organization": "The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`).",
      "project": "The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`)."
    }
  },
  "getOrganizationGroups": {
    "accessPath": [
      "getOrganizationGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{org_id}/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page-token"
    ],
    "description": "Groups in an organization",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization.",
      "limit": "The number of results per page.",
      "page-token": "A token to specify which page of results to fetch."
    }
  },
  "createOrganizationGroup": {
    "accessPath": [
      "createOrganizationGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/organizations/{org_id}/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Groups",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization."
    }
  },
  "getGroup": {
    "accessPath": [
      "getGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{org_id}/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id",
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "A group in an organization",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization.",
      "group_id": "An opaque identifier of a group."
    }
  },
  "deleteGroup": {
    "accessPath": [
      "deleteGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/organizations/{org_id}/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id",
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a group",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization.",
      "group_id": "An opaque identifier of a group."
    }
  },
  "createUsageExport": {
    "accessPath": [
      "createUsageExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "start",
      "end",
      "shared_org_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/organizations/{org_id}/usage_export_job",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a usage export",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization."
    }
  },
  "getUsageExport": {
    "accessPath": [
      "getUsageExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{org_id}/usage_export_job/{usage_export_job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_id",
      "usage_export_job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a usage export",
    "parameterDescriptions": {
      "org_id": "An opaque identifier of an organization.",
      "usage_export_job_id": "An opaque identifier of a usage export job."
    }
  },
  "triggerPipelineRun": {
    "accessPath": [
      "triggerPipelineRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "definition_id",
      "config",
      "checkout",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/project/{provider}/{organization}/{project}/pipeline/run",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider",
      "organization",
      "project"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "[Recommended] Trigger a new pipeline",
    "parameterDescriptions": {
      "provider": "The first segment of the slash-separated project slug, as shown in Project Settings > Overview.",
      "organization": "The second segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the org name (e.g. `my-org`) or an ID (e.g. `43G3lM5RtfFE7v5sa4nWAU`).",
      "project": "The third segment of the slash-separated project slug, as shown in Project Settings > Overview. Depending on the organization type, this may be the project name (e.g. `my-project`) or an ID (e.g. `44n9wujWcTnVZ2b5S8Fnat`)."
    }
  },
  "listPipelineDefinitions": {
    "accessPath": [
      "listPipelineDefinitions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List pipeline definitions",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project."
    }
  },
  "createPipelineDefinition": {
    "accessPath": [
      "createPipelineDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "config_source",
      "checkout_source"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create pipeline definition",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project."
    }
  },
  "getPipelineDefinition": {
    "accessPath": [
      "getPipelineDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "pipeline_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pipeline definition",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "pipeline_definition_id": "An opaque identifier of a pipeline definition."
    }
  },
  "updatePipelineDefinition": {
    "accessPath": [
      "updatePipelineDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "config_source",
      "checkout_source"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "pipeline_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update pipeline definition",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "pipeline_definition_id": "An opaque identifier of a pipeline definition."
    }
  },
  "deletePipelineDefinition": {
    "accessPath": [
      "deletePipelineDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "pipeline_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete pipeline definition",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "pipeline_definition_id": "An opaque identifier of a pipeline definition."
    }
  },
  "listPipelineDefinitionTriggers": {
    "accessPath": [
      "listPipelineDefinitionTriggers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "pipeline_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List pipeline definition triggers",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "pipeline_definition_id": "An opaque identifier of a pipeline definition."
    }
  },
  "createTrigger": {
    "accessPath": [
      "createTrigger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_source",
      "event_preset",
      "checkout_ref",
      "config_ref",
      "event_name",
      "disabled",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "pipeline_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create trigger",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "pipeline_definition_id": "An opaque identifier of a pipeline definition."
    }
  },
  "getTrigger": {
    "accessPath": [
      "getTrigger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/projects/{project_id}/triggers/{trigger_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "trigger_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get trigger",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "trigger_id": "An opaque identifier of a trigger."
    }
  },
  "updateTrigger": {
    "accessPath": [
      "updateTrigger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_preset",
      "checkout_ref",
      "config_ref",
      "event_name",
      "disabled",
      "event_source",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/projects/{project_id}/triggers/{trigger_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "trigger_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update trigger",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "trigger_id": "An opaque identifier of a trigger."
    }
  },
  "deleteTrigger": {
    "accessPath": [
      "deleteTrigger"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/projects/{project_id}/triggers/{trigger_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id",
      "trigger_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete trigger",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project.",
      "trigger_id": "An opaque identifier of a trigger."
    }
  },
  "rollbackProject": {
    "accessPath": [
      "rollbackProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "component_name",
      "current_version",
      "environment_name",
      "namespace",
      "parameters",
      "reason",
      "target_version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/projects/{project_id}/rollback",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rollback a project",
    "parameterDescriptions": {
      "project_id": "An opaque identifier of a project."
    }
  },
  "listEnvironments": {
    "accessPath": [
      "listEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/deploy/environments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-id",
      "page-size",
      "page-token"
    ],
    "description": "List Environments",
    "parameterDescriptions": {
      "org-id": "An opaque identifier of an organization used in query parameters.",
      "page-size": "The number of results per page.",
      "page-token": "A token to specify which page of results to fetch."
    }
  },
  "getEnvironment": {
    "accessPath": [
      "getEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/deploy/environments/{environment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Environment",
    "parameterDescriptions": {
      "environment_id": "An opaque identifier of an environment."
    }
  },
  "listComponents": {
    "accessPath": [
      "listComponents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/deploy/components",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-id",
      "project-id",
      "page-size",
      "page-token"
    ],
    "description": "List Components",
    "parameterDescriptions": {
      "org-id": "An opaque identifier of an organization used in query parameters.",
      "project-id": "An opaque identifier of an project used in query parameters.",
      "page-size": "The number of results per page.",
      "page-token": "A token to specify which page of results to fetch."
    }
  },
  "getComponent": {
    "accessPath": [
      "getComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/deploy/components/{component_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "component_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Component",
    "parameterDescriptions": {
      "component_id": "An opaque identifier of a component."
    }
  },
  "listComponentVersions": {
    "accessPath": [
      "listComponentVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/deploy/components/{component_id}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "component_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "environment-id"
    ],
    "description": "List Component Versions",
    "parameterDescriptions": {
      "component_id": "An opaque identifier of a component.",
      "environment-id": "An opaque identifier of an environment used in query parameters."
    }
  },
  "getWebhooks": {
    "accessPath": [
      "getWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/webhook",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "scope-id",
      "scope-type",
      "is-enabled"
    ],
    "description": "List webhooks",
    "parameterDescriptions": {
      "scope-id": "ID of the scope being used (at the moment, only project ID is supported).",
      "scope-type": "Type of the scope being used (at the moment, only project is supported).",
      "is-enabled": "Return only enabled (`true`) or only disabled (`false`) webhooks. Omit it to return every webhook."
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "events",
      "url",
      "verify-tls",
      "signing-secret",
      "is-enabled",
      "scope"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/webhook",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an outbound webhook"
  },
  "getWebhookById": {
    "accessPath": [
      "getWebhookById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/webhook/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook",
    "parameterDescriptions": {
      "webhook_id": "An opaque identifier of a webhook."
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "events",
      "url",
      "signing-secret",
      "verify-tls",
      "is-enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/webhook/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an outbound webhook",
    "parameterDescriptions": {
      "webhook_id": "An opaque identifier of a webhook."
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/webhook/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an outbound webhook",
    "parameterDescriptions": {
      "webhook_id": "An opaque identifier of a webhook."
    }
  },
  "listOtelExporters": {
    "accessPath": [
      "listOtelExporters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/otel/exporters",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-id"
    ],
    "description": "🧪 List OTLP exporters",
    "parameterDescriptions": {
      "org-id": "An opaque identifier of an organization used in query parameters."
    }
  },
  "createOtelExporter": {
    "accessPath": [
      "createOtelExporter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "org_id",
      "endpoint",
      "protocol",
      "insecure",
      "headers"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/otel/exporters",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "🧪 Create an OTLP exporter"
  },
  "deleteOtelExporter": {
    "accessPath": [
      "deleteOtelExporter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/otel/exporters/{otel_exporter_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "otel_exporter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "🧪 Delete an OTLP exporter",
    "parameterDescriptions": {
      "otel_exporter_id": "The ID of an OTLP exporter configuration."
    }
  },
  "getPipelineValuesById": {
    "accessPath": [
      "getPipelineValuesById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pipeline/{pipeline_id}/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pipeline_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pipeline values for a pipeline",
    "parameterDescriptions": {
      "pipeline_id": "An opaque identifier of a pipeline."
    }
  },
  "getWorkflowById": {
    "accessPath": [
      "getWorkflowById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/workflow/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workflow",
    "parameterDescriptions": {
      "id": "The unique ID of the workflow."
    }
  },
  "getJob": {
    "accessPath": [
      "getJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/jobs/{job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a job",
    "parameterDescriptions": {
      "job_id": "An opaque identifier of a job."
    }
  }
} satisfies ToolRuntimeMetadataMap;
