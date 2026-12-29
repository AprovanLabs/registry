/**
 * The live verification matrix.
 *
 * Every check here is read-only and free: no check creates, mutates, or
 * deletes anything, spends model tokens, sends a message, or bills per call.
 * Offline tests hold each check to those rules.
 */

import type { ToolArgs } from "@utdk/protocol";

/** Where a provider's test credential comes from. */
export type CredentialSource =
  /** One secret. `field` names the provider auth field it fills. */
  | { kind: "secret"; env: string; field?: string; allow?: RegExp }
  /** Several secrets keyed by the provider's auth field ids. */
  | { kind: "fields"; fields: Record<string, string> }
  /** An OAuth refresh token exchanged for a bearer token each run. */
  | {
      kind: "refresh";
      clientId: string;
      clientSecret: string;
      refreshToken: string;
      tokenUrl: string;
    }
  /** No credential. */
  | { kind: "none" };

export type Env = Record<string, string>;

export interface CheckContext {
  env: Env;
  /** Results of this provider's earlier checks, by check id. */
  results: Map<string, any>;
}

export interface LiveCheck {
  /** Defaults to `op`. Names a repeated use of one operation. */
  id?: string;
  op: string;
  args?: ToolArgs | ((ctx: CheckContext) => ToolArgs | undefined);
  /** The earlier check whose result feeds this one. */
  after?: string;
  /** Fixture variables this check reads from the environment. */
  fixtures?: string[];
  /** Explains why a POST operation is a read. Required for POST checks. */
  readsWithPost?: string;
}

export interface ProviderPlan {
  id: string;
  credential: CredentialSource;
  /** host parameter → env variable. */
  hostParams?: Record<string, string>;
  /** Profile options derived from the environment. */
  options?: (env: Env) => Record<string, unknown>;
  /** Further variables the provider needs. */
  requires?: string[];
  optionalEnv?: string[];
  checks?: LiveCheck[];
  /** Public reads that run when the credential is absent. */
  keyless?: LiveCheck[];
  /** Why this provider has no live checks. */
  skip?: string;
  credentialUrl?: string;
  credentialHint?: string;
}

const check = (op: string, args?: ToolArgs): LiveCheck => (args ? { op, args } : { op });

/** Reads a value at a dotted path. */
export function pick(value: unknown, path: string): any {
  return path.split(".").reduce<any>((node, key) => (node == null ? undefined : node[key]), value);
}

/** A check whose arguments come from an earlier check's result. */
function from(
  after: string,
  op: string,
  path: string,
  build: (value: any, ctx: CheckContext) => ToolArgs
): LiveCheck {
  return {
    op,
    after,
    args: (ctx) => {
      const value = pick(ctx.results.get(after), path);
      return value === undefined || value === null || value === "" ? undefined : build(value, ctx);
    },
  };
}

function post(reason: string, live: LiveCheck): LiveCheck {
  return { ...live, readsWithPost: reason };
}

function fixture(name: string, op: string, build: (value: string) => ToolArgs): LiveCheck {
  return { op, fixtures: [name], args: ({ env }) => (env[name] ? build(env[name]) : undefined) };
}

const token = (env: string): CredentialSource => ({ kind: "secret", env });
const key = (env: string, field: string): CredentialSource => ({ kind: "secret", env, field });
const basic = (username: string, password: string): CredentialSource => ({
  kind: "fields",
  fields: { username, password },
});
const refresh = (prefix: string, tokenUrl: string): CredentialSource => ({
  kind: "refresh",
  clientId: `${prefix}_CLIENT_ID`,
  clientSecret: `${prefix}_CLIENT_SECRET`,
  refreshToken: `${prefix}_REFRESH_TOKEN`,
  tokenUrl,
});

const google = refresh("GOOGLE", "https://oauth2.googleapis.com/token");
const googlePlan = (id: string, checks: LiveCheck[]): ProviderPlan => ({
  id,
  credential: google,
  credentialUrl: "https://console.cloud.google.com/apis/credentials",
  credentialHint:
    "One OAuth client and refresh token cover every Google provider; grant read-only scopes per API.",
  checks,
});

const publicRepo = { owner: "octocat", repo: "Hello-World" };
const me = { userId: "me" };
const cloudRun = (env: Env) => `projects/${env["GOOGLE_CLOUD_PROJECT"]}/locations/us-central1`;
const inProject = (op: string, param: string): LiveCheck =>
  fixture("GOOGLE_CLOUD_PROJECT", op, (project) => ({
    [param]: `projects/${project}/locations/us-central1`,
  }));
const heidelberg: [number, number][] = [
  [8.681495, 49.41461],
  [8.687872, 49.420318],
];
const telegramRead = (op: string, args?: LiveCheck["args"]): LiveCheck =>
  post("Telegram's Bot API uses POST for reads", args ? { op, args } : { op });
const plaidRead = (live: LiveCheck): LiveCheck => post("Plaid's API uses POST for reads", live);
const graph = (id: string, query: string): LiveCheck =>
  post("GraphQL queries are sent with POST", {
    id: `executeGraphQl#${id}`,
    op: "executeGraphQl",
    args: { query },
  });

const vcsReads: LiveCheck[] = [
  check("repos.get", publicRepo),
  from("repos.get", "pullRequests.list", "name", (repo) => ({
    owner: publicRepo.owner,
    repo,
    state: "all",
  })),
  from("pullRequests.list", "pullRequests.get", "0.number", (number) => ({
    ...publicRepo,
    number,
  })),
  from("repos.get", "branches.get", "defaultBranch", (branch) => ({ ...publicRepo, branch })),
  from("repos.get", "files.get", "name", (repo) => ({
    owner: publicRepo.owner,
    repo,
    path: "README",
  })),
  from("pullRequests.list", "pullRequests.diff", "0.number", (number) => ({
    ...publicRepo,
    number,
  })),
];

