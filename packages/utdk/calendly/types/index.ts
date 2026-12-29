import type { ActivityLogEntriesGetParametersSortSchemaItems, ActivityLogListActivityLogEntriesResponse200, AvailabilityCreateUserAvailabilityScheduleResponse201, AvailabilityGetEventTypeAvailabilityResponse200, AvailabilityGetUserAvailabilityScheduleResponse200, AvailabilityListEventTypeMeetingLimitsResponse200, AvailabilityListUserAvailabilitySchedulesResponse200, AvailabilityListUserBusyTimesResponse200, AvailabilityListUserHolidaysResponse200, AvailabilityListUserMeetingLimitsResponse200, AvailabilityRule, AvailabilityUpdateEventTypeAvailabilityResponse200, AvailabilityUpdateEventTypeMeetingLimitsResponse200, AvailabilityUpdateUserAvailabilityScheduleResponse200, AvailabilityUpdateUserHolidayResponse200, AvailabilityUpdateUserMeetingLimitsResponse200, ContactListsGetParametersType, ContactsAddContactsToStaticListResponse200, ContactsCreateContactCustomFieldDefinitionResponse201, ContactsCreateContactListResponse201, ContactsCreateContactResponse201, ContactsCreateNoteResponse201, ContactsGetContactCustomFieldDefinitionResponse200, ContactsGetContactListResponse200, ContactsGetContactResponse200, ContactsGetNoteResponse200, ContactsListContactCustomFieldDefinitionsResponse200, ContactsListContactListsResponse200, ContactsListContactsResponse200, ContactsListNotesResponse200, ContactsPostRequestBodyContentApplicationJsonSchemaCustomFieldsItems, ContactsRemoveContactsFromStaticListResponse200, ContactsUpdateContactListResponse200, ContactsUpdateContactResponse200, ContactsUuidPatchRequestBodyContentApplicationJsonSchemaCustomFieldsItems, CreateContactCustomFieldDefinitionRequestFieldType, CreateContactCustomFieldDefinitionRequestOptionsItems, DataComplianceDeleteInviteeDataResponse202, DataComplianceDeleteScheduledEventDataResponse202, Email, EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule, EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilitySetting, EventTypesCreateEventTypeResponse201, EventTypesCreateOneOffEventTypeResponse201, EventTypesGetEventTypeResponse200, EventTypesListEventTypeAvailableTimesResponse200, EventTypesListEventTypeMembershipsResponse200, EventTypesListEventTypeNotificationSettingsResponse200, EventTypesListEventTypesResponse200, EventTypesPostRequestBodyContentApplicationJsonSchemaAfterBuffer, EventTypesPostRequestBodyContentApplicationJsonSchemaBeforeBuffer, EventTypesPostRequestBodyContentApplicationJsonSchemaLocale, EventTypesUpdateEventTypeNotificationSettingsResponse200, EventTypesUpdateEventTypeResponse200, EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaAfterBuffer, EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaBeforeBuffer, EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaLocale, EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType, GroupsGetGroupRelationshipResponse200, GroupsGetGroupResponse200, GroupsListGroupRelationshipsResponse200, GroupsListGroupsResponse200, InviteeLocation, InviteeQuestionAndAnswer, InviteeTracking, InviteesPostRequestBodyContentApplicationJsonSchemaInvitee, LocationConfiguration, LocationsListUserLocationsResponse200, MeetingRecapsGetParametersStatus, NotetakerGetMeetingRecapResponse200, NotetakerGetMeetingRecapTranscriptResponse200, NotetakerListMeetingRecapsResponse200, NotetakerUpdateMeetingRecapResponse200, OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaDateSetting, OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaLocation, OrganizationMembershipsGetParametersRole, OrganizationsCreateOrganizationInvitationResponse201, OrganizationsGetOrganizationInvitationResponse200, OrganizationsGetOrganizationMembershipResponse200, OrganizationsGetOrganizationResponse200, OrganizationsGetTeamResponse200, OrganizationsListOrganizationInvitationsResponse200, OrganizationsListOrganizationMembershipsResponse200, OrganizationsListTeamsResponse200, OrganizationsUuidInvitationsGetParametersStatus, OutgoingCommunicationsListOutgoingCommunicationsResponse200, PhoneNumber, RoutingFormsGetRoutingFormResponse200, RoutingFormsGetRoutingFormSubmissionResponse200, RoutingFormsListRoutingFormSubmissionsResponse200, RoutingFormsListRoutingFormsResponse200, SampleWebhookDataGetParametersEvent, SampleWebhookDataGetParametersScope, ScheduledEventsCreateEventInviteeResponse201, ScheduledEventsCreateInviteeNoShowResponse201, ScheduledEventsCreateScheduledEventCancellationResponse201, ScheduledEventsGetEventInviteeResponse200, ScheduledEventsGetInviteeNoShowResponse200, ScheduledEventsGetParametersStatus, ScheduledEventsGetScheduledEventResponse200, ScheduledEventsListEventInviteesResponse200, ScheduledEventsListScheduledEventsResponse200, ScheduledEventsUuidInviteesGetParametersStatus, SchedulingLinksCreateSchedulingLinkResponse201, SchedulingLinksPostRequestBodyContentApplicationJsonSchemaMaxEventCount, SchedulingLinksPostRequestBodyContentApplicationJsonSchemaOwnerType, SharesCreateShareResponse201, SharesGetParametersSort, SharesListSharesResponse200, SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRule, SharesPostRequestBodyContentApplicationJsonSchemaLocationConfigurationsItems, SharesPostRequestBodyContentApplicationJsonSchemaPeriodType, SharesUpdateShareResponse200, SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule, SharesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType, UpdateEventTypeNotificationSettingsRequestCalendarInvitation, UpdateEventTypeNotificationSettingsRequestCancellationEmail, UpdateEventTypeNotificationSettingsRequestConfirmationEmail, UpdateEventTypeNotificationSettingsRequestConfirmationType, UpdateEventTypeNotificationSettingsRequestEmailFollowUp, UpdateEventTypeNotificationSettingsRequestEmailReminder, UpdateEventTypeNotificationSettingsRequestReplyTo, UpdateEventTypeNotificationSettingsRequestTextReminder, UsersGetCurrentUserResponse200, UsersGetUserResponse200, WebhookPayload, WebhookSubscriptionsGetParametersScope, WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaEventsItems, WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaScope, WebhooksCreateWebhookSubscriptionResponse201, WebhooksGetWebhookSubscriptionResponse200, WebhooksListWebhookSubscriptionsResponse200 } from "./schemas.js";

