import type { GitignoreTemplate } from "./schemas.js";

export type GitignoreOperations = {
  /**
   * List all templates available to pass as an option when [creating a repository](https://docs.github.com/rest/repos/repos#create-a-repository-for-the-authenticated-user).
   * @see https://docs.github.com/rest/gitignore/gitignore#get-all-gitignore-templates
   */
  getAllTemplates: () => Promise<(string)[]>;

  /**
   * Get the content of a gitignore template.  This endpoint supports the following custom media types. For more information, see "[Media types](https://docs.github.com/rest/using-the-rest-api/getting-started-with-the-rest-api#media-types)."  - **`application/vnd.github.raw+json`**: Returns the raw .gitignore contents.
   * @see https://docs.github.com/rest/gitignore/gitignore#get-a-gitignore-template
   */
  getTemplate: (input: {
    name: string;
  }) => Promise<GitignoreTemplate>;
};
