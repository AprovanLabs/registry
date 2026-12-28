import type { ApiOverview, Root } from "./schemas.js";

export type MetaOperations = {
  /**
   * Get Hypermedia links to resources accessible in GitHub's REST API
   * @see https://docs.github.com/rest/meta/meta#github-api-root
   */
  root: () => Promise<Root>;

  /**
   * Returns meta information about GitHub, including a list of GitHub's IP addresses. For more information, see "[About GitHub's IP addresses](https://docs.github.com/articles/about-github-s-ip-addresses/)."  The API's response also includes a list of GitHub's domain names.  The values shown in the documentation's response are example values. You must always query the API directly to get the latest values.  > [!NOTE] > This endpoint returns both IPv4 and IPv6 addresses. However, not all features support IPv6. You should refer to the specific documentation for each feature to determine if IPv6 is supported.
   * @see https://docs.github.com/rest/meta/meta#get-apiname-meta-information
   */
  get: () => Promise<ApiOverview>;

  /**
   * Get the octocat as ASCII art
   * @see https://docs.github.com/rest/meta/meta#get-octocat
   */
  getOctocat: (input: {
    /** The words to show in Octocat's speech bubble */
    s?: string;
  }) => Promise<string>;

  /**
   * Get all supported GitHub API versions.
   * @see https://docs.github.com/rest/meta/meta#get-all-api-versions
   */
  getAllVersions: () => Promise<(string)[]>;

  /**
   * Get a random sentence from the Zen of GitHub
   * @see https://docs.github.com/rest/meta/meta#get-the-zen-of-github
   */
  getZen: () => Promise<string>;
};
