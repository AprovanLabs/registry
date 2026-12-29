import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "poll-an-assistant-task": {
    "accessPath": [
      "pollAnAssistantTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "task_id",
      "cursor"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/agents/poll_task",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Poll an Assistant task"
  },
  "run-an-assistant-task": {
    "accessPath": [
      "runAnAssistantTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/agents/task",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run an Assistant task"
  },
  "people-enrichment": {
    "accessPath": [
      "peopleEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/people/match",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "first_name",
      "last_name",
      "name",
      "email",
      "hashed_email",
      "organization_name",
      "domain",
      "id",
      "linkedin_url",
      "run_waterfall_email",
      "run_waterfall_phone",
      "reveal_personal_emails",
      "reveal_phone_number",
      "webhook_url",
      "poll_only"
    ],
    "description": "People enrichment",
    "parameterDescriptions": {
      "first_name": "The first name of the person. This is typically used in combination with the `last_name` parameter. <br><br>Example: `jordan`",
      "last_name": "The last name of the person. This is typically used in combination with the `first_name` parameter. <br><br>Example: `blake`",
      "name": "The full name of the person. This will typically be a first name and last name separated by a space.  If you use this parameter, you do not need to use the `first_name` and `last_name` parameters. <br><br>Example: `jordan blake`",
      "email": "The email address of the person. <br><br>Example: `jordan@ymail.org`",
      "hashed_email": "The hashed email of the person. The email should adhere to either the MD5 or SHA-256 hash format. <br><br>Example: `8d935115b9ff4489f2d1f9249503cadf` (MD5) or `97817c0c49994eb500ad0a5e7e2d8aed51977b26424d508f66e4e8887746a152` (SHA-256)",
      "organization_name": "The name of the person's employer. This can be the current employer or a previous employer. <br><br>Example: `northstar analytics`",
      "domain": "The domain name for the person's employer. This can be the current employer or a previous employer. Do not include `www.`, the `@` symbol, or similar. <br><br>Example: `apollo.io` or `microsoft.com`",
      "id": "The Apollo ID for the person. Each person in the Apollo database is assigned a unique ID. <br><br>To find IDs, call the <a href=\"https://docs.apollo.io/reference/people-api-search\" target=\"_blank\">people search endpoint</a> and identify the values for `person_id`. <br><br>Example: `587cf802f65125cad923a266`",
      "linkedin_url": "The URL for the person's LinkedIn profile. <br><br>Example: `https://www.linkedin.com/in/jordan-blake-4a7c21`",
      "run_waterfall_email": "Set to true to enable email waterfall enrichment",
      "run_waterfall_phone": "Set to true to enable phone waterfall enrichment",
      "reveal_personal_emails": "Set to `true` if you want to enrich the person's data with personal emails. This potentially consumes credits as part of your <a href=\"https://docs.apollo.io/docs/api-pricing\" target=\"_blank\">Apollo pricing plan</a>. The default value is `false`. <br><br>If a person resides in a <a href=\"https://knowledge.apollo.io/hc/en-us/articles/4409141087757\" target=\"_blank\">GDPR</a>-compliant region, Apollo will not reveal their personal email.",
      "reveal_phone_number": "Set to `true` if you want to enrich the person's data with all available phone numbers, including mobile phone numbers. This potentially consumes credits as part of your <a href=\"https://docs.apollo.io/docs/api-pricing\" target=\"_blank\">Apollo pricing plan</a>. The default value is `false`. <br><br>To receive completed phone enrichment results, provide a webhook URL with the `webhook_url` parameter. Alternatively, set `poll_only=true` and omit `webhook_url` to retrieve the result by polling.",
      "webhook_url": "Provide this parameter to receive phone or waterfall enrichment results by webhook. Your webhook URL must be publicly accessible over HTTPS. <br><br>When `poll_only=true`, omit `webhook_url` and retrieve the result by polling instead. <br><br>If phone numbers are not delivered to the webhook URL, try applying UTF-8 encoding to the webhook URL. <br><br>Example: `https://webhook.site/11f2643a-b1b4-c6be-8e6a-6c7da2c12610`; `https%3A%2F%2Fwebhook.site%2F11f2643a-b1b4-c6be-8e6a-6c7da2c12610`",
      "poll_only": "Set to `true` to receive phone or waterfall enrichment results by polling instead of a webhook. When `poll_only` is `true`, omit `webhook_url` — Apollo returns a `request_id` you can pass to the <a href=\"https://docs.apollo.io/reference/poll-webhook-result\">poll webhook result</a> endpoint to retrieve the result. <br><br>Passing `poll_only=true` together with `webhook_url` returns a `400` error (`WEBHOOK_URL_WITH_POLL_ONLY`). The default value is `false`."
    }
  },
  "bulk-people-enrichment": {
    "accessPath": [
      "bulkPeopleEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "details"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/people/bulk_match",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "run_waterfall_email",
      "run_waterfall_phone",
      "reveal_personal_emails",
      "reveal_phone_number",
      "webhook_url",
      "poll_only"
    ],
    "description": "Bulk people enrichment",
    "parameterDescriptions": {
      "run_waterfall_email": "Set to true to enable email waterfall enrichment",
      "run_waterfall_phone": "Set to true to enable phone waterfall enrichment",
      "reveal_personal_emails": "Set to `true` if you want to enrich all matched people with personal emails. This potentially consumes credits as part of your <a href=\"https://docs.apollo.io/docs/api-pricing\" target=\"_blank\">Apollo pricing plan</a>. The default value is `false`. <br><br>If a person resides in a <a href=\"https://knowledge.apollo.io/hc/en-us/articles/4409141087757\" target=\"_blank\">GDPR</a>-compliant region, Apollo will not reveal their personal email.",
      "reveal_phone_number": "Set to `true` if you want to enrich the data of all matched people with all available phone numbers, including mobile phone numbers. This potentially consumes credits as part of your <a href=\"https://docs.apollo.io/docs/api-pricing\" target=\"_blank\">Apollo pricing plan</a>. The default value is `false`. <br><br>To receive completed phone enrichment results, provide a webhook URL with the `webhook_url` parameter. Alternatively, set `poll_only=true` and omit `webhook_url` to retrieve the result by polling.",
      "webhook_url": "Provide this parameter to receive phone or waterfall enrichment results by webhook. Your webhook URL must be publicly accessible over HTTPS. <br><br>When `poll_only=true`, omit `webhook_url` and retrieve the result by polling instead. <br><br>If phone numbers are not delivered to the webhook URL, try applying UTF-8 encoding to the webhook URL. <br><br>Example: `https://webhook.site/11f2643a-b1b4-c6be-8e6a-6c7da2c12610`; `https%3A%2F%2Fwebhook.site%2F11f2643a-b1b4-c6be-8e6a-6c7da2c12610`",
      "poll_only": "Set to `true` to receive phone or waterfall enrichment results by polling instead of a webhook. When `poll_only` is `true`, omit `webhook_url` — Apollo returns a `request_id` you can pass to the <a href=\"https://docs.apollo.io/reference/poll-webhook-result\">poll webhook result</a> endpoint to retrieve the result. <br><br>Passing `poll_only=true` together with `webhook_url` returns a `400` error (`WEBHOOK_URL_WITH_POLL_ONLY`). The default value is `false`."
    }
  },
  "organization-enrichment": {
    "accessPath": [
      "organizationEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/organizations/enrich",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domain",
      "linkedin_url",
      "name",
      "website"
    ],
    "description": "Company enrichment",
    "parameterDescriptions": {
      "domain": "The domain of the company that you want to enrich. Do not include `www.`, the `@` symbol, or similar. Use `domain`, `linkedin_url`, or `website` to identify the company. You can also provide `name` to improve match accuracy. <br><br>Example: `apollo.io` or `microsoft.com`",
      "linkedin_url": "The URL for the company's LinkedIn profile. Use `domain`, `linkedin_url`, or `website` to identify the company. You can also provide `name` to improve match accuracy. <br><br>Example: `https://www.linkedin.com/company/apolloio`",
      "name": "The name of the company that you want to enrich. Provide this with `domain`, `linkedin_url`, or `website` to improve match accuracy. <br><br>Example: `apollo`",
      "website": "The full website URL of the company that you want to enrich. Use `domain`, `linkedin_url`, or `website` to identify the company. You can also provide `name` to improve match accuracy. <br><br>Example: `http://www.apollo.io`"
    }
  },
  "bulk-organization-enrichment": {
    "accessPath": [
      "bulkOrganizationEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "details"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/organizations/bulk_enrich",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "domains[]"
    ],
    "description": "Bulk company enrichment",
    "parameterDescriptions": {
      "domains[]": "The domain of each company that you want to enrich. Do not include `www.`, the `@` symbol, or similar. <br><br>Use this parameter to match companies by domain only. To match by LinkedIn URL, name, or website in addition to domain, use the `details` array in the request body instead. <br><br>This parameter is required unless you provide a `details` payload in the request body. <br><br>Example: `apollo.io` and `microsoft.com`"
    }
  },
  "people-api-search": {
    "accessPath": [
      "peopleApiSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/mixed_people/api_search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "person_titles[]",
      "include_similar_titles",
      "person_not_titles[]",
      "person_not_past_titles[]",
      "q_keywords",
      "q_person_name",
      "person_locations[]",
      "person_not_locations[]",
      "person_seniorities[]",
      "organization_locations[]",
      "organization_not_locations[]",
      "organization_industry_tag_ids[]",
      "organization_not_industry_tag_ids[]",
      "organization_industries[]",
      "organization_naics_codes[]",
      "not_organization_naics_codes[]",
      "organization_sic_codes[]",
      "not_organization_sic_codes[]",
      "q_organization_domains_list[]",
      "contact_email_status[]",
      "organization_ids[]",
      "organization_num_employees_ranges[]",
      "revenue_range[min]",
      "revenue_range[max]",
      "currently_using_all_of_technology_uids[]",
      "currently_using_any_of_technology_uids[]",
      "currently_not_using_any_of_technology_uids[]",
      "q_organization_job_titles[]",
      "organization_job_locations[]",
      "organization_num_jobs_range[min]",
      "organization_num_jobs_range[max]",
      "organization_job_posted_at_range[min]",
      "organization_job_posted_at_range[max]",
      "organization_headcount_growth_past_n_months",
      "organization_headcount_growth_range[min]",
      "organization_headcount_growth_range[max]",
      "lookalike_organization_ids[]",
      "not_organization_websites_list[]",
      "page",
      "per_page"
    ],
    "description": "People search",
    "parameterDescriptions": {
      "person_titles[]": "Job titles held by the people you want to find. For a person to be included in search results, they only need to match 1 of the job titles you add. Adding more job titles expands your search results. <br><br>Results also include job titles with the same terms, even if they are not exact matches. For example, searching for `marketing manager` might return people with the job title `content marketing manager`. <br><br>Use this parameter in combination with the `person_seniorities[]` parameter to find people based on specific job functions and seniority levels. <br><br>Examples: `sales development representative`; `marketing manager`; `research analyst`",
      "include_similar_titles": "This parameter determines whether people with job titles similar to the titles you define in the `person_titles[]` parameter are returned in the response. <br><br>Set this parameter to `false` when using `person_titles[]` to return only strict matches for job titles.",
      "person_not_titles[]": "Exclude people whose current job title matches any of these job titles. This is the counterpart to `person_titles[]`. <br><br>Like `person_titles[]`, matching isn't limited to exact job titles. For example, excluding `intern` also excludes people with the job title `sales intern`. <br><br>The combined number of unique job titles in `person_titles[]` and `person_not_titles[]` must be less than 100. Requests that exceed this limit return a `422` error. <br><br>Examples: `intern`; `assistant`",
      "person_not_past_titles[]": "Exclude people who held any of these job titles in a previous role. Only past roles are checked; a person's current job title isn't affected by this filter. To exclude current job titles, use `person_not_titles[]`. <br><br>You can add fewer than 100 unique job titles. Requests that exceed this limit return a `422` error. <br><br>Examples: `intern`; `recruiter`",
      "q_keywords": "A string of words over which we want to filter the results.",
      "q_person_name": "The name of the person you want to find. Use this parameter to search by name only, independent of any other filters. Search results include people whose name contains all the words you enter. <br><br>Examples: `Jon Snow`; `Maria`",
      "person_locations[]": "The location where people live. You can search across cities, US states, countries, and postal codes (ZIP codes). Postal codes are supported for the United States, Germany, and the United Kingdom. To filter by a US ZIP code or a UK postcode, pass it on its own, such as `94105`. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>To find people based on the headquarters locations of their current employer, use the `organization_locations` parameter. <br><br>Examples: `california`; `ireland`; `chicago`; `94105`; `10115, germany`",
      "person_not_locations[]": "Exclude people from your search results based on where they live. You can use cities, US states, countries, and postal codes (ZIP codes) as locations to exclude. Postal codes are supported for the United States, Germany, and the United Kingdom. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>This is the counterpart to `person_locations[]`. To exclude people based on the headquarters location of their current employer, use the `organization_not_locations[]` parameter. <br><br>Examples: `texas`; `ireland`; `94105`",
      "person_seniorities[]": "The job seniority that people hold within their current employer. This enables you to find people that currently hold positions at certain reporting levels, such as Director level or senior IC level. <br><br>For a person to be included in search results, they only need to match 1 of the seniorities you add. Adding more seniorities expands your search results. <br><br> Searches only return results based on their current job title, so searching for Director-level employees only returns people that currently hold a Director-level title. If someone was previously a Director, but is currently a VP, they would not be included in your search results. <br><br>Use this parameter in combination with the `person_titles[]` parameter to find people based on specific job functions and seniority levels. <br><br>The following options can be used for this parameter: <br><ul><li><code>owner</code></li><li><code>founder</code></li><li><code>c_suite</code></li><li><code>partner</code></li><li><code>vp</code></li><li><code>head</code></li><li><code>director</code></li><li><code>manager</code></li><li><code>senior</code></li><li><code>entry</code></li><li><code>intern</code></li></ul>",
      "organization_locations[]": "The location of the company headquarters for a person's current employer. You can search across cities, US states, countries, and postal codes (ZIP codes). Postal codes are supported for the United States, Germany, and the United Kingdom. To filter by a US ZIP code or a UK postcode, pass it on its own, such as `10017`. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>If a company has several office locations, results are still based on the headquarters location. For example, if you search `chicago` but a company's HQ location is in `boston`, people that work for the Boston-based company won't appear in your results, even if they match other parameters. <br><br>To find people based on their personal location, use the `person_locations` parameter. <br><br>Examples: `texas`; `tokyo`; `spain`; `10017`; `10115, germany`",
      "organization_not_locations[]": "Exclude people from your search results based on the headquarters location of their current employer. You can use cities, US states, countries, and postal codes (ZIP codes) as locations to exclude. Postal codes are supported for the United States, Germany, and the United Kingdom. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>This is the counterpart to `organization_locations[]`. To exclude people based on where they live, use the `person_not_locations[]` parameter. <br><br>Examples: `minnesota`; `ireland`; `10017`",
      "organization_industry_tag_ids[]": "The Apollo IDs for the industries of the person's current employer. For a person to be included in search results, their employer only needs to match one of the industries you add. <br><br>Each industry in the Apollo database has a unique ID. To find industry IDs, call the <a href=\"https://docs.apollo.io/reference/organization-enrichment\">organization enrichment endpoint</a> for a company in the industry you want. The `industry_tag_id` field contains the ID of the company's primary industry, and the `industry_tag_hash` field maps each of the company's industry names to its ID. <br><br>To search by industry name instead of ID, use the `organization_industries[]` parameter. <br><br>Example: `5567cd4773696439b10b0000`",
      "organization_not_industry_tag_ids[]": "Exclude people whose current employer belongs to any of these industries, identified by Apollo industry ID. This is the counterpart to `organization_industry_tag_ids[]`. <br><br>To find industry IDs, refer to the `organization_industry_tag_ids[]` parameter. <br><br>Example: `5567cd4773696439b10b0000`",
      "organization_industries[]": "The industry names for the person's current employer. For a person to be included in search results, their employer only needs to match one of the industries you add. <br><br>Values must exactly match an Apollo industry name, including capitalization and punctuation. Apollo industry names are lowercase. Use the values that Apollo returns in the `industries` field of the <a href=\"https://docs.apollo.io/reference/organization-enrichment\">organization enrichment endpoint</a>. Partial matches aren't supported. <br><br>To search by Apollo industry ID instead, use the `organization_industry_tag_ids[]` parameter. <br><br>Examples: `information technology & services`; `hospital & health care`",
      "organization_naics_codes[]": "The North American Industry Classification System (NAICS) codes for the person's current employer. For a person to be included in search results, their employer only needs to match one of the codes you add. <br><br>Codes match by prefix, so a shorter code matches every code that starts with it. For example, `5415` matches `541511` and `541512`. You can also enter a range of codes separated by a hyphen. For example, `31-33` matches all codes that start with `31`, `32`, or `33`. <br><br>Examples: `541511`; `5415`; `31-33`",
      "not_organization_naics_codes[]": "Exclude people whose current employer matches any of these NAICS codes. This is the counterpart to `organization_naics_codes[]`, and uses the same prefix and range matching. <br><br>Examples: `92`; `31-33`",
      "organization_sic_codes[]": "The Standard Industrial Classification (SIC) codes for the person's current employer. For a person to be included in search results, their employer only needs to match one of the codes you add. <br><br>Codes match by prefix, so a shorter code matches every code that starts with it. For example, `73` matches `7371` and `7372`. Ranges aren't supported for SIC codes. <br><br>Examples: `7372`; `73`",
      "not_organization_sic_codes[]": "Exclude people whose current employer matches any of these SIC codes. This is the counterpart to `organization_sic_codes[]`, and uses the same prefix matching. <br><br>Examples: `91`; `7372`",
      "q_organization_domains_list[]": "The domain name for the person's employer. This can be the current employer or a previous employer. Do not include `www.`, the `@` symbol, or similar. <br><br>This parameter accepts up to 1,000 domains in a single request. <br><br>Examples: `apollo.io`; `microsoft.com`",
      "contact_email_status[]": "The email statuses for the people you want to find. You can add multiple statuses to expand your search. <br><br>The statuses you can search include:  <ul> <li> <code>verified</code> </li> <li> <code>unverified</code> </li> <li> <code>likely to engage</code> </li> <li> <code>unavailable</code> </li>  </ul>",
      "organization_ids[]": "The Apollo IDs for the companies (employers) you want to include in your search results. Each company in the Apollo database is assigned a unique ID. <br><br>To find IDs, call the <a href=\"https://docs.apollo.io/reference/organization-search\" target=\"_blank\">organization search endpoint</a> and identify the values for `organization_id`.  <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "organization_num_employees_ranges[]": "The number range of employees working for the person's current company. This enables you to find people based on the headcount of their employer. You can add multiple ranges to expand your search results. <br><br>Each range you add needs to be a string, with the upper and lower numbers of the range separated only by a comma. <br><br>Examples: `1,10`; `250,500`; `10000,20000`",
      "revenue_range[min]": "The minimum revenue the person's current employer generates. Use this parameter in combination with `revenue_range[max]` to set a revenue range. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `500000`; `1500000`",
      "revenue_range[max]": "The maximum revenue the person's current employer generates. Use this parameter in combination with `revenue_range[min]` to set a revenue range. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `500000`; `1500000`",
      "currently_using_all_of_technology_uids[]": "Find people based on all of the technologies their current employer uses. Apollo supports filtering by 1,500+ technologies. <br><br>Apollo calculates technologies data from multiple sources. This data is updated regularly. Check out the full list of supported technologies by <a href=\"https://api.apollo.io/v1/auth/supported_technologies_csv\" target=\"_blank\">downloading this CSV file</a>. <br><br>Use underscores (`_`) to replace spaces and periods for the technologies listed in the CSV file. <br><br>Examples: `salesforce`; `google_analytics`; `wordpress_org`",
      "currently_using_any_of_technology_uids[]": "Find people based on any of the technologies their current employer uses. Apollo supports filtering by 1,500+ technologies. <br><br>Apollo calculates technologies data from multiple sources. This data is updated regularly. Check out the full list of supported technologies by <a href=\"https://api.apollo.io/v1/auth/supported_technologies_csv\" target=\"_blank\">downloading this CSV file</a>. <br><br>Use underscores (`_`) to replace spaces and periods for the technologies listed in the CSV file. <br><br>Examples: `salesforce`; `google_analytics`; `wordpress_org`",
      "currently_not_using_any_of_technology_uids[]": "Exclude people from your search based on any of the technologies their current employer uses. Apollo supports filtering by 1,500+ technologies. <br><br>Apollo calculates technologies data from multiple sources. This data is updated regularly. Check out the full list of supported technologies by <a href=\"https://api.apollo.io/v1/auth/supported_technologies_csv\" target=\"_blank\">downloading this CSV file</a>. <br><br>Use underscores (`_`) to replace spaces and periods for the technologies listed in the CSV file. <br><br>Examples: `salesforce`; `google_analytics`; `wordpress_org`",
      "q_organization_job_titles[]": "The job titles that are listed in active job postings at the person's current employer. <br><br>Examples: `sales manager`; `research analyst`",
      "organization_job_locations[]": "The locations of the jobs being actively recruited by the person's employer. <br><br>Examples: `atlanta`; `japan`",
      "organization_num_jobs_range[min]": "The minimum number of job postings active at the person's current employer. Use this parameter in combination with `organization_num_jobs_range[max]` to set a job postings range. <br><br>Examples: `50`; `500`",
      "organization_num_jobs_range[max]": "The maximum number of job postings active at the person's current employer. Use this parameter in combination with `organization_num_jobs_range[min]` to set a job postings range. <br><br>Examples: `50`; `500`",
      "organization_job_posted_at_range[min]": "The earliest date when jobs were posted by the person's current employer. Use this parameter in combination with `organization_job_posted_at_range[max]` to set a date range for when jobs posted. <br><br>Example: `2025-07-25`",
      "organization_job_posted_at_range[max]": "The latest date when jobs were posted by the person's current employer. Use this parameter in combination with `organization_job_posted_at_range[min]` to set a date range for when jobs posted. <br><br>Example: `2025-09-25`",
      "organization_headcount_growth_past_n_months": "The trailing window, in months, used to measure the headcount growth of the person's current employer. <br><br>Only `6`, `12`, and `24` are accepted. Any other value is ignored. <br><br>This parameter has no effect on its own. To filter by headcount growth, send it together with `organization_headcount_growth_range[min]`, `organization_headcount_growth_range[max]`, or both. If you send a window without a range, or a range without a window, the headcount growth filter is skipped and your results come back unfiltered. <br><br>Example: `6`",
      "organization_headcount_growth_range[min]": "The minimum headcount growth at the person's current employer, as a percentage, over the window set by `organization_headcount_growth_past_n_months`. <br><br>Enter the percentage as a whole number, without a percent sign or decimal point: use `10` for 10% growth. This is a lower bound, so sending a minimum on its own returns every match at or above that figure. Negative values are accepted, but `-20` alone still includes flat and growing employers, because everything above -20% also matches. To isolate employers that shrank, pair a negative minimum with a negative maximum, such as a minimum of `-20` and a maximum of `-1`. <br><br>Use `organization_headcount_growth_range[max]` to set the upper bound of the range. You must also send `organization_headcount_growth_past_n_months`. <br><br>Examples: `10`; `50`",
      "organization_headcount_growth_range[max]": "The maximum headcount growth at the person's current employer, as a percentage, over the window set by `organization_headcount_growth_past_n_months`. <br><br>Enter the percentage as a whole number, without a percent sign or decimal point: use `100` for 100% growth. <br><br>Use `organization_headcount_growth_range[min]` to set the lower bound of the range. You must also send `organization_headcount_growth_past_n_months`. <br><br>Examples: `100`; `250`",
      "lookalike_organization_ids[]": "The Apollo IDs of the companies you want to use as lookalike seeds. Results are narrowed to people who work at companies similar to the ones you pass, and people at the seed companies themselves are excluded. <br><br>To find IDs, call the <a href=\"https://docs.apollo.io/reference/organization-search\">organization search</a> endpoint and use the `id` value of each entry in the `organizations` array it returns. <br><br>Note the singular `organization` in the parameter name. <br><br>You can pass a maximum of five seed companies. Sending more returns a validation error. <br><br>If Apollo holds no lookalike data for a seed company, this filter returns no results rather than falling back to an unfiltered search, so an empty response can mean the seed is unusable rather than that no people match. If that happens, try a different or better-known seed company. <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "not_organization_websites_list[]": "Exclude people whose current employer matches any of these company domains. This is the counterpart to `q_organization_domains_list[]`. <br><br>Matching covers every domain Apollo holds for a company, not just the one you send, so excluding a single domain also excludes that company's other known domains. <br><br>Values are reduced to a domain before matching, so a bare domain, a full URL, or an email address at that domain all work. <br><br>Use this parameter to keep companies you already work with, or have already contacted, out of your results without retrieving and enriching them first. <br><br>Examples: `apollo.io`; `salesforce.com`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "organization-search": {
    "accessPath": [
      "organizationSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/mixed_companies/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q_organization_domains_list[]",
      "organization_num_employees_ranges[]",
      "organization_locations[]",
      "organization_not_locations[]",
      "organization_industry_tag_ids[]",
      "organization_not_industry_tag_ids[]",
      "organization_industries[]",
      "organization_naics_codes[]",
      "not_organization_naics_codes[]",
      "organization_sic_codes[]",
      "not_organization_sic_codes[]",
      "revenue_range[min]",
      "revenue_range[max]",
      "currently_using_any_of_technology_uids[]",
      "q_organization_keyword_tags[]",
      "q_not_organization_keyword_tags[]",
      "q_organization_name",
      "organization_ids[]",
      "latest_funding_amount_range[min]",
      "latest_funding_amount_range[max]",
      "total_funding_range[min]",
      "total_funding_range[max]",
      "latest_funding_date_range[min]",
      "latest_funding_date_range[max]",
      "q_organization_job_titles[]",
      "organization_job_locations[]",
      "organization_num_jobs_range[min]",
      "organization_num_jobs_range[max]",
      "organization_job_posted_at_range[min]",
      "organization_job_posted_at_range[max]",
      "organization_headcount_growth_past_n_months",
      "organization_headcount_growth_range[min]",
      "organization_headcount_growth_range[max]",
      "lookalike_organization_ids[]",
      "not_organization_websites_list[]",
      "page",
      "per_page"
    ],
    "description": "Company search",
    "parameterDescriptions": {
      "q_organization_domains_list[]": "The domain name for the person's employer. This can be the current employer or a previous employer. Do not include `www.`, the `@` symbol, or similar. <br><br>This parameter accepts up to 1,000 domains in a single request. <br><br>Examples: `apollo.io`; `microsoft.com`",
      "organization_num_employees_ranges[]": "The number range of employees working for the company. This enables you to find companies based on headcount. You can add multiple ranges to expand your search results. <br><br>Each range you add needs to be a string, with the upper and lower numbers of the range separated only by a comma. <br><br>Examples: `1,10`; `250,500`; `10000,20000`",
      "organization_locations[]": "The location of the company headquarters. You can search across cities, US states, countries, and postal codes (ZIP codes). Postal codes are supported for the United States, Germany, and the United Kingdom. To filter by a US ZIP code or a UK postcode, pass it on its own, such as `10017`. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>If a company has several office locations, results are still based on the headquarters location. For example, if you search `chicago` but a company's HQ location is in `boston`, any Boston-based companies won't appearch in your search results, even if they match other parameters.. <br><br>To exclude companies based on location, use the `organization_not_locations` parameter. <br><br>Examples: `texas`; `tokyo`; `spain`; `10017`; `10115, germany`",
      "organization_not_locations[]": "Exclude companies from search results based on the location of the company headquarters. You can use cities, US states, countries, and postal codes (ZIP codes) as locations to exclude. Postal codes are supported for the United States, Germany, and the United Kingdom. For a German postal code, add the country, such as `10115, germany`, because a five-digit code on its own can match a US ZIP code instead. <br><br>This parameter is useful for ensuring you do not prospect in an undesirable territory. For example, if you use `ireland` as a value, no Ireland-based companies appear in your search results. <br><br>Examples: `minnesota`; `ireland`; `seoul`",
      "organization_industry_tag_ids[]": "The Apollo IDs for the industries of the companies you want to find. For a company to be included in search results, it only needs to match one of the industries you add. <br><br>Each industry in the Apollo database has a unique ID. To find industry IDs, call the <a href=\"https://docs.apollo.io/reference/organization-enrichment\">organization enrichment endpoint</a> for a company in the industry you want. The `industry_tag_id` field contains the ID of the company's primary industry, and the `industry_tag_hash` field maps each of the company's industry names to its ID. <br><br>To search by industry name instead of ID, use the `organization_industries[]` parameter. <br><br>Example: `5567cd4773696439b10b0000`",
      "organization_not_industry_tag_ids[]": "Exclude companies that belong to any of these industries, identified by Apollo industry ID. This is the counterpart to `organization_industry_tag_ids[]`. <br><br>To find industry IDs, refer to the `organization_industry_tag_ids[]` parameter. <br><br>Example: `5567cd4773696439b10b0000`",
      "organization_industries[]": "The industry names for the companies you want to find. For a company to be included in search results, it only needs to match one of the industries you add. <br><br>Values must exactly match an Apollo industry name, including capitalization and punctuation. Apollo industry names are lowercase. Use the values that Apollo returns in the `industries` field of the <a href=\"https://docs.apollo.io/reference/organization-enrichment\">organization enrichment endpoint</a>. Partial matches aren't supported. <br><br>To search by Apollo industry ID instead, use the `organization_industry_tag_ids[]` parameter. <br><br>Examples: `information technology & services`; `hospital & health care`",
      "organization_naics_codes[]": "The North American Industry Classification System (NAICS) codes for the companies you want to find. For a company to be included in search results, it only needs to match one of the codes you add. <br><br>Codes match by prefix, so a shorter code matches every code that starts with it. For example, `5415` matches `541511` and `541512`. You can also enter a range of codes separated by a hyphen. For example, `31-33` matches all codes that start with `31`, `32`, or `33`. <br><br>Examples: `541511`; `5415`; `31-33`",
      "not_organization_naics_codes[]": "Exclude companies that match any of these NAICS codes. This is the counterpart to `organization_naics_codes[]`, and uses the same prefix and range matching. <br><br>Examples: `92`; `31-33`",
      "organization_sic_codes[]": "The Standard Industrial Classification (SIC) codes for the companies you want to find. For a company to be included in search results, it only needs to match one of the codes you add. <br><br>Codes match by prefix, so a shorter code matches every code that starts with it. For example, `73` matches `7371` and `7372`. Ranges aren't supported for SIC codes. <br><br>Examples: `7372`; `73`",
      "not_organization_sic_codes[]": "Exclude companies that match any of these SIC codes. This is the counterpart to `organization_sic_codes[]`, and uses the same prefix matching. <br><br>Examples: `91`; `7372`",
      "revenue_range[min]": "Search for organizations based on their revenue. <br><br>Use this parameter to set the lower range of organization revenue. Use the `revenue_range[max]` parameter to set the upper range of revenue. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Example: `300000`",
      "revenue_range[max]": "Search for organizations based on their revenue. <br><br>Use this parameter to set the upper range of organization revenue. Use the `revenue_range[min]` parameter to set the lower range of revenue. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Example: `50000000`",
      "currently_using_any_of_technology_uids[]": "Find organizations based on the technologies they currently use. Apollo supports filtering by 1,500+ technologies. <br><br>Apollo calculates technologies data from multiple sources. This data is updated regularly. Check out the full list of supported technologies by <a href=\"https://api.apollo.io/v1/auth/supported_technologies_csv\" target=\"_blank\">downloading this CSV file</a>. <br><br>Use underscores (`_`) to replace spaces and periods for the technologies listed in the CSV file. <br><br>Examples: `salesforce`; `google_analytics`; `wordpress_org`",
      "q_organization_keyword_tags[]": "Filter search results based on keywords associated with companies. For example, you can enter `mining` as a value to return only companies that have an association with the mining industry. <br><br>Examples: `mining`; `sales strategy`; `consulting`",
      "q_not_organization_keyword_tags[]": "Exclude companies associated with any of these keywords. This is the counterpart to `q_organization_keyword_tags[]`. <br><br>Each value is matched as an exact phrase against a company's keywords, name, and short description. Matching isn't case-sensitive. A company that matches any of the values you add is excluded. For example, `staffing` excludes companies that have `staffing` as a keyword or in their name or description. <br><br>You can add up to 150 keywords. <br><br>Examples: `staffing`; `recruiting`",
      "q_organization_name": "Filter search results to include a specific company name. <br><br>If the value you enter for this parameter does not match with a company's name, the company will not appear in search results, even if it matches other parameters. Partial matches are accepted. For example, if you filter by the value `marketing`, a company called `NY Marketing Unlimited` would still be eligible as a search result, but `NY Market Analysis` would not be eligible. <br><br>Example: `apollo` or `mining`",
      "organization_ids[]": "The Apollo IDs for the companies you want to include in your search results. Each company in the Apollo database is assigned a unique ID. <br><br>To find IDs, identify the values for `organization_id` when you call this endpoint. <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "latest_funding_amount_range[min]": "The minimum amount the company received with its most recent funding round. Use this parameter in combination with `latest_funding_amount_range[max]` to set a monetary range for the company's most recent funding round. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `5000000`; `15000000`",
      "latest_funding_amount_range[max]": "The maximium amount the company received with its most recent funding round. Use this parameter in combination with `latest_funding_amount_range[min]` to set a monetary range for the company's most recent funding round. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `5000000`; `15000000`",
      "total_funding_range[min]": "The minimum amount the company received during all of its funding rounds combined. Use this parameter in combination with `total_funding_range[max]` to set a monetary range for all of the company's funding rounds. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `50000000`; `350000000`",
      "total_funding_range[max]": "The maximum amount the company received during all of its funding rounds combined. Use this parameter in combination with `total_funding_range[min]` to set a monetary range for all of the company's funding rounds. <br><br>Do not enter currency symbols, commas, or decimal points in the figure. <br><br>Examples: `50000000`; `350000000`",
      "latest_funding_date_range[min]": "The earliest date when the company received its most recent funding round. Use this parameter in combination with `latest_funding_date_range[max]` to set a date range for when the company received its most recent funding round. <br><br>Example: `2025-07-25`",
      "latest_funding_date_range[max]": "The latest date when the company received its most recent funding round. Use this parameter in combination with `latest_funding_date_range[min]` to set a date range for when the company received its most recent funding round. <br><br>Example: `2025-09-25`",
      "q_organization_job_titles[]": "The job titles that are listed in active job postings at the company. <br><br>Examples: `sales manager`; `research analyst`",
      "organization_job_locations[]": "The locations of the jobs being actively recruited by the company. <br><br>Examples: `atlanta`; `japan`",
      "organization_num_jobs_range[min]": "The minimum number of job postings active at the company. Use this parameter in combination with `organization_num_jobs_range[max]` to set a job postings range. <br><br>Examples: `50`; `500`",
      "organization_num_jobs_range[max]": "The maximum number of job postings active at the company. Use this parameter in combination with `organization_num_jobs_range[min]` to set a job postings range. <br><br>Examples: `50`; `500`",
      "organization_job_posted_at_range[min]": "The earliest date when jobs were posted by the company. Use this parameter in combination with `organization_job_posted_at_range[max]` to set a date range for when jobs posted. <br><br>Example: `2025-07-25`",
      "organization_job_posted_at_range[max]": "The latest date when jobs were posted by the company. Use this parameter in combination with `organization_job_posted_at_range[min]` to set a date range for when jobs posted. <br><br>Example: `2025-09-25`",
      "organization_headcount_growth_past_n_months": "The trailing window, in months, used to measure company headcount growth. <br><br>Only `6`, `12`, and `24` are accepted. Any other value is ignored. <br><br>This parameter has no effect on its own. To filter by headcount growth, send it together with `organization_headcount_growth_range[min]`, `organization_headcount_growth_range[max]`, or both. If you send a window without a range, or a range without a window, the headcount growth filter is skipped and your results come back unfiltered. <br><br>Example: `6`",
      "organization_headcount_growth_range[min]": "The minimum company headcount growth, as a percentage, over the window set by `organization_headcount_growth_past_n_months`. <br><br>Enter the percentage as a whole number, without a percent sign or decimal point: use `10` for 10% growth. This is a lower bound, so sending a minimum on its own returns every match at or above that figure. Negative values are accepted, but `-20` alone still includes flat and growing companies, because everything above -20% also matches. To isolate companies that shrank, pair a negative minimum with a negative maximum, such as a minimum of `-20` and a maximum of `-1`. <br><br>Use `organization_headcount_growth_range[max]` to set the upper bound of the range. You must also send `organization_headcount_growth_past_n_months`. <br><br>Examples: `10`; `50`",
      "organization_headcount_growth_range[max]": "The maximum company headcount growth, as a percentage, over the window set by `organization_headcount_growth_past_n_months`. <br><br>Enter the percentage as a whole number, without a percent sign or decimal point: use `100` for 100% growth. <br><br>Use `organization_headcount_growth_range[min]` to set the lower bound of the range. You must also send `organization_headcount_growth_past_n_months`. <br><br>Examples: `100`; `250`",
      "lookalike_organization_ids[]": "The Apollo IDs of the companies you want to use as lookalike seeds. Results are narrowed and ranked by similarity to the companies you pass, and the seed companies themselves are excluded from results. <br><br>To find IDs, use the `id` value of each entry in the `organizations` array this endpoint returns. <br><br>Note the singular `organization` in the parameter name. <br><br>You can pass a maximum of five seed companies. Sending more returns a validation error. <br><br>If Apollo holds no lookalike data for a seed company, this filter returns no results rather than falling back to an unfiltered search, so an empty response can mean the seed is unusable rather than that no companies match. If that happens, try a different or better-known seed company. <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "not_organization_websites_list[]": "Exclude companies that match any of these domains. This is the counterpart to `q_organization_domains_list[]`. <br><br>Matching covers every domain Apollo holds for a company, not just the one you send, so excluding a single domain also excludes that company's other known domains. <br><br>Values are reduced to a domain before matching, so a bare domain, a full URL, or an email address at that domain all work. <br><br>Use this parameter to keep companies you already work with, or have already contacted, out of your results without retrieving and enriching them first. <br><br>Examples: `apollo.io`; `salesforce.com`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "organization-jobs-postings": {
    "accessPath": [
      "organizationJobsPostings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/organizations/{organization_id}/job_postings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page"
    ],
    "description": "Company job postings",
    "parameterDescriptions": {
      "organization_id": "The organization ID of the company for which you want to find job postings.<br><br>Each company in the Apollo database is assigned a unique ID. To find IDs, call the <a href=\"https://docs.apollo.io/reference/organization-search\" target=\"_blank\">organization search endpoint</a> and identify the values for `organization_id`. <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "create-an-account": {
    "accessPath": [
      "createAnAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "domain",
      "owner_id",
      "account_stage_id",
      "phone",
      "raw_address",
      "typed_custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an account"
  },
  "update-an-account": {
    "accessPath": [
      "updateAnAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "domain",
      "owner_id",
      "account_stage_id",
      "raw_address",
      "phone",
      "typed_custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/accounts/{account_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "account_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an account",
    "parameterDescriptions": {
      "account_id": "The Apollo ID for the account that you want to update. <br><br>To find account IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-accounts\" target=\"_blank\">search for accounts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e9abf95ac32901b20d1a0d`"
    }
  },
  "search-for-accounts": {
    "accessPath": [
      "searchForAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "q_organization_name",
      "account_stage_ids",
      "account_label_ids",
      "sort_by_field",
      "sort_ascending",
      "page",
      "per_page"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for accounts"
  },
  "bulk-create-accounts": {
    "accessPath": [
      "bulkCreateAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "accounts",
      "append_label_names",
      "run_dedupe"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/bulk_create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create accounts"
  },
  "bulk-update-accounts": {
    "accessPath": [
      "bulkUpdateAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "account_ids",
      "account_attributes",
      "name",
      "owner_id",
      "account_stage_id",
      "async"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/bulk_update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update accounts"
  },
  "update-account-ownership": {
    "accessPath": [
      "updateAccountOwnership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/accounts/update_owners",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "account_ids[]",
      "owner_id"
    ],
    "description": "Update account owner for multiple accounts",
    "parameterDescriptions": {
      "account_ids[]": "The Apollo IDs for the account that you want to assign to an owner. <br><br>To find account IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-accounts\" target=\"_blank\">search for accounts endpoint</a> and identify the `id` value for the account. <br><br>Example: `66e9abf95ac32901b20d1a0d`",
      "owner_id": "The ID for the account owner within your team's Apollo account. This user will be assigned ownership of the accounts. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `66302798d03b9601c7934ebf`"
    }
  },
  "list-account-stages": {
    "accessPath": [
      "listAccountStages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/account_stages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List account stages"
  },
  "create-a-contact": {
    "accessPath": [
      "createAContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "first_name",
      "last_name",
      "organization_name",
      "title",
      "account_id",
      "email",
      "website_url",
      "label_names",
      "contact_stage_id",
      "present_raw_address",
      "direct_phone",
      "corporate_phone",
      "mobile_phone",
      "home_phone",
      "other_phone",
      "typed_custom_fields",
      "run_dedupe"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact"
  },
  "view-a-contact": {
    "accessPath": [
      "viewAContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contacts/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View a contact",
    "parameterDescriptions": {
      "contact_id": "The Apollo ID for the contact that you want to view. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`"
    }
  },
  "update-a-contact": {
    "accessPath": [
      "updateAContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "first_name",
      "last_name",
      "organization_name",
      "title",
      "account_id",
      "email",
      "website_url",
      "label_names",
      "contact_stage_id",
      "present_raw_address",
      "direct_phone",
      "corporate_phone",
      "mobile_phone",
      "home_phone",
      "other_phone",
      "typed_custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/contacts/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a contact",
    "parameterDescriptions": {
      "contact_id": "The Apollo ID for the contact that you want to update. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`"
    }
  },
  "find-potential-duplicate-contact": {
    "accessPath": [
      "findPotentialDuplicateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contacts/{contact_id}/find_potential_duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Find a potential duplicate contact",
    "parameterDescriptions": {
      "contact_id": "The Apollo ID for the contact that you want to check for a duplicate. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`"
    }
  },
  "merge-duplicate-contacts": {
    "accessPath": [
      "mergeDuplicateContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contacts",
      "export_csv"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/duplicate_contacts/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "[BETA] Merge duplicate contacts"
  },
  "view-a-contact-merge-job": {
    "accessPath": [
      "viewAContactMergeJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/duplicate_contacts/merge_jobs/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "[BETA] View a contact merge job",
    "parameterDescriptions": {
      "id": "The `deduplication_job_id` returned by the <a href=\"https://docs.apollo.io/reference/merge-duplicate-contacts\">merge duplicate contacts endpoint</a>. <br><br>Example: `6721f0c9a1b2c3d4e5f60718`"
    }
  },
  "view-associated-deals": {
    "accessPath": [
      "viewAssociatedDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/{contact_id}/opportunities",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View associated deals",
    "parameterDescriptions": {
      "contact_id": "The ID for the contact whose associated deals you want to retrieve. <br><br>Example: <code>64a7ff0cc4dfae00013df1a5</code>"
    }
  },
  "search-for-contacts": {
    "accessPath": [
      "searchForContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "q_keywords",
      "contact_stage_ids",
      "contact_label_ids",
      "sort_by_field",
      "sort_ascending",
      "per_page",
      "page"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for contacts"
  },
  "update-contact-stage": {
    "accessPath": [
      "updateContactStage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/update_stages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "contact_ids[]",
      "contact_stage_id"
    ],
    "description": "Update contact stage for multiple contacts",
    "parameterDescriptions": {
      "contact_ids[]": "The Apollo IDs for the contacts that you want to update. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`",
      "contact_stage_id": "The Apollo ID for the contact stage to which you want to assign the contacts. Call the <a href=\"https://docs.apollo.io/reference/list-contact-stages\" target=\"_blank\">list contact stages endpoint</a> to retrieve a list of all the contact stage IDs available in your Apollo account. <br><br>Example: `6095a710bd01d100a506d4af`"
    }
  },
  "update-contact-ownership": {
    "accessPath": [
      "updateContactOwnership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/update_owners",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "contact_ids[]",
      "owner_id"
    ],
    "description": "Update contact owner for multiple contacts",
    "parameterDescriptions": {
      "contact_ids[]": "The Apollo IDs for the contacts that you want assign to an owner. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`",
      "owner_id": "The ID for the contact owner within your team's Apollo account. This user will be assigned ownership of the contacts. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> endpoint to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `66302798d03b9601c7934ebf`"
    }
  },
  "bulk-create-contacts": {
    "accessPath": [
      "bulkCreateContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contacts",
      "append_label_names",
      "owner_id",
      "run_dedupe"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/bulk_create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create contacts"
  },
  "bulk-update-contacts": {
    "accessPath": [
      "bulkUpdateContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/contacts/bulk_update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update contacts"
  },
  "list-contact-stages": {
    "accessPath": [
      "listContactStages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/contact_stages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List contact stages"
  },
  "list-email-schedules": {
    "accessPath": [
      "listEmailSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/emailer_schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List email schedules"
  },
  "create-deal": {
    "accessPath": [
      "createDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "owner_id",
      "account_id",
      "amount",
      "opportunity_stage_id",
      "closed_date",
      "typed_custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/opportunities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create deal"
  },
  "list-all-deals": {
    "accessPath": [
      "listAllDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/opportunities/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q_opportunity_name",
      "account_ids[]",
      "opportunity_owner_ids[]",
      "opportunity_stage_ids[]",
      "not_opportunity_stage_ids[]",
      "opportunity_pipeline_ids[]",
      "opportunity_is_closed",
      "opportunity_amount_range[min]",
      "opportunity_amount_range[max]",
      "opportunity_close_date_range[min]",
      "opportunity_close_date_range[max]",
      "opportunity_created_at_date_range[min]",
      "opportunity_created_at_date_range[max]",
      "opportunity_updated_at[min]",
      "opportunity_updated_at[max]",
      "sort_by_field",
      "sort_ascending",
      "page",
      "per_page"
    ],
    "description": "List all deals",
    "parameterDescriptions": {
      "q_opportunity_name": "Search deals by keyword. Apollo matches the keywords against the deal name and the name of the account the deal belongs to. Every keyword you add must match. <br><br>Example: `renewal`",
      "account_ids[]": "The Apollo IDs for the accounts whose deals you want to include in the results. A deal only needs to belong to 1 of the accounts you add. <br><br>To find account IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-accounts\">search for accounts endpoint</a> and identify the `id` value for each account. <br><br>Example: `63f53afe4ceeca00016bdd2f`",
      "opportunity_owner_ids[]": "The Apollo IDs for the users who own the deals you want to include in the results. A deal only needs to be owned by 1 of the users you add. <br><br>To find user IDs, call the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\">get a list of users endpoint</a>. <br><br>Example: `66302798d03b9601c7934ebf`",
      "opportunity_stage_ids[]": "The Apollo IDs for the deal stages you want to include in the results. A deal only needs to be in 1 of the stages you add. <br><br>To find stage IDs, call the <a href=\"https://docs.apollo.io/reference/list-deal-stages\">list deal stages endpoint</a>. <br><br>Example: `6095a710bd01d100a506d4b1`",
      "not_opportunity_stage_ids[]": "Exclude deals in any of these stages, identified by Apollo stage ID. This is the counterpart to `opportunity_stage_ids[]`. <br><br>Example: `6095a710bd01d100a506d4b2`",
      "opportunity_pipeline_ids[]": "The Apollo IDs for the pipelines whose deals you want to include in the results. A deal only needs to be in 1 of the pipelines you add. <br><br>To find pipeline IDs, call the <a href=\"https://docs.apollo.io/reference/list-deal-stages\">list deal stages endpoint</a> and identify the `opportunity_pipeline_id` value for the stages in each pipeline. <br><br>Example: `6095a710bd01d100a506d4a9`",
      "opportunity_is_closed": "Set to `true` to return only closed deals, or `false` to return only open deals. Leave this parameter out to return both. <br><br>Example: `false`",
      "opportunity_amount_range[min]": "The minimum deal amount. Use this parameter in combination with `opportunity_amount_range[max]` to set an amount range. Apollo compares amounts in your team's default currency. <br><br>Do not enter currency symbols or commas in the figure. <br><br>Example: `10000`",
      "opportunity_amount_range[max]": "The maximum deal amount. Use this parameter in combination with `opportunity_amount_range[min]` to set an amount range. Apollo compares amounts in your team's default currency. <br><br>Do not enter currency symbols or commas in the figure. <br><br>Example: `50000`",
      "opportunity_close_date_range[min]": "The earliest estimated close date for deals to include in the results. Use this parameter in combination with `opportunity_close_date_range[max]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-01-01`",
      "opportunity_close_date_range[max]": "The latest estimated close date for deals to include in the results. Use this parameter in combination with `opportunity_close_date_range[min]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-03-31`",
      "opportunity_created_at_date_range[min]": "The earliest date the deals were created. Use this parameter in combination with `opportunity_created_at_date_range[max]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-01-01`",
      "opportunity_created_at_date_range[max]": "The latest date the deals were created. Use this parameter in combination with `opportunity_created_at_date_range[min]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-03-31`",
      "opportunity_updated_at[min]": "The earliest date the deals were last updated. Use this parameter in combination with `opportunity_updated_at[max]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-01-01`",
      "opportunity_updated_at[max]": "The latest date the deals were last updated. Use this parameter on its own to find deals that have not been updated since a date, or in combination with `opportunity_updated_at[min]` to set a date range. Use the `YYYY-MM-DD` format. <br><br>Example: `2026-03-31`",
      "sort_by_field": "Sort the deals by 1 of the following options. Results are sorted in descending order unless you set `sort_ascending` to `true`. <ul> <li> `opportunity_created_at`: The most recently created deals first. This is the default. </li> <li> `opportunity_updated_at`: The most recently updated deals first. </li> <li> `opportunity_close_date`: The latest estimated close dates first. </li> <li> `amount`: The largest deal values first. </li> <li> `is_closed`: Deals that have been closed first. </li> <li> `is_won`: Deals that have been won first. </li> </ul>",
      "sort_ascending": "Set to `true` to sort the results in ascending order, which reverses the order described for each `sort_by_field` option. Defaults to `false`. <br><br>Example: `true`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. The maximum value is `100`, and the default is `25`. <br><br>Example: `10`"
    }
  },
  "view-deal": {
    "accessPath": [
      "viewDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/opportunities/{opportunity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "opportunity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View deal",
    "parameterDescriptions": {
      "opportunity_id": "The ID for the deal you want to view. <br><br>Each deal in the Apollo database is assigned a unique ID. To find deal IDs, call the <a href=\"https://docs.apollo.io/reference/list-all-deals\" target=\"_blank\">list all deals endpoint</a> and identify the value for `id` for the desired deal. <br><br>Example: `66e09ea8e3cfcf01b2208ec7`"
    }
  },
  "update-deal": {
    "accessPath": [
      "updateDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "owner_id",
      "name",
      "amount",
      "opportunity_stage_id",
      "closed_date",
      "typed_custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/opportunities/{opportunity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "opportunity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update deal",
    "parameterDescriptions": {
      "opportunity_id": "The ID for the deal you want to update. <br><br>Each deal in the Apollo database is assigned a unique ID. To find deal IDs, call the <a href=\"https://docs.apollo.io/reference/list-all-deals\" target=\"_blank\">list all deals endpoint</a> and identify the value for `id` for the desired deal. <br><br>Example: `66e09ea8e3cfcf01b2208ec7`"
    }
  },
  "list-deal-stages": {
    "accessPath": [
      "listDealStages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/opportunity_stages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List deal stages"
  },
  "search-for-sequences": {
    "accessPath": [
      "searchForSequences"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q_name",
      "page",
      "per_page"
    ],
    "description": "Search for sequences",
    "parameterDescriptions": {
      "q_name": "Add keywords to narrow the search of the sequences in your team's Apollo account. <br><br>Keywords should directly match at least part of a sequence's name. For example, searching the keyword `marketing` might return the result `NY Marketing Sequence`, but not `NY Marketer Conference 2025 attendees`. <br><br>This parameter only searches sequence names, not other sequence fields. <br><br>Example: `marketing conference attendees`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "add-contacts-to-sequence": {
    "accessPath": [
      "addContactsToSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/{sequence_id}/add_contact_ids",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sequence_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "emailer_campaign_id",
      "contact_ids[]",
      "label_names[]",
      "send_email_from_email_account_id",
      "send_email_from_email_address",
      "sequence_no_email",
      "sequence_unverified_email",
      "sequence_job_change",
      "sequence_active_in_other_campaigns",
      "sequence_finished_in_other_campaigns",
      "sequence_same_company_in_same_campaign",
      "contacts_without_ownership_permission",
      "add_if_in_queue",
      "contact_verification_skipped",
      "user_id",
      "status",
      "auto_unpause_at"
    ],
    "description": "Add contacts to a sequence",
    "parameterDescriptions": {
      "sequence_id": "The Apollo ID for the sequence to which you want to add contacts. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the `id` value for the sequence. <br><br>Example: `66e9e215ece19801b219997f`",
      "emailer_campaign_id": "The same ID as the `sequence_id`. <br><br>Example: `66e9e215ece19801b219997f`",
      "contact_ids[]": "The Apollo IDs for the contacts that you want to add to the sequence. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`<br><br>Note: Either `contact_ids[]` or `label_names[]` must be provided.",
      "label_names[]": "Alternative to `contact_ids[]`. Array of label names to identify contacts to add to the sequence. Contacts with these labels will be added to the sequence. <br><br>Note: Either `contact_ids[]` or `label_names[]` must be provided.",
      "send_email_from_email_account_id": "The Apollo ID(s) for the email account(s) used to send to contacts you add to the sequence. Accepts either one id as a string, or multiple ids as an array of strings (multi-mailbox / rotation). To find email account IDs, call the <a href=\"https://docs.apollo.io/reference/get-a-list-of-email-accounts\" target=\"_blank\">get a list of email accounts endpoint</a> and identify the `id` value for each email account. <br><br>Examples: `6633baaece5fbd01c791d7ca` (string) or `[\"6633baaece5fbd01c791d7ca\", \"6633baaece5fbd01c791d7cb\"]` (array).",
      "send_email_from_email_address": "Optional specific email address to send from within the email account.",
      "sequence_no_email": "Set to `true` if you want to add contacts to the sequence even if they do not have an email address.",
      "sequence_unverified_email": "Set to `true` if you want to add contacts to the sequence if they have an unverified email address.",
      "sequence_job_change": "Set to `true` if you want to add contacts to the sequence even if they have recently changed jobs.",
      "sequence_active_in_other_campaigns": "Set to `true` if you want to add contacts to the sequence even if they have been added to other sequences. This parameter does not differentiate between active and paused sequences.\n\nThis parameter does not override your workspace's enrollment criteria. If an admin turned on the rule to skip contacts that are active in other sequences, Apollo skips these contacts with the reason `enrollment_criteria_active_in_other_sequence`, even when this parameter is `true`.",
      "sequence_finished_in_other_campaigns": "Set to `true` if you want to add contacts to the sequence if they have been marked as `finished` in another sequence.",
      "sequence_same_company_in_same_campaign": "Set to `true` if you want to add contacts to the sequence even if other contacts from the same company are already in the sequence.",
      "contacts_without_ownership_permission": "Set to `true` if you want to add contacts even if you don't have ownership permission for them.",
      "add_if_in_queue": "Set to `true` if you want to add contacts even if they are currently in the queue for processing.",
      "contact_verification_skipped": "Set to `true` if you want to skip contact verification during the addition process.",
      "user_id": "The ID for the user in your team's Apollo account. <br><br>This is the user taking the action to add contacts to a sequence. When the sequence is updated, the activity log shows the user that added the contacts. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `66302798d03b9601c7934ebf`",
      "status": "Initial status for added contacts. When set to `paused` along with `auto_unpause_at`, enables scheduled addition of contacts.",
      "auto_unpause_at": "DateTime when paused contacts should be automatically unpaused. Must be used with `status=paused`. Format: ISO 8601 datetime string."
    }
  },
  "update-contact-status-sequence": {
    "accessPath": [
      "updateContactStatusSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/remove_or_stop_contact_ids",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "emailer_campaign_ids[]",
      "contact_ids[]",
      "mode"
    ],
    "description": "Update contact status in a sequence",
    "parameterDescriptions": {
      "emailer_campaign_ids[]": "The Apollo IDs for the sequences that you want to update. If you add multiple sequences, you will update the status of the contacts across the chosen sequences. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the `id` value for the sequence. <br><br>Example: `66e9e215ece19801b219997f`",
      "contact_ids[]": "The Apollo IDs for the contacts in the sequences. These are the contacts whose sequence status you want to update. <br><br>To find contact IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-contacts\" target=\"_blank\">search for contacts endpoint</a> and identify the `id` value for the contact. <br><br>Example: `66e34b81740c50074e3d1bd4`",
      "mode": "Choose 1 of the following options to update the sequence status of the contacts:   <ul> <li> `mark_as_finished`: Mark the contacts as having finished the sequence. </li> <li> `remove`: Remove the contacts from the sequence. </li> <li> `stop`: Indicate that the contacts progress in the sequence has halted.  </li> </ul>"
    }
  },
  "create-sequence": {
    "accessPath": [
      "createSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "permissions",
      "active",
      "emailer_schedule_id",
      "user_id",
      "label_names",
      "folder_id",
      "sequence_by_exact_daytime",
      "max_emails_per_day",
      "mark_finished_if_reply",
      "mark_finished_if_click",
      "mark_finished_if_interested",
      "mark_paused_if_ooo",
      "days_to_wait_before_mark_as_response",
      "create_task_if_email_open",
      "email_open_trigger_task_threshold",
      "same_account_reply_delay_days",
      "excluded_account_stage_ids",
      "excluded_contact_stage_ids",
      "ignore_apollo_global_email_bounce_list",
      "sequence_ruleset_id",
      "emailer_steps"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sequences",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a sequence"
  },
  "update-sequence": {
    "accessPath": [
      "updateSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "active",
      "creation_type",
      "permissions",
      "sharing_permission",
      "user_id",
      "emailer_schedule_id",
      "label_names",
      "max_emails_per_day",
      "same_account_reply_delay_days",
      "cc_emails",
      "bcc_emails",
      "emailer_steps"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/sequences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a sequence",
    "parameterDescriptions": {
      "id": "The Apollo ID for the sequence that you want to update. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the `id` value for the sequence. <br><br>Example: `66e34b81740c50074e3d1bd4`"
    }
  },
  "create-a-task": {
    "accessPath": [
      "createATask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "contact_id",
      "type",
      "priority",
      "status",
      "due_at",
      "title",
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a task"
  },
  "bulk-create-tasks": {
    "accessPath": [
      "bulkCreateTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "contact_ids",
      "type",
      "priority",
      "status",
      "due_at",
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/bulk_create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk create tasks"
  },
  "get-a-task": {
    "accessPath": [
      "getATask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a task",
    "parameterDescriptions": {
      "id": "The Apollo ID for the task. <br><br>To find task IDs, call the <a href=\"https://docs.apollo.io/reference/search-tasks\">search for tasks endpoint</a> and identify the `id` value for the task. <br><br>Example: `67a1b2c3d4e5f60001234567`"
    }
  },
  "update-a-task": {
    "accessPath": [
      "updateATask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_id",
      "creator_id",
      "contact_id",
      "note",
      "type",
      "priority",
      "priority_cd",
      "status",
      "due_at",
      "title",
      "call_script",
      "relevant_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/tasks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a task",
    "parameterDescriptions": {
      "id": "The Apollo ID for the task. <br><br>To find task IDs, call the <a href=\"https://docs.apollo.io/reference/search-tasks\">search for tasks endpoint</a> and identify the `id` value for the task. <br><br>Example: `67a1b2c3d4e5f60001234567`"
    }
  },
  "complete-a-task": {
    "accessPath": [
      "completeATask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{id}/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Complete a task",
    "parameterDescriptions": {
      "id": "The Apollo ID for the task. <br><br>To find task IDs, call the <a href=\"https://docs.apollo.io/reference/search-tasks\">search for tasks endpoint</a> and identify the `id` value for the task. <br><br>Example: `67a1b2c3d4e5f60001234567`"
    }
  },
  "skip-a-task": {
    "accessPath": [
      "skipATask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "note",
      "on_task_page"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{id}/skip",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Skip a task",
    "parameterDescriptions": {
      "id": "The Apollo ID for the task. <br><br>To find task IDs, call the <a href=\"https://docs.apollo.io/reference/search-tasks\">search for tasks endpoint</a> and identify the `id` value for the task. <br><br>Example: `67a1b2c3d4e5f60001234567`"
    }
  },
  "search-tasks": {
    "accessPath": [
      "searchTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort_by_field",
      "open_factor_names[]",
      "page",
      "per_page"
    ],
    "description": "Search for tasks",
    "parameterDescriptions": {
      "sort_by_field": "Sort the tasks by 1 of the following options:  <ul> <li> `task_due_at`: The most future-dated first. </li> <li> `task_priority`: The highest priority first. </li> </ul>",
      "open_factor_names[]": "Enter `task_types` for this parameter to return a count of tasks by task type. <br><br>When used, the response includes a `\"task_types\": []` array with a `\"count\"` value for each task type.",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "create-an-email-draft": {
    "accessPath": [
      "createAnEmailDraft"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contact_id",
      "subject",
      "body_html",
      "recipients",
      "in_response_to_emailer_message_id",
      "emailer_template_id",
      "attachment_ids",
      "enable_tracking",
      "outreach_task_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an email draft"
  },
  "send-email-now": {
    "accessPath": [
      "sendEmailNow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "surface"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_messages/{id}/send_now",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send email now",
    "parameterDescriptions": {
      "id": "The Apollo ID of the email message to send. This is the `id` returned when you create an email draft. <br><br>Example: `66e8cc45028aed019c25d724`"
    }
  },
  "get-email-content": {
    "accessPath": [
      "getEmailContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ids",
      "body_format"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_messages/get_content",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get email content"
  },
  "check-email-send-status": {
    "accessPath": [
      "checkEmailSendStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_messages/email_send_status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Check email send status"
  },
  "get-a-list-of-users": {
    "accessPath": [
      "getAListOfUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/users/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "per_page"
    ],
    "description": "Get a list of users",
    "parameterDescriptions": {
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "get-current-user-profile": {
    "accessPath": [
      "getCurrentUserProfile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/users/api_profile",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_credit_usage"
    ],
    "description": "Get current user profile",
    "parameterDescriptions": {
      "include_credit_usage": "Set to `true` to include credit usage and remaining credit details (lead, direct dial, export, AI, and power-up credits) in the response. Accepts boolean (`true`/`false`) or string (`\"true\"`/`\"false\"`) values. Defaults to `false`. <br><br>Example: `true`"
    }
  },
  "get-a-list-of-email-accounts": {
    "accessPath": [
      "getAListOfEmailAccounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/email_accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a list of email accounts"
  },
  "get-a-list-of-all-lists": {
    "accessPath": [
      "getAListOfAllLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a list of all lists"
  },
  "create-a-list": {
    "accessPath": [
      "createAList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "modality",
      "book_of_business"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a list"
  },
  "update-a-list": {
    "accessPath": [
      "updateAList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "book_of_business"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list",
    "parameterDescriptions": {
      "id": "The Apollo ID for the list you want to update.<br><br>To find list IDs, call the <a href=\"https://docs.apollo.io/reference/get-a-list-of-all-lists\">get a list of all lists endpoint</a> and identify the `id` value.<br><br>Example: `6612a4b7c8d9e0f123456789`"
    }
  },
  "add-records-to-a-list": {
    "accessPath": [
      "addRecordsToAList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity_ids",
      "label_names",
      "modality",
      "async"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels/add_entity_ids_to_label_names",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add records to a list"
  },
  "remove-records-from-a-list": {
    "accessPath": [
      "removeRecordsFromAList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity_ids",
      "label_names",
      "modality",
      "async"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels/remove_entity_ids_from_label_names",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove records from a list"
  },
  "get-a-list-of-fields": {
    "accessPath": [
      "getAListOfFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "source"
    ],
    "description": "Get a list of fields"
  },
  "create-a-custom-field": {
    "accessPath": [
      "createACustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "label",
      "modality",
      "type",
      "meta"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a custom field"
  },
  "update-a-custom-field": {
    "accessPath": [
      "updateACustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v1/fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a custom field"
  },
  "get_organizations{id}": {
    "accessPath": [
      "getOrganizationsId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/organizations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get complete company info",
    "parameterDescriptions": {
      "id": "The Apollo ID for the organization that you want to research. <br><br>To find organization IDs, call the <a href=\"https://docs.apollo.io/reference/organization-search#/\" target=\"_blank\">organization search endpoint</a> and identify the `organizaton_id` value for the organization. <br><br>Example: `5e66b6381e05b4008c8331b8`"
    }
  },
  "get_people{id}": {
    "accessPath": [
      "getPeopleId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/people/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get complete person info",
    "parameterDescriptions": {
      "id": "The Apollo ID for the person that you want to research. <br><br>To find person IDs, call the <a href=\"https://docs.apollo.io/reference/people-api-search\" target=\"_blank\">people search endpoint</a> and identify the `id` value for the person. <br><br>Example: `65f0a1b2c3d4e5f600012345`"
    }
  },
  "get_accounts{id}": {
    "accessPath": [
      "getAccountsId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/accounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View an account",
    "parameterDescriptions": {
      "id": "The Apollo ID for the account that you want to retrieve. <br><br>To find account IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-accounts#/\" target=\"_blank\">search for accounts endpoint</a> and identify the `id` value for the account. <br><br>Example: `6518c6184f20350001a0b9c0`"
    }
  },
  "get_phone_callssearch": {
    "accessPath": [
      "getPhoneCallssearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/phone_calls/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date_range[max]",
      "date_range[min]",
      "duration[max]",
      "duration[min]",
      "inbound",
      "user_ids[]",
      "contact_label_ids[]",
      "phone_call_purpose_ids[]",
      "phone_call_outcome_ids[]",
      "q_keywords",
      "page",
      "per_page"
    ],
    "description": "Search for calls",
    "parameterDescriptions": {
      "date_range[max]": "Set the upper bound of the date range you want to search. <br><br>Use this parameter in combination with the `date_range[min]` parameter. This date should fall after the `date_range[min]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-06-12`",
      "date_range[min]": "Set the lower bound of the date range you want to search. <br><br>Use this parameter in combination with the `date_range[max]` parameter. This date should fall before the `date_range[max]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-04-01`",
      "duration[max]": "Set the upper bound for the call duration you want to search. The duration should be seconds, not minutes or hours. <br><br>Use this parameter in combination with the `duration[min]` parameter. This number should be larger than `duration[min]`. <br><br>Example: `180`",
      "duration[min]": "Set the lower bound for the call duration you want to search. The duration should be seconds, not minutes or hours. <br><br>Use this parameter in combination with the `duration[max]` parameter. This number should be smallerr than `duration[min]`. <br><br>Example: `30`",
      "inbound": "Search for calls based on whether they were `incoming` (the prospect called your team) or `outgoing` (your team called the prospect).",
      "user_ids[]": "Find calls that included specific users in your team's Apollo account. You can add multiple users. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `67e33d527de088000daa60c4`",
      "contact_label_ids[]": "Find calls that included specific contacts. You can add multiple contacts. <br><br>In Apollo terminology, a contact is a person that your team has explicitly added to your database. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `67e33d527de088000daa60c4` 6708415f59d9c70001b2f852",
      "phone_call_purpose_ids[]": "Filter calls based on their purpose. <br><br>Call purposes are unique to your team's Apollo account. When you use the <b>Purpose</b> search filter for calls in the Apollo product, you can find the corresponding call purpose ID in the URL. <br><br>Example: `6095a710bd01d100a506d4cf`",
      "phone_call_outcome_ids[]": "Filter calls based on their outcome. <br><br>Call outcomes are unique to your team's Apollo account. When you use the <b>Disposition</b> search filter for calls in the Apollo product, you can find the corresponding call outcome ID in the URL. <br><br>Example: `6095a710bd01d100a506d4c5`",
      "q_keywords": "Add keywords to narrow the search of the calls in your team's Apollo account. <br><br>Example: `marketing conference attendees`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the page parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "get_emailstats": {
    "accessPath": [
      "getEmailstats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/emailer_messages/{id}/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Check email stats",
    "parameterDescriptions": {
      "id": "The ID for the email you want to view. <br><br>Each outreach email in Apollo is assigned a unique ID. To find email IDs, call the <a  href=\"https://docs.apollo.io/reference/search-for-outreach-emails\" target=\"_blank\">search for outreach emails endpoint</a> and identify the `id` value for the email. <br><br>Example: `684b2203a2ce950021cbf730`"
    }
  },
  "emailer_messages/search": {
    "accessPath": [
      "emailerMessages",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/emailer_messages/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "emailer_message_stats[]",
      "emailer_message_reply_classes[]",
      "user_ids[]",
      "email_account_id_and_aliases",
      "emailer_campaign_ids[]",
      "not_emailer_campaign_ids[]",
      "emailer_message_date_range_mode",
      "emailer_message_date_range[max]",
      "emailer_message_date_range[min]",
      "not_sent_reason_cds[]",
      "q_keywords",
      "page",
      "per_page"
    ],
    "description": "Search for outreach emails",
    "parameterDescriptions": {
      "emailer_message_stats[]": "Find emails based on their current status, such as whether they were delivered or opened. You can add multiple statuses. <br><br>Possible values include: <ul> <li> `delivered` </li> <li> `scheduled` </li> <li> `drafted` </li> <li> `not_opened` </li> <li> `opened` </li> <li> `clicked` </li> <li> `unsubscribed` </li> <li> `demoed` </li> <li> `bounced` </li> <li> `spam_blocked` </li> <li> `failed_other` </li> </ul>",
      "emailer_message_reply_classes[]": "Find emails based on the response sentiment of the recipient. This can include the recipient expressing interest in meeting or having a follow-up question. You can add multiple values.<br><br>Possible values include: <ul> <li> `willing_to_meet` </li> <li> `follow_up_question` </li> <li> `person_referral` </li> <li> `out_of_office` </li> <li> `already_left_company_or_not_right_person` </li> <li> `not_interested` </li> <li> `unsubscribe` </li> <li> `none_of_the_above` </li> </ul>",
      "user_ids[]": "Find emails sent by specific users in your team's Apollo account. You can add multiple users. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `66302798d03b9601c7934ebf`",
      "emailer_campaign_ids[]": "Search for emails that are included in specific sequences in your Apollo account. You can search multiple sequences. Any sequence not included in this parameter will be exclude from search results.<br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the `id` value for the sequence. <br><br>Example: `66e9e215ece19801b219997f`",
      "not_emailer_campaign_ids[]": "Exclude emails from specific sequences in your Apollo account. You can exclude multiple sequences. Any sequence not excluded using this parameter will be included in search results.<br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the `id` value for the sequence. <br><br>Example: `66e9e215ece19801b219997f`",
      "emailer_message_date_range_mode": "Use this parameter in combination with the `emailer_message_date_range[max]` and `emailer_message_date_range[min]` parameters. Find emails based on 1 of the following options: <ul> <li> `due_at`: When emails are scheduled to be delivered. </li> <li> `completed_at`: When emails were delivered. </li> </ul>",
      "emailer_message_date_range[max]": "Set the upper bound of the date range you want to search. <br><br>Use this parameter in combination with the `emailer_message_date_range[min]` and `emailer_message_date_range_mode` parameters. This date should fall after the `emailer_message_date_range[min]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-10-30`",
      "emailer_message_date_range[min]": "Set the lower bound of the date range you want to search. <br><br>Use this parameter in combination with the `emailer_message_date_range[max]` and `emailer_message_date_range_mode` parameters. This date should fall before the `emailer_message_date_range[max]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-10-30`",
      "not_sent_reason_cds[]": "Find emails based on the reason they were not sent. You can add multiple values.<br><br>Possible values include: <ul> <li> `contact_stage_safeguard` </li> <li> `same_account_reply` </li> <li> `account_stage_safeguard` </li> <li> `email_unverified` </li> <li> `snippets_missing` </li> <li> `personalized_opener_missing` </li> <li> `thread_reply_original_email_missing` </li> <li> `no_active_email_account` </li> <li> `email_format_invalid` </li> <li> `ownership_permission` </li> <li> `email_service_provider_delivery_failure` </li> <li> `sendgrid_dropped_email` </li> <li> `mailgun_dropped_email` </li> <li> `gdpr_compliance` </li> <li> `not_valid_hard_bounce_detected` <li> `other_safeguard` </li> <li> `new_job_change_detected` </li> <li> `email_on_global_bounce_list` </li> </ul>",
      "q_keywords": "Add keywords to narrow the search of the emails in your team's Apollo account. <br><br>Keywords should directly match at least part of an email's content. For example, searching the keyword `James` might return emails that were sent by `James Smith`. <br><br>Example: `Jane`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "validate-emails-and-phone-numbers": {
    "accessPath": [
      "validateEmailsAndPhoneNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "action",
      "action_type",
      "input_attributes",
      "webhook_url",
      "poll_only"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/enrich",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate Email Addresses and Phone Numbers"
  },
  "poll-webhook-result": {
    "accessPath": [
      "pollWebhookResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/webhook_result/{request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "request_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Poll webhook result",
    "parameterDescriptions": {
      "request_id": "For people enrichment and bulk people enrichment, pass the top-level <code>request_id_str</code> only when <code>phone_enrichment.status</code> is <code>pending</code>. Do not pass <code>phone_enrichment.request_id</code>. The value is a signed 64-bit integer represented as a string and can be positive or negative. <br><br>Example: <code>-9045486258674686251</code>"
    }
  },
  "view-credit-usage-stats": {
    "accessPath": [
      "viewCreditUsageStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/usage_stats/credit_usage_stats",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "View credit usage stats"
  },
  "post_apiusage": {
    "accessPath": [
      "postApiusage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/usage_stats/api_usage_stats",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "endpoints[]"
    ],
    "description": "View API usage stats and rate limits",
    "parameterDescriptions": {
      "endpoints[]": "The endpoints to report usage and rate limits for. Pass each endpoint as the path shown in the **API key access** row of its page, without a leading slash. If you omit this parameter, the response covers a fixed list of endpoints.<br><br>You can request up to 74 endpoints at a time. Each one must be an endpoint you can add to an API key.<br><br>Examples: `api/v1/accounts/show`; `api/v1/people/match`"
    }
  },
  "phonecalls_create": {
    "accessPath": [
      "phonecallsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/phone_calls",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "logged",
      "user_id[]",
      "contact_id",
      "account_id",
      "to_number",
      "from_number",
      "status",
      "start_time",
      "end_time",
      "duration",
      "phone_call_purpose_id",
      "phone_call_outcome_id",
      "note"
    ],
    "description": "Create call records",
    "parameterDescriptions": {
      "logged": "Set to `true` if you want to create an individual record for the phone call in Apollo.",
      "user_id[]": "Designate the caller in your team's Apollo account. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `67e33d527de088000daa60c4`",
      "contact_id": "Designate the contact that was called. <br><br>Use the <a href=\"https://docs.apollo.io/reference/search-for-contacts#/\" target=\"_blank\">search for contacts endpoint</a> to retrieve IDs for all of the contacts within your Apollo account. <br><br>Example: `66e34b81740c50074e3d1bd4`",
      "account_id": "Associate the call with an account. <br><br>Use the <a href=\"https://docs.apollo.io/reference/search-for-accounts#/\" target=\"_blank\">search for accounts endpoint</a> to retrieve IDs for all of the accounts within your Apollo account. <br><br>Example: `66e9abf95ac32901b20d1a0d`",
      "to_number": "The phone number that you dialed. <br><br>Example: `5555550164`",
      "from_number": "The phone number that dialed you. <br><br>Example: `5555550164`",
      "status": "The status of the phone call. Possible values include: <ul> <li>`queued`</li> <li>`ringing`</li> <li>`in-progress`</li> <li>`completed`</li> <li>`no_answer`</li> <li>`failed`</li> <li>`busy`</li></ul>",
      "start_time": "The time when the call started. <br><br>Your entry should adhere to the ISO 8601 date-time format. Apollo uses Greenwich Mean Time (GMT) by default. If you do not account for time zone differences, you could add a start time that falls on a different day than you intended. <br><br>The value you enter can either adhere to GMT, or you can adjust the time manually by specifying in hours and minutes how much you want to offset GMT. <br><br>Example: `2025-02-15T08:10:30Z`; `2025-03-25T10:15:30+05:00Z`",
      "end_time": "The time when the call ended. <br><br>Your entry should adhere to the ISO 8601 date-time format. Apollo uses Greenwich Mean Time (GMT) by default. If you do not account for time zone differences, you could add an end time that falls on a different day than you intended. <br><br>The value you enter can either adhere to GMT, or you can adjust the time manually by specifying in hours and minutes how much you want to offset GMT. <br><br>Example: `2025-05-15T08:10:30Z`; `2025-05-25T10:15:30+05:00Z`",
      "duration": "The duration of the call in seconds. Do not enter minutes. <br><br>Examples: `120`; `205`",
      "phone_call_purpose_id": "Assign a call purpose to the record. <br><br>Call purposes are unique to your team's Apollo account. When you use the <b>Purpose</b> search filter for calls in the Apollo product, you can find the corresponding call purpose ID in the URL. <br><br>Examples: `6095a710bd01d100a506d4cd`",
      "phone_call_outcome_id": "Assign a call outcome to the record. <br><br>Call outcomes are unique to your team's Apollo account. When you use the <b>Disposition</b> search filter for calls in the Apollo product, you can find the corresponding call outcome ID in the URL. <br><br>Examples: `6095a710bd01d100a506d4c5`",
      "note": "Add a note to the call record. <br><br>Example: `This lead is interested in learning more about our new product line.`"
    }
  },
  "put_phone_callsupdate": {
    "accessPath": [
      "putPhoneCallsupdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v1/phone_calls/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "logged",
      "user_id[]",
      "contact_id",
      "account_id",
      "to_number",
      "from_number",
      "status",
      "start_time",
      "end_time",
      "duration",
      "phone_call_purpose_id",
      "phone_call_outcome_id",
      "note"
    ],
    "description": "Update call records",
    "parameterDescriptions": {
      "logged": "Set to `true` if you want to create an individual record for the phone call in Apollo.",
      "user_id[]": "Designate the caller in your team's Apollo account. <br><br>Use the <a href=\"https://docs.apollo.io/reference/get-a-list-of-users\" target=\"_blank\">get a list of users endpoint</a> to retrieve IDs for all of the users within your Apollo account. <br><br>Example: `67e33d527de088000daa60c4`",
      "contact_id": "Designate the contact that was called. <br><br>Use the <a href=\"https://docs.apollo.io/reference/search-for-contacts#/\" target=\"_blank\">search for contacts endpoint</a> to retrieve IDs for all of the contacts within your Apollo account. <br><br>Example: `66e34b81740c50074e3d1bd4`",
      "account_id": "Associate the call with an account. <br><br>Use the <a href=\"https://docs.apollo.io/reference/search-for-accounts#/\" target=\"_blank\">search for accounts endpoint</a> to retrieve IDs for all of the accounts within your Apollo account. <br><br>Example: `66e9abf95ac32901b20d1a0d`",
      "to_number": "The phone number that you dialed. <br><br>Example: `5555550164`",
      "from_number": "The phone number that dialed you. <br><br>Example: `5555550164`",
      "status": "The status of the phone call. Possible values include: <ul> <li>`queued`</li> <li>`ringing`</li> <li>`in-progress`</li> <li>`completed`</li> <li>`no_answer`</li> <li>`failed`</li> <li>`busy`</li></ul>",
      "start_time": "The time when the call started. <br><br>Your entry should adhere to the ISO 8601 date-time format. Apollo uses Greenwich Mean Time (GMT) by default. If you do not account for time zone differences, you could add a start time that falls on a different day than you intended. <br><br>The value you enter can either adhere to GMT, or you can adjust the time manually by specifying in hours and minutes how much you want to offset GMT. <br><br>Example: `2025-02-15T08:10:30Z`; `2025-03-25T10:15:30+05:00Z`",
      "end_time": "The time when the call ended. <br><br>Your entry should adhere to the ISO 8601 date-time format. Apollo uses Greenwich Mean Time (GMT) by default. If you do not account for time zone differences, you could add an end time that falls on a different day than you intended. <br><br>The value you enter can either adhere to GMT, or you can adjust the time manually by specifying in hours and minutes how much you want to offset GMT. <br><br>Example: `2025-05-15T08:10:30Z`; `2025-05-25T10:15:30+05:00Z`",
      "duration": "The duration of the call in seconds. Do not enter minutes. <br><br>Examples: `120`; `205`",
      "phone_call_purpose_id": "Assign a call purpose to the record. <br><br>Call purposes are unique to your team's Apollo account. When you use the <b>Purpose</b> search filter for calls in the Apollo product, you can find the corresponding call purpose ID in the URL. <br><br>Examples: `6095a710bd01d100a506d4cd`",
      "phone_call_outcome_id": "Assign a call outcome to the record. <br><br>Call outcomes are unique to your team's Apollo account. When you use the <b>Disposition</b> search filter for calls in the Apollo product, you can find the corresponding call outcome ID in the URL. <br><br>Examples: `6095a710bd01d100a506d4c5`",
      "note": "Add a note to the call record. <br><br>Example: `This lead is interested in learning more about our new product line.`",
      "id": "The Apollo ID for the call record that you want to update. <br><br>To find call record IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-calls#/\" target=\"_blank\">search for calls endpoint</a> and identify the `id` value for the call record. <br><br>Example: `6859b0dd828b270021e69648`"
    }
  },
  "news_articles_search": {
    "accessPath": [
      "newsArticlesSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/news_articles/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_ids[]",
      "categories[]",
      "published_at[min]",
      "published_at[max]",
      "page",
      "per_page"
    ],
    "description": "News articles search",
    "parameterDescriptions": {
      "organization_ids[]": "The Apollo IDs for the companies you want to include in your search results. Each company in the Apollo database is assigned a unique ID. <br><br>To find IDs, call the <a href=\"https://docs.apollo.io/reference/organization-search\" target=\"_blank\">organization search endpoint</a> and identify the values for `organization_id`.  <br><br>Example: `5e66b6381e05b4008c8331b8`",
      "categories[]": "Filter your search to include only certain categories or sub-categories of news. Use the <b>News</b> search filter for companies within Apollo to uncover all possible categories and sub-categories. <br><br>Examples: `hires`; `investment`; `contract`",
      "published_at[min]": "Set the lower bound of the date range you want to search. <br><br>Use this parameter in combination with the `published_at[max]` parameter. This date should fall before the `published_at[max]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-02-15`",
      "published_at[max]": "Set the upper bound of the date range you want to search. <br><br>Use this parameter in combination with the `published_at[min]` parameter. This date should fall after the `published_at[min]` date. <br><br>The date should be formatted as `YYYY-MM-DD`. <br><br>Example: `2025-05-15`",
      "page": "The page number of the Apollo data that you want to retrieve. <br><br>Use this parameter in combination with the `per_page` parameter to make search results for navigable and improve the performance of the endpoint. <br><br>Example: `4`",
      "per_page": "The number of search results that should be returned for each page. Limiting the number of results per page improves the endpoint's performance. <br><br>Use the `page` parameter to search the different pages of data. <br><br>Example: `10`"
    }
  },
  "get-contact-sequence-activity": {
    "accessPath": [
      "getContactSequenceActivity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contact_id",
      "sequence_id",
      "per_page"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/activity_feed",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get contact sequence activity"
  },
  "approve-sequence": {
    "accessPath": [
      "approveSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/{sequence_id}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sequence_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Activate a sequence",
    "parameterDescriptions": {
      "sequence_id": "The Apollo ID for the sequence that you want to activate. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the <code>id</code> value for the sequence. <br><br>Example: <code>66e9e215ece19801b219997f</code>"
    }
  },
  "abort-sequence": {
    "accessPath": [
      "abortSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/{sequence_id}/abort",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sequence_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deactivate a sequence",
    "parameterDescriptions": {
      "sequence_id": "The Apollo ID for the sequence that you want to deactivate. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the <code>id</code> value for the sequence. <br><br>Example: <code>66e9e215ece19801b219997f</code>"
    }
  },
  "archive-sequence": {
    "accessPath": [
      "archiveSequence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/emailer_campaigns/{sequence_id}/archive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sequence_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive a sequence",
    "parameterDescriptions": {
      "sequence_id": "The Apollo ID for the sequence that you want to archive. <br><br>To find sequence IDs, call the <a href=\"https://docs.apollo.io/reference/search-for-sequences\" target=\"_blank\">search for sequences endpoint</a> and identify the <code>id</code> value for the sequence. <br><br>Example: <code>66e9e215ece19801b219997f</code>"
    }
  },
  "get-a-list-of-notes": {
    "accessPath": [
      "getAListOfNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "contact_id",
      "account_id",
      "opportunity_id",
      "calendar_event_id",
      "conversation_id",
      "conversation_ids",
      "contact_ids",
      "start_date",
      "sort_by_field",
      "sort_direction",
      "skip",
      "limit"
    ],
    "description": "Get a list of notes",
    "parameterDescriptions": {
      "contact_id": "The ID of the contact whose notes you want to retrieve. <br><br>Example: `60a5c0b8e4b0c7001c4f1234`",
      "account_id": "The ID of the account whose notes you want to retrieve. <br><br>Example: `60a5c0b8e4b0c7001c4f5678`",
      "opportunity_id": "The ID of the opportunity whose notes you want to retrieve. <br><br>Example: `60a5c0b8e4b0c7001c4f9012`",
      "calendar_event_id": "The ID of the calendar event whose notes you want to retrieve. <br><br>Example: `60a5c0b8e4b0c7001c4f3456`",
      "conversation_id": "The ID of the conversation whose notes you want to retrieve. <br><br>Example: `60a5c0b8e4b0c7001c4f7890`",
      "conversation_ids": "An array of conversation IDs to filter notes by multiple conversations.",
      "contact_ids": "An array of contact IDs to filter notes by multiple contacts.",
      "start_date": "Filter notes created on or after this date. Must be a valid date string. <br><br>Example: `2024-01-01`",
      "sort_by_field": "The field to sort results by. Defaults to `created_at`.",
      "sort_direction": "The direction to sort results. Defaults to `desc`.",
      "skip": "The number of notes to skip for pagination. Must be a non-negative integer. Defaults to `0`.",
      "limit": "The maximum number of notes to return per request. Defaults to `25`. Maximum value is `100`."
    }
  },
  "get-website-visitor-domain-aggregates": {
    "accessPath": [
      "getWebsiteVisitorDomainAggregates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/website_visitors/domain_aggregates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "domain",
      "from",
      "to"
    ],
    "description": "Get Website Visitor Domain Aggregates",
    "parameterDescriptions": {
      "organization_id": "The Apollo ID of the visiting company. Use the company's <code>id</code> from <a href=\"https://docs.apollo.io/reference/organization-search\">company search</a>. The company must have computed website visitor data in your workspace. Example: <code>5f7e2b9c8a1d4e0012ab34cd</code>.",
      "domain": "The tracked domain whose visits to retrieve, matching its value in your workspace. Required when the difference between <code>from</code> and <code>to</code> is under 90 days, including when both dates are omitted. Ignored for ranges of 90 days or more, which return every domain in the company's stored visitor summary. Example: <code>example.com</code>.",
      "from": "The start date in <code>YYYYMMDD</code> format, inclusive for ranges under 90 days. Defaults to 30 days before today. For ranges of 90 days or more, the dates select the stored summary mode and do not filter its results. Example: <code>20261101</code>.",
      "to": "The end date in <code>YYYYMMDD</code> format, inclusive for ranges under 90 days. Defaults to today. For ranges of 90 days or more, the dates select the stored summary mode and do not filter its results. Example: <code>20261130</code>."
    }
  },
  "sync-report": {
    "accessPath": [
      "syncReport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metrics",
      "group_by",
      "pivot_group_by",
      "sorts",
      "filters",
      "group_by_totals_selected",
      "pivot_group_by_totals_selected",
      "date_ranges",
      "skip_group_by_values",
      "min_ratio_denominator"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/reports/sync_report",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query analytics report"
  },
  "search-conversations": {
    "accessPath": [
      "searchConversations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "page",
      "num_fetch_result",
      "conversation_type",
      "account_id",
      "contact_ids",
      "tag_ids",
      "tracker_ids",
      "organization_ids",
      "date_range",
      "scorecard_template_id",
      "scorecard_max_rating",
      "sort_by_field",
      "enforce_contact_boundary"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/conversations/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search conversations"
  },
  "get-conversations-info": {
    "accessPath": [
      "getConversationsInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/conversations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get conversations info",
    "parameterDescriptions": {
      "id": "The conversation ID. Supports an optional share ID in the format <code>id_shareid</code>"
    }
  },
  "export-conversations": {
    "accessPath": [
      "exportConversations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "start_time",
      "end_time",
      "email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/conversations/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Export conversations"
  },
  "get-conversations-export": {
    "accessPath": [
      "getConversationsExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/conversations/export/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get conversations export",
    "parameterDescriptions": {
      "id": "The export ID returned by the export conversations endpoint."
    }
  }
} satisfies ToolRuntimeMetadataMap;