export type CalendlyClient = {
  /**
   * <Info> > This endpoint requires an <strong>Enterprise</strong> subscription. </Info> <Info title="Required scopes"> > `activity_log:read` </Info>  Returns a list of activity log entries
   */
  listActivityLogEntries: (input: {
    /** Return activity log entries from the organization associated with this URI */
    organization: string;
    /** Filters entries based on the search term.  Supported operators:   - `|` - to allow filtering by one term or another. Example: `this | that`   - `+` - to allow filtering by one term and another. Example: `this + that`   - `"` - to allow filtering by an exact search term. Example: `"email@website.com"`   - `-` - to omit specific terms from results. Example: `Added -User`   - `()` - to allow specifying precedence during a search. Example: `(this + that) OR (person + place)`   - `*` - to allow prefix searching. Example `*@other-website.com`  */
    search_term?: string;
    /** Return entries from the user(s) associated with the provided URIs */
    actor?: (string)[];
    /** Order results by the specified field and direction. List of {field}:{direction} values. */
    sort?: (ActivityLogEntriesGetParametersSortSchemaItems)[];
    /** Include entries that occurred after this time (sample time format: "2020-01-02T03:04:05.678Z"). This time should use the UTC timezone. */
    min_occurred_at?: string;
    /** Include entries that occurred prior to this time (sample time format: "2020-01-02T03:04:05.678Z"). This time should use the UTC timezone. */
    max_occurred_at?: string;
    /** The token to pass to get the next portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
    /** The categories of the entries */
    namespace?: (string)[];
    /** The action(s) associated with the entries */
    action?: (string)[];
  }) => Promise<ActivityLogListActivityLogEntriesResponse200>;

  /**
   * Returns the availability schedules of the given user.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  listUserAvailabilitySchedules: (input: {
    /** A URI reference to a user */
    user: string;
  }) => Promise<AvailabilityListUserAvailabilitySchedulesResponse200>;

  /**
   * Creates a new availability schedule for the authenticated user. The schedule is not applied to any event type until configured separately.  **Rules requirements:** - Must include exactly one `wday` rule for each day of the week (sunday through saturday). - `date` rules are optional overrides on top of the weekly rules. - Date rules dated before today, in the schedule's timezone, will return `400 Bad Request`. - An empty `intervals` array means no availability for that weekday or date.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  createUserAvailabilitySchedule: (input: {
    /** The name of this Availability Schedule. */
    name: string;
    /** The timezone for which this Availability Schedule is originated in. */
    timezone: string;
    /** Complete set of availability rules for the schedule. Must include exactly one wday rule for each day of the week. date rules are optional overrides on top of the weekly rules. */
    rules: (AvailabilityRule)[];
  }) => Promise<AvailabilityCreateUserAvailabilityScheduleResponse201>;

  /**
   * This will return the availability schedule of the given UUID.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  getUserAvailabilitySchedule: (input: {
    /** The UUID of the availability schedule. */
    uuid: string;
  }) => Promise<AvailabilityGetUserAvailabilityScheduleResponse200>;

  /**
   * Renames a schedule, changes its timezone or rules, or makes it the default.  **Behavior:** * Omitted fields are left unchanged. When rules is sent, it replaces the schedule's entire rule set. * To change part of the rules, such as one weekday or one date, read the schedule with GET /user_availability_schedules/{uuid}, edit it, and send all the rules back. * date rules dated before yesterday, in the schedule's timezone, return 400. Yesterday and later dates are allowed. * default: true makes this schedule the default and the previous default stops being one, in a single step. The user never has zero defaults. * default: false is not a supported target state and returns 400. * Changes apply to every Event Type that uses the schedule. Which Event Types use it does not change.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  updateUserAvailabilitySchedule: (input: {
    /** New name for the availability schedule. */
    name?: string;
    /** IANA time zone used to interpret the schedule's availability rules. Changing it is expected to keep each rule's local times, so their absolute times shift. */
    timezone?: string;
    /** Complete replacement set of availability rules for the schedule. Same structure and validation as rules in Create User Availability Schedule. Must include exactly one wday rule for each day of the week when provided. date rules are optional overrides on top of the weekly rules. */
    rules?: (AvailabilityRule)[];
    /** Sets the availability schedule as the user's default schedule when true. false is not a supported target state and returns 400. */
    default?: boolean;
    /** The UUID of the availability schedule. */
    uuid: string;
  }) => Promise<AvailabilityUpdateUserAvailabilityScheduleResponse200>;

  /**
   * Return the availability for an event type  <Info title="Required scopes"> > `availability:read` </Info>
   */
  getEventTypeAvailability: (input: {
    /** The URI associated with the event type */
    event_type: string;
  }) => Promise<AvailabilityGetEventTypeAvailabilityResponse200>;

  /**
   * Update an event type availability schedule. Set **Custom hours** by sending `timezone` and optionally `rules`. Apply an existing **Named schedule** by sending `user_availability_schedule`.  If the Event Type's `availability_setting` is `all`, Named schedule mode returns 400.  In Named schedule mode, `availability_rule.name` and `availability_rule.uri` are the applied schedule's. In Custom hours mode, `name` is `null`, as today.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  updateEventTypeAvailability: (input: {
    /** Send exactly one mode. On the request, `availability_rule.uri` is deprecated and ignored. Use `user_availability_schedule` in Named schedule mode.  **Named schedule mode** — Send `user_availability_schedule` and optionally `user`. Do not send `timezone` or `rules`.  **Custom hours mode** — Send `timezone` and optionally `rules`. Do not send `user_availability_schedule`.  Send both modes or send neither mode. The API returns 400. */
    availability_rule: EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule;
    /** By default every host on the Event Type shares an identical schedule. */
    availability_setting?: EventTypeAvailabilitySchedulesPatchRequestBodyContentApplicationJsonSchemaAvailabilitySetting;
    /** Event Type uri in which to update the availability schedule */
    event_type: string;
  }) => Promise<AvailabilityUpdateEventTypeAvailabilityResponse200>;

  /**
   * Returns the limits on how many times one Event Type can be booked in a day, week, or month.  The collection holds one item for the requested Event Type and is not paginated. An Event Type without limits gets an item with all three limit fields `null`, not an empty collection or a 404. A round robin Event Type also has one item, because all of its hosts share one set of limits.  The authenticated user must be able to view the Event Type, the same check as getting the Event Type. Otherwise, the request returns 403. A managed Event Type template returns 400.  A limit counts every scheduled meeting of this Event Type that is not canceled, whichever host it is with. On a round robin Event Type, all hosts share one limit; to cap one host, use that host's own meeting limits. A meeting counts once, however many invitees it has. Days are measured in the timezone of the Event Type's availability, weeks run Sunday through Saturday, and months are calendar months. These limits apply together with each host's own meeting limits, and the limit that is reached first makes the host unavailable.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  listEventTypeMeetingLimits: (input: {
    /** Returns the meeting limits of this Event Type. Use the Event Type's URI. */
    event_type: string;
  }) => Promise<AvailabilityListEventTypeMeetingLimitsResponse200>;

  /**
   * Sets or removes the limits on how many times one Event Type can be booked in a day, week, or month.  Send at least one of `daily_limit`, `weekly_limit`, or `monthly_limit`; a body with none of the three returns 400. Unknown fields are ignored. Omitted fields are left unchanged, and `null` removes a limit. Each value must be a whole number from 1 to 9999; anything else, including `0`, returns 400. Each period is independent, so a weekly limit lower than the daily limit is allowed. Setting the current values succeeds and returns the current state. Host limits and the limits on other Event Types are not changed.  The authenticated user must be able to edit the Event Type, the same check as editing it in Calendly. Otherwise, the request returns 403. On an Event Type that an admin manages, if the admin has locked its limits, a change to a limit returns 403 with a `field_locked` entry in `details` for each limit that would change. A limit sent with its current value is accepted. A managed Event Type template returns 400.  A limit counts every scheduled meeting of this Event Type that is not canceled, whichever host it is with. On a round robin Event Type, all hosts share one limit; to cap one host, use that host's own meeting limits. These limits apply together with each host's own meeting limits, and the limit that is reached first makes the host unavailable.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  updateEventTypeMeetingLimits: (input: {
    /** New daily limit, a whole number from 1 to 9999. `null` removes the daily limit. Omit to leave it unchanged. */
    daily_limit?: number | null;
    /** New weekly limit, a whole number from 1 to 9999. `null` removes the weekly limit. Omit to leave it unchanged. */
    weekly_limit?: number | null;
    /** New monthly limit, a whole number from 1 to 9999. `null` removes the monthly limit. Omit to leave it unchanged. */
    monthly_limit?: number | null;
    /** URI of the Event Type whose meeting limits should be changed. */
    event_type: string;
  }) => Promise<AvailabilityUpdateEventTypeMeetingLimitsResponse200>;

  /**
   * Returns an ascending list of user internal and external scheduled events within a specified date range.  Date range can be no greater than 1 week (7 days).  **NOTE:** * This endpoint does not support traditional keyset pagination. * External events will only be returned for calendars that have "Check for conflicts" configured.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  listUserBusyTimes: (input: {
    /** The uri associated with the user */
    user: string;
    /** Start time of the requested availability range. Date cannot be in the past. */
    start_time: string;
    /** End time of the requested availability range. Date must be in the future of start_time. */
    end_time: string;
  }) => Promise<AvailabilityListUserBusyTimesResponse200>;

  /**
   * Returns a list of holidays in the holiday country for the user that you specify in `user`. The collection includes every holiday in that country, whether or not the user observes it. Holidays the user does not observe have `enabled: false`. If the user has turned off holidays for their country, every item has `enabled: false`. The collection is not empty.  The response returns the full collection. Calendly returns at most one entry per predefined holiday in the user's country, so the collection has fewer than 100 items. It does not support `count`, `page_token`, or a `pagination` object.  The default order matches Calendly's predefined holiday order for that country.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  listUserHolidays: (input: {
    /** The URI of the user whose holidays should be returned. Must be the authenticated user. Another user returns 403. */
    user: string;
  }) => Promise<AvailabilityListUserHolidaysResponse200>;

  /**
   * Returns a user's host-level meeting limits (daily, weekly, and monthly caps across all Event Types).  The collection holds one item for the requested user and is not paginated. A user who has never set a limit gets an item with all three limit fields `null`, not an empty collection or a 404.  `user` must be the authenticated user. Any other user returns 403, including for an organization admin.  A limit counts every scheduled meeting the user hosts that is not canceled, across all of their Event Types. A meeting counts once, however many invitees it has. Events on connected calendars do not count. Days are measured in the timezone of the Event Type being booked, weeks run Sunday through Saturday, and months are calendar months. Limits are not applied to bookings made on someone else's behalf, or on Event Types that allow double booking.  <Info title="Required scopes"> > `availability:read` </Info>
   */
  listUserMeetingLimits: (input: {
    /** A URI reference to a user */
    user: string;
  }) => Promise<AvailabilityListUserMeetingLimitsResponse200>;

  /**
   * Sets or removes the authenticated user's host-level meeting limits (daily, weekly, and monthly caps across all Event Types).  Send at least one of `daily_limit`, `weekly_limit`, or `monthly_limit`; a body with none of the three returns 400. Unknown fields are ignored. Omitted fields are left unchanged, and `null` removes a limit. Each value must be a whole number from 1 to 9999; anything else, including `0`, returns 400. Each period is independent, so a weekly limit lower than the daily limit is allowed. Setting the current values succeeds and returns the current state. Event Type limits are not changed.  `user` must be the authenticated user. Any other user returns 403, including for an organization admin.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  updateUserMeetingLimits: (input: {
    /** New daily limit, a whole number from 1 to 9999. `null` removes the daily limit. Omit to leave it unchanged. */
    daily_limit?: number | null;
    /** New weekly limit, a whole number from 1 to 9999. `null` removes the weekly limit. Omit to leave it unchanged. */
    weekly_limit?: number | null;
    /** New monthly limit, a whole number from 1 to 9999. `null` removes the monthly limit. Omit to leave it unchanged. */
    monthly_limit?: number | null;
    /** URI of the authenticated user whose meeting limits should be changed. */
    user: string;
  }) => Promise<AvailabilityUpdateUserMeetingLimitsResponse200>;

  /**
   * Updates a user holiday for the user that you specify in `user`. Changes only the fields that you send.  The change applies to every schedule and Event Type. It applies every year the holiday recurs. There is no per-year exception.  Setting the current value succeeds and returns the current state.  <Info title="Required scopes"> > `availability:write` </Info>
   */
  updateUserHoliday: (input: {
    /** Whether the user observes this holiday. When `true`, the user is unavailable on `next_date` for every schedule and Event Type, and date-specific hours on that date do not open any time. */
    enabled?: boolean;
    /** Calendly's identifier for the holiday, including its country, for example `US.IND`. Unique across countries. */
    key: string;
    /** The URI of the user whose holiday should be updated. Must be the authenticated user. Another user returns 403. */
    user: string;
  }) => Promise<AvailabilityUpdateUserHolidayResponse200>;

  /**
   * Adds contacts to a List. Maximum 500 contacts in each request. This operation is idempotent: a contact that is already on the List does not change, and you can safely retry failed contacts.  Contacts that do not exist or that the user cannot access are counted in `invalid`. The other contacts are still processed. URIs are listed only for contacts that were not added.  A View returns 409, because the saved filters of a View decide its contacts.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  addContactsToStaticList: (input: {
    /** Contact URIs. Minimum 1, maximum 500. A contact that appears more than once is processed once. */
    contacts: (string)[];
    /** The UUID of the contact list, from the end of its `uri`. */
    uuid: string;
  }) => Promise<ContactsAddContactsToStaticListResponse200>;

  /**
   * Returns a collection of Contacts.  Meeting date filters use the meeting dates recorded on each contact. Contacts with no recorded date for that field are not included.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  listContacts: (input: {
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at, updated_at. Sort direction is specified as: asc, desc. */
    sort?: string;
    /** Filter results by exact match on email address. Accepts a comma-separated list. */
    email?: string;
    /** Filter results by exact match on phone number. Accepts a comma-separated list. */
    phone_number?: string;
    /** Filter results by exact match on the IANA time zone name(s). Accepts a comma-separated list of time zones. */
    timezone?: string;
    /** Returns only contacts whose last recorded meeting date is on or after this date (inclusive). Use an ISO 8601 date-time in UTC. Calendly compares only the UTC date and ignores the time of day. For example, `2026-11-02T18:30:00Z` returns the same contacts as `2026-11-02T00:00:00Z`. */
    min_last_meeting_date?: string;
    /** Returns only contacts whose last recorded meeting date is before this date (exclusive). Use an ISO 8601 date-time in UTC. Calendly compares only the UTC date and ignores the time of day. For example, `2026-11-03T18:30:00Z` returns the same contacts as `2026-11-03T00:00:00Z`. If this date is after the UTC date 30 days from today, Calendly uses that date as the exclusive bound. */
    max_last_meeting_date?: string;
    /** Returns only contacts whose next recorded meeting date is on or after this date (inclusive). Use an ISO 8601 date-time in UTC. Calendly compares only the UTC date and ignores the time of day. For example, `2026-11-02T18:30:00Z` returns the same contacts as `2026-11-02T00:00:00Z`. */
    min_next_meeting_date?: string;
    /** Returns only contacts whose next recorded meeting date is before this date (exclusive). Use an ISO 8601 date-time in UTC. Calendly compares only the UTC date and ignores the time of day. For example, `2026-11-03T18:30:00Z` returns the same contacts as `2026-11-03T00:00:00Z`. If this date is after the UTC date 30 days from today, Calendly uses that date as the exclusive bound. */
    max_next_meeting_date?: string;
    /** Filter results by partial match on name(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values). */
    name?: string;
    /** Filter results by partial match on job title(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values). */
    job_title?: string;
    /** Filter results by partial match on company name(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values). */
    company?: string;
    /** Filter results by exact match on two-letter country code (ISO 3166-1 alpha-2). Accepts a comma-separated list. */
    country?: string;
    /** Filter results by exact match on state(s), province(s), or region(s). Accepts a comma-separated list of values. */
    state?: string;
    /** Filter results by exact match on city(ies). Accepts a comma-separated list of values. */
    city?: string;
    /** Return only the contacts in this List or View (a contact list URI). For a `dynamic_view`, Calendly applies the View's saved filters in the user's time zone, as in the Calendly web app. If a View's saved filters change after a `page_token` is issued, that `page_token` returns 400. Request the first page again. An unknown or hidden contact list returns 404. */
    contact_list?: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** Omit the listed fields from the response. Currently only `custom_fields` is supported. When omitted, all fields are returned. */
    exclude?: string;
  }) => Promise<ContactsListContactsResponse200>;

  /**
   * Create a new Contact  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  createContact: (input: {
    name: string;
    /** The user's email addresses. Max 10. */
    emails: (Email)[];
    /** The user's phone numbers. Max 10. */
    phone_numbers?: (PhoneNumber)[];
    timezone?: string;
    job_title?: string;
    company?: string;
    country?: string;
    state?: string;
    city?: string;
    linkedin?: string;
    /** Custom field values to set on the contact. Each item requires a `uuid` (the custom field definition identifier) and a `value`; any other keys (such as `label`) are ignored. The entire request is rejected if any `uuid` is unknown, any `value` is the wrong type for its field (including an array for a scalar field or a scalar for an array field), or any `single_select` `value` is not one of the field definition's option `uuid`s or `label`s (an invalid `single_select` value returns an error that lists the valid options). */
    custom_fields?: (ContactsPostRequestBodyContentApplicationJsonSchemaCustomFieldsItems)[];
  }) => Promise<ContactsCreateContactResponse201>;

  /**
   * Returns all custom field definitions available to the authenticated user or organization.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  listContactCustomFieldDefinitions: () => Promise<ContactsListContactCustomFieldDefinitionsResponse200>;

  /**
   * Creates a contact custom field definition. The caller must have permission to create custom fields.  Send `Content-Type: application/json`. Supply only `label`, `field_type`, and the fields required for that type. Do not supply IDs, URIs, timestamps, `source`, `question_uuid`, or `custom_field`. Option objects accept only `label`. Unknown fields are rejected.  Leading and trailing whitespace is removed from the field label. The result must contain 1 to 255 characters. Currency codes are not case-sensitive and are converted to uppercase. Options keep their request order. Duplicate nonblank option labels are allowed. The server assigns option UUIDs. Each response option includes `color`, which is `null` when no color is set.  Invalid fields return 400. A field label that already exists returns 409. Field-name checks ignore case. If `City` exists, creating `city` returns 409. The default rate limit applies.  Example validation error: ```json {"title":"Invalid Argument","message":"The supplied parameters are invalid.","details":[{"parameter":"options","message":"Supply 1 to 10 label-only options for a single_select field."}]} ```  Example duplicate-label error: ```json {"title":"Already Exists","message":"The resource already exists","details":[{"parameter":"label","message":"A custom field with this label already exists."}]} ```  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  createContactCustomFieldDefinition: (input: {
    /** Display name. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. */
    label: string;
    /** Field type. Supported values: - `text`: A text value. - `number`: A numeric value. - `currency`: A monetary amount in the specified currency. Send `currency` with this value. - `tags`: A list of text labels. - `date`: A calendar date. - `single_select`: One value from the field's configured options. Send `options` with this value.  System-generated `invitee_question` fields cannot be created. */
    field_type: CreateContactCustomFieldDefinitionRequestFieldType;
    /** Required only for `currency` fields. Supported codes are `USD`, `EUR`, `GBP`, `JPY`, `CHF`, `CAD`, `AUD`, `CNY`, `SGD`, `INR`, and `KRW`. Codes are not case-sensitive. The response uses uppercase. Other field types reject this field. */
    currency?: string;
    /** Required only for `single_select` fields. Supply 1 to 10 label-only objects in display order. Duplicate labels are allowed. The server assigns option UUIDs. Other field types reject this field. */
    options?: (CreateContactCustomFieldDefinitionRequestOptionsItems)[];
  }) => Promise<ContactsCreateContactCustomFieldDefinitionResponse201>;

  /**
   * Returns the user's saved contact groupings: Lists (`static_list`) and Views (`dynamic_view`). This endpoint returns contact lists, not contacts. To get the contacts in a List or View, use List Contacts with the `contact_list` filter.  All of the user's Lists and Views come back in one response, without pages. A user can have at most 25 Lists and Views. `pagination.count` is the number of Lists and Views returned, and the other `pagination` fields are always `null`.  The order is the same as in the Calendly web app. Views that a CSV import creates are not returned, but they count toward the limit of 25 Lists and Views.  `contact_count` is the number of contacts in each List or View. For a List, it is the number of members. For a View, it is the number of contacts that currently match the saved filters of the View. It is `null` when the count is not available, for example when the count times out.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  listContactLists: (input: {
    type?: ContactListsGetParametersType;
  }) => Promise<ContactsListContactListsResponse200>;

  /**
   * Creates a List (`static_list`) and, optionally, adds contacts to it. You cannot create a View with this API.  Adding the initial contacts is not atomic with creating the List. The List is created first. Then the contacts are added. `membership_result` shows the result for the contacts: contacts that were invalid or whose write failed are listed by URI. To retry failed contacts, send them to Add Contacts to Static List. That operation is idempotent.  A List name that is taken returns 409. The name match ignores case, accents, and leading and trailing spaces. The limit is 25 Lists and Views for each user, including Views that a CSV import creates.  If the request returns a 500 error or times out, the List may still exist. Before you retry, use List Contact Lists to check for the List. Then send any missing contacts to Add Contacts to Static List, which is safe to repeat. A retry of this request with the same name returns 409.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  createContactList: (input: {
    /** The name of the List. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. It must not match the name of another List. The match ignores case, accents, and leading and trailing spaces. */
    name: string;
    /** Contacts to add to the new List, as contact URIs. Maximum 500. A contact that appears more than once is added once. */
    contacts?: (string)[];
  }) => Promise<ContactsCreateContactListResponse201>;

  /**
   * Returns a list of notes. Notes are private. A user can see only the notes that they wrote. Notes that other users wrote about the same contacts are not returned.  Send `contact` to return only the notes about those contacts. If you do not send `contact`, the response includes all the notes of the user. This includes notes that have no reminder and notes that have no contact. Use the reminder, `completed`, and timestamp filters to find notes across contacts. If you send more than one filter, a note must match all of them. A query parameter that is not listed here returns 400. The response is one list. Each note shows its contact in the `contact` field.  To find the reminders that are due on a date, send `min_remind_at` as the start of that day and `max_remind_at` as the start of the next day. Use the time zone of the user. To find overdue reminders, send `max_remind_at` as the current time and `completed=false`. A completed reminder is never overdue. The reminder filters do not need reminders to be available on the account. They do not return 403.  Notes are sorted by `updated_at`, most recently updated first. Notes with the same `updated_at` are sorted by note ID, so the order is stable. A note that changes while you page moves to the first page, so later pages do not include it. To show reminders by due date, get all the pages, then sort them by `remind_at`. The response does not include a total number of notes. To count the notes, get all the pages.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  listNotes: (input: {
    /** Returns only notes about these contacts. Use 1 to 10 contact URIs, separated by commas. A note matches if it is about one of the contacts. More than 10 URIs returns 400. If you do not send this parameter, notes about all contacts and notes with no contact are returned. If the user cannot access one of the contacts that you send, the request returns 403 and no notes. */
    contact?: (string)[];
    /** Returns only notes with a reminder that is due at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. Notes with no reminder are not returned. Completed reminders are returned unless you also send `completed=false`. If you also send `max_remind_at`, this value must be before it, or the request returns 400. */
    min_remind_at?: string;
    /** Returns only notes with a reminder that is due before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. Notes with no reminder are not returned. Completed reminders are returned unless you also send `completed=false`. If you also send `min_remind_at`, this value must be after it, or the request returns 400. */
    max_remind_at?: string;
    /** Returns only notes with a completed reminder if `true`. Returns only notes with a reminder that is not completed if `false`. Notes with no reminder are not returned for either value. If you do not send this parameter, notes are returned with or without a reminder. */
    completed?: boolean;
    /** Returns only notes created at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `max_created_at`, this value must be before it, or the request returns 400. */
    min_created_at?: string;
    /** Returns only notes created before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `min_created_at`, this value must be after it, or the request returns 400. */
    max_created_at?: string;
    /** Returns only notes that were last changed at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `max_updated_at`, this value must be before it, or the request returns 400. */
    min_updated_at?: string;
    /** Returns only notes that were last changed before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `min_updated_at`, this value must be after it, or the request returns 400. */
    max_updated_at?: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
  }) => Promise<ContactsListNotesResponse200>;

  /**
   * Creates a note about one contact. The authenticated user owns the note. Send a `title`, a `body`, or both. First, leading and trailing whitespace is removed from `title` and `body`. After that, at least one of them must contain a character, and the length limits apply. The maximum length of `title` is 255 characters. Some emoji and other symbols count as 2. The maximum length of `body` is 10,000 characters.  To add a reminder, send `remind_at` as an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, such as `2026-11-01T13:00:00Z`. The year must be from 1970 to 9999. The reminder is saved at that exact time. If reminders are not available on the account, the request returns 403 and no note is created.  Creating a note is not idempotent: each call creates a new note. A request that fails or times out can still create the note. Before you retry, use List Notes with the contact to check.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  createNote: (input: {
    /** The URI of the contact that the note is about. */
    contact: string;
    /** The title of the note. Leading and trailing whitespace is removed. After that, the maximum length is 255 characters. Some emoji and other symbols count as 2. Omit it, send `null`, or send an empty string for no title. */
    title?: string | null;
    /** The plain-text content of the note. Leading and trailing whitespace is removed. After that, the maximum length is 10,000 characters. Omit it, send `null`, or send an empty string for no body. */
    body?: string | null;
    /** When the reminder is due, as an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Omit it or send `null` for no reminder. */
    remind_at?: string | null;
  }) => Promise<ContactsCreateNoteResponse201>;

  /**
   * Returns the details of a specified Contact.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  getContact: (input: {
    uuid: string;
    /** Omit the listed fields from the response. Currently only `custom_fields` is supported. When omitted, all fields are returned. */
    exclude?: string;
  }) => Promise<ContactsGetContactResponse200>;

  /**
   * Update an existing Contact. The body must include at least one supported field; unknown top-level properties are rejected.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  updateContact: (input: {
    name?: string;
    /** The user's email addresses. Max 10. <br>  <span style="color:red">Warning: </span>Updating emails will overwrite all existing emails for the contact. Send the complete list you want to keep. */
    emails?: (Email)[];
    /** The user's phone numbers. Max 10. <br>  <span style="color:red">Warning: </span>Updating phone_numbers will overwrite all existing phone numbers for the contact. Send the complete list you want to keep. */
    phone_numbers?: (PhoneNumber)[];
    timezone?: string;
    job_title?: string;
    company?: string;
    country?: string;
    state?: string;
    city?: string;
    linkedin?: string;
    /** Custom field values to set on the contact. Each item requires a `uuid` (the custom field definition identifier) and a `value`; any other keys (such as `label`) are ignored. The entire request is rejected if any `uuid` is unknown, any `value` is the wrong type for its field (including an array for a scalar field or a scalar for an array field), or any `single_select` `value` is not one of the field definition's option `uuid`s or `label`s (an invalid `single_select` value returns an error that lists the valid options). */
    custom_fields?: (ContactsUuidPatchRequestBodyContentApplicationJsonSchemaCustomFieldsItems)[];
    uuid: string;
  }) => Promise<ContactsUpdateContactResponse200>;

  /**
   * Deletes a Contact.  A user can delete a maximum of 20 Contacts each minute. This limit counts all Contact deletes for the user, from the API and from the Calendly app. If you exceed the limit, the response is `429`. The response can include a `Retry-After` header with the number of seconds to wait.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  deleteContact: (input: {
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns a single custom field definition by uuid.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  getContactCustomFieldDefinition: (input: {
    uuid: string;
  }) => Promise<ContactsGetContactCustomFieldDefinitionResponse200>;

  /**
   * Returns one List or View. To get its contacts, use List Contacts with the `contact_list` filter. Views that a CSV import creates return 404.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  getContactList: (input: {
    /** The UUID of the contact list, from the end of its `uri`. */
    uuid: string;
  }) => Promise<ContactsGetContactListResponse200>;

  /**
   * Renames a List or View. Only the name can change. You cannot change the filters of a View with this API.  A List name that is taken returns 409. A View name can match another name. The default All Contacts View cannot be renamed and returns 409.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  updateContactList: (input: {
    /** The new name. Leading and trailing whitespace is removed. The result must contain 1 to 255 characters. A List name must not match the name of another List. A View name can match another name. */
    name: string;
    /** The UUID of the contact list, from the end of its `uri`. */
    uuid: string;
  }) => Promise<ContactsUpdateContactListResponse200>;

  /**
   * Returns one note that the authenticated user owns. The note has the same fields as in List Notes and Create Note.  If the note does not exist, or another user owns it, the request returns 404. The response does not show if the note exists.  <Info title="Required scopes"> > `contacts:read` </Info>
   */
  getNote: (input: {
    /** The UUID of the note, from the end of its `uri`. */
    uuid: string;
  }) => Promise<ContactsGetNoteResponse200>;

  /**
   * Removes contacts from a List. The contacts are not deleted. Maximum 500 contacts in each request. This operation uses POST because it has a request body. It is idempotent: a contact that is not on the List does not change, and you can safely retry failed contacts.  Contacts that do not exist or that the user cannot access are counted in `invalid`. The other contacts are still processed. URIs are listed only for contacts that were not removed.  A View returns 409, because the saved filters of a View decide its contacts.  <Info title="Required scopes"> > `contacts:write` </Info>
   */
  removeContactsFromStaticList: (input: {
    /** Contact URIs. Minimum 1, maximum 500. A contact that appears more than once is processed once. */
    contacts: (string)[];
    /** The UUID of the contact list, from the end of its `uri`. */
    uuid: string;
  }) => Promise<ContactsRemoveContactsFromStaticListResponse200>;

  /**
   * To submit a request to remove invitee data from all previously booked events in your organization, use this endpoint. Requests for data deletion can take up to 7 days to complete.  <Info> > This endpoint requires an <strong>Enterprise</strong> subscription. </Info> <Info title="Required scopes"> > `data_compliance:write` </Info>
   */
  deleteInviteeData: (input: {
    emails: (string)[];
  }) => Promise<DataComplianceDeleteInviteeDataResponse202>;

  /**
   * <Info> > This endpoint requires an <strong>Enterprise</strong> subscription. </Info> <Info title="Required scopes"> > `data_compliance:write` </Info>  To submit a request to remove scheduled events data within a time range for your organization, use this endpoint. Requests for data deletion can take up to 7 days to complete.  Time range can be no greater than 24 months and must occur in the past.
   */
  deleteScheduledEventData: (input: {
    /** The scheduled events UTC timestamp at which data deletion should begin. */
    start_time: string;
    /** The scheduled events UTC timestamp at which data deletion should end. */
    end_time: string;
  }) => Promise<DataComplianceDeleteScheduledEventDataResponse202>;

  /**
   * Returns all Event Types associated with a specified User. Use:  * `organization` to look up all Event Types that belong to the organization  * `user` to look up a user's Event Types in an organization  Either `organization` or `user` are required query params when using this endpoint.  <Info title="Required scopes"> > `event_types:read` </Info>
   */
  listEventTypes: (input: {
    /** Return only active event types if true, only inactive if false, or all event types if this parameter is omitted. */
    active?: boolean;
    /** View available personal, team, and organization event types associated with the organization's URI. */
    organization?: string;
    /** View available personal, team, and organization event types associated with the user's URI. */
    user?: string;
    /** Used in conjunction with `user` parameter, returns a filtered list of Event Types that use the given primary availability schedule. */
    user_availability_schedule?: string;
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values.Supported fields are: name, position, created_at, updated_at. Sort direction is specified as: asc, desc. */
    sort?: string;
    /** Return only admin managed event types if true, exclude admin managed event types if false, or include all event types if this parameter is omitted. */
    admin_managed?: boolean;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
  }) => Promise<EventTypesListEventTypesResponse200>;

  /**
   * Creates an event type with one host.  <Info title="Required scopes"> > `event_types:write` </Info>
   */
  createEventType: (input: {
    /** Indicates if the event type is active or not */
    active?: boolean;
    /** The owner for this event type */
    owner: string;
    /** The event type name */
    name: string;
    /** The event type description */
    description?: string;
    /** The length of sessions booked with this event type. Must be one of the duration options if they're provided. */
    duration?: number;
    /** A maximum of 4 unique options is allowed. Each option must be >= 1 and <= 720. */
    duration_options?: (number)[];
    /** How often available start times are offered, in minutes. A whole number from 5 to 720. Defaults to 30 when omitted. */
    start_time_increment?: number;
    /** Minutes blocked before each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. Defaults to 0 when omitted. */
    before_buffer?: EventTypesPostRequestBodyContentApplicationJsonSchemaBeforeBuffer;
    /** Minutes blocked after each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. Defaults to 0 when omitted. */
    after_buffer?: EventTypesPostRequestBodyContentApplicationJsonSchemaAfterBuffer;
    /** Configuration information for each possible location for this event type */
    locations?: (LocationConfiguration)[];
    /** The hexadecimal color value of the event type's scheduling page */
    color?: string;
    /** The locale on the event type, used to determine the language of the event type's scheduling page */
    locale?: EventTypesPostRequestBodyContentApplicationJsonSchemaLocale;
  }) => Promise<EventTypesCreateEventTypeResponse201>;

  /**
   * Creates One-Off Event Type  <Info title="Required scopes"> > `event_types:write` </Info>
   */
  createOneOffEventType: (input: {
    /** Event type name */
    name: string;
    /** Host user uri */
    host: string;
    /** Collection of meeting co-host(s) user URIs */
    co_hosts?: (string)[];
    /** Duration of meeting in minutes */
    duration: number;
    /** Time zone used for meeting. Defaults to host's time zone. */
    timezone?: string;
    date_setting: OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaDateSetting;
    location?: OneOffEventTypesPostRequestBodyContentApplicationJsonSchemaLocation;
  }) => Promise<EventTypesCreateOneOffEventTypeResponse201>;

  /**
   * Returns information about a specified Event Type.  <Info title="Required scopes"> > `event_types:read` </Info>
   */
  getEventType: (input: {
    uuid: string;
  }) => Promise<EventTypesGetEventTypeResponse200>;

  /**
   * Updates an event type. Changes only the fields that you send.  Works for event types with one host and for round robin, collective, and multi-pool event types. To change who hosts the event type, use Calendly.  If an admin locked a field on an admin-managed event type (`admin_managed` is `true`), a change to that field returns 403. An admin can lock `name`, `color`, `duration`, `duration_options`, and `description`. Locking the Availability section locks `period_type`, `max_booking_time`, `start_date`, `end_date`, and `min_booking_time`. Locking the Booking page section locks `locked_timezone`. An admin cannot lock `active`, `locale`, or `locations`. If you send a locked field with its current value, the request succeeds.  **Booking rules** (`period_type`, `max_booking_time`, `start_date`, `end_date`, `min_booking_time`, and `locked_timezone`): * Each booking window field must fit the `period_type` that the event type has after the update: the one you send, or else the current one. A field that does not fit returns 400. * If you change `period_type`, also send the fields that the new type needs: `max_booking_time` for `moving` and `available_moving`, or `start_date` and `end_date` for `fixed`. The response returns `null` for the fields that the new type does not use. * A lone `start_date` or `end_date` is checked against the date that is already saved. * A one-off event type (`type` is `AdhocEventType`) returns 400 for any of these fields. A one-off uses its date range to decide when it expires. * Only this endpoint returns these fields. Other endpoints that return an event type do not return them.  The request is all or nothing. If Calendly rejects one field, it saves no fields. A successful update sends the `event_type.updated` webhook event.  **Fields on round robin, collective, and multi-pool event types:** * You can change `start_time_increment`, `before_buffer`, and `after_buffer`, the same as on an event type with one host. * On a round robin event type, or a multi-pool event type with no collective pool, a request that includes `locations` returns 400. These event types always use the location of each host. Change locations in Calendly. Collective event types do not return this error. * On a collective event type, a Zoom, GoTo Meeting, Microsoft Teams, or Webex location needs an organizer. The organizer is the host whose account creates the meeting. When you save, Calendly picks a host who has connected that account as the organizer. If no host has connected it, the request returns 400. * On a round robin event type, Calendly creates the meeting on the account of the assigned host.  <Info title="Required scopes"> > `event_types:write` </Info>
   */
  updateEventType: (input: {
    /** Indicates if the event type is active or not */
    active?: boolean;
    /** The event type name */
    name?: string;
    /** The hexadecimal color value of the event type's scheduling page */
    color?: string;
    /** The event type description */
    description?: string;
    /** The length of sessions booked with this event type. Must be one of the duration options if they're provided. */
    duration?: number;
    /** A maximum of 4 unique options is allowed. Each option must be >= 1 and <= 720. */
    duration_options?: (number)[];
    /** How often available start times are offered, in minutes. A whole number from 5 to 720. When omitted, the current value is kept. */
    start_time_increment?: number;
    /** Minutes blocked before each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. When omitted, the current value is kept. */
    before_buffer?: EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaBeforeBuffer;
    /** Minutes blocked after each meeting. One of 0, 5, 10, 15, 30, 45, 60, 90, 120, 150, or 180. When omitted, the current value is kept. */
    after_buffer?: EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaAfterBuffer;
    /** How the date range for bookings is calculated: - `fixed`: invitees can book only between `start_date` and `end_date`. Also send `start_date` and `end_date` when you change to `fixed`. - `moving`: invitees can book within a rolling window of calendar days. Also send `max_booking_time` when you change to `moving`. - `available_moving`: invitees can book within a rolling window of weekdays (Monday through Friday). Also send `max_booking_time` when you change to `available_moving`. - `unlimited`: invitees can book with no date range limit.  When omitted, the current value is kept. */
    period_type?: EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType;
    /** How far in the future invitees can book, in minutes. A whole number of days (a multiple of 1440), from 1440 to 2147483520. For example, 43200 is 30 days. Send only when `period_type` is `moving` or `available_moving` after the update. If you change `period_type` to `moving` or `available_moving`, you must send this field. Otherwise, when omitted, the current value is kept. If you change `period_type` to `fixed` or `unlimited`, the response returns `null` for this field. */
    max_booking_time?: number;
    /** The first date that invitees can book. Format `YYYY-MM-DD`. On or before `end_date`. Past dates are allowed. Send only when `period_type` is `fixed` after the update. If you change `period_type` to `fixed`, you must send this field. Otherwise, when omitted, the current value is kept. If you change `period_type` from `fixed` to another type, the response returns `null` for this field. */
    start_date?: string;
    /** The last date that invitees can book. Format `YYYY-MM-DD`. On or after `start_date`. Past dates are allowed. Send only when `period_type` is `fixed` after the update. If you change `period_type` to `fixed`, you must send this field. Otherwise, when omitted, the current value is kept. If you change `period_type` from `fixed` to another type, the response returns `null` for this field. */
    end_date?: string;
    /** Minimum notice, in seconds. Invitees cannot book a meeting that starts sooner than this. A whole number of minutes (a multiple of 60), from 0 to 31556940 (about one year). For example, 14400 is 4 hours. 0 removes the minimum notice. Applies to every `period_type`. When omitted, the current value is kept. */
    min_booking_time?: number;
    /** The IANA time zone that invitees see times in, for example `America/Los_Angeles`. `null` lets invitees see times in their own time zone. Changes only what invitees see. It does not change the host's time zone or an availability schedule. When omitted, the current value is kept. */
    locked_timezone?: string | null;
    /** The locale on the event type, used to determine the language of the event type's scheduling page */
    locale?: EventTypesUuidPatchRequestBodyContentApplicationJsonSchemaLocale;
    /** Configuration information for each possible location for this Event Type. */
    locations?: (LocationConfiguration)[];
    uuid: string;
  }) => Promise<EventTypesUpdateEventTypeResponse200>;

  /**
   * Returns a list of candidate times for an Event Type within a specified date range. By default the response contains only bookable (`available`) times.  When you set `include_unavailable` to `true`, the response also includes unavailable candidate slots at the Event Type's slot interval. Each unavailable entry can include one or more `unavailability_reasons` codes.  **NOTE:** * Date range can be no greater than 31 days. * This endpoint does not support traditional keyset pagination. * Multiple reason codes can apply to one slot. Reason order has no meaning.  <Info title="Required scopes"> > `event_types:read` </Info>
   */
  listEventTypeAvailableTimes: (input: {
    /** The uri associated with the event type */
    event_type: string;
    /** Start time of the requested availability range. Date cannot be in the past. */
    start_time: string;
    /** End time of the requested availability range. Date must be in the future and no greater than 31 days from start_time. */
    end_time: string;
    /** When `true`, the response includes unavailable candidate time slots for the requested range. Each unavailable entry can include `unavailability_reasons`. Defaults to `false`. When you set this parameter to `true`, you must be an organization admin or the owner of the Event Type. If you are not, the API returns `403 Forbidden`. */
    include_unavailable?: boolean;
  }) => Promise<EventTypesListEventTypeAvailableTimesResponse200>;

  /**
   * Fetch list of event type hosts  <Info title="Required scopes"> > `event_types:read` </Info>
   */
  listEventTypeMemberships: (input: {
    /** The uri associated with the event type */
    event_type: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
  }) => Promise<EventTypesListEventTypeMembershipsResponse200>;

  /**
   * Returns a list of Event Type notification settings. The list holds one item for the Event Type in `event_type`. The list is not paginated.  The authenticated user must be able to view the Event Type. This is the same check as `GET /event_types/{uuid}`. Otherwise, the request returns 403.  An Event Type that has never been customized returns the default settings. The reminders and the follow-up are off. For each default, see [Default settings](/docs/api-guides/event-type-notifications#default-settings).  The response shows the saved settings. A setting saved before a plan change stays in place, but Calendly may not use it. Each affected field tells you what Calendly does.  To learn how these settings differ from Workflows, and which template variables each field accepts, see [Event Type notifications](/docs/api-guides/event-type-notifications).  <Info title="Required scopes"> > `event_types:read` </Info>
   */
  listEventTypeNotificationSettings: (input: {
    /** Returns the notification settings of this Event Type. Use the Event Type's URI. */
    event_type: string;
  }) => Promise<EventTypesListEventTypeNotificationSettingsResponse200>;

  /**
   * Updates the notification settings of an Event Type. Changes only the fields that you send.  Send at least one field. Omitted fields, and omitted properties of a nested object, do not change. For example, `{"email_reminder": {"enabled": true}}` turns on email reminders and keeps their text and timings. `null` for a `subject` or `body` restores the default text. `timings` replaces the full list. To add a reminder, get the current timings and send the full list.  Turning on a reminder or changing its timings applies to new bookings only. Turning off a reminder also stops the reminders that are already scheduled for existing bookings. Sending the current values succeeds and returns the current settings. The Event Type and its other settings do not change. This endpoint does not fire the `event_type.updated` webhook event.  The authenticated user must be able to edit the Event Type. This is the same check as when the user edits the Event Type in Calendly. An organization admin can edit the Event Types of other members where Calendly allows it. Otherwise, the request returns 403.  An invalid value returns 400. A locked managed Event Type, a missing plan feature, or a restriction on text messages or customization returns 403. Each error has a `details` entry with a `code`. The entry names the field in `parameter` where it applies. For each code, see [Errors](/docs/api-guides/event-type-notifications#errors).  To learn how these settings differ from Workflows, when each change takes effect, and which template variables each field accepts, see [Event Type notifications](/docs/api-guides/event-type-notifications).  Each feature below applies only to some changes. See [Plan features](/docs/api-guides/event-type-notifications#plan-features).  **Note:** Requires custom notification text on your plan.  **Note:** Requires email reminders on your plan.  **Note:** Requires text reminders on your plan.  **Note:** Requires email follow-ups on your plan.  **Note:** Requires cancellation policies on your plan.  <Info title="Required scopes"> > `event_types:write` </Info>
   */
  updateEventTypeNotificationSettings: (input: {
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
    /** Changes the notification settings of this Event Type. Use the Event Type's URI. */
    event_type: string;
  }) => Promise<EventTypesUpdateEventTypeNotificationSettingsResponse200>;

  /**
   * Returns information about a specified Group.  <Info title="Required scopes"> > `groups:read` </Info>
   */
  getGroup: (input: {
    /** Group unique identifier */
    uuid: string;
  }) => Promise<GroupsGetGroupResponse200>;

  /**
   * Returns a group relationship by uuid  <Info title="Required scopes"> > `groups:read` </Info>
   */
  getGroupRelationship: (input: {
    uuid: string;
  }) => Promise<GroupsGetGroupRelationshipResponse200>;

  /**
   * Returns a list of group relationships - a given owner can have one membership record, but multiple admin records  <Info title="Required scopes"> > `groups:read` </Info>
   */
  listGroupRelationships: (input: {
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** Indicates the results should be filtered by organization */
    organization?: string;
    /** Indicates the results should be filtered by owner <br> One Of:   - Organization Membership URI - `https://api.calendly.com/organization_memberships/AAAAAAAAAAAAAAAA`   - Organization Invitation URI - `https://api.calendly.com/organizations/AAAAAAAAAAAAAAAA/invitations/BBBBBBBBBBBBBBBB`  */
    owner?: string;
    /** Indicates the results should be filtered by group */
    group?: string;
  }) => Promise<GroupsListGroupRelationshipsResponse200>;

  /**
   * Returns a list of groups.  <Info title="Required scopes"> > `groups:read` </Info>
   */
  listGroups: (input: {
    /** Return groups that are associated with the organization associated with this URI */
    organization: string;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
  }) => Promise<GroupsListGroupsResponse200>;

  /**
   * Returns configured location information for a given user.  <Info title="Required scopes"> > `locations:read` </Info>
   */
  listUserLocations: (input: {
    /** The URI associated with the user */
    user: string;
  }) => Promise<LocationsListUserLocationsResponse200>;

  /**
   * Returns the recap associated with a meeting if it is available.  **Note:** Requires Notetaker on your plan  <Info title="Required scopes"> > `meeting_recaps:read` </Info>
   */
  getMeetingRecap: (input: {
    uuid: string;
  }) => Promise<NotetakerGetMeetingRecapResponse200>;

  /**
   * Update an existing Recap. You may send any combination of the optional body fields; omitted fields are left unchanged. Unknown top-level properties are rejected.  **Note:** Requires Notetaker on your plan  <Info title="Required scopes"> > `meeting_recaps:write` </Info>
   */
  updateMeetingRecap: (input: {
    /** Summary in Markdown. */
    summary_md?: string | null;
    /** Action items in Markdown. */
    action_items_md?: string | null;
    /** Discussion notes in Markdown. */
    discussion_md?: string | null;
    uuid: string;
  }) => Promise<NotetakerUpdateMeetingRecapResponse200>;

  /**
   * Delete an existing Recap  **Note:** Requires Notetaker on your plan  <Info title="Required scopes"> > `meeting_recaps:write` </Info>
   */
  deleteMeetingRecap: (input: {
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns the transcript associated with a meeting recap if it is available.  **Note:** Requires Notetaker on your plan  <Info title="Required scopes"> > `meeting_recaps:read` </Info>
   */
  getMeetingRecapTranscript: (input: {
    /** The meeting recap uuid */
    uuid: string;
  }) => Promise<NotetakerGetMeetingRecapTranscriptResponse200>;

  /**
   * Returns a paginated list of meeting recaps accessible to the authenticated user. By default, returns **Available** recaps only. Use the `status` query parameter to retrieve `processing` or `unavailable` recaps. Supports additional filtering by scheduled event, attendee, or date range.  Returns both Calendly-scheduled and external event recaps in a single collection. The `event` field is null for external events where no Calendly scheduled event exists.  **Note:** Requires Notetaker on your plan  <Info title="Required scopes"> > `meeting_recaps:read` </Info>
   */
  listMeetingRecaps: (input: {
    /** Filter results to recaps associated with a specific event scheduled via Calendly. This field corresponds to the `/scheduled_events` endpoint. */
    event?: string;
    /** Return recaps for meetings that end after (or end at) this time (ISO 8601). */
    start_time?: string;
    /** Return recaps for meetings that start before (or start at) this time (ISO 8601). */
    end_time?: string;
    status?: MeetingRecapsGetParametersStatus;
    /** Filter results to recaps that include a specific attendee email address. */
    attendee?: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
  }) => Promise<NotetakerListMeetingRecapsResponse200>;

  /**
   * Returns the details of a specified Organization.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  getOrganization: (input: {
    /** The organization's unique identifier */
    uuid: string;
  }) => Promise<OrganizationsGetOrganizationResponse200>;

  /**
   * Returns an Organization Invitation that was sent to the organization's members.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  getOrganizationInvitation: (input: {
    /** The organization’s unique identifier */
    org_uuid: string;
    /** The organization invitation's unique identifier */
    uuid: string;
  }) => Promise<OrganizationsGetOrganizationInvitationResponse200>;

  /**
   * Use this to revoke an Organization Invitation to an organization. Once revoked, the invitation link that was sent to the invitee is no longer valid.  <Info title="Required scopes"> > `organizations:write` </Info>
   */
  revokeOrganizationInvitation: (input: {
    /** The organization’s unique identifier */
    org_uuid: string;
    /** The organization invitation's unique identifier */
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns information about a user's Organization Membership  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  getOrganizationMembership: (input: {
    /** The organization membership's unique identifier */
    uuid: string;
  }) => Promise<OrganizationsGetOrganizationMembershipResponse200>;

  /**
   * Removes a user from an organization.  Notes:  * To remove users, the caller must have admin rights for the organization  * An organization owner can't be removed  <Info title="Required scopes"> > `organizations:write` </Info>
   */
  deleteOrganizationMembership: (input: {
    /** The organization membership's unique identifier */
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns a single Team.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  getTeam: (input: {
    /** Team UUID */
    team_uuid: string;
  }) => Promise<OrganizationsGetTeamResponse200>;

  /**
   * Returns a list of Organization Invitations that were sent to the organization's members.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  listOrganizationInvitations: (input: {
    /** The organization's unique identifier */
    uuid: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** Order results by the field name and direction specified (ascending or descending). Returns multiple sets of results in a comma-separated list. */
    sort?: string;
    /** Indicates if the results should be filtered by email address */
    email?: string;
    status?: OrganizationsUuidInvitationsGetParametersStatus;
  }) => Promise<OrganizationsListOrganizationInvitationsResponse200>;

  /**
   * Invites a user to an organization.  <Info title="Required scopes"> > `organizations:write` </Info>
   */
  createOrganizationInvitation: (input: {
    /** The email of the user being invited */
    email: string;
    /** The organization's unique identifier */
    uuid: string;
  }) => Promise<OrganizationsCreateOrganizationInvitationResponse201>;

  /**
   * Use this to list the Organization Memberships for all users belonging to an organization, use:  * `user` to look up a user's membership in an organization  * `organization` to look up all users that belong to the organization  This endpoint can also be used to retrieve your organization URI.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  listOrganizationMemberships: (input: {
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
    /** Indicates if the results should be filtered by email address */
    email?: string;
    /** Indicates if the results should be filtered by organization */
    organization?: string;
    /** Indicates if the results should be filtered by user */
    user?: string;
    role?: OrganizationMembershipsGetParametersRole;
  }) => Promise<OrganizationsListOrganizationMembershipsResponse200>;

  /**
   * Returns a paginated list of Teams matching the requested user.  <Info title="Required scopes"> > `organizations:read` </Info>
   */
  listTeams: (input: {
    /** Filter results to Teams associated with a specific user */
    user?: string;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
  }) => Promise<OrganizationsListTeamsResponse200>;

  /**
   * <Info> > This endpoint requires an <strong>Enterprise</strong> subscription. </Info> <Info title="Required scopes"> > `outgoing_communications:read` </Info>  Returns a list of outgoing SMS and email communications.
   */
  listOutgoingCommunications: (input: {
    /** Return outgoing communications from the organization associated with this URI */
    organization: string;
    /** The number of records to return */
    count?: number;
    /** Include outgoing communications that were created after this time (sample time format: "2020-01-02T03:04:05.678Z"). This time should use the UTC timezone */
    min_created_at?: string;
    /** Include outgoing communications that were created prior to this time (sample time format: "2020-01-02T03:04:05.678Z"). This time should use the UTC timezone */
    max_created_at?: string;
    /** The token to pass to get the next portion of the collection */
    page_token?: string;
  }) => Promise<OutgoingCommunicationsListOutgoingCommunicationsResponse200>;

  /**
   * Get a specified Routing Form.  <Info title="Required scopes"> > `routing_forms:read` </Info>
   */
  getRoutingForm: (input: {
    uuid: string;
  }) => Promise<RoutingFormsGetRoutingFormResponse200>;

  /**
   * Get a specified Routing Form Submission.  <Info title="Required scopes"> > `routing_forms:read` </Info>
   */
  getRoutingFormSubmission: (input: {
    uuid: string;
  }) => Promise<RoutingFormsGetRoutingFormSubmissionResponse200>;

  /**
   * Get a list of Routing Form Submissions for a specified Routing Form.  <Info title="Required scopes"> > `routing_forms:read` </Info>
   */
  listRoutingFormSubmissions: (input: {
    /** View routing form submissions associated with the routing form's URI. */
    form: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at. Sort direction is specified as: asc, desc. */
    sort?: string;
  }) => Promise<RoutingFormsListRoutingFormSubmissionsResponse200>;

  /**
   * Get a list of Routing Forms for a specified Organization.  <Info title="Required scopes"> > `routing_forms:read` </Info>
   */
  listRoutingForms: (input: {
    /** View organization routing forms associated with the organization's URI. */
    organization: string;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at. Sort direction is specified as: asc, desc. */
    sort?: string;
  }) => Promise<RoutingFormsListRoutingFormsResponse200>;

  /**
   * Cancels specified event.  <Info title="Required scopes"> > `scheduled_events:write` </Info>
   */
  createScheduledEventCancellation: (input: {
    /** Reason for cancellation */
    reason?: string;
    /** The event's unique indentifier */
    uuid: string;
  }) => Promise<ScheduledEventsCreateScheduledEventCancellationResponse201>;

  /**
   * Creates a new booking for an event invitee. Use this endpoint to book an invitee directly from your app without redirects, iframes, or Calendly-hosted UI.  Standard notifications, calendar invites, reschedules, and workflows run as if booked via the Calendly UI.  <Info title="Required scopes"> > `scheduled_events:write` </Info>
   */
  createEventInvitee: (input: {
    /** Canonical reference (unique identifier) for the event type being scheduled  */
    event_type: string;
    /** The start time in UTC of the scheduled event */
    start_time: string;
    invitee: InviteesPostRequestBodyContentApplicationJsonSchemaInvitee;
    location?: InviteeLocation;
    questions_and_answers?: (InviteeQuestionAndAnswer)[];
    tracking?: InviteeTracking;
    /** Emails of invitee guests. Max 10. */
    event_guests?: (string)[];
  }) => Promise<ScheduledEventsCreateEventInviteeResponse201>;

  /**
   * Marks an Invitee as a No Show.  <Info title="Required scopes"> > `scheduled_events:write` </Info>
   */
  createInviteeNoShow: (input: {
    invitee?: string;
  }) => Promise<ScheduledEventsCreateInviteeNoShowResponse201>;

  /**
   * Returns information about a specified Invitee No Show.  <Info title="Required scopes"> > `scheduled_events:read` </Info>
   */
  getInviteeNoShow: (input: {
    uuid: string;
  }) => Promise<ScheduledEventsGetInviteeNoShowResponse200>;

  /**
   * Undoes marking an Invitee as a No Show.  <Info title="Required scopes"> > `scheduled_events:write` </Info>
   */
  deleteInviteeNoShow: (input: {
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns information about a specified Event.  <Info title="Required scopes"> > `scheduled_events:read` </Info>
   */
  getScheduledEvent: (input: {
    /** The event's unique identifier */
    uuid: string;
  }) => Promise<ScheduledEventsGetScheduledEventResponse200>;

  /**
   * Returns information about a specified Invitee (person invited to an event).  <Info title="Required scopes"> > `scheduled_events:read` </Info>
   */
  getEventInvitee: (input: {
    /** The event's unique identifier */
    event_uuid: string;
    /** The invitee's unique identifier */
    invitee_uuid: string;
  }) => Promise<ScheduledEventsGetEventInviteeResponse200>;

  /**
   * Returns a list of Invitees for an event.  <Info title="Required scopes"> > `scheduled_events:read` </Info>
   */
  listEventInvitees: (input: {
    uuid: string;
    status?: ScheduledEventsUuidInviteesGetParametersStatus;
    /** Order results by the **created_at** field and direction specified: ascending ("asc") or descending ("desc") */
    sort?: string;
    /** Indicates if the results should be filtered by email address */
    email?: string;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
  }) => Promise<ScheduledEventsListEventInviteesResponse200>;

  /**
   * Returns a list of  Events.  * Pass `organization` parameter to return events for that organization (requires admin/owner privilege) * Pass `user` parameter to return events for a specific User * Pass `group` parameter to return events for a specific Group (requires organization admin/owner or group admin privilege)  **NOTES:** * If you are the admin/owner of the organization, you can use both `organization` and `user` to get a list of events for a specific user within your organization. * If you are the admin/owner of the organization, you can use both `organization` and `group` to get a list of events for a specific group within your organization.  * `user` can only be used alone when requesting your own personal events. This will return your events within any organization that you are currently in or were a part of in the past.  <Info title="Required scopes"> > `scheduled_events:read` </Info>
   */
  listScheduledEvents: (input: {
    /** Return events that are scheduled with the user associated with this URI */
    user?: string;
    /** Return events that are scheduled with the organization associated with this URI */
    organization?: string;
    /** Return events that are scheduled with the invitee associated with this email address */
    invitee_email?: string;
    status?: ScheduledEventsGetParametersStatus;
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: start_time. Sort direction is specified as: asc, desc. */
    sort?: string;
    /** Include events with start times after this time (sample time format: "2020-01-02T03:04:05.678123Z"). This time should use the UTC timezone. */
    min_start_time?: string;
    /** Include events with start times prior to this time (sample time format: "2020-01-02T03:04:05.678123Z"). This time should use the UTC timezone. */
    max_start_time?: string;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
    /** Return events that are scheduled with the group associated with this URI */
    group?: string;
  }) => Promise<ScheduledEventsListScheduledEventsResponse200>;

  /**
   * Creates a single-use scheduling link.  <Info title="Required scopes"> > `scheduling_links:write` </Info>
   */
  createSchedulingLink: (input: {
    /** The max number of events that can be scheduled using this scheduling link. */
    max_event_count: SchedulingLinksPostRequestBodyContentApplicationJsonSchemaMaxEventCount;
    /** A link to the resource that owns this Scheduling Link (currently, this is always an Event Type) */
    owner: string;
    /** Resource type (currently, this is always EventType) */
    owner_type: SchedulingLinksPostRequestBodyContentApplicationJsonSchemaOwnerType;
  }) => Promise<SchedulingLinksCreateSchedulingLinkResponse201>;

  /**
   * Returns the user's Shares, newest first. Use it to find a Share created in an earlier session, for example to update or delete it.  The list matches the user's Single-use links tab in the My Calendly view: user-managed Shares on Event Types the user owns or hosts, including one-off meetings. Like the tab, it leaves out disabled Shares, Shares created from meeting polls, and links booked through instant booking.  <Info title="Required scopes"> > `shares:read` </Info>
   */
  listShares: (input: {
    /** The URI of the user whose Shares should be returned. Must be the authenticated user. Another user returns 403. */
    user: string;
    /** Only Shares created at or after this time. ISO 8601, UTC. */
    min_created_at?: string;
    /** Only Shares created before this time. ISO 8601, UTC. */
    max_created_at?: string;
    /** The URI of the Event Type. Return only Shares created from this Event Type. If the Event Type does not exist, the collection is empty. */
    event_type?: string;
    sort?: SharesGetParametersSort;
    /** The number of rows to return */
    count?: number;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
  }) => Promise<SharesListSharesResponse200>;

  /**
   * Endpoint for our [Customize Once and Share](https://calendly.com/help/how-to-create-a-single-use-link) feature. This allows you to customize events for a specific invitee without needing to make an entirely new event type. ***This feature is only available for one-on-one event types.*** **Note: Any parameter which is not provided in the request body will be copied from the target event type.**  <Info title="Required scopes"> > `shares:write` </Info>
   */
  createShare: (input: {
    event_type: string;
    name?: string;
    /** Must be one of the provided duration options. If duration options aren't provided then duration must be one of the duration options inherited from the event type. */
    duration?: number;
    /** A maximum of 4 unique options is allowed. Each option must be >= 1 and <= 720. */
    duration_options?: (number)[];
    period_type?: SharesPostRequestBodyContentApplicationJsonSchemaPeriodType;
    /** is required when `period_type` is 'fixed' Format: `YYYY-MM-DD` */
    start_date?: string;
    /** is required when `period_type` is 'fixed' Format: `YYYY-MM-DD` */
    end_date?: string;
    /** is required when `period_type` is 'moving' or 'available_moving' */
    max_booking_time?: number;
    /** determines if a location is hidden until invitee books a spot, only respected when there is a single custom location configured */
    hide_location?: boolean;
    location_configurations?: (SharesPostRequestBodyContentApplicationJsonSchemaLocationConfigurationsItems)[];
    availability_rule?: SharesPostRequestBodyContentApplicationJsonSchemaAvailabilityRule;
  }) => Promise<SharesCreateShareResponse201>;

  /**
   * Update a specified Share. Only unbooked, active single-use shares can be updated.  Omitted fields are unchanged. Setting a field to `null` restores the parent event type's current value for that field only (for `contact`, `null` removes the contact). The parent event type is never modified.  <Info title="Required scopes"> > `shares:write` </Info>
   */
  updateShare: (input: {
    /** Contact URI to associate with the share. Set to null to remove the contact */
    contact?: string | null;
    name?: string | null;
    duration?: number | null;
    duration_options?: unknown[] | null;
    period_type?: SharesUuidPatchRequestBodyContentApplicationJsonSchemaPeriodType | null;
    /** Format: `YYYY-MM-DD` */
    start_date?: string | null;
    /** Format: `YYYY-MM-DD` */
    end_date?: string | null;
    max_booking_time?: number | null;
    min_booking_time?: number | null;
    hide_location?: boolean | null;
    /** Replaces all existing location configurations */
    location_configurations?: unknown[] | null;
    /** Replaces the existing availability rule */
    availability_rule?: SharesUuidPatchRequestBodyContentApplicationJsonSchemaAvailabilityRule | null;
    uuid: string;
  }) => Promise<SharesUpdateShareResponse200>;

  /**
   * Deletes a single-use scheduling link (share). This operation is only available for shares that have not been booked.  <Info title="Required scopes"> > `shares:write` </Info>
   */
  deleteShare: (input: {
    uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns basic information about your user account.  <Info title="Required scopes"> > `users:read` </Info>
   */
  getCurrentUser: () => Promise<UsersGetCurrentUserResponse200>;

  /**
   * Returns information about a specified User.  <Info title="Required scopes"> > `users:read` </Info>
   */
  getUser: (input: {
    /** User unique identifier, or the constant "me" to reference the caller */
    uuid: string;
  }) => Promise<UsersGetUserResponse200>;

  /**
   * Get a list of Webhook Subscriptions for a specified Organization, User, or Group.  <Info title="Required scopes"> > `webhooks:read` </Info>
   */
  listWebhookSubscriptions: (input: {
    /** The given organization that owns the subscriptions being returned. This field is always required. */
    organization: string;
    /** Indicates if the results should be filtered by user. This parameter is only required if the `scope` parameter is set to `user`. */
    user?: string;
    /** Indicates if the results should be filtered by group. This parameter is only required if the `scope` parameter is set to `group`. */
    group?: string;
    /** The token to pass to get the next or previous portion of the collection */
    page_token?: string;
    /** The number of rows to return */
    count?: number;
    /** Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at. Sort direction is specified as: asc, desc. */
    sort?: string;
    scope: WebhookSubscriptionsGetParametersScope;
  }) => Promise<WebhooksListWebhookSubscriptionsResponse200>;

  /**
   * Create a Webhook Subscription for an Organization, User, or Group.  * The `organization` subscription scope triggers the webhook for all subscribed events within the organization. * The `user` subscription scope only triggers the webhook for subscribed events that belong to the specific user. * The `group` subscription scope only triggers the webhook for subscribed events that belong to the specfic group.  | Event | Allowed Subscription Scopes | Required Auth Scope | | ----- | ----- | ----- | | invitee.created | `organization` `user` `group` | `scheduled_events:read` | | invitee.canceled | `organization` `user` `group` | `scheduled_events:read` | | invitee_no_show.created | `organization` `user` `group` | `scheduled_events:read` | | invitee_no_show.deleted | `organization` `user` `group` | `scheduled_events:read` | | event_type.created | `organization` `user` `group` | `event_types:read` | | event_type.deleted | `organization` `user` `group` | `event_types:read` | | event_type.updated | `organization` `user` `group` | `event_types:read` | | meeting_recap.created | `user` | `meeting_recaps:read` | | meeting_recap.updated | `user` | `meeting_recaps:read` | | meeting_recap.deleted | `user` | `meeting_recaps:read` | | routing_form_submission.created | `organization` <br /> <small>Create separate Webhook Subscriptions for events with different subscription scopes.</small> | `routing_forms:read` | | contact.created | `organization` `user` `group` | `contacts:read` | | contact.updated | `organization` `user` `group` | `contacts:read` | | contact.deleted | `organization` `user` `group` | `contacts:read` |  Some events need a plan that includes the matching feature:  * `routing_form_submission.created` * `meeting_recap.created`, `meeting_recap.updated`, `meeting_recap.deleted`  The plan of the organization owner decides if the events are allowed. If the plan does not include the feature, the request returns `403 Permission Denied` with the message `Please upgrade to a paid Calendly account.`. All other events are available on all Calendly plans, including Free.  To verify deliveries, handle retries, and test your endpoint, see the [Webhooks guide](https://developer.calendly.com/docs/webhooks/overview).  <Info title="Required scopes"> > `webhooks:write` </Info>
   */
  createWebhookSubscription: (input: {
    /** The URL where you want to receive POST requests for events you are subscribed to. The URL must be public and must include a scheme. Use `https`. You cannot change the URL after you create the subscription. In one organization, subscriptions for the same user cannot share a URL. See [Callback URL requirements](https://developer.calendly.com/docs/webhooks/overview#callback-url-requirements). */
    url: string;
    /** List of user events to subscribe to. */
    events: (WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaEventsItems)[];
    /** The unique reference to the organization that the webhook will be tied to. */
    organization: string;
    /** The unique reference to the user that the webhook will be tied to. */
    user?: string;
    /** The unique reference to the group that the webhook will be tied to. */
    group?: string;
    /** Indicates whether the webhook subscription scope is `organization`, `user`, or `group` */
    scope: WebhookSubscriptionsPostRequestBodyContentApplicationJsonSchemaScope;
    /** Optional secret key shared between your application and Calendly. See https://developer.calendly.com/docs/webhooks/overview#verify-the-signature for additional information. */
    signing_key?: string;
  }) => Promise<WebhooksCreateWebhookSubscriptionResponse201>;

  /**
   * Get a specified Webhook Subscription.  <Info title="Required scopes"> > `webhooks:read` </Info>
   */
  getWebhookSubscription: (input: {
    webhook_uuid: string;
  }) => Promise<WebhooksGetWebhookSubscriptionResponse200>;

  /**
   * Delete a Webhook Subscription.  <Info title="Required scopes"> > `webhooks:write` </Info>
   */
  deleteWebhookSubscription: (input: {
    webhook_uuid: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Get a sample webhook payload for the specified event, so you can see the payload shape without a booking.  The sample is built from data in your account. It can contain real meeting links and email addresses.  This endpoint does not send a delivery to your callback URL. To send a signed test event to your endpoint, use the endpoint tester. See [Send a signed test event](https://developer.calendly.com/docs/webhooks/overview#send-a-signed-test-event).  <Info title="Required scopes"> > `webhooks:read` </Info>
   */
  getSampleWebhookData: (input: {
    event: SampleWebhookDataGetParametersEvent;
    organization: string;
    user?: string;
    scope: SampleWebhookDataGetParametersScope;
    group?: string;
  }) => Promise<WebhookPayload>;
};

export * from "./schemas.js";
