export type ActivityLogEntriesGetParametersSortSchemaItems = "action:asc" | "action:desc" | "actor.display_name:asc" | "actor.display_name:desc" | "actor.uri:asc" | "actor.uri:desc" | "namespace:asc" | "namespace:desc" | "occurred_at:asc" | "occurred_at:desc";

export type ActorOrganization = {
  /** Canonical reference (unique identifier) for the organization */
  uri?: string;
  /** The actors' role in the organization */
  role?: string;
};

/** User group information about the actor */
export type ActorGroup = {
  /** Canonical reference (unique identifier) for the user group */
  uri?: string;
  /** Name of the user group */
  name?: string;
  /** The actor's role in the user group */
  role?: string;
};

/** The Calendly actor that took the action creating the activity log entry  Specific actors:  <details> <summary>Calendly System</summary>  Used when an action is performed by the Calendly system and not triggered directly by a user interaction.  Example: ```json {     "display_name": "Calendly System",     "type": "System" } ```  </details>  <br />  <details> <summary>Calendly Support</summary> Used when an action is performed by Calendly support.  Example: ```json {   "display_name": "Calendly Support",   "organization": {     "uri": "https://api.calendly.com/organizations/AAAAAAAAAAAAAAAA"   },   "type": "User",   "uri": "https://api.calendly.com/users/AAAAAAAAAAAAAAAA" } ``` </details> */
export type Actor = {
  /** Canonical reference (unique identifier) for the user */
  uri?: string;
  /** The type of actor */
  type: string;
  organization?: ActorOrganization;
  /** User group information about the actor */
  group?: ActorGroup;
  /** The user's name (human-readable format) */
  display_name?: string;
  /** Username of the actor */
  alternative_identifier?: string;
};

export type EntryDetails = { [key: string]: unknown };

/** Object for a created activity log record */
export type Entry = {
  /** The date and time of the entry (format: "2020-01-02T03:04:05.678Z"). */
  occurred_at: string;
  actor?: Actor;
  details: EntryDetails;
  fully_qualified_name: string;
  uri: string;
  namespace: string;
  action: string;
  organization: string;
};

export type Pagination = {
  /** The number of rows to return */
  count: number;
  /** URI to return the next page of an ordered list ("null" indicates no additional results are available) */
  next_page: string | null;
  /** URI to return the previous page of an ordered list ("null" indicates no additional results are available) */
  previous_page: string | null;
  /** Token to return the next page of an ordered list ("null" indicates no additional results are available) */
  next_page_token: string | null;
  /** Token to return the previous page of an ordered list ("null" indicates no additional results are available) */
  previous_page_token: string | null;
};

/** Activity log response */
export type ActivityLogListActivityLogEntriesResponse200 = {
  /** The set of activity log entries matching the criteria */
  collection: (Entry)[];
  pagination: Pagination;
  /** The date and time of the newest entry (format: "2020-01-02T03:04:05.678Z") in the collection array. */
  last_event_time?: string | null;
  /** Total number of records based on search criteria */
  total_count: number;
  /** If there are more search results than the total_count field indicates, pagination will continue to return results past the total_count field value. */
  exceeds_max_total_count: boolean;
};

/** The type of this Availability Rule; can be "wday" or a specific "date". */
export type AvailabilityRuleType = "wday" | "date";

export type AvailabilityRuleIntervalsItems = {
  /** Format: `"hh:mm"` */
  from: string;
  /** Format: `"hh:mm"` */
  to: string;
};

/** The day of the week for which this Rule should be applied to. Required when type is "wday". */
export type AvailabilityRuleWday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

/** The rules for an availability schedule. When creating or updating a schedule, you must include exactly one wday rule for each day of the week (sunday through saturday). date rules are optional overrides on top of the weekly rules.  - When type is "wday", the wday field is required and date must be omitted. - When type is "date", the date field is required and wday must be omitted. */
export type AvailabilityRule = {
  /** The type of this Availability Rule; can be "wday" or a specific "date". */
  type: AvailabilityRuleType;
  /** The intervals to be applied to this Rule. Each interval represents when booking a meeting is allowed. If the interval array is empty, then there is no booking availability for that day. Time is in 24h format (i.e. "17:30") and local to the timezone in the Availability Schedule. */
  intervals: (AvailabilityRuleIntervalsItems)[];
  /** The day of the week for which this Rule should be applied to. Required when type is "wday". */
  wday?: AvailabilityRuleWday;
  /** A specific date that this should be applied to (i.e. "2030-12-31"). Required when type is "date". Format `YYYY-MM-DD`. */
  date?: string;
};

/** The availability schedule set by the user. */
export type AvailabilitySchedule = {
  /** A URI reference to this Availability Schedule. */
  uri: string;
  /** This is the default Availability Schedule in use. */
  default: boolean;
  /** The name of this Availability Schedule. */
  name: string;
  /** A URI reference to a User. */
  user: string;
  /** The timezone for which this Availability Schedule is originated in. */
  timezone: string;
  /** The rules of this Availability Schedule. */
  rules: (AvailabilityRule)[];
};

export type AvailabilityCreateUserAvailabilityScheduleResponse201 = {
  resource: AvailabilitySchedule;
};

export type AvailabilityGetUserAvailabilityScheduleResponse200 = {
  resource: AvailabilitySchedule;
};

/** The setting for event type availability specifies if all hosts follow the same schedule or if each host has their own unique schedule on the event type. */
export type EventTypeAvailabilityScheduleAvailabilitySetting = "host";

export type EventTypeAvailabilityScheduleAvailabilityRule = {
  /** The timezone for which this Event Type Availability Schedule is originated in. */
  timezone?: string;
  /** Canonical reference (unique identifier) for the Availability Schedule that is referenced in the Event Type. */
  uri?: string;
  /** The name of the Availability Schedule that is referenced in the Event Type. */
  name?: string | null;
  /** A URI reference to a user to be returned if availability_setting is not 'all' */
  user?: string;
  rules?: (AvailabilityRule)[];
};

/** A configuration for an Event Type Availability Schedule */
export type EventTypeAvailabilitySchedule = {
  /** The URI of the event type associated with the Event Type Availability Schedule */
  event_type?: string;
  /** The setting for event type availability specifies if all hosts follow the same schedule or if each host has their own unique schedule on the event type. */
  availability_setting?: EventTypeAvailabilityScheduleAvailabilitySetting;
  availability_rule?: EventTypeAvailabilityScheduleAvailabilityRule;
};

export type AvailabilityGetEventTypeAvailabilityResponse200 = {
  collection: (EventTypeAvailabilitySchedule)[];
  pagination: Pagination;
};

/** Meeting limits on one Event Type. */
export type EventTypeMeetingLimits = {
  /** URI of the Event Type these limits belong to. */
  event_type: string;
  /** Most times this Event Type can be booked in a day. `null` when no daily limit is set. A set value is a whole number from 1 to 9999. */
  daily_limit: number | null;
  /** Most times this Event Type can be booked in a week. `null` when no weekly limit is set. A set value is a whole number from 1 to 9999. */
  weekly_limit: number | null;
  /** Most times this Event Type can be booked in a month. `null` when no monthly limit is set. A set value is a whole number from 1 to 9999. */
  monthly_limit: number | null;
};

export type AvailabilityListEventTypeMeetingLimitsResponse200 = {
  collection: (EventTypeMeetingLimits)[];
};

export type AvailabilityListUserAvailabilitySchedulesResponse200 = {
  collection: (AvailabilitySchedule)[];
};

/** Indicates whether the scheduled event is internal ('calendly' or 'reserved') or external */
export type UserBusyTimeType = "calendly" | "reserved" | "external";

export type UserBusyTimeEvent = {
  /** The uri associated with the calendly scheduled event */
  uri: string;
};

/** An internal or external scheduled event for a given user */
export type UserBusyTime = {
  /** Indicates whether the scheduled event is internal ('calendly' or 'reserved') or external */
  type: UserBusyTimeType;
  /** The start time of the scheduled event in UTC time */
  start_time: string;
  /** The end time of the scheduled event in UTC time */
  end_time: string;
  /** The start time of the calendly event, as calculated by any "before" buffer set by the user */
  buffered_start_time?: string;
  /** The end time of the calendly event, as calculated by any "after" buffer set by the user */
  buffered_end_time?: string;
  event?: UserBusyTimeEvent;
};

/** Service Response */
export type AvailabilityListUserBusyTimesResponse200 = {
  /** The set of internal and external scheduled calendar events matching the criteria */
  collection: (UserBusyTime)[];
};

/** A holiday from Calendly's predefined list for the user's country, and whether the user observes it. The response does not include a `uri` field. */
export type UserHoliday = {
  /** Calendly's identifier for the holiday, including its country, for example `US.IND`. Unique across countries. */
  key: string;
  /** Holiday name, for example Independence Day. */
  name: string;
  /** ISO 3166-1 alpha-2 code of the holiday's country, for example `US`. */
  country: string;
  /** Whether the user observes this holiday. When `true`, the user is unavailable on `next_date` for every schedule and Event Type, and date-specific hours on that date do not open any time. */
  enabled: boolean;
  /** Next date the holiday is observed, in `YYYY-MM-DD` format. */
  next_date: string;
  /** `true` when `next_date` has been moved from the holiday's actual date, for example to the nearest weekday. */
  observed: boolean;
};

export type AvailabilityListUserHolidaysResponse200 = {
  /** The holidays for the user that you specify in `user` in their holiday country. Calendly returns at most one entry per predefined holiday in that country, so the array has fewer than 100 items. The response is not paginated. It does not support `count`, `page_token`, or a `pagination` object. */
  collection: (UserHoliday)[];
};

/** Host-level meeting limits for a user across all of their Event Types. */
export type UserMeetingLimits = {
  /** URI of the user these limits belong to. */
  user: string;
  /** Most meetings the user can be booked into in a day, across all of their Event Types. `null` when no daily limit is set. A set value is a whole number from 1 to 9999. */
  daily_limit: number | null;
  /** Most meetings the user can be booked into in a week, across all of their Event Types. `null` when no weekly limit is set. A set value is a whole number from 1 to 9999. */
  weekly_limit: number | null;
  /** Most meetings the user can be booked into in a month, across all of their Event Types. `null` when no monthly limit is set. A set value is a whole number from 1 to 9999. */
  monthly_limit: number | null;
};

export type AvailabilityListUserMeetingLimitsResponse200 = {
  collection: (UserMeetingLimits)[];
};

/** Send exactly one mode. On the request, `availability_rule.uri` is deprecated and ignored. Use `user_availability_schedule` in Named schedule mode.  **Named schedule mode** — Send `user_availability_schedule` and optionally `user`. Do not send `timezone` or `rules`.  **Custom hours mode** — Send `timezone` and optionally `rules`. Do not send `user_availability_schedule`.  Send both modes or send neither mode. The API returns 400. */
export type EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule = {
  /** URI of an existing User Availability Schedule to apply to the selected host. Use this field in Named schedule mode only. Do not send `timezone` or `rules` with this field. The schedule is not copied or changed. The schedule must belong to the selected host; otherwise the API returns 404. If the host already uses that schedule, the API returns 200 OK with no change. */
  user_availability_schedule?: string;
  /** The timezone for which this Event Type Availability Schedule is originated in. Use this field in Custom hours mode. Do not send `user_availability_schedule` with this field. */
  timezone?: string;
  /** Deprecated. Use `user_availability_schedule`. The API ignores this field on the request. */
  uri?: string;
  /** The rules for an availability schedule. Use in Custom hours mode only. Do not send with `user_availability_schedule`.<br>  <span style="color:red">Warning: </span>Updating rules will overwrite all existing rules for the event type. Use the GET endpoint to first retrieve the existing rules and then pass the modified rules to the rules object. */
  rules?: (AvailabilityRule)[];
  /** Host whose availability is changed. Defaults to the authenticated user. An admin or org owner must send this field when they update a specific host. If you are not an admin or org owner and you send another user, the API returns 403. A user that does not exist returns 404. If an admin or org owner sends a user who is not a host on the Event Type, the API returns 400. If you omit this field and the authenticated user is not a host on the Event Type, the API returns 400. */
  user?: string;
};

/** By default every host on the Event Type shares an identical schedule. */
export type EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilitySetting = "host";

export type AvailabilityUpdateEventTypeAvailabilityResponse200 = {
  resource: EventTypeAvailabilitySchedule;
};

export type AvailabilityUpdateEventTypeMeetingLimitsResponse200 = {
  resource: EventTypeMeetingLimits;
};

export type AvailabilityUpdateUserAvailabilityScheduleResponse200 = {
  resource: AvailabilitySchedule;
};

export type AvailabilityUpdateUserHolidayResponse200 = {
  resource: UserHoliday;
};

export type AvailabilityUpdateUserMeetingLimitsResponse200 = {
  resource: UserMeetingLimits;
};

/** The contacts to add to or remove from a List. Other fields are rejected. */
export type ContactListMembershipsRequest = {
  /** Contact URIs. Minimum 1, maximum 500. A contact that appears more than once is processed once. */
  contacts: (string)[];
};

/** The result of adding contacts to a List. This is a result payload, not an addressable resource. URIs are listed only for contacts that were not added. */
export type ContactListMembershipAddResult = {
  /** The number of contacts that were added. This includes contacts that were on the List before, were removed, and are now added again. */
  added: number;
  /** The number of contacts that were already on the List. Nothing changed for them. */
  already_present: number;
  /** The number of contacts that do not exist or that the user cannot access. The other contacts were still processed. */
  invalid: number;
  /** The number of contacts whose write failed. You can safely retry them. */
  failed: number;
  /** The URIs of the contacts that were already on the List. */
  already_present_contacts: (string)[];
  /** The URIs of the invalid contacts. */
  invalid_contacts: (string)[];
  /** The URIs of the contacts whose write failed. Send them again to retry. */
  failed_contacts: (string)[];
};

export type ContactsAddContactsToStaticListResponse200 = {
  resource: ContactListMembershipAddResult;
};

/** An email address for a contact. Exactly one entry in the emails array must have is_primary true. */
export type Email = {
  /** Email address. */
  email: string;
  /** Whether this is the primary email. */
  is_primary: boolean;
};

/** A phone number associated with a contact. */
export type PhoneNumber = {
  /** Phone number. */
  phone_number: string;
};

/** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
export type ContactsPostRequestBodyContentApplicationJsonSchemaCustomFieldsItemsValue = string | number | boolean | (string)[];

export type ContactsPostRequestBodyContentApplicationJsonSchemaCustomFieldsItems = {
  /** Unique identifier of the custom field definition. */
  uuid: string;
  /** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
  value: ContactsPostRequestBodyContentApplicationJsonSchemaCustomFieldsItemsValue | null;
};

/** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
export type ContactCustomFieldValue = string | number | boolean | (string)[];

/** A custom field value on a Contact. `uri` is the custom field definition URI. `label` is derived from the custom field definition's name. */
export type ContactCustomField = {
  /** Canonical URI of the custom field definition this value belongs to. */
  uri: string;
  /** User-facing display name of the custom field (for readability). */
  label?: string;
  /** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
  value: ContactCustomFieldValue | null;
};

/** Information about a contact. */
export type Contact = {
  /** Canonical reference (unique identifier) for the contact. */
  uri: string;
  /** URL for an authorized Calendly user to open this contact in the Calendly web app. Requires authentication and access to the contact. */
  app_url: string;
  /** The contact's email addresses. Max 10. */
  emails: (Email)[];
  /** The contact's name (human-readable format). */
  name?: string | null;
  /** The contact's phone numbers. Max 10. */
  phone_numbers?: (PhoneNumber)[];
  /** The time zone to use when presenting time to the contact. */
  timezone?: string | null;
  /** The contact's job title. */
  job_title?: string | null;
  /** The contact's company name. */
  company?: string | null;
  /** The contact's two letter country code. *(ISO 3166-1 alpha-2)* */
  country?: string | null;
  /** The contact's state, province, or region. */
  state?: string | null;
  /** The contact's city. */
  city?: string | null;
  /** The URL of the contact's LinkedIn profile. */
  linkedin?: string | null;
  /** The contact's custom field values. */
  custom_fields?: (ContactCustomField)[];
  /** The moment when the contact was created (e.g. "2026-01-15T18:01:09Z") */
  created_at: string;
  /** The moment when the contact was last updated (e.g. "2026-01-15T18:01:09Z") */
  updated_at: string;
  /** The timestamp of the earliest email exchanged with the contact. Always `null` immediately after a contact is created. */
  first_email_date?: string | null;
  /** The timestamp of the most recent email exchanged with the contact. Always `null` immediately after a contact is created. */
  last_email_date?: string | null;
  /** The timestamp of the next upcoming meeting scheduled with the contact. Always `null` immediately after a contact is created. */
  next_meeting_date?: string | null;
  /** The timestamp of the most recent meeting held with the contact. Always `null` immediately after a contact is created. */
  last_meeting_date?: string | null;
  /** The timestamp of the most recent interaction (email or meeting) with the contact. Always `null` immediately after a contact is created. */
  last_interaction_date?: string | null;
};

export type ContactsCreateContactResponse201 = {
  resource: Contact;
};

/** Field type. Supported values: - `text`: A text value. - `number`: A numeric value. - `currency`: A monetary amount in the specified currency. Send `currency` with this value. - `tags`: A list of text labels. - `date`: A calendar date. - `single_select`: One value from the field's configured options. Send `options` with this value.  System-generated `invitee_question` fields cannot be created. */
export type CreateContactCustomFieldDefinitionRequestFieldType = "text" | "number" | "currency" | "tags" | "date" | "single_select";

export type CreateContactCustomFieldDefinitionRequestOptionsItems = {
  /** Option label. The value must contain a non-whitespace character. Duplicate labels are allowed. */
  label: string;
};

/** Fields to create a contact custom field definition. Other fields are rejected. */
export type CreateContactCustomFieldDefinitionRequest = {
  /** Display name. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. */
  label: string;
  /** Field type. Supported values: - `text`: A text value. - `number`: A numeric value. - `currency`: A monetary amount in the specified currency. Send `currency` with this value. - `tags`: A list of text labels. - `date`: A calendar date. - `single_select`: One value from the field's configured options. Send `options` with this value.  System-generated `invitee_question` fields cannot be created. */
  field_type: CreateContactCustomFieldDefinitionRequestFieldType;
  /** Required only for `currency` fields. Supported codes are `USD`, `EUR`, `GBP`, `JPY`, `CHF`, `CAD`, `AUD`, `CNY`, `SGD`, `INR`, and `KRW`. Codes are not case-sensitive. The response uses uppercase. Other field types reject this field. */
  currency?: string;
  /** Required only for `single_select` fields. Supply 1 to 10 label-only objects in display order. Duplicate labels are allowed. The server assigns option UUIDs. Other field types reject this field. */
  options?: (CreateContactCustomFieldDefinitionRequestOptionsItems)[];
};

/** Calendly custom field kind, which determines both input behavior and the expected value type. */
export type ContactCustomFieldDefinitionFieldType = "text" | "number" | "currency" | "tags" | "date" | "single_select" | "invitee_question";

export type ContactCustomFieldOption = {
  /** Unique identifier for the option. Used in Contact `custom_fields` entries when `field_type` is `single_select`. */
  uuid: string;
  /** User-facing display label for the option. */
  label: string;
  /** Display color for the option. `null` when no color is set. */
  color: string | null;
  /** Whether the option is active and selectable. */
  is_active: boolean;
};

export type ContactCustomFieldSourceType = "event_type_invitee_question";

/** Source metadata for system-generated fields, such as invitee questions. */
export type ContactCustomFieldSource = {
  type: ContactCustomFieldSourceType;
  event_type_uri?: string;
  question?: string;
};

/** A custom field definition describes the schema for a field that can be applied to Contacts. */
export type ContactCustomFieldDefinition = {
  /** Canonical URI of the custom field definition. */
  uri: string;
  /** User-facing display name. */
  label: string;
  /** Calendly custom field kind, which determines both input behavior and the expected value type. */
  field_type: ContactCustomFieldDefinitionFieldType;
  /** Allowed options for `single_select` fields. Returned in configured display order. */
  options?: (ContactCustomFieldOption)[];
  /** ISO currency code for currency fields, if applicable. */
  currency?: string;
  /** Source metadata for system-generated fields. Present when `field_type` is `invitee_question`. */
  source?: ContactCustomFieldSource;
  /** Creation timestamp. */
  created_at: string;
  /** Last update timestamp. */
  updated_at: string;
};

export type ContactsCreateContactCustomFieldDefinitionResponse201 = {
  resource: ContactCustomFieldDefinition;
};

/** Fields to create a List. Other fields are rejected. */
export type CreateContactListRequest = {
  /** The name of the List. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. It must not match the name of another List. The match ignores case, accents, and leading and trailing spaces. */
  name: string;
  /** Contacts to add to the new List, as contact URIs. Maximum 500. A contact that appears more than once is added once. */
  contacts?: (string)[];
};

/** Always `static_list`. You cannot create a View with this API. */
export type ContactListCreatedType = "static_list";

/** The created `static_list`, with the result of adding the initial contacts. */
export type ContactListCreated = {
  /** Canonical reference (unique identifier) for the contact list. */
  uri: string;
  /** The name of the List. */
  name: string;
  /** Always `static_list`. You cannot create a View with this API. */
  type: ContactListCreatedType;
  /** The number of contacts on the List after the initial contacts are added. */
  contact_count: number;
  membership_result: ContactListMembershipAddResult;
};

export type ContactsCreateContactListResponse201 = {
  resource: ContactListCreated;
};

/** Fields to create a note. Other fields are rejected. Send a `title`, a `body`, or both. At least one of them must contain a character that is not whitespace, or the request returns 400. */
export type CreateNoteRequest = {
  /** The URI of the contact that the note is about. */
  contact: string;
  /** The title of the note. Leading and trailing whitespace is removed. After that, the maximum length is 255 characters. Some emoji and other symbols count as 2. Omit it, send `null`, or send an empty string for no title. */
  title?: string | null;
  /** The plain-text content of the note. Leading and trailing whitespace is removed. After that, the maximum length is 10,000 characters. Omit it, send `null`, or send an empty string for no body. */
  body?: string | null;
  /** When the reminder is due, as an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Omit it or send `null` for no reminder. */
  remind_at?: string | null;
};

/** A note that a user wrote about a contact. Only the user who owns a note can see it. */
export type Note = {
  /** Canonical reference (unique identifier) for the note. */
  uri: string;
  /** The title of the note. `null` if the note has no title. Maximum 255 characters. Some emoji and other symbols count as 2. */
  title: string | null;
  /** The plain-text content of the note. `null` if the note has no body. Maximum 10,000 characters. */
  body: string | null;
  /** The URI of the contact that the note is about. `null` only for a note that has no contact. List Notes returns these notes only when you do not send `contact`. */
  contact: string | null;
  /** When the reminder is due. `null` if the note has no reminder. */
  remind_at: string | null;
  /** When the reminder was completed. `null` if the reminder is not complete or the note has no reminder. */
  completed_at: string | null;
  /** When the note was created. */
  created_at: string;
  /** When the note or its reminder was last changed. */
  updated_at: string;
};

export type ContactsCreateNoteResponse201 = {
  resource: Note;
};

export type ContactsGetContactResponse200 = {
  resource: Contact;
};

export type ContactsGetContactCustomFieldDefinitionResponse200 = {
  resource: ContactCustomFieldDefinition;
};

/** `static_list` for a List. `dynamic_view` for a View. */
export type ContactListType = "static_list" | "dynamic_view";

/** A saved grouping of contacts. A `static_list` (a List in Calendly) contains the contacts that a user adds and removes. A `dynamic_view` (a View in Calendly) is defined by saved filters, so its contacts change automatically. */
export type ContactList = {
  /** Canonical reference (unique identifier) for the contact list. */
  uri: string;
  /** The name of the List or View. */
  name: string;
  /** `static_list` for a List. `dynamic_view` for a View. */
  type: ContactListType;
  /** The number of contacts in the List or View. For a List (`static_list`), the number of members. For a View (`dynamic_view`), the number of contacts that currently match the saved filters of the View. `null` when the count is not available, for example when the count times out. */
  contact_count: number | null;
};

export type ContactsGetContactListResponse200 = {
  resource: ContactList;
};

export type ContactsGetNoteResponse200 = {
  resource: Note;
};

export type ContactsListContactCustomFieldDefinitionsResponse200 = {
  collection: (ContactCustomFieldDefinition)[];
};

export type ContactListsGetParametersType = "static_list" | "dynamic_view";

export type ContactsListContactListsResponse200 = {
  collection: (ContactList)[];
  pagination: Pagination;
};

export type ContactsListContactsResponse200 = {
  collection: (Contact)[];
  pagination: Pagination;
};

export type ContactsListNotesResponse200 = {
  collection: (Note)[];
  pagination: Pagination;
};

/** The result of removing contacts from a List. This is a result payload, not an addressable resource. URIs are listed only for contacts that were not removed. */
export type ContactListMembershipRemoveResult = {
  /** The number of contacts that were removed. */
  removed: number;
  /** The number of contacts that were not on the List. Nothing changed for them. */
  not_present: number;
  /** The number of contacts that do not exist or that the user cannot access. The other contacts were still processed. */
  invalid: number;
  /** The number of contacts whose write failed. You can safely retry them. */
  failed: number;
  /** The URIs of the contacts that were not on the List. */
  not_present_contacts: (string)[];
  /** The URIs of the invalid contacts. */
  invalid_contacts: (string)[];
  /** The URIs of the contacts whose write failed. Send them again to retry. */
  failed_contacts: (string)[];
};

export type ContactsRemoveContactsFromStaticListResponse200 = {
  resource: ContactListMembershipRemoveResult;
};

/** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
export type ContactsUuidPatchRequestBodyContentApplicationJsonSchemaCustomFieldsItemsValue = string | number | boolean | (string)[];

export type ContactsUuidPatchRequestBodyContentApplicationJsonSchemaCustomFieldsItems = {
  /** Unique identifier of the custom field definition. */
  uuid: string;
  /** The custom field value; the accepted type is set by the field definition's `field_type`. `text` and `single_select` take a string (`single_select` must equal one of the definition's option `uuid`s or option `label`s. Label matching is exact and case-sensitive. If more than one option has the same label, a label value is rejected; send the option `uuid` instead. An invalid value returns an error that lists the valid options); `number` takes a number; `boolean` takes a boolean; `currency` takes a number amount in the field definition's currency (not minor/cent units; the ISO currency code lives on the field definition, not on this entry); `date` takes a string in ISO 8601 date format (`YYYY-MM-DD`); `tags` takes an array of strings. Scalar fields reject array values, and `tags` rejects non-array values. */
  value: ContactsUuidPatchRequestBodyContentApplicationJsonSchemaCustomFieldsItemsValue | null;
};

export type ContactsUpdateContactResponse200 = {
  resource: Contact;
};

/** Fields to rename a List or View. Other fields are rejected. */
export type UpdateContactListRequest = {
  /** The new name. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. A List name must not match the name of another List. A View name can match another name. */
  name: string;
};

export type ContactsUpdateContactListResponse200 = {
  resource: ContactList;
};

export type DataComplianceDeleteInviteeDataResponse202 = { [key: string]: unknown };

export type DataComplianceDeleteScheduledEventDataResponse202 = { [key: string]: unknown };

/** Minutes blocked before each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. Defaults to 0 when omitted. */
export type EventTypesPostRequestBodyContentApplicationJsonSchemaBeforeBuffer = "0" | "5" | "10" | "15" | "30" | "45" | "60" | "90" | "120" | "150" | "180";

/** Minutes blocked after each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. Defaults to 0 when omitted. */
export type EventTypesPostRequestBodyContentApplicationJsonSchemaAfterBuffer = "0" | "5" | "10" | "15" | "30" | "45" | "60" | "90" | "120" | "150" | "180";

export type LocationConfigurationKind = "ask_invitee" | "custom" | "google_conference" | "gotomeeting_conference" | "inbound_call" | "microsoft_teams_conference" | "outbound_call" | "physical" | "webex_conference" | "zoom_conference";

/** A configuration for an EventType's location */
export type LocationConfiguration = {
  kind?: LocationConfigurationKind;
  location?: string;
  additional_info?: string;
  phone_number?: string;
};

/** The locale on the event type, used to determine the language of the event type's scheduling page */
export type EventTypesPostRequestBodyContentApplicationJsonSchemaLocale = "de" | "en" | "es" | "fr" | "it" | "nl" | "pt" | "uk";

/** Indicates if the event type is for a poll or an instant booking */
export type EventTypeBookingMethod = "instant" | "poll";

/** The type of response that the invitee provides to the custom question; can be one or multiple lines of text, a phone number, or single- or multiple-select. */
export type EventTypeCustomQuestionType = "string" | "text" | "phone_number" | "single_select" | "multi_select";

export type EventTypeCustomQuestion = {
  /** The custom question that the host created for the event type. */
  name: string;
  /** The type of response that the invitee provides to the custom question; can be one or multiple lines of text, a phone number, or single- or multiple-select. */
  type: EventTypeCustomQuestionType;
  /** The numerical position of the question on the event booking page after the name and email address fields. */
  position: number;
  /** true if the question created by the host is turned ON and visible on the event booking page; false if turned OFF and invisible on the event booking page. */
  enabled: boolean;
  /** true if a response to the question created by the host is required for invitees to book the event type; false if not required. */
  required: boolean;
  /** The invitee’s option(s) for single_select or multi_select type of responses. */
  answer_choices: (string)[];
  /** true if the custom question lets invitees record a written response in addition to single-select or multiple-select type of responses; false if it doesn’t. */
  include_other: boolean;
  /** The unique identifier of the custom question. It does not change when the question is renamed or moved. It is not included for a managed Event Type, for a member's copy of a managed Event Type, or in webhook payloads. */
  uuid?: string;
};

/** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. - `moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Every calendar day counts toward the window. - `available_moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Only Monday through Friday count toward the window; weekends are excluded. - `unlimited`: invitees can book with no date range limit.  [Shares](/api-docs/calendly-api/shares/create-share) use the same values. Only Update Event Type returns this field. */
export type EventTypePeriodType = "available_moving" | "moving" | "fixed" | "unlimited";

/** Indicates if the event type is "solo" (belongs to an individual user) or "group" */
export type EventTypeKind = "solo" | "group";

/** The locale on the event type, used to determine the language of the event type's scheduling page */
export type EventTypeLocale = "en" | "fr" | "es" | "de" | "nl" | "pt" | "it" | "uk";

/** Indicates if the event type is "round robin" (alternates between hosts) or "collective" (invitees pick a time when all participants are available) or “multi-pool” (considers availability delineated by pools of participants) or "null" (the event type doesn’t consider the availability of a group participants) */
export type EventTypePoolingType = "round_robin" | "collective" | "multi_pool";

/** Indicates if the profile belongs to a "user" (individual) or "team" */
export type ProfileType = "User" | "Team";

/** The publicly visible profile of a User or a Team that's associated with the Event Type (note: some Event Types don't have profiles) */
export type Profile = {
  /** Indicates if the profile belongs to a "user" (individual) or "team" */
  type: ProfileType;
  /** Human-readable name for the profile of the user that's associated with the event type */
  name: string;
  /** The unique reference to the user associated with the profile */
  owner: string;
};

/** Indicates if the event type is "AdhocEventType" (ad hoc event) or "StandardEventType" (standard event type) */
export type EventTypeType = "StandardEventType" | "AdhocEventType";

/** A configuration for an Event Type */
export type EventType = {
  /** Indicates if the event is active or not. */
  active: boolean;
  /** Indicates if this event type is managed by an organization admin */
  admin_managed: boolean;
  /** Indicates if the event type is for a poll or an instant booking */
  booking_method: EventTypeBookingMethod;
  /** The hexadecimal color value of the event type's scheduling page */
  color: string;
  /** The moment the event type was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  custom_questions: (EventTypeCustomQuestion)[];
  /** The moment the event type was deleted (e.g. "2020-01-02T03:04:05.678123Z"). Since event types can be deleted but their scheduled events remain it's useful to fetch a deleted event type when you still require event type data for a scheduled event. */
  deleted_at: string | null;
  /** The event type's description (formatted with HTML) */
  description_html: string | null;
  /** The event type's description (in non formatted text) */
  description_plain: string | null;
  /** The length of sessions booked with this event type */
  duration: number;
  /** Array of duration options. Always null for adhoc event types. */
  duration_options: unknown[] | null;
  /** How often available start times are offered, in minutes. For example, 15 offers 9:00, 9:15, 9:30. The value is `null` for one-off Event Types (`type` is `AdhocEventType`). */
  start_time_increment: number | null;
  /** Minutes blocked before each meeting so nothing is booked right up against it. 0 means no buffer. */
  before_buffer: number;
  /** Minutes blocked after each meeting. 0 means no buffer. */
  after_buffer: number;
  /** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. - `moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Every calendar day counts toward the window. - `available_moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Only Monday through Friday count toward the window; weekends are excluded. - `unlimited`: invitees can book with no date range limit.  [Shares](/api-docs/calendly-api/shares/create-share) use the same values. Only Update Event Type returns this field. */
  period_type?: EventTypePeriodType;
  /** How far in the future invitees can book, in minutes. Applies when `period_type` is `moving` or `available_moving`. `null` when `period_type` is `fixed` or `unlimited`. Only Update Event Type returns this field. */
  max_booking_time?: number | null;
  /** The first date that invitees can book when `period_type` is `fixed`. Format: `YYYY-MM-DD`. `null` when `period_type` is not `fixed`. Only Update Event Type returns this field. */
  start_date?: string | null;
  /** The last date that invitees can book when `period_type` is `fixed`. Format: `YYYY-MM-DD`. `null` when `period_type` is not `fixed`. Only Update Event Type returns this field. */
  end_date?: string | null;
  /** Minimum notice, in seconds. Invitees cannot book a meeting that starts sooner than this. 0 when there is no minimum notice. Applies to every `period_type`. Only Update Event Type returns this field. */
  min_booking_time?: number;
  /** The IANA time zone that invitees see times in, for example `America/Los_Angeles`. `null` when invitees see times in their own time zone. Only Update Event Type returns this field. */
  locked_timezone?: string | null;
  /** Contents of a note that may be associated with the event type */
  internal_note: string | null;
  is_paid: boolean;
  /** Indicates if the event type is "solo" (belongs to an individual user) or "group" */
  kind: EventTypeKind;
  /** The locale on the event type, used to determine the language of the event type's scheduling page */
  locale: EventTypeLocale;
  /** Configuration information for each possible location for this Event Type */
  locations: unknown[] | null;
  /** The event type name (in human-readable format) */
  name: string | null;
  /** Indicates if the event type is "round robin" (alternates between hosts) or "collective" (invitees pick a time when all participants are available) or “multi-pool” (considers availability delineated by pools of participants) or "null" (the event type doesn’t consider the availability of a group participants) */
  pooling_type: EventTypePoolingType | null;
  /** Position order of Event Type, starting with 0 (for display purposes) */
  position: number;
  profile: Profile;
  /** The URL of the user’s scheduling site where invitees book this event type */
  scheduling_url: string;
  /** Indicates if the event type is hidden on the owner's main scheduling page */
  secret: boolean;
  /** The portion of the event type's URL that identifies a specific web page (in a human-readable format) */
  slug: string | null;
  /** Indicates if the event type is "AdhocEventType" (ad hoc event) or "StandardEventType" (standard event type) */
  type: EventTypeType;
  /** The moment the event type was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** Canonical reference (unique identifier) for the event type */
  uri: string;
};

