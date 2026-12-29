export type Status = {
  id: { workspace_id: string; object_id: string; attribute_id: string; status_id: string };
  /** The title of the status */
  title: string;
  /** Whether or not to archive the status. See our [archiving guide](/docs/archiving-vs-deleting) for more information on archiving. */
  is_archived: boolean;
  /** Whether arriving at this status triggers a celebration effect in the UI */
  celebration_enabled: boolean;
  /** Target time for a record to spend in given status expressed as a ISO-8601 duration string */
  target_time_in_status: string | null;
};

export type SelectOption = {
  id: { workspace_id: string; object_id: string; attribute_id: string; option_id: string };
  /** The title of the select option */
  title: string;
  /** Whether or not to archive the select option. See our [archiving guide](/docs/archiving-vs-deleting) for more information on archiving. */
  is_archived: boolean;
};

/** A union of possible value types, as required in request bodies. */
export type InputValue = { referenced_actor_type: "workspace-member"; referenced_actor_id: string } | { workspace_member_email_address: string } | { value: boolean } | { currency_value: number } | { value: string } | { domain?: string } | { email_address?: string } | { target_object: string; target_record_id: string } | { target_object: string; "[slug_or_id_of_matching_attribute]": ({ domain?: string } | { email_address?: string } | { value?: number } | { original_phone_number?: string; country_code?: "AF" | "AX" | "AL" | "DZ" | "AS" | "AD" | "AO" | "AI" | "AQ" | "AG" | "AR" | "AM" | "AW" | "AU" | "AT" | "AZ" | "BS" | "BH" | "BD" | "BB" | "BY" | "BE" | "BZ" | "BJ" | "BM" | "BT" | "BO" | "BA" | "BW" | "BV" | "BR" | "IO" | "BN" | "BG" | "BF" | "BI" | "KH" | "CM" | "CA" | "CV" | "KY" | "CF" | "TD" | "CL" | "CN" | "CX" | "CC" | "CO" | "KM" | "CG" | "CD" | "CK" | "CR" | "CI" | "HR" | "CU" | "CW" | "CY" | "CZ" | "DK" | "DJ" | "DM" | "DO" | "EC" | "EG" | "SV" | "GQ" | "ER" | "EE" | "ET" | "FK" | "FO" | "FJ" | "FI" | "FR" | "GF" | "PF" | "TF" | "GA" | "GM" | "GE" | "DE" | "GH" | "GI" | "GR" | "GL" | "GD" | "GP" | "GU" | "GT" | "GG" | "GN" | "GW" | "GY" | "HT" | "HM" | "VA" | "HN" | "HK" | "HU" | "IS" | "IN" | "ID" | "IR" | "IQ" | "IE" | "IM" | "IL" | "IT" | "JM" | "JP" | "JE" | "JO" | "KZ" | "KE" | "KI" | "KR" | "KW" | "KG" | "LA" | "LV" | "LB" | "LS" | "LR" | "LY" | "LI" | "LT" | "LU" | "MO" | "MK" | "MG" | "MW" | "MY" | "MV" | "ML" | "MT" | "MH" | "MQ" | "MR" | "MU" | "YT" | "MX" | "FM" | "MD" | "MC" | "MN" | "ME" | "MS" | "MA" | "MZ" | "MM" | "NA" | "NR" | "NP" | "NL" | "AN" | "NC" | "NZ" | "NI" | "NE" | "NG" | "NU" | "NF" | "MP" | "NO" | "OM" | "PK" | "PW" | "PS" | "PA" | "PG" | "PY" | "PE" | "PH" | "PN" | "PL" | "PT" | "PR" | "QA" | "RE" | "RO" | "RU" | "RW" | "BL" | "SH" | "KN" | "LC" | "MF" | "PM" | "VC" | "WS" | "SM" | "ST" | "SA" | "SN" | "SS" | "RS" | "SC" | "SL" | "SG" | "SK" | "SI" | "SB" | "SO" | "ZA" | "GS" | "ES" | "LK" | "SD" | "SR" | "SJ" | "SZ" | "SE" | "CH" | "SY" | "TW" | "TJ" | "TZ" | "TH" | "TL" | "TG" | "TK" | "TO" | "TT" | "TN" | "TR" | "TM" | "TC" | "TV" | "UG" | "UA" | "AE" | "GB" | "US" | "UM" | "UY" | "UZ" | "VU" | "VE" | "VN" | "VG" | "VI" | "WF" | "EH" | "YE" | "ZM" | "ZW" | "BQ" | "KP" | "SX" | "XK" | "AC" } | { value?: string })[] } | { interaction_type: "activity" | "email" | "meeting" | "calendar-event"; interacted_at: string; owner_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null } } | { line_1: string | null; line_2: string | null; line_3: string | null; line_4: string | null; locality: string | null; region: string | null; postcode: string | null; country_code: "AF" | "AX" | "AL" | "DZ" | "AS" | "AD" | "AO" | "AI" | "AQ" | "AG" | "AR" | "AM" | "AW" | "AU" | "AT" | "AZ" | "BS" | "BH" | "BD" | "BB" | "BY" | "BE" | "BZ" | "BJ" | "BM" | "BT" | "BO" | "BA" | "BW" | "BV" | "BR" | "IO" | "BN" | "BG" | "BF" | "BI" | "KH" | "CM" | "CA" | "CV" | "KY" | "CF" | "TD" | "CL" | "CN" | "CX" | "CC" | "CO" | "KM" | "CG" | "CD" | "CK" | "CR" | "CI" | "HR" | "CU" | "CW" | "CY" | "CZ" | "DK" | "DJ" | "DM" | "DO" | "EC" | "EG" | "SV" | "GQ" | "ER" | "EE" | "ET" | "FK" | "FO" | "FJ" | "FI" | "FR" | "GF" | "PF" | "TF" | "GA" | "GM" | "GE" | "DE" | "GH" | "GI" | "GR" | "GL" | "GD" | "GP" | "GU" | "GT" | "GG" | "GN" | "GW" | "GY" | "HT" | "HM" | "VA" | "HN" | "HK" | "HU" | "IS" | "IN" | "ID" | "IR" | "IQ" | "IE" | "IM" | "IL" | "IT" | "JM" | "JP" | "JE" | "JO" | "KZ" | "KE" | "KI" | "KR" | "KW" | "KG" | "LA" | "LV" | "LB" | "LS" | "LR" | "LY" | "LI" | "LT" | "LU" | "MO" | "MK" | "MG" | "MW" | "MY" | "MV" | "ML" | "MT" | "MH" | "MQ" | "MR" | "MU" | "YT" | "MX" | "FM" | "MD" | "MC" | "MN" | "ME" | "MS" | "MA" | "MZ" | "MM" | "NA" | "NR" | "NP" | "NL" | "AN" | "NC" | "NZ" | "NI" | "NE" | "NG" | "NU" | "NF" | "MP" | "NO" | "OM" | "PK" | "PW" | "PS" | "PA" | "PG" | "PY" | "PE" | "PH" | "PN" | "PL" | "PT" | "PR" | "QA" | "RE" | "RO" | "RU" | "RW" | "BL" | "SH" | "KN" | "LC" | "MF" | "PM" | "VC" | "WS" | "SM" | "ST" | "SA" | "SN" | "SS" | "RS" | "SC" | "SL" | "SG" | "SK" | "SI" | "SB" | "SO" | "ZA" | "GS" | "ES" | "LK" | "SD" | "SR" | "SJ" | "SZ" | "SE" | "CH" | "SY" | "TW" | "TJ" | "TZ" | "TH" | "TL" | "TG" | "TK" | "TO" | "TT" | "TN" | "TR" | "TM" | "TC" | "TV" | "UG" | "UA" | "AE" | "GB" | "US" | "UM" | "UY" | "UZ" | "VU" | "VE" | "VN" | "VG" | "VI" | "WF" | "EH" | "YE" | "ZM" | "ZW" | "BQ" | "KP" | "SX" | "XK" | "AC"; latitude: string | null; longitude: string | null } | { value: number } | { first_name?: string; last_name?: string; full_name?: string } | { original_phone_number: string; country_code?: "AF" | "AX" | "AL" | "DZ" | "AS" | "AD" | "AO" | "AI" | "AQ" | "AG" | "AR" | "AM" | "AW" | "AU" | "AT" | "AZ" | "BS" | "BH" | "BD" | "BB" | "BY" | "BE" | "BZ" | "BJ" | "BM" | "BT" | "BO" | "BA" | "BW" | "BV" | "BR" | "IO" | "BN" | "BG" | "BF" | "BI" | "KH" | "CM" | "CA" | "CV" | "KY" | "CF" | "TD" | "CL" | "CN" | "CX" | "CC" | "CO" | "KM" | "CG" | "CD" | "CK" | "CR" | "CI" | "HR" | "CU" | "CW" | "CY" | "CZ" | "DK" | "DJ" | "DM" | "DO" | "EC" | "EG" | "SV" | "GQ" | "ER" | "EE" | "ET" | "FK" | "FO" | "FJ" | "FI" | "FR" | "GF" | "PF" | "TF" | "GA" | "GM" | "GE" | "DE" | "GH" | "GI" | "GR" | "GL" | "GD" | "GP" | "GU" | "GT" | "GG" | "GN" | "GW" | "GY" | "HT" | "HM" | "VA" | "HN" | "HK" | "HU" | "IS" | "IN" | "ID" | "IR" | "IQ" | "IE" | "IM" | "IL" | "IT" | "JM" | "JP" | "JE" | "JO" | "KZ" | "KE" | "KI" | "KR" | "KW" | "KG" | "LA" | "LV" | "LB" | "LS" | "LR" | "LY" | "LI" | "LT" | "LU" | "MO" | "MK" | "MG" | "MW" | "MY" | "MV" | "ML" | "MT" | "MH" | "MQ" | "MR" | "MU" | "YT" | "MX" | "FM" | "MD" | "MC" | "MN" | "ME" | "MS" | "MA" | "MZ" | "MM" | "NA" | "NR" | "NP" | "NL" | "AN" | "NC" | "NZ" | "NI" | "NE" | "NG" | "NU" | "NF" | "MP" | "NO" | "OM" | "PK" | "PW" | "PS" | "PA" | "PG" | "PY" | "PE" | "PH" | "PN" | "PL" | "PT" | "PR" | "QA" | "RE" | "RO" | "RU" | "RW" | "BL" | "SH" | "KN" | "LC" | "MF" | "PM" | "VC" | "WS" | "SM" | "ST" | "SA" | "SN" | "SS" | "RS" | "SC" | "SL" | "SG" | "SK" | "SI" | "SB" | "SO" | "ZA" | "GS" | "ES" | "LK" | "SD" | "SR" | "SJ" | "SZ" | "SE" | "CH" | "SY" | "TW" | "TJ" | "TZ" | "TH" | "TL" | "TG" | "TK" | "TO" | "TT" | "TN" | "TR" | "TM" | "TC" | "TV" | "UG" | "UA" | "AE" | "GB" | "US" | "UM" | "UY" | "UZ" | "VU" | "VE" | "VN" | "VG" | "VI" | "WF" | "EH" | "YE" | "ZM" | "ZW" | "BQ" | "KP" | "SX" | "XK" | "AC" } | { status: string } | { value: number } | { option: string } | { value: string } | { value: string };

