import type { FullRepository, GlobalAdvisory, RepositoryAdvisory, SecurityAdvisoryCreditTypes, SecurityAdvisoryEcosystems } from "./schemas.js";

export type SecurityAdvisoriesOperations = {
  /**
   * Lists all global security advisories that match the specified parameters. If no other parameters are defined, the request will return only GitHub-reviewed advisories that are not malware.  By default, all responses will exclude advisories for malware, because malware are not standard vulnerabilities. To list advisories for malware, you must include the `type` parameter in your request, with the value `malware`. For more information about the different types of security advisories, see "[About the GitHub Advisory database](https://docs.github.com/code-security/security-advisories/global-security-advisories/about-the-github-advisory-database#about-types-of-security-advisories)."
   * @see https://docs.github.com/rest/security-advisories/global-advisories#list-global-security-advisories
   */
  listGlobalAdvisories: (input: {
    /** If specified, only advisories with this GHSA (GitHub Security Advisory) identifier will be returned. */
    ghsa_id?: string;
    /** If specified, only advisories of this type will be returned. By default, a request with no other parameters defined will only return reviewed advisories that are not malware. */
    type?: "reviewed" | "malware" | "unreviewed";
    /** If specified, only advisories with this CVE (Common Vulnerabilities and Exposures) identifier will be returned. */
    cve_id?: string;
    ecosystem?: SecurityAdvisoryEcosystems;
    /** If specified, only advisories with these severities will be returned. */
    severity?: "unknown" | "low" | "medium" | "high" | "critical";
    /** If specified, only advisories with these Common Weakness Enumerations (CWEs) will be returned.  Example: `cwes=79,284,22` or `cwes[]=79&cwes[]=284&cwes[]=22` */
    cwes?: string | (string)[];
    /** Whether to only return advisories that have been withdrawn. */
    is_withdrawn?: boolean;
    /** If specified, only return advisories that affect any of `package` or `package@version`. A maximum of 1000 packages can be specified. If the query parameter causes the URL to exceed the maximum URL length supported by your client, you must specify fewer packages.  Example: `affects=package1,package2@1.0.0,package3@2.0.0` or `affects[]=package1&affects[]=package2@1.0.0` */
    affects?: string | (string)[];
    /** If specified, only return advisories that were published on a date or date range.  For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)." */
    published?: string;
    /** If specified, only return advisories that were updated on a date or date range.  For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)." */
    updated?: string;
    /** If specified, only show advisories that were updated or published on a date or date range.  For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)." */
    modified?: string;
    /** If specified, only return advisories that have an EPSS percentage score that matches the provided value. The EPSS percentage represents the likelihood of a CVE being exploited. */
    epss_percentage?: string;
    /** If specified, only return advisories that have an EPSS percentile score that matches the provided value. The EPSS percentile represents the relative rank of the CVE's likelihood of being exploited compared to other CVEs. */
    epss_percentile?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** The direction to sort the results by. */
    direction?: "asc" | "desc";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The property to sort the results by. */
    sort?: "updated" | "published" | "epss_percentage" | "epss_percentile";
  }) => Promise<(GlobalAdvisory)[]>;

  /**
   * Gets a global security advisory using its GitHub Security Advisory (GHSA) identifier.
   * @see https://docs.github.com/rest/security-advisories/global-advisories#get-a-global-security-advisory
   */
  getGlobalAdvisory: (input: {
    /** The GHSA (GitHub Security Advisory) identifier of the advisory. */
    ghsa_id: string;
  }) => Promise<GlobalAdvisory>;

  /**
   * Lists repository security advisories for an organization.  The authenticated user must be an owner or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:write` scope to use this endpoint.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#list-repository-security-advisories-for-an-organization
   */
  listOrgRepositoryAdvisories: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The direction to sort the results by. */
    direction?: "asc" | "desc";
    /** The property to sort the results by. */
    sort?: "created" | "updated" | "published";
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** Filter by the state of the repository advisories. Only advisories of this state will be returned. */
    state?: "triage" | "draft" | "published" | "closed";
  }) => Promise<(RepositoryAdvisory)[]>;

  /**
   * Lists security advisories in a repository.  The authenticated user can access unpublished security advisories from a repository if they are a security manager or administrator of that repository, or if they are a collaborator on any security advisory.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:read` scope to to get a published security advisory in a private repository, or any unpublished security advisory that the authenticated user has access to.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#list-repository-security-advisories
   */
  listRepositoryAdvisories: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The direction to sort the results by. */
    direction?: "asc" | "desc";
    /** The property to sort the results by. */
    sort?: "created" | "updated" | "published";
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** Filter by state of the repository advisories. Only advisories of this state will be returned. */
    state?: "triage" | "draft" | "published" | "closed";
  }) => Promise<(RepositoryAdvisory)[]>;

  /**
   * Creates a new repository security advisory.  In order to create a draft repository security advisory, the authenticated user must be a security manager or administrator of that repository.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:write` scope to use this endpoint.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#create-a-repository-security-advisory
   */
  createRepositoryAdvisory: (input: {
    /** A short summary of the advisory. */
    summary: string;
    /** A detailed description of what the advisory impacts. */
    description: string;
    /** The Common Vulnerabilities and Exposures (CVE) ID. */
    cve_id?: string | null;
    /** A product affected by the vulnerability detailed in a repository security advisory. */
    vulnerabilities: ({ package: { ecosystem: SecurityAdvisoryEcosystems; name?: string | null }; vulnerable_version_range?: string | null; patched_versions?: string | null; vulnerable_functions?: (string)[] | null })[];
    /** A list of Common Weakness Enumeration (CWE) IDs. */
    cwe_ids?: (string)[] | null;
    /** A list of users receiving credit for their participation in the security advisory. */
    credits?: ({ login: string; type: SecurityAdvisoryCreditTypes })[] | null;
    /** The severity of the advisory. You must choose between setting this field or `cvss_vector_string`. */
    severity?: "critical" | "high" | "medium" | "low" | null;
    /** The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`. */
    cvss_vector_string?: string | null;
    /** Whether to create a temporary private fork of the repository to collaborate on a fix. */
    start_private_fork?: boolean;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<RepositoryAdvisory>;

  /**
   * Report a security vulnerability to the maintainers of the repository. See "[Privately reporting a security vulnerability](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)" for more information about private vulnerability reporting.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#privately-report-a-security-vulnerability
   */
  createPrivateVulnerabilityReport: (input: {
    /** A short summary of the advisory. */
    summary: string;
    /** A detailed description of what the advisory impacts. */
    description: string;
    /** An array of products affected by the vulnerability detailed in a repository security advisory. */
    vulnerabilities?: ({ package: { ecosystem: SecurityAdvisoryEcosystems; name?: string | null }; vulnerable_version_range?: string | null; patched_versions?: string | null; vulnerable_functions?: (string)[] | null })[] | null;
    /** A list of Common Weakness Enumeration (CWE) IDs. */
    cwe_ids?: (string)[] | null;
    /** The severity of the advisory. You must choose between setting this field or `cvss_vector_string`. */
    severity?: "critical" | "high" | "medium" | "low" | null;
    /** The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`. */
    cvss_vector_string?: string | null;
    /** Whether to create a temporary private fork of the repository to collaborate on a fix. */
    start_private_fork?: boolean;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<RepositoryAdvisory>;

  /**
   * Get a repository security advisory using its GitHub Security Advisory (GHSA) identifier.  Anyone can access any published security advisory on a public repository.  The authenticated user can access an unpublished security advisory from a repository if they are a security manager or administrator of that repository, or if they are a collaborator on the security advisory.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:read` scope to to get a published security advisory in a private repository, or any unpublished security advisory that the authenticated user has access to.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#get-a-repository-security-advisory
   */
  getRepositoryAdvisory: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The GHSA (GitHub Security Advisory) identifier of the advisory. */
    ghsa_id: string;
  }) => Promise<RepositoryAdvisory>;

  /**
   * Update a repository security advisory using its GitHub Security Advisory (GHSA) identifier.  In order to update any security advisory, the authenticated user must be a security manager or administrator of that repository, or a collaborator on the repository security advisory.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:write` scope to use this endpoint.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#update-a-repository-security-advisory
   */
  updateRepositoryAdvisory: (input: {
    /** A short summary of the advisory. */
    summary?: string;
    /** A detailed description of what the advisory impacts. */
    description?: string;
    /** The Common Vulnerabilities and Exposures (CVE) ID. */
    cve_id?: string | null;
    /** A product affected by the vulnerability detailed in a repository security advisory. */
    vulnerabilities?: ({ package: { ecosystem: SecurityAdvisoryEcosystems; name?: string | null }; vulnerable_version_range?: string | null; patched_versions?: string | null; vulnerable_functions?: (string)[] | null })[];
    /** A list of Common Weakness Enumeration (CWE) IDs. */
    cwe_ids?: (string)[] | null;
    /** A list of users receiving credit for their participation in the security advisory. */
    credits?: ({ login: string; type: SecurityAdvisoryCreditTypes })[] | null;
    /** The severity of the advisory. You must choose between setting this field or `cvss_vector_string`. */
    severity?: "critical" | "high" | "medium" | "low" | null;
    /** The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`. */
    cvss_vector_string?: string | null;
    /** The state of the advisory. */
    state?: "published" | "closed" | "draft";
    /** A list of usernames who have been granted write access to the advisory. */
    collaborating_users?: (string)[] | null;
    /** A list of team slugs which have been granted write access to the advisory. */
    collaborating_teams?: (string)[] | null;
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The GHSA (GitHub Security Advisory) identifier of the advisory. */
    ghsa_id: string;
  }) => Promise<RepositoryAdvisory>;

  /**
   * If you want a CVE identification number for the security vulnerability in your project, and don't already have one, you can request a CVE identification number from GitHub. For more information see "[Requesting a CVE identification number](https://docs.github.com/code-security/security-advisories/repository-security-advisories/publishing-a-repository-security-advisory#requesting-a-cve-identification-number-optional)."  You may request a CVE for public repositories, but cannot do so for private repositories.  In order to request a CVE for a repository security advisory, the authenticated user must be a security manager or administrator of that repository.  OAuth app tokens and personal access tokens (classic) need the `repo` or `repository_advisories:write` scope to use this endpoint.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#request-a-cve-for-a-repository-security-advisory
   */
  createRepositoryAdvisoryCveRequest: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The GHSA (GitHub Security Advisory) identifier of the advisory. */
    ghsa_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Create a temporary private fork to collaborate on fixing a security vulnerability in your repository.  > [!NOTE] > Forking a repository happens asynchronously. You may have to wait up to 5 minutes before you can access the fork.
   * @see https://docs.github.com/rest/security-advisories/repository-advisories#create-a-temporary-private-fork
   */
  createFork: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    /** The GHSA (GitHub Security Advisory) identifier of the advisory. */
    ghsa_id: string;
  }) => Promise<FullRepository>;
};