export type EventTypesCreateEventTypeResponse201 = {
  resource: EventType;
};

export type DateRangeType = "date_range";

/** Only allow scheduling within a specified date range */
export type DateRange = {
  type: DateRangeType;
  /** Availability start - Must be before end_date. Format: YYYY-MM-DD */
  start_date: string;
  /** Availability end - Must be a date in the future and less than 365 days in the future from start_date. Format: YYYY-MM-DD */
  end_date: string;
};

export type DaysInFutureType = "days_in_future";

/** Only allow scheduling for N days into the future from now */
export type DaysInFuture = {
  type: DaysInFutureType;
  days: number;
  /** Excludes weekends and only counts Monday - Friday */
  only_weekdays: boolean;
};

export type SpotsType = "spots";

export type SpotsSpotsItems = {
  /** The first time a spot can be scheduled */
  start_time: string;
  /** The last time a spot can be scheduled */
  end_time: string;
};

/** Only allow scheduling with dedicated time spots */
export type Spots = {
  type: SpotsType;
  spots: (SpotsSpotsItems)[];
};

export type OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaDateSetting = DateRange | DaysInFuture | Spots;

export type AdhocCustomLocationKind = "custom";

/** Information for a Custom Location */
export type AdhocCustomLocation = {
  kind: AdhocCustomLocationKind;
  location?: string;
};

export type AdhocGoogleConferenceKind = "google_conference";

/** Information for a Google Conference */
export type AdhocGoogleConference = {
  kind: AdhocGoogleConferenceKind;
};

export type AdhocGotoMeetingConferenceKind = "gotomeeting_conference";

/** Information for a GotoMeeting Conference */
export type AdhocGotoMeetingConference = {
  kind: AdhocGotoMeetingConferenceKind;
};

export type AdhocInPersonMeetingKind = "physical";

/** Information for an In Person Meeting */
export type AdhocInPersonMeeting = {
  kind: AdhocInPersonMeetingKind;
  location?: string;
  additional_info?: string;
};

export type AdhocInboundCallKind = "inbound_call";

/** Information for an Inbound Call */
export type AdhocInboundCall = {
  kind: AdhocInboundCallKind;
  phone_number: string;
  additional_info?: string;
};

export type AdhocInviteeSpecifiedLocationKind = "ask_invitee";

/** Information for an Invitee Specified Location */
export type AdhocInviteeSpecifiedLocation = {
  kind: AdhocInviteeSpecifiedLocationKind;
  location?: string;
};

export type AdhocMicrosoftTeamsConferenceKind = "microsoft_teams_conference";

/** Information for a Microsoft Teams Conference */
export type AdhocMicrosoftTeamsConference = {
  kind: AdhocMicrosoftTeamsConferenceKind;
};

export type AdhocOutboundCallKind = "outbound_call";

/** Information about an Outbound Call */
export type AdhocOutboundCall = {
  kind: AdhocOutboundCallKind;
};

export type AdhocWebExConferenceKind = "webex_conference";

/** Information about a WebEx Conference */
export type AdhocWebExConference = {
  kind: AdhocWebExConferenceKind;
};

export type AdhocZoomConferenceKind = "zoom_conference";

/** Information about a Zoom Conference */
export type AdhocZoomConference = {
  kind: AdhocZoomConferenceKind;
};

export type OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaLocation = AdhocCustomLocation | AdhocGoogleConference | AdhocGotoMeetingConference | AdhocInPersonMeeting | AdhocInboundCall | AdhocInviteeSpecifiedLocation | AdhocMicrosoftTeamsConference | AdhocOutboundCall | AdhocWebExConference | AdhocZoomConference;

export type EventTypesCreateOneOffEventTypeResponse201 = {
  resource: EventType;
};

export type EventTypesGetEventTypeResponse200 = {
  resource: EventType;
};

/** A machine-readable reason that a candidate time slot is unavailable */
export type EventTypeUnavailabilityReason = {
  /** Stable reason code for the unavailability. Known codes include: - `CALENDAR`: A connected calendar conflict makes this time unavailable. - `NOCAL`: No eligible connected calendar is available to evaluate this time. - `DAYMAX`: A daily booking limit prevents this time from being booked. - `DURATION`: The configured Event Type duration cannot fit within the   available window. - `MONTHMAX`: A monthly booking limit prevents this time from being booked. - `RANGE`: The time falls outside the Event Type's configured booking range. - `TOOSOON`: The time is inside the Event Type's minimum-notice window. - `WEEKMAX`: A weekly booking limit prevents this time from being booked. - `EVENT`: Another booking of this Event Type blocks this time. - `GROUP`: The group event has reached its attendee limit. - `OVERLAP`: Another Calendly event conflicts with this time. - `HOLIDAY`: An observed holiday makes this time unavailable. - `USER_EVENT_LIMITS`: A host-level meeting limit prevents this time from   being booked. - `HOSTS`: Host eligibility or host availability prevents this time from being   booked. - `ROUNDROBIN`: Round Robin assignment rules prevent an eligible host from   being selected for this time. - `UNFAIR`: Fairness or distribution rules prevent this host from being   selected for this time. - `BUFFER`: A configured buffer around another meeting prevents this time   from being booked. - `PAST`: The requested time is in the past. - `RESERVED`: A reserved time or hold prevents this time from being booked. */
  code: string;
};

/** A candidate meeting time slot for the given Event Type */
export type EventTypeAvailableTime = {
  /** `available` when invitees can book the slot. `unavailable` when the slot cannot be booked. Responses that do not request unavailable slots contain only `available` entries. */
  status: string;
  /** Remaining invitees for this time slot when `status` is `available`. For a Group Event Type, more than one invitee can book in this available time. For all other Event Types, only one invitee can book in this available time. This value does not mean the slot can be booked. Use `status` to determine whether invitees can book the slot. When `status` is `unavailable`, this value can be greater than `0`. */
  invitees_remaining: number;
  /** The moment the event was scheduled to start in UTC time */
  start_time: string;
  /** The URL of the user’s scheduling site for this Event Type at this time. When `status` is `available`, invitees can book through this URL. This URL does not mean the slot can be booked. Use `status` to determine whether invitees can book the slot. When `status` is `unavailable`, the API still returns a URL. */
  scheduling_url: string;
  /** Reasons the slot is unavailable. The API includes this field on `unavailable` entries when it can determine at least one reason. The API can omit the field or return an empty array when it cannot determine a reason. Reason order has no meaning. */
  unavailability_reasons?: (EventTypeUnavailabilityReason)[];
};

/** Service Response */
export type EventTypesListEventTypeAvailableTimesResponse200 = {
  /** Candidate time slots for the Event Type in the requested range */
  collection: (EventTypeAvailableTime)[];
};

/** Time notation used by the user. Accepts "12h" or "24h" as a value. */
export type UserTimeNotation = "12h" | "24h";

/** The user's language preference */
export type UserLocale = "en" | "fr" | "es" | "de" | "pt" | "ps";

/** Information about the user. */
export type User = {
  /** Canonical reference (unique identifier) for the user */
  uri: string;
  /** The user's name (human-readable format) */
  name: string;
  /** The portion of URL for the user's scheduling page (where invitees book sessions), rendered in a human-readable format */
  slug: string;
  /** The user's email address */
  email: string;
  /** The URL of the user's Calendly landing page (that lists all the user's event types) */
  scheduling_url: string;
  /** The time zone to use when presenting time to the user */
  timezone: string;
  /** Time notation used by the user. Accepts "12h" or "24h" as a value. */
  time_notation?: UserTimeNotation;
  /** The URL of the user's avatar (image) */
  avatar_url: string | null;
  /** The moment when the user's record was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the user's record was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** A unique reference to the user's current organization */
  current_organization: string;
  /** Resource type to support polymorphic associations. */
  resource_type: string;
  /** The user's language preference */
  locale: UserLocale;
};

export type EventTypeMembershipsGetResponsesContentApplicationJsonSchemaCollectionItems = {
  /** Canonical reference (unique identifier) for the event type membership */
  uri: string;
  event_type: EventType;
  /** The event type host */
  member?: User;
  /** Date and time of last update */
  updated_at?: string;
  /** Date and time of creation */
  created_at?: string;
};

export type EventTypesListEventTypeMembershipsResponse200 = {
  /** The set of hosts for a given event type */
  collection: (EventTypeMembershipsGetResponsesContentApplicationJsonSchemaCollectionItems)[];
  pagination: Pagination;
};

/** The unit of `interval`: - `minutes` - `hours` - `days` */
export type EventTypeReminderTimingUnit = "minutes" | "hours" | "days";

/** When Calendly sends a reminder, before the event starts. */
export type EventTypeReminderTiming = {
  /** How many `unit`s before the event starts. The minimum is 1. */
  interval: number;
  /** The unit of `interval`: - `minutes` - `hours` - `days` */
  unit: EventTypeReminderTimingUnit;
};

/** The email that Calendly sends to each invitee before the event. */
export type EventTypeNotificationSettingsEmailReminder = {
  /** `true` if email reminders are enabled for this Event Type. The default is `false`. If your plan does not include email reminders, Calendly does not send them even when this value is `true`. */
  enabled: boolean;
  /** The subject of the reminder email, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `Reminder: {{event_name}} with {{my_name}} at {{event_time}} on {{event_date}}`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  subject: string;
  /** The body of the reminder email, in HTML. Can contain template variables. The `cancellation_policy` appears below this text when it is not `null`. The cancel and reschedule links appear below this text when `cancel_and_reschedule_links_enabled` is `true`. The default text is in the Event Type's `locale`. The English default is `<p>Hi {{invitee_full_name}},</p><p>This is a friendly reminder that your {{event_name}} with {{my_name}} is at {{event_time}} on {{event_date}}.</p><p>{{location}}</p><p>{{event_description}}</p><p>{{questions_and_answers}}</p>`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  body: string;
  /** When Calendly sends each reminder, before the event starts. 1 to 3 items. The default is 24 hours before. A reminder whose time has already passed when the invitee books is not sent. */
  timings: (EventTypeReminderTiming)[];
};

/** The text message (SMS) that Calendly sends to the invitee before the event. Calendly sends it only if the invitee gives a phone number when they book (Invitee [`text_reminder_number`](/api-docs/calendly-api/scheduled-events/get-event-invitee)), and only if the organization allows text messages. See [Event Type notifications](/docs/api-guides/event-type-notifications). */
export type EventTypeNotificationSettingsTextReminder = {
  /** `true` if text reminders are enabled for this Event Type. The default is `false`. If your plan does not include text reminders, Calendly does not send them even when this value is `true`. */
  enabled: boolean;
  /** The text of the message, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `Reminder: {{event_name}} with {{my_name}} at {{event_time}} on {{event_date}}`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include text reminders, Calendly does not send it. */
  body: string;
  /** When Calendly sends each text, before the event starts. 1 to 3 items. The default is 24 hours before. A text whose time has already passed when the invitee books is not sent. */
  timings: (EventTypeReminderTiming)[];
};

/** The unit of `interval`: - `minutes` - `hours` - `days` */
export type EventTypeFollowUpTimingUnit = "minutes" | "hours" | "days";

/** When Calendly sends the follow-up, after the event ends. */
export type EventTypeFollowUpTiming = {
  /** How many `unit`s after the event ends. The minimum is 0. */
  interval: number;
  /** The unit of `interval`: - `minutes` - `hours` - `days` */
  unit: EventTypeFollowUpTimingUnit;
};

/** The email that Calendly sends to each invitee after the event. */
export type EventTypeNotificationSettingsEmailFollowUp = {
  /** `true` if the follow-up email is enabled for this Event Type. The default is `false`. If your plan does not include email follow-ups, Calendly does not send it even when this value is `true`. */
  enabled: boolean;
  /** The subject of the follow-up email, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `Thank you for your time!`. If your plan does not include custom notification text, Calendly sends the default text. */
  subject: string;
  /** The body of the follow-up email, in HTML. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `<p>Hi {{invitee_full_name}},</p><p>Thank you for attending {{event_name}} at {{event_time}} on {{event_date}}.</p><p>Please respond to this email with any feedback or additional requests.</p>`. If `reply_to` is `no_reply`, the default body does not have the last paragraph. If your plan does not include custom notification text, Calendly sends the default text. */
  body: string;
  /** When Calendly sends the follow-up, after the event ends. Exactly 1 item. The default is 1 hour after. */
  timings: (EventTypeFollowUpTiming)[];
};

/** How Calendly confirms a booking to the invitee. The default is `email`. - `email`: Calendly sends `confirmation_email`. - `calendar_invitation`: Calendly sends `calendar_invitation` from the calendar of the booked host. If that host has no connected calendar that can send invitations, Calendly sends `confirmation_email`. This field still shows `calendar_invitation`.  You cannot set `calendar_invitation` for a group Event Type. */
export type EventTypeNotificationSettingsConfirmationType = "email" | "calendar_invitation";

