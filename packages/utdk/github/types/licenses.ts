import type { CodeScanningRef, License, LicenseContent, LicenseSimple } from "./schemas.js";

export type LicensesOperations = {
  /**
   * Lists the most commonly used licenses on GitHub. For more information, see "[Licensing a repository ](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)."
   * @see https://docs.github.com/rest/licenses/licenses#get-all-commonly-used-licenses
   */
  getAllCommonlyUsed: (input: {
    featured?: boolean;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(LicenseSimple)[]>;

  /**
   * Gets information about a specific license. For more information, see "[Licensing a repository ](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)."
   * @see https://docs.github.com/rest/licenses/licenses#get-a-license
   */
  get: (input: {
    license: string;
  }) => Promise<License>;

  /**
   * This method returns the contents of the repository's license file, if one is detected.  This endpoint supports the following custom media types. For more information, see "[Media types](https://docs.github.com/rest/using-the-rest-api/getting-started-with-the-rest-api#media-types)."  - **`application/vnd.github.raw+json`**: Returns the raw contents of the license. - **`application/vnd.github.html+json`**: Returns the license contents in HTML. Markup languages are rendered to HTML using GitHub's open-source [Markup library](https://github.com/github/markup).
   * @see https://docs.github.com/rest/licenses/licenses#get-the-license-for-a-repository
   */
  getForRepo: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
    ref?: CodeScanningRef;
  }) => Promise<LicenseContent>;
};