/** A union of possible value types, as returned in response bodies. */
export type OutputValue = { referenced_actor_type: "api-token" | "workspace-member" | "system" | "app"; referenced_actor_id: string | null; attribute_type: "actor-reference" } | { value: boolean; attribute_type: "checkbox" } | { currency_value: number; currency_code?: "ARS" | "AUD" | "BRL" | "BGN" | "CAD" | "CLP" | "CNY" | "COP" | "CZK" | "DKK" | "EGP" | "EUR" | "FJD" | "GHS" | "HKD" | "HUF" | "ISK" | "INR" | "IDR" | "ILS" | "JPY" | "KES" | "KRW" | "MYR" | "MXN" | "MAD" | "NTD" | "NZD" | "NGN" | "NOK" | "OMR" | "XPF" | "PEN" | "PHP" | "PLN" | "GBP" | "QAR" | "RWF" | "SAR" | "SGD" | "ZAR" | "SEK" | "CHF" | "THB" | "TRY" | "AED" | "UYU" | "USD"; attribute_type: "currency" } | { attribute_type: "date"; value: string } | { domain: string; root_domain: string; attribute_type: "domain" } | { original_email_address: string; email_address: string; email_domain: string; email_root_domain: string; email_local_specifier: string; attribute_type: "email-address" } | { target_object: string; target_record_id: string; attribute_type: "record-reference" } | { interaction_type: "activity" | "email" | "meeting" | "calendar-event"; interacted_at: string; owner_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null }; attribute_type: "interaction" } | { line_1: string | null; line_2: string | null; line_3: string | null; line_4: string | null; locality: string | null; region: string | null; postcode: string | null; country_code: "AF" | "AX" | "AL" | "DZ" | "AS" | "AD" | "AO" | "AI" | "AQ" | "AG" | "AR" | "AM" | "AW" | "AU" | "AT" | "AZ" | "BS" | "BH" | "BD" | "BB" | "BY" | "BE" | "BZ" | "BJ" | "BM" | "BT" | "BO" | "BA" | "BW" | "BV" | "BR" | "IO" | "BN" | "BG" | "BF" | "BI" | "KH" | "CM" | "CA" | "CV" | "KY" | "CF" | "TD" | "CL" | "CN" | "CX" | "CC" | "CO" | "KM" | "CG" | "CD" | "CK" | "CR" | "CI" | "HR" | "CU" | "CW" | "CY" | "CZ" | "DK" | "DJ" | "DM" | "DO" | "EC" | "EG" | "SV" | "GQ" | "ER" | "EE" | "ET" | "FK" | "FO" | "FJ" | "FI" | "FR" | "GF" | "PF" | "TF" | "GA" | "GM" | "GE" | "DE" | "GH" | "GI" | "GR" | "GL" | "GD" | "GP" | "GU" | "GT" | "GG" | "GN" | "GW" | "GY" | "HT" | "HM" | "VA" | "HN" | "HK" | "HU" | "IS" | "IN" | "ID" | "IR" | "IQ" | "IE" | "IM" | "IL" | "IT" | "JM" | "JP" | "JE" | "JO" | "KZ" | "KE" | "KI" | "KR" | "KW" | "KG" | "LA" | "LV" | "LB" | "LS" | "LR" | "LY" | "LI" | "LT" | "LU" | "MO" | "MK" | "MG" | "MW" | "MY" | "MV" | "ML" | "MT" | "MH" | "MQ" | "MR" | "MU" | "YT" | "MX" | "FM" | "MD" | "MC" | "MN" | "ME" | "MS" | "MA" | "MZ" | "MM" | "NA" | "NR" | "NP" | "NL" | "AN" | "NC" | "NZ" | "NI" | "NE" | "NG" | "NU" | "NF" | "MP" | "NO" | "OM" | "PK" | "PW" | "PS" | "PA" | "PG" | "PY" | "PE" | "PH" | "PN" | "PL" | "PT" | "PR" | "QA" | "RE" | "RO" | "RU" | "RW" | "BL" | "SH" | "KN" | "LC" | "MF" | "PM" | "VC" | "WS" | "SM" | "ST" | "SA" | "SN" | "SS" | "RS" | "SC" | "SL" | "SG" | "SK" | "SI" | "SB" | "SO" | "ZA" | "GS" | "ES" | "LK" | "SD" | "SR" | "SJ" | "SZ" | "SE" | "CH" | "SY" | "TW" | "TJ" | "TZ" | "TH" | "TL" | "TG" | "TK" | "TO" | "TT" | "TN" | "TR" | "TM" | "TC" | "TV" | "UG" | "UA" | "AE" | "GB" | "US" | "UM" | "UY" | "UZ" | "VU" | "VE" | "VN" | "VG" | "VI" | "WF" | "EH" | "YE" | "ZM" | "ZW" | "BQ" | "KP" | "SX" | "XK" | "AC"; latitude: string | null; longitude: string | null; attribute_type: "location" } | { value: number; attribute_type: "number" } | { first_name: string; last_name: string; full_name: string; attribute_type: "personal-name" } | { original_phone_number: string; country_code: "AF" | "AX" | "AL" | "DZ" | "AS" | "AD" | "AO" | "AI" | "AQ" | "AG" | "AR" | "AM" | "AW" | "AU" | "AT" | "AZ" | "BS" | "BH" | "BD" | "BB" | "BY" | "BE" | "BZ" | "BJ" | "BM" | "BT" | "BO" | "BA" | "BW" | "BV" | "BR" | "IO" | "BN" | "BG" | "BF" | "BI" | "KH" | "CM" | "CA" | "CV" | "KY" | "CF" | "TD" | "CL" | "CN" | "CX" | "CC" | "CO" | "KM" | "CG" | "CD" | "CK" | "CR" | "CI" | "HR" | "CU" | "CW" | "CY" | "CZ" | "DK" | "DJ" | "DM" | "DO" | "EC" | "EG" | "SV" | "GQ" | "ER" | "EE" | "ET" | "FK" | "FO" | "FJ" | "FI" | "FR" | "GF" | "PF" | "TF" | "GA" | "GM" | "GE" | "DE" | "GH" | "GI" | "GR" | "GL" | "GD" | "GP" | "GU" | "GT" | "GG" | "GN" | "GW" | "GY" | "HT" | "HM" | "VA" | "HN" | "HK" | "HU" | "IS" | "IN" | "ID" | "IR" | "IQ" | "IE" | "IM" | "IL" | "IT" | "JM" | "JP" | "JE" | "JO" | "KZ" | "KE" | "KI" | "KR" | "KW" | "KG" | "LA" | "LV" | "LB" | "LS" | "LR" | "LY" | "LI" | "LT" | "LU" | "MO" | "MK" | "MG" | "MW" | "MY" | "MV" | "ML" | "MT" | "MH" | "MQ" | "MR" | "MU" | "YT" | "MX" | "FM" | "MD" | "MC" | "MN" | "ME" | "MS" | "MA" | "MZ" | "MM" | "NA" | "NR" | "NP" | "NL" | "AN" | "NC" | "NZ" | "NI" | "NE" | "NG" | "NU" | "NF" | "MP" | "NO" | "OM" | "PK" | "PW" | "PS" | "PA" | "PG" | "PY" | "PE" | "PH" | "PN" | "PL" | "PT" | "PR" | "QA" | "RE" | "RO" | "RU" | "RW" | "BL" | "SH" | "KN" | "LC" | "MF" | "PM" | "VC" | "WS" | "SM" | "ST" | "SA" | "SN" | "SS" | "RS" | "SC" | "SL" | "SG" | "SK" | "SI" | "SB" | "SO" | "ZA" | "GS" | "ES" | "LK" | "SD" | "SR" | "SJ" | "SZ" | "SE" | "CH" | "SY" | "TW" | "TJ" | "TZ" | "TH" | "TL" | "TG" | "TK" | "TO" | "TT" | "TN" | "TR" | "TM" | "TC" | "TV" | "UG" | "UA" | "AE" | "GB" | "US" | "UM" | "UY" | "UZ" | "VU" | "VE" | "VN" | "VG" | "VI" | "WF" | "EH" | "YE" | "ZM" | "ZW" | "BQ" | "KP" | "SX" | "XK" | "AC"; phone_number: string; attribute_type: "phone-number" } | { status: string; attribute_type: "status" } | { status: Status; attribute_type: "status" } | { value: number; attribute_type: "rating" } | { option: string; attribute_type: "select" } | { option: SelectOption; attribute_type: "select" } | { value: string; attribute_type: "text" } | { attribute_type: "timestamp"; value: string };

