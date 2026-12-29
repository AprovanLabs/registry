import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "GetJWKS": {
    "accessPath": [
      "getJwks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/jwks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the JSON Web Key Set of the instance"
  },
  "VerifyClient": {
    "accessPath": [
      "verifyClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "token"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/clients/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify a client"
  },
  "GetClient": {
    "accessPath": [
      "getClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/clients/{client_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "client_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a client",
    "parameterDescriptions": {
      "client_id": "Client ID."
    }
  },
  "RevokeClient": {
    "accessPath": [
      "revokeClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/clients/{client_id}/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "client_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke a client"
  },
  "CreateEmailAddress": {
    "accessPath": [
      "createEmailAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "email_address",
      "verified",
      "primary",
      "notify_primary_email_address_changed"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/email_addresses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an email address"
  },
  "GetEmailAddress": {
    "accessPath": [
      "getEmailAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/email_addresses/{email_address_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an email address",
    "parameterDescriptions": {
      "email_address_id": "The ID of the email address to retrieve"
    }
  },
  "UpdateEmailAddress": {
    "accessPath": [
      "updateEmailAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "verified",
      "primary",
      "notify_primary_email_address_changed"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/email_addresses/{email_address_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an email address",
    "parameterDescriptions": {
      "email_address_id": "The ID of the email address to update"
    }
  },
  "DeleteEmailAddress": {
    "accessPath": [
      "deleteEmailAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/email_addresses/{email_address_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an email address",
    "parameterDescriptions": {
      "email_address_id": "The ID of the email address to delete"
    }
  },
  "PrepareEmailAddressVerification": {
    "accessPath": [
      "prepareEmailAddressVerification"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/email_addresses/{email_address_id}/prepare_verification",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a verification code to an email address",
    "parameterDescriptions": {
      "email_address_id": "The ID of the email address to send the verification code to"
    }
  },
  "AttemptEmailAddressVerification": {
    "accessPath": [
      "attemptEmailAddressVerification"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "verification_id",
      "code",
      "honor_lockout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/email_addresses/{email_address_id}/attempt_verification",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "email_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify a code sent to an email address",
    "parameterDescriptions": {
      "email_address_id": "The ID of the email address whose code is being verified"
    }
  },
  "ReplaceUserEmailAddress": {
    "accessPath": [
      "replaceUserEmailAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email_address",
      "identification_status",
      "notify_primary_email_address_changed"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/email_address",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace a user's email address",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose email address to replace"
    }
  },
  "ReplaceUserPhoneNumber": {
    "accessPath": [
      "replaceUserPhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "phone_number",
      "identification_status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/phone_number",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace a user's phone number",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose phone number to replace"
    }
  },
  "GetSessionList": {
    "accessPath": [
      "getSessionList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sessions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "client_id",
      "user_id",
      "status",
      "paginated",
      "limit",
      "offset"
    ],
    "description": "List all sessions",
    "parameterDescriptions": {
      "client_id": "List sessions for the given client",
      "user_id": "List sessions for the given user",
      "status": "Filter sessions by the provided status",
      "paginated": "Whether to paginate the results.\nIf true, the results will be paginated.\nIf false, the results will not be paginated.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "createSession": {
    "accessPath": [
      "createSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "active_organization_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sessions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new active session"
  },
  "GetSession": {
    "accessPath": [
      "getSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sessions/{session_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a session",
    "parameterDescriptions": {
      "session_id": "The ID of the session"
    }
  },
  "UpdateSession": {
    "accessPath": [
      "updateSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expire_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/sessions/{session_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a session",
    "parameterDescriptions": {
      "session_id": "The ID of the session"
    }
  },
  "RefreshSession": {
    "accessPath": [
      "refreshSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expired_token",
      "refresh_token",
      "request_origin",
      "request_headers",
      "format",
      "request_originating_ip"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/refresh",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Refresh a session",
    "parameterDescriptions": {
      "session_id": "The ID of the session"
    }
  },
  "GetReverification": {
    "accessPath": [
      "getReverification"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sessions/{session_id}/reverifications/{reverification_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id",
      "reverification_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a reverification",
    "parameterDescriptions": {
      "session_id": "The ID of the session the reverification belongs to",
      "reverification_id": "The ID of the reverification"
    }
  },
  "RevokeSession": {
    "accessPath": [
      "revokeSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reset_device_trust",
      "reset_client_trust"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke a session",
    "parameterDescriptions": {
      "session_id": "The ID of the session"
    }
  },
  "CreateSessionToken": {
    "accessPath": [
      "createSessionToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expires_in_seconds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a session token",
    "parameterDescriptions": {
      "session_id": "The ID of the session"
    }
  },
  "CreateSessionTokenFromTemplate": {
    "accessPath": [
      "createSessionTokenFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expires_in_seconds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/tokens/{template_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id",
      "template_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a session token from a JWT template",
    "parameterDescriptions": {
      "session_id": "The ID of the session",
      "template_name": "The name of the JWT template defined in your instance (e.g. `custom_hasura`)."
    }
  },
  "GetUserList": {
    "accessPath": [
      "getUserList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email_address",
      "phone_number",
      "external_id",
      "username",
      "web3_wallet",
      "user_id",
      "organization_id",
      "query",
      "email_address_query",
      "phone_number_query",
      "username_query",
      "name_query",
      "banned",
      "last_active_at_before",
      "last_active_at_after",
      "last_active_at_since",
      "created_at_before",
      "created_at_after",
      "last_sign_in_at_before",
      "last_sign_in_at_after",
      "provider",
      "provider_user_id",
      "metadata",
      "include_directory_data",
      "limit",
      "offset",
      "starting_after",
      "pagination",
      "ending_before",
      "remaining_count",
      "order_by"
    ],
    "description": "List all users",
    "parameterDescriptions": {
      "email_address": "Returns users with the specified email addresses.\nAccepts up to 100 email addresses.\nAny email addresses not found are ignored.",
      "phone_number": "Returns users with the specified phone numbers.\nAccepts up to 100 phone numbers.\nAny phone numbers not found are ignored.",
      "external_id": "Returns users with the specified external IDs.\nFor each external ID, the `+` and `-` can be\nprepended to the ID, which denote whether the\nrespective external ID should be included or\nexcluded from the result set.\nAccepts up to 100 external IDs.\nAny external IDs not found are ignored.",
      "username": "Returns users with the specified usernames.\nAccepts up to 100 usernames.\nAny usernames not found are ignored.",
      "web3_wallet": "Returns users with the specified web3 wallet addresses.\nAccepts up to 100 web3 wallet addresses.\nAny web3 wallet addresses not found are ignored.",
      "user_id": "Returns users with the user IDs specified.\nFor each user ID, the `+` and `-` can be\nprepended to the ID, which denote whether the\nrespective user ID should be included or\nexcluded from the result set.\nAccepts up to 100 user IDs.\nAny user IDs not found are ignored.",
      "organization_id": "Returns users that have memberships to the\ngiven organizations.\nFor each organization ID, the `+` and `-` can be\nprepended to the ID, which denote whether the\nrespective organization should be included or\nexcluded from the result set.\nAccepts up to 100 organization IDs.",
      "query": "Returns users that match the given query.\nFor possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.\nThe query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.",
      "email_address_query": "Returns users with emails that match the given query, via case-insensitive partial match.\nFor example, `email_address_query=ello` will match a user with the email `HELLO@example.com`.",
      "phone_number_query": "Returns users with phone numbers that match the given query, via case-insensitive partial match.\nFor example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`.",
      "username_query": "Returns users with usernames that match the given query, via case-insensitive partial match.\nFor example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`.",
      "name_query": "Returns users with names that match the given query, via case-insensitive partial match.",
      "banned": "Returns users which are either banned (`banned=true`) or not banned (`banned=false`).",
      "last_active_at_before": "Returns users whose last session activity was before the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.",
      "last_active_at_after": "Returns users whose last session activity was after the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.",
      "last_active_at_since": "Returns users that had session activity since the given date.\nExample: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day.\nDeprecated in favor of `last_active_at_after`.",
      "created_at_before": "Returns users who have been created before the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created before 2024-10-29.",
      "created_at_after": "Returns users who have been created after the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created after 2024-10-29.",
      "last_sign_in_at_before": "Returns users whose last sign-in was before the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last sign-in was before 2023-11-23.",
      "last_sign_in_at_after": "Returns users whose last sign-in was after the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last sign-in was after 2023-11-23.",
      "provider": "Returns users with external accounts for the specified OAuth provider.\nMust be used in combination with the `provider_user_id` parameter.\nFor example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345.",
      "provider_user_id": "Returns users with the specified provider user IDs for a specific provider.\nMust be used in combination with the `provider` parameter.\nFor example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345.\nAccepts up to 100 provider user IDs.\nAny provider user IDs not found are ignored.",
      "metadata": "Returns users matching every one of the given metadata filters. Repeat it once per filter; each value\nis a JSON object with these fields:\n\n- `scope` (required): `public`, `private` or `unsafe`, the metadata to match against.\n- `key` (required): a dot-separated path into the metadata, e.g. `settings.theme`. Escape a\n  literal dot in a key as `\\.`.\n- `match` (required): `exists` matches users holding the key, whether it holds a value or nested\n  keys. `equals` matches the whole value, case-insensitively.\n- `value`: required for `equals`; not allowed for `exists`.\n- `negate`: `true` inverts the filter. With `exists` it returns the users who do not hold the\n  key. With `equals` it returns the users who hold the key with a different value.\n\nOther fields are rejected.\n\nWith `metadata`, `offset` plus `limit` cannot exceed 1000, and `starting_after` is not accepted.\n`GET /v1/users/count` does not accept `metadata`.\n\nResults are eventually consistent. A user created, updated or deleted a short time ago may not\nyet be reflected in which users are returned or in their order. To read a user right after\nwriting it, fetch it by ID.",
      "include_directory_data": "When `true`, each user includes `directories`, their Directory Sync links and the groups they\nbelong to in each directory.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`.",
      "starting_after": "A cursor for pagination: the `id` of the last user on the previous page. Returns the users that follow it.\n\n**Requires ordering by `created_at`** — that is, `order_by` omitted, or set to `created_at`, `+created_at`\nor `-created_at`. Any other `order_by` value is rejected with a 422: the other orderings sort by a value\nthat is neither unique per user nor immutable, so a cursor over them would skip or repeat users.\n\nCannot be combined with a non-zero `offset`, which is also a 422. Keep every other parameter identical\nacross requests, and stop when a page returns fewer than `limit` users.",
      "pagination": "`cursor` pages by cursor, with any `order_by` and any filter, including `metadata`. The response is\nthen an object in place of the array of users: `data` holds the users, and `cursor` is\n`{\"starting_after\": <string or null>, \"ending_before\": <string or null>, \"has_next_page\": <boolean>}`.\nPass its `starting_after` back as `starting_after` for the next page, or its `ending_before` back\nas `ending_before` for the previous one, keeping every other parameter identical. Stop when\n`has_next_page` is `false`; `ending_before` is null on the first page. In this mode\n`starting_after` is that cursor, not a user ID; a cursor from a different `order_by` is rejected\nwith a 422, as is a non-zero `offset`.\n\nResults in this mode are eventually consistent. A user created, updated or deleted a short time\nago may not yet be reflected in which users are returned, in their order, or in any count. To\nread a user right after writing it, fetch it by ID.\n\nWithout this parameter the list pages by offset, and `starting_after` takes a user ID.\n`offset` pages the same way, except that it does not accept `starting_after`.",
      "ending_before": "With `pagination=cursor`, the `cursor.ending_before` of a previous response. Returns the page\nbefore it, in the same order. Cannot be combined with `starting_after`, and a cursor from a\ndifferent `order_by` is rejected with a 422. A previous page can hold fewer than `limit` users\neven when more precede it.",
      "remaining_count": "With `pagination=cursor`, also counts the users from the start of this page onward, this page\nincluded. On the first page that is every user the request matches.\n\nA number counts up to that many. The response's `cursor` then carries one of two\nfields: `remaining_count_exact` when there are fewer users than the number given, and otherwise\n`remaining_count_at_least`, a lower bound. May return a lower count than requested. Larger\nnumbers make the request slower.\n\n`exact` counts them all, with no ceiling, and the `cursor` carries `remaining_count_exact`. The\ncount takes longer the more users match, and a request whose count does not finish in time is\nrejected with a 422 `users_exact_count_timed_out`; retry it with a number, or without this\nparameter.\n\nThe count is computed separately from the page and is subject to the same delay. Treat it as a\nclose estimate: it can differ slightly from the number of users that paging through the results\nreturns.",
      "order_by": "Allows to return users in a particular order.\nAt the moment, you can order the returned users by their `created_at`,`updated_at`,`email_address`,`web3wallet`,`first_name`,`last_name`,`phone_number`,`username`,`last_active_at`,`last_sign_in_at`.\nIn order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.\nFor example, if you want users to be returned in descending order according to their `created_at` property, you can use `-created_at`.\nIf you don't use `+` or `-`, then `+` is implied. We only support one `order_by` parameter, and if multiple `order_by` parameters are provided, we will only keep the first one. For example,\nif you pass `order_by=username&order_by=created_at`, we will consider only the first `order_by` parameter, which is `username`. The `created_at` parameter will be ignored in this case.\nOnly the `created_at` orderings can be combined with `starting_after` cursor pagination; see that parameter."
    }
  },
  "CreateUser": {
    "accessPath": [
      "createUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "external_id",
      "first_name",
      "last_name",
      "locale",
      "timezone",
      "email_address",
      "email_address_identification_status",
      "phone_number",
      "phone_number_identification_status",
      "web3_wallet",
      "username",
      "password",
      "password_digest",
      "password_hasher",
      "skip_password_checks",
      "skip_password_requirement",
      "skip_restriction_checks",
      "totp_secret",
      "backup_codes",
      "public_metadata",
      "private_metadata",
      "unsafe_metadata",
      "delete_self_enabled",
      "legal_accepted_at",
      "skip_legal_checks",
      "skip_user_requirement",
      "create_organization_enabled",
      "create_organizations_limit",
      "created_at",
      "bypass_client_trust",
      "app_review_account",
      "banned",
      "locked"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new user"
  },
  "GetUsersCount": {
    "accessPath": [
      "getUsersCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email_address",
      "phone_number",
      "external_id",
      "username",
      "web3_wallet",
      "user_id",
      "organization_id",
      "query",
      "email_address_query",
      "phone_number_query",
      "username_query",
      "name_query",
      "banned",
      "last_active_at_before",
      "last_active_at_after",
      "last_active_at_since",
      "created_at_before",
      "created_at_after",
      "last_sign_in_at_before",
      "last_sign_in_at_after",
      "provider",
      "provider_user_id"
    ],
    "description": "Count users",
    "parameterDescriptions": {
      "email_address": "Counts users with the specified email addresses.\nAccepts up to 100 email addresses.\nAny email addresses not found are ignored.",
      "phone_number": "Counts users with the specified phone numbers.\nAccepts up to 100 phone numbers.\nAny phone numbers not found are ignored.",
      "external_id": "Counts users with the specified external IDs.\nAccepts up to 100 external IDs.\nAny external IDs not found are ignored.",
      "username": "Counts users with the specified usernames.\nAccepts up to 100 usernames.\nAny usernames not found are ignored.",
      "web3_wallet": "Counts users with the specified web3 wallet addresses.\nAccepts up to 100 web3 wallet addresses.\nAny web3 wallet addresses not found are ignored.",
      "user_id": "Counts users with the user IDs specified.\nAccepts up to 100 user IDs.\nAny user IDs not found are ignored.",
      "organization_id": "Returns users that have memberships to the given organizations. For each organization ID, the `+` and `-`\ncan be prepended to the ID, which denote whether the respective organization should be included or\nexcluded from the result set. Accepts up to 100 organization IDs.",
      "query": "Counts users that match the given query.\nFor possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.\nThe query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.",
      "email_address_query": "Counts users with emails that match the given query, via case-insensitive partial match.\nFor example, `email_address_query=ello` will match a user with the email `HELLO@example.com`,\nand will be included in the resulting count.",
      "phone_number_query": "Counts users with phone numbers that match the given query, via case-insensitive partial match.\nFor example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`,\nand will be included in the resulting count.",
      "username_query": "Counts users with usernames that match the given query, via case-insensitive partial match.\nFor example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`,\nand will be included in the resulting count.",
      "name_query": "Returns users with names that match the given query, via case-insensitive partial match.",
      "banned": "Counts users which are either banned (`banned=true`) or not banned (`banned=false`).",
      "last_active_at_before": "Returns users whose last session activity was before the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.",
      "last_active_at_after": "Returns users whose last session activity was after the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.",
      "last_active_at_since": "Returns users that had session activity since the given date.\nExample: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day.\nDeprecated in favor of `last_active_at_after`.",
      "created_at_before": "Returns users who have been created before the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created before 2024-10-29.",
      "created_at_after": "Returns users who have been created after the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created after 2024-10-29.",
      "last_sign_in_at_before": "Counts users whose last sign-in was before the given date (with millisecond precision).\nExample: use 1700690400000 to count users whose last sign-in was before 2023-11-23.",
      "last_sign_in_at_after": "Counts users whose last sign-in was after the given date (with millisecond precision).\nExample: use 1700690400000 to count users whose last sign-in was after 2023-11-23.",
      "provider": "Counts users with external accounts for the specified OAuth provider.\nMust be used in combination with the `provider_user_id` parameter.\nFor example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345.\nAccepts up to 100 providers.",
      "provider_user_id": "Counts users with the specified provider user IDs for a specific provider.\nMust be used in combination with the `provider` parameter.\nFor example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345.\nAccepts up to 100 provider user IDs.\nAny provider user IDs not found are ignored."
    }
  },
  "GetUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_directory_data"
    ],
    "description": "Retrieve a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to retrieve",
      "include_directory_data": "When `true`, the user includes `directories`, their Directory Sync links and the groups they\nbelong to in each directory."
    }
  },
  "UpdateUser": {
    "accessPath": [
      "updateUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "external_id",
      "first_name",
      "last_name",
      "locale",
      "timezone",
      "primary_email_address_id",
      "notify_primary_email_address_changed",
      "primary_phone_number_id",
      "primary_web3_wallet_id",
      "username",
      "profile_image_id",
      "password",
      "password_digest",
      "password_hasher",
      "skip_password_checks",
      "sign_out_of_other_sessions",
      "reset_device_trust",
      "reset_client_trust",
      "totp_secret",
      "backup_codes",
      "public_metadata",
      "private_metadata",
      "unsafe_metadata",
      "delete_self_enabled",
      "create_organization_enabled",
      "legal_accepted_at",
      "skip_legal_checks",
      "create_organizations_limit",
      "created_at",
      "bypass_client_trust",
      "app_review_account"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to update"
    }
  },
  "DeleteUser": {
    "accessPath": [
      "deleteUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to delete"
    }
  },
  "BanUser": {
    "accessPath": [
      "banUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/ban",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ban a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to ban"
    }
  },
  "UnbanUser": {
    "accessPath": [
      "unbanUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/unban",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unban a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to unban"
    }
  },
  "UsersBan": {
    "accessPath": [
      "usersBan"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/ban",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ban multiple users"
  },
  "UsersUnban": {
    "accessPath": [
      "usersUnban"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/unban",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unban multiple users"
  },
  "LockUser": {
    "accessPath": [
      "lockUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/lock",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Lock a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to lock"
    }
  },
  "UnlockUser": {
    "accessPath": [
      "unlockUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/unlock",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlock a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to unlock"
    }
  },
  "MergeUser": {
    "accessPath": [
      "mergeUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "from_user_id",
      "dry_run"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge another user into this user",
    "parameterDescriptions": {
      "user_id": "The ID of the user that remains after the merge"
    }
  },
  "SetUserProfileImage": {
    "accessPath": [
      "setUserProfileImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/profile_image",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set user profile image",
    "parameterDescriptions": {
      "user_id": "The ID of the user to update the profile image for"
    }
  },
  "DeleteUserProfileImage": {
    "accessPath": [
      "deleteUserProfileImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/profile_image",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete user profile image",
    "parameterDescriptions": {
      "user_id": "The ID of the user to delete the profile image for"
    }
  },
  "ReplaceUserMetadata": {
    "accessPath": [
      "replaceUserMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata",
      "unsafe_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace a user's metadata",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose metadata will be replaced"
    }
  },
  "UpdateUserMetadata": {
    "accessPath": [
      "updateUserMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata",
      "unsafe_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/users/{user_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge and update a user's metadata",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose metadata will be updated and merged"
    }
  },
  "GetUserBillingSubscription": {
    "accessPath": [
      "getUserBillingSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/billing/subscription",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a user's billing subscription",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose subscription to retrieve"
    }
  },
  "GetUserBillingCreditBalance": {
    "accessPath": [
      "getUserBillingCreditBalance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/billing/credits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a user's credit balance",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose credit balance to retrieve"
    }
  },
  "AdjustUserBillingCreditBalance": {
    "accessPath": [
      "adjustUserBillingCreditBalance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amount",
      "action",
      "currency",
      "idempotency_key",
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/billing/credits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Adjust a user's credit balance",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose credit balance to adjust"
    }
  },
  "GetOAuthAccessToken": {
    "accessPath": [
      "getOAuthAccessToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/oauth_access_tokens/{provider}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "provider"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "paginated",
      "limit",
      "offset"
    ],
    "description": "Retrieve the OAuth access token of a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user for which to retrieve the OAuth access token",
      "provider": "The ID of the OAuth provider (e.g. `oauth_google`)",
      "paginated": "Whether to paginate the results.\nIf true, the results will be paginated.\nIf false, the results will not be paginated.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "UsersGetOrganizationMemberships": {
    "accessPath": [
      "usersGetOrganizationMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/organization_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "Retrieve all memberships for a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose organization memberships we want to retrieve",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "UsersGetOrganizationInvitations": {
    "accessPath": [
      "usersGetOrganizationInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/organization_invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "status"
    ],
    "description": "Retrieve all invitations for a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose organization invitations we want to retrieve",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`.",
      "status": "Filter organization invitations based on their status"
    }
  },
  "RemoveUserPassword": {
    "accessPath": [
      "removeUserPassword"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sign_out_of_other_sessions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/remove_password",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a user's password",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose password to remove"
    }
  },
  "VerifyPassword": {
    "accessPath": [
      "verifyPassword"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "password",
      "honor_lockout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/verify_password",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify the password of a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user for whom to verify the password"
    }
  },
  "VerifyTOTP": {
    "accessPath": [
      "verifyTotp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "code",
      "honor_lockout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/verify_totp",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify a TOTP or backup code for a user",
    "parameterDescriptions": {
      "user_id": "The ID of the user for whom to verify the TOTP"
    }
  },
  "DisableMFA": {
    "accessPath": [
      "disableMfa"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/mfa",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disable a user's MFA methods",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose MFA methods are to be disabled"
    }
  },
  "DeleteBackupCode": {
    "accessPath": [
      "deleteBackupCode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/backup_code",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disable all user's Backup codes",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose backup codes are to be deleted."
    }
  },
  "UserPasskeyDelete": {
    "accessPath": [
      "userPasskeyDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/passkeys/{passkey_identification_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "passkey_identification_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a user passkey",
    "parameterDescriptions": {
      "user_id": "The ID of the user that owns the passkey identity",
      "passkey_identification_id": "The ID of the passkey identity to be deleted"
    }
  },
  "UserWeb3WalletDelete": {
    "accessPath": [
      "userWeb3WalletDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/web3_wallets/{web3_wallet_identification_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "web3_wallet_identification_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a user web3 wallet",
    "parameterDescriptions": {
      "user_id": "The ID of the user that owns the web3 wallet",
      "web3_wallet_identification_id": "The ID of the web3 wallet identity to be deleted"
    }
  },
  "DeleteTOTP": {
    "accessPath": [
      "deleteTotp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/totp",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete all the user's TOTPs",
    "parameterDescriptions": {
      "user_id": "The ID of the user whose TOTPs are to be deleted"
    }
  },
  "DeleteExternalAccount": {
    "accessPath": [
      "deleteExternalAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/external_accounts/{external_account_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "external_account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete External Account",
    "parameterDescriptions": {
      "user_id": "The ID of the user's external account",
      "external_account_id": "The ID of the external account to delete"
    }
  },
  "ListInvitations": {
    "accessPath": [
      "listInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "query",
      "email_address",
      "order_by",
      "paginated",
      "limit",
      "offset"
    ],
    "description": "List all invitations",
    "parameterDescriptions": {
      "status": "Filter invitations based on their status",
      "query": "Filter invitations based on their `email_address` or `id`",
      "email_address": "Returns invitations with the specified email addresses.\nAccepts up to 100 email addresses.",
      "order_by": "Allows to return invitations in a particular order.\nAt the moment, you can order the returned invitations either by their `created_at`, `email_address` or `expires_at`.\nIn order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.\nFor example, if you want invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.\nIf you don't use `+` or `-`, then `+` is implied.\nDefaults to `-created_at`.",
      "paginated": "Whether to paginate the results.\nIf true, the results will be paginated.\nIf false, the results will not be paginated.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "CreateInvitation": {
    "accessPath": [
      "createInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email_address",
      "public_metadata",
      "redirect_url",
      "notify",
      "ignore_existing",
      "expires_in_days",
      "template_slug"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an invitation"
  },
  "CreateBulkInvitations": {
    "accessPath": [
      "createBulkInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/invitations/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create multiple invitations"
  },
  "DeleteInvitation": {
    "accessPath": [
      "deleteInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/invitations/{invitation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invitation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an invitation",
    "parameterDescriptions": {
      "invitation_id": "The ID of the invitation to delete"
    }
  },
  "RevokeInvitation": {
    "accessPath": [
      "revokeInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/invitations/{invitation_id}/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invitation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revokes an invitation",
    "parameterDescriptions": {
      "invitation_id": "The ID of the invitation to be revoked"
    }
  },
  "ListInstanceOrganizationInvitations": {
    "accessPath": [
      "listInstanceOrganizationInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organization_invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order_by",
      "status",
      "query",
      "limit",
      "offset"
    ],
    "description": "Get a list of organization invitations for the current instance",
    "parameterDescriptions": {
      "order_by": "Allows to return organization invitations in a particular order.\nAt the moment, you can order the returned organization invitations either by their `created_at` or `email_address`.\nIn order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.\nFor example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.\nIf you don't use `+` or `-`, then `+` is implied.\nDefaults to `-created_at`.",
      "status": "Filter organization invitations based on their status",
      "query": "Filter organization invitations based on their `email_address`",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "ListAllowlistIdentifiers": {
    "accessPath": [
      "listAllowlistIdentifiers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/allowlist_identifiers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "paginated",
      "limit",
      "offset"
    ],
    "description": "List all identifiers on the allow-list",
    "parameterDescriptions": {
      "paginated": "Whether to paginate the results.\nIf true, the results will be paginated.\nIf false, the results will not be paginated.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "CreateAllowlistIdentifier": {
    "accessPath": [
      "createAllowlistIdentifier"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "identifier",
      "notify"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/allowlist_identifiers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add identifier to the allow-list"
  },
  "DeleteAllowlistIdentifier": {
    "accessPath": [
      "deleteAllowlistIdentifier"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/allowlist_identifiers/{identifier_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete identifier from allow-list",
    "parameterDescriptions": {
      "identifier_id": "The ID of the identifier to delete from the allow-list"
    }
  },
  "ListBlocklistIdentifiers": {
    "accessPath": [
      "listBlocklistIdentifiers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/blocklist_identifiers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all identifiers on the block-list"
  },
  "CreateBlocklistIdentifier": {
    "accessPath": [
      "createBlocklistIdentifier"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "identifier"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/blocklist_identifiers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add identifier to the block-list"
  },
  "DeleteBlocklistIdentifier": {
    "accessPath": [
      "deleteBlocklistIdentifier"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/blocklist_identifiers/{identifier_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "identifier_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete identifier from block-list",
    "parameterDescriptions": {
      "identifier_id": "The ID of the identifier to delete from the block-list"
    }
  },
  "CreateSvixApp": {
    "accessPath": [
      "createSvixApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks/svix",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Svix app"
  },
  "DeleteSvixApp": {
    "accessPath": [
      "deleteSvixApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/webhooks/svix",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Svix app"
  },
  "GenerateSvixAuthURL": {
    "accessPath": [
      "generateSvixAuthUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks/svix_url",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Svix Dashboard URL"
  },
  "ListOrganizations": {
    "accessPath": [
      "listOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_members_count",
      "include_missing_member_with_elevated_permissions",
      "query",
      "user_id",
      "organization_id",
      "order_by",
      "metadata",
      "limit",
      "offset",
      "pagination",
      "starting_after"
    ],
    "description": "Get a list of organizations for an instance",
    "parameterDescriptions": {
      "include_members_count": "Flag to denote whether the member counts of each organization should be included in the response or not.",
      "include_missing_member_with_elevated_permissions": "Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization.",
      "query": "Returns organizations with ID, name, or slug that match the given query.\nUses exact match for organization ID and partial match for name and slug.",
      "user_id": "Returns organizations that include any of the specified user IDs as members. Any user IDs not found are ignored.\nFor each user ID, the `+` and `-` can be prepended to the ID, which denote whether the\nrespective organization should be included or excluded from the result set.",
      "organization_id": "Returns organizations with the organization IDs specified. Any organization IDs not found are ignored.\nFor each organization ID, the `+` and `-` can be prepended to the ID, which denote whether the\nrespective organization should be included or excluded from the result set. Accepts up to 100 organization IDs.\nExample: ?organization_id=+org_1&organization_id=-org_2",
      "order_by": "Allows to return organizations in a particular order.\nAt the moment, you can order the returned organizations either by their `name`, `created_at` or `members_count`.\nIn order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.\nFor example, if you want organizations to be returned in descending order according to their `created_at` property, you can use `-created_at`.\nIf you don't use `+` or `-`, then `+` is implied.\nDefaults to `-created_at`.\nOnly the `created_at` orderings can be combined with `pagination=cursor`; see that parameter.",
      "metadata": "Returns organizations matching every one of the given metadata filters. Repeat it once per filter; each\nvalue is a JSON object with these fields:\n\n- `scope` (required): `public` or `private`, the metadata to match against.\n- `key` (required): a case-sensitive, dot-separated path into the metadata, e.g. `billing.tier`. Escape a\n  literal dot in a key as `\\.` and a backslash as `\\\\`.\n- `match` (required): `exists` matches organizations holding the key. `equals` matches a scalar value or\n  an array element, case-sensitively; `\"250\"` and `\"true\"` also match the JSON number and boolean.\n- `value`: required for `equals`; not allowed for `exists`.\n- `negate`: `true` inverts the filter. With `exists` it returns the organizations that do not hold the\n  key. With `equals` it returns the organizations that hold the key with a different value.\n\nOther fields are rejected.\n\nWith `metadata`, the response has no `total_count`, `offset` plus `limit` cannot exceed 1000, and\n`starting_after` requires `pagination=cursor`.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`.",
      "pagination": "`cursor` pages by cursor, with any filter, including `metadata`. The response then has no\n`total_count`: `data` holds the organizations, and `cursor` is\n`{\"starting_after\": <string or null>, \"ending_before\": null, \"has_next_page\": <boolean>}`.\nPass its `starting_after` back as `starting_after` for the next page, keeping every other parameter\nidentical, and stop when `has_next_page` is `false`. Only forward paging is supported.\n\n**Requires ordering by `created_at`**: `order_by` omitted, or set to `created_at`, `+created_at` or\n`-created_at`. Any other `order_by` value is rejected with a 422, as is a non-zero `offset`.\n\n`offset` pages by offset, the default, and does not accept `starting_after`.",
      "starting_after": "With `pagination=cursor`, the `cursor.starting_after` of the previous response: the `id` of the last\norganization on the previous page. Returns the organizations that follow it. An `id` that is not an\norganization of this instance is rejected with a 422."
    }
  },
  "CreateOrganization": {
    "accessPath": [
      "createOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "created_by",
      "private_metadata",
      "public_metadata",
      "slug",
      "max_allowed_memberships",
      "created_at",
      "role_set_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an organization"
  },
  "GetOrganization": {
    "accessPath": [
      "getOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_members_count",
      "include_missing_member_with_elevated_permissions"
    ],
    "description": "Retrieve an organization by ID or slug",
    "parameterDescriptions": {
      "organization_id": "The ID or slug of the organization",
      "include_members_count": "Flag to denote whether or not the organization's members count should be included in the response.",
      "include_missing_member_with_elevated_permissions": "Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization."
    }
  },
  "UpdateOrganization": {
    "accessPath": [
      "updateOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata",
      "name",
      "slug",
      "max_allowed_memberships",
      "admin_delete_enabled",
      "self_serve_sso_enabled",
      "self_serve_directory_sync_enabled",
      "created_at",
      "role_set_key",
      "reassignment_mappings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to update"
    }
  },
  "DeleteOrganization": {
    "accessPath": [
      "deleteOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organization_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to delete"
    }
  },
  "ReplaceOrganizationMetadata": {
    "accessPath": [
      "replaceOrganizationMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/organizations/{organization_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace metadata for an organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization whose metadata will be replaced"
    }
  },
  "MergeOrganizationMetadata": {
    "accessPath": [
      "mergeOrganizationMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organization_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge and update metadata for an organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization for which metadata will be merged or updated"
    }
  },
  "UploadOrganizationLogo": {
    "accessPath": [
      "uploadOrganizationLogo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "uploader_user_id",
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/organizations/{organization_id}/logo",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a logo for the organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization for which to upload a logo"
    }
  },
  "DeleteOrganizationLogo": {
    "accessPath": [
      "deleteOrganizationLogo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organization_id}/logo",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete the organization's logo.",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization for which the logo will be deleted."
    }
  },
  "GetOrganizationBillingSubscription": {
    "accessPath": [
      "getOrganizationBillingSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/billing/subscription",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an organization's billing subscription",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization whose subscription to retrieve"
    }
  },
  "GetOrganizationBillingCreditBalance": {
    "accessPath": [
      "getOrganizationBillingCreditBalance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/billing/credits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an organization's credit balance",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization whose credit balance to retrieve"
    }
  },
  "AdjustOrganizationBillingCreditBalance": {
    "accessPath": [
      "adjustOrganizationBillingCreditBalance"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "amount",
      "action",
      "currency",
      "idempotency_key",
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/billing/credits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Adjust an organization's credit balance",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization whose credit balance to adjust"
    }
  },
  "ListOrganizationInvitations": {
    "accessPath": [
      "listOrganizationInvitations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "email_address",
      "order_by",
      "limit",
      "offset"
    ],
    "description": "Get a list of organization invitations",
    "parameterDescriptions": {
      "organization_id": "The organization ID.",
      "status": "Filter organization invitations based on their status",
      "email_address": "Returns organization invitations inviting the specified email address.",
      "order_by": "Allows to return organization invitations in a particular order.\nYou can order the returned organization invitations either by their `created_at` or `email_address`.\nIn order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.\nFor example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.\nIf you don't use `+` or `-`, then `+` is implied.\nDefaults to `-created_at`.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "CreateOrganizationInvitation": {
    "accessPath": [
      "createOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email_address",
      "inviter_user_id",
      "role",
      "public_metadata",
      "private_metadata",
      "redirect_url",
      "expires_in_days",
      "notify"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/invitations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create and send an organization invitation",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization for which to send the invitation"
    }
  },
  "CreateOrganizationInvitationBulk": {
    "accessPath": [
      "createOrganizationInvitationBulk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/invitations/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create and send organization invitations",
    "parameterDescriptions": {
      "organization_id": "The organization ID."
    }
  },
  "GetOrganizationInvitation": {
    "accessPath": [
      "getOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/invitations/{invitation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "invitation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an organization invitation by ID",
    "parameterDescriptions": {
      "organization_id": "The organization ID.",
      "invitation_id": "The organization invitation ID."
    }
  },
  "RevokeOrganizationInvitation": {
    "accessPath": [
      "revokeOrganizationInvitation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "requesting_user_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/invitations/{invitation_id}/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "invitation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke a pending organization invitation",
    "parameterDescriptions": {
      "organization_id": "The organization ID.",
      "invitation_id": "The organization invitation ID."
    }
  },
  "ListOrganizationMemberships": {
    "accessPath": [
      "listOrganizationMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order_by",
      "user_id",
      "email_address",
      "phone_number",
      "username",
      "web3_wallet",
      "role",
      "query",
      "email_address_query",
      "phone_number_query",
      "username_query",
      "name_query",
      "last_active_at_before",
      "last_active_at_after",
      "created_at_before",
      "created_at_after",
      "limit",
      "offset"
    ],
    "description": "Get a list of all members of an organization",
    "parameterDescriptions": {
      "organization_id": "The organization ID.",
      "order_by": "Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username.\nBy prepending one of those values with + or -, we can choose to sort in ascending (ASC) or descending (DESC) order.\"",
      "user_id": "Returns users with the user IDs specified. For each user ID, the `+` and `-` can be\nprepended to the ID, which denote whether the respective user ID should be included or\nexcluded from the result set. Accepts up to 100 user IDs. Any user IDs not found are ignored.",
      "email_address": "Returns users with the specified email addresses. Accepts up to 100 email addresses. Any email addresses not found are ignored.",
      "phone_number": "Returns users with the specified phone numbers. Accepts up to 100 phone numbers. Any phone numbers not found are ignored.",
      "username": "Returns users with the specified usernames.\nAccepts up to 100 usernames.\nAny usernames not found are ignored.",
      "web3_wallet": "Returns users with the specified web3 wallet addresses.\nAccepts up to 100 web3 wallet addresses.\nAny web3 wallet addresses not found are ignored.",
      "role": "Returns users with the specified roles. Accepts up to 100 roles. Any roles not found are ignored.",
      "query": "Returns users that match the given query.\nFor possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.\nThe query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.",
      "email_address_query": "Returns users with emails that match the given query, via case-insensitive partial match.\nFor example, `email_address_query=ello` will match a user with the email `HELLO@example.com`.",
      "phone_number_query": "Returns users with phone numbers that match the given query, via case-insensitive partial match.\nFor example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`.",
      "username_query": "Returns users with usernames that match the given query, via case-insensitive partial match.\nFor example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`.",
      "name_query": "Returns users with names that match the given query, via case-insensitive partial match.",
      "last_active_at_before": "Returns users whose last session activity was before the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.",
      "last_active_at_after": "Returns users whose last session activity was after the given date (with millisecond precision).\nExample: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.",
      "created_at_before": "Returns users who have been created before the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created before 2024-10-29.",
      "created_at_after": "Returns users who have been created after the given date (with millisecond precision).\nExample: use 1730160000000 to retrieve users who have been created after 2024-10-29.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "CreateOrganizationMembership": {
    "accessPath": [
      "createOrganizationMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "role",
      "public_metadata",
      "private_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new organization membership",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization where the new membership will be created"
    }
  },
  "UpdateOrganizationMembership": {
    "accessPath": [
      "updateOrganizationMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organization_id}/memberships/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an organization membership",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which this membership belongs",
      "user_id": "The ID of the user to which this membership belongs"
    }
  },
  "DeleteOrganizationMembership": {
    "accessPath": [
      "deleteOrganizationMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organization_id}/memberships/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a member from an organization",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which this membership belongs",
      "user_id": "The ID of the user to which this membership belongs"
    }
  },
  "UpdateOrganizationMembershipMetadata": {
    "accessPath": [
      "updateOrganizationMembershipMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "public_metadata",
      "private_metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organization_id}/memberships/{user_id}/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge and update organization membership metadata",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which this membership belongs",
      "user_id": "The ID of the user to which this membership belongs"
    }
  },
  "ListOrganizationDomains": {
    "accessPath": [
      "listOrganizationDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{organization_id}/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "verified",
      "enrollment_mode",
      "limit",
      "offset"
    ],
    "description": "Get a list of all domains of an organization.",
    "parameterDescriptions": {
      "organization_id": "The organization ID.",
      "verified": "Filter domains by their verification status. `true` or `false`",
      "enrollment_mode": "Filter domains by their enrollment mode. Accepts `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`.\nPrefix a value with `-` to exclude it instead (e.g. `-enterprise_sso`). Include and exclude filters can be combined and compose as AND.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  },
  "CreateOrganizationDomain": {
    "accessPath": [
      "createOrganizationDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "enrollment_mode",
      "verified"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new organization domain.",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization where the new domain will be created."
    }
  },
  "UpdateOrganizationDomain": {
    "accessPath": [
      "updateOrganizationDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enrollment_mode",
      "verified"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{organization_id}/domains/{domain_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an organization domain.",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which the domain belongs",
      "domain_id": "The ID of the domain"
    }
  },
  "DeleteOrganizationDomain": {
    "accessPath": [
      "deleteOrganizationDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/organizations/{organization_id}/domains/{domain_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a domain from an organization.",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which the domain belongs",
      "domain_id": "The ID of the domain"
    }
  },
  "VerifyOrganizationDomainOwnership": {
    "accessPath": [
      "verifyOrganizationDomainOwnership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/{organization_id}/domains/{domain_id}/verify_ownership",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id",
      "domain_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark an organization domain's ownership as verified",
    "parameterDescriptions": {
      "organization_id": "The ID of the organization to which the domain belongs",
      "domain_id": "The ID of the domain"
    }
  },
  "InstanceGetOrganizationMemberships": {
    "accessPath": [
      "instanceGetOrganizationMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organization_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order_by",
      "limit",
      "offset"
    ],
    "description": "Get a list of all organization memberships within an instance.",
    "parameterDescriptions": {
      "order_by": "Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username.\nBy prepending one of those values with + or -,\nwe can choose to sort in ascending (ASC) or descending (DESC) order.",
      "limit": "Applies a limit to the number of results returned.\nCan be used for paginating the results together with `offset`.",
      "offset": "Skip the first `offset` results when paginating.\nNeeds to be an integer greater or equal to zero.\nTo be used in conjunction with `limit`."
    }
  }
} satisfies ToolRuntimeMetadataMap;