export const PLANS: ProviderPlan[] = [
  {
    id: "airtable",
    credential: token("AIRTABLE_API_KEY"),
    credentialUrl: "https://airtable.com/create/tokens",
    credentialHint: "Personal access token with schema.bases:read and data.records:read.",
    checks: [
      check("whoami"),
      check("listBases"),
      from("listBases", "listTables", "bases.0.id", (baseId) => ({ baseId })),
      from("listTables", "listRecords", "tables.0.id", (table, ctx) => ({
        baseId: pick(ctx.results.get("listBases"), "bases.0.id"),
        tableIdOrName: table,
        maxRecords: 1,
      })),
      from("listRecords", "getRecord", "records.0.id", (recordId, ctx) => ({
        baseId: pick(ctx.results.get("listBases"), "bases.0.id"),
        tableIdOrName: pick(ctx.results.get("listTables"), "tables.0.id"),
        recordId,
      })),
      from("listBases", "getBaseCollaborators", "bases.0.id", (baseId) => ({ baseId })),
    ],
  },
  {
    id: "anthropic",
    credential: key("ANTHROPIC_API_KEY", "xApiKey"),
    credentialUrl: "https://platform.claude.com/settings/keys",
    checks: [
      check("listModels", { limit: 2 }),
      from("listModels", "getModel", "data.0.id", (model_id) => ({ model_id })),
      post(
        "Token counting is free and changes nothing",
        from("listModels", "countTokens", "data.0.id", (model) => ({
          model,
          messages: [{ role: "user", content: "Hello" }],
        }))
      ),
      check("listMessageBatches", { limit: 2 }),
      from("listMessageBatches", "getMessageBatch", "data.0.id", (message_batch_id) => ({
        message_batch_id,
      })),
      check("listFiles", { limit: 2 }),
      check("listSkills", { limit: 2 }),
    ],
  },
  {
    id: "asana",
    credential: token("ASANA_ACCESS_TOKEN"),
    credentialUrl: "https://app.asana.com/0/my-apps",
    checks: [
      check("getWorkspaces", { limit: 2 }),
      from("getWorkspaces", "getWorkspace", "data.0.gid", (workspace_gid) => ({ workspace_gid })),
      check("getUser", { user_gid: "me" }),
      from("getWorkspaces", "getUsers", "data.0.gid", (workspace) => ({ workspace, limit: 2 })),
      from("getWorkspaces", "getProjects", "data.0.gid", (workspace) => ({ workspace, limit: 2 })),
      from("getWorkspaces", "getTeamsForWorkspace", "data.0.gid", (workspace_gid) => ({
        workspace_gid,
        limit: 2,
      })),
      from("getWorkspaces", "getTagsForWorkspace", "data.0.gid", (workspace_gid) => ({
        workspace_gid,
        limit: 2,
      })),
    ],
  },
  {
    id: "datadog",
    credential: {
      kind: "fields",
      fields: { ddApiKey: "DATADOG_API_KEY", ddApplicationKey: "DATADOG_APP_KEY" },
    },
    optionalEnv: ["DATADOG_SITE"],
    options: (env) => (env["DATADOG_SITE"] ? { hostParams: { site: env["DATADOG_SITE"] } } : {}),
    credentialUrl: "https://app.datadoghq.com/organization-settings/api-keys",
    credentialHint: "An API key and an application key. DATADOG_SITE defaults to datadoghq.com.",
    checks: [
      check("listUsers", { "page[size]": 2 }),
      from("listUsers", "getUser", "data.0.id", (user_id) => ({ user_id })),
      check("listRoles", { "page[size]": 2 }),
      from("listRoles", "getRole", "data.0.id", (role_id) => ({ role_id })),
      from("listRoles", "listRolePermissions", "data.0.id", (role_id) => ({ role_id })),
      check("listPermissions"),
      check("listTeams", { "page[size]": 2 }),
    ],
  },
  {
    id: "digitalocean",
    credential: token("DIGITALOCEAN_TOKEN"),
    credentialUrl: "https://cloud.digitalocean.com/account/api/tokens",
    credentialHint: "A read-only personal access token.",
    checks: [
      check("accountGet"),
      check("projectsList", { per_page: 2 }),
      from("projectsList", "projectsGet", "projects.0.id", (project_id) => ({ project_id })),
      check("regionsList", { per_page: 2 }),
      check("sizesList", { per_page: 2 }),
      check("dropletsList", { per_page: 2 }),
      check("tagsList", { per_page: 2 }),
      from("dropletsList", "dropletsGet", "droplets.0.id", (droplet_id) => ({ droplet_id })),
    ],
  },
  {
    id: "discord",
    credential: key("DISCORD_BOT_TOKEN", "authorization"),
    credentialUrl: "https://discord.com/developers/applications",
    credentialHint: "A bot token; the Bot prefix is added automatically.",
    checks: [
      check("getMyUser"),
      check("getMyApplication"),
      check("getGateway"),
      check("listVoiceRegions"),
      check("listMyGuilds", { limit: 2 }),
      from("listMyGuilds", "getGuild", "0.id", (guild_id) => ({ guild_id })),
      from("listMyGuilds", "listGuildChannels", "0.id", (guild_id) => ({ guild_id })),
      from("listMyGuilds", "listGuildRoles", "0.id", (guild_id) => ({ guild_id })),
    ],
  },
  {
    id: "elevenlabs",
    credential: key("ELEVENLABS_API_KEY", "xiApiKey"),
    credentialUrl: "https://elevenlabs.io/app/settings/api-keys",
    checks: [
      check("getUserSubscriptionInfo"),
      check("getVoices"),
      from("getVoices", "getVoiceById", "voices.0.voice_id", (voice_id) => ({ voice_id })),
      check("getModels"),
      check("getVoiceSettingsDefault"),
      check("getSpeechHistory", { page_size: 1 }),
    ],
  },
  {
    id: "figma",
    credential: key("FIGMA_ACCESS_TOKEN", "xFigmaToken"),
    credentialUrl: "https://www.figma.com/developers/api#access-tokens",
    credentialHint: "A personal access token, plus a team id from a Figma team URL.",
    checks: [
      check("getMe"),
      fixture("FIGMA_TEAM_ID", "getTeamProjects", (team_id) => ({ team_id })),
      fixture("FIGMA_TEAM_ID", "getTeamComponents", (team_id) => ({ team_id, page_size: 2 })),
      fixture("FIGMA_TEAM_ID", "getTeamStyles", (team_id) => ({ team_id, page_size: 2 })),
      from("getTeamProjects", "getProjectFiles", "projects.0.id", (project_id) => ({ project_id })),
      from("getProjectFiles", "getFileMeta", "files.0.key", (file_key) => ({ file_key })),
      from("getProjectFiles", "getFileVersions", "files.0.key", (file_key) => ({
        file_key,
        page_size: 2,
      })),
      fixture("FIGMA_TEAM_ID", "getWebhooks", (context_id) => ({ context: "team", context_id })),
    ],
  },
  {
    id: "front",
    credential: token("FRONT_API_TOKEN"),
    credentialUrl: "https://app.frontapp.com/settings/tokens",
    checks: [
      check("apiTokenDetails"),
      check("listTeammates"),
      from("listTeammates", "getTeammate", "_results.0.id", (teammate_id) => ({ teammate_id })),
      check("listInboxes"),
      from("listInboxes", "getInbox", "_results.0.id", (inbox_id) => ({ inbox_id })),
      check("listChannels"),
      check("listTags"),
      from("listTags", "getTag", "_results.0.id", (tag_id) => ({ tag_id })),
    ],
  },
  {
    id: "gemini",
    credential: key("GEMINI_API_KEY", "xGoogApiKey"),
    credentialUrl: "https://aistudio.google.com/apikey",
    checks: [
      check("listModels", { pageSize: 2 }),
      from("listModels", "getModel", "models.0.name", (name: string) => ({
        model: name.replace(/^models\//u, ""),
      })),
      post(
        "Token counting is free and changes nothing",
        from("listModels", "countTokens", "models.0.name", (name: string) => ({
          model: name.replace(/^models\//u, ""),
          contents: [{ parts: [{ text: "Hello" }] }],
        }))
      ),
      check("listFiles", { pageSize: 2 }),
      check("listCachedContents", { pageSize: 2 }),
      check("listBatches", { pageSize: 2 }),
    ],
  },
  {
    id: "github",
    credential: token("GITHUB_TOKEN"),
    credentialUrl: "https://github.com/settings/tokens",
    credentialHint: "A fine-grained personal access token with read-only access.",
    checks: [
      check("users.getAuthenticated"),
      from("users.getAuthenticated", "users.getByUsername", "login", (username) => ({ username })),
      check("repos.listForAuthenticatedUser", { per_page: 2 }),
      from("repos.listForAuthenticatedUser", "repos.get", "0.full_name", (full: string) => ({
        owner: full.split("/")[0],
        repo: full.split("/")[1],
      })),
      from(
        "repos.listForAuthenticatedUser",
        "repos.listBranches",
        "0.full_name",
        (full: string) => ({ owner: full.split("/")[0], repo: full.split("/")[1], per_page: 2 })
      ),
      check("orgs.listForAuthenticatedUser", { per_page: 2 }),
      check("rateLimit.get"),
      check("meta.get"),
    ],
    keyless: [
      check("meta.get"),
      check("licenses.getAllCommonlyUsed", { per_page: 2 }),
      from("licenses.getAllCommonlyUsed", "licenses.get", "0.key", (license) => ({ license })),
      check("gitignore.getAllTemplates"),
      from("gitignore.getAllTemplates", "gitignore.getTemplate", "0", (name) => ({ name })),
      check("repos.get", publicRepo),
      from("repos.get", "repos.listBranches", "name", (repo) => ({
        owner: publicRepo.owner,
        repo,
        per_page: 2,
      })),
    ],
  },
  {
    id: "github/vcs",
    credential: token("GITHUB_TOKEN"),
    checks: vcsReads,
    keyless: vcsReads.slice(0, 5),
  },
  googlePlan("google-cloud-run", [
    inProject("runProjectsLocationsServicesList", "parent"),
    from(
      "runProjectsLocationsServicesList",
      "runProjectsLocationsServicesRevisionsList",
      "services.0.name",
      (parent) => ({ parent })
    ),
    from(
      "runProjectsLocationsServicesList",
      "runProjectsLocationsServicesGetIamPolicy",
      "services.0.name",
      (resource) => ({ resource })
    ),
    inProject("runProjectsLocationsJobsList", "parent"),
    from(
      "runProjectsLocationsJobsList",
      "runProjectsLocationsJobsExecutionsList",
      "jobs.0.name",
      (parent) => ({ parent })
    ),
    inProject("runProjectsLocationsOperationsList", "name"),
    {
      id: "runProjectsLocationsServicesRevisionsList#all",
      op: "runProjectsLocationsServicesRevisionsList",
      fixtures: ["GOOGLE_CLOUD_PROJECT"],
      args: ({ env }) =>
        env["GOOGLE_CLOUD_PROJECT"]
          ? { parent: `${cloudRun(env)}/services/-`, pageSize: 2 }
          : undefined,
    },
    {
      id: "runProjectsLocationsJobsExecutionsList#all",
      op: "runProjectsLocationsJobsExecutionsList",
      fixtures: ["GOOGLE_CLOUD_PROJECT"],
      args: ({ env }) =>
        env["GOOGLE_CLOUD_PROJECT"]
          ? { parent: `${cloudRun(env)}/jobs/-`, pageSize: 2 }
          : undefined,
    },
  ]),
  googlePlan("google/books", [
    check("booksVolumesList", { q: "registry", maxResults: 2 }),
    from("booksVolumesList", "booksVolumesGet", "items.0.id", (volumeId) => ({ volumeId })),
    check("booksMylibraryBookshelvesList"),
    from(
      "booksMylibraryBookshelvesList",
      "booksMylibraryBookshelvesGet",
      "items.0.id",
      (shelf) => ({ shelf: String(shelf) })
    ),
    from(
      "booksMylibraryBookshelvesList",
      "booksMylibraryBookshelvesVolumesList",
      "items.0.id",
      (shelf) => ({ shelf: String(shelf) })
    ),
    check("booksMyconfigGetUserSettings"),
  ]),
  googlePlan("google/calendar", [
    check("calendarCalendarListList", { maxResults: 2 }),
    from("calendarCalendarListList", "calendarCalendarListGet", "items.0.id", (calendarId) => ({
      calendarId,
    })),
    from("calendarCalendarListList", "calendarCalendarsGet", "items.0.id", (calendarId) => ({
      calendarId,
    })),
    from("calendarCalendarListList", "calendarEventsList", "items.0.id", (calendarId) => ({
      calendarId,
      maxResults: 2,
    })),
    check("calendarSettingsList"),
    from("calendarSettingsList", "calendarSettingsGet", "items.0.id", (setting) => ({ setting })),
    check("calendarColorsGet"),
  ]),
  googlePlan("google/docs", [
    fixture("GOOGLE_DOC_ID", "docsDocumentsGet", (documentId) => ({ documentId })),
  ]),
  googlePlan("google/drive", [
    check("driveAboutGet", { fields: "user,storageQuota" }),
    check("driveFilesList", { pageSize: 2 }),
    from("driveFilesList", "driveFilesGet", "files.0.id", (fileId) => ({ fileId })),
    check("driveDrivesList", { pageSize: 2 }),
    check("driveChangesGetStartPageToken"),
    from("driveChangesGetStartPageToken", "driveChangesList", "startPageToken", (pageToken) => ({
      pageToken,
    })),
  ]),
  googlePlan("google/forms", [
    fixture("GOOGLE_FORM_ID", "formsFormsGet", (formId) => ({ formId })),
    fixture("GOOGLE_FORM_ID", "formsFormsResponsesList", (formId) => ({ formId, pageSize: 2 })),
    from(
      "formsFormsResponsesList",
      "formsFormsResponsesGet",
      "responses.0.responseId",
      (responseId, ctx) => ({ formId: ctx.env["GOOGLE_FORM_ID"], responseId })
    ),
    fixture("GOOGLE_FORM_ID", "formsFormsWatchesList", (formId) => ({ formId })),
  ]),
  googlePlan("google/gmail", [
    check("gmailUsersGetProfile", me),
    check("gmailUsersLabelsList", me),
    from("gmailUsersLabelsList", "gmailUsersLabelsGet", "labels.0.id", (id) => ({ ...me, id })),
    check("gmailUsersMessagesList", { ...me, maxResults: 2 }),
    from("gmailUsersMessagesList", "gmailUsersMessagesGet", "messages.0.id", (id) => ({
      ...me,
      id,
      format: "minimal",
    })),
    check("gmailUsersThreadsList", { ...me, maxResults: 2 }),
    check("gmailUsersDraftsList", { ...me, maxResults: 2 }),
  ]),
  googlePlan("google/people", [
    check("peoplePeopleGet", { resourceName: "people/me", personFields: "names" }),
    check("peoplePeopleConnectionsList", {
      resourceName: "people/me",
      personFields: "names",
      pageSize: 2,
    }),
    check("peopleContactGroupsList", { pageSize: 2 }),
    from(
      "peopleContactGroupsList",
      "peopleContactGroupsBatchGet",
      "contactGroups.0.resourceName",
      (name) => ({ resourceNames: [name] })
    ),
    check("peoplePeopleGetBatchGet", { resourceNames: ["people/me"], personFields: "names" }),
    check("peopleOtherContactsList", { readMask: "names", pageSize: 2 }),
  ]),
  googlePlan("google/sheets", [
    fixture("GOOGLE_SHEET_ID", "sheetsSpreadsheetsGet", (spreadsheetId) => ({ spreadsheetId })),
    fixture("GOOGLE_SHEET_ID", "sheetsSpreadsheetsValuesGet", (spreadsheetId) => ({
      spreadsheetId,
      range: "A1",
    })),
    fixture("GOOGLE_SHEET_ID", "sheetsSpreadsheetsValuesBatchGet", (spreadsheetId) => ({
      spreadsheetId,
      ranges: ["A1"],
    })),
    post(
      "Spreadsheet lookups are sent with POST",
      fixture("GOOGLE_SHEET_ID", "sheetsSpreadsheetsGetByDataFilter", (spreadsheetId) => ({
        spreadsheetId,
        dataFilters: [{ a1Range: "A1" }],
      }))
    ),
    post(
      "Spreadsheet lookups are sent with POST",
      fixture(
        "GOOGLE_SHEET_ID",
        "sheetsSpreadsheetsValuesBatchGetByDataFilter",
        (spreadsheetId) => ({ spreadsheetId, dataFilters: [{ a1Range: "A1" }] })
      )
    ),
  ]),
  googlePlan("google/slides", [
    fixture("GOOGLE_SLIDES_ID", "slidesPresentationsGet", (presentationId) => ({ presentationId })),
    from(
      "slidesPresentationsGet",
      "slidesPresentationsPagesGet",
      "slides.0.objectId",
      (pageObjectId, ctx) => ({ presentationId: ctx.env["GOOGLE_SLIDES_ID"], pageObjectId })
    ),
  ]),
  googlePlan("google/tasks", [
    check("tasksTasklistsList", { maxResults: 2 }),
    from("tasksTasklistsList", "tasksTasklistsGet", "items.0.id", (tasklist) => ({ tasklist })),
    from("tasksTasklistsList", "tasksTasksList", "items.0.id", (tasklist) => ({
      tasklist,
      maxResults: 2,
    })),
    from("tasksTasksList", "tasksTasksGet", "items.0.id", (task, ctx) => ({
      tasklist: pick(ctx.results.get("tasksTasklistsList"), "items.0.id"),
      task,
    })),
  ]),
  googlePlan("google/youtube", [
    check("youtubeChannelsList", { part: ["id"], mine: true }),
    check("youtubePlaylistsList", { part: ["id"], mine: true, maxResults: 2 }),
    from("youtubeChannelsList", "youtubeChannelSectionsList", "items.0.id", (channelId) => ({
      part: ["id"],
      channelId,
    })),
    check("youtubeSubscriptionsList", { part: ["id"], mine: true, maxResults: 2 }),
    check("youtubeI18NLanguagesList", { part: ["snippet"] }),
    check("youtubeI18NRegionsList", { part: ["snippet"] }),
    check("youtubeVideoCategoriesList", { part: ["snippet"], regionCode: "US" }),
  ]),
  {
    id: "hubspot",
    credential: token("HUBSPOT_ACCESS_TOKEN"),
    credentialUrl: "https://developers.hubspot.com/docs/api/private-apps",
    credentialHint: "A private app token with read scopes for contacts, companies, and deals.",
    checks: [
      check("contacts.list", { limit: 2 }),
      from("contacts.list", "contacts.get", "results.0.id", (contactId) => ({ contactId })),
      check("companies.list", { limit: 2 }),
      from("companies.list", "companies.get", "results.0.id", (companyId) => ({ companyId })),
      check("deals.list", { limit: 2 }),
      from("deals.list", "deals.get", "results.0.id", (dealId) => ({ dealId })),
    ],
  },
  {
    id: "intercom",
    credential: token("INTERCOM_ACCESS_TOKEN"),
    credentialUrl: "https://app.intercom.com/a/apps/_/developer-hub",
    checks: [
      check("identifyAdmin"),
      check("listAdmins"),
      from("listAdmins", "retrieveAdmin", "admins.0.id", (admin_id) => ({ admin_id })),
      check("listTeams"),
      from("listTeams", "retrieveTeam", "teams.0.id", (team_id) => ({ team_id })),
      check("listTags"),
      from("listTags", "findTag", "data.0.id", (tag_id) => ({ tag_id })),
      check("listContacts"),
      check("lisDataAttributes"),
    ],
  },
  {
    id: "itglue",
    credential: key("ITGLUE_API_KEY", "xApiKey"),
    credentialUrl: "https://api.itglue.com/developer/",
    checks: [
      check("listOrganizations", { "page[size]": 2 }),
      from("listOrganizations", "getOrganization", "data.0.id", (id) => ({ id })),
      from("listOrganizations", "listOrganizationContacts", "data.0.id", (organization_id) => ({
        organization_id,
      })),
      check("listContacts", { "page[size]": 2 }),
      from("listContacts", "getContact", "data.0.id", (id) => ({ id })),
      check("listConfigurations", { "page[size]": 2 }),
      check("listDocuments", { "page[size]": 2 }),
    ],
  },
  {
    id: "jira",
    credential: basic("JIRA_EMAIL", "JIRA_API_TOKEN"),
    hostParams: { site: "JIRA_SITE" },
    credentialUrl: "https://id.atlassian.com/manage-profile/security/api-tokens",
    credentialHint: "Account email, API token, and the site name before .atlassian.net.",
    checks: [
      check("getCurrentUser"),
      check("getServerInfo"),
      check("searchProjects", { maxResults: 2 }),
      from("searchProjects", "getProject", "values.0.id", (projectIdOrKey) => ({ projectIdOrKey })),
      check("getFields"),
      check("getIssueAllTypes"),
      check("getStatuses"),
    ],
  },
  {
    id: "launchdarkly",
    credential: key("LAUNCHDARKLY_API_KEY", "authorization"),
    credentialUrl: "https://app.launchdarkly.com/settings/authorization",
    credentialHint: "An access token with the reader role.",
    checks: [
      check("getCallerIdentity"),
      check("getProjects", { limit: 2 }),
      from("getProjects", "getProject", "items.0.key", (projectKey) => ({ projectKey })),
      from("getProjects", "getEnvironmentsByProject", "items.0.key", (projectKey) => ({
        projectKey,
        limit: 2,
      })),
      check("getMembers", { limit: 2 }),
      from("getMembers", "getMember", "items.0._id", (id) => ({ id })),
      check("getRoot"),
    ],
  },
  {
    id: "linear",
    credential: token("LINEAR_API_KEY"),
    credentialUrl: "https://linear.app/settings/api",
    credentialHint: "A personal API key with read permission.",
    checks: [
      graph("viewer", "query { viewer { id name } }"),
      graph("teams", "query { teams(first: 2) { nodes { id name } } }"),
      {
        ...post(
          "GraphQL queries are sent with POST",
          from("executeGraphQl#teams", "executeGraphQl", "data.teams.nodes.0.id", (id) => ({
            query: "query($id: String!) { team(id: $id) { id name } }",
            variables: { id },
          }))
        ),
        id: "executeGraphQl#team",
      },
      graph("issues", "query { issues(first: 2) { nodes { id title } } }"),
      graph("users", "query { users(first: 2) { nodes { id name } } }"),
      graph("projects", "query { projects(first: 2) { nodes { id name } } }"),
    ],
  },
  {
    id: "mercury",
    credential: token("MERCURY_API_TOKEN"),
    credentialUrl: "https://app.mercury.com/settings/tokens",
    credentialHint: "A read-only token.",
    checks: [
      check("getOrganization"),
      check("getAccounts", { limit: 2 }),
      from("getAccounts", "getAccount", "accounts.0.id", (accountId) => ({ accountId })),
      from("getAccounts", "listAccountTransactions", "accounts.0.id", (accountId) => ({
        accountId,
        limit: 2,
      })),
      check("getUsers", { limit: 2 }),
      from("getUsers", "getUser", "users.0.userId", (userId) => ({ userId })),
      check("listCategories"),
    ],
  },
  {
    id: "notion",
    credential: token("NOTION_API_KEY"),
    credentialUrl: "https://www.notion.so/my-integrations",
    credentialHint: "An integration secret with at least one page shared with the integration.",
    checks: [
      check("getSelf"),
      check("getUsers", { page_size: 2 }),
      from("getUsers", "getUser", "results.0.id", (user_id) => ({ user_id })),
      post(
        "Search is a read sent with POST",
        check("search", { filter: { property: "object", value: "page" }, page_size: 1 })
      ),
      from("search", "retrieveAPage", "results.0.id", (page_id) => ({ page_id })),
      from("search", "listBlockChildren", "results.0.id", (block_id) => ({
        block_id,
        page_size: 2,
      })),
      check("listFileUploads", { page_size: 2 }),
    ],
  },
  {
    id: "openai",
    credential: token("OPENAI_API_KEY"),
    credentialUrl: "https://platform.openai.com/api-keys",
    checks: [
      check("listModels"),
      from("listModels", "retrieveModel", "data.0.id", (model) => ({ model })),
      check("listFiles", { limit: 2 }),
      from("listFiles", "retrieveFile", "data.0.id", (file_id) => ({ file_id })),
      check("listBatches", { limit: 2 }),
      from("listBatches", "retrieveBatch", "data.0.id", (batch_id) => ({ batch_id })),
      check("listVectorStores", { limit: 2 }),
      from("listVectorStores", "getVectorStore", "data.0.id", (vector_store_id) => ({
        vector_store_id,
      })),
      check("listChatCompletions", { limit: 2 }),
    ],
  },
  {
    id: "openrouteservice",
    credential: key("ORS_API_KEY", "authorization"),
    credentialUrl: "https://openrouteservice.org/dev/#/signup",
    checks: [
      check("geocodeSearch", { text: "Heidelberg" }),
      check("geocodeReverse", { "point.lon": heidelberg[0]![0], "point.lat": heidelberg[0]![1] }),
      post(
        "Route calculation is a read sent with POST",
        check("getDirections", { profile: "driving-car", coordinates: heidelberg })
      ),
      post(
        "Matrix calculation is a read sent with POST",
        check("getMatrix", { profile: "driving-car", locations: heidelberg })
      ),
      post(
        "Isochrone calculation is a read sent with POST",
        check("getIsochrones", {
          profile: "driving-car",
          locations: heidelberg.slice(0, 1),
          range: [300],
        })
      ),
    ],
  },
  {
    id: "pipedrive",
    credential: key("PIPEDRIVE_API_TOKEN", "apiToken"),
    credentialUrl: "https://pipedrive.readme.io/docs/how-to-find-the-api-token",
    checks: [
      check("getCurrentUser"),
      from("getCurrentUser", "getUser", "data.id", (id) => ({ id })),
      check("getUsers"),
      check("getCurrencies"),
      check("getActivityTypes"),
      check("getDealFields"),
      check("getLeads"),
    ],
  },
  {
    id: "plaid",
    credential: { kind: "fields", fields: { clientId: "PLAID_CLIENT_ID", secret: "PLAID_SECRET" } },
    options: () => ({ baseUrl: "https://sandbox.plaid.com" }),
    credentialUrl: "https://dashboard.plaid.com/signup",
    credentialHint: "Sandbox keys. Live checks always target the Plaid sandbox.",
    checks: [
      plaidRead(check("dashboardUserList")),
      plaidRead(
        from(
          "dashboardUserList",
          "dashboardUserGet",
          "dashboard_users.0.id",
          (dashboard_user_id) => ({ dashboard_user_id })
        )
      ),
      plaidRead(check("sandboxTransferTestClockList", { count: 1 })),
      plaidRead(check("institutionsGet", { count: 2, offset: 0, country_codes: ["US"] })),
      plaidRead(
        from(
          "institutionsGet",
          "institutionsGetById",
          "institutions.0.institution_id",
          (institution_id) => ({ institution_id, country_codes: ["US"] })
        )
      ),
      plaidRead(fixture("PLAID_ACCESS_TOKEN", "itemGet", (access_token) => ({ access_token }))),
      plaidRead(fixture("PLAID_ACCESS_TOKEN", "accountsGet", (access_token) => ({ access_token }))),
    ],
  },
  {
    id: "postgres",
    credential: token("POSTGRES_CONNECTION_TOKEN"),
    credentialUrl: "https://neon.tech",
    credentialHint: "A connection string for a read-only database user.",
    checks: [post("A constant SELECT only reads", check("query", { sql: "SELECT 1 AS ok" }))],
  },
  {
    id: "posthog",
    credential: token("POSTHOG_PERSONAL_API_KEY"),
    optionalEnv: ["POSTHOG_HOST"],
    options: (env) => (env["POSTHOG_HOST"] ? { baseUrl: env["POSTHOG_HOST"] } : {}),
    credentialUrl: "https://us.posthog.com/settings/user-api-keys",
    credentialHint:
      "A read-only personal API key. POSTHOG_HOST defaults to https://us.posthog.com.",
    checks: [
      check("usersRetrieve", { uuid: "@me" }),
      check("list", { limit: 2 }),
      from("list", "retrieve", "results.0.id", (id) => ({ id })),
      from("retrieve", "dashboardsList", "teams.0.id", (project_id) => ({ project_id })),
      from("retrieve", "actionsList", "teams.0.id", (project_id) => ({ project_id })),
      from("retrieve", "annotationsList", "teams.0.id", (project_id) => ({ project_id })),
      from("retrieve", "featureFlagsList", "teams.0.id", (project_id) => ({ project_id })),
    ],
  },
  {
    id: "salesforce",
    credential: refresh("SALESFORCE", "https://login.salesforce.com/services/oauth2/token"),
    requires: ["SALESFORCE_INSTANCE_URL"],
    options: (env) => ({
      baseUrl: `${env["SALESFORCE_INSTANCE_URL"]!.replace(/\/+$/u, "")}/services/data/v58.0`,
    }),
    credentialUrl: "https://developer.salesforce.com/signup",
    credentialHint: "A Developer Edition org. SALESFORCE_INSTANCE_URL is the instance origin.",
    checks: [
      check("listSObjects"),
      check("describeSObject", { sObjectName: "User" }),
      check("query", { q: "SELECT Id FROM User LIMIT 1" }),
      from("query", "getRecord", "records.0.Id", (id) => ({ sObjectName: "User", id })),
      check("search", { q: "FIND {test} RETURNING User(Id) LIMIT 1" }),
    ],
  },
  {
    id: "sendgrid",
    credential: token("SENDGRID_API_KEY"),
    credentialUrl: "https://app.sendgrid.com/settings/api_keys",
    checks: [
      check("getScopes"),
      check("getUserAccount"),
      check("getUserProfile"),
      check("getTemplates", { generations: "dynamic", page_size: 2 }),
      from("getTemplates", "getTemplatesTemplateId", "result.0.id", (template_id) => ({
        template_id,
      })),
      check("getUserSettingsEnforcedTls"),
      check("getStats", { start_date: "2026-01-01", end_date: "2026-01-02" }),
    ],
  },
  {
    id: "sentry",
    credential: token("SENTRY_AUTH_TOKEN"),
    optionalEnv: ["SENTRY_REGION"],
    options: (env) =>
      env["SENTRY_REGION"] ? { hostParams: { region: env["SENTRY_REGION"] } } : {},
    credentialUrl: "https://sentry.io/settings/account/api/auth-tokens/",
    credentialHint: "An auth token with org:read and project:read. SENTRY_REGION defaults to us.",
    checks: [
      check("listYourOrganizations"),
      from(
        "listYourOrganizations",
        "retrieveAnOrganization",
        "0.slug",
        (organization_id_or_slug) => ({ organization_id_or_slug })
      ),
      from(
        "listYourOrganizations",
        "listAnOrganizationSProjects",
        "0.slug",
        (organization_id_or_slug) => ({ organization_id_or_slug })
      ),
      from("listAnOrganizationSProjects", "retrieveAProject", "0.slug", (project, ctx) => ({
        organization_id_or_slug: pick(ctx.results.get("listYourOrganizations"), "0.slug"),
        project_id_or_slug: project,
      })),
      from(
        "listYourOrganizations",
        "listAnOrganizationSTeams",
        "0.slug",
        (organization_id_or_slug) => ({ organization_id_or_slug })
      ),
      from(
        "listYourOrganizations",
        "listAnOrganizationSMembers",
        "0.slug",
        (organization_id_or_slug) => ({ organization_id_or_slug })
      ),
    ],
  },
  {
    id: "slack",
    credential: token("SLACK_BOT_TOKEN"),
    credentialUrl: "https://api.slack.com/apps",
    credentialHint: "A bot token with team:read, users:read, and channels:read.",
    checks: [
      check("authTest"),
      from("authTest", "usersGetPresence", "user_id", (user) => ({ user })),
      check("apiTest"),
      check("usersList", { limit: 2 }),
      check("conversationsList", { limit: 2 }),
      from("conversationsList", "conversationsInfo", "channels.0.id", (channel) => ({ channel })),
      check("teamInfo"),
      check("dndInfo"),
    ],
  },
  {
    id: "spotify",
    credential: refresh("SPOTIFY", "https://accounts.spotify.com/api/token"),
    credentialUrl: "https://developer.spotify.com/dashboard",
    checks: [
      check("getCurrentUsersProfile"),
      check("search", { q: "registry", type: "track", limit: 1 }),
      from("search", "getTrack", "tracks.items.0.id", (id) => ({ id })),
      from("getTrack", "getAnAlbum", "album.id", (id) => ({ id })),
      from("getTrack", "getAnArtist", "artists.0.id", (id) => ({ id })),
      from("getAnAlbum", "getAnAlbumsTracks", "id", (id) => ({ id, limit: 2 })),
    ],
  },
  {
    id: "stripe",
    credential: { kind: "secret", env: "STRIPE_SECRET_KEY", allow: /^(sk|rk)_test_/u },
    credentialUrl: "https://dashboard.stripe.com/test/apikeys",
    credentialHint: "A test-mode key (sk_test_ or rk_test_). Live keys are refused.",
    checks: [
      check("getAccount"),
      check("getBalance"),
      check("getCountrySpecs", { limit: 2 }),
      check("getCustomers", { limit: 2 }),
      from("getCustomers", "getCustomersCustomer", "data.0.id", (customer) => ({ customer })),
      check("getProducts", { limit: 2 }),
      from("getProducts", "getProductsId", "data.0.id", (id) => ({ id })),
      check("getEvents", { limit: 2 }),
    ],
  },
  {
    id: "stytch",
    credential: basic("STYTCH_PROJECT_ID", "STYTCH_SECRET"),
    options: (env) =>
      env["STYTCH_PROJECT_ID"]?.startsWith("project-test-")
        ? { baseUrl: "https://test.stytch.com" }
        : {},
    credentialUrl: "https://stytch.com/dashboard",
    credentialHint: "A consumer test project's id and secret.",
    checks: [
      check("apiDebugV1Whoami"),
      from("apiDebugV1Whoami", "apiSessionV1GetJwks", "project_id", (project_id) => ({
        project_id,
      })),
      check("apiProjectV1Metrics"),
      post("Search is a read sent with POST", check("apiUserV1Search", { limit: 2 })),
      from("apiUserV1Search", "apiUserV1Get", "results.0.user_id", (user_id) => ({ user_id })),
      post("Search is a read sent with POST", check("apiM2MV1M2MClientsSearch", { limit: 2 })),
      post(
        "Search is a read sent with POST",
        check("apiConnectedappsV1ConnectedAppsClientsSearch", { limit: 2 })
      ),
    ],
  },
  {
    id: "telegram",
    credential: key("TELEGRAM_BOT_TOKEN", "token"),
    credentialUrl: "https://core.telegram.org/bots#how-do-i-create-a-bot",
    checks: [
      telegramRead("postGetme"),
      telegramRead("postGetmycommands"),
      telegramRead("postGetwebhookinfo"),
      post(
        "Telegram's Bot API uses POST for reads",
        from("postGetme", "postGetuserprofilephotos", "result.id", (user_id) => ({
          user_id,
          limit: 1,
        }))
      ),
      fixture("TELEGRAM_CHAT_ID", "postGetchat", (chat_id) => ({ chat_id })),
      fixture("TELEGRAM_CHAT_ID", "postGetchatadministrators", (chat_id) => ({ chat_id })),
      fixture("TELEGRAM_CHAT_ID", "postGetchatmemberscount", (chat_id) => ({ chat_id })),
    ].map((live) =>
      live.readsWithPost ? live : post("Telegram's Bot API uses POST for reads", live)
    ),
  },
  {
    id: "twilio",
    credential: basic("TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN"),
    credentialUrl: "https://console.twilio.com",
    checks: [
      check("listAccount", { PageSize: 1 }),
      ...[
        "listMessage",
        "listCall",
        "listIncomingPhoneNumber",
        "listOutgoingCallerId",
        "listApplication",
        "listQueue",
      ].map((op) =>
        from("listAccount", op, "accounts.0.sid", (AccountSid) => ({ AccountSid, PageSize: 1 }))
      ),
    ],
  },
  {
    id: "zendesk",
    credential: token("ZENDESK_ACCESS_TOKEN"),
    hostParams: { subdomain: "ZENDESK_SUBDOMAIN" },
    credentialUrl:
      "https://developer.zendesk.com/api-reference/ticketing/introduction/#security-and-authentication",
    credentialHint: "An OAuth access token with read scope, and the subdomain before .zendesk.com.",
    checks: [
      check("listUsers"),
      from("listUsers", "getUser", "users.0.id", (user_id) => ({ user_id })),
      check("listTickets"),
      from("listTickets", "getTicket", "tickets.0.id", (ticket_id) => ({ ticket_id })),
      from("listTickets", "listTicketComments", "tickets.0.id", (ticket_id) => ({ ticket_id })),
      check("listOrganizations"),
      check("search", { query: "type:user" }),
    ],
  },
  {
    id: "alpaca",
    credential: {
      kind: "fields",
      fields: { apcaApiKeyId: "ALPACA_API_KEY_ID", apcaApiSecretKey: "ALPACA_API_SECRET_KEY" },
    },
    credentialUrl: "https://app.alpaca.markets/paper/dashboard/overview",
    credentialHint: "Paper trading keys.",
    checks: [
      check("getAccount"),
      check("getAccountConfig"),
      check("getAllOrders", { limit: 5 }),
      from("getAllOrders", "getOrderByOrderId", "0.id", (v) => ({ order_id: v })),
      check("getAllOpenPositions"),
      check("getAccountPortfolioHistory"),
      check("getWatchlists"),
      from("getWatchlists", "getWatchlistById", "0.id", (v) => ({ watchlist_id: v })),
    ],
  },
  {
    id: "apollo",
    credential: token("APOLLO_API_KEY"),
    credentialUrl: "https://developer.apollo.io/#/keys",
    checks: [
      check("getCurrentUserProfile"),
      check("listAccountStages"),
      check("listContactStages"),
      check("listDealStages"),
      check("getAListOfAllLists"),
      check("getAListOfFields"),
    ],
  },
  {
    id: "assemblyai",
    credential: token("ASSEMBLYAI_API_KEY"),
    credentialUrl: "https://www.assemblyai.com/app/account/api-keys",
    checks: [
      check("listTranscripts", { limit: 5 }),
      from("listTranscripts", "getTranscriptSentences", "transcripts.0.id", (v) => ({
        transcript_id: v,
      })),
      from("listTranscripts", "getTranscriptParagraphs", "transcripts.0.id", (v) => ({
        transcript_id: v,
      })),
      from("listTranscripts", "wordSearch", "transcripts.0.id", (v) => ({
        transcript_id: v,
        words: "hello",
      })),
    ],
  },
  {
    id: "attio",
    credential: token("ATTIO_TOKEN"),
    credentialUrl: "https://docs.attio.com/rest-api/guides/authentication",
    checks: [
      check("identify"),
      check("listObjects"),
      check("listAllLists"),
      check("listWorkspaceMembers"),
      check("listNotes", { limit: 5 }),
      check("listTasks", { limit: 5 }),
    ],
  },
  {
    id: "bitbucket",
    credential: token("BITBUCKET_TOKEN"),
    credentialUrl: "https://id.atlassian.com/manage-profile/security/api-tokens",
    credentialHint: "An OAuth access token with read scopes.",
    checks: [
      check("getCurrentUser"),
      check("listEmailAddressesForCurrentUser"),
      check("listWorkspacesForCurrentUser"),
      from(
        "listWorkspacesForCurrentUser",
        "listRepositoriesInWorkspace",
        "values.0.workspace.slug",
        (v) => ({ workspace: v, pagelen: 2 })
      ),
      from("listWorkspacesForCurrentUser", "getWorkspace", "values.0.workspace.slug", (v) => ({
        workspace: v,
      })),
      from(
        "listWorkspacesForCurrentUser",
        "listUsersInWorkspace",
        "values.0.workspace.slug",
        (v) => ({ workspace: v })
      ),
    ],
  },
  {
    id: "brevo",
    credential: token("BREVO_API_KEY"),
    credentialUrl: "https://app.brevo.com/settings/keys/api",
    checks: [
      check("getAccount"),
      check("getSenders"),
      check("getContacts", { limit: 5 }),
      check("getAttributes"),
      check("getFolders", { limit: 5 }),
      check("getLists", { limit: 5 }),
      check("getSmtpTemplates", { limit: 5 }),
    ],
  },
  {
    id: "calendly",
    credential: token("CALENDLY_TOKEN"),
    credentialUrl: "https://calendly.com/integrations/api_webhooks",
    checks: [
      check("getCurrentUser"),
      from("getCurrentUser", "listEventTypes", "resource.uri", (v) => ({ user: v })),
      from("getCurrentUser", "listScheduledEvents", "resource.uri", (v) => ({ user: v })),
      from("getCurrentUser", "listOrganizationMemberships", "resource.uri", (v) => ({ user: v })),
      from("getCurrentUser", "listUserAvailabilitySchedules", "resource.uri", (v) => ({ user: v })),
      from("getCurrentUser", "listUserHolidays", "resource.uri", (v) => ({ user: v })),
    ],
  },
  {
    id: "chatwoot",
    credential: token("CHATWOOT_API_KEY"),
    credentialUrl: "https://developers.chatwoot.com/api-reference/introduction#authentication",
    checks: [
      check("fetchProfile"),
      from("fetchProfile", "getAccountDetails", "account_id", (v) => ({ account_id: v })),
      from("fetchProfile", "getAccountAgents", "account_id", (v) => ({ account_id: v })),
      from("fetchProfile", "listAllInboxes", "account_id", (v) => ({ account_id: v })),
      from("fetchProfile", "listAllLabels", "account_id", (v) => ({ account_id: v })),
      from("fetchProfile", "listAllTeams", "account_id", (v) => ({ account_id: v })),
    ],
  },
  {
    id: "checkly",
    credential: token("CHECKLY_TOKEN"),
    credentialUrl: "https://app.checklyhq.com/settings/user/api-keys",
    checks: [
      check("accounts.listMe"),
      check("checks.list", { limit: 5 }),
      from("checks.list", "checks.get", "0.id", (v) => ({ id: v })),
      check("checkGroups.list", { limit: 5 }),
      from("checkGroups.list", "checkGroups.get", "0.id", (v) => ({ id: v })),
      check("checkStatuses.list"),
      check("alertChannels.list", { limit: 5 }),
      check("dashboards.list", { limit: 5 }),
    ],
  },
  {
    id: "circleci",
    credential: token("CIRCLECI_API_KEY"),
    credentialUrl: "https://app.circleci.com/settings/user/tokens",
    checks: [
      check("getCurrentUser"),
      check("getCollaborations"),
      check("listPipelines"),
      check("listContexts"),
      from("listPipelines", "getPipelineById", "items.0.id", (v) => ({ "pipeline-id": v })),
      from("listPipelines", "listWorkflowsByPipelineId", "items.0.id", (v) => ({
        "pipeline-id": v,
      })),
    ],
  },
  {
    id: "clerk",
    credential: token("CLERK_TOKEN"),
    credentialUrl: "https://dashboard.clerk.com/last-active?path=api-keys",
    credentialHint: "A development instance secret key.",
    checks: [
      check("getJwks"),
      check("getUserList", { limit: 5 }),
      check("getUsersCount"),
      check("listInvitations", { limit: 5 }),
      check("listOrganizations", { limit: 5 }),
      check("listAllowlistIdentifiers", { limit: 5 }),
    ],
  },
  {
    id: "clickup",
    credential: token("CLICKUP_API_KEY"),
    credentialUrl: "https://app.clickup.com/settings/apps",
    checks: [
      check("getAuthorizedUser"),
      check("getAuthorizedTeams"),
      from("getAuthorizedTeams", "getSpaces", "teams.0.id", (v) => ({ team_id: v })),
      from("getAuthorizedTeams", "getGoals", "teams.0.id", (v) => ({ team_id: v })),
      from("getAuthorizedTeams", "getTeamAvailableFields", "teams.0.id", (v) => ({ team_id: v })),
      from("getSpaces", "getFolders", "spaces.0.id", (v) => ({ space_id: v })),
    ],
  },
  {
    id: "clinicaltrials",
    credential: { kind: "none" },
    checks: [
      check("version"),
      check("sizeStats"),
      check("enums"),
      check("searchAreas"),
      check("listStudies", { pageSize: 5 }),
      check("fetchStudy", { nctId: "NCT04280705" }),
    ],
  },
  {
    id: "coingecko",
    credential: token("COINGECKO_API_KEY"),
    credentialUrl: "https://www.coingecko.com/en/developers/dashboard",
    checks: [
      check("simpleSupportedCurrencies"),
      check("exchangeRates"),
      check("trendingSearch"),
      check("cryptoGlobal"),
      check("coinsCategoriesList"),
    ],
  },
  {
    id: "crossref",
    credential: { kind: "none" },
    checks: [
      check("members.list", { rows: 5 }),
      check("funders.list", { rows: 5 }),
      check("journals.list", { rows: 5 }),
      check("works.list", { rows: 5 }),
      check("types.get", { id: "journal-article" }),
      from("members.list", "members.listWorks", "message.items.0.id", (id) => ({ id, rows: 2 })),
      check("works.get", { doi: "10.1038/nphys1170" }),
    ],
  },
  {
    id: "daily",
    credential: token("DAILY_TOKEN"),
    credentialUrl: "https://dashboard.daily.co/developers",
    checks: [
      check("getDomainConfig"),
      check("listRooms", { limit: 5 }),
      check("getMeetingInfo", { limit: 5 }),
      check("getPresence"),
      check("getWebhooks"),
      from("getWebhooks", "getWebhookConfig", "0.uuid", (v) => ({ id: v })),
    ],
  },
  {
    id: "dub",
    credential: token("DUB_TOKEN"),
    credentialUrl: "https://app.dub.co/settings/tokens",
    checks: [
      check("getLinks", { pageSize: 5 }),
      check("getLinksCount"),
      check("getTags", { pageSize: 5 }),
      check("listFolders", { pageSize: 5 }),
      check("listDomains", { pageSize: 5 }),
      check("getCustomers", { pageSize: 5 }),
      from("getCustomers", "getCustomer", "0.id", (v) => ({ id: v })),
    ],
  },
  {
    id: "exa",
    credential: token("EXA_API_KEY"),
    credentialUrl: "https://dashboard.exa.ai/api-keys",
    checks: [
      check("teamsMeGet"),
      check("listMonitors", { limit: 5 }),
      check("listAgentRuns", { limit: 5 }),
      check("listBatches", { limit: 5 }),
      check("websetsList", { limit: 5 }),
    ],
  },
  {
    id: "finnhub",
    credential: token("FINNHUB_API_KEY"),
    credentialUrl: "https://finnhub.io/dashboard",
    checks: [
      check("quote", { symbol: "AAPL" }),
      check("companyProfile2", { symbol: "AAPL" }),
      check("companyPeers", { symbol: "AAPL" }),
      check("marketStatus", { exchange: "US" }),
      check("marketNews", { category: "general" }),
      check("symbolSearch", { q: "apple" }),
    ],
  },
  {
    id: "firecrawl",
    credential: token("FIRECRAWL_TOKEN"),
    credentialUrl: "https://www.firecrawl.dev/app/api-keys",
    checks: [
      check("getCreditUsage"),
      check("getHistoricalCreditUsage"),
      check("getQueueStatus"),
      check("getActiveCrawls"),
      check("getActivity", { limit: 5 }),
      check("listMonitors", { limit: 5 }),
    ],
  },
  {
    id: "folk",
    credential: token("FOLK_TOKEN"),
    credentialUrl: "https://developer.folk.app/core-concepts/authentication",
    checks: [
      check("getCurrentUser"),
      check("listPeople", { limit: 5 }),
      check("listCompanies", { limit: 5 }),
      check("listGroups", { limit: 5 }),
      check("listUsers", { limit: 5 }),
      check("listNotes", { limit: 5 }),
    ],
  },
  {
    id: "frankfurter",
    credential: { kind: "none" },
    checks: [
      check("getCoverage"),
      check("getCurrencies"),
      check("getProviders"),
      check("getRates", { base: "EUR", quotes: "USD,GBP" }),
      check("getRate", { base: "EUR", quote: "USD" }),
      check("getCurrency", { code: "usd" }),
    ],
  },
  {
    id: "granola",
    credential: token("GRANOLA_TOKEN"),
    credentialUrl: "https://docs.granola.ai/introduction",
    checks: [
      check("listNotes", { page_size: 5 }),
      check("listFolders", { page_size: 5 }),
      check("listSpaces", { page_size: 5 }),
      check("listWebhookEndpoints"),
      from("listNotes", "getNote", "notes.0.id", (note_id) => ({ note_id })),
    ],
  },
  {
    id: "gtex",
    credential: { kind: "none" },
    checks: [
      check("getServiceInfo"),
      check("getDatasetInfo"),
      check("getTissueSiteDetail", { itemsPerPage: 5 }),
      check("getSubject", { itemsPerPage: 5 }),
      check("getSample2", { itemsPerPage: 5 }),
      check("getGeneSearch", { geneId: "BRCA1", itemsPerPage: 2 }),
    ],
  },
  {
    id: "knock",
    credential: token("KNOCK_TOKEN"),
    credentialUrl: "https://dashboard.knock.app/~/developer/api-keys",
    checks: [
      check("listUsers", { page_size: 5 }),
      check("listTenants", { page_size: 5 }),
      check("listMessages", { page_size: 5 }),
      check("listWorkflowRecipientRuns", { page_size: 5 }),
      from("listUsers", "getUser", "entries.0.id", (user_id) => ({ user_id })),
      from("listTenants", "getTenant", "entries.0.id", (id) => ({ id })),
    ],
  },
  {
    id: "lambda",
    credential: token("LAMBDA_TOKEN"),
    credentialUrl: "https://cloud.lambda.com/api-keys",
    checks: [
      check("getCurrentAccount"),
      check("listInstances", { page_size: 5 }),
      check("listInstanceTypes"),
      check("listRegions"),
      check("listFilesystems"),
      check("listSshKeys"),
    ],
  },
  {
    id: "langfuse",
    credential: basic("LANGFUSE_PUBLIC_KEY", "LANGFUSE_SECRET_KEY"),
    credentialUrl: "https://cloud.langfuse.com",
    checks: [
      check("projectsGet"),
      check("datasetsList", { limit: 5 }),
      check("datasetItemsList", { limit: 5 }),
      check("modelsList", { limit: 5 }),
      check("scoreConfigsGet", { limit: 5 }),
      check("promptsListV3", { limit: 5 }),
    ],
  },
  {
    id: "loops",
    credential: token("LOOPS_TOKEN"),
    credentialUrl: "https://app.loops.so/settings?page=api",
    checks: [
      check("apiKey"),
      check("listContactProperties"),
      check("listMailingLists"),
      check("listTransactionalEmails"),
      check("listThemes"),
      check("listCampaigns"),
    ],
  },
  {
    id: "mistral",
    credential: token("MISTRAL_TOKEN"),
    credentialUrl: "https://console.mistral.ai/api-keys",
    checks: [
      check("models.list"),
      check("files.list", { page_size: 5 }),
      check("batch.listJobs", { page_size: 5 }),
      check("conversations.list", { page_size: 5 }),
      check("libraries.list", { page_size: 5 }),
      check("agents.listPages", { page_size: 5 }),
    ],
  },
  {
    id: "modern-treasury",
    credential: basic("MODERN_TREASURY_ORG_ID", "MODERN_TREASURY_API_KEY"),
    credentialUrl: "https://app.moderntreasury.com/settings/api_keys",
    checks: [
      check("pingApi"),
      check("listCounterparties", { per_page: 5 }),
      from("listCounterparties", "getCounterparty", "0.id", (v) => ({ id: v })),
      check("listPaymentOrders", { per_page: 5 }),
      from("listPaymentOrders", "getPaymentOrder", "0.id", (v) => ({ id: v })),
      check("listInternalAccounts", { per_page: 5 }),
      check("listTransactions", { per_page: 5 }),
      check("listLedgers", { per_page: 5 }),
    ],
  },
  {
    id: "netlify",
    credential: token("NETLIFY_TOKEN"),
    credentialUrl: "https://app.netlify.com/user/applications#personal-access-tokens",
    checks: [
      check("getCurrentUser"),
      check("listSites", { per_page: 5 }),
      from("listSites", "getSite", "0.id", (v) => ({ site_id: v })),
      check("listAccountsForUser"),
      from("listAccountsForUser", "getAccount", "0.id", (v) => ({ account_id: v })),
      check("getDnsZones"),
      check("listHookTypes"),
    ],
  },
  {
    id: "pinecone",
    credential: token("PINECONE_API_KEY"),
    credentialUrl: "https://app.pinecone.io",
    checks: [
      check("listIndexes"),
      check("listCollections"),
      check("listProjectBackups", { limit: 5 }),
      check("listRestoreJobs", { limit: 5 }),
      check("listConversionJobs", { limit: 5 }),
    ],
  },
  {
    id: "pokeapi",
    credential: { kind: "none" },
    checks: [
      check("pokemonList", { limit: 5 }),
      check("berryList", { limit: 5 }),
      check("generationList", { limit: 5 }),
      check("natureList", { limit: 5 }),
      from("pokemonList", "pokemonRetrieve", "results.0.name", (id) => ({ id })),
      from("berryList", "berryRetrieve", "results.0.name", (id) => ({ id })),
    ],
  },
  {
    id: "polar",
    credential: token("POLAR_TOKEN"),
    credentialUrl: "https://polar.sh/dashboard",
    checks: [
      check("listOrganizations", { limit: 5 }),
      check("listProducts", { limit: 5 }),
      check("listSubscriptions", { limit: 5 }),
      check("listOrders", { limit: 5 }),
      check("listDiscounts", { limit: 5 }),
      check("listBenefits", { limit: 5 }),
    ],
  },
  {
    id: "render",
    credential: token("RENDER_TOKEN"),
    credentialUrl: "https://dashboard.render.com/u/settings#api-keys",
    checks: [
      check("getUser"),
      check("listOwners", { limit: 5 }),
      check("listServices", { limit: 5 }),
      check("listProjects", { limit: 5 }),
      check("listEnvGroups", { limit: 5 }),
      check("listPostgres", { limit: 5 }),
    ],
  },
  {
    id: "replicate",
    credential: token("REPLICATE_TOKEN"),
    credentialUrl: "https://replicate.com/account/api-tokens",
    checks: [
      check("accountGet"),
      check("collectionsList"),
      check("deploymentsList"),
      check("hardwareList"),
      check("modelsList"),
      check("predictionsList"),
    ],
  },
  {
    id: "resend",
    credential: token("RESEND_TOKEN"),
    credentialUrl: "https://resend.com/api-keys",
    checks: [
      check("domains.list", { limit: 5 }),
      check("emails.list", { limit: 5 }),
      check("templates.list", { limit: 5 }),
      check("broadcasts.list", { limit: 5 }),
      check("segments.list", { limit: 5 }),
      check("topics.list", { limit: 5 }),
      check("webhooks.list", { limit: 5 }),
    ],
  },
  {
    id: "retell",
    credential: token("RETELL_TOKEN"),
    credentialUrl: "https://dashboard.retellai.com/apiKey",
    checks: [
      check("getApiKeyInfo"),
      check("getConcurrency"),
      check("listVoices"),
      check("listPhoneNumbers", { limit: 5 }),
      check("listKnowledgeBases"),
      check("listConversationFlows", { limit: 5 }),
    ],
  },
  {
    id: "shortcut",
    credential: token("SHORTCUT_API_KEY"),
    credentialUrl: "https://app.shortcut.com/settings/account/api-tokens",
    checks: [
      check("getCurrentMemberInfo"),
      check("listMembers"),
      from("listMembers", "getMember", "0.id", (v) => ({ "member-public-id": v })),
      check("listProjects"),
      from("listProjects", "getProject", "0.id", (v) => ({ "project-public-id": v })),
      check("listWorkflows"),
      check("listEpics"),
      check("listGroups"),
    ],
  },
  {
    id: "square",
    credential: token("SQUARE_TOKEN"),
    credentialUrl: "https://developer.squareup.com/apps",
    checks: [
      check("listLocations"),
      check("listCustomers", { limit: 5 }),
      check("listCatalog"),
      check("listPayments", { limit: 5 }),
      check("listCustomerGroups", { limit: 5 }),
      check("catalogInfo"),
    ],
  },
  {
    id: "supabase",
    credential: token("SUPABASE_TOKEN"),
    credentialUrl: "https://supabase.com/dashboard/account/tokens",
    checks: [
      check("getProfile"),
      check("listAllOrganizations"),
      check("listAllProjects"),
      from("listAllOrganizations", "listOrganizationMembers", "0.slug", (v) => ({ slug: v })),
      from("listAllProjects", "getProject", "0.id", (v) => ({ ref: v })),
      from("listAllProjects", "listAllFunctions", "0.id", (v) => ({ ref: v })),
    ],
  },
  {
    id: "tailscale",
    credential: token("TAILSCALE_TOKEN"),
    credentialUrl: "https://login.tailscale.com/admin/settings/keys",
    checks: [
      check("listTailnetDevices", { tailnet: "-" }),
      check("listUsers", { tailnet: "-" }),
      check("listDnsNameservers", { tailnet: "-" }),
      check("getDnsPreferences", { tailnet: "-" }),
      check("getDnsConfiguration", { tailnet: "-" }),
      check("getTailnetSettings", { tailnet: "-" }),
      from("listTailnetDevices", "getDevice", "devices.0.id", (v) => ({ deviceId: v })),
    ],
  },
  {
    id: "todoist",
    credential: token("TODOIST_TOKEN"),
    credentialUrl: "https://app.todoist.com/app/settings/integrations/developer",
    checks: [
      check("userInfo"),
      check("getProjects", { limit: 5 }),
      check("getSections", { limit: 5 }),
      check("getLabels", { limit: 5 }),
      check("getTasks", { limit: 5 }),
      check("getProductivityStats"),
    ],
  },
  {
    id: "together",
    credential: token("TOGETHER_TOKEN"),
    credentialUrl: "https://api.together.ai/settings/api-keys",
    checks: [
      check("whoami"),
      check("listSupportedModels", { limit: 5 }),
      check("getV1Files"),
      check("getV1FineTunes"),
      check("getV1FineTunesModelsSupported"),
      check("getV1Batches"),
      from("getV1Batches", "getV1BatchesId", "0.id", (v) => ({ id: v })),
    ],
  },
  {
    id: "trello",
    credential: { kind: "fields", fields: { key: "TRELLO_API_KEY", token: "TRELLO_TOKEN" } },
    credentialUrl: "https://trello.com/power-ups/admin",
    checks: [
      check("members.get", { id: "me" }),
      check("members.listBoards", { id: "me" }),
      check("members.listCards", { id: "me" }),
      from("members.listBoards", "boards.get", "0.id", (v) => ({ id: v })),
      from("members.listBoards", "boards.listLists", "0.id", (v) => ({ id: v })),
      from("members.listBoards", "boards.listLabels", "0.id", (v) => ({ id: v })),
    ],
  },
  {
    id: "turso",
    credential: token("TURSO_TOKEN"),
    credentialUrl: "https://app.turso.tech",
    checks: [
      check("getCurrentUser"),
      check("listLocations"),
      check("listOrganizations"),
      check("listApiTokens"),
      from("listOrganizations", "listDatabases", "0.slug", (v) => ({ organizationSlug: v })),
      from("listOrganizations", "listGroups", "0.slug", (v) => ({ organizationSlug: v })),
    ],
  },
  {
    id: "vercel",
    credential: token("VERCEL_TOKEN"),
    credentialUrl: "https://vercel.com/account/settings/tokens",
    checks: [
      check("getAuthUser"),
      check("getTeams", { limit: 5 }),
      check("getProjects"),
      check("getDeployments", { limit: 5 }),
      check("getDomains", { limit: 5 }),
      check("listAliases", { limit: 5 }),
    ],
  },
  {
    id: "weather-gov",
    credential: { kind: "none" },
    checks: [
      check("alertsActiveCount"),
      check("alertsTypes"),
      check("glossary"),
      check("productTypes"),
      check("productsQuery", { limit: 2 }),
      check("zoneForecast", { type: "forecast", zoneId: "ILZ104" }),
    ],
  },
  {
    id: "xai",
    credential: token("XAI_TOKEN"),
    credentialUrl: "https://console.x.ai",
    checks: [
      check("me.list"),
      check("models.list"),
      check("languageModels.list"),
      check("imageGenerationModels.list"),
      check("files.list", { limit: 5 }),
      check("embeddingModels.list"),
    ],
  },
  {
    id: "petstore",
    credential: { kind: "none" },
    skip: "The shared Petstore demo is mutable by anyone and too unreliable for live checks.",
  },
  {
    id: "cloudflare/sandbox",
    credential: { kind: "none" },
    skip: "Sandbox adapters need billable compute to exercise.",
  },
  {
    id: "fly/sprites",
    credential: { kind: "none" },
    skip: "Sandbox adapters need billable compute to exercise.",
  },
  { id: "databricks", credential: { kind: "none" }, skip: "SQL warehouses bill for compute." },
  { id: "snowflake", credential: { kind: "none" }, skip: "SQL warehouses bill for compute." },
  {
    id: "datadog/telemetry",
    credential: { kind: "none" },
    skip: "The adapter only writes telemetry.",
  },
  {
    id: "deepgram",
    credential: { kind: "none" },
    skip: "The adapter only opens billable transcription sessions.",
  },
  {
    id: "dynamodb-kv",
    credential: { kind: "none" },
    skip: "Reads bill per request and need a provisioned table.",
  },
  {
    id: "s3",
    credential: { kind: "none" },
    skip: "Reads bill per request and need a provisioned bucket.",
  },
  {
    id: "sqs",
    credential: { kind: "none" },
    skip: "Receiving messages changes queue state and bills per request.",
  },
];

export const planFor = (id: string): ProviderPlan | undefined =>
  PLANS.find((plan) => plan.id === id);
export const checkId = (live: LiveCheck): string => live.id ?? live.op;

export function credentialVars(source: CredentialSource): string[] {
  switch (source.kind) {
    case "secret":
      return [source.env];
    case "fields":
      return Object.values(source.fields);
    case "refresh":
      return [source.clientId, source.clientSecret, source.refreshToken];
    case "none":
      return [];
  }
}

/** Variables a provider cannot run without. */
export const requiredVars = (plan: ProviderPlan): string[] => [
  ...credentialVars(plan.credential),
  ...Object.values(plan.hostParams ?? {}),
  ...(plan.requires ?? []),
];

/** Variables that enable individual checks or adjust the connection. */
export const optionalVars = (plan: ProviderPlan): string[] => [
  ...new Set([
    ...(plan.optionalEnv ?? []),
    ...(plan.checks ?? []).flatMap((live) => live.fixtures ?? []),
  ]),
];