export type Activity = {
  id: { workspace_id: string; activity_id: string };
  /** A unique, human-readable slug to access the activity through URLs and API calls. Formatted in snake case. */
  api_slug: string;
  /** The singular form of the activity's name. */
  singular_noun: string;
  /** The plural form of the activity's name. */
  plural_noun: string;
  /** The schemas this activity directly extends, which supply its inherited attributes. */
  extends: ({ schema_id: string; schema_slug: string })[];
  /** `true` when Attio defines the activity, `false` when it's a custom activity. */
  is_system_activity: boolean;
  /** When the activity was created. */
  created_at: string;
};

export type Attribute = {
  id: { workspace_id: string; object_id: string; attribute_id: string };
  /** A title for the attribute, to be displayed across the app. */
  title: string;
  /** A text description of the attribute. */
  description: string | null;
  /** A unique slug for the attribute for use in API responses and URLs. Formatted in snake case. */
  api_slug: string;
  /** The type of the attribute. */
  type: "text" | "number" | "checkbox" | "currency" | "date" | "timestamp" | "rating" | "status" | "select" | "record-reference" | "actor-reference" | "location" | "domain" | "email-address" | "phone-number" | "interaction" | "personal-name";
  /** `true` if this is an Attio system-defined attribute, `false` if defined by a user or non-Attio system. */
  is_system_attribute: boolean;
  /** Whether or not this attribute can be written to. It is `false` for protected system attributes, which are usually enriched by Attio. It is also `false` for formula attributes, whose values are calculated automatically. */
  is_writable: boolean;
  /** When `is_required` is `true`, new records/entries must have a value for this attribute. If `false`, values may be `null`. This value does not affect existing data and you do not need to backfill `null` values if changing `is_required` from `false` to `true`. */
  is_required: boolean;
  /** Whether or not new values for this attribute must be unique. Uniqueness restrictions are only applied to new data and do not apply retroactively to previously created data. */
  is_unique: boolean;
  /** Whether or not this attribute can have multiple values. Multiselect is only available on some value types. */
  is_multiselect: boolean;
  /** Whether this attribute has a default value enabled. Must be `true` when `is_required` is `true`. */
  is_default_value_enabled: boolean;
  /** Whether this attribute has been archived. Archived attributes are hidden from most UI, but can be restored either over the API or in workspace settings. See the [guide on archiving and deleting](/docs/archiving-vs-deleting)for more information. */
  is_archived: boolean;
  /** The default value for this attribute. Static values are used to directly populate values using their contents. Dynamic values are used to lookup data at the point of creation. For example, you could use a dynamic value to insert a value for the currently logged in user. Which default values are available is dependent on the type of the attribute. */
  default_value: { type: "dynamic"; template: "current-user" | string | string } | { type: "static"; template: (OutputValue)[] } | null;
  /** If this attribute is related to another attribute, this is an object that includes an `id` property that identifies the other attribute. `null` means no relationship exists. See [the help center](https://attio.com/help/reference/managing-your-data/attributes#relationship-attributes) for more details about relationship attributes. */
  relationship: { [key: string]: unknown } | null;
  /** When this attribute was created. */
  created_at: string;
  /** Additional, type-dependent configuration for the attribute. */
  config: { currency: { default_currency_code: "ARS" | "AUD" | "BRL" | "BGN" | "CAD" | "CLP" | "CNY" | "COP" | "CZK" | "DKK" | "EGP" | "EUR" | "FJD" | "GHS" | "HKD" | "HUF" | "ISK" | "INR" | "IDR" | "ILS" | "JPY" | "KES" | "KRW" | "MYR" | "MXN" | "MAD" | "NTD" | "NZD" | "NGN" | "NOK" | "OMR" | "XPF" | "PEN" | "PHP" | "PLN" | "GBP" | "QAR" | "RWF" | "SAR" | "SGD" | "ZAR" | "SEK" | "CHF" | "THB" | "TRY" | "AED" | "UYU" | "USD"; display_type: "code" | "name" | "narrowSymbol" | "symbol" }; record_reference: { allowed_object_ids: unknown[] | null } };
};

