import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "list-activity-log-entries": {
    "accessPath": [
      "listActivityLogEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/activity_log_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization",
      "search_term",
      "actor",
      "sort",
      "min_occurred_at",
      "max_occurred_at",
      "page_token",
      "count",
      "namespace",
      "action"
    ],
    "description": "List activity log entries",
    "parameterDescriptions": {
      "organization": "Return activity log entries from the organization associated with this URI",
      "search_term": "Filters entries based on the search term.\n\nSupported operators:\n  - `|` - to allow filtering by one term or another. Example: `this | that`\n  - `+` - to allow filtering by one term and another. Example: `this + that`\n  - `\"` - to allow filtering by an exact search term. Example: `\"email@website.com\"`\n  - `-` - to omit specific terms from results. Example: `Added -User`\n  - `()` - to allow specifying precedence during a search. Example: `(this + that) OR (person + place)`\n  - `*` - to allow prefix searching. Example `*@other-website.com`\n",
      "actor": "Return entries from the user(s) associated with the provided URIs",
      "sort": "Order results by the specified field and direction. List of {field}:{direction} values.",
      "min_occurred_at": "Include entries that occurred after this time (sample time format: \"2020-01-02T03:04:05.678Z\"). This time should use the UTC timezone.",
      "max_occurred_at": "Include entries that occurred prior to this time (sample time format: \"2020-01-02T03:04:05.678Z\"). This time should use the UTC timezone.",
      "page_token": "The token to pass to get the next portion of the collection",
      "count": "The number of rows to return",
      "namespace": "The categories of the entries",
      "action": "The action(s) associated with the entries"
    }
  },
  "list-user-availability-schedules": {
    "accessPath": [
      "listUserAvailabilitySchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/user_availability_schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "List User Availability Schedules",
    "parameterDescriptions": {
      "user": "A URI reference to a user"
    }
  },
  "create-user-availability-schedule": {
    "accessPath": [
      "createUserAvailabilitySchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "timezone",
      "rules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/user_availability_schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create User Availability Schedule"
  },
  "get-user-availability-schedule": {
    "accessPath": [
      "getUserAvailabilitySchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/user_availability_schedules/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get User Availability Schedule",
    "parameterDescriptions": {
      "uuid": "The UUID of the availability schedule."
    }
  },
  "update-user-availability-schedule": {
    "accessPath": [
      "updateUserAvailabilitySchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "timezone",
      "rules",
      "default"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/user_availability_schedules/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update User Availability Schedule",
    "parameterDescriptions": {
      "uuid": "The UUID of the availability schedule."
    }
  },
  "get-event-type-availability": {
    "accessPath": [
      "getEventTypeAvailability"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_type_availability_schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "List Event Type Availability Schedules",
    "parameterDescriptions": {
      "event_type": "The URI associated with the event type"
    }
  },
  "update-event-type-availability": {
    "accessPath": [
      "updateEventTypeAvailability"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "availability_rule",
      "availability_setting"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/event_type_availability_schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "Update Event Type Availability Schedules",
    "parameterDescriptions": {
      "event_type": "Event Type uri in which to update the availability schedule"
    }
  },
  "list-event-type-meeting-limits": {
    "accessPath": [
      "listEventTypeMeetingLimits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_type_meeting_limits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "List Event Type Meeting Limits",
    "parameterDescriptions": {
      "event_type": "Returns the meeting limits of this Event Type. Use the Event Type's URI."
    }
  },
  "update-event-type-meeting-limits": {
    "accessPath": [
      "updateEventTypeMeetingLimits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "daily_limit",
      "weekly_limit",
      "monthly_limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/event_type_meeting_limits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "Update Event Type Meeting Limits",
    "parameterDescriptions": {
      "event_type": "URI of the Event Type whose meeting limits should be changed."
    }
  },
  "list-user-busy-times": {
    "accessPath": [
      "listUserBusyTimes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/user_busy_times",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "start_time",
      "end_time"
    ],
    "description": "List User Busy Times",
    "parameterDescriptions": {
      "user": "The uri associated with the user",
      "start_time": "Start time of the requested availability range. Date cannot be in the past.",
      "end_time": "End time of the requested availability range. Date must be in the future of start_time."
    }
  },
  "list-user-holidays": {
    "accessPath": [
      "listUserHolidays"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/user_holidays",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "List User Holidays",
    "parameterDescriptions": {
      "user": "The URI of the user whose holidays should be returned. Must be the authenticated user. Another user returns 403."
    }
  },
  "list-user-meeting-limits": {
    "accessPath": [
      "listUserMeetingLimits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/user_meeting_limits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "List User Meeting Limits",
    "parameterDescriptions": {
      "user": "A URI reference to a user"
    }
  },
  "update-user-meeting-limits": {
    "accessPath": [
      "updateUserMeetingLimits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "daily_limit",
      "weekly_limit",
      "monthly_limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/user_meeting_limits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "Update User Meeting Limits",
    "parameterDescriptions": {
      "user": "URI of the authenticated user whose meeting limits should be changed."
    }
  },
  "update-user-holiday": {
    "accessPath": [
      "updateUserHoliday"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/user_holidays/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "Update User Holiday",
    "parameterDescriptions": {
      "key": "Calendly's identifier for the holiday, including its country, for example `US.IND`. Unique across countries.",
      "user": "The URI of the user whose holiday should be updated. Must be the authenticated user. Another user returns 403."
    }
  },
  "add-contacts-to-static-list": {
    "accessPath": [
      "addContactsToStaticList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contacts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contact_lists/{uuid}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Contacts to Static List",
    "parameterDescriptions": {
      "uuid": "The UUID of the contact list, from the end of its `uri`."
    }
  },
  "list-contacts": {
    "accessPath": [
      "listContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort",
      "email",
      "phone_number",
      "timezone",
      "min_last_meeting_date",
      "max_last_meeting_date",
      "min_next_meeting_date",
      "max_next_meeting_date",
      "name",
      "job_title",
      "company",
      "country",
      "state",
      "city",
      "contact_list",
      "count",
      "page_token",
      "exclude"
    ],
    "description": "List Contacts",
    "parameterDescriptions": {
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at, updated_at. Sort direction is specified as: asc, desc.",
      "email": "Filter results by exact match on email address. Accepts a comma-separated list.",
      "phone_number": "Filter results by exact match on phone number. Accepts a comma-separated list.",
      "timezone": "Filter results by exact match on the IANA time zone name(s). Accepts a comma-separated list of time zones.",
      "min_last_meeting_date": "Returns only contacts whose last recorded meeting date is on or after this date (inclusive). Use an ISO 8601 date-time in UTC.\nCalendly compares only the UTC date and ignores the time of day. For example, `2026-11-02T18:30:00Z` returns the same contacts as `2026-11-02T00:00:00Z`.",
      "max_last_meeting_date": "Returns only contacts whose last recorded meeting date is before this date (exclusive). Use an ISO 8601 date-time in UTC.\nCalendly compares only the UTC date and ignores the time of day. For example, `2026-11-03T18:30:00Z` returns the same contacts as `2026-11-03T00:00:00Z`.\nIf this date is after the UTC date 30 days from today, Calendly uses that date as the exclusive bound.",
      "min_next_meeting_date": "Returns only contacts whose next recorded meeting date is on or after this date (inclusive). Use an ISO 8601 date-time in UTC.\nCalendly compares only the UTC date and ignores the time of day. For example, `2026-11-02T18:30:00Z` returns the same contacts as `2026-11-02T00:00:00Z`.",
      "max_next_meeting_date": "Returns only contacts whose next recorded meeting date is before this date (exclusive). Use an ISO 8601 date-time in UTC.\nCalendly compares only the UTC date and ignores the time of day. For example, `2026-11-03T18:30:00Z` returns the same contacts as `2026-11-03T00:00:00Z`.\nIf this date is after the UTC date 30 days from today, Calendly uses that date as the exclusive bound.",
      "name": "Filter results by partial match on name(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values).",
      "job_title": "Filter results by partial match on job title(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values).",
      "company": "Filter results by partial match on company name(s). Accepts a comma-separated list-- each segment is matched independently (commas in the query string separate values).",
      "country": "Filter results by exact match on two-letter country code (ISO 3166-1 alpha-2). Accepts a comma-separated list.",
      "state": "Filter results by exact match on state(s), province(s), or region(s). Accepts a comma-separated list of values.",
      "city": "Filter results by exact match on city(ies). Accepts a comma-separated list of values.",
      "contact_list": "Return only the contacts in this List or View (a contact list URI). For a `dynamic_view`, Calendly applies the View's saved filters in the user's time zone, as in the Calendly web app. If a View's saved filters change after a `page_token` is issued, that `page_token` returns 400. Request the first page again. An unknown or hidden contact list returns 404.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "exclude": "Omit the listed fields from the response. Currently only `custom_fields` is supported. When omitted, all fields are returned."
    }
  },
  "create-contact": {
    "accessPath": [
      "createContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "emails",
      "phone_numbers",
      "timezone",
      "job_title",
      "company",
      "country",
      "state",
      "city",
      "linkedin",
      "custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Contact"
  },
  "list-contact-custom-field-definitions": {
    "accessPath": [
      "listContactCustomFieldDefinitions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/custom_field_definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Contact Custom Field Definitions"
  },
  "create-contact-custom-field-definition": {
    "accessPath": [
      "createContactCustomFieldDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "label",
      "field_type",
      "currency",
      "options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contacts/custom_field_definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Contact Custom Field Definition"
  },
  "list-contact-lists": {
    "accessPath": [
      "listContactLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contact_lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type"
    ],
    "description": "List Contact Lists",
    "parameterDescriptions": {
      "type": "Return only Lists (`static_list`) or only Views (`dynamic_view`)."
    }
  },
  "create-contact-list": {
    "accessPath": [
      "createContactList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "contacts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contact_lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Contact List"
  },
  "list-notes": {
    "accessPath": [
      "listNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "contact",
      "min_remind_at",
      "max_remind_at",
      "completed",
      "min_created_at",
      "max_created_at",
      "min_updated_at",
      "max_updated_at",
      "count",
      "page_token"
    ],
    "description": "List Notes",
    "parameterDescriptions": {
      "contact": "Returns only notes about these contacts. Use 1 to 10 contact URIs, separated by commas. A note matches if it is about one of the contacts. More than 10 URIs returns 400. If you do not send this parameter, notes about all contacts and notes with no contact are returned. If the user cannot access one of the contacts that you send, the request returns 403 and no notes.",
      "min_remind_at": "Returns only notes with a reminder that is due at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. Notes with no reminder are not returned. Completed reminders are returned unless you also send `completed=false`. If you also send `max_remind_at`, this value must be before it, or the request returns 400.",
      "max_remind_at": "Returns only notes with a reminder that is due before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. Notes with no reminder are not returned. Completed reminders are returned unless you also send `completed=false`. If you also send `min_remind_at`, this value must be after it, or the request returns 400.",
      "completed": "Returns only notes with a completed reminder if `true`. Returns only notes with a reminder that is not completed if `false`. Notes with no reminder are not returned for either value. If you do not send this parameter, notes are returned with or without a reminder.",
      "min_created_at": "Returns only notes created at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `max_created_at`, this value must be before it, or the request returns 400.",
      "max_created_at": "Returns only notes created before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `min_created_at`, this value must be after it, or the request returns 400.",
      "min_updated_at": "Returns only notes that were last changed at or after this time (inclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `max_updated_at`, this value must be before it, or the request returns 400.",
      "max_updated_at": "Returns only notes that were last changed before this time (exclusive). Use an RFC 3339 date-time with seconds, an uppercase `T`, and `Z` or a `±hh:mm` offset, in the years 1970 to 9999. Calendly compares the exact time, not only the date. A time more precise than milliseconds returns 400. If you also send `min_updated_at`, this value must be after it, or the request returns 400.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection"
    }
  },
  "create-note": {
    "accessPath": [
      "createNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contact",
      "title",
      "body",
      "remind_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Note"
  },
  "get-contact": {
    "accessPath": [
      "getContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exclude"
    ],
    "description": "Get Contact",
    "parameterDescriptions": {
      "exclude": "Omit the listed fields from the response. Currently only `custom_fields` is supported. When omitted, all fields are returned."
    }
  },
  "update-contact": {
    "accessPath": [
      "updateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "emails",
      "phone_numbers",
      "timezone",
      "job_title",
      "company",
      "country",
      "state",
      "city",
      "linkedin",
      "custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/contacts/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Contact"
  },
  "delete-contact": {
    "accessPath": [
      "deleteContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/contacts/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Contact"
  },
  "get-contact-custom-field-definition": {
    "accessPath": [
      "getContactCustomFieldDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contacts/custom_field_definitions/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Contact Custom Field Definition"
  },
  "get-contact-list": {
    "accessPath": [
      "getContactList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/contact_lists/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Contact List",
    "parameterDescriptions": {
      "uuid": "The UUID of the contact list, from the end of its `uri`."
    }
  },
  "update-contact-list": {
    "accessPath": [
      "updateContactList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/contact_lists/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Contact List",
    "parameterDescriptions": {
      "uuid": "The UUID of the contact list, from the end of its `uri`."
    }
  },
  "get-note": {
    "accessPath": [
      "getNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/notes/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Note",
    "parameterDescriptions": {
      "uuid": "The UUID of the note, from the end of its `uri`."
    }
  },
  "remove-contacts-from-static-list": {
    "accessPath": [
      "removeContactsFromStaticList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contacts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contact_lists/{uuid}/memberships/removal",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Contacts from Static List",
    "parameterDescriptions": {
      "uuid": "The UUID of the contact list, from the end of its `uri`."
    }
  },
  "delete-invitee-data": {
    "accessPath": [
      "deleteInviteeData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emails"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/data_compliance/deletion/invitees",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Invitee Data"
  },
  "delete-scheduled-event-data": {
    "accessPath": [
      "deleteScheduledEventData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "start_time",
      "end_time"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/data_compliance/deletion/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Scheduled Event Data"
  },
  "list-event-types": {
    "accessPath": [
      "listEventTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "active",
      "organization",
      "user",
      "user_availability_schedule",
      "sort",
      "admin_managed",
      "page_token",
      "count"
    ],
    "description": "List User's Event Types",
    "parameterDescriptions": {
      "active": "Return only active event types if true, only inactive if false, or all event types if this parameter is omitted.",
      "organization": "View available personal, team, and organization event types associated with the organization's URI.",
      "user": "View available personal, team, and organization event types associated with the user's URI.",
      "user_availability_schedule": "Used in conjunction with `user` parameter, returns a filtered list of Event Types that use the given primary availability schedule.",
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values.Supported fields are: name, position, created_at, updated_at. Sort direction is specified as: asc, desc.",
      "admin_managed": "Return only admin managed event types if true, exclude admin managed event types if false, or include all event types if this parameter is omitted.",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return"
    }
  },
  "create-event-type": {
    "accessPath": [
      "createEventType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "active",
      "owner",
      "name",
      "description",
      "duration",
      "duration_options",
      "start_time_increment",
      "before_buffer",
      "after_buffer",
      "locations",
      "color",
      "locale"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/event_types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Event Type"
  },
  "create-one-off-event-type": {
    "accessPath": [
      "createOneOffEventType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "host",
      "co_hosts",
      "duration",
      "timezone",
      "date_setting",
      "location"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/one_off_event_types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create One-Off Event Type"
  },
  "get-event-type": {
    "accessPath": [
      "getEventType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_types/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Event Type"
  },
  "update-event-type": {
    "accessPath": [
      "updateEventType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "active",
      "name",
      "color",
      "description",
      "duration",
      "duration_options",
      "start_time_increment",
      "before_buffer",
      "after_buffer",
      "period_type",
      "max_booking_time",
      "start_date",
      "end_date",
      "min_booking_time",
      "locked_timezone",
      "locale",
      "locations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/event_types/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Event Type"
  },
  "list-event-type-available-times": {
    "accessPath": [
      "listEventTypeAvailableTimes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_type_available_times",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type",
      "start_time",
      "end_time",
      "include_unavailable"
    ],
    "description": "List Event Type Available Times",
    "parameterDescriptions": {
      "event_type": "The uri associated with the event type",
      "start_time": "Start time of the requested availability range. Date cannot be in the past.",
      "end_time": "End time of the requested availability range. Date must be in the future and no greater than 31 days from start_time.",
      "include_unavailable": "When `true`, the response includes unavailable candidate time slots for the\nrequested range. Each unavailable entry can include `unavailability_reasons`.\nDefaults to `false`. When you set this parameter to `true`, you must be an\norganization admin or the owner of the Event Type. If you are not, the API\nreturns `403 Forbidden`."
    }
  },
  "list-event-type-memberships": {
    "accessPath": [
      "listEventTypeMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_type_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type",
      "count",
      "page_token"
    ],
    "description": "List Event Type Hosts",
    "parameterDescriptions": {
      "event_type": "The uri associated with the event type",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection"
    }
  },
  "list-event-type-notification-settings": {
    "accessPath": [
      "listEventTypeNotificationSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/event_type_notification_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "List Event Type Notification Settings",
    "parameterDescriptions": {
      "event_type": "Returns the notification settings of this Event Type. Use the Event Type's URI."
    }
  },
  "update-event-type-notification-settings": {
    "accessPath": [
      "updateEventTypeNotificationSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email_reminder",
      "text_reminder",
      "email_follow_up",
      "confirmation_type",
      "confirmation_email",
      "calendar_invitation",
      "cancellation_email",
      "cancellation_policy",
      "cancel_and_reschedule_links_enabled",
      "reply_to"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/event_type_notification_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event_type"
    ],
    "description": "Update Event Type Notification Settings",
    "parameterDescriptions": {
      "event_type": "Changes the notification settings of this Event Type. Use the Event Type's URI."
    }
  },
  "get-group": {
    "accessPath": [
      "getGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/groups/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Group",
    "parameterDescriptions": {
      "uuid": "Group unique identifier"
    }
  },
  "get-group-relationship": {
    "accessPath": [
      "getGroupRelationship"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/group_relationships/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Group Relationship"
  },
  "list-group-relationships": {
    "accessPath": [
      "listGroupRelationships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/group_relationships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "count",
      "page_token",
      "organization",
      "owner",
      "group"
    ],
    "description": "List Group Relationships",
    "parameterDescriptions": {
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "organization": "Indicates the results should be filtered by organization",
      "owner": "Indicates the results should be filtered by owner <br>\nOne Of:\n  - Organization Membership URI - `https://api.calendly.com/organization_memberships/AAAAAAAAAAAAAAAA`\n  - Organization Invitation URI - `https://api.calendly.com/organizations/AAAAAAAAAAAAAAAA/invitations/BBBBBBBBBBBBBBBB`\n",
      "group": "Indicates the results should be filtered by group"
    }
  },
  "list-groups": {
    "accessPath": [
      "listGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization",
      "page_token",
      "count"
    ],
    "description": "List Groups",
    "parameterDescriptions": {
      "organization": "Return groups that are associated with the organization associated with this URI",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return"
    }
  },
  "list-user-locations": {
    "accessPath": [
      "listUserLocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user"
    ],
    "description": "List User Meeting Locations",
    "parameterDescriptions": {
      "user": "The URI associated with the user"
    }
  },
  "get-meeting-recap": {
    "accessPath": [
      "getMeetingRecap"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/meeting_recaps/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Recap"
  },
  "update-meeting-recap": {
    "accessPath": [
      "updateMeetingRecap"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "summary_md",
      "action_items_md",
      "discussion_md"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/meeting_recaps/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Recap"
  },
  "delete-meeting-recap": {
    "accessPath": [
      "deleteMeetingRecap"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/meeting_recaps/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Recap"
  },
  "get-meeting-recap-transcript": {
    "accessPath": [
      "getMeetingRecapTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/meeting_recaps/{uuid}/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Transcript",
    "parameterDescriptions": {
      "uuid": "The meeting recap uuid"
    }
  },
  "list-meeting-recaps": {
    "accessPath": [
      "listMeetingRecaps"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/meeting_recaps",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event",
      "start_time",
      "end_time",
      "status",
      "attendee",
      "count",
      "page_token"
    ],
    "description": "List Recaps",
    "parameterDescriptions": {
      "event": "Filter results to recaps associated with a specific event scheduled via Calendly. This field corresponds to the `/scheduled_events` endpoint.",
      "start_time": "Return recaps for meetings that end after (or end at) this time (ISO 8601).",
      "end_time": "Return recaps for meetings that start before (or start at) this time (ISO 8601).",
      "status": "Filter by recap availability. When omitted, returns **Available** recaps only.\n\n- `available` — completed recaps with summary content\n- `processing` — recaps still being generated\n- `unavailable` — recaps that cannot be retrieved",
      "attendee": "Filter results to recaps that include a specific attendee email address.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection"
    }
  },
  "get-organization": {
    "accessPath": [
      "getOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/organizations/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Organization",
    "parameterDescriptions": {
      "uuid": "The organization's unique identifier"
    }
  },
  "get-organization-invitation": {
    "accessPath": [
      "getOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/organizations/{org_uuid}/invitations/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_uuid",
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Organization Invitation",
    "parameterDescriptions": {
      "org_uuid": "The organization’s unique identifier",
      "uuid": "The organization invitation's unique identifier"
    }
  },
  "revoke-organization-invitation": {
    "accessPath": [
      "revokeOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/organizations/{org_uuid}/invitations/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "org_uuid",
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke User's Organization Invitation",
    "parameterDescriptions": {
      "org_uuid": "The organization’s unique identifier",
      "uuid": "The organization invitation's unique identifier"
    }
  },
  "get-organization-membership": {
    "accessPath": [
      "getOrganizationMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/organization_memberships/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Organization Membership",
    "parameterDescriptions": {
      "uuid": "The organization membership's unique identifier"
    }
  },
  "delete-organization-membership": {
    "accessPath": [
      "deleteOrganizationMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/organization_memberships/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove User from Organization",
    "parameterDescriptions": {
      "uuid": "The organization membership's unique identifier"
    }
  },
  "get-team": {
    "accessPath": [
      "getTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/teams/{team_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Team",
    "parameterDescriptions": {
      "team_uuid": "Team UUID"
    }
  },
  "list-organization-invitations": {
    "accessPath": [
      "listOrganizationInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/organizations/{uuid}/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "count",
      "page_token",
      "sort",
      "email",
      "status"
    ],
    "description": "List Organization Invitations",
    "parameterDescriptions": {
      "uuid": "The organization's unique identifier",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "sort": "Order results by the field name and direction specified (ascending or descending). Returns multiple sets of results in a comma-separated list.",
      "email": "Indicates if the results should be filtered by email address",
      "status": "Indicates if the results should be filtered by status  (\"pending\", \"accepted\", or \"declined\")"
    }
  },
  "create-organization-invitation": {
    "accessPath": [
      "createOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/organizations/{uuid}/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invite User to Organization",
    "parameterDescriptions": {
      "uuid": "The organization's unique identifier"
    }
  },
  "list-organization-memberships": {
    "accessPath": [
      "listOrganizationMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/organization_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_token",
      "count",
      "email",
      "organization",
      "user",
      "role"
    ],
    "description": "List Organization Memberships",
    "parameterDescriptions": {
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return",
      "email": "Indicates if the results should be filtered by email address",
      "organization": "Indicates if the results should be filtered by organization",
      "user": "Indicates if the results should be filtered by user",
      "role": "Indicates if the results should be filtered by role"
    }
  },
  "list-teams": {
    "accessPath": [
      "listTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "page_token",
      "count"
    ],
    "description": "List Teams",
    "parameterDescriptions": {
      "user": "Filter results to Teams associated with a specific user",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return"
    }
  },
  "list-outgoing-communications": {
    "accessPath": [
      "listOutgoingCommunications"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/outgoing_communications",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization",
      "count",
      "min_created_at",
      "max_created_at",
      "page_token"
    ],
    "description": "List outgoing communications",
    "parameterDescriptions": {
      "organization": "Return outgoing communications from the organization associated with this URI",
      "count": "The number of records to return",
      "min_created_at": "Include outgoing communications that were created after this time (sample time format: \"2020-01-02T03:04:05.678Z\"). This time should use the UTC timezone",
      "max_created_at": "Include outgoing communications that were created prior to this time (sample time format: \"2020-01-02T03:04:05.678Z\"). This time should use the UTC timezone",
      "page_token": "The token to pass to get the next portion of the collection"
    }
  },
  "get-routing-form": {
    "accessPath": [
      "getRoutingForm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/routing_forms/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Routing Form"
  },
  "get-routing-form-submission": {
    "accessPath": [
      "getRoutingFormSubmission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/routing_form_submissions/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Routing Form Submission"
  },
  "list-routing-form-submissions": {
    "accessPath": [
      "listRoutingFormSubmissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/routing_form_submissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "form",
      "count",
      "page_token",
      "sort"
    ],
    "description": "List Routing Form Submissions",
    "parameterDescriptions": {
      "form": "View routing form submissions associated with the routing form's URI.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at. Sort direction is specified as: asc, desc."
    }
  },
  "list-routing-forms": {
    "accessPath": [
      "listRoutingForms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/routing_forms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization",
      "count",
      "page_token",
      "sort"
    ],
    "description": "List Routing Forms",
    "parameterDescriptions": {
      "organization": "View organization routing forms associated with the organization's URI.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values. Supported fields are: created_at. Sort direction is specified as: asc, desc."
    }
  },
  "create-scheduled-event-cancellation": {
    "accessPath": [
      "createScheduledEventCancellation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/scheduled_events/{uuid}/cancellation",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel Event",
    "parameterDescriptions": {
      "uuid": "The event's unique indentifier"
    }
  },
  "create-event-invitee": {
    "accessPath": [
      "createEventInvitee"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_type",
      "start_time",
      "invitee",
      "location",
      "questions_and_answers",
      "tracking",
      "event_guests"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/invitees",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Event Invitee (Scheduling API)"
  },
  "create-invitee-no-show": {
    "accessPath": [
      "createInviteeNoShow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "invitee"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/invitee_no_shows",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Invitee No Show"
  },
  "get-invitee-no-show": {
    "accessPath": [
      "getInviteeNoShow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/invitee_no_shows/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Invitee No Show"
  },
  "delete-invitee-no-show": {
    "accessPath": [
      "deleteInviteeNoShow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/invitee_no_shows/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Invitee No Show"
  },
  "get-scheduled-event": {
    "accessPath": [
      "getScheduledEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/scheduled_events/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Event",
    "parameterDescriptions": {
      "uuid": "The event's unique identifier"
    }
  },
  "get-event-invitee": {
    "accessPath": [
      "getEventInvitee"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/scheduled_events/{event_uuid}/invitees/{invitee_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "event_uuid",
      "invitee_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Event Invitee",
    "parameterDescriptions": {
      "event_uuid": "The event's unique identifier",
      "invitee_uuid": "The invitee's unique identifier"
    }
  },
  "list-event-invitees": {
    "accessPath": [
      "listEventInvitees"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/scheduled_events/{uuid}/invitees",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "sort",
      "email",
      "page_token",
      "count"
    ],
    "description": "List Event Invitees",
    "parameterDescriptions": {
      "status": "Indicates if the invitee \"canceled\" or still \"active\"",
      "sort": "Order results by the **created_at** field and direction specified: ascending (\"asc\") or descending (\"desc\")",
      "email": "Indicates if the results should be filtered by email address",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return"
    }
  },
  "list-scheduled-events": {
    "accessPath": [
      "listScheduledEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/scheduled_events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "organization",
      "invitee_email",
      "status",
      "sort",
      "min_start_time",
      "max_start_time",
      "page_token",
      "count",
      "group"
    ],
    "description": "List Events",
    "parameterDescriptions": {
      "user": "Return events that are scheduled with the user associated with this URI",
      "organization": "Return events that are scheduled with the organization associated with this URI",
      "invitee_email": "Return events that are scheduled with the invitee associated with this email address",
      "status": "Whether the scheduled event is `active` or `canceled`",
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values.\nSupported fields are: start_time.\nSort direction is specified as: asc, desc.",
      "min_start_time": "Include events with start times after this time (sample time format: \"2020-01-02T03:04:05.678123Z\"). This time should use the UTC timezone.",
      "max_start_time": "Include events with start times prior to this time (sample time format: \"2020-01-02T03:04:05.678123Z\"). This time should use the UTC timezone.",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return",
      "group": "Return events that are scheduled with the group associated with this URI"
    }
  },
  "create-scheduling-link": {
    "accessPath": [
      "createSchedulingLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "max_event_count",
      "owner",
      "owner_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/scheduling_links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Single-Use Scheduling Link"
  },
  "list-shares": {
    "accessPath": [
      "listShares"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/shares",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "min_created_at",
      "max_created_at",
      "event_type",
      "sort",
      "count",
      "page_token"
    ],
    "description": "List Shares",
    "parameterDescriptions": {
      "user": "The URI of the user whose Shares should be returned. Must be the authenticated user. Another user returns 403.",
      "min_created_at": "Only Shares created at or after this time. ISO 8601, UTC.",
      "max_created_at": "Only Shares created before this time. ISO 8601, UTC.",
      "event_type": "The URI of the Event Type. Return only Shares created from this Event Type. If the Event Type does not exist, the collection is empty.",
      "sort": "Order results by creation time. Supported values: `created_at:desc` (default), `created_at:asc`.",
      "count": "The number of rows to return",
      "page_token": "The token to pass to get the next or previous portion of the collection"
    }
  },
  "create-share": {
    "accessPath": [
      "createShare"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_type",
      "name",
      "duration",
      "duration_options",
      "period_type",
      "start_date",
      "end_date",
      "max_booking_time",
      "hide_location",
      "location_configurations",
      "availability_rule"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/shares",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Share"
  },
  "update-share": {
    "accessPath": [
      "updateShare"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contact",
      "name",
      "duration",
      "duration_options",
      "period_type",
      "start_date",
      "end_date",
      "max_booking_time",
      "min_booking_time",
      "hide_location",
      "location_configurations",
      "availability_rule"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/shares/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Share"
  },
  "delete-share": {
    "accessPath": [
      "deleteShare"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/shares/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Share"
  },
  "get-current-user": {
    "accessPath": [
      "getCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/users/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get current user"
  },
  "get-user": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/users/{uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get user",
    "parameterDescriptions": {
      "uuid": "User unique identifier, or the constant \"me\" to reference the caller"
    }
  },
  "list-webhook-subscriptions": {
    "accessPath": [
      "listWebhookSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhook_subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization",
      "user",
      "group",
      "page_token",
      "count",
      "sort",
      "scope"
    ],
    "description": "List Webhook Subscriptions",
    "parameterDescriptions": {
      "organization": "The given organization that owns the subscriptions being returned. This field is always required.",
      "user": "Indicates if the results should be filtered by user. This parameter is only required if the `scope` parameter is set to `user`.",
      "group": "Indicates if the results should be filtered by group. This parameter is only required if the `scope` parameter is set to `group`.",
      "page_token": "The token to pass to get the next or previous portion of the collection",
      "count": "The number of rows to return",
      "sort": "Order results by the specified field and direction. Accepts comma-separated list of {field}:{direction} values.\nSupported fields are: created_at.\nSort direction is specified as: asc, desc.",
      "scope": "Filter the list by organization, user, or group"
    }
  },
  "create-webhook-subscription": {
    "accessPath": [
      "createWebhookSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "events",
      "organization",
      "user",
      "group",
      "scope",
      "signing_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/webhook_subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Webhook Subscription"
  },
  "get-webhook-subscription": {
    "accessPath": [
      "getWebhookSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/webhook_subscriptions/{webhook_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Webhook Subscription"
  },
  "delete-webhook-subscription": {
    "accessPath": [
      "deleteWebhookSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/webhook_subscriptions/{webhook_uuid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_uuid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Webhook Subscription"
  },
  "get-sample-webhook-data": {
    "accessPath": [
      "getSampleWebhookData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/sample_webhook_data",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "event",
      "organization",
      "user",
      "scope",
      "group"
    ],
    "description": "Get sample webhook data"
  }
} satisfies ToolRuntimeMetadataMap;
