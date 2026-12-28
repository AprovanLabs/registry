export type EmojisOperations = {
  /**
   * Lists all the emojis available to use on GitHub.
   * @see https://docs.github.com/rest/emojis/emojis#get-emojis
   */
  get: () => Promise<{ [key: string]: string | undefined }>;
};