export type ListView = {
  id: { workspace_id: string; list_id: string; view_id: string };
  /** The title of the view shown in the Attio app. */
  title: string;
  /** When the view was created. */
  created_at: string;
};

export type List = {
  id: { workspace_id: string; list_id: string };
  /** A human-readable slug for use in URLs and responses. */
  api_slug: string;
  /** The name of the list, as viewed in the UI. */
  name: string;
  /** A UUID or slug to identify the allowed object type for records added to this list. All new Lists are expected to have exactly one parent object. However, some legacy lists may have multiple allowed parents so the return type of this field is an array. */
  parent_object: (string)[];
  /** The level of access granted to all members of the workspace for this list. `null` values represent a private list that only grants access to specific workspace members via the `workspace_member_access` property. */
  workspace_access: "full-access" | "read-and-write" | "read-only";
  /** The level of access granted to specific workspace members for this list. An empty array represents a list that has granted access to no workspace members. */
  workspace_member_access: ({ workspace_member_id: string; level: "full-access" | "read-and-write" | "read-only" })[];
  /** The actor which created this list. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** When the list was created. */
  created_at: string;
};

export type Object = {
  id: { workspace_id: string; object_id: string };
  /** A unique, human-readable slug to access the object through URLs and API calls. Formatted in snake case. */
  api_slug: string | null;
  /** The singular form of the object's name. */
  singular_noun: string | null;
  /** The plural form of the object's name. */
  plural_noun: string | null;
  /** When the object was created. */
  created_at: string;
};

