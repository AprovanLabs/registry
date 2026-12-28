import type { Import, Migration, MinimalRepository, PorterAuthor, PorterLargeFile } from "./schemas.js";

export type MigrationsOperations = {
  /**
   * Lists the most recent migrations, including both exports (which can be started through the REST API) and imports (which cannot be started using the REST API).  A list of `repositories` is only returned for export migrations.
   * @see https://docs.github.com/rest/migrations/orgs#list-organization-migrations
   */
  listForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** Exclude attributes from the API response to improve performance */
    exclude?: ("repositories")[];
  }) => Promise<(Migration)[]>;

  /**
   * Initiates the generation of a migration archive.
   * @see https://docs.github.com/rest/migrations/orgs#start-an-organization-migration
   */
  startForOrg: (input: {
    /** A list of arrays indicating which repositories should be migrated. */
    repositories: (string)[];
    /** Indicates whether repositories should be locked (to prevent manipulation) while migrating data. */
    lock_repositories?: boolean;
    /** Indicates whether metadata should be excluded and only git source should be included for the migration. */
    exclude_metadata?: boolean;
    /** Indicates whether the repository git data should be excluded from the migration. */
    exclude_git_data?: boolean;
    /** Indicates whether attachments should be excluded from the migration (to reduce migration archive file size). */
    exclude_attachments?: boolean;
    /** Indicates whether releases should be excluded from the migration (to reduce migration archive file size). */
    exclude_releases?: boolean;
    /** Indicates whether projects owned by the organization or users should be excluded. from the migration. */
    exclude_owner_projects?: boolean;
    /** Indicates whether this should only include organization metadata (repositories array should be empty and will ignore other flags). */
    org_metadata_only?: boolean;
    /** Exclude related items from being returned in the response in order to improve performance of the request. */
    exclude?: ("repositories")[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<Migration>;

  /**
   * Fetches the status of a migration.  The `state` of a migration can be one of the following values:  *   `pending`, which means the migration hasn't started yet. *   `exporting`, which means the migration is in progress. *   `exported`, which means the migration finished successfully. *   `failed`, which means the migration failed.
   * @see https://docs.github.com/rest/migrations/orgs#get-an-organization-migration-status
   */
  getStatusForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the migration. */
    migration_id: number;
    /** Exclude attributes from the API response to improve performance */
    exclude?: ("repositories")[];
  }) => Promise<Migration>;

  /**
   * Fetches the URL to a migration archive.
   * @see https://docs.github.com/rest/migrations/orgs#download-an-organization-migration-archive
   */
  downloadArchiveForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the migration. */
    migration_id: number;
  }) => Promise<unknown>;

  /**
   * Deletes a previous migration archive. Migration archives are automatically deleted after seven days.
   * @see https://docs.github.com/rest/migrations/orgs#delete-an-organization-migration-archive
   */
  deleteArchiveForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the migration. */
    migration_id: number;
  }) => Promise<undefined>;

  /**
   * Unlocks a repository that was locked for migration. You should unlock each migrated repository and [delete them](https://docs.github.com/rest/repos/repos#delete-a-repository) when the migration is complete and you no longer need the source data.
   * @see https://docs.github.com/rest/migrations/orgs#unlock-an-organization-repository
   */
  unlockRepoForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the migration. */
    migration_id: number;
    /** repo_name parameter */
    repo_name: string;
  }) => Promise<undefined>;

  /**
   * List all the repositories for this organization migration.
   * @see https://docs.github.com/rest/migrations/orgs#list-repositories-in-an-organization-migration
   */
  listReposForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the migration. */
    migration_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MinimalRepository)[]>;

  /**
   * View the progress of an import.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).  **Import status**  This section includes details about the possible values of the `status` field of the Import Progress response.  An import that does not have errors will progress through these steps:  *   `detecting` - the "detection" step of the import is in progress because the request did not include a `vcs` parameter. The import is identifying the type of source control present at the URL. *   `importing` - the "raw" step of the import is in progress. This is where commit data is fetched from the original repository. The import progress response will include `commit_count` (the total number of raw commits that will be imported) and `percent` (0 - 100, the current progress through the import). *   `mapping` - the "rewrite" step of the import is in progress. This is where SVN branches are converted to Git branches, and where author updates are applied. The import progress response does not include progress information. *   `pushing` - the "push" step of the import is in progress. This is where the importer updates the repository on GitHub. The import progress response will include `push_percent`, which is the percent value reported by `git push` when it is "Writing objects". *   `complete` - the import is complete, and the repository is ready on GitHub.  If there are problems, you will see one of these in the `status` field:  *   `auth_failed` - the import requires authentication in order to connect to the original repository. To update authentication for the import, please see the [Update an import](https://docs.github.com/rest/migrations/source-imports#update-an-import) section. *   `error` - the import encountered an error. The import progress response will include the `failed_step` and an error message. Contact [GitHub Support](https://support.github.com/contact?tags=dotcom-rest-api) for more information. *   `detection_needs_auth` - the importer requires authentication for the originating repository to continue detection. To update authentication for the import, please see the [Update an import](https://docs.github.com/rest/migrations/source-imports#update-an-import) section. *   `detection_found_nothing` - the importer didn't recognize any source control at the URL. To resolve, [Cancel the import](https://docs.github.com/rest/migrations/source-imports#cancel-an-import) and [retry](https://docs.github.com/rest/migrations/source-imports#start-an-import) with the correct URL. *   `detection_found_multiple` - the importer found several projects or repositories at the provided URL. When this is the case, the Import Progress response will also include a `project_choices` field with the possible project choices as values. To update project choice, please see the [Update an import](https://docs.github.com/rest/migrations/source-imports#update-an-import) section.  **The project_choices field**  When multiple projects are found at the provided URL, the response hash will include a `project_choices` field, the value of which is an array of hashes each representing a project choice. The exact key/value pairs of the project hashes will differ depending on the version control type.  **Git LFS related fields**  This section includes details about Git LFS related fields that may be present in the Import Progress response.  *   `use_lfs` - describes whether the import has been opted in or out of using Git LFS. The value can be `opt_in`, `opt_out`, or `undecided` if no action has been taken. *   `has_large_files` - the boolean value describing whether files larger than 100MB were found during the `importing` step. *   `large_files_size` - the total size in gigabytes of files larger than 100MB found in the originating repository. *   `large_files_count` - the total number of files larger than 100MB found in the originating repository. To see a list of these files, make a "Get Large Files" request.
   * @see https://docs.github.com/rest/migrations/source-imports#get-an-import-status
   */
  getImportStatus: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Import>;

  /**
   * Start a source import to a GitHub repository using GitHub Importer. Importing into a GitHub repository with GitHub Actions enabled is not supported and will return a status `422 Unprocessable Entity` response.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#start-an-import
   */
  startImport: (input: {
    /** The URL of the originating repository. */
    vcs_url: string;
    /** The originating VCS type. Without this parameter, the import job will take additional time to detect the VCS type before beginning the import. This detection step will be reflected in the response. */
    vcs?: "subversion" | "git" | "mercurial" | "tfvc";
    /** If authentication is required, the username to provide to `vcs_url`. */
    vcs_username?: string;
    /** If authentication is required, the password to provide to `vcs_url`. */
    vcs_password?: string;
    /** For a tfvc import, the name of the project that is being imported. */
    tfvc_project?: string;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Import>;

  /**
   * An import can be updated with credentials or a project choice by passing in the appropriate parameters in this API request. If no parameters are provided, the import will be restarted.  Some servers (e.g. TFS servers) can have several projects at a single URL. In those cases the import progress will have the status `detection_found_multiple` and the Import Progress response will include a `project_choices` array. You can select the project to import by providing one of the objects in the `project_choices` array in the update request.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#update-an-import
   */
  updateImport: (input: {
    /** The username to provide to the originating repository. */
    vcs_username?: string;
    /** The password to provide to the originating repository. */
    vcs_password?: string;
    /** The type of version control system you are migrating from. */
    vcs?: "subversion" | "tfvc" | "git" | "mercurial";
    /** For a tfvc import, the name of the project that is being imported. */
    tfvc_project?: string;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Import>;

  /**
   * Stop an import for a repository.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#cancel-an-import
   */
  cancelImport: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Each type of source control system represents authors in a different way. For example, a Git commit author has a display name and an email address, but a Subversion commit author just has a username. The GitHub Importer will make the author information valid, but the author might not be correct. For example, it will change the bare Subversion username `hubot` into something like `hubot <hubot@12341234-abab-fefe-8787-fedcba987654>`.  This endpoint and the [Map a commit author](https://docs.github.com/rest/migrations/source-imports#map-a-commit-author) endpoint allow you to provide correct Git author information.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#get-commit-authors
   */
  getCommitAuthors: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** A user ID. Only return users with an ID greater than this ID. */
    since?: number;
  }) => Promise<(PorterAuthor)[]>;

  /**
   * Update an author's identity for the import. Your application can continue updating authors any time before you push new commits to the repository.  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#map-a-commit-author
   */
  mapCommitAuthor: (input: {
    /** The new Git author email. */
    email?: string;
    /** The new Git author name. */
    name?: string;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    author_id: number;
  }) => Promise<PorterAuthor>;

  /**
   * List files larger than 100MB found during the import  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#get-large-files
   */
  getLargeFiles: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<(PorterLargeFile)[]>;

  /**
   * You can import repositories from Subversion, Mercurial, and TFS that include files larger than 100MB. This ability is powered by [Git LFS](https://git-lfs.com).  You can learn more about our LFS feature and working with large files [on our help site](https://docs.github.com/repositories/working-with-files/managing-large-files).  > [!WARNING] > **Endpoint closing down notice:** Due to very low levels of usage and available alternatives, this endpoint is closing down and will no longer be available from 00:00 UTC on April 12, 2024. For more details and alternatives, see the [changelog](https://gh.io/source-imports-api-deprecation).
   * @see https://docs.github.com/rest/migrations/source-imports#update-git-lfs-preference
   */
  setLfsPreference: (input: {
    /** Whether to store large files during the import. `opt_in` means large files will be stored using Git LFS. `opt_out` means large files will be removed during the import. */
    use_lfs: "opt_in" | "opt_out";
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Import>;

  /**
   * Lists all migrations a user has started.
   * @see https://docs.github.com/rest/migrations/users#list-user-migrations
   */
  listForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(Migration)[]>;

  /**
   * Initiates the generation of a user migration archive.
   * @see https://docs.github.com/rest/migrations/users#start-a-user-migration
   */
  startForAuthenticatedUser: (input: {
    /** Lock the repositories being migrated at the start of the migration */
    lock_repositories?: boolean;
    /** Indicates whether metadata should be excluded and only git source should be included for the migration. */
    exclude_metadata?: boolean;
    /** Indicates whether the repository git data should be excluded from the migration. */
    exclude_git_data?: boolean;
    /** Do not include attachments in the migration */
    exclude_attachments?: boolean;
    /** Do not include releases in the migration */
    exclude_releases?: boolean;
    /** Indicates whether projects owned by the organization or users should be excluded. */
    exclude_owner_projects?: boolean;
    /** Indicates whether this should only include organization metadata (repositories array should be empty and will ignore other flags). */
    org_metadata_only?: boolean;
    /** Exclude attributes from the API response to improve performance */
    exclude?: ("repositories")[];
    repositories: (string)[];
  }) => Promise<Migration>;

  /**
   * Fetches a single user migration. The response includes the `state` of the migration, which can be one of the following values:  *   `pending` - the migration hasn't started yet. *   `exporting` - the migration is in progress. *   `exported` - the migration finished successfully. *   `failed` - the migration failed.  Once the migration has been `exported` you can [download the migration archive](https://docs.github.com/rest/migrations/users#download-a-user-migration-archive).
   * @see https://docs.github.com/rest/migrations/users#get-a-user-migration-status
   */
  getStatusForAuthenticatedUser: (input: {
    /** The unique identifier of the migration. */
    migration_id: number;
    exclude?: (string)[];
  }) => Promise<Migration>;

  /**
   * Fetches the URL to download the migration archive as a `tar.gz` file. Depending on the resources your repository uses, the migration archive can contain JSON files with data for these objects:  *   attachments *   bases *   commit\_comments *   issue\_comments *   issue\_events *   issues *   milestones *   organizations *   projects *   protected\_branches *   pull\_request\_reviews *   pull\_requests *   releases *   repositories *   review\_comments *   schema *   users  The archive will also contain an `attachments` directory that includes all attachment files uploaded to GitHub.com and a `repositories` directory that contains the repository's Git data.
   * @see https://docs.github.com/rest/migrations/users#download-a-user-migration-archive
   */
  getArchiveForAuthenticatedUser: (input: {
    /** The unique identifier of the migration. */
    migration_id: number;
  }) => Promise<unknown>;

  /**
   * Deletes a previous migration archive. Downloadable migration archives are automatically deleted after seven days. Migration metadata, which is returned in the [List user migrations](https://docs.github.com/rest/migrations/users#list-user-migrations) and [Get a user migration status](https://docs.github.com/rest/migrations/users#get-a-user-migration-status) endpoints, will continue to be available even after an archive is deleted.
   * @see https://docs.github.com/rest/migrations/users#delete-a-user-migration-archive
   */
  deleteArchiveForAuthenticatedUser: (input: {
    /** The unique identifier of the migration. */
    migration_id: number;
  }) => Promise<undefined>;

  /**
   * Unlocks a repository. You can lock repositories when you [start a user migration](https://docs.github.com/rest/migrations/users#start-a-user-migration). Once the migration is complete you can unlock each repository to begin using it again or [delete the repository](https://docs.github.com/rest/repos/repos#delete-a-repository) if you no longer need the source data. Returns a status of `404 Not Found` if the repository is not locked.
   * @see https://docs.github.com/rest/migrations/users#unlock-a-user-repository
   */
  unlockRepoForAuthenticatedUser: (input: {
    /** The unique identifier of the migration. */
    migration_id: number;
    /** repo_name parameter */
    repo_name: string;
  }) => Promise<undefined>;

  /**
   * Lists all the repositories for this user migration.
   * @see https://docs.github.com/rest/migrations/users#list-repositories-for-a-user-migration
   */
  listReposForAuthenticatedUser: (input: {
    /** The unique identifier of the migration. */
    migration_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MinimalRepository)[]>;
};