/** The email that Calendly sends to the invitee when they book. Calendly sends it when `confirmation_type` is `email`, or when Calendly cannot send the calendar invitation. This email is always on. */
export type EventTypeNotificationSettingsConfirmationEmail = {
  /** The subject of the confirmation email, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `Confirmed: {{event_name}} with {{my_name}} on {{event_date}}`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  subject: string;
  /** The body of the confirmation email, in HTML. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `<p>Hi {{invitee_full_name}},</p><p>Your {{event_name}} with {{my_name}} at {{event_time}} on {{event_date}} is scheduled.</p><p>{{event_description}}</p><p>{{location}}</p><p>{{questions_and_answers}}</p>`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  body: string;
};

/** The calendar invitation that Calendly sends to the invitee when they book. Calendly sends it when `confirmation_type` is `calendar_invitation` and the booked host has a connected calendar that can send invitations. */
export type EventTypeNotificationSettingsCalendarInvitation = {
  /** The title of the calendar event, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `{{invitee_full_name}} and {{my_name}}`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  subject: string;
  /** The description of the calendar event, in HTML. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `<p><b>Event Name</b><br> {{event_name}}</p><p>{{event_description}}</p><p>{{location}}</p><p>{{questions_and_answers}}</p>`. If your plan does not include custom notification text, Calendly sends the default text. */
  body: string;
};

/** The email that Calendly sends to the invitee when the event is canceled. This email is always on. */
export type EventTypeNotificationSettingsCancellationEmail = {
  /** The subject of the cancellation email, in plain text. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `Canceled: {{event_name}} with {{my_name}} on {{event_date}}`. For an Event Type with a `pooling_type`, the default uses `{{team_member_name}}` in place of `{{my_name}}`. If your plan does not include custom notification text, Calendly sends the default text. */
  subject: string;
  /** The body of the cancellation email, in HTML. Can contain template variables. The default text is in the Event Type's `locale`. The English default is `<p>Hi {{invitee_full_name}},</p><p>Your {{event_name}} with {{my_name}} at {{event_time}} on {{event_date}} has been canceled.</p>`. For an Event Type with a `pooling_type`, the English default is `<p>Hi {{invitee_full_name}},</p><p>Your {{event_name}} with {{team_member_name}} at {{event_time}} on {{event_date}} has been canceled by {{canceled_by}}.</p>`. If your plan does not include custom notification text, Calendly sends the default text. */
  body: string;
};

/** Where invitee replies to Calendly emails go. The default is `host`. - `host`: The emails show the host's name. Replies go to the email address of each host of the event. - `no_reply`: The emails come from a Calendly no-reply address. Replies do not reach the host. */
export type EventTypeNotificationSettingsReplyTo = "host" | "no_reply";

/** The notifications that Calendly sends to invitees of an Event Type. These are the reminders, the follow-up email, the booking confirmation, and the cancellation email. The settings also include the cancellation policy, the cancel and reschedule links, and the reply address of those notifications. */
export type EventTypeNotificationSettings = {
  /** The URI of the Event Type that these settings belong to. */
  event_type: string;
  /** The email that Calendly sends to each invitee before the event. */
  email_reminder: EventTypeNotificationSettingsEmailReminder;
  /** The text message (SMS) that Calendly sends to the invitee before the event. Calendly sends it only if the invitee gives a phone number when they book (Invitee [`text_reminder_number`](/api-docs/calendly-api/scheduled-events/get-event-invitee)), and only if the organization allows text messages. See [Event Type notifications](/docs/api-guides/event-type-notifications). */
  text_reminder: EventTypeNotificationSettingsTextReminder;
  /** The email that Calendly sends to each invitee after the event. */
  email_follow_up: EventTypeNotificationSettingsEmailFollowUp;
  /** How Calendly confirms a booking to the invitee. The default is `email`. - `email`: Calendly sends `confirmation_email`. - `calendar_invitation`: Calendly sends `calendar_invitation` from the calendar of the booked host. If that host has no connected calendar that can send invitations, Calendly sends `confirmation_email`. This field still shows `calendar_invitation`.  You cannot set `calendar_invitation` for a group Event Type. */
  confirmation_type: EventTypeNotificationSettingsConfirmationType;
  /** The email that Calendly sends to the invitee when they book. Calendly sends it when `confirmation_type` is `email`, or when Calendly cannot send the calendar invitation. This email is always on. */
  confirmation_email: EventTypeNotificationSettingsConfirmationEmail;
  /** The calendar invitation that Calendly sends to the invitee when they book. Calendly sends it when `confirmation_type` is `calendar_invitation` and the booked host has a connected calendar that can send invitations. */
  calendar_invitation: EventTypeNotificationSettingsCalendarInvitation;
  /** The email that Calendly sends to the invitee when the event is canceled. This email is always on. */
  cancellation_email: EventTypeNotificationSettingsCancellationEmail;
  /** The cancellation policy, in plain text. Calendly shows it to invitees above the cancel and reschedule links. Calendly does not enforce the policy. `null` if the Event Type has no policy, or if the saved policy is empty or has only whitespace. The default is `null`. If the plan of the organization owner does not include cancellation policies, Calendly does not show the policy. */
  cancellation_policy: string | null;
  /** `true` if the confirmation email, the email reminders, and the calendar event description include links that the invitee can use to cancel or reschedule the event. `false` hides the links. Invitees can still cancel or reschedule in other ways. The default is `true`. If the plan of the organization owner does not include cancellation policies, Calendly shows the links even when this value is `false`. */
  cancel_and_reschedule_links_enabled: boolean;
  /** Where invitee replies to Calendly emails go. The default is `host`. - `host`: The emails show the host's name. Replies go to the email address of each host of the event. - `no_reply`: The emails come from a Calendly no-reply address. Replies do not reach the host. */
  reply_to: EventTypeNotificationSettingsReplyTo;
};

export type EventTypesListEventTypeNotificationSettingsResponse200 = {
  collection: (EventTypeNotificationSettings)[];
};

/** Service response */
export type EventTypesListEventTypesResponse200 = {
  collection: (EventType)[];
  pagination: Pagination;
};

/** Minutes blocked before each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. When omitted, the current value is kept. */
export type EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaBeforeBuffer = "0" | "5" | "10" | "15" | "30" | "45" | "60" | "90" | "120" | "150" | "180";

/** Minutes blocked after each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. When omitted, the current value is kept. */
export type EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaAfterBuffer = "0" | "5" | "10" | "15" | "30" | "45" | "60" | "90" | "120" | "150" | "180";

/** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. Also send `start_date` and `end_date` when you change to `fixed`. - `moving`: invitees can book within a rolling window of calendar days. Also send `max_booking_time` when you change to `moving`. - `available_moving`: invitees can book within a rolling window of weekdays (Monday through Friday). Also send `max_booking_time` when you change to `available_moving`. - `unlimited`: invitees can book with no date range limit.  When omitted, the current value is kept. */
export type EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType = "available_moving" | "moving" | "fixed" | "unlimited";

/** The locale on the event type, used to determine the language of the event type's scheduling page */
export type EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaLocale = "de" | "en" | "es" | "fr" | "it" | "nl" | "pt" | "uk";

export type EventTypesUpdateEventTypeResponse200 = {
  resource: EventType;
};

/** The email that Calendly sends to each invitee before the event. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestEmailReminder = {
  /** `true` to send email reminders for this Event Type. `false` to stop them. `null` is not allowed. */
  enabled?: boolean;
  /** The subject of the reminder email, in plain text. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  subject?: string | null;
  /** The body of the reminder email, in HTML. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  body?: string | null;
  /** When Calendly sends each reminder, before the event starts. 1 to 3 items. Replaces the full list. Each item must be unique. The minimum `interval` is 1. `null` is not allowed. */
  timings?: (EventTypeReminderTiming)[];
};

/** The text message (SMS) that Calendly sends to the invitee before the event. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestTextReminder = {
  /** `true` to send text reminders for this Event Type. `false` to stop them. `null` is not allowed. */
  enabled?: boolean;
  /** The text of the message, in plain text. Can contain template variables. The maximum is 180 characters. Each variable counts as its average length. Links through a URL shortener, and links to a domain that Calendly does not allow, return 400. `""` is not allowed. `null` restores the default text. */
  body?: string | null;
  /** When Calendly sends each text, before the event starts. 1 to 3 items. Replaces the full list. Each item must be unique. The minimum `interval` is 1. `null` is not allowed. */
  timings?: (EventTypeReminderTiming)[];
};

/** The email that Calendly sends to each invitee after the event. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestEmailFollowUp = {
  /** `true` to send a follow-up email for this Event Type. `false` to stop it. `null` is not allowed. */
  enabled?: boolean;
  /** The subject of the follow-up email, in plain text. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  subject?: string | null;
  /** The body of the follow-up email, in HTML. Can contain template variables. `""` is not allowed. `null` restores the default text. The default body for `host` and the default body for `no_reply` also restore the default text. The response and GET return the default body for the saved `reply_to`. */
  body?: string | null;
  /** When Calendly sends the follow-up, after the event ends. Exactly 1 item. Replaces the current timing. The minimum `interval` is 0. `null` is not allowed. */
  timings?: (EventTypeFollowUpTiming)[];
};

/** How Calendly confirms a booking to the invitee. `null` is not allowed. - `email`: Calendly sends `confirmation_email`. - `calendar_invitation`: Calendly sends `calendar_invitation`. If the booked host has no connected calendar that can send invitations, Calendly sends `confirmation_email`. The saved value stays `calendar_invitation`.  Group Event Types support only `email`. `calendar_invitation` for a group Event Type returns 400 with the code `not_supported_for_event_type`. */
export type UpdateEventTypeNotificationSettingsRequestConfirmationType = "email" | "calendar_invitation";

/** The email that Calendly sends to the invitee when they book. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestConfirmationEmail = {
  /** The subject of the confirmation email, in plain text. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  subject?: string | null;
  /** The body of the confirmation email, in HTML. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  body?: string | null;
};

/** The calendar invitation that Calendly sends to the invitee when they book. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestCalendarInvitation = {
  /** The title of the calendar event, in plain text. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  subject?: string | null;
  /** The description of the calendar event, in HTML. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  body?: string | null;
};

/** The email that Calendly sends to the invitee when the event is canceled. Send at least one property. Send only the properties that you want to change. */
export type UpdateEventTypeNotificationSettingsRequestCancellationEmail = {
  /** The subject of the cancellation email, in plain text. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  subject?: string | null;
  /** The body of the cancellation email, in HTML. Can contain template variables. `""` is not allowed. `null` restores the default text. */
  body?: string | null;
};

/** Where invitee replies to Calendly emails go. `null` is not allowed. - `host`: The emails show the host's name. Replies go to the email address of each host of the event. - `no_reply`: The emails come from a Calendly no-reply address. Replies do not reach the host. */
export type UpdateEventTypeNotificationSettingsRequestReplyTo = "host" | "no_reply";

/** The notification settings to change. Send at least one field. Each nested object that you send must include at least one property. Omitted fields, and omitted properties of a nested object, do not change. Other fields return 400 with the code `unknown_field`. */
export type UpdateEventTypeNotificationSettingsRequest = {
  /** The email that Calendly sends to each invitee before the event. Send at least one property. Send only the properties that you want to change. */
  email_reminder?: UpdateEventTypeNotificationSettingsRequestEmailReminder;
  /** The text message (SMS) that Calendly sends to the invitee before the event. Send at least one property. Send only the properties that you want to change. */
  text_reminder?: UpdateEventTypeNotificationSettingsRequestTextReminder;
  /** The email that Calendly sends to each invitee after the event. Send at least one property. Send only the properties that you want to change. */
  email_follow_up?: UpdateEventTypeNotificationSettingsRequestEmailFollowUp;
  /** How Calendly confirms a booking to the invitee. `null` is not allowed. - `email`: Calendly sends `confirmation_email`. - `calendar_invitation`: Calendly sends `calendar_invitation`. If the booked host has no connected calendar that can send invitations, Calendly sends `confirmation_email`. The saved value stays `calendar_invitation`.  Group Event Types support only `email`. `calendar_invitation` for a group Event Type returns 400 with the code `not_supported_for_event_type`. */
  confirmation_type?: UpdateEventTypeNotificationSettingsRequestConfirmationType;
  /** The email that Calendly sends to the invitee when they book. Send at least one property. Send only the properties that you want to change. */
  confirmation_email?: UpdateEventTypeNotificationSettingsRequestConfirmationEmail;
  /** The calendar invitation that Calendly sends to the invitee when they book. Send at least one property. Send only the properties that you want to change. */
  calendar_invitation?: UpdateEventTypeNotificationSettingsRequestCalendarInvitation;
  /** The email that Calendly sends to the invitee when the event is canceled. Send at least one property. Send only the properties that you want to change. */
  cancellation_email?: UpdateEventTypeNotificationSettingsRequestCancellationEmail;
  /** The cancellation policy, in plain text. The maximum is 1,024 characters. Calendly shows it to invitees above the cancel and reschedule links. Calendly does not enforce the policy. `null` removes the policy. `""` and text with only whitespace are not allowed. A policy that is different from the saved policy needs cancellation policies on the plan of the organization owner. */
  cancellation_policy?: string | null;
  /** `true` to include links to cancel and reschedule the event in the confirmation email, the email reminders, and the calendar event description. `false` to hide the links. Invitees can still cancel or reschedule in other ways. Turning off the links needs cancellation policies on the plan of the organization owner. `null` is not allowed. */
  cancel_and_reschedule_links_enabled?: boolean;
  /** Where invitee replies to Calendly emails go. `null` is not allowed. - `host`: The emails show the host's name. Replies go to the email address of each host of the event. - `no_reply`: The emails come from a Calendly no-reply address. Replies do not reach the host. */
  reply_to?: UpdateEventTypeNotificationSettingsRequestReplyTo;
};

export type EventTypesUpdateEventTypeNotificationSettingsResponse200 = {
  resource: EventTypeNotificationSettings;
};

/** The Group resource that was requested. Represents groupings of Users within an Organization. */
export type Group = {
  /** Canonical reference (unique identifier) for the Group resource */
  uri: string;
  /** The Group name (in human-readable format) */
  name: string;
  /** A unique reference to the associated Organization object */
  organization: string;
  /** The moment when the Group record was created */
  created_at: string;
  /** The moment when the Group record was last updated */
  updated_at: string;
  member_count?: number;
};

/** Service response */
export type GroupsGetGroupResponse200 = {
  resource: Group;
};

/** The user's role in the organization */
export type OrganizationMembershipRole = "user" | "admin" | "owner";

/** The user's language preference */
export type OrganizationMembershipUserLocale = "en" | "fr" | "es" | "de" | "pt" | "ps";