export type ObjectView = {
  id: { workspace_id: string; object_id: string; view_id: string };
  /** The title of the view shown in the Attio app. */
  title: string;
  /** When the view was created. */
  created_at: string;
};

export type ViewObjectAttributeRef = {
  /** A slug or ID of the object that the reference of the previous attribute points to. It is required because a reference can allow several objects. */
  object: string;
  /** A slug or ID of an attribute of this object. */
  attribute: string;
};

/** A slug or ID of an attribute of the view's object, or an array that follows record references. The array starts with a slug or ID of an attribute of the view's object. Each later item is an `{object, attribute}` pair. Use a slug or ID, not an array, for a single attribute. Responses use IDs only. */
export type ViewAttributePath = string | (ViewObjectAttributeRef)[];

/** A condition on one attribute. */
export type ViewFilterCondition = {
  attribute: ViewAttributePath;
  /** The field of the attribute. If omitted, the default field of the attribute type is used. */
  field?: string;
  /** The operator. `in` takes a non-empty array and matches when one `eq` condition with one of its values matches. Responses never contain `in`. */
  op: "eq" | "not_eq" | "lt" | "gt" | "contains" | "not_contains" | "starts_with" | "ends_with" | "empty" | "not_empty" | "entered" | "not_entered" | "in";
  /** The value. Its shape depends on the attribute type, the field and the operator:  | Attribute type | Field | Operators | Value | | --- | --- | --- | --- | | `text` | `value` (default) | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `text` | `value` (default) | `empty`, `not_empty` | No value | | `number` | `value` (default) | `eq`, `not_eq`, `lt`, `gt` | A number | | `number` | `value` (default) | `empty`, `not_empty` | No value | | `rating` | `value` (default) | `eq`, `not_eq`, `lt`, `gt` | A number | | `rating` | `value` (default) | `empty`, `not_empty` | No value | | `checkbox` | `value` (default) | `eq` | `true` or `false` | | `select` | `option` (default) | `eq`, `not_eq`, `lt`, `gt` | A select option ID or title | | `select` | `option` (default) | `empty`, `not_empty` | No value | | `status` | `status` (default) | `eq`, `not_eq` | A status ID or title | | `status` | `status` (default) | `entered`, `not_entered` | `{"status": <status ID or title>}` with exactly one of `after` or `before`, each an ISO 8601 timestamp or `{"relative": <ISO 8601 duration>}` with one unit of years, months, weeks, days, hours, minutes or seconds, e.g. `-PT12H` | | `status` | `status` (default) | `empty`, `not_empty` | No value | | `actor-reference` | `referenced_actor_id` (default) | `eq`, `not_eq` | A workspace member ID, or `{"current_member": true}` | | `actor-reference` | `referenced_actor_id` (default) | `empty`, `not_empty` | No value | | `actor-reference` | `referenced_actor_type` | `eq`, `not_eq` | An actor type, such as `workspace-member` or `api-token` | | `actor-reference` | `referenced_actor_team_id` | `eq`, `not_eq` | A team ID | | `currency` | `currency_value` (default) | `eq`, `not_eq`, `lt`, `gt` | A number | | `currency` | `currency_value` (default) | `empty`, `not_empty` | No value | | `date` | `value` (default) | `eq`, `not_eq` | A date in the format `YYYY-MM-DD` | | `date` | `value` (default) | `lt`, `gt` | A date in the format `YYYY-MM-DD`, or `{"relative": <ISO 8601 duration>}` with one unit of years, months, weeks or days, e.g. `-P30D` | | `date` | `value` (default) | `empty`, `not_empty` | No value | | `timestamp` | `value` (default) | `eq`, `not_eq` | An ISO 8601 timestamp | | `timestamp` | `value` (default) | `lt`, `gt` | An ISO 8601 timestamp, or `{"relative": <ISO 8601 duration>}` with one unit of years, months, weeks, days, hours, minutes or seconds, e.g. `-PT12H` | | `timestamp` | `value` (default) | `empty`, `not_empty` | No value | | `record-reference` | `target_record_id` (default) | `eq`, `not_eq` | `{"target_object": <object slug or ID>, "target_record_id": <record ID>}` | | `record-reference` | `target_object` | `eq`, `not_eq` | An object slug or ID | | `record-reference` | `target_record_id` (default) | `empty`, `not_empty` | No value | | `interaction` | `interacted_at` (default) | `lt`, `gt` | An ISO 8601 timestamp, or `{"relative": <ISO 8601 duration>}` with one unit of years, months, weeks, days, hours, minutes or seconds, e.g. `-PT12H` | | `interaction` | `interacted_at` (default) | `empty`, `not_empty` | No value | | `interaction` | `owner_member_id` | `eq`, `not_eq` | A workspace member ID, or `{"current_member": true}` | | `interaction` | `owner_member_id` | `empty`, `not_empty` | No value | | `interaction` | `referenced_actor_team_id` | `eq`, `not_eq` | A team ID | | `location` | `locality` | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `location` | `locality` | `empty`, `not_empty` | No value | | `location` | `region` | `eq`, `not_eq`, `contains`, `not_contains` | A non-empty string | | `location` | `region` | `empty`, `not_empty` | No value | | `location` | `postcode` | `eq`, `not_eq`, `contains`, `not_contains` | A non-empty string | | `location` | `postcode` | `empty`, `not_empty` | No value | | `location` | `country_code` | `eq`, `not_eq` | An ISO 3166-1 alpha-2 country code | | `location` | `country_code` | `empty`, `not_empty` | No value | | `domain` | `domain` (default) | `eq`, `not_eq` | A domain or URL, e.g. `example.com` | | `domain` | `domain` (default) | `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `domain` | `domain` (default) | `empty`, `not_empty` | No value | | `email-address` | `email_address` (default) | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `email-address` | `email_address` (default) | `empty`, `not_empty` | No value | | `email-address` | `email_domain` | `eq`, `not_eq`, `contains`, `not_contains` | A non-empty string | | `phone-number` | `phone_number` (default) | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `phone-number` | `phone_number` (default) | `empty`, `not_empty` | No value | | `phone-number` | `country_code` | `eq`, `not_eq` | An ISO 3166-1 alpha-2 country code | | `phone-number` | `country_code` | `empty`, `not_empty` | No value | | `personal-name` | `full_name` (default) | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `personal-name` | `full_name` (default) | `empty`, `not_empty` | No value | | `personal-name` | `first_name` | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `personal-name` | `first_name` | `empty`, `not_empty` | No value | | `personal-name` | `last_name` | `eq`, `not_eq`, `contains`, `not_contains`, `starts_with`, `ends_with` | A non-empty string | | `personal-name` | `last_name` | `empty`, `not_empty` | No value | */
  value?: unknown;
};

