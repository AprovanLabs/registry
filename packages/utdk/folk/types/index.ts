import type { BatchRecordError, CampaignPersonalizedMessageInput, CampaignSenderInput, CampaignStepInput, CampaignVariable, CmpCampaign, Company, CreateViewInput, CurrentUser, Deal, Group, GroupCustomField, GroupMember, Interaction, LoggedInteraction, MessageSender, MsgMessage, Note, Person, TskTask, User, View, Webhook, WebhookWithSigningSecret } from "./schemas.js";

export type FolkClient = {
  /**
   * Retrieve a list of people in the workspace.
   */
  listPeople: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (Person)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new person in the workspace.
   */
  createPerson: (input: {
    /** The first name of the person. */
    firstName?: string;
    /** The last name of the person. */
    lastName?: string;
    /** The full name of the person. */
    fullName?: string;
    /** A short description of the person. */
    description?: string;
    /** The birthday of the person, in ISO format. Deleted with null or empty string. */
    birthday?: string | "" | null;
    /** The gender of the person. Authorized values are "Female", "Male", "Unknown", "Other" or null to delete it. */
    gender?: "Male" | "Female" | "Unknown" | "Other" | null;
    /** The job title of the person. */
    jobTitle?: string;
    /** The groups to add the person to. You must provide group ids. */
    groups?: ({ id: string })[];
    /** The companies associated with the person. You can either provide a name or an id. If you provide a name, the company will be created if it does not already exist. The first company in the list will be the person's primary company. */
    companies?: ({ name: string } | { id: string })[];
    /** A list of addresses associated with the person. The first address in the list will be the person's primary address. */
    addresses?: (string)[];
    /** A list of email addresses associated with the person. The first email address in the list will be the person's primary email address. */
    emails?: (string)[];
    /** A list of phone numbers associated with the person. The first phone number in the list will be the person's primary phone number. */
    phones?: (string)[];
    /** A list of URLs associated with the person. The first URL in the list will be the person's primary URL. */
    urls?: (string)[];
    /** The custom field values associated with the person, grouped by group ids. The format is the following: ```json {   "<groupId>": {     "<customFieldName>": "<customFieldValue>"   } } ```  The group ids passed must also be provided in the `groups` field, otherwise a validation error will be thrown.  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `contactField`: array of objects with `id` property, eg: `[{"id": "per_20228901-ce2b-418c-a267-671823107d8c"}]` - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]` - `objectField`: array of objects with `id` property, eg: `[{"id": "obj_2f62707c-52c0-421a-a11f-68e1ce9610f4"}]`  Passing a `null` value or an empty array will unset the custom field value.  */
    customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined };
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Person; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing person in the workspace.
   */
  getPerson: (input: {
    /** The ID of the person to retrieve. */
    personId: string;
  }) => Promise<{ data: Person; deprecations?: (string)[] }>;

  /**
   * Update an existing person in the workspace.
   */
  updatePerson: (input: {
    /** The first name of the person. */
    firstName?: string;
    /** The last name of the person. */
    lastName?: string;
    /** The full name of the person. */
    fullName?: string;
    /** A short description of the person. */
    description?: string;
    /** The birthday of the person, in ISO format. Deleted with null or empty string. */
    birthday?: string | "" | null;
    /** The gender of the person. Authorized values are "Female", "Male", "Unknown", "Other" or null to delete it. */
    gender?: "Male" | "Female" | "Unknown" | "Other" | null;
    /** The job title of the person. */
    jobTitle?: string;
    /** The groups the person must be in after the update, replacing its current groups: a group you can access that is not listed is removed, with the custom field values of the person in it. Groups you can't access are never removed. Leave it out to keep the current groups. You must provide group ids. */
    groups?: ({ id: string })[];
    /** The companies associated with the person. You can either provide a name or an id. If you provide a name, the company will be created if it does not already exist. The first company in the list will be the person's primary company. */
    companies?: ({ name: string } | { id: string })[];
    /** A list of addresses associated with the person. The first address in the list will be the person's primary address. */
    addresses?: (string)[];
    /** A list of email addresses associated with the person. The first email address in the list will be the person's primary email address. */
    emails?: (string)[];
    /** A list of phone numbers associated with the person. The first phone number in the list will be the person's primary phone number. */
    phones?: (string)[];
    /** A list of URLs associated with the person. The first URL in the list will be the person's primary URL. */
    urls?: (string)[];
    /** The custom field values associated with the person, grouped by group ids. The format is the following: ```json {   "<groupId>": {     "<customFieldName>": "<customFieldValue>"   } } ```  The group ids passed must also be provided in the `groups` field, otherwise a validation error will be thrown.  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `contactField`: array of objects with `id` property, eg: `[{"id": "per_20228901-ce2b-418c-a267-671823107d8c"}]` - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]` - `objectField`: array of objects with `id` property, eg: `[{"id": "obj_2f62707c-52c0-421a-a11f-68e1ce9610f4"}]`  Passing a `null` value or an empty array will unset the custom field value.  */
    customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined };
    /** The ID of the person to update. */
    personId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Person; deprecations?: (string)[] }>;

  /**
   * Delete an existing person in the workspace.
   */
  deletePerson: (input: {
    /** The ID of the person to delete. */
    personId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Create up to 100 new people in the workspace. Each record is created on its own: one that fails does not prevent the others from being created.
   */
  batchCreatePeople: (input: {
    records: ({ firstName?: string; lastName?: string; fullName?: string; description?: string; birthday?: string | "" | null; gender?: "Male" | "Female" | "Unknown" | "Other" | null; jobTitle?: string; groups?: ({ id: string })[]; companies?: ({ name: string } | { id: string })[]; addresses?: (string)[]; emails?: (string)[]; phones?: (string)[]; urls?: (string)[]; customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Person; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Update up to 100 existing people in the workspace, each with the fields `PATCH /v1/people/{personId}` accepts. Each record is updated on its own: one that fails does not prevent the others from being updated.  Fields with a list of values (`groups`, `companies`, `addresses`, `emails`, `phones`, `urls`) will **replace the old values**. This means that you must provide the entire list of values for that field, not just the values you want to add.  **`groups` replaces the groups of the person, and removing a group deletes data.** A group you can access that is missing from `groups` is removed from the person, together with the person's custom field values in that group. This is the opposite of `POST /v1/people/batch/create`, where `groups` only adds: the same payload adds groups when it creates a person and removes groups when it updates one. Leave `groups` out to keep the person's groups unchanged. Each result lists the groups it removed in `removedGroups`.  The records of one person, by its ID or by the ID of a person merged into it, are merged into one update, in request order: the last value given for a field wins, and `customFieldValues` are merged group by group, the last value given for a custom field winning. The merged update is validated as a whole: if it is invalid, every record of that person fails with that error. Each of those records gets its own result, with the person as finally updated.
   */
  batchUpdatePeople: (input: {
    records: ({ id: string; firstName?: string; lastName?: string; fullName?: string; description?: string; birthday?: string | "" | null; gender?: "Male" | "Female" | "Unknown" | "Other" | null; jobTitle?: string; groups?: ({ id: string })[]; companies?: ({ name: string } | { id: string })[]; addresses?: (string)[]; emails?: (string)[]; phones?: (string)[]; urls?: (string)[]; customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Person; removedGroups: ({ id: string })[]; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Delete up to 100 existing people in the workspace. Each record is deleted on its own: one that fails does not prevent the others from being deleted.
   */
  batchDeletePeople: (input: {
    records: ({ id: string })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: { id: string }; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Search for people in the workspace.
   */
  internalSearchPeople: (input: {
    combinator?: "and" | "or";
    filter?: { [key: string]: unknown };
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (Person)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Retrieve a list of companies in the workspace.
   */
  listCompanies: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (Company)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new company in the workspace.
   */
  createCompany: (input: {
    /** The name of the company. */
    name?: string;
    /** A short description of the company. */
    description?: string;
    fundingRaised?: number | string | null;
    /** The date of the last funding round for the company, in YYYY-MM-DD format. */
    lastFundingDate?: string | null;
    /** The industry the company operates in. */
    industry?: string | null;
    foundationYear?: string | number | null;
    /** The employee range of the company. */
    employeeRange?: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001-5000" | "5001-10000" | "10000+" | null;
    /** The groups to add the company to. You must provide group ids. */
    groups?: ({ id: string })[];
    /** A list of addresses associated with the company. The first address in the list will be the company's primary address. */
    addresses?: (string)[];
    /** A list of email addresses associated with the company. The first email address in the list will be the company's primary email address. */
    emails?: (string)[];
    /** A list of phone numbers associated with the company. The first phone number in the list will be the company's primary phone number. */
    phones?: (string)[];
    /** A list of URLs associated with the company. The first URL in the list will be the company's primary URL. */
    urls?: (string)[];
    /** The custom field values associated with the company, grouped by group ids. The format is the following: ```json {   "<groupId>": {     "<customFieldName>": "<customFieldValue>"   } } ```  The group ids passed must also be provided in the `groups` field, otherwise a validation error will be thrown.  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `contactField`: array of objects with `id` property, eg: `[{"id": "per_20228901-ce2b-418c-a267-671823107d8c"}]` - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]` - `objectField`: array of objects with `id` property, eg: `[{"id": "obj_2f62707c-52c0-421a-a11f-68e1ce9610f4"}]`  Passing a `null` value or an empty array will unset the custom field value.  */
    customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined };
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Company; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing company in the workspace.
   */
  getCompany: (input: {
    /** The ID of the company to retrieve. */
    companyId: string;
  }) => Promise<{ data: Company; deprecations?: (string)[] }>;

  /**
   * Update an existing company in the workspace.
   */
  updateCompany: (input: {
    /** The name of the company. */
    name?: string;
    /** A short description of the company. */
    description?: string;
    fundingRaised?: number | string | null;
    /** The date of the last funding round for the company, in YYYY-MM-DD format. */
    lastFundingDate?: string | null;
    /** The industry the company operates in. */
    industry?: string | null;
    foundationYear?: string | number | null;
    /** The employee range of the company. */
    employeeRange?: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001-5000" | "5001-10000" | "10000+" | null;
    /** The groups the company must be in after the update, replacing its current groups: a group you can access that is not listed is removed, with the custom field values of the company in it. Groups you can't access are never removed. Leave it out to keep the current groups. You must provide group ids. */
    groups?: ({ id: string })[];
    /** A list of addresses associated with the company. The first address in the list will be the company's primary address. */
    addresses?: (string)[];
    /** A list of email addresses associated with the company. The first email address in the list will be the company's primary email address. */
    emails?: (string)[];
    /** A list of phone numbers associated with the company. The first phone number in the list will be the company's primary phone number. */
    phones?: (string)[];
    /** A list of URLs associated with the company. The first URL in the list will be the company's primary URL. */
    urls?: (string)[];
    /** The custom field values associated with the company, grouped by group ids. The format is the following: ```json {   "<groupId>": {     "<customFieldName>": "<customFieldValue>"   } } ```  The group ids passed must also be provided in the `groups` field, otherwise a validation error will be thrown.  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `contactField`: array of objects with `id` property, eg: `[{"id": "per_20228901-ce2b-418c-a267-671823107d8c"}]` - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]` - `objectField`: array of objects with `id` property, eg: `[{"id": "obj_2f62707c-52c0-421a-a11f-68e1ce9610f4"}]`  Passing a `null` value or an empty array will unset the custom field value.  */
    customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined };
    /** The ID of the company to update. */
    companyId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Company; deprecations?: (string)[] }>;

  /**
   * Delete an existing company in the workspace.
   */
  deleteCompany: (input: {
    /** The ID of the company to delete. */
    companyId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Create up to 100 companies in the workspace. A record naming an existing company updates that company, as `POST /v1/companies` does, and its result says so. Each record is processed on its own: one that fails does not prevent the others from being created.
   */
  batchCreateCompanies: (input: {
    records: ({ name?: string; description?: string; fundingRaised?: number | string | null; lastFundingDate?: string | null; industry?: string | null; foundationYear?: string | number | null; employeeRange?: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001-5000" | "5001-10000" | "10000+" | null; groups?: ({ id: string })[]; addresses?: (string)[]; emails?: (string)[]; phones?: (string)[]; urls?: (string)[]; customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Company; operation: "created" | "updated"; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Update up to 100 existing companies in the workspace, each with the fields `PATCH /v1/companies/{companyId}` accepts. Each record is updated on its own: one that fails does not prevent the others from being updated.  Fields with a list of values (`groups`, `addresses`, `emails`, `phones`, `urls`) will **replace the old values**. This means that you must provide the entire list of values for that field, not just the values you want to add.  **`groups` replaces the groups of the company, and removing a group deletes data.** A group you can access that is missing from `groups` is removed from the company, together with the company's custom field values in that group. This is the opposite of `POST /v1/companies/batch/create`, where `groups` only adds. Leave `groups` out to keep the company's groups unchanged. Each result lists the groups it removed in `removedGroups`.  **A name must stay unique.** A record renaming a company to the name of another company fails, as in `PATCH /v1/companies/{companyId}`, and so do all the records renaming different companies to the same name, whatever their order. A company that another record of the batch renames still holds its name when the batch is checked.  The records of one company, by its ID or by the ID of a company merged into it, are merged into one update, in request order: the last value given for a field wins, and `customFieldValues` are merged group by group, the last value given for a custom field winning. The merged update is validated as a whole: if it is invalid, every record of that company fails with that error. Each of those records gets its own result, with the company as finally updated.
   */
  batchUpdateCompanies: (input: {
    records: ({ id: string; name?: string; description?: string; fundingRaised?: number | string | null; lastFundingDate?: string | null; industry?: string | null; foundationYear?: string | number | null; employeeRange?: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001-5000" | "5001-10000" | "10000+" | null; groups?: ({ id: string })[]; addresses?: (string)[]; emails?: (string)[]; phones?: (string)[]; urls?: (string)[]; customFieldValues?: { [key: string]: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } | undefined } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Company; removedGroups: ({ id: string })[]; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Delete up to 100 existing companies in the workspace. Each record is deleted on its own: one that fails does not prevent the others from being deleted.
   */
  batchDeleteCompanies: (input: {
    records: ({ id: string })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: { id: string }; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Search for companies in the workspace.
   */
  internalSearchCompanies: (input: {
    combinator?: "and" | "or";
    filter?: { [key: string]: unknown };
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (Company)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Retrieve the credits used and available for each metered feature of the workspace in the current period. Credits reset at the end of the period. Needs the contributor role or above in the workspace.
   */
  getCredits: () => Promise<{ data: { items: ({ feature: "person_enrichment" | "company_research" | "ai_fields" | "workflow_executions" | "messages"; scope: "workspace" | "user"; used: number; limit: number | null; periodStart: string; periodEnd: string })[] }; deprecations?: (string)[] }>;

  /**
   * Returns a list of the group members. For a public group, all workspace members are members of the group.
   */
  listGroupMembers: (input: {
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (GroupMember)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Adds a member to a group.
   */
  addGroupMember: (input: {
    id: string;
    role: "admin" | "contributor" | "reader";
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: GroupMember; deprecations?: (string)[] }>;

  /**
   * Updates a group member's role.
   */
  updateGroupMember: (input: {
    role: "admin" | "contributor" | "reader";
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The identifier of the group member. You can retrieve a list of network members using the `GET /v1/users` endpoint. */
    userId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: GroupMember; deprecations?: (string)[] }>;

  /**
   * Removes a member from a group.
   */
  removeGroupMember: (input: {
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The identifier of the group member. You can retrieve a list of network members using the `GET /v1/users` endpoint. */
    userId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Returns a list of group custom fields for an entity type.
   */
  listGroupCustomFields: (input: {
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name */
    entityType: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (GroupCustomField)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Creates a new group custom field for an entity type. An object type can't have `contactField` or `objectField` custom fields. Creating an object type (an `objectField` on `person` or `company`) also creates a `Status` single-select field on it, with the options `Lead`, `Qualified`, `Proposal sent`, `Closed-won` and `Closed-lost`: its Pipeline view is grouped by it. `person` and `company` are reserved names: an object type can't be named after them, whatever the case.
   */
  createGroupCustomField: (input: {
    body: { type: "textField"; name: string } | { type: "dateField"; name: string } | { type: "userField"; name: string } | { type: "contactField"; name: string } | { type: "objectField"; name: string } | { type: "singleSelect"; name: string; options?: ({ label: string; color: "#5738ff" | "#20cea9" | "#f54e50" | "#f2b934" | "#879aab" | "#de4a96" | "#4a90e2" | "#f5a623" })[] } | { type: "multipleSelect"; name: string; options?: ({ label: string; color: "#5738ff" | "#20cea9" | "#f54e50" | "#f2b934" | "#879aab" | "#de4a96" | "#4a90e2" | "#f5a623" })[] } | { type: "numericField"; name: string; config?: { decimals?: number; format: "currency"; currency: string } | { decimals?: number; format: "none" } | { decimals?: number; format: "default" } | { decimals?: number; format: "number" } | { decimals?: number; format: "percent" } };
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name. */
    entityType: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: GroupCustomField; deprecations?: (string)[] }>;

  /**
   * Returns a detailed group custom field for an entity type.
   */
  getGroupCustomField: (input: {
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name. */
    entityType: string;
    /** The custom field name to retrieve. */
    customFieldName: string;
  }) => Promise<{ data: GroupCustomField; deprecations?: (string)[] }>;

  /**
   * Updates a group custom field for an entity type. Renaming an `objectField` custom field renames the object type: `person` and `company` are reserved names, an object type can't be renamed after them, whatever the case.
   */
  updateGroupCustomField: (input: {
    name?: string;
    config?: { decimals?: number; format: "currency"; currency: string } | { decimals?: number; format: "none" } | { decimals?: number; format: "default" } | { decimals?: number; format: "number" } | { decimals?: number; format: "percent" };
    /** Array of options to add if no duplicated a found. */
    addOptions?: ({ label: string; color: "#5738ff" | "#20cea9" | "#f54e50" | "#f2b934" | "#879aab" | "#de4a96" | "#4a90e2" | "#f5a623" })[];
    /** Array of option IDs to remove. All data associated to contacts will be removed. */
    removeOptions?: (string)[];
    /** Array of options to update based on their ID. */
    updateOptions?: ({ id: string; label?: string; color?: "#5738ff" | "#20cea9" | "#f54e50" | "#f2b934" | "#879aab" | "#de4a96" | "#4a90e2" | "#f5a623" })[];
    /** The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint. */
    groupId: string;
    /** The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name. */
    entityType: string;
    /** The custom field name to update. */
    customFieldName: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { item: GroupCustomField; nextLink: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a list of objects of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  listDeals: (input: {
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (Deal)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new object of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  createDeal: (input: {
    /** The name of the object. */
    name?: string;
    /** The companies associated with the object. Unknown companies, and companies not in the group of the object, are ignored. */
    companies?: ({ id: string })[];
    /** The people associated with the object. Unknown people, and people not in the group of the object, are ignored. */
    people?: ({ id: string })[];
    /** The custom field values of the object, for the custom fields defined on its object type in the group. The format is the following: ```json {   "<customFieldName>": "<customFieldValue>" } ```  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]`  Passing a `null` value or an empty array will unset the custom field value. */
    customFieldValues?: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined };
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Deal; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing object of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  getDeal: (input: {
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** The ID of the object to retrieve. */
    objectId: string;
  }) => Promise<{ data: Deal; deprecations?: (string)[] }>;

  /**
   * Update an existing object of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  updateDeal: (input: {
    /** The name of the object. */
    name?: string;
    /** The companies associated with the object. Unknown companies, and companies not in the group of the object, are ignored. */
    companies?: ({ id: string })[];
    /** The people associated with the object. Unknown people, and people not in the group of the object, are ignored. */
    people?: ({ id: string })[];
    /** The custom field values of the object, for the custom fields defined on its object type in the group. The format is the following: ```json {   "<customFieldName>": "<customFieldValue>" } ```  The format of the custom field value depends on the type of the custom field:  - `textField`: string, eg: `"Foo"` - `numericField`: number or numeric string, eg: `42` or `"42"` - `dateField`: ISO 8601 string (YYYY-MM-DD), eg: `"2021-01-01"` - `singleSelect`: string (option label), eg: `"Active"`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `multipleSelect`: array of strings (option labels), eg: `["B2B", "B2C"]`. Use the exact option labels of the custom field (case-sensitive): an unknown label creates a new option. - `userField`: array of objects with either `id` (workspace user id) or `email` (workspace user email) property, eg: `[{"id": "usr_a23373bb-5296-4c59-b2e8-8f121707d562"}, {"email": "jane@example.com"}]`  Passing a `null` value or an empty array will unset the custom field value. */
    customFieldValues?: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined };
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** The ID of the object to update. */
    objectId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Deal; deprecations?: (string)[] }>;

  /**
   * Delete an existing object of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  deleteDeal: (input: {
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** The ID of the object to delete. */
    objectId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Create up to 100 new objects of one type in a group, each with the fields `POST /v1/groups/{groupId}/{objectType}` accepts. Each record is created on its own: one that fails does not prevent the others from being created.  **Records are never matched with existing objects.** Two records with the same name, or a record naming an existing object, create separate objects. A batch retried after a timeout or a network error therefore creates every object a second time: send an `Idempotency-Key` header, so that a retry replays the first response instead.  **People and companies are given by ID**, and must already be in the group: an unknown one, or one not in the group, is ignored, as in `POST /v1/groups/{groupId}/{objectType}`. To link people or companies you are importing, create them first, with [Create people in batch](/api-reference/people/create-people-in-batch) or [Create companies in batch](/api-reference/companies/create-companies-in-batch), and use the IDs they return.  The objects of a request are created together with their people and companies: if that fails, every record fails and no object is created.  An object type that does not exist in the group fails the whole request with a `404`, whose message lists the object types of the group.
   */
  batchCreateDeals: (input: {
    records: ({ name?: string; companies?: ({ id: string })[]; people?: ({ id: string })[]; customFieldValues?: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } })[];
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Deal; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Update up to 100 existing objects of one type in a group, each with the fields `PATCH /v1/groups/{groupId}/{objectType}/{objectId}` accepts. Each record is updated on its own: one that fails does not prevent the others from being updated.  `people` and `companies` **replace** the people and companies of the object: you must provide the entire list, not just the ones you want to add. Leave them out to keep them unchanged. They are given by ID, and an unknown one, or one not in the group, is ignored, as in `PATCH /v1/groups/{groupId}/{objectType}/{objectId}`.  A record whose ID designates an object of another type, or of another group, fails as not found.  The records of one object are merged into one update, in request order: the last value given for a field wins, and `customFieldValues` are merged field by field, the last value given for a custom field winning. The merged update is validated as a whole: if it is invalid, every record of that object fails with that error. Each of those records gets its own result, with the object as finally updated.  An object type that does not exist in the group fails the whole request with a `404`, whose message lists the object types of the group.
   */
  batchUpdateDeals: (input: {
    records: ({ id: string; name?: string; companies?: ({ id: string })[]; people?: ({ id: string })[]; customFieldValues?: { [key: string]: null | string | number | (string | { id: string } | { email: string })[] | undefined } })[];
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: Deal; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Delete up to 100 existing objects of one type in a group. Each record is deleted on its own: one that fails does not prevent the others from being deleted.
   */
  batchDeleteDeals: (input: {
    records: ({ id: string })[];
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: { id: string }; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Search objects of one type in a group.  An object type that does not exist in the group returns a `404`, whose message lists the object types of the group.
   */
  internalSearchDeals: (input: {
    combinator?: "and" | "or";
    filter?: { [key: string]: unknown };
    /** The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint. */
    groupId: string;
    /** The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group). */
    objectType: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (Deal)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Returns a list of workspace groups.
   */
  listGroups: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (Group)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new group in the workspace. A default "All people" table view is automatically created for the group.
   */
  createGroup: (input: {
    /** The name of the group. */
    name: string;
    /** The visibility of a group.  - `public`: The group is visible to all users in the workspace. - `private`: The group is visible only to explicitly added group members.      */
    visibility: "public" | "private";
    /** The emoji of the group, as a single native emoji. A random default emoji is used when omitted. */
    emoji?: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Group; deprecations?: (string)[] }>;

  /**
   * Update a group's name and/or visibility.
   */
  updateGroup: (input: {
    /** The new name of the group. */
    name?: string;
    /** The visibility of a group.  - `public`: The group is visible to all users in the workspace. - `private`: The group is visible only to explicitly added group members.      */
    visibility?: "public" | "private";
    /** The new emoji of the group, as a single native emoji. Omit it to keep the current emoji; it cannot be removed. */
    emoji?: string;
    /** The identifier of the group to update. */
    groupId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Group; deprecations?: (string)[] }>;

  /**
   * Returns a list of workspace users.
   */
  listUsers: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (User)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Returns the current workspace user.
   */
  getCurrentUser: () => Promise<{ data: CurrentUser; deprecations?: (string)[] }>;

  /**
   * Returns a workspace user.
   */
  getUser: (input: {
    /** The ID of the user to retrieve. */
    userId: string;
  }) => Promise<{ data: User; deprecations?: (string)[] }>;

  /**
   * Retrieve a list of notes in the workspace.
   */
  listNotes: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** Filter notes by entity. Only notes linked to the specified entity will be returned. */
    "entity.id"?: string;
    /** Full-text search query against note content. */
    query?: string;
    /** Return only notes created after this ISO 8601 timestamp. */
    createdAfter?: string;
    /** Return only notes created before this ISO 8601 timestamp. */
    createdBefore?: string;
  }) => Promise<{ data: { items: (Note)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new note in the workspace.
   */
  createNote: (input: {
    /** The entity connected to the note. You can link people, companies and objects. */
    entity: { id: string };
    /** The visibility of the note.  - `public`: The note is visible to all users in the workspace. - `private`: The note is visible only to the current user.      */
    visibility: "public" | "private";
    /** The content of the note. Can be in plain text or in markdown format. */
    content: string;
    /** The parent note, if this note is a reply to another note. */
    parentNote?: { id: string };
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Note; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing note in the workspace.
   */
  getNote: (input: {
    /** The ID of the note to retrieve. */
    noteId: string;
  }) => Promise<{ data: Note; deprecations?: (string)[] }>;

  /**
   * Update an existing note in the workspace.
   */
  updateNote: (input: {
    /** The content of the note. Can be in plain text or in markdown format. */
    content?: string;
    /** The visibility of the note.  - `public`: The note is visible to all users in the workspace. - `private`: The note is visible only to the current user.      */
    visibility?: "public" | "private";
    /** The ID of the note to update. */
    noteId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Note; deprecations?: (string)[] }>;

  /**
   * Delete an existing note in the workspace.
   */
  deleteNote: (input: {
    /** The ID of the note to delete. */
    noteId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of tasks in the workspace, optionally filtered by attributes.
   */
  listTasks: (input: {
    /** When true, restricts results to tasks assigned to the current user. */
    onlyAssignedToMe?: "true" | "false";
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-tasks) to learn more about the supported attributes and operators. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (TskTask)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a new task in the workspace.
   */
  createTask: (input: {
    /** The entity connected to the task. You can link people, companies and objects. */
    entity: { id: string };
    /** The title of the task. */
    title: string;
    /** The due date of the task, in YYYY-MM-DD format. */
    dueAt: string;
    /** The due time of the task, in HH:mm format. */
    dueTime?: string | null;
    /** The description of the task, in markdown format. */
    description?: string;
    /** The recurrence frequency of the task. One of: weekday, weekly, biweekly, monthly, quarterly, yearly. Null if non-recurring. */
    recurrenceFrequency?: "weekday" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly" | null;
    /** The date and time the task was completed, or null if not yet completed. */
    completedAt?: string | null;
    /** Users to assign to this task. Accepts user IDs or emails, not both. If omitted, the task is assigned to the current user (the API key owner). */
    assignedUsers?: ({ id?: string; email?: string })[];
    /** Whether the task is visible to all workspace members (true) or only to its assigned users (false). */
    isPublic?: boolean;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: TskTask; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing task in the workspace.
   */
  getTask: (input: {
    /** The ID of the task to get. */
    taskId: string;
  }) => Promise<{ data: TskTask; deprecations?: (string)[] }>;

  /**
   * Update an existing task in the workspace.
   */
  updateTask: (input: {
    /** The title of the task. */
    title?: string;
    /** The due date of the task, in YYYY-MM-DD format. */
    dueAt?: string;
    /** The due time of the task, in HH:mm format. */
    dueTime?: string | null;
    /** The description of the task, in markdown format. */
    description?: string | null;
    /** The recurrence frequency of the task. One of: weekday, weekly, biweekly, monthly, quarterly, yearly. Null if non-recurring. */
    recurrenceFrequency?: "weekday" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly" | null;
    /** Users to assign to this task. Accepts user IDs or emails, not both. If omitted, the task is assigned to the current user (the API key owner). */
    assignedUsers?: ({ id?: string; email?: string })[];
    /** Whether the task is visible to all workspace members (true) or only to its assigned users (false). */
    isPublic?: boolean;
    /** The entity to move the task to. Omit to keep the current entity. You can link people, companies and objects. */
    entity?: { id: string };
    /** The ID of the task to update. */
    taskId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: TskTask; deprecations?: (string)[] }>;

  /**
   * Delete an existing task in the workspace.
   */
  deleteTask: (input: {
    /** The ID of the task to delete. */
    taskId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Mark an existing task as done.
   */
  markAsDone: (input: {
    /** The date and time the task was completed, in ISO 8601 format. */
    completedAt: string;
    /** The ID of the task to mark as done. */
    taskId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: TskTask; deprecations?: (string)[] }>;

  /**
   * Mark an existing task as to do.
   */
  markAsTodo: (input: {
    /** The ID of the task to mark as to do. */
    taskId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: TskTask; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the person enrichments of the workspace.
   */
  listPersonEnrichments: (input: {
    /** The number of enrichments to return, up to 10: each enrichment includes the result of up to 500 people. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-person-enrichments-and-company-researches) to learn more. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: ({ id: string; status: "pending" | "in_progress" | "completed" | "failed"; fields: ("emails" | "phones")[]; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null })[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Request an asynchronous enrichment of emails and/or phones for up to 500 people.
   */
  createPersonEnrichment: (input: {
    /** The fields to enrich on each person. Each field can only be requested once. */
    fields: ("emails" | "phones")[];
    /** The IDs of the people to enrich, up to 500. Duplicate IDs are enriched once. IDs that don't match a person you can enrich don't reject the request: they are reported as items with the `skipped` status. */
    ids: (string)[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; status: "pending" | "in_progress" | "completed" | "failed"; fields: ("emails" | "phones")[]; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null }; deprecations?: (string)[] }>;

  /**
   * Retrieve an enrichment of people, with the result for each person once it is completed.
   */
  getPersonEnrichment: (input: {
    /** The ID of the enrichment to get. */
    enrichmentId: string;
  }) => Promise<{ data: { id: string; status: "pending" | "in_progress" | "completed" | "failed"; fields: ("emails" | "phones")[]; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null }; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the company researches of the workspace, newest first, including those started in the app.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listCompanyResearches: (input: {
    /** The number of researches to return, up to 10: each research includes the result of up to 200 companies. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-person-enrichments-and-company-researches) to learn more. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: ({ id: string; status: "pending" | "in_progress" | "completed" | "failed"; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null })[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Request an asynchronous research of up to 200 companies: it fills company fields from a data provider and writes a research note on each company. The research overwrites the `industry`, `employeeRange`, `foundationDate`, `fundingRaised` and `lastFundingDate` of the company when the data provider finds a different value. It fills the `description` only when it is empty, and adds `urls` and `addresses` without removing the existing ones. Each company researched or partially researched costs 1 `company_research` credit. See [how company researches work](/core-concepts/company-researches).<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  createCompanyResearch: (input: {
    /** The IDs of the companies to research, up to 200. Duplicate IDs are researched once. IDs that don't match a company you can research don't reject the request: they are reported as items with the `skipped` status. */
    ids: (string)[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; status: "pending" | "in_progress" | "completed" | "failed"; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null }; deprecations?: (string)[] }>;

  /**
   * Retrieve a research of companies, with the result for each company once it is completed.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getCompanyResearch: (input: {
    /** The ID of the research to get. */
    researchId: string;
  }) => Promise<{ data: { id: string; status: "pending" | "in_progress" | "completed" | "failed"; createdAt: string; finishedAt: string | null; errorReason: "insufficient_credits" | "internal_error" | null; summary: { [key: string]: unknown } | null; items: unknown[] | null }; deprecations?: (string)[] }>;

  /**
   * Retrieves paginated past or upcoming interactions linked to a person, company, or object, optionally filtered by imported interaction type and workspace member.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listInteractions: (input: {
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The person, company, or object linked to interactions. */
    "entity.id": string;
    /** Whether to list past interactions (most recent first) or upcoming interactions. */
    timeframe: "past" | "upcoming";
    /** The imported interaction types to include. Repeat the parameter to pass several types. Omit to return every imported type. Pass an empty value (`importedTypes=`) to return only logged interactions. Logged interactions are always returned. */
    importedTypes?: "" | "email" | "calendar" | "whatsapp" | "call" | ("email" | "calendar" | "whatsapp" | "call")[];
    /** Only return interactions of these workspace members. Repeat the parameter to pass several users. */
    "user.id"?: string | (string)[];
  }) => Promise<{ data: { items: (Interaction)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Creates a new [interaction](https://help.folk.app/en/articles/7012167-log-a-new-interaction) with a person or a company.
   */
  createInteraction: (input: {
    /** The entity connected to the interaction. You can link people or companies. */
    entity: { id: string };
    /** The date and time of the interaction. */
    dateTime: string;
    /** The title of the interaction. */
    title: string;
    /** The multi-line content of the interaction. */
    content: string;
    /** Deprecated. Use `activityType` instead. */
    type?: string | "call" | "meeting" | "message" | "coffee" | "lunch" | "event" | "drink" | "whatsapp" | "twitter" | "linkedin" | "instagram" | "hangout" | "tiktok" | "skype" | "slack" | "iMessage" | "fbMessenger" | "signal" | "discord" | "wechat" | "telegram" | "viber";
    /** The logged activity type. Can be a predefined activity, a messaging app, or an emoji. */
    activityType?: string | "call" | "meeting" | "message" | "coffee" | "lunch" | "event" | "drink" | "whatsapp" | "twitter" | "linkedin" | "instagram" | "hangout" | "tiktok" | "skype" | "slack" | "iMessage" | "fbMessenger" | "signal" | "discord" | "wechat" | "telegram" | "viber";
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: LoggedInteraction; deprecations?: (string)[] }>;

  /**
   * Retrieves a single interaction. Full email or calendar body is included when privacy rules allow it.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getInteraction: (input: {
    /** The ID of the interaction to retrieve. */
    interactionId: string | string;
    /** The person, company, or object linked to the interaction. */
    "entity.id": string;
  }) => Promise<{ data: Interaction; deprecations?: (string)[] }>;

  /**
   * Partially update an existing logged interaction (title, content, date-time, activityType). Imported interactions cannot be updated.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  updateInteraction: (input: {
    /** The entity connected to the interaction. You can link people or companies. */
    entity: { id: string };
    /** The date and time of the interaction. */
    dateTime?: string;
    /** The title of the interaction. */
    title?: string;
    /** The multi-line content of the interaction. */
    content?: string;
    activityType?: string | "call" | "meeting" | "message" | "coffee" | "lunch" | "event" | "drink" | "whatsapp" | "twitter" | "linkedin" | "instagram" | "hangout" | "tiktok" | "skype" | "slack" | "iMessage" | "fbMessenger" | "signal" | "discord" | "wechat" | "telegram" | "viber";
    /** The ID of the interaction to update. */
    interactionId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: LoggedInteraction; deprecations?: (string)[] }>;

  /**
   * Delete an existing logged interaction. Imported interactions cannot be deleted.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  deleteInteraction: (input: {
    /** The ID of the interaction to delete. */
    interactionId: string;
    /** The person or company the interaction is linked to. */
    "entity.id": string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a list of webhooks in the workspace.
   */
  listWebhooks: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (Webhook)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Creates a new webhook listening to workspace events.
   */
  createWebhook: (input: {
    /** A friendly name for the webhook. */
    name: string;
    /** The URL of the webhook. It must be a publicly accessible URL using the HTTP or HTTPS protocol. */
    targetUrl: string;
    /** The events the webhook is subscribed to, with optional filters. */
    subscribedEvents: ({ eventType: "person.created" | "person.updated" | "person.deleted" | "person.groups_updated" | "person.workspace_interaction_metadata_updated" | "company.created" | "company.updated" | "company.deleted" | "company.groups_updated" | "object.created" | "object.updated" | "object.deleted" | "note.created" | "note.updated" | "note.deleted" | "reminder.created" | "reminder.updated" | "reminder.deleted" | "reminder.triggered" | "task.created" | "task.updated" | "task.deleted" | "task.completed" | "person_enrichment.finished" | "company_research.finished"; filter?: { groupId?: string; objectType?: string; path?: (string)[]; value?: string } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: WebhookWithSigningSecret; deprecations?: (string)[] }>;

  /**
   * Retrieve an existing webhook in the workspace.
   */
  getWebhook: (input: {
    /** The ID of the webhook to retrieve. */
    webhookId: string;
  }) => Promise<{ data: Webhook; deprecations?: (string)[] }>;

  /**
   * Update an existing webhook in the workspace.
   */
  updateWebhook: (input: {
    /** A friendly name for the webhook. */
    name?: string;
    /** The URL of the webhook. It must be a publicly accessible URL using the HTTP or HTTPS protocol. */
    targetUrl?: string;
    /** The events the webhook is subscribed to, with optional filters. */
    subscribedEvents?: ({ eventType: "person.created" | "person.updated" | "person.deleted" | "person.groups_updated" | "person.workspace_interaction_metadata_updated" | "company.created" | "company.updated" | "company.deleted" | "company.groups_updated" | "object.created" | "object.updated" | "object.deleted" | "note.created" | "note.updated" | "note.deleted" | "reminder.created" | "reminder.updated" | "reminder.deleted" | "reminder.triggered" | "task.created" | "task.updated" | "task.deleted" | "task.completed" | "person_enrichment.finished" | "company_research.finished"; filter?: { groupId?: string; objectType?: string; path?: (string)[]; value?: string } })[];
    /** The status of the webhook. */
    status?: "active" | "inactive";
    /** The ID of the webhook to update. */
    webhookId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: Webhook; deprecations?: (string)[] }>;

  /**
   * Delete an existing webhook in the workspace.
   */
  deleteWebhook: (input: {
    /** The ID of the webhook to delete. */
    webhookId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the email addresses you can send campaigns from, last used first: those you own, those shared with the workspace, and every sender of the workspace for admins. Senders still waiting for verification are left out. Each sender comes with its `signature`, which is what `{{signature}}` inserts on a new step or message: end a body with `<p>{{signature}}</p>` to sign it, rather than writing the signature yourself.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listMessageSenders: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (MessageSender)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the campaigns you can access, newest first: those of your groups, and those created from a selection of contacts.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listCampaigns: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `groupId` (`eq`, `in`), the group of the campaign; `name` (`eq`, `like`), the name of the campaign, ignoring case; `status` (`eq`, `not_eq`, `in`, `not_in`), the status of the campaign; `createdAt` (`eq`, `not_eq`, `gt`, `lt`), the day the campaign was created; `startedAt` (`eq`, `not_eq`, `gt`, `lt`, `empty`, `not_empty`), the day the campaign started; `finishedAt` (same operators as `startedAt`), the day its last step was sent; `senderId` (`eq`, `not_eq`, `in`, `not_in`), the sender of any step of the campaign; `createdBy` (`eq`, `not_eq`, `in`, `not_in`), the user who created the campaign, who can differ from the owner of its sender. Days are `YYYY-MM-DD` in UTC, and `gt` and `lt` exclude the day itself. A campaign without a `startedAt` or a `finishedAt` only matches `empty` and `not_eq` on it. No campaign has an id that is unknown, or that you can't access. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (CmpCampaign)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a campaign: one or more steps (the first email, then its follow-ups), each a template with `{{variables}}` sent to every recipient, or messages you wrote for each recipient. A draft opens in the app like one created there, to be reviewed and launched, or edited with `PATCH /v1/campaigns/:campaignId`.  Variables: For people: `{{fullName}}`, `{{firstName}}`, `{{lastName}}`, `{{jobTitle}}`, `{{description}}`, `{{urls}}`, `{{companies.name}}`, `{{companies.urls}}`. For companies: `{{name}}`, `{{description}}`, `{{fundingRaised}}`, `{{lastFundingDate}}`, `{{foundationYear}}`, `{{industry}}`, `{{employeeRange}}`. Array fields use their first value. A text or numeric custom field of the campaign's group is `{{customFieldValues.grp_<uuid>.<field name>}}`. A variable without a value for a recipient is removed. Write `\{{` for literal braces.  End a body with `<p>{{signature}}</p>` to sign it with the sender's signature; a body without it is sent unsigned.  With `target: "review"`, the campaign is created, then the messages of every recipient are generated from the steps: it answers 202 with the campaign `processing`, and the campaign becomes `in_review` within seconds, to poll with `GET /v1/campaigns/:campaignId`. If generation fails, it is `in_review` with an `error`. A campaign that can't be reviewed, such as one whose first step has no subject, is not created.  With `target: "launch"`, the campaign is created and reviewed the same way, then sent as soon as its messages are generated, or scheduled at `scheduledAt`: it answers 202 with the campaign `processing`, and the campaign becomes `sending` or `scheduled` within seconds, reading `in_review` for a moment while it launches. This sends emails: get the user's approval before launching, and send an `Idempotency-Key` to retry safely. If the launch fails, for instance once the messages of your plan are used up, the campaign stays `in_review` with an `error`: fix it, then launch it with `POST /v1/campaigns/:campaignId/launch`, which names the reason.  To send messages you wrote, such as ones an LLM drafted for each recipient, pass them in `messages` with `target: "launch"` (or `"review"` to read them first): one per recipient and step, at most 100 per call. Their content is final: `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. `recipients` can then be left out, the recipients being those of the messages. A step with a `body` is the template of the recipients without a message on it; a step without one is written by its messages and needs one for every recipient. A message whose recipient you can't access, isn't selected by `recipients`, or has no email address answers 422, and nothing is created. Messages go to review as written, and are lost if the campaign goes back to draft: its messages are then generated again from the steps, as in the app. The request body is limited to 500 KB.  Recipients that `recipients` names but that you can't access, and recipients without an email address, are skipped and listed in `warnings`.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  createCampaign: (input: {
    /** What to do once the campaign is created. `draft` stores it, to be finished in the app or edited later. `review` also generates the message of every recipient, to read and edit once the campaign is `in_review`. `launch` generates them, then sends the campaign, now or at `scheduledAt`: ask the user to approve the campaign before launching it. */
    target: "draft" | "review" | "launch";
    /** The group to create the campaign in. Its text and numeric custom fields can be used as variables. Leave it out to send to a list of contacts. */
    groupId?: string;
    sender?: CampaignSenderInput;
    /** Whether the remaining steps stop for a recipient who replied. Defaults to true. With follow-ups, it needs a sender whose replies are tracked, its mailbox connected in the app: with any other sender, set it to false for the campaign to go to review. */
    stopOnReply?: boolean;
    /** When to send, with `launch`: an ISO date and time with a timezone offset or `Z`, not in the past. Campaigns send on the quarter hour (:00, :15, :30, :45): scheduledAt is rounded up to the next one, and the campaign returns the rounded time. Omit to send as soon as the messages are generated. */
    scheduledAt?: string;
    /** Who receives the campaign. Optional with `messages`: the recipients are then those of the messages. With both, every recipient of a message must be selected here. */
    recipients?: { type: "contacts"; ids: (string)[] } | { type: "group"; entityType: "person" | "company"; filter?: { [key: string]: { empty?: unknown; not_empty?: unknown; eq?: unknown; not_eq?: unknown; like?: unknown; not_like?: unknown; gt?: unknown; lt?: unknown; all?: unknown; in?: unknown; not_in?: unknown } | undefined }; combinator?: "and" | "or"; search?: string; excludeIds?: (string)[] };
    /** The steps of the campaign: the first email, then its follow-ups. More than one step needs sequences on your plan, and a sender that supports them (not Gmail). With `messages`, a step without a `body` is written entirely by its messages: it needs one for every recipient. */
    steps: (CampaignStepInput)[];
    /** Messages you wrote for some recipients, sent as they are instead of being generated from their step: one per recipient and step, at most 100. With `review` and `launch` only. Recipients without a message on a step get the step's template. Their recipients must exist, be accessible and have an email address, or nothing is created. */
    messages?: (CampaignPersonalizedMessageInput)[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[]; warnings?: (string)[] }>;

  /**
   * Retrieve a campaign with its steps. Subjects are plain text and bodies are HTML, both with `{{variables}}`; a signed body ends with `<p>{{signature}}</p>`.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getCampaign: (input: {
    /** The ID of the campaign. */
    campaignId: string;
  }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Edit a draft campaign: its sender, its steps or whether it stops on reply. `steps` replaces every step, so send them all, as read from `GET /v1/campaigns/:campaignId`. Recipients and whether they are people or companies can't change.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  updateCampaign: (input: {
    sender?: CampaignSenderInput & unknown;
    /** The steps of the campaign: the first email, then its follow-ups. More than one step needs sequences on your plan, and a sender that supports them (not Gmail). They replace the current steps: steps match by position, extra steps are added and missing ones removed. A body ending with `{{signature}}` keeps the step's signature as stored, edited or not. */
    steps?: (CampaignStepInput)[];
    /** Whether the remaining steps stop for a recipient who replied. With follow-ups, it needs a sender whose replies are tracked, its mailbox connected in the app: with any other sender, set it to false for the campaign to go to review. */
    stopOnReply?: boolean;
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[]; warnings?: (string)[] }>;

  /**
   * Delete a campaign that is a draft or in review, with its messages. Other campaigns can't be deleted: stop a scheduled or sending campaign instead.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  deleteCampaign: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the `{{variables}}` a campaign's subjects and bodies can use: the fields of its people or companies, the text and numeric custom fields of its group, `{{unsubscribeLink}}` and `{{signature}}`. Write each `token` as given. A variable without a value for a recipient is removed from their message. `{{signature}}` inserts the sender's signature on a new step or message, as listed by `GET /v1/message-senders`: end a body with `<p>{{signature}}</p>` to sign it, rather than writing the signature yourself.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listCampaignVariables: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
  }) => Promise<{ data: { items: (CampaignVariable)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Generate the messages of a draft campaign, one per recipient and per step, as the app does when a campaign goes to review. It answers 202 with the campaign `processing`; the campaign becomes `in_review` within seconds, to poll with `GET /v1/campaigns/:campaignId`. If generation fails, it is `in_review` with an `error`.  Once in review, edit its messages with `PATCH /v1/campaigns/:campaignId/messages/:messageId`, remove recipients, then launch it with `POST /v1/campaigns/:campaignId/launch`. Every step needs a sender, a subject (apart from follow-ups sent in the same thread) and a body; a campaign that is not a draft answers 409.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  reviewCampaign: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Retrieve a paginated list of the messages of a campaign, one per recipient and per step, ordered by step. Messages to deleted contacts are listed with `recipient.contact: null`.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listCampaignMessages: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `step` (`eq`, `in`), the position of the step, from 1 to 100; `recipientId` (`eq`, `in`), the person or company the message is for; `status` (`eq`, `in`), the status of the message: `draft`, `sent`, `not_sent`. Messages to deleted contacts match no `recipientId`. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (MsgMessage)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Retrieve a single message of a campaign.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getCampaignMessage: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** The ID of the message. */
    messageId: string;
  }) => Promise<{ data: MsgMessage; deprecations?: (string)[] }>;

  /**
   * Edit a message of a campaign in review, as the app does: only the fields given change. The content of a message is final, so `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. A body read back ends with `<p>{{signature}}</p>` when signed: keep it to keep the message's signature as it is, edited or not; a body without it has no signature. `{{unsubscribeLink}}` links to the unsubscribe page of that message.  A blank subject or body is rejected. A follow-up sent in the same thread takes no subject; a new subject on a message of the first step carries to the follow-ups of its thread. Edits are lost if the campaign goes back to draft, as its messages are generated again on the next review.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  updateCampaignMessage: (input: {
    /** The subject of the message, in plain text. A follow-up sent in the same thread has the subject of the message that starts its thread, so it takes none. Leave it out to keep the current one. */
    subject?: string;
    /** The body of the message, in HTML (or plain text with `bodyFormat: "text"`). Its content is final: `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. End it with `<p>{{signature}}</p>` to keep the message's signature as it is, edited or not; a body without it has no signature. An unsubscribe link, for `custom_domain` senders only, is `<a href="{{unsubscribeLink}}">`. Leave it out to keep the current body. */
    body?: string;
    /** How `body` is written. `html` (default) is read as HTML. `text` is plain text: a blank line starts a new paragraph, each further blank line adds an empty paragraph, a single newline is a line break, and `<` and `&` are literal characters. Bodies always read back as HTML. */
    bodyFormat?: "html" | "text";
    /** Email addresses copied on the message. Leave it out to keep the current ones. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
    cc?: (string)[];
    /** Email addresses blind-copied on the message. Leave it out to keep the current ones. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
    bcc?: (string)[];
    /** The ID of the campaign. */
    campaignId: string;
    /** The ID of the message. */
    messageId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: MsgMessage; deprecations?: (string)[]; warnings?: (string)[] }>;

  /**
   * Update up to 100 messages of a campaign in review, each with the fields `PATCH /v1/campaigns/:campaignId/messages/:messageId` accepts. Each record is updated on its own, in order: one that fails does not prevent the others from being updated. A campaign that is not in review fails the whole request with a 409.  Edit a message of a campaign in review, as the app does: only the fields given change. The content of a message is final, so `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. A body read back ends with `<p>{{signature}}</p>` when signed: keep it to keep the message's signature as it is, edited or not; a body without it has no signature. `{{unsubscribeLink}}` links to the unsubscribe page of that message.  A blank subject or body is rejected. A follow-up sent in the same thread takes no subject; a new subject on a message of the first step carries to the follow-ups of its thread. Edits are lost if the campaign goes back to draft, as its messages are generated again on the next review.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  batchUpdateCampaignMessages: (input: {
    records: ({ id: string; subject?: string; body?: string; bodyFormat?: "html" | "text"; cc?: (string)[]; bcc?: (string)[] })[];
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { results: ({ status: "succeeded"; data: MsgMessage; warnings?: (string)[] } | { status: "failed"; error: BatchRecordError })[] }; deprecations?: (string)[] }>;

  /**
   * Remove a recipient from a draft or in review campaign, with their messages. A contact that is not a recipient answers 404; a campaign in another status answers 409.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  removeCampaignRecipient: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** The ID of the person (`per_…`) or company (`com_…`) to remove. A contact merged into another resolves to it. */
    contactId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Put a campaign in review back to draft, to edit its steps. Its messages are generated again on the next review, from the steps: edits made to single messages, and the `messages` passed when creating it, are lost, as in the app. A campaign still `processing` its messages answers 409 with a `Retry-After` header; a campaign that is not in review answers 409.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  draftCampaign: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Send a campaign in review now, or schedule it at `scheduledAt`, with the checks the app runs at launch: the messages left on your plan, the daily quota of a Gmail sender, and every step's sender, which you must be allowed to send from. The campaign becomes `sending`, or `scheduled` until `scheduledAt`; its steps read `scheduled` until they send. Track delivery with `GET /v1/campaigns/:campaignId` and its messages.  This sends emails and can't be undone: get the user's approval before launching. Send an `Idempotency-Key` to retry safely: a retry with the same key answers the first response and sends nothing.  A campaign that is not in review answers 409, and one still `processing` its messages answers 409 with a `Retry-After` header. A launch beyond your plan's messages answers 402, beyond the sender's quota 429, and with a sender you can't send from 403, naming the step in `details.step`; the campaign stays in review. Once launched, a campaign flagged as spam goes back to `in_review` with the error `spam_detected`.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  launchCampaign: (input: {
    /** When to send: an ISO date and time with a timezone offset or `Z`, not in the past. Campaigns send on the quarter hour (:00, :15, :30, :45): scheduledAt is rounded up to the next one, and the campaign returns the rounded time. Omit to send now. */
    scheduledAt?: string;
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Put a scheduled campaign back in review: nothing is sent, and it can be edited and launched again. A campaign that is not scheduled answers 409: stop a sending campaign with `POST /v1/campaigns/:campaignId/stop` instead.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  cancelCampaignSchedule: (input: {
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[] }>;

  /**
   * Stop a scheduled or sending campaign, or only some of its recipients. Messages already sent stay sent; those not sent yet are not sent, with `notSentReason: "stopped"`.  Without a body, the whole campaign becomes `cancelled`: a scheduled campaign sends nothing, and a sending one sends none of its next steps. Stopping a cancelled campaign again leaves it unchanged. A campaign whose last step is already sending can only be stopped for some recipients.  With `recipientIds`, only their messages not sent yet are stopped and the other recipients still receive theirs. Once no recipient is left to send to, the campaign becomes `cancelled`, and a scheduled one sends nothing; a campaign whose last step is already sending isn't cancelled: that step ends with the messages already sent. Merged contacts are resolved, and ids that are not recipients of the campaign or have nothing left to send are listed in `warnings`.  A campaign still `processing` its messages answers 409 with a `Retry-After` header. A campaign that was never launched, or that is already finished or failed, answers 409: delete a `draft` or `in_review` campaign instead, or remove recipients from an `in_review` one with `DELETE /v1/campaigns/:campaignId/recipients/:contactId`.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  stopCampaign: (input: {
    /** Stop only these people or companies, at most 100: every message of theirs not sent yet, in every step, is not sent. The other recipients still receive their messages; once no recipient is left to send to, the campaign becomes `cancelled`, unless its last step is already sending. In review, remove recipients with `DELETE /v1/campaigns/:campaignId/recipients/:contactId` instead. Omit to stop the whole campaign. */
    recipientIds?: (string)[];
    /** The ID of the campaign. */
    campaignId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: CmpCampaign; deprecations?: (string)[]; warnings?: (string)[] }>;

  /**
   * Returns the views of the groups the user can access, in the order of the app's sidebar.
   */
  listViews: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `groupId` (`eq`, `in`), `name` (`eq`, `like`), `entityType` (`eq`, `in`: `person`, `company` or the name of an object type), `type` (`eq`: `table`, `kanban`). A `groupId` the user can not access returns no views. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: (View)[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a view in a group: a table view, or a kanban view grouped by a single select field. The settings that aren't sent get the defaults of the entity type and the view type.
   */
  createView: (input: {
    body: CreateViewInput;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: View & unknown; deprecations?: (string)[] }>;

  /**
   * Retrieve a view of a group the user can access.
   */
  getView: (input: {
    /** The ID of the view to retrieve. */
    viewId: string;
  }) => Promise<{ data: View & unknown; deprecations?: (string)[] }>;

  /**
   * Update the settings of a view of a group. Only the settings sent are changed; `filter`, `visibleFields`, `sort` and `columns` replace the current value. A view never changes group, entity type or type.
   */
  updateView: (input: {
    /** The name of the view, as shown in the app. */
    name?: string;
    /** The filter of the view, `null` or absent for no filter. Unlike the search endpoints, the filter is a list of conditions. */
    filter?: { [key: string]: unknown } | null;
    /** The fields shown by the view, in display order, with the same keys as the filter, at most 100. The name column is always shown and is never listed. */
    visibleFields?: (string)[];
    /** Table views only. */
    sort?: { field: string; direction: "asc" | "desc" };
    /** Kanban views only. Without `columns`, the columns are kept when the field is the current one, and reset to the options of the new field otherwise, with the "No value" column hidden if it was. */
    groupBy?: string;
    /** Kanban views only. The columns, in display order: every option of the `groupBy` field once, plus `null` for the "No value" column. */
    columns?: ({ option: string | null; hidden?: boolean })[];
    /** Where the view goes among the views of its group: `{ "after": <viewId> }`, `{ "before": <viewId> }`, `{ "after": null }` for the first position or `{ "before": null }` for the last one. */
    position?: { after: string | null } | { before: string | null };
    /** The ID of the view to update. */
    viewId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: View & unknown; deprecations?: (string)[] }>;

  /**
   * Delete a view of a group. A group keeps at least one view of each entity type.
   */
  deleteView: (input: {
    /** The ID of the view to delete. */
    viewId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Returns the dashboards of the groups the user can access, ordered by group, in the order of the app's sidebar, then by name, each with the number of its charts. Used to find a dashboard before retrieving it: the settings and the data of the charts are not returned.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  listDashboards: (input: {
    /** The number of items to return. */
    limit?: number;
    /** A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results. */
    cursor?: string;
    /** The logical operator to combine multiple filters. */
    combinator?: "and" | "or";
    /** A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attribute: `groupId` (`eq`, `in`). A `groupId` the user can not access returns no dashboards. */
    filter?: { [key: string]: unknown };
  }) => Promise<{ data: { items: ({ id: string; name: string; groupId: string; entityType: string; chartCount: number; createdAt: string; updatedAt: string | null })[]; pagination: { nextLink?: string } }; deprecations?: (string)[] }>;

  /**
   * Create a dashboard in a group the user can edit, for its people, its companies or one of its object types, with the charts sent, in that order, each as "create a chart" takes it. Only the charts sent are created, possibly none: unlike in the app, a new dashboard gets no default chart. A chart that would not be working refuses the whole request, and nothing is created. A dashboard holds at most 100 charts.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  createDashboard: (input: {
    /** The group to create the dashboard in. A dashboard never changes group. */
    groupId: string;
    /** The name of the dashboard, as shown in the app. */
    name: string;
    /** The entity type the charts of the dashboard cover: `person`, `company`, or the name of an object type of the group. A dashboard never changes entity type. */
    entityType: string;
    /** The charts of the dashboard, in display order, each with the settings of a chart to create. None by default. At most 100. */
    charts?: ({ name: string; filter?: { [key: string]: unknown } | null; type: "metric"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy?: null; breakdownBy?: null } | { name: string; filter?: { [key: string]: unknown } | null; type: "bar" | "pie"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy?: null } | { name: string; filter?: { [key: string]: unknown } | null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string } })[];
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; name: string; groupId: string; entityType: string; createdAt: string; updatedAt: string | null; charts: ({ id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null })[] }; deprecations?: (string)[] }>;

  /**
   * Retrieve a dashboard of a group the user can access, with all its charts in display order: what each computes, its status, and its data when it is working. A chart whose status is `notConfigured`, `broken` or `error` is returned with its problem and no data: it does not prevent the others from being returned with their data.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getDashboard: (input: {
    /** The ID of the dashboard to retrieve. */
    dashboardId: string;
  }) => Promise<{ data: { id: string; name: string; groupId: string; entityType: string; createdAt: string; updatedAt: string | null; charts: ({ id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null })[] }; deprecations?: (string)[] }>;

  /**
   * Rename a dashboard of a group the user can edit. A dashboard never changes group or entity type: its charts use the custom fields of that group and entity type.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  updateDashboard: (input: {
    /** The new name of the dashboard, as shown in the app. */
    name: string;
    /** The ID of the dashboard to update. */
    dashboardId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; name: string; groupId: string; entityType: string; createdAt: string; updatedAt: string | null; charts: ({ id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null })[] }; deprecations?: (string)[] }>;

  /**
   * Delete a dashboard of a group the user can edit, and all its charts with it.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  deleteDashboard: (input: {
    /** The ID of the dashboard to delete. */
    dashboardId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Retrieve a chart of a dashboard of a group the user can access: what it computes, its status, and its data when it is working.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  getChart: (input: {
    /** The ID of the dashboard of the chart. */
    dashboardId: string;
    /** The ID of the chart to retrieve. */
    chartId: string;
  }) => Promise<{ data: { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null }; deprecations?: (string)[] }>;

  /**
   * Change the settings of a chart of a dashboard of a group the user can edit, in the format "get a chart" returns: fields are given by their keys and the choice of a ratio by its label. Only the settings sent change: a setting left out is kept, a setting sent replaces the current one as a whole, and `null` removes the group-by, the breakdown-by or the filter. A filter without conditions removes the filter too. A chart that would not be working once updated is refused, and left as it was: a field or a choice that does not exist, a field the type or the measure of the chart can not use, or a setting its type is missing. The position and the display options of a chart can not be changed, and a chart never changes dashboard.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  updateChart: (input: {
    /** The name of the chart, as shown in the app. */
    name?: string;
    /** The type of the chart. A `metric` chart has no group-by and no breakdown-by, a `bar` or `pie` chart has a group-by, a `stackedBar` or `groupedBar` chart has both. A split the new type does not have is dropped, and refused when it is sent. */
    type?: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar";
    /** What the chart measures, replaced as a whole: its aggregation with its field and its choice. A `ratio` is only available on `metric` charts. */
    measure?: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string };
    /** One bar or slice per value of this field. It takes a `multipleSelect`, `userField`, `singleSelect`, `dateField` or `numericField` custom field of the dashboard, or a native field: `addedToGroupAt`, `createdAt` or `createdBy` on people and companies, `createdAt` or `createdBy` on objects. A date is split by month, and its rows are labelled `YYYY-MM`. `null` removes it: only a `metric` chart has none. */
    groupBy?: { [key: string]: unknown } | null;
    /** Each bar broken down per value of this second field. It takes a `multipleSelect`, `userField`, `singleSelect`, `dateField` or `numericField` custom field of the dashboard, or a native field: `addedToGroupAt`, `createdAt` or `createdBy` on people and companies, `createdAt` or `createdBy` on objects. A date is split by month, and its rows are labelled `YYYY-MM`. `null` removes it: only `stackedBar` and `groupedBar` charts have one. */
    breakdownBy?: { [key: string]: unknown } | null;
    /** The filter of the chart, in the format of the filter of a view, replaced as a whole. `null` or a filter without conditions removes it. It takes the custom fields of the dashboard, and the native fields `interactionMetadata.workspace.lastInteractedAt`, `createdAt` or `createdBy` on people, `createdAt`, `createdBy` or `name` on companies and objects. */
    filter?: { [key: string]: unknown } | null;
    /** The ID of the dashboard of the chart. */
    dashboardId: string;
    /** The ID of the chart to update. */
    chartId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null }; deprecations?: (string)[] }>;

  /**
   * Remove a chart from a dashboard of a group the user can edit. The other charts of the dashboard keep their order.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  deleteChart: (input: {
    /** The ID of the dashboard of the chart. */
    dashboardId: string;
    /** The ID of the chart to delete. */
    chartId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string }; deprecations?: (string)[] }>;

  /**
   * Add a chart to a dashboard of a group the user can edit, from the settings "get a chart" returns: fields are given by their keys and the choice of a ratio by its label. The chart is added at the end of the dashboard, with the default display options of the app. A chart that would not be working is refused: a field or a choice that does not exist, or a field the type or the measure of the chart can not use. A dashboard holds at most 100 charts.<br/><Warning>This endpoint is currently in open beta. The API surface may change as we iterate based on feedback.</Warning>
   */
  createChart: (input: {
    /** The settings of a chart, as a chart carries them once read: its name, its type, what it measures, the fields it is grouped and broken down by, and its filter. Which ones it takes depends on its `type`. A chart must be working once created: every field and choice it names must exist, and be of a kind the type and the measure can use. */
    body: { name: string; filter?: { [key: string]: unknown } | null; type: "metric"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy?: null; breakdownBy?: null } | { name: string; filter?: { [key: string]: unknown } | null; type: "bar" | "pie"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy?: null } | { name: string; filter?: { [key: string]: unknown } | null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count"; field?: string } | { aggregation: "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string } };
    /** The ID of the dashboard to add the chart to. */
    dashboardId: string;
    /** A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<{ data: { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "metric"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string } | { aggregation: "ratio"; field: string; choice: string }; groupBy: null; breakdownBy: null; data: { value: number | null; recordCount: number } | { value: number | null; matching: number; outOf: number; recordCount: number } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "bar" | "pie"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: null; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "working"; problem: null; type: "stackedBar" | "groupedBar"; measure: { aggregation: "count" } | { aggregation: "count" | "sum" | "average"; field: string }; groupBy: { field: string }; breakdownBy: { field: string }; data: { recordCount: number; overallValue: number | null; rowsOverlap: boolean; rows: ({ group: string | User | null; breakdown: string | User | null; value: number | null; recordCount: number })[] } } | { id: string; dashboardId: string; name: string; filter: { [key: string]: unknown } | null; includeEmptyValues: boolean; createdAt: string; updatedAt: string | null; status: "notConfigured" | "broken" | "error"; problem: string; data: null; type: "metric" | "bar" | "pie" | "stackedBar" | "groupedBar"; measure: { aggregation: "count" | "sum" | "average" | "ratio"; field?: string | null; choice?: string | null }; groupBy: { [key: string]: unknown } | null; breakdownBy: { [key: string]: unknown } | null }; deprecations?: (string)[] }>;
};

export * from "./schemas.js";