/** Information about the user. */
export type OrganizationMembershipUser = {
  /** Canonical reference (unique identifier) for the user */
  uri: string;
  /** The user's name (human-readable format) */
  name: string;
  /** The portion of URL for the user's scheduling page (where invitees book sessions), rendered in a human-readable format */
  slug: string;
  /** The user's email address */
  email: string;
  /** The URL of the user's Calendly landing page (that lists all the user's event types) */
  scheduling_url: string;
  /** The time zone to use when presenting time to the user */
  timezone: string;
  /** The URL of the user's avatar (image) */
  avatar_url: string | null;
  /** The user's language preference */
  locale: OrganizationMembershipUserLocale;
  /** The moment when the user's record was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the user's record was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
};

export type OrganizationMembershipOwnerType = "OrganizationMembership";

export type OrganizationMembershipOwner = {
  /** Canonical reference (unique identifier) for the membership */
  uri: string;
  /** The user's role in the organization */
  role: OrganizationMembershipRole;
  /** Information about the user. */
  user: OrganizationMembershipUser;
  /** A unique reference to the organization */
  organization: string;
  /** The moment when the membership record was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** The moment when the membership record was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  type: OrganizationMembershipOwnerType;
};

/** The status of the invitation ("pending", "accepted", or "declined") */
export type OrganizationInvitationStatus = "pending" | "accepted" | "declined";

export type OrganizationInvitationOwnerType = "OrganizationInvitation";

export type OrganizationInvitationOwner = {
  /** Canonical reference (unique identifier) for the organization invitation */
  uri: string;
  /** Canonical reference (unique identifier) for the organization */
  organization: string;
  /** The email address of the person who was invited to join the organization */
  email: string;
  /** The status of the invitation ("pending", "accepted", or "declined") */
  status: OrganizationInvitationStatus;
  /** The moment the invitation was created (e.g. “2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment the invitation was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** The moment the invitation was last sent (e.g. "2020-01-02T03:04:05.678123Z") */
  last_sent_at: string | null;
  /** When the invitation is accepted, a reference to the user who accepted the invitation */
  user?: string;
  type: OrganizationInvitationOwnerType;
};

export type GroupRelationshipOwner = OrganizationMembershipOwner | OrganizationInvitationOwner;

/** A group relationship record for an individual. A given individual may have more than one admin relationship to multiple groups, but only one member relationship to a single group. */
export type GroupRelationship = {
  /** Canonical reference (unique identifier) for the group relationship */
  uri: string;
  /** The user's role in the group - this value can only be 'member' or 'admin' */
  role: string;
  owner: GroupRelationshipOwner;
  /** The unique reference to the organization that the group relationship is tied to. */
  organization: string;
  /** The unique reference to the group that the group relationship is tied to. */
  group: string;
  /** The moment when the group relationship record was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the group relationship record was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
};

/** Service response */
export type GroupsGetGroupRelationshipResponse200 = {
  resource: GroupRelationship;
};

/** Service response */
export type GroupsListGroupRelationshipsResponse200 = {
  /** The set of group relationship records matching the criteria */
  collection: (GroupRelationship)[];
  pagination: Pagination;
};

export type GroupsListGroupsResponse200 = {
  collection: (Group)[];
  pagination: Pagination;
};

/** The type of location configuration */
export type MeetingLocationKind = "ask_invitee" | "custom" | "google_conference" | "gotomeeting_conference" | "inbound_call" | "microsoft_teams_conference" | "outbound_call" | "physical" | "webex_conference" | "zoom_conference";

/** A configuration for an EventType's location */
export type MeetingLocation = {
  /** The type of location configuration */
  kind: MeetingLocationKind;
  /** Indicates if the location configuration is connected (only valid for web conferencing) */
  connected?: boolean;
};

/** Service response */
export type LocationsListUserLocationsResponse200 = {
  /** The collection of user meeting locations */
  collection: (MeetingLocation)[];
};

/** Indicates that the event will be an in-person meeting. */
export type InPersonMeetingType = "physical";

/** Information about the physical (in-person) event location */
export type InPersonMeeting = {
  /** Indicates that the event will be an in-person meeting. */
  type: InPersonMeetingType;
  /** The physical location specified by the event host (publisher) */
  location: string;
  additional_info?: string;
};

/** Indicates that the event host (publisher) will call the invitee */
export type OutboundCallType = "outbound_call";

/** Meeting publisher will call the Invitee */
export type OutboundCall = {
  /** Indicates that the event host (publisher) will call the invitee */
  type: OutboundCallType;
  /** The phone number the event host (publisher) will use to call the invitee */
  location: string | null;
};

/** Indicates that the invitee will call the event host */
export type InboundCallType = "inbound_call";

/** Invitee will call meeting publisher at the specified phone number */
export type InboundCall = {
  /** 	 Indicates that the invitee will call the event host */
  type: InboundCallType;
  /** The phone number the invitee will use to call the event host (publisher) */
  location: string;
  additional_info?: string;
};

/** The event location is a Google Meet or Hangouts conference */
export type GoogleConferenceType = "google_conference";

/** Indicates the current status of the Google conference<br/>&nbsp; * Expect only `pushed` status to have a non-`null` value for the `join_url` field.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from Google<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
export type GoogleConferenceStatus = "processing" | "initiated" | "pushed" | "failed";

/** Details about an Event that will take place using a Google Meet / Hangout conference. Location details will not be available 6 months after event has occurred. */
export type GoogleConference = {
  /** The event location is a Google Meet or Hangouts conference */
  type: GoogleConferenceType;
  /** Indicates the current status of the Google conference<br/>&nbsp; * Expect only `pushed` status to have a non-`null` value for the `join_url` field.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from Google<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
  status: GoogleConferenceStatus | null;
  /** Google conference meeting url */
  join_url: string | null;
};

/** The event location is a Zoom conference */
export type ZoomConferenceType = "zoom";

/** Indicates the current status of the Zoom conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from Zoom<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
export type ZoomConferenceStatus = "processing" | "initiated" | "pushed" | "failed";

/** The conference ID provided by Zoom */
export type ZoomConferenceDataId = string | number;

export type ZoomConferenceDataSettingsGlobalDialInNumbersItems = {
  /** Phone number */
  number?: string;
  /** Country code */
  country?: string;
  type?: string;
  city?: string;
  country_name?: string;
};

export type ZoomConferenceDataSettings = {
  global_dial_in_numbers?: (ZoomConferenceDataSettingsGlobalDialInNumbersItems)[];
};

export type ZoomConferenceDataExtra = {
  /** Zoom International Dial-in Numbers URL */
  intl_numbers_url?: string;
};

/** The conference metadata supplied by Zoom */
export type ZoomConferenceData = {
  /** The conference ID provided by Zoom */
  id?: ZoomConferenceDataId;
  settings?: ZoomConferenceDataSettings;
  extra?: ZoomConferenceDataExtra;
  /** Zoom meeting password */
  password?: string;
};

/** Meeting will take place in a Zoom conference. Location details will not be available 6 months after event has occurred. */
export type ZoomConference = {
  /** The event location is a Zoom conference */
  type: ZoomConferenceType;
  /** Indicates the current status of the Zoom conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from Zoom<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
  status: ZoomConferenceStatus | null;
  /** Zoom meeting url */
  join_url: string | null;
  /** The conference metadata supplied by Zoom */
  data: ZoomConferenceData | null;
};

/** The event location is a GoToMeeting conference */
export type GotoMeetingConferenceType = "gotomeeting";

/** Indicates the current status of the GoToMeeting conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from GoToMeeting<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
export type GotoMeetingConferenceStatus = "initiated" | "processing" | "pushed" | "failed";

/** The conference metadata supplied by GoToMeeting */
export type GotoMeetingConferenceData = {
  /** Canonical reference (unique identifier) for the GoToMeeting conference */
  uniqueMeetingId?: number;
  conferenceCallInfo?: string;
};

/** Details about an Event that will take place using a GotoMeeting conference. Location details will not be available 6 months after event has occurred. */
export type GotoMeetingConference = {
  /** The event location is a GoToMeeting conference */
  type: GotoMeetingConferenceType;
  /** Indicates the current status of the GoToMeeting conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from GoToMeeting<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
  status: GotoMeetingConferenceStatus | null;
  /** GoToMeeting conference meeting url */
  join_url: string | null;
  /** The conference metadata supplied by GoToMeeting */
  data: GotoMeetingConferenceData | null;
};

/** The event location is a Microsoft Teams conference */
export type MicrosoftTeamsConferenceType = "microsoft_teams_conference";

/** Indicates the current status of the Microsoft Teams conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from MS Teams<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
export type MicrosoftTeamsConferenceStatus = "processing" | "initiated" | "pushed" | "failed";

export type MicrosoftTeamsConferenceDataAudioConferencing = {
  conferenceId?: string;
  dialinUrl?: string;
  tollNumber?: string;
};

/** The conference metadata supplied by Microsoft Teams */
export type MicrosoftTeamsConferenceData = {
  /** The conference ID provided by Microsoft Teams */
  id?: string;
  audioConferencing?: MicrosoftTeamsConferenceDataAudioConferencing | null;
};

/** Meeting will take place in a Microsoft Teams conference. Location details will not be available 6 months after event has occurred. */
export type MicrosoftTeamsConference = {
  /** The event location is a Microsoft Teams conference */
  type: MicrosoftTeamsConferenceType;
  /** Indicates the current status of the Microsoft Teams conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from MS Teams<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
  status: MicrosoftTeamsConferenceStatus | null;
  /** Microsoft Teams meeting url */
  join_url: string | null;
  /** The conference metadata supplied by Microsoft Teams */
  data: MicrosoftTeamsConferenceData | null;
};

/** The event location doesn't fall into a standard category defined by the event host (publisher) */
export type CustomLocationType = "custom";

/** Use this to describe an existing Calendly-supported event location. */
export type CustomLocation = {
  /** The event location doesn't fall into a standard category defined by the event host (publisher) */
  type: CustomLocationType;
  /** The location description provided by the event host (publisher) */
  location: string | null;
};

/** The event location selected by the invitee */
export type InviteeSpecifiedLocationType = "ask_invitee";

/** Information about an event location that’s specified by the invitee. */
export type InviteeSpecifiedLocation = {
  /** The event location selected by the invitee */
  type: InviteeSpecifiedLocationType;
  /** The event location description provided by the invitee */
  location: string;
};

/** The event location is a WebEx conference */
export type WebExConferenceType = "webex_conference";

/** Indicates the current status of the WebEx conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from WebEx<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
export type WebExConferenceStatus = "processing" | "initiated" | "pushed" | "failed";

export type WebExConferenceDataTelephonyCallInNumbersItems = {
  label: string;
  callInNumber: string;
  tollType: string;
};

export type WebExConferenceDataTelephony = {
  callInNumbers: (WebExConferenceDataTelephonyCallInNumbersItems)[];
};

/** The conference metadata supplied by WebEx */
export type WebExConferenceData = {
  /** Canonical reference (unique identifier) for the WebEx conference */
  id: string;
  telephony: WebExConferenceDataTelephony;
  password: string;
};

/** Details about an Event that will take place using a WebEx conference. Location details will not be available 6 months after event has occurred. */
export type WebExConference = {
  /** The event location is a WebEx conference */
  type: WebExConferenceType;
  /** Indicates the current status of the WebEx conference<br/>&nbsp; * Expect only `pushed` status to have non-`null` values for `join_url` & `data` fields.<br/>&nbsp; - `processing` Location details generation pending<br/>&nbsp; - `initiated` Requesting location details from WebEx<br/>&nbsp; - `pushed` Location details are available<br/>&nbsp; - `failed` Error occurred or event has been canceled<br/>&nbsp; - `null` Location details are no longer available */
  status: WebExConferenceStatus | null;
  /** WebEx conference meeting url */
  join_url: string | null;
  /** The conference metadata supplied by WebEx */
  data: WebExConferenceData | null;
};

/** The polymorphic base type for an event location that Calendly supports */
export type Location = InPersonMeeting | OutboundCall | InboundCall | GoogleConference | ZoomConference | GotoMeetingConference | MicrosoftTeamsConference | CustomLocation | InviteeSpecifiedLocation | WebExConference;

export type MeetingRecapAttendeesItems = {
  /** Whether this attendee is the meeting host. */
  host: boolean;
  /** Attendee email address. */
  user_email: string;
  /** Attendee display name. */
  user_name: string;
};

/** A meeting recap generated for a Calendly scheduled event or an external event. */
export type MeetingRecap = {
  /** Canonical reference (unique identifier) for the recap */
  uri: string;
  /** URL for an authorized Calendly user to open this meeting recap in the Calendly web app. Requires authentication and access to the recap. */
  app_url: string;
  /** Canonical reference (unique identifier) for the event */
  event?: string | null;
  /** Either 'Available', 'Processing', or 'Unavailable' */
  status: string;
  /** Name of the meeting. */
  name?: string | null;
  location?: Location;
  /** Scheduled start time of the meeting (UTC, ISO 8601). */
  start_time?: string | null;
  /** Scheduled end time of the meeting (UTC, ISO 8601). */
  end_time?: string | null;
  /** When the meeting recap was created (UTC, ISO 8601). */
  created_at?: string | null;
  /** When the meeting recap was last updated (UTC, ISO 8601). */
  updated_at?: string | null;
  /** Meeting attendees derived from tracked-meeting participants. Same shape as meeting_recap webhook attendees. */
  attendees?: unknown[] | null;
  /** Summary Markdown */
  summary_md?: string | null;
  /** Action Items Markdown */
  action_items_md?: string | null;
  /** Discussion Markdown */
  discussion_md?: string | null;
  /** Canonical reference (unique identifier) for the transcript */
  transcript?: string | null;
  /** URL for sharing this meeting recap with others. Access is determined by the recap’s sharing settings. */
  share_link?: string | null;
};

export type NotetakerGetMeetingRecapResponse200 = {
  resource: MeetingRecap;
};

/** The meeting transcript as plain text. */
export type Transcript = {
  /** Canonical reference (unique identifier) for the transcript */
  uri: string;
  /** Plain-text transcript. Each line is formatted as `Speaker: words`, with segments separated by newlines. */
  text: string;
};

export type NotetakerGetMeetingRecapTranscriptResponse200 = {
  resource: Transcript;
};

export type MeetingRecapsGetParametersStatus = "available" | "processing" | "unavailable";

export type MeetingRecapListItemAttendeesItems = {
  /** Whether this attendee is the meeting host. */
  host: boolean;
  /** Attendee email address. */
  user_email: string;
  /** Attendee display name. */
  user_name: string;
};

/** A meeting recap list item generated for a Calendly scheduled event or an external event. */
export type MeetingRecapListItem = {
  /** Canonical reference (unique identifier) for the recap. */
  uri: string;
  /** URL for an authorized Calendly user to open this meeting recap in the Calendly web app. Requires authentication and access to the recap. */
  app_url: string;
  /** URI of the event scheduled via Calendly which this recap belongs to, or null if the recap is for an external event. */
  event?: string | null;
  /** Processing state of the recap. */
  status: string;
  /** Name of the meeting. */
  name?: string | null;
  location?: Location;
  /** Scheduled start time of the meeting (UTC, ISO 8601). */
  start_time?: string | null;
  /** Scheduled end time of the meeting (UTC, ISO 8601). */
  end_time?: string | null;
  /** When the tracked meeting record was created (UTC, ISO 8601). */
  created_at?: string | null;
  /** When the tracked meeting record was last updated (UTC, ISO 8601). */
  updated_at?: string | null;
  /** Meeting attendees derived from tracked-meeting participants. Same shape as meeting_recap webhook attendees. */
  attendees?: unknown[] | null;
  /** Canonical reference (unique identifier) for the transcript. Always present on list items; the transcript resource itself may still be unavailable until the recap is Available. */
  transcript: string;
};

/** Service response */
export type NotetakerListMeetingRecapsResponse200 = {
  /** The set of meeting recaps matching the criteria */
  collection: (MeetingRecapListItem)[];
  pagination: Pagination;
};

export type NotetakerUpdateMeetingRecapResponse200 = {
  resource: MeetingRecap;
};

/** Indicates whether the organization is a single-user or multiple-user organization */
export type OrganizationKind = "single" | "multiple";

/** Active subscription plan or trial plan */
export type OrganizationPlan = "basic" | "essentials" | "standard" | "professional" | "teams" | "enterprise";

/** Current stage of organization */
export type OrganizationStage = "trial" | "free" | "paid";

/** Organization object */
export type Organization = {
  /** Canonical resource reference */
  uri: string;
  /** Indicates whether the organization is a single-user or multiple-user organization */
  kind: OrganizationKind;
  /** The Organization name (in human-readable format) */
  name?: string;
  /** Active subscription plan or trial plan */
  plan: OrganizationPlan;
  /** Current stage of organization */
  stage: OrganizationStage;
  /** Timestamp of when the organization was created. */
  created_at: string;
  /** Timestamp of when the organization was created or updated. */
  updated_at: string;
};

export type OrganizationsGetOrganizationResponse200 = {
  resource: Organization;
};

/** Organization Invitation object */
export type OrganizationInvitation = {
  /** Canonical reference (unique identifier) for the organization invitation */
  uri: string;
  /** Canonical reference (unique identifier) for the organization */
  organization: string;
  /** The email address of the person who was invited to join the organization */
  email: string;
  /** The status of the invitation ("pending", "accepted", or "declined") */
  status: OrganizationInvitationStatus;
  /** The moment the invitation was created (e.g. “2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment the invitation was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** The moment the invitation was last sent (e.g. "2020-01-02T03:04:05.678123Z") */
  last_sent_at: string | null;
  /** When the invitation is accepted, a reference to the user who accepted the invitation */
  user?: string;
};

export type OrganizationsGetOrganizationInvitationResponse200 = {
  resource: OrganizationInvitation;
};

export type OrganizationMembership = {
  /** Canonical reference (unique identifier) for the membership */
  uri: string;
  /** The user's role in the organization */
  role: OrganizationMembershipRole;
  /** Information about the user. */
  user: OrganizationMembershipUser;
  /** A unique reference to the organization */
  organization: string;
  /** The moment when the membership record was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** The moment when the membership record was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
};

export type OrganizationsGetOrganizationMembershipResponse200 = {
  resource: OrganizationMembership;
};

/** A Team is a group of users within a Calendly organization who collaborate on scheduling. Teams can have shared Event Types and a team scheduling URL for booking with available members. */
export type Team = {
  /** Canonical Team identifier */
  uri: string;
  /** Team name */
  name: string;
  /** URI of the Organization the Team belongs to */
  organization: string;
  /** Canonical public scheduling page for the Team */
  scheduling_url: string;
};

export type OrganizationsGetTeamResponse200 = {
  resource: Team;
};

export type OrganizationsCreateOrganizationInvitationResponse201 = {
  resource: OrganizationInvitation;
};

export type OrganizationsUuidInvitationsGetParametersStatus = "pending" | "accepted" | "declined";

export type OrganizationsListOrganizationInvitationsResponse200 = {
  collection: (OrganizationInvitation)[];
  pagination: Pagination;
};

export type OrganizationMembershipsGetParametersRole = "owner" | "admin" | "user";

/** Service response */
export type OrganizationsListOrganizationMembershipsResponse200 = {
  collection: (OrganizationMembership)[];
  pagination: Pagination;
};

export type OrganizationsListTeamsResponse200 = {
  collection: (Team)[];
  pagination: Pagination;
};

export type SmsType = "sms";

/** Object for a SMS communication */
export type Sms = {
  type: SmsType;
  to: string;
  from: string;
  subject: string | null;
  body: string;
  sender_uri: string | null;
  sender_email: string | null;
  event_type_uri: string;
  event_uri: string;
  /** The UTC date and time when the SMS message was sent (format: "2020-01-02T03:04:05.678123Z") */
  sent_at: string;
  /** The UTC date and time when the SMS message was created (format: "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  scheduling_url: string;
};

export type EmailType = "email";

/** Object for an Email communication */
export type Email2 = {
  type: EmailType;
  to: string;
  from: string;
  subject: string;
  body: string;
  sender_uri: string | null;
  sender_email: string | null;
  event_type_uri: string;
  event_uri: string;
  /** The UTC date and time when the email message was sent (format: "2020-01-02T03:04:05.678123Z") */
  sent_at: string;
  /** The UTC date and time when the email message was created (format: "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  scheduling_url: string;
};

export type OutgoingCommunicationsGetResponsesContentApplicationJsonSchemaCollectionItems = Sms | Email2;

/** Outgoing communications response */
export type OutgoingCommunicationsListOutgoingCommunicationsResponse200 = {
  /** The communications matching the criteria */
  collection: (OutgoingCommunicationsGetResponsesContentApplicationJsonSchemaCollectionItems)[];
  pagination: Pagination;
  /** Total number of records based on search criteria */
  total_count: number;
};

/** Indicates if the form is in "draft" or "published" status. */
export type RoutingFormStatus = "draft" | "published";

/** Question type: name, text input, email, phone, textarea input, dropdown list or radio button list. */
export type QuestionType = "name" | "text" | "email" | "phone" | "textarea" | "select" | "radios";

/** Routing form questions. */
export type Question = {
  /** Unique identifier for the routing form question. */
  uuid: string;
  /** Question name (in human-readable format). */
  name: string;
  /** Question type: name, text input, email, phone, textarea input, dropdown list or radio button list. */
  type: QuestionType;
  /** true if an answer to the question is required for respondents to submit the routing form; false if not required.  */
  required: boolean;
  /** The respondent’s option(s) for "select" or "radios" types of questions. */
  answer_choices: unknown[] | null;
};

/** Information about a routing form. */
export type RoutingForm = {
  /** Canonical reference (unique identifier) for the routing form.  */
  uri: string;
  /** The URI of the organization that's associated with the routing form. */
  organization: string;
  /** The routing form name (in human-readable format). */
  name: string;
  /** Indicates if the form is in "draft" or "published" status. */
  status: RoutingFormStatus;
  /** An ordered collection of Routing Form non-deleted questions. */
  questions: (Question)[];
  /** The moment the routing form was created. */
  created_at: string;
  /** The moment when the routing form was last updated. */
  updated_at: string;
};

export type RoutingFormsGetRoutingFormResponse200 = {
  resource: RoutingForm;
};

/** All Routing Form Submission questions with answers. */
export type SubmissionQuestionAndAnswer = {
  /** Unique identifier for the routing form question. */
  question_uuid: string | null;
  /** Question name (in human-readable format). */
  question: string;
  /** Answer provided by the respondent when the form was submitted. */
  answer?: string | null;
};

/** The UTM and Salesforce tracking parameters associated with a Routing Form Submission. */
export type SubmissionTracking = {
  /** The UTM parameter used to track a campaign. */
  utm_campaign: string | null;
  /** The UTM parameter that identifies the source (platform where the traffic originates). */
  utm_source: string | null;
  /** The UTM parameter that identifies the type of input (e.g. Cost Per Click (CPC), social media, affiliate or QR code). */
  utm_medium: string | null;
  /** UTM content tracking parameter. */
  utm_content: string | null;
  /** The UTM parameter used to track keywords. */
  utm_term: string | null;
  /** The Salesforce record unique identifier. */
  salesforce_uuid: string | null;
};

/** Indicates that the routing form submission resulted in a redirect to an event type booking page. */
export type SubmissionEventTypeResultType = "event_type";

/** Information about the event type Routing Form Submission result. */
export type SubmissionEventTypeResult = {
  /** Indicates that the routing form submission resulted in a redirect to an event type booking page. */
  type: SubmissionEventTypeResultType;
  /** A reference to the event type resource. */
  value: string;
};

/** Indicates that the routing form submission resulted in a redirect to an external URL. */
export type SubmissionExternalUrlResultType = "external_url";

/** Information about the external URL Routing Form Submission result. */
export type SubmissionExternalUrlResult = {
  /** Indicates that the routing form submission resulted in a redirect to an external URL. */
  type: SubmissionExternalUrlResultType;
  /** The external URL the respondent were redirected to. */
  value: string;
};

/** Indicates if the routing form submission resulted in a custom "thank you" message. */
export type SubmissionCustomMessageResultType = "custom_message";

/** Contains an object with custom message headline and body. */
export type SubmissionCustomMessageResultValue = {
  /** Headline displayed when answers don't match any routes. */
  headline: string;
  /** Body text displayed when answers don't match any routes. */
  body: string;
};

/** Information about the custom message Routing Form Submission result. */
export type SubmissionCustomMessageResult = {
  /** Indicates if the routing form submission resulted in a custom "thank you" message. */
  type: SubmissionCustomMessageResultType;
  /** Contains an object with custom message headline and body. */
  value: SubmissionCustomMessageResultValue;
};

/** The polymorphic base type for a Routing Form Submission result. */
export type SubmissionResult = SubmissionEventTypeResult | SubmissionExternalUrlResult | SubmissionCustomMessageResult;

/** Type of the respondent resource that submitted the form and scheduled a meeting. */
export type RoutingFormSubmissionSubmitterType = "Invitee";

/** Information about a Routing Form Submission. */
export type RoutingFormSubmission = {
  /** Canonical reference (unique identifier) for the routing form submission. */
  uri: string;
  /** The URI of the routing form that's associated with the submission. */
  routing_form: string;
  /** All Routing Form Submission questions with answers. */
  questions_and_answers: (SubmissionQuestionAndAnswer)[];
  tracking: SubmissionTracking;
  result?: SubmissionResult;
  /** The reference to the Invitee resource when routing form submission results in a scheduled meeting. */
  submitter: string | null;
  /** Type of the respondent resource that submitted the form and scheduled a meeting. */
  submitter_type: RoutingFormSubmissionSubmitterType | null;
  /** The moment the routing form was submitted. */
  created_at: string;
  /** The moment when the routing form submission was last updated. */
  updated_at: string;
};

export type RoutingFormsGetRoutingFormSubmissionResponse200 = {
  resource: RoutingFormSubmission;
};

export type RoutingFormsListRoutingFormSubmissionsResponse200 = {
  collection: (RoutingFormSubmission)[];
  pagination: Pagination;
};

export type RoutingFormsListRoutingFormsResponse200 = {
  collection: (RoutingForm)[];
  pagination: Pagination;
};

export type CancellationCancelerType = "host" | "invitee";

/** Provides data pertaining to the cancellation of the Event or the Invitee */
export type Cancellation = {
  /** Name of the person whom canceled */
  canceled_by: string;
  /** Reason that the cancellation occurred */
  reason: string | null;
  canceler_type: CancellationCancelerType;
  /** The moment when the cancellation was created */
  created_at: string;
};

export type ScheduledEventsCreateScheduledEventCancellationResponse201 = {
  resource: Cancellation;
};

export type InviteesPostRequestBodyContentApplicationJsonSchemaInvitee = {
  /** The full name of the invitee. **Required if** `first_name` **is not provided** */
  name?: string;
  /** The first name of the invitee. **Required if** `name` **is not provided** */
  first_name?: string;
  /** The last name of the invitee */
  last_name?: string;
  /** The email of the invitee */
  email: string;
  /** The timezone of the invitee */
  timezone: string;
  /** Invitee's phone number for SMS reminders. Must be a valid phone number (e.g. +14155551234) */
  text_reminder_number?: string;
};

/** Indicates that the event will be an in-person meeting. */
export type InviteeInPersonMeetingKind = "physical";

/** Information for an In Person Meeting */
export type InviteeInPersonMeeting = {
  /** Indicates that the event will be an in-person meeting. */
  kind: InviteeInPersonMeetingKind;
  /** The specific physical location */
  location: string;
};

/** Indicates that the invitee will call the event host */
export type InviteeInboundCallKind = "inbound_call";

/** Information for an Inbound Call */
export type InviteeInboundCall = {
  /** Indicates that the invitee will call the event host */
  kind: InviteeInboundCallKind;
};

/** Indicates that the event host (publisher) will call the invitee */
export type InviteeOutboundCallKind = "outbound_call";

/** Information about an Outbound Call */
export type InviteeOutboundCall = {
  /** Indicates that the event host (publisher) will call the invitee */
  kind: InviteeOutboundCallKind;
  /** The phone number the event host (publisher) will use to call the invitee */
  location: string;
};

/** The event location is a Zoom conference */
export type InviteeZoomConferenceKind = "zoom_conference";

/** Information about a Zoom Conference */
export type InviteeZoomConference = {
  /** The event location is a Zoom conference */
  kind: InviteeZoomConferenceKind;
};

/** The event location is a Google Meet or Hangouts conference */
export type InviteeGoogleConferenceKind = "google_conference";

/** Information for a Google Conference */
export type InviteeGoogleConference = {
  /** The event location is a Google Meet or Hangouts conference */
  kind: InviteeGoogleConferenceKind;
};

/** The event location is a GoToMeeting conference */
export type InviteeGotoMeetingConferenceKind = "gotomeeting_conference";

/** Information for a GotoMeeting Conference */
export type InviteeGotoMeetingConference = {
  /** The event location is a GoToMeeting conference */
  kind: InviteeGotoMeetingConferenceKind;
};

/** The event location is a Microsoft Teams conference */
export type InviteeMicrosoftTeamsConferenceKind = "microsoft_teams_conference";

/** Information for a Microsoft Teams Conference */
export type InviteeMicrosoftTeamsConference = {
  /** The event location is a Microsoft Teams conference */
  kind: InviteeMicrosoftTeamsConferenceKind;
};

/** The event location is a WebEx conference */
export type InviteeWebExConferenceKind = "webex_conference";

/** Information about a WebEx Conference */
export type InviteeWebExConference = {
  /** The event location is a WebEx conference */
  kind: InviteeWebExConferenceKind;
};

/** Indicates that the event location will be selected by the invitee */
export type InviteeInviteeSpecifiedLocationKind = "ask_invitee";

/** Information for an Invitee Specified Location */
export type InviteeInviteeSpecifiedLocation = {
  /** Indicates that the event location will be selected by the invitee */
  kind: InviteeInviteeSpecifiedLocationKind;
  /** The event location description provided by the invitee */
  location: string;
};

/** The event location doesn't fall into a standard category defined by the event host (publisher) */
export type InviteeCustomLocationKind = "custom";

/** Information for a Custom Location */
export type InviteeCustomLocation = {
  /** The event location doesn't fall into a standard category defined by the event host (publisher) */
  kind: InviteeCustomLocationKind;
  /** The specific custom location */
  location: string;
};

/** The polymorphic base type for an event location that Calendly supports.    Note:  - Location.kind must be supplied if location is defined. - Location must match location specified on the EventType. - Do not pass the location object for an EventType with a round_robin pooling_type. */
export type InviteeLocation = InviteeInPersonMeeting | InviteeInboundCall | InviteeOutboundCall | InviteeZoomConference | InviteeGoogleConference | InviteeGotoMeetingConference | InviteeMicrosoftTeamsConference | InviteeWebExConference | InviteeInviteeSpecifiedLocation | InviteeCustomLocation;

/** A response to a question on a booking page form. Required questions must be included in the body and match on the question string exactly. */
export type InviteeQuestionAndAnswer = {
  /** A question for the invitee. String is case sensitive and must exactly match the question. */
  question: string;
  /** The invitee's response to the question */
  answer: string;
  /** The position of the question in relation to others */
  position: number;
};

/** The UTM and Salesforce tracking parameters associated with an Invitee */
export type InviteeTracking = {
  /** The UTM parameter used to track a campaign */
  utm_campaign: string | null;
  /** The UTM parameter that identifies the source (platform where the traffic originates) */
  utm_source: string | null;
  /** The UTM parameter that identifies the type of input (e.g. Cost Per Click (CPC), social media, affiliate or QR code) */
  utm_medium: string | null;
  /** UTM content tracking parameter */
  utm_content: string | null;
  /** The UTM parameter used to track keywords */
  utm_term: string | null;
  /** The Salesforce record unique identifier */
  salesforce_uuid: string | null;
};

/** Indicates if the invitee is "active" or "canceled" */
export type InviteeStatus = "active" | "canceled";

/** Payment provider */
export type InviteePaymentProvider = "stripe" | "paypal";

/** The currency format that the payment is in. */
export type InviteePaymentCurrency = "AUD" | "CAD" | "EUR" | "GBP" | "USD";

/** Invitee payment */
export type InviteePayment = {
  /** Unique identifier for the payment */
  external_id: string;
  /** Payment provider */
  provider: InviteePaymentProvider;
  /** The amount of the payment */
  amount: string;
  /** The currency format that the payment is in. */
  currency: InviteePaymentCurrency;
  /** Terms of the payment */
  terms: string | null;
  /** Indicates whether the payment was successfully processed */
  successful: boolean;
};

/** Provides data pertaining to the associated no show for the Invitee */
export type InviteeAssociatedNoShow = {
  /** Canonical reference (unique identifier) for the no show */
  uri: string;
  /** The moment when the no show was created */
  created_at: string;
};

/** Assuming reconfirmation is enabled for the event type, when reconfirmation is requested this object is present with a `created_at` that reflects when the reconfirmation notification was sent. Once the invitee has reconfirmed the `confirmed_at` attribute will change from `null` to a timestamp that reflects when they took action. */
export type InviteeReconfirmation = {
  /** When the reconfirmation was created. */
  created_at: string;
  /** When the Invitee confirmed their attendance. */
  confirmed_at: string | null;
};

/** The method used to schedule the event */
export type InviteeSchedulingMethod = "instant_book" | "api";

/** An individual who has been invited to meet with a Calendly member */
export type Invitee = {
  /** Canonical reference (unique identifier) for the invitee */
  uri: string;
  /** The invitee’s email address */
  email: string;
  /** The first name of the invitee who booked the event when the event type is configured to use separate fields for first name and last name. Null when event type is configured to use a single field for name. */
  first_name: string | null;
  /** The last name of the invitee who booked the event when the event type is configured to use separate fields for first name and last name. Null when event type is configured to use a single field for name. */
  last_name: string | null;
  /** The invitee’s name (in human-readable format) */
  name: string;
  /** Indicates if the invitee is "active" or "canceled" */
  status: InviteeStatus;
  /** A collection of the invitee's responses to questions on the event booking confirmation form */
  questions_and_answers: (InviteeQuestionAndAnswer)[];
  /** Time zone to use when displaying time to the invitee */
  timezone: string | null;
  /** A reference to the event */
  event: string;
  /** The moment when the invitee was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the invitee was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  tracking: InviteeTracking;
  /** The phone number to use when sending text (SMS) reminders */
  text_reminder_number: string | null;
  /** Indicates if this invitee has rescheduled. If `true`, a reference to the new Invitee instance is provided in the `new_invitee` field. */
  rescheduled: boolean;
  /** Reference to old Invitee instance that got rescheduled */
  old_invitee: string | null;
  /** Link to new invitee, after reschedule */
  new_invitee: string | null;
  /** Link to cancelling the event for the invitee */
  cancel_url: string;
  /** Link to rescheduling the event for the invitee */
  reschedule_url: string;
  /** Reference to a routing form submission that redirected the invitee to a booking page. */
  routing_form_submission: string | null;
  cancellation?: Cancellation;
  /** Invitee payment */
  payment: InviteePayment | null;
  /** Provides data pertaining to the associated no show for the Invitee */
  no_show: InviteeAssociatedNoShow | null;
  /** Assuming reconfirmation is enabled for the event type, when reconfirmation is requested this object is present with a `created_at` that reflects when the reconfirmation notification was sent. Once the invitee has reconfirmed the `confirmed_at` attribute will change from `null` to a timestamp that reflects when they took action. */
  reconfirmation: InviteeReconfirmation | null;
  /** The method used to schedule the event */
  scheduling_method: InviteeSchedulingMethod | null;
  /** Reference to user URI who scheduled the event */
  invitee_scheduled_by: string | null;
};

export type ScheduledEventsCreateEventInviteeResponse201 = {
  resource: Invitee;
};

/** Information about an invitees no show. */
export type InviteeNoShow = {
  /** Canonical reference (unique identifier) for the no show */
  uri: string;
  /** Canonical reference (unique identifier) for the associated Invitee */
  invitee: string;
  /** The moment when the no show was created */
  created_at: string;
};

export type ScheduledEventsCreateInviteeNoShowResponse201 = {
  resource: InviteeNoShow;
};

/** Indicates if the event is "active" or "canceled" */
export type EventStatus = "active" | "canceled";

export type EventInviteesCounter = {
  /** Total invitees for an event, including invitees that have canceled */
  total: number;
  /** Total invitees for an event that have not canceled */
  active: number;
  /** Maximum number of active invitees that can book the event */
  limit: number;
};

export type EventEventMembershipsItems = {
  /** Canonical reference (unique identifier) for the user */
  user: string;
  /** The user's email */
  user_email?: string;
  /** The user's name */
  user_name?: string;
  /** The moment the membership's time buffer ends for the event in UTC time */
  buffered_end_time?: string;
  /** The moment the membership's time buffer starts for the event in UTC time */
  buffered_start_time?: string;
};

/** An individual whom an invitee has invited to be a guest attendee to an event */
export type Guest = {
  email: string;
  created_at: string;
  updated_at: string;
};

/** Indicates the calendar provider the event belongs to. */
export type LegacyCalendarEventKind = "exchange" | "google" | "icloud" | "outlook" | "outlook_desktop";

/** Information about the calendar event from the calendar provider. */
export type LegacyCalendarEvent = {
  /** Indicates the calendar provider the event belongs to. */
  kind: LegacyCalendarEventKind;
  /** the id provided from the calendar provider for this calendar event. */
  external_id: string;
};

/** Information about a scheduled meeting */
export type Event = {
  /** Canonical reference (unique identifier) for the resource */
  uri: string;
  /** The event name */
  name: string | null;
  /** The internal meeting notes (in non formatted text) */
  meeting_notes_plain?: string | null;
  /** The internal meeting notes (formatted with HTML) */
  meeting_notes_html?: string;
  /** Indicates if the event is "active" or "canceled" */
  status: EventStatus;
  /** The moment the event was scheduled to start in UTC time (e.g. "2020-01-02T03:04:05.678123Z"). */
  start_time: string;
  /** The moment the event was scheduled to end in UTC time (e.g. "2020-01-02T03:04:05.678123Z") */
  end_time: string;
  /** The event type associated with this event */
  event_type: string;
  location: Location;
  invitees_counter: EventInviteesCounter;
  /** The moment when the event was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the event was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** Event membership list */
  event_memberships: (EventEventMembershipsItems)[];
  /** Additional people added to an event by an invitee */
  event_guests: (Guest)[];
  cancellation?: Cancellation;
  calendar_event: LegacyCalendarEvent;
};

export type ScheduledEventsGetScheduledEventResponse200 = {
  resource: Event;
};

export type ScheduledEventsGetEventInviteeResponse200 = {
  resource: Invitee;
};

export type ScheduledEventsGetInviteeNoShowResponse200 = {
  resource: InviteeNoShow;
};

export type ScheduledEventsUuidInviteesGetParametersStatus = "active" | "canceled";

/** Service response */
export type ScheduledEventsListEventInviteesResponse200 = {
  /** The set of event invitees matching the criteria */
  collection: (Invitee)[];
  pagination: Pagination;
};

export type ScheduledEventsGetParametersStatus = "active" | "canceled";

/** Service response */
export type ScheduledEventsListScheduledEventsResponse200 = {
  /** The set of scheduled events matching the criteria */
  collection: (Event)[];
  pagination: Pagination;
};

/** The max number of events that can be scheduled using this scheduling link. */
export type SchedulingLinksPostRequestBodyContentApplicationJsonSchemaMaxEventCount = "1";

/** Resource type (currently, this is always EventType) */
export type SchedulingLinksPostRequestBodyContentApplicationJsonSchemaOwnerType = "EventType";

/** Resource type (currently, this is always EventType) */
export type SchedulingLinksPostResponsesContentApplicationJsonSchemaResourceOwnerType = "EventType";

export type SchedulingLinksPostResponsesContentApplicationJsonSchemaResource = {
  /** Scheduling link url */
  booking_url: string;
  /** A link to the resource that owns this Scheduling Link (currently, this is always an Event Type) */
  owner?: string;
  /** Resource type (currently, this is always EventType) */
  owner_type?: SchedulingLinksPostResponsesContentApplicationJsonSchemaResourceOwnerType;
};

export type SchedulingLinksCreateSchedulingLinkResponse201 = {
  resource: SchedulingLinksPostResponsesContentApplicationJsonSchemaResource;
};

export type SharesPostRequestBodyContentApplicationJsonSchemaPeriodType = "available_moving" | "moving" | "fixed" | "unlimited";

export type SharesPostRequestBodyContentApplicationJsonSchemaLocationConfigurationsItemsKind = "physical" | "ask_invitee" | "custom" | "outbound_call" | "inbound_call" | "google_conference" | "gotomeeting_conference" | "microsoft_teams_conference" | "webex_conference" | "zoom_conference";

export type SharesPostRequestBodyContentApplicationJsonSchemaLocationConfigurationsItems = {
  /** is only supported when `kind` is 'physical', 'custom' or 'ask_invitee' */
  location?: string;
  /** is only supported when `kind` is 'physical' or 'inbound_call'  */
  additional_info?: string;
  /** is required when `kind` is 'inbound_call' */
  phone_number?: string;
  position?: number;
  kind?: SharesPostRequestBodyContentApplicationJsonSchemaLocationConfigurationsItemsKind;
};

export type SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsType = "wday" | "date";

/** is required when `type` is 'wday' */
export type SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsWday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsIntervalsItems = {
  /** Format: `"hh:mm"` */
  from?: string;
  /** Format: `"hh:mm"` */
  to?: string;
};

export type SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItems = {
  type?: SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsType;
  /** is required when `type` is 'wday' */
  wday?: SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsWday;
  /** is required when `type` is 'date' Format: `YYYY-MM-DD` */
  date?: string;
  intervals?: (SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsIntervalsItems)[];
};

export type SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRule = {
  /** are required when an availability rule is provided */
  rules?: (SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItems)[];
  /** is required when an availability rule is provided */
  timezone?: string;
};

/** The status of the share: - `active`: invitees can book with the share. - `booked`: an invitee booked with the share. - `expired`: the share expired without a booking. */
export type ShareStatus = "active" | "booked" | "expired";

/** Resource type (currently, this is always EventType) */
export type ShareSchedulingLinksItemsOwnerType = "EventType";

export type ShareSchedulingLinksItems = {
  /** Scheduling link url */
  booking_url: string;
  /** A link to the resource that owns this Scheduling Link (currently, this is always an Event Type) */
  owner?: string;
  /** Resource type (currently, this is always EventType) */
  owner_type?: ShareSchedulingLinksItemsOwnerType;
};

/** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. - `moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Every calendar day counts toward the window. - `available_moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Only Monday through Friday count toward the window; weekends are excluded. - `unlimited`: invitees can book with no date range limit. */
export type ShareShareOverridePeriodType = "available_moving" | "moving" | "fixed" | "unlimited";

/** The type of location: - `physical`: an in-person location. - `ask_invitee`: the invitee provides the location. - `custom`: a custom location label. - `outbound_call`: the host calls the invitee. - `inbound_call`: the invitee calls the host. - `google_conference`: Google Meet. - `gotomeeting_conference`: GoTo Meeting. - `microsoft_teams_conference`: Microsoft Teams. - `zoom_conference`: Zoom. */
export type ShareShareOverrideLocationConfigurationsItemsKind = "physical" | "ask_invitee" | "custom" | "outbound_call" | "inbound_call" | "google_conference" | "gotomeeting_conference" | "microsoft_teams_conference" | "zoom_conference";

export type ShareShareOverrideLocationConfigurationsItems = {
  /** The location value. Returned for `physical`, `custom`, and `ask_invitee` locations when a value is set. */
  location?: string | null;
  /** More information about the location. Returned for `physical` and `inbound_call` locations when a value is set. */
  additional_info?: string | null;
  /** The phone number that invitees call. Returned for `inbound_call` locations. */
  phone_number?: string | null;
  /** The sort order of this location in the list. */
  position?: number;
  /** The type of location: - `physical`: an in-person location. - `ask_invitee`: the invitee provides the location. - `custom`: a custom location label. - `outbound_call`: the host calls the invitee. - `inbound_call`: the invitee calls the host. - `google_conference`: Google Meet. - `gotomeeting_conference`: GoTo Meeting. - `microsoft_teams_conference`: Microsoft Teams. - `zoom_conference`: Zoom. */
  kind?: ShareShareOverrideLocationConfigurationsItemsKind;
};

/** The rule type. A `wday` rule applies to a day of the week. A `date` rule applies to one date. */
export type ShareShareOverrideAvailabilityRuleRulesItemsType = "wday" | "date";

/** The day of the week. Returned for `wday` rules. */
export type ShareShareOverrideAvailabilityRuleRulesItemsWday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type ShareShareOverrideAvailabilityRuleRulesItemsIntervalsItems = {
  /** The start of the time range. Format: `"hh:mm"` */
  from: string;
  /** The end of the time range. Format: `"hh:mm"` */
  to: string;
};

export type ShareShareOverrideAvailabilityRuleRulesItems = {
  /** The rule type. A `wday` rule applies to a day of the week. A `date` rule applies to one date. */
  type: ShareShareOverrideAvailabilityRuleRulesItemsType;
  /** The day of the week. Returned for `wday` rules. */
  wday?: ShareShareOverrideAvailabilityRuleRulesItemsWday;
  /** The date. Returned for `date` rules. Format: `YYYY-MM-DD` */
  date?: string;
  /** The time ranges when invitees can book. An empty array means that no times are available. */
  intervals: (ShareShareOverrideAvailabilityRuleRulesItemsIntervalsItems)[];
};

/** The effective availability rules for the share, including rules from the parent Event Type when the share does not define its own. */
export type ShareShareOverrideAvailabilityRule = {
  /** The availability rules. */
  rules: (ShareShareOverrideAvailabilityRuleRulesItems)[];
  /** The time zone of the availability rules. */
  timezone: string;
};

/** The effective scheduling settings for bookings with this share. Each field is the value that applies when an invitee books. When the share does not override a setting, the value is the parent Event Type value. */
export type ShareShareOverride = {
  /** The event name that invitees see. */
  name?: string;
  /** The default event duration, in minutes. */
  duration?: number;
  /** The event durations, in minutes, that invitees can select. The array is empty when the share does not offer multiple durations. */
  duration_options?: (number)[];
  /** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. - `moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Every calendar day counts toward the window. - `available_moving`: invitees can book within a rolling window. Use `max_booking_time` to set the length of the window in minutes. Only Monday through Friday count toward the window; weekends are excluded. - `unlimited`: invitees can book with no date range limit. */
  period_type?: ShareShareOverridePeriodType;
  /** The first date that invitees can book when `period_type` is `fixed`. Format: `YYYY-MM-DD` `null` when `period_type` is not `fixed`. */
  start_date?: string | null;
  /** The last date that invitees can book when `period_type` is `fixed`. Format: `YYYY-MM-DD` `null` when `period_type` is not `fixed`. */
  end_date?: string | null;
  /** How far in the future invitees can book, in minutes. Applies when `period_type` is `moving` or `available_moving`. `null` when the effective booking window has no rolling limit. */
  max_booking_time?: number | null;
  /** The minimum notice that invitees must give before the start of an event, in seconds. `null` when no minimum notice is configured. */
  min_booking_time?: number | null;
  /** Whether the location is hidden until the invitee books. This setting applies only when the share has one custom location. When the share does not override this setting, the value is the Event Type value. */
  hide_location?: boolean | null;
  /** The meeting locations for the share. The array is empty when no custom locations apply to the share. */
  location_configurations?: (ShareShareOverrideLocationConfigurationsItems)[];
  /** The effective availability rules for the share, including rules from the parent Event Type when the share does not define its own. */
  availability_rule?: ShareShareOverrideAvailabilityRule;
};

export type Share = {
  /** The canonical URI of the share. */
  uri: string;
  /** The URI of the contact that the share is for. `null` if the share has no contact. */
  contact: string | null;
  /** The time at which the share was created. */
  created_at: string;
  /** The status of the share: - `active`: invitees can book with the share. - `booked`: an invitee booked with the share. - `expired`: the share expired without a booking. */
  status: ShareStatus;
  /** The scheduling links for the share. The array is empty when the share has no scheduling link. */
  scheduling_links: (ShareSchedulingLinksItems)[];
  /** The effective scheduling settings for bookings with this share. Each field is the value that applies when an invitee books. When the share does not override a setting, the value is the parent Event Type value. */
  share_override: ShareShareOverride;
};

export type SharesCreateShareResponse201 = {
  resource: Share;
};

export type SharesGetParametersSort = "created_at:desc" | "created_at:asc";

export type SharesListSharesResponse200 = {
  /** The set of shares matching the criteria */
  collection: (Share)[];
  pagination: Pagination;
};

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType = "available_moving" | "moving" | "fixed" | "unlimited";

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaLocationConfigurationsItemsKind = "physical" | "ask_invitee" | "custom" | "outbound_call" | "inbound_call" | "google_conference" | "gotomeeting_conference" | "microsoft_teams_conference" | "zoom_conference";

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaLocationConfigurationsItems = {
  location?: string | null;
  additional_info?: string | null;
  phone_number?: string | null;
  position?: number;
  kind: SharesUuidPatchRequestBodyContentApplicationJsonSchemaLocationConfigurationsItemsKind;
};

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsType = "wday" | "date";

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsWday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsIntervalsItems = {
  /** Format: `"hh:mm"` */
  from?: string;
  /** Format: `"hh:mm"` */
  to?: string;
};

export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItems = {
  type: SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsType;
  wday?: SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsWday;
  /** Format: `YYYY-MM-DD` */
  date?: string;
  intervals?: (SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItemsIntervalsItems)[];
};

/** Replaces the existing availability rule */
export type SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule = {
  rules: (SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRuleRulesItems)[];
  timezone: string;
};

export type SharesUpdateShareResponse200 = {
  resource: Share;
};

/** Service response */
export type UsersGetCurrentUserResponse200 = {
  resource: User;
};

/** Service response */
export type UsersGetUserResponse200 = {
  resource: User;
};

export type WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaEventsItems = "invitee.canceled" | "invitee.created" | "invitee_no_show.created" | "invitee_no_show.deleted" | "event_type.created" | "event_type.deleted" | "event_type.updated" | "meeting_recap.created" | "meeting_recap.updated" | "meeting_recap.deleted" | "routing_form_submission.created" | "contact.created" | "contact.updated" | "contact.deleted";

/** Indicates whether the webhook subscription scope is `organization`, `user`, or `group` */
export type WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaScope = "organization" | "user" | "group";

/** Indicates if the webhook subscription is "active" or "disabled". Calendly disables a subscription after 24 hours of unresolved delivery failures. To receive events again, create a new subscription. See [Delivery, retries and failures](https://developer.calendly.com/docs/webhooks/overview#delivery-retries-and-failures). */
export type WebhookSubscriptionState = "active" | "disabled";

export type WebhookSubscriptionEventsItems = "invitee.created" | "invitee.canceled" | "invitee_no_show.created" | "invitee_no_show.deleted" | "event_type.created" | "event_type.deleted" | "event_type.updated" | "meeting_recap.created" | "meeting_recap.updated" | "meeting_recap.deleted" | "routing_form_submission.created" | "contact.created" | "contact.updated" | "contact.deleted";

/** The scope of the webhook subscription */
export type WebhookSubscriptionScope = "user" | "organization" | "group";

/** Webhook Subscription Object */
export type WebhookSubscription = {
  /** Canonical reference (unique identifier) for the webhook */
  uri: string;
  /** The callback URL to use when the event is triggered */
  callback_url: string;
  /** The moment when the webhook subscription was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the webhook subscription was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** The date and time Calendly started to retry a failed delivery. The value is null when no delivery failure is unresolved. See [Delivery, retries and failures](https://developer.calendly.com/docs/webhooks/overview#delivery-retries-and-failures). */
  retry_started_at: string | null;
  /** Indicates if the webhook subscription is "active" or "disabled". Calendly disables a subscription after 24 hours of unresolved delivery failures. To receive events again, create a new subscription. See [Delivery, retries and failures](https://developer.calendly.com/docs/webhooks/overview#delivery-retries-and-failures). */
  state: WebhookSubscriptionState;
  /** A list of events to which the webhook is subscribed */
  events: (WebhookSubscriptionEventsItems)[];
  /** The scope of the webhook subscription */
  scope: WebhookSubscriptionScope;
  /** The URI of the organization that's associated with the webhook subscription */
  organization: string;
  /** The URI of the user that's associated with the webhook subscription */
  user: string | null;
  group: string | null;
  /** The URI of the user who created the webhook subscription */
  creator: string | null;
};

export type WebhooksCreateWebhookSubscriptionResponse201 = {
  resource: WebhookSubscription;
};

export type SampleWebhookDataGetParametersEvent = "invitee.created" | "invitee.canceled" | "invitee_no_show.created" | "invitee_no_show.deleted" | "routing_form_submission.created" | "event_type.created" | "event_type.deleted" | "event_type.updated" | "meeting_recap.created" | "meeting_recap.updated" | "meeting_recap.deleted" | "contact.created" | "contact.updated" | "contact.deleted";

export type SampleWebhookDataGetParametersScope = "user" | "organization" | "group";

/** The event that caused the webhook to fire */
export type WebhookPayloadEvent = "invitee.created" | "invitee.canceled" | "invitee_no_show.created" | "invitee_no_show.deleted" | "routing_form_submission.created" | "event_type.created" | "event_type.deleted" | "event_type.updated" | "meeting_recap.created" | "meeting_recap.updated" | "meeting_recap.deleted" | "contact.created" | "contact.updated" | "contact.deleted";

/** Indicates if the invitee is "active" or "canceled" */
export type InviteePayloadStatus = "active" | "canceled";

/** Payment provider */
export type InviteePayloadPaymentProvider = "stripe" | "paypal";

/** The currency format that the payment is in. */
export type InviteePayloadPaymentCurrency = "AUD" | "CAD" | "EUR" | "GBP" | "USD";

/** Invitee payment */
export type InviteePayloadPayment = {
  /** Unique identifier for the payment */
  external_id: string;
  /** Payment provider */
  provider: InviteePayloadPaymentProvider;
  /** The amount of the payment */
  amount: string;
  /** The currency format that the payment is in. */
  currency: InviteePayloadPaymentCurrency;
  /** Terms of the payment */
  terms: string | null;
  /** Indicates whether the payment was successfully processed */
  successful: boolean;
};

/** Provides data pertaining to the associated no show for the Invitee */
export type InviteePayloadAssociatedNoShow = {
  /** Canonical reference (unique identifier) for the no show */
  uri: string;
  /** The moment when the no show was created */
  created_at: string;
};

/** Assuming reconfirmation is enabled for the event type, when reconfirmation is requested this object is present with a `created_at` that reflects when the reconfirmation notification was sent. Once the invitee has reconfirmed the `confirmed_at` attribute will change from `null` to a timestamp that reflects when they took action. */
export type InviteePayloadReconfirmation = {
  /** When the reconfirmation was created. */
  created_at: string;
  /** When the Invitee confirmed their attendance. */
  confirmed_at: string | null;
};

/** The method used to schedule the event */
export type InviteePayloadSchedulingMethod = "instant_book" | "api";

/** Indicates if the event is "active" or "canceled" */
export type InviteePayloadScheduledEventStatus = "active" | "canceled";

export type InviteePayloadScheduledEventInviteesCounter = {
  /** Total invitees for an event, including invitees that have canceled */
  total: number;
  /** Total invitees for an event that have not canceled */
  active: number;
  /** Maximum number of active invitees that can book the event */
  limit: number;
};

export type InviteePayloadScheduledEventEventMembershipsItems = {
  /** Canonical reference (unique identifier) for the user */
  user: string;
  /** The user's email */
  user_email?: string;
  /** The user's name */
  user_name?: string;
};

/** Information about the invitee's scheduled meeting */
export type InviteePayloadScheduledEvent = {
  /** Canonical reference (unique identifier) for the resource */
  uri: string;
  /** The event name */
  name: string | null;
  /** The event's meeting notes (in non formatted text) */
  meeting_notes_plain?: string | null;
  /** The event's meeting notes (formatted with HTML) */
  meeting_notes_html?: string;
  /** Indicates if the event is "active" or "canceled" */
  status: InviteePayloadScheduledEventStatus;
  /** The moment the event was scheduled to start in UTC time (e.g. "2020-01-02T03:04:05.678123Z"). */
  start_time: string;
  /** The moment the event was scheduled to end in UTC time (e.g. "2020-01-02T03:04:05.678123Z") */
  end_time: string;
  /** The event type associated with this event */
  event_type: string;
  location: Location;
  invitees_counter: InviteePayloadScheduledEventInviteesCounter;
  /** The moment when the event was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the event was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** Event membership list */
  event_memberships: (InviteePayloadScheduledEventEventMembershipsItems)[];
  /** Additional people added to an event by an invitee */
  event_guests: (Guest)[];
  cancellation?: Cancellation;
};

/** The payload that is sent via Webhook when an invitee creates or schedules a meeting, and when an invitee cancels. */
export type InviteePayload = {
  /** Canonical reference (unique identifier) for the invitee */
  uri: string;
  /** The invitee’s email address */
  email: string;
  /** The first name of the invitee who booked the event when the event type is configured to use separate fields for first name and last name. Null when event type is configured to use a single field for name. */
  first_name: string | null;
  /** The last name of the invitee who booked the event when the event type is configured to use separate fields for first name and last name. Null when event type is configured to use a single field for name. */
  last_name: string | null;
  /** The invitee’s name (in human-readable format) */
  name: string;
  /** Indicates if the invitee is "active" or "canceled" */
  status: InviteePayloadStatus;
  /** A collection of the invitee's responses to questions on the event booking confirmation form */
  questions_and_answers: (InviteeQuestionAndAnswer)[];
  /** Time zone to use when displaying time to the invitee */
  timezone: string | null;
  /** A reference to the event */
  event: string;
  /** The moment when the invitee was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment when the invitee was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  tracking: InviteeTracking;
  /** The phone number to use when sending text (SMS) reminders */
  text_reminder_number: string | null;
  /** Indicates if this invitee has rescheduled. If `true`, a reference to the new Invitee instance is provided in the `new_invitee` field. */
  rescheduled: boolean;
  /** Reference to old Invitee instance that got rescheduled */
  old_invitee: string | null;
  /** Link to new invitee, after reschedule */
  new_invitee: string | null;
  /** Link to cancelling the event for the invitee */
  cancel_url: string;
  /** Link to rescheduling the event for the invitee */
  reschedule_url: string;
  /** Reference to a routing form submission that redirected the invitee to a booking page. */
  routing_form_submission: string | null;
  cancellation?: Cancellation;
  /** Invitee payment */
  payment: InviteePayloadPayment | null;
  /** Provides data pertaining to the associated no show for the Invitee */
  no_show: InviteePayloadAssociatedNoShow | null;
  /** Assuming reconfirmation is enabled for the event type, when reconfirmation is requested this object is present with a `created_at` that reflects when the reconfirmation notification was sent. Once the invitee has reconfirmed the `confirmed_at` attribute will change from `null` to a timestamp that reflects when they took action. */
  reconfirmation: InviteePayloadReconfirmation | null;
  /** The method used to schedule the event */
  scheduling_method: InviteePayloadSchedulingMethod | null;
  /** Reference to user URI who scheduled the event */
  invitee_scheduled_by: string | null;
  /** Information about the invitee's scheduled meeting */
  scheduled_event: InviteePayloadScheduledEvent;
};

/** Indicates if the event type is "solo" (belongs to an individual user) or "group" */
export type EventTypePayloadKind = "solo" | "group";

/** Indicates if the event type is "round robin" (alternates between hosts) or "collective" (invitees pick a time when all participants are available) or “multi-pool” (considers availability delineated by pools of participants) or "null" (the event type doesn’t consider the availability of a group participants) */
export type EventTypePayloadPoolingType = "round_robin" | "collective" | "multi_pool";

/** Indicates if the event type is "AdhocEventType" (ad hoc event) or "StandardEventType" (standard event type) */
export type EventTypePayloadType = "StandardEventType" | "AdhocEventType";

/** Indicates if the event type is for a poll or an instant booking */
export type EventTypePayloadBookingMethod = "instant" | "poll";

/** The locale on the event type, used to determine the language of the event type's scheduling page */
export type EventTypePayloadLocale = "en" | "fr" | "es" | "de" | "nl" | "pt" | "it" | "uk";

/** A configuration for an Event Type */
export type EventTypePayload = {
  /** Canonical reference (unique identifier) for the event type */
  uri: string;
  /** The event type name (in human-readable format) */
  name: string | null;
  /** Indicates if the event is active or not. */
  active: boolean;
  /** The portion of the event type's URL that identifies a specific web page (in a human-readable format) */
  slug: string | null;
  /** The URL of the user’s scheduling site where invitees book this event type */
  scheduling_url: string;
  /** The length of sessions booked with this event type */
  duration: number;
  /** Array of duration options. Always null for adhoc event types. */
  duration_options: unknown[] | null;
  /** Indicates if the event type is "solo" (belongs to an individual user) or "group" */
  kind: EventTypePayloadKind;
  /** Indicates if the event type is "round robin" (alternates between hosts) or "collective" (invitees pick a time when all participants are available) or “multi-pool” (considers availability delineated by pools of participants) or "null" (the event type doesn’t consider the availability of a group participants) */
  pooling_type: EventTypePayloadPoolingType | null;
  /** Indicates if the event type is "AdhocEventType" (ad hoc event) or "StandardEventType" (standard event type) */
  type: EventTypePayloadType;
  /** The hexadecimal color value of the event type's scheduling page */
  color: string;
  /** The moment the event type was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The moment the event type was last updated (e.g. "2020-01-02T03:04:05.678123Z") */
  updated_at: string;
  /** Contents of a note that may be associated with the event type */
  internal_note: string | null;
  is_paid: boolean;
  /** The event type's description (in non formatted text) */
  description_plain: string | null;
  profile: Profile;
  /** Indicates if the event type is hidden on the owner's main scheduling page */
  secret: boolean;
  /** Indicates if the event type is for a poll or an instant booking */
  booking_method: EventTypePayloadBookingMethod;
  custom_questions: (EventTypeCustomQuestion)[];
  /** The moment the event type was deleted (e.g. "2020-01-02T03:04:05.678123Z"). Since event types can be deleted but their scheduled events remain it's useful to fetch a deleted event type when you still require event type data for a scheduled event. */
  deleted_at: string | null;
  /** Indicates if this event type is managed by an organization admin */
  admin_managed: boolean;
  /** Configuration information for each possible location for this Event Type */
  locations: unknown[] | null;
  /** Position order of Event Type, starting with 0 (for display purposes) */
  position: number;
  /** The locale on the event type, used to determine the language of the event type's scheduling page */
  locale: EventTypePayloadLocale;
};

/** Contact record for this event. */
export type ContactCreatedWebhookPayloadContact = {
  /** Contact resource URI */
  uri: string;
  /** How the contact was created */
  creation_source: string;
  /** The contact's name (human-readable format). */
  name: string;
  /** The contact's email addresses. Max 10. */
  emails: (Email)[];
  /** The contact's phone numbers. Max 10. */
  phone_numbers?: (PhoneNumber)[];
  /** The time zone to use when presenting time to the contact. */
  timezone?: string | null;
  /** The contact's job title. */
  job_title?: string | null;
  /** The contact's company name. */
  company?: string | null;
  /** The contact's two letter country code. *(ISO 3166-1 alpha-2)* */
  country?: string | null;
  /** The contact's state, province, or region. */
  state?: string | null;
  /** The contact's city. */
  city?: string | null;
  /** The URL of the contact's LinkedIn profile. */
  linkedin?: string | null;
  /** The contact's custom field values. */
  custom_fields?: (ContactCustomField)[];
  /** The moment when the contact was created (e.g. "2026-01-15T18:01:09Z") */
  created_at: string;
  /** The moment when the contact was last updated (e.g. "2026-01-15T18:01:09Z") */
  updated_at: string;
  /** Start time of the next scheduled meeting from interaction summaries (ISO 8601), or null when unknown. Always null on `contact.created`. */
  next_meeting_date: string | null;
  /** Start time of the most recent meeting from interaction summaries (ISO 8601), or null when unknown. Always null on `contact.created`. */
  last_meeting_date: string | null;
  /** Timestamp of the most recent interaction from interaction summaries (ISO 8601), or null when unknown. Always null on `contact.created`. */
  last_interaction_date: string | null;
  /** Earliest email interaction (ISO 8601). Always null on `contact.created`. */
  first_email_date?: string | null;
  /** Latest email interaction (ISO 8601). Always null on `contact.created`. */
  last_email_date?: string | null;
};

/** Payload for `contact.created` (`user_uuid` plus `contact`) */
export type ContactCreatedWebhookPayload = {
  /** User unique identifier */
  user_uuid: string;
  /** Contact record for this event. */
  contact: ContactCreatedWebhookPayloadContact;
};

/** Contact record for this event. */
export type ContactUpdatedWebhookPayloadContact = {
  /** Contact resource URI */
  uri: string;
  /** How the contact was created */
  creation_source: string;
  /** The contact's name (human-readable format). */
  name: string;
  /** The contact's email addresses. Max 10. */
  emails: (Email)[];
  /** The contact's phone numbers. Max 10. */
  phone_numbers?: (PhoneNumber)[];
  /** The time zone to use when presenting time to the contact. */
  timezone?: string | null;
  /** The contact's job title. */
  job_title?: string | null;
  /** The contact's company name. */
  company?: string | null;
  /** The contact's two letter country code. *(ISO 3166-1 alpha-2)* */
  country?: string | null;
  /** The contact's state, province, or region. */
  state?: string | null;
  /** The contact's city. */
  city?: string | null;
  /** The URL of the contact's LinkedIn profile. */
  linkedin?: string | null;
  /** The contact's custom field values. */
  custom_fields?: (ContactCustomField)[];
  /** The moment when the contact was created (e.g. "2026-01-15T18:01:09Z") */
  created_at: string;
  /** The moment when the contact was last updated (e.g. "2026-01-15T18:01:09Z") */
  updated_at: string;
  /** Start time of the next scheduled meeting from interaction summaries (ISO 8601), or null when unknown. Null when unknown. */
  next_meeting_date: string | null;
  /** Start time of the most recent meeting from interaction summaries (ISO 8601), or null when unknown. Null when unknown. */
  last_meeting_date: string | null;
  /** Timestamp of the most recent interaction from interaction summaries (ISO 8601), or null when unknown. Null when unknown. */
  last_interaction_date: string | null;
  /** Earliest email interaction (ISO 8601). Null when unknown. */
  first_email_date?: string | null;
  /** Latest email interaction (ISO 8601). Null when unknown. */
  last_email_date?: string | null;
};

/** Payload for `contact.updated` (`user_uuid` plus `contact`). */
export type ContactUpdatedWebhookPayload = {
  /** User unique identifier */
  user_uuid: string;
  /** Contact record for this event. */
  contact: ContactUpdatedWebhookPayloadContact;
};

/** Deleted contact snapshot */
export type ContactDeletedWebhookPayloadContact = {
  /** Contact resource URI */
  uri: string;
  /** Timestamp when the contact was deleted */
  deleted_at: string;
};

/** Payload for `contact.deleted` (`user_uuid` plus nested `contact` with `uri` and `deleted_at`). */
export type ContactDeletedWebhookPayload = {
  /** User unique identifier */
  user_uuid: string;
  /** Deleted contact snapshot */
  contact: ContactDeletedWebhookPayloadContact;
};

export type MeetingRecapCreatedWebhookPayloadEventAttendeesItems = {
  host: boolean;
  user_email: string;
  user_name: string;
};

/** Snapshot of the related scheduled event */
export type MeetingRecapCreatedWebhookPayloadEvent = {
  /** Scheduled event resource URI (present when the event provider is Calendly) */
  uri?: string;
  name?: string;
  start_time?: string;
  end_time?: string;
  location?: Location;
  attendees?: (MeetingRecapCreatedWebhookPayloadEventAttendeesItems)[];
};

/** Meeting recap resource references and content */
export type MeetingRecapCreatedWebhookPayloadRecap = {
  /** Meeting recap resource URI */
  uri: string;
  /** Markdown summary of the meeting */
  summary_md?: string;
  /** Markdown action items from the meeting */
  action_items_md?: string;
  /** Markdown discussion points */
  discussion_md?: string;
  /** Transcript resource URI */
  transcript: string;
  /** URL for sharing this meeting recap with others. Access is determined by the recap’s sharing settings. */
  share_link?: string;
  /** When the meeting recap was created */
  created_at?: string;
  /** When the meeting recap was last updated */
  updated_at?: string;
};

/** V2 webhook payload for `meeting_recap.created` */
export type MeetingRecapCreatedWebhookPayload = {
  /** When the meeting recap was processed/completed. */
  created_at: string;
  /** Snapshot of the related scheduled event */
  event: MeetingRecapCreatedWebhookPayloadEvent;
  /** Meeting recap resource references and content */
  recap: MeetingRecapCreatedWebhookPayloadRecap;
};

export type MeetingRecapUpdatedWebhookPayloadEventAttendeesItems = {
  host: boolean;
  user_email: string;
  user_name: string;
};

/** Snapshot of the related scheduled event */
export type MeetingRecapUpdatedWebhookPayloadEvent = {
  /** Scheduled event resource URI (present when the event provider is Calendly) */
  uri?: string;
  name?: string;
  start_time?: string;
  end_time?: string;
  location?: Location;
  attendees?: (MeetingRecapUpdatedWebhookPayloadEventAttendeesItems)[];
};

/** Updated meeting recap resource */
export type MeetingRecapUpdatedWebhookPayloadRecap = {
  /** Meeting recap resource URI */
  uri: string;
  /** Markdown summary of the meeting */
  summary_md?: string;
  /** Markdown action items from the meeting */
  action_items_md?: string;
  /** Markdown discussion points */
  discussion_md?: string;
  /** Transcript resource URI */
  transcript?: string;
  /** URL for sharing this meeting recap with others. Access is determined by the recap’s sharing settings. */
  share_link?: string;
  /** When the meeting recap was created */
  created_at?: string;
  /** When the meeting recap was last updated */
  updated_at?: string;
};

/** V2 webhook payload for `meeting_recap.updated` */
export type MeetingRecapUpdatedWebhookPayload = {
  /** Snapshot of the related scheduled event */
  event: MeetingRecapUpdatedWebhookPayloadEvent;
  /** Updated meeting recap resource */
  recap: MeetingRecapUpdatedWebhookPayloadRecap;
};

/** Related scheduled event reference */
export type MeetingRecapDeletedWebhookPayloadEvent = {
  /** Scheduled event resource URI (present when the event provider is Calendly) */
  uri?: string;
};

/** Deleted meeting recap resource reference */
export type MeetingRecapDeletedWebhookPayloadRecap = {
  /** Meeting recap resource URI */
  uri: string;
  /** When the meeting recap was deleted */
  deleted_at: string;
};

/** V2 webhook payload for `meeting_recap.deleted` */
export type MeetingRecapDeletedWebhookPayload = {
  /** Related scheduled event reference */
  event?: MeetingRecapDeletedWebhookPayloadEvent;
  /** Deleted meeting recap resource reference */
  recap: MeetingRecapDeletedWebhookPayloadRecap;
};

/** The payload for the webhook event. The data in the payload depends on the event.  For example, an `invitee.*` event produces an `Invitee` object in the payload. */
export type WebhookPayloadPayload = InviteePayload | RoutingFormSubmission | EventTypePayload | ContactCreatedWebhookPayload | ContactUpdatedWebhookPayload | ContactDeletedWebhookPayload | MeetingRecapCreatedWebhookPayload | MeetingRecapUpdatedWebhookPayload | MeetingRecapDeletedWebhookPayload;

/** Webhook Payload Object */
export type WebhookPayload = {
  /** The event that caused the webhook to fire */
  event: WebhookPayloadEvent;
  /** The moment when the webhook payload was created (e.g. "2020-01-02T03:04:05.678123Z") */
  created_at: string;
  /** The user who created the webhook subscription. This value matches the `creator` of the subscription. To identify the connected account in a multi-account app, see [Route deliveries in a multi-account app](https://developer.calendly.com/docs/webhooks/overview#route-deliveries-in-a-multi-account-app). */
  created_by: string;
  /** The payload for the webhook event. The data in the payload depends on the event.  For example, an `invitee.*` event produces an `Invitee` object in the payload. */
  payload: WebhookPayloadPayload;
};

export type WebhooksGetWebhookSubscriptionResponse200 = {
  resource: WebhookSubscription;
};

export type WebhookSubscriptionsGetParametersScope = "organization" | "user" | "group";

export type WebhooksListWebhookSubscriptionsResponse200 = {
  collection: (WebhookSubscription)[];
  pagination: Pagination;
};