/** A condition, or a group of filters of which all (`and`) or at least one (`or`) must match. */
export type ViewFilter = ViewFilterCondition | { and: (ViewFilter)[] } | { or: (ViewFilter)[] };

/** A sort on one attribute. */
export type ViewSort = {
  attribute: ViewAttributePath;
  /** The field to sort by. If omitted, the default field of the attribute type is used. A record reference cannot be sorted directly; sort by a path to an attribute of the referenced record.  | Attribute type | Fields | | --- | --- | | `text` | `value` (default) | | `number` | `value` (default) | | `checkbox` | `value` (default) | | `date` | `value` (default) | | `timestamp` | `value` (default) | | `rating` | `value` (default) | | `currency` | `currency_value` (default) | | `select` | `option` (default) | | `status` | `status` (default), `active_from` | | `personal-name` | `full_name` (default), `first_name`, `last_name` | | `location` | `locality`, `region`, `country_code` | | `domain` | `domain` (default) | | `email-address` | `email_address` (default) | | `phone-number` | `phone_number` (default) | | `actor-reference` | `referenced_actor_id` (default) | | `interaction` | `interacted_at` (default), `owner_member_id` | */
  field?: string;
  direction: "asc" | "desc";
};

/** An attribute that the view shows. */
export type ViewAttribute = {
  attribute: ViewAttributePath;
  /** The field of the attribute that the column shows. */
  field?: string;
  /** The column title. If omitted, the column shows the title of the attribute. */
  title?: string;
  /** The calculation that the column footer of a table view shows, on the field that the column shows. Omitted when the column has none. Not allowed on a kanban view, which uses `kanban.aggregation`. In an update, an omitted aggregation keeps the aggregation of a column with the same attribute and field, and `null` removes it. Each field can count and give the percentage of records where it is empty or not empty. `sum`, `mean`, `min` and `max` are only for number, currency and rating attributes. */
  aggregation?: "count_empty" | "count_not_empty" | "percent_empty" | "percent_not_empty" | "sum" | "mean" | "max" | "min";
};

