export type MarkdownOperations = {
  /**
   * Depending on what is rendered in the Markdown, you may need to provide additional token scopes for labels, such as `issues:read` or `pull_requests:read`.
   * @see https://docs.github.com/rest/markdown/markdown#render-a-markdown-document
   */
  render: (input: {
    /** The Markdown text to render in HTML. */
    text: string;
    /** The rendering mode. */
    mode?: "markdown" | "gfm";
    /** The repository context to use when creating references in `gfm` mode.  For example, setting `context` to `octo-org/octo-repo` will change the text `#42` into an HTML link to issue 42 in the `octo-org/octo-repo` repository. */
    context?: string;
  }) => Promise<string>;

  /**
   * You must send Markdown as plain text (using a `Content-Type` header of `text/plain` or `text/x-markdown`) to this endpoint, rather than using JSON format. In raw mode, [GitHub Flavored Markdown](https://github.github.com/gfm/) is not supported and Markdown will be rendered in plain format like a README.md file. Markdown content must be 400 KB or less.
   * @see https://docs.github.com/rest/markdown/markdown#render-a-markdown-document-in-raw-mode
   */
  renderRaw: (input: {
    body?: string;
  }) => Promise<string>;
};
