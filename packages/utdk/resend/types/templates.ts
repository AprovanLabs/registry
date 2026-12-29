import type { CreateTemplateResponseSuccess, DuplicateTemplateResponseSuccess, ListTemplatesResponseSuccess, PublishTemplateResponseSuccess, RemoveTemplateResponseSuccess, Template, TemplateVariableInput, UpdateTemplateResponseSuccess } from "./schemas.js";

export type TemplatesOperations = {
  /**
   * Retrieve a list of templates
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListTemplatesResponseSuccess>;

  /**
   * Create a template
   */
  create: (input: {
    /** The name of the template. */
    name: string;
    /** The alias of the template. */
    alias?: string;
    /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
    from?: string;
    /** Email subject. */
    subject?: string;
    /** Reply-to email addresses. */
    reply_to?: (string)[];
    /** The HTML version of the template. */
    html: string;
    /** The plain text version of the template. */
    text?: string;
    variables?: (TemplateVariableInput)[];
  }) => Promise<CreateTemplateResponseSuccess>;

  /**
   * Retrieve a single template
   */
  get: (input: {
    /** The Template ID or alias. */
    id: string;
  }) => Promise<Template>;

  /**
   * Update an existing template
   */
  update: (input: {
    /** The name of the template. */
    name?: string;
    /** The alias of the template. */
    alias?: string;
    /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
    from?: string;
    /** Email subject. */
    subject?: string;
    /** Reply-to email addresses. */
    reply_to?: (string)[];
    /** The HTML version of the template. */
    html?: string;
    /** The plain text version of the template. */
    text?: string;
    variables?: (TemplateVariableInput)[];
    /** The Template ID or alias. */
    id: string;
  }) => Promise<UpdateTemplateResponseSuccess>;

  /**
   * Remove an existing template
   */
  remove: (input: {
    /** The Template ID or alias. */
    id: string;
  }) => Promise<RemoveTemplateResponseSuccess>;

  /**
   * Publish a template
   */
  publish: (input: {
    /** The Template ID or alias. */
    id: string;
  }) => Promise<PublishTemplateResponseSuccess>;

  /**
   * Duplicate a template
   */
  duplicate: (input: {
    /** The Template ID or alias. */
    id: string;
  }) => Promise<DuplicateTemplateResponseSuccess>;
};