/** The calculation that the footer of each column of the board shows. `null` when the board has none. */
export type ViewKanbanAggregation = {
  attribute: ViewAttributePath;
  /** The field to aggregate. If omitted, the default field of the attribute type is used. Location and interaction attributes need a field. */
  field?: string;
  /** The calculation. Each field can count and give the percentage of records where it is empty or not empty. `sum`, `mean`, `min` and `max` are only for number, currency and rating attributes. */
  type: "count_empty" | "count_not_empty" | "percent_empty" | "percent_not_empty" | "sum" | "mean" | "max" | "min";
};

export type ObjectViewWithDefinition = ObjectView & { type: "table" | "kanban"; filter?: ViewFilter & unknown; sorts: (ViewSort)[]; attributes: (ViewAttribute)[]; kanban?: { status_attribute: ViewAttributePath & string | (ViewObjectAttributeRef)[] | null; show_no_status_column: boolean; attribute_label_display: "icon" | "text"; aggregation: ViewKanbanAggregation & { [key: string]: unknown } | null }; metadata: { [key: string]: { kind: "attribute" | "object" | "option" | "status" | "team"; title: string; api_slug: string | null } | undefined } };

export type ListViewWithDefinition = ListView & { type: "table" | "kanban"; filter?: ViewFilter & unknown; sorts: (ViewSort)[]; attributes: (ViewAttribute)[]; kanban?: { status_attribute: ViewAttributePath & string | (ViewObjectAttributeRef)[] | null; show_no_status_column: boolean; attribute_label_display: "icon" | "text"; aggregation: ViewKanbanAggregation & { [key: string]: unknown } | null }; metadata: { [key: string]: { kind: "attribute" | "object" | "option" | "status" | "team"; title: string; api_slug: string | null } | undefined } };

export type WorkspaceMember = {
  id: { workspace_id: string; workspace_member_id: string };
  /** The first name of the user. */
  first_name: string;
  /** The last name of the user. */
  last_name: string;
  /** A URL to the user's avatar image. */
  avatar_url: string | null;
  /** The user's email address. */
  email_address: string;
  /** When the workspace member was created. */
  created_at: string;
  /** Whether the workspace member is suspended or not and what level of privileges they have inside the workspace. We do not delete workspace members so that you can successfully attribute past actions to suspended workspace members. */
  access_level: "admin" | "member" | "suspended";
};

export type Comment = {
  id: { workspace_id: string; comment_id: string };
  /** The ID of the thread the comment belongs to. */
  thread_id: string;
  /** A plaintext representation of the content of the comment. References to workspace members are cast into email addresses, all other stylistic elements are removed. */
  content_plaintext: string;
  /** The entry the comment belongs to, `null` for comments on records. */
  entry: { [key: string]: unknown } | null;
  /** The record the comment belongs to. */
  record: { record_id: string; object_id: string };
  /** Whether the comment is resolved. */
  resolved_at: string | null;
  /** The actor that resolved this comment. */
  resolved_by: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** When the note was created. */
  created_at: string;
  /** Who wrote this comment. Note that the API provides the ability for API tokens to write comments on behalf of other actors. */
  author: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
};

export type Email = {
  id: { workspace_id: string; mailbox_id: string; email_id: string };
  /** Timestamp representing when the email was sent, taken from the email's own headers rather than from when Attio imported it. */
  sent_at: string;
  /** Whether the email was sent from your workspace or received by it. */
  direction: "inbound" | "outbound";
  /** The subject line of the email. This is `null` when the email has no subject or is from a mailbox shared as metadata only. */
  subject_line: string | null;
  /** The participants on the email. Note that `bcc` participants are realistically only present on outbound email: inbound messages do not disclose the other recipients' blind copies, so an absent `bcc` participant is not evidence that there was none. */
  participants: ({ role: "from" | "reply-to" | "to" | "cc" | "bcc"; email_address: string; email_domain: string; name: string | null })[];
  /** The person and company records whose email addresses or domains match this email's participants. Unlike meetings, this link is derived when you make the request rather than stored, so it reflects your records as they are now: creating a person record today will make older emails start reporting it. */
  linked_records: ({ object_slug: string; object_id: string; record_id: string })[];
};

export type File = {
  id: { workspace_id: string; file_id: string };
  /** The ID of the object the record belongs to. */
  object_id: string;
  /** The slug of the object the record belongs to. */
  object_slug: string;
  /** The ID of the record the file is linked to. */
  record_id: string;
  /** The storage provider for this file entry. */
  storage_provider: "attio" | "dropbox" | "box" | "google-drive" | "microsoft-onedrive";
  /** The actor that created this file entry. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** Timestamp representing when the file entry was created. */
  created_at: string;
  /** The type of file entry. */
  file_type: "file";
  /** The name of the file. */
  name: string;
  /** The content type of the file. */
  content_type: string | null;
  /** The size of the file in bytes. */
  content_size: number | null;
  /** The ID of the parent folder, or null if this is a top-level file. */
  parent_folder_id: string | null;
};

