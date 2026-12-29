import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listDeploymentCheckRuns": {
    "accessPath": [
      "listDeploymentCheckRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/deployments/{deploymentId}/check-runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploymentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "List check runs for a deployment",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createDeploymentCheckRun": {
    "accessPath": [
      "createDeploymentCheckRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "checkId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/deployments/{deploymentId}/check-runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploymentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Create a check run",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDeploymentCheckRun": {
    "accessPath": [
      "getDeploymentCheckRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/deployments/{deploymentId}/check-runs/{checkRunId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploymentId",
      "checkRunId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Get a check run",
    "parameterDescriptions": {
      "checkRunId": "The ID of the resource that will be updated.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "updateDeploymentCheckRun": {
    "accessPath": [
      "updateDeploymentCheckRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "externalId",
      "externalUrl",
      "status",
      "output",
      "completedAt",
      "conclusion",
      "conclusionText"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/deployments/{deploymentId}/check-runs/{checkRunId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deploymentId",
      "checkRunId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Update a check run",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDeploymentEvents": {
    "accessPath": [
      "getDeploymentEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/deployments/{idOrUrl}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrUrl"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "direction",
      "follow",
      "limit",
      "name",
      "since",
      "until",
      "statusCode",
      "delimiter",
      "builds",
      "teamId",
      "slug"
    ],
    "description": "Get deployment events",
    "parameterDescriptions": {
      "idOrUrl": "The unique identifier or hostname of the deployment.",
      "direction": "Order of the returned events based on the timestamp.",
      "follow": "When enabled, this endpoint will return live events as they happen.",
      "limit": "Maximum number of events to return. Provide `-1` to return all available logs.",
      "name": "Deployment build ID.",
      "since": "Timestamp for when build logs should be pulled from.",
      "until": "Timestamp for when the build logs should be pulled up until.",
      "statusCode": "HTTP status code range to filter events by.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDeployment": {
    "accessPath": [
      "getDeployment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v13/deployments/{idOrUrl}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrUrl"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "withGitRepoInfo",
      "teamId",
      "slug"
    ],
    "description": "Get a deployment by ID or URL",
    "parameterDescriptions": {
      "idOrUrl": "The unique identifier or hostname of the deployment.",
      "withGitRepoInfo": "When `true`, the response includes the `gitSource` object with the commit SHA, branch name, and connected repository metadata. Defaults to `false`.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createDeployment": {
    "accessPath": [
      "createDeployment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "buildMachine",
      "customEnvironmentSlugOrId",
      "deploymentId",
      "files",
      "gitAccessToken",
      "gitMetadata",
      "gitSource",
      "meta",
      "monorepoManager",
      "name",
      "project",
      "projectSettings",
      "target",
      "withLatestCommit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v13/deployments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "forceNew",
      "skipAutoDetectionConfirmation",
      "teamId",
      "slug"
    ],
    "description": "Create a new deployment",
    "parameterDescriptions": {
      "forceNew": "Forces a new deployment even if there is a previous similar deployment. Set to `1` to bypass deployment deduplication and always trigger a fresh build.",
      "skipAutoDetectionConfirmation": "Set to `1` to skip framework auto-detection and proceed without confirmation. By default, if Vercel detects a framework that differs from the project setting, the API returns a `400` asking you to confirm. Use this to suppress that check in automated pipelines.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "cancelDeployment": {
    "accessPath": [
      "cancelDeployment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v12/deployments/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Cancel a deployment",
    "parameterDescriptions": {
      "id": "The unique identifier of the deployment.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getRecords": {
    "accessPath": [
      "getRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v5/domains/{domain}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "since",
      "until",
      "teamId",
      "slug"
    ],
    "description": "List existing DNS records",
    "parameterDescriptions": {
      "limit": "Maximum number of records to list from a request.",
      "since": "Get records created after this JavaScript timestamp.",
      "until": "Get records created before this JavaScript timestamp.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createRecord": {
    "accessPath": [
      "createRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/domains/{domain}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Create a DNS record",
    "parameterDescriptions": {
      "domain": "The domain used to create the DNS record.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "updateRecord": {
    "accessPath": [
      "updateRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "value",
      "type",
      "ttl",
      "mxPriority",
      "srv",
      "https",
      "comment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/domains/records/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Update an existing DNS record",
    "parameterDescriptions": {
      "recordId": "The id of the DNS record",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "removeRecord": {
    "accessPath": [
      "removeRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/domains/{domain}/records/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Delete a DNS record",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDomainConfig": {
    "accessPath": [
      "getDomainConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v6/domains/{domain}/config",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectIdOrName",
      "strict",
      "teamId",
      "slug"
    ],
    "description": "Get a Domain's configuration",
    "parameterDescriptions": {
      "domain": "The name of the domain.",
      "projectIdOrName": "The project id or name that will be associated with the domain. Use this when the domain is not yet associated with a project.",
      "strict": "When true, the response will only include the nameservers assigned directly to the specified domain. When false and there are no nameservers assigned directly to the specified domain, the response will include the nameservers of the domain's parent zone.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDomainVerificationRecord": {
    "accessPath": [
      "getDomainVerificationRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/domains/{domain}/verification",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Get Domain Verification Record",
    "parameterDescriptions": {
      "domain": "The domain name to get the verification record for",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "claimDomainOwnership": {
    "accessPath": [
      "claimDomainOwnership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v9/domains/{domain}/claim",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Claim Domain Ownership",
    "parameterDescriptions": {
      "domain": "The domain name to claim ownership of",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDomainProjectDomains": {
    "accessPath": [
      "getDomainProjectDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/domains/{domain}/project-domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "since",
      "until",
      "teamId",
      "slug"
    ],
    "description": "List Project Domains by Apex Domain",
    "parameterDescriptions": {
      "domain": "The apex domain name.",
      "limit": "Maximum number of project domains to list from a request.",
      "since": "Get project domains created after this JavaScript timestamp.",
      "until": "Get project domains created before this JavaScript timestamp.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDomain": {
    "accessPath": [
      "getDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v5/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Get Information for a Single Domain",
    "parameterDescriptions": {
      "domain": "The name of the domain.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDomains": {
    "accessPath": [
      "getDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v5/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "since",
      "until",
      "teamId",
      "slug"
    ],
    "description": "List all the domains",
    "parameterDescriptions": {
      "limit": "Maximum number of domains to list from a request.",
      "since": "Get domains created after this JavaScript timestamp.",
      "until": "Get domains created before this JavaScript timestamp.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createOrTransferDomain": {
    "accessPath": [
      "createOrTransferDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v7/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Add an existing domain to the Vercel platform",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "patchDomain": {
    "accessPath": [
      "patchDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v3/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Update or move apex domain",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "deleteDomain": {
    "accessPath": [
      "deleteDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v6/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Remove a domain by name",
    "parameterDescriptions": {
      "domain": "The name of the domain.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProjects": {
    "accessPath": [
      "getProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v10/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "since",
      "until",
      "gitForkProtection",
      "limit",
      "search",
      "ids",
      "repo",
      "repoId",
      "repoUrl",
      "excludeRepos",
      "edgeConfigId",
      "edgeConfigTokenId",
      "deprecated",
      "elasticConcurrencyEnabled",
      "staticIpsEnabled",
      "buildMachineTypes",
      "buildQueueConfiguration",
      "teamId",
      "slug"
    ],
    "description": "Retrieve a list of projects",
    "parameterDescriptions": {
      "from": "Query only projects updated after the given timestamp or continuation token.",
      "since": "Query only projects updated after this JavaScript timestamp.",
      "until": "Query only projects updated before this JavaScript timestamp.",
      "gitForkProtection": "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
      "limit": "Limit the number of projects returned",
      "search": "Search projects by the name field",
      "ids": "Filter results by project IDs. Accepts up to 100 comma-separated IDs. Without `limit`, returns every requested project.",
      "repo": "Filter results by repo. Also used for project count",
      "repoId": "Filter results by Repository ID.",
      "repoUrl": "Filter results by Repository URL.",
      "excludeRepos": "Filter results by excluding those projects that belong to a repo",
      "edgeConfigId": "Filter results by connected Global Config ID",
      "edgeConfigTokenId": "Filter results by connected Global Config Token ID",
      "elasticConcurrencyEnabled": "Filter results by projects with elastic concurrency enabled",
      "staticIpsEnabled": "Filter results by projects with Static IPs enabled",
      "buildMachineTypes": "Filter results by effective build machine types. Accepts comma-separated values. Use \"elastic\" for projects with elastic selection and \"default\" for projects without a build machine type set.",
      "buildQueueConfiguration": "Filter results by build queue configuration. SKIP_NAMESPACE_QUEUE includes projects without a configuration set.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createProject": {
    "accessPath": [
      "createProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enablePreviewFeedback",
      "enableProductionFeedback",
      "expiration",
      "previewDeploymentsDisabled",
      "previewDeploymentSuffix",
      "buildCommand",
      "commandForIgnoringBuildStep",
      "devCommand",
      "environmentVariables",
      "framework",
      "gitRepository",
      "installCommand",
      "name",
      "skipGitConnectDuringLink",
      "ssoProtection",
      "sandbox",
      "outputDirectory",
      "publicSource",
      "rootDirectory",
      "serverlessFunctionRegion",
      "serverlessFunctionZeroConfigFailover",
      "oidcTokenConfig",
      "enableAffectedProjectsDeployments",
      "resourceConfig"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v11/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Create a new project",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProject": {
    "accessPath": [
      "getProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/projects/{idOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rollbackInfo",
      "teamId",
      "slug"
    ],
    "description": "Find a project by id or name",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "rollbackInfo": "Include the status of the last promote or rollback request in `lastAliasRequest` (and its legacy mirror `lastRollbackTarget`). When omitted or `false`, both fields are always `null` regardless of project state.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "updateProject": {
    "accessPath": [
      "updateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "autoExposeSystemEnvs",
      "autoAssignCustomDomains",
      "autoAssignCustomDomainsUpdatedBy",
      "buildCommand",
      "commandForIgnoringBuildStep",
      "customerSupportCodeVisibility",
      "devCommand",
      "directoryListing",
      "framework",
      "gitForkProtection",
      "gitLFS",
      "protectedSourcemaps",
      "installCommand",
      "name",
      "nodeVersion",
      "outputDirectory",
      "previewDeploymentsDisabled",
      "previewDeploymentSuffix",
      "resourceConfig",
      "publicSource",
      "rootDirectory",
      "serverlessFunctionRegion",
      "serverlessFunctionZeroConfigFailover",
      "skewProtectionBoundaryAt",
      "skewProtectionMaxAge",
      "skewProtectionAllowedDomains",
      "skipGitConnectDuringLink",
      "sourceFilesOutsideRootDirectory",
      "enablePreviewFeedback",
      "enableProductionFeedback",
      "enableAffectedProjectsDeployments",
      "enableExternalRewriteCaching",
      "staticIps",
      "tracing",
      "gitComments",
      "gitProviderOptions",
      "oidcTokenConfig",
      "passwordProtection",
      "passport",
      "sandbox",
      "ssoProtection",
      "trustedIps",
      "trustedSources",
      "deploymentPolicy",
      "optionsAllowlist",
      "connectConfigurations",
      "dismissedToasts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v9/projects/{idOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Update an existing project",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "deleteProject": {
    "accessPath": [
      "deleteProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v9/projects/{idOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Delete a Project",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProjectsByIdOrNameCustomEnvironments": {
    "accessPath": [
      "getProjectsByIdOrNameCustomEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/projects/{idOrName}/custom-environments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gitBranch",
      "teamId",
      "slug"
    ],
    "description": "Retrieve custom environments",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "gitBranch": "Fetch custom environments for a specific git branch",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createCustomEnvironment": {
    "accessPath": [
      "createCustomEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "description",
      "branchMatcher",
      "copyEnvVarsFrom"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v9/projects/{idOrName}/custom-environments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [
      "slug"
    ],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "argumentNames": {
      "query:slug": "querySlug"
    },
    "description": "Create a custom environment for the current project.",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getCustomEnvironment": {
    "accessPath": [
      "getCustomEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/projects/{idOrName}/custom-environments/{environmentSlugOrId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "environmentSlugOrId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Retrieve a custom environment",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "environmentSlugOrId": "The unique custom environment identifier within the project",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "updateCustomEnvironment": {
    "accessPath": [
      "updateCustomEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "slug",
      "description",
      "branchMatcher"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v9/projects/{idOrName}/custom-environments/{environmentSlugOrId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "environmentSlugOrId"
    ],
    "queryConflictKeys": [
      "slug"
    ],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "argumentNames": {
      "query:slug": "querySlug"
    },
    "description": "Update a custom environment",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "environmentSlugOrId": "The unique custom environment identifier within the project",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "removeCustomEnvironment": {
    "accessPath": [
      "removeCustomEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "deleteUnassignedEnvironmentVariables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v9/projects/{idOrName}/custom-environments/{environmentSlugOrId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "environmentSlugOrId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Remove a custom environment",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "environmentSlugOrId": "The unique custom environment identifier within the project",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProjectDomains": {
    "accessPath": [
      "getProjectDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/projects/{idOrName}/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "production",
      "target",
      "customEnvironmentId",
      "gitBranch",
      "redirects",
      "redirect",
      "verified",
      "limit",
      "since",
      "until",
      "order",
      "teamId",
      "slug"
    ],
    "description": "Retrieve project domains by project by id or name",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "production": "Filters only production domains when set to `true`.",
      "target": "Filters on the target of the domain. Can be either \"production\", \"preview\"",
      "customEnvironmentId": "The unique custom environment identifier within the project",
      "gitBranch": "Filters domains based on specific branch.",
      "redirects": "Excludes redirect project domains when \"false\". Includes redirect project domains when \"true\" (default).",
      "redirect": "Filters domains based on their redirect target.",
      "verified": "Filters domains based on their verification status.",
      "limit": "Maximum number of domains to list from a request (max 100).",
      "since": "Get domains created after this JavaScript timestamp.",
      "until": "Get domains created before this JavaScript timestamp.",
      "order": "Domains sort order by createdAt",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProjectDomain": {
    "accessPath": [
      "getProjectDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v9/projects/{idOrName}/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Get a project domain",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "domain": "The project domain name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "updateProjectDomain": {
    "accessPath": [
      "updateProjectDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "gitBranch",
      "redirect",
      "redirectStatusCode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v9/projects/{idOrName}/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Update a project domain",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "domain": "The project domain name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "removeProjectDomain": {
    "accessPath": [
      "removeProjectDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "removeRedirects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v9/projects/{idOrName}/domains/{domain}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Remove a domain from a project",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "domain": "The project domain name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "addProjectDomain": {
    "accessPath": [
      "addProjectDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "gitBranch",
      "customEnvironmentId",
      "redirect",
      "redirectStatusCode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v10/projects/{idOrName}/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Add a domain to a project",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "verifyProjectDomain": {
    "accessPath": [
      "verifyProjectDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v9/projects/{idOrName}/domains/{domain}/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "domain"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Verify project domain",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "domain": "The domain name you want to verify",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "filterProjectEnvs": {
    "accessPath": [
      "filterProjectEnvs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v10/projects/{idOrName}/env",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gitBranch",
      "decrypt",
      "source",
      "customEnvironmentId",
      "customEnvironmentSlug",
      "teamId",
      "slug"
    ],
    "description": "Retrieve the environment variables of a project by id or name",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "gitBranch": "If defined, the git branch of the environment variable to filter the results (must have target=preview)",
      "decrypt": "Deprecated. Use `GET /v1/projects/{idOrName}/env/{id}` to read the decrypted value of one `encrypted` variable. API v9 and later ignore `decrypt`: values of `encrypted` variables stay encrypted, and the `decrypted` field is `false`.",
      "source": "The source that is calling the endpoint.",
      "customEnvironmentId": "The unique custom environment identifier within the project",
      "customEnvironmentSlug": "The custom environment slug (name) within the project",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createProjectEnv": {
    "accessPath": [
      "createProjectEnv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v10/projects/{idOrName}/env",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "upsert",
      "teamId",
      "slug"
    ],
    "description": "Create one or more environment variables",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "upsert": "Allow override of environment variable if it already exists",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getProjectEnv": {
    "accessPath": [
      "getProjectEnv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{idOrName}/env/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Retrieve the decrypted value of an environment variable of a project by id",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "id": "The unique ID for the environment variable to get the decrypted value.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "editProjectEnv": {
    "accessPath": [
      "editProjectEnv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "key",
      "target",
      "gitBranch",
      "type",
      "value",
      "customEnvironmentIds",
      "comment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v9/projects/{idOrName}/env/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Edit an environment variable",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "id": "The unique environment variable identifier",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "removeProjectEnv": {
    "accessPath": [
      "removeProjectEnv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v9/projects/{idOrName}/env/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrName",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "customEnvironmentId",
      "teamId",
      "slug"
    ],
    "description": "Remove an environment variable",
    "parameterDescriptions": {
      "idOrName": "The unique project identifier or the project name",
      "id": "The unique environment variable identifier",
      "customEnvironmentId": "The unique custom environment identifier within the project",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "requestRollback": {
    "accessPath": [
      "requestRollback"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects/{projectId}/rollback/{deploymentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId",
      "deploymentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "description",
      "teamId",
      "slug"
    ],
    "description": "Point production traffic to a previous production deployment by ID",
    "parameterDescriptions": {
      "deploymentId": "The ID of the deployment to rollback *to*",
      "description": "The reason for the rollback",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "requestPromote": {
    "accessPath": [
      "requestPromote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v10/projects/{projectId}/promote/{deploymentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId",
      "deploymentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Point production traffic to a given deployment",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "inviteUserToTeam": {
    "accessPath": [
      "inviteUserToTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/teams/{teamId}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "teamId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "slug"
    ],
    "description": "Invite a user",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getTeam": {
    "accessPath": [
      "getTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/teams/{teamId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "teamId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "slug"
    ],
    "description": "Get a Team",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of."
    }
  },
  "patchTeam": {
    "accessPath": [
      "patchTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "avatar",
      "description",
      "emailDomain",
      "name",
      "previewDeploymentSuffix",
      "regenerateInviteCode",
      "saml",
      "slug",
      "enablePreviewFeedback",
      "enableProductionFeedback",
      "sensitiveEnvironmentVariablePolicy",
      "disjunctiveProductionSecretPolicy",
      "remoteCaching",
      "hideIpAddresses",
      "hideIpAddressesInLogDrains",
      "dpAccessRequestsMode",
      "requireVerifiedCommits",
      "disableRepositoryDispatchEvents",
      "defaultDeploymentProtection",
      "defaultPassport",
      "defaultExpirationSettings",
      "deploymentPolicy",
      "strictDeploymentProtectionSettings",
      "strictShareableLinks",
      "strictPasswordProtectionSettings",
      "strictConnectors",
      "nsnbConfig",
      "defaultProjectJobs",
      "resourceConfig"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/teams/{teamId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "teamId"
    ],
    "queryConflictKeys": [
      "slug"
    ],
    "queryParameterKeys": [
      "slug"
    ],
    "argumentNames": {
      "query:slug": "querySlug"
    },
    "description": "Update a Team",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getTeams": {
    "accessPath": [
      "getTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "since",
      "until"
    ],
    "description": "List all teams",
    "parameterDescriptions": {
      "limit": "Maximum number of Teams which may be returned.",
      "since": "Timestamp (in milliseconds) to only include Teams created since then.",
      "until": "Timestamp (in milliseconds) to only include Teams created until then."
    }
  },
  "listAuthTokens": {
    "accessPath": [
      "listAuthTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v6/user/tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "kind",
      "status"
    ],
    "description": "List Auth Tokens",
    "parameterDescriptions": {
      "kind": "Filter by token kind. Omit or use `all` to include every kind.",
      "status": "Filter by token status. Omit or use `all` to include every status."
    }
  },
  "createAuthToken": {
    "accessPath": [
      "createAuthToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "expiresAt",
      "projectId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/user/tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Create an Auth Token",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getAuthToken": {
    "accessPath": [
      "getAuthToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v5/user/tokens/{tokenId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tokenId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Auth Token Metadata",
    "parameterDescriptions": {
      "tokenId": "The identifier of the token to retrieve. The special value \"current\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with."
    }
  },
  "deleteAuthToken": {
    "accessPath": [
      "deleteAuthToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v3/user/tokens/{tokenId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tokenId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reason",
      "logoutSource"
    ],
    "description": "Delete an authentication token",
    "parameterDescriptions": {
      "reason": "Identifies an explicit logout for the deletion event. Only applies when tokenId is current.",
      "logoutSource": "The product the caller is logging out of. Only applies when reason is logout and tokenId is current.",
      "tokenId": "The identifier of the token to invalidate. The special value \"current\" may be supplied, which invalidates the token that the HTTP request was authenticated with."
    }
  },
  "getAuthUser": {
    "accessPath": [
      "getAuthUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the User"
  },
  "requestDelete": {
    "accessPath": [
      "requestDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reasons"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete User Account"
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
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "teamId",
      "slug"
    ],
    "description": "Get a list of webhooks",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "events",
      "projectIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Creates a webhook",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Get a webhook",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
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
    "routeTemplate": "/v1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Deletes a webhook",
    "parameterDescriptions": {
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "listDeploymentAliases": {
    "accessPath": [
      "listDeploymentAliases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/deployments/{id}/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "List Deployment Aliases",
    "parameterDescriptions": {
      "id": "The ID of the deployment the aliases should be listed for",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "assignAlias": {
    "accessPath": [
      "assignAlias"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "alias",
      "redirect"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/deployments/{id}/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Assign an Alias",
    "parameterDescriptions": {
      "id": "The deployment or alias ID or URL to assign from",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "listAliases": {
    "accessPath": [
      "listAliases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v4/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domain",
      "from",
      "limit",
      "projectId",
      "since",
      "until",
      "rollbackDeploymentId",
      "teamId",
      "slug"
    ],
    "description": "List aliases",
    "parameterDescriptions": {
      "domain": "Get only aliases of the given domain name",
      "from": "Get only aliases created after the provided timestamp",
      "limit": "Maximum number of aliases to list from a request",
      "projectId": "Filter aliases from the given `projectId`",
      "since": "Get aliases created after this JavaScript timestamp",
      "until": "Get aliases created before this JavaScript timestamp",
      "rollbackDeploymentId": "Get aliases that would be rolled back for the given deployment",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getAlias": {
    "accessPath": [
      "getAlias"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v4/aliases/{idOrAlias}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "idOrAlias"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "projectId",
      "since",
      "until",
      "teamId",
      "slug"
    ],
    "description": "Get an Alias",
    "parameterDescriptions": {
      "from": "Get the alias only if it was created after the provided timestamp",
      "idOrAlias": "The alias or alias ID to be retrieved",
      "projectId": "Get the alias only if it is assigned to the provided project ID",
      "since": "Get the alias only if it was created after this JavaScript timestamp",
      "until": "Get the alias only if it was created before this JavaScript timestamp",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "deleteAlias": {
    "accessPath": [
      "deleteAlias"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/aliases/{aliasId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "aliasId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "Delete an Alias",
    "parameterDescriptions": {
      "aliasId": "The ID or alias that will be removed",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "listDeploymentFiles": {
    "accessPath": [
      "listDeploymentFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v6/deployments/{id}/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "teamId",
      "slug"
    ],
    "description": "List Deployment Files",
    "parameterDescriptions": {
      "id": "The unique deployment identifier",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDeploymentFileContents": {
    "accessPath": [
      "getDeploymentFileContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v8/deployments/{id}/files/{fileId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "fileId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "path",
      "teamId",
      "slug"
    ],
    "description": "Get Deployment File Contents",
    "parameterDescriptions": {
      "id": "The unique deployment identifier",
      "fileId": "The unique file identifier",
      "path": "Path to the file to fetch (only for Git deployments)",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "getDeployments": {
    "accessPath": [
      "getDeployments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v7/deployments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "app",
      "from",
      "limit",
      "projectId",
      "projectIds",
      "ids",
      "target",
      "to",
      "users",
      "creators",
      "since",
      "until",
      "state",
      "rollbackCandidate",
      "branch",
      "sha",
      "teamId",
      "slug"
    ],
    "description": "List deployments",
    "parameterDescriptions": {
      "app": "Name of the deployment.",
      "from": "Gets the deployment created after this Date timestamp. (default: current time)",
      "limit": "Maximum number of deployments to list from a request.",
      "projectId": "Filter deployments from the given ID or name.",
      "projectIds": "Filter deployments from the given project IDs. Cannot be used when projectId is specified.",
      "ids": "Filter deployments by ID. Repeat the parameter for multiple IDs. The response contains only deployments that the token can list. Set `limit` to the number of IDs to get all of them in one page.",
      "target": "Filter deployments based on the environment.",
      "to": "Gets the deployment created before this Date timestamp. (default: current time)",
      "users": "Filter out deployments based on users who have created the deployment.",
      "creators": "Filter out deployments based on their creators.",
      "since": "Get Deployments created after this JavaScript timestamp.",
      "until": "Get Deployments created before this JavaScript timestamp.",
      "state": "Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`, `BLOCKED`)",
      "rollbackCandidate": "Filter deployments based on their rollback candidacy",
      "branch": "Filter deployments by branch name. This filter matches `gitSource.ref`, `meta.githubCommitRef`, `meta.gitlabCommitRef`, `meta.bitbucketCommitRef`, `meta.cursorOriginCommitRef`, or `meta.gitCommitRef`.",
      "sha": "Filter deployments by commit SHA. This filter matches `gitSource.sha`, `meta.githubCommitSha`, `meta.gitlabCommitSha`, `meta.bitbucketCommitSha`, `meta.cursorOriginCommitSha`, or `meta.gitCommitSha`.",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  },
  "deleteDeployment": {
    "accessPath": [
      "deleteDeployment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v13/deployments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "url",
      "teamId",
      "slug"
    ],
    "description": "Delete a Deployment",
    "parameterDescriptions": {
      "id": "The ID of the deployment to be deleted",
      "url": "A Deployment or Alias URL. In case it is passed, the ID will be ignored",
      "teamId": "The Team identifier to perform the request on behalf of.",
      "slug": "The Team slug to perform the request on behalf of."
    }
  }
} satisfies ToolRuntimeMetadataMap;