export type Folder = {
  id: { workspace_id: string; file_id: string };
  /** The ID of the object the record belongs to. */
  object_id: string;
  /** The slug of the object the record belongs to. */
  object_slug: string;
  /** The ID of the record the file is linked to. */
  record_id: string;
  /** The storage provider for this file entry. */
  storage_provider: "attio" | "dropbox" | "box" | "google-drive" | "microsoft-onedrive";
  /** The actor that created this file entry. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** Timestamp representing when the file entry was created. */
  created_at: string;
  /** The type of file entry. */
  file_type: "folder";
  /** The name of the folder. */
  name: string;
  /** The ID of the parent folder, or null if this is a top-level folder. */
  parent_folder_id: string | null;
};

export type ConnectedFile = {
  id: { workspace_id: string; file_id: string };
  /** The ID of the object the record belongs to. */
  object_id: string;
  /** The slug of the object the record belongs to. */
  object_slug: string;
  /** The ID of the record the file is linked to. */
  record_id: string;
  /** The storage provider for this file entry. */
  storage_provider: "attio" | "dropbox" | "box" | "google-drive" | "microsoft-onedrive";
  /** The actor that created this file entry. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** Timestamp representing when the file entry was created. */
  created_at: string;
  /** The type of file entry. */
  file_type: "connected-file";
  /** The file ID in the external storage provider. */
  external_provider_file_id: string;
  /** Microsoft drive ID. This field is only populated for `microsoft-onedrive` entries. */
  microsoft_drive_id: string | null;
};

export type ConnectedFolder = {
  id: { workspace_id: string; file_id: string };
  /** The ID of the object the record belongs to. */
  object_id: string;
  /** The slug of the object the record belongs to. */
  object_slug: string;
  /** The ID of the record the file is linked to. */
  record_id: string;
  /** The storage provider for this file entry. */
  storage_provider: "attio" | "dropbox" | "box" | "google-drive" | "microsoft-onedrive";
  /** The actor that created this file entry. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** Timestamp representing when the file entry was created. */
  created_at: string;
  /** The type of file entry. */
  file_type: "connected-folder";
  /** The file ID in the external storage provider. */
  external_provider_file_id: string;
  /** Microsoft drive ID. This field is only populated for `microsoft-onedrive` entries. */
  microsoft_drive_id: string | null;
};

export type Meeting = {
  id: { workspace_id: string; meeting_id: string };
  /** The title of the meeting. */
  title: string;
  /** The description of the meeting. */
  description: string;
  /** Whether or not the meeting is an all day event. All day events may span multiple days. */
  is_all_day: boolean;
  start: { datetime: string; timezone: string | null } | { date: string };
  end: { datetime: string; timezone: string | null } | { date: string };
  participants: ({ status: "accepted" | "tentative" | "declined" | "pending"; is_organizer: boolean; email_address: string | null; name: string | null })[];
  /** A list of records that are linked to the meeting. Participants with matching person records are automatically linked to the meeting but other records may also be linked explicitly. */
  linked_records: ({ object_slug: string; object_id: string; record_id: string })[];
  /** Timestamp representing when the meeting was created. */
  created_at: string;
  /** The actor that created this meeting. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
};

export type Note = {
  id: { workspace_id: string; note_id: string };
  /** The slug or ID of the parent object the note belongs to. */
  parent_object: string;
  /** The ID of the parent record the note belongs to. */
  parent_record_id: string;
  /** The note title. The title is plaintext only and has no formatting. */
  title: string;
  /** The ID of the meeting associated with this note, or null if no meeting is associated. */
  meeting_id: string | null;
  /** The plaintext representation of the note content. The line feed character `\n` represents new lines within the note content. */
  content_plaintext: string;
  /** The markdown representation of the note content. Supports a subset of markdown features including: - Headings (levels 1-3 only with `#`, `##`, `###`) - Unordered lists (`-`, `*`, `+`) - Ordered lists (`1.`, `2.`, etc.) - Text styling: `**bold**`, `*italic*`, `~~strikethrough~~`, `==highlighted==` - Links: `[link text](https://example.com)`  Note that note images are not returned as part of the markdown API representation. */
  content_markdown: string;
  /** An array of records or workspace members that are @-tagged in the note content. */
  tags: ({ type: "workspace-member"; workspace_member_id: string } | { type: "record"; object: string; record_id: string })[];
  /** The actor that created this note. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** When the note was created. */
  created_at: string;
};

export type Task = {
  id: { workspace_id: string; task_id: string };
  /** The plaintext representation of the task content. Inline linked records will appear as "@record name" and are returned in the `linked_records` property. */
  content_plaintext: string;
  /** The deadline date of the task. Returned as an ISO 8601 timestamp. */
  deadline_at: string | null;
  /** Whether the task has been completed. */
  is_completed: boolean;
  /** When the task was completed, or null if it has not been completed. */
  completed_at: string | null;
  /** Records linked to the task. Creating record links within task content text is not possible via the API at present. */
  linked_records: ({ target_object_id: string; target_record_id: string })[];
  /** Workspace members assigned to this task. */
  assignees: ({ referenced_actor_type: "api-token" | "workspace-member" | "system" | "app"; referenced_actor_id: string })[];
  /** The actor that created this task. */
  created_by_actor: { id?: string | null; type?: "api-token" | "workspace-member" | "system" | "app" | null };
  /** When the task was created. */
  created_at: string;
};

export type Thread = {
  id: { workspace_id: string; thread_id: string };
  /** When the thread was created. */
  created_at: string;
  /** The requested page of comments in the thread, sorted by `created_at`, oldest first. Keep paginating for as long as a `next_cursor` is returned. */
  comments: (Comment)[];
};
