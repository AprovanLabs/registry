import type { CopilotOrganizationContentExclusionDetails, CopilotOrganizationDetails, CopilotSeatDetails, CopilotUsageMetrics1DayReport, CopilotUsageMetrics28DayReport, MinimalRepository } from "./schemas.js";

export type CopilotOperations = {
  /**
   * Use this endpoint to retrieve download links for the Copilot enterprise usage metrics report for a specific day. The report provides comprehensive usage data for Copilot features across the enterprise.  The report contains aggregated metrics for the specified day, including usage statistics for various Copilot features, user engagement data, and feature adoption metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed. Reports are available starting from October 10, 2025, and historical data can be accessed for up to 1 year from the current date.  Enterprise owners, billing managers, and authorized users with fine-grained "View Enterprise Copilot Metrics" permission can retrieve Copilot metrics reports for the enterprise. OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-enterprise-usage-metrics-for-a-specific-day
   */
  copilotEnterpriseOneDayUsageMetrics: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the latest 28-day enterprise Copilot usage metrics report. The report provides comprehensive usage data for Copilot features across the enterprise.  The report contains aggregated metrics for the previous 28 days, including usage statistics for various Copilot features, user engagement data, and feature adoption metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date range covered by the report. The report covers a complete 28-day period ending on the most recent day for which data has been processed.  Enterprise owners, billing managers, and authorized users with fine-grained "View Enterprise Copilot Metrics" permission can retrieve Copilot metrics reports for the enterprise. OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-enterprise-usage-metrics
   */
  copilotEnterpriseUsageMetrics: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<CopilotUsageMetrics28DayReport>;

  /**
   * Use this endpoint to retrieve download links for the Copilot enterprise user-teams report for a specific day. The report provides user-team join data for Copilot across the enterprise, with one entry per user-team pair.  The report contains user-team membership data for the specified day, enabling consumers to join with the existing enterprise user reports to compute team-level usage metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed.  Enterprise owners, billing managers, and authorized users with fine-grained "View Enterprise Copilot Metrics" permission can retrieve Copilot metrics reports for the enterprise. OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-enterprise-user-teams-report-for-a-specific-day
   */
  copilotEnterpriseUserTeamsOneDayReport: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the Copilot user usage metrics report for a specific day. The report provides detailed user-level usage data and engagement metrics for Copilot features across the enterprise.  The report contains user-specific metrics for the specified day, including individual user engagement statistics, feature usage patterns, and adoption metrics broken down by user. This report allows authorized users to analyze Copilot usage at the user level to understand adoption patterns and identify opportunities for increased engagement.  Reports are generated daily and made available for download through signed URLs with a limited expiration time. The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed. Reports are available starting from October 10, 2025, and historical data can be accessed for up to 1 year from the current date.  Enterprise owners, billing managers, and authorized users with fine-grained "View Enterprise Copilot Metrics" permission can retrieve Copilot metrics reports for the enterprise. OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-users-usage-metrics-for-a-specific-day
   */
  copilotUsersOneDayUsageMetrics: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the latest 28-day enterprise users Copilot usage metrics report. The report provides detailed user-level usage data and engagement metrics for Copilot features across the enterprise.  The report contains user-specific metrics for the previous 28 days, including individual user engagement statistics, feature usage patterns, and adoption metrics broken down by user. This report allows authorized users to analyze Copilot usage at the user level to understand adoption patterns and identify opportunities for increased engagement.  Reports are generated daily and made available for download through signed URLs with a limited expiration time. The response includes download links to the report files, along with the specific date range covered by the report. The report covers a complete 28-day period ending on the most recent day for which data has been processed.  Enterprise owners, billing managers, and authorized users with fine-grained "View Enterprise Copilot Metrics" permission can retrieve Copilot metrics reports for the enterprise. OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-users-usage-metrics
   */
  copilotUsersUsageMetrics: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<CopilotUsageMetrics28DayReport>;

  /**
   * Sets the policy for Copilot cloud agent usage across an enterprise.  Enterprise owners can configure whether Copilot cloud agent is enabled for all organizations, disabled for all organizations, configured by individual organization admins, or enabled for selected organizations only.  Only enterprise owners can set the coding agent policy for their enterprise.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#set-the-coding-agent-policy-for-an-enterprise
   */
  setEnterpriseCodingAgentPolicy: (input: {
    /** The policy state for Copilot cloud agent in the enterprise. Can be one of `enabled_for_all_orgs`, `disabled_for_all_orgs`, `enabled_for_selected_orgs`, or `configured_by_org_admins`. */
    policy_state: "enabled_for_all_orgs" | "disabled_for_all_orgs" | "enabled_for_selected_orgs" | "configured_by_org_admins";
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<undefined>;

  /**
   * Enables Copilot cloud agent for the specified organizations within the enterprise.  The enterprise's coding agent policy must be set to `enabled_for_selected_orgs` before using this endpoint. Organizations can be specified by login or matched via custom properties.  Only organizations that have Copilot enabled and belong to the enterprise will be affected.  Only enterprise owners can add organizations to the coding agent policy.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#add-organizations-to-the-enterprise-coding-agent-policy
   */
  addOrganizationsToEnterpriseCodingAgentPolicy: (input: {
    /** List of organization logins within the enterprise to enable Copilot cloud agent for. */
    organizations?: (string)[];
    /** List of custom property filters to match organizations. Organizations matching any of the specified property name/value pairs will be included. This is a one-time operation, setting the property on an organization in the future will not automatically update its coding agent policy. */
    custom_properties?: ({ property_name: string; values: (string)[] })[];
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<undefined>;

  /**
   * Disables Copilot cloud agent for the specified organizations within the enterprise.  The enterprise's coding agent policy must be set to `enabled_for_selected_orgs` before using this endpoint. Organizations can be specified by login or matched via custom properties.  Only organizations that have Copilot enabled and belong to the enterprise will be affected.  Only enterprise owners can remove organizations from the coding agent policy.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:enterprise` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#remove-organizations-from-the-enterprise-coding-agent-policy
   */
  removeOrganizationsFromEnterpriseCodingAgentPolicy: (input: {
    /** List of organization logins within the enterprise to disable Copilot cloud agent for. */
    organizations?: (string)[];
    /** List of custom property filters to match organizations. Organizations matching any of the specified property name/value pairs will be included. This is a one-time operation, setting the property on an organization in the future will not automatically update its coding agent policy. */
    custom_properties?: ({ property_name: string; values: (string)[] })[];
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<undefined>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Gets information about an organization's Copilot subscription, including seat breakdown and feature policies. To configure these settings, go to your organization's settings on GitHub.com. For more information, see "[Managing policies for Copilot in your organization](https://docs.github.com/copilot/managing-copilot/managing-policies-for-copilot-business-in-your-organization)."  Only organization owners can view details about the organization's Copilot Business or Copilot Enterprise subscription.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#get-copilot-seat-information-and-settings-for-an-organization
   */
  getCopilotOrganizationDetails: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CopilotOrganizationDetails>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Lists all Copilot seats for which an organization with a Copilot Business or Copilot Enterprise subscription is currently being billed. Only organization owners can view assigned seats.  Each seat object contains information about the assigned user's most recent Copilot activity. Users must have telemetry enabled in their IDE for Copilot in the IDE activity to be reflected in `last_activity_at`. For more information about activity data, see [Metrics data properties for GitHub Copilot](https://docs.github.com/copilot/reference/metrics-data).  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#list-all-copilot-seat-assignments-for-an-organization
   */
  listCopilotSeats: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
  }) => Promise<{ total_seats?: number; seats?: (CopilotSeatDetails)[] }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Purchases a GitHub Copilot seat for all users within each specified team. The organization will be billed for each seat based on the organization's Copilot plan. For more information about Copilot pricing, see "[About billing for GitHub Copilot in your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-the-copilot-subscription-for-your-organization/about-billing-for-github-copilot-in-your-organization)."  Only organization owners can purchase Copilot seats for their organization members. The organization must have a Copilot Business or Copilot Enterprise subscription and a configured suggestion matching policy. For more information about setting up a Copilot subscription, see "[Subscribing to Copilot for your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-the-copilot-subscription-for-your-organization/subscribing-to-copilot-for-your-organization)." For more information about setting a suggestion matching policy, see "[Managing policies for Copilot in your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/setting-policies-for-copilot-in-your-organization/managing-policies-for-copilot-in-your-organization#policies-for-suggestion-matching)."  The response contains the total number of new seats that were created and existing seats that were refreshed.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#add-teams-to-the-copilot-subscription-for-an-organization
   */
  addCopilotSeatsForTeams: (input: {
    /** List of team names within the organization to which to grant access to GitHub Copilot. */
    selected_teams: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ seats_created: number }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Sets seats for all members of each team specified to "pending cancellation". This will cause the members of the specified team(s) to lose access to GitHub Copilot at the end of the current billing cycle unless they retain access through another team. For more information about disabling access to Copilot, see "[Revoking access to Copilot for members of your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-access-to-github-copilot-in-your-organization/revoking-access-to-copilot-for-members-of-your-organization)."  Only organization owners can cancel Copilot seats for their organization members.  The response contains the total number of seats set to "pending cancellation".  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#remove-teams-from-the-copilot-subscription-for-an-organization
   */
  cancelCopilotSeatAssignmentForTeams: (input: {
    /** The names of teams from which to revoke access to GitHub Copilot. */
    selected_teams: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ seats_cancelled: number }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Purchases a GitHub Copilot seat for each user specified. The organization will be billed for each seat based on the organization's Copilot plan. For more information about Copilot pricing, see "[About billing for GitHub Copilot in your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-the-copilot-subscription-for-your-organization/about-billing-for-github-copilot-in-your-organization)."  Only organization owners can purchase Copilot seats for their organization members. The organization must have a Copilot Business or Copilot Enterprise subscription and a configured suggestion matching policy. For more information about setting up a Copilot subscription, see "[Subscribing to Copilot for your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-the-copilot-subscription-for-your-organization/subscribing-to-copilot-for-your-organization)." For more information about setting a suggestion matching policy, see "[Managing policies for Copilot in your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/setting-policies-for-copilot-in-your-organization/managing-policies-for-copilot-in-your-organization#policies-for-suggestion-matching)."  The response contains the total number of new seats that were created and existing seats that were refreshed.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#add-users-to-the-copilot-subscription-for-an-organization
   */
  addCopilotSeatsForUsers: (input: {
    /** The usernames of the organization members to be granted access to GitHub Copilot. */
    selected_usernames: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ seats_created: number }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Sets seats for all users specified to "pending cancellation". This will cause the specified users to lose access to GitHub Copilot at the end of the current billing cycle unless they retain access through team membership. For more information about disabling access to Copilot, see "[Revoking access to Copilot for members of your organization](https://docs.github.com/copilot/managing-copilot/managing-github-copilot-in-your-organization/managing-access-to-github-copilot-in-your-organization/revoking-access-to-copilot-for-members-of-your-organization)."  Only organization owners can cancel Copilot seats for their organization members.  The response contains the total number of seats set to "pending cancellation".  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `admin:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#remove-users-from-the-copilot-subscription-for-an-organization
   */
  cancelCopilotSeatAssignmentForUsers: (input: {
    /** The usernames of the organization members for which to revoke access to GitHub Copilot. */
    selected_usernames: (string)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ seats_cancelled: number }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Gets information about which repositories in an organization have been enabled or disabled for the Copilot cloud agent.  Organization owners can configure whether Copilot cloud agent is enabled for all repositories, selected repositories, or no repositories owned by organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#get-copilot-cloud-agent-permissions-for-an-organization
   */
  getCopilotCodingAgentPermissionsOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ enabled_repositories: "all" | "selected" | "none"; selected_repositories_url?: string }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Sets the policy for which repositories in an organization can use Copilot cloud agent.  Organization owners can configure whether Copilot cloud agent is enabled for all repositories, selected repositories, or no repositories owned by the organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#set-copilot-cloud-agent-permissions-for-an-organization
   */
  setCopilotCodingAgentPermissionsOrganization: (input: {
    /** The policy for which repositories can use Copilot cloud agent. Can be one of `all`, `selected`, or `none`. */
    enabled_repositories: "all" | "selected" | "none";
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Lists the selected repositories that are enabled for Copilot cloud agent in an organization.  Organization owners can use this endpoint when the coding agent repository policy is set to `selected` to see which repositories have been enabled.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#list-repositories-enabled-for-copilot-cloud-agent-in-an-organization
   */
  listCopilotCodingAgentSelectedRepositoriesForOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; repositories: (MinimalRepository)[] }>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Replaces the list of selected repositories that are enabled for Copilot cloud agent in an organization. This method can only be called when the cloud agent repository policy is set to `selected`.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#set-selected-repositories-for-copilot-cloud-agent-in-an-organization
   */
  setCopilotCodingAgentSelectedRepositoriesForOrganization: (input: {
    /** List of repository IDs to enable for Copilot cloud agent. */
    selected_repository_ids: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Adds a repository to the list of selected repositories enabled for Copilot cloud agent in an organization. This method can only be called when the cloud agent repository policy is set to `selected`.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#enable-a-repository-for-copilot-cloud-agent-in-an-organization
   */
  enableCopilotCodingAgentForRepositoryInOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Removes a repository from the list of selected repositories enabled for Copilot cloud agent in an organization. This method can only be called when the cloud agent repository policy is set to `selected`.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-coding-agent-management#disable-a-repository-for-copilot-cloud-agent-in-an-organization
   */
  disableCopilotCodingAgentForRepositoryInOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Gets information about an organization's Copilot content exclusion path rules. To configure these settings, go to the organization's settings on GitHub. For more information, see "[Excluding content from GitHub Copilot](https://docs.github.com/copilot/managing-copilot/configuring-and-auditing-content-exclusion/excluding-content-from-github-copilot#configuring-content-exclusions-for-your-organization)."  Organization owners can view details about Copilot content exclusion rules for the organization.  OAuth app tokens and personal access tokens (classic) need either the `copilot` or `read:org` scopes to use this endpoint.  > [!CAUTION] > * At this time, the API does not support comments. This endpoint will not return any comments in the existing rules. > * At this time, the API does not support duplicate keys. If your content exclusion configuration contains duplicate keys, the API will return only the last occurrence of that key. For example, if duplicate entries are present, only the final value will be included in the response.
   * @see https://docs.github.com/rest/copilot/copilot-content-exclusion-management#get-copilot-content-exclusion-rules-for-an-organization
   */
  copilotContentExclusionForOrganization: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CopilotOrganizationContentExclusionDetails>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Sets Copilot content exclusion path rules for an organization. To configure these settings, go to the organization's settings on GitHub. For more information, see "[Excluding content from GitHub Copilot](https://docs.github.com/copilot/managing-copilot/configuring-and-auditing-content-exclusion/excluding-content-from-github-copilot#configuring-content-exclusions-for-your-organization)."  Organization owners can set Copilot content exclusion rules for the organization.  OAuth app tokens and personal access tokens (classic) need the `copilot` scope to use this endpoint.  > [!CAUTION] > * At this time, the API does not support comments. When using this endpoint, any existing comments in your rules will be deleted. > * At this time, the API does not support duplicate keys. If you submit content exclusions through the API with duplicate keys, only the last occurrence will be saved. Earlier entries with the same key will be overwritten.
   * @see https://docs.github.com/rest/copilot/copilot-content-exclusion-management#set-copilot-content-exclusion-rules-for-an-organization
   */
  setCopilotContentExclusionForOrganization: (input: {
    body: { [key: string]: (string | { ifAnyMatch: (string)[] } | { ifNoneMatch: (string)[] })[] | undefined };
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<{ message?: string }>;

  /**
   * Use this endpoint to retrieve download links for the Copilot organization usage metrics report for a specific day. The report provides comprehensive usage data for Copilot features across the organization.  The report contains aggregated metrics for the specified day, including usage statistics for various Copilot features, user engagement data, and feature adoption metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed.  Organization owners and authorized users with fine-grained "View Organization Copilot Metrics" permission can retrieve Copilot metrics reports for the organization. OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  For more information about organization metrics attribution, see [How are metrics attributed across organizations](https://docs.github.com/copilot/concepts/copilot-metrics#how-are-metrics-attributed-across-organizations).
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-organization-usage-metrics-for-a-specific-day
   */
  copilotOrganizationOneDayUsageMetrics: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the latest 28-day organization Copilot usage metrics report. The report provides comprehensive usage data for Copilot features across the organization.  The report contains aggregated metrics for the previous 28 days, including usage statistics for various Copilot features, user engagement data, and feature adoption metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date range covered by the report. The report covers a complete 28-day period ending on the most recent day for which data has been processed.  Organization owners and authorized users with fine-grained "View Organization Copilot Metrics" permission can retrieve Copilot metrics reports for the organization. OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  For more information about organization metrics attribution, see [How are metrics attributed across organizations](https://docs.github.com/copilot/concepts/copilot-metrics#how-are-metrics-attributed-across-organizations).
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-organization-usage-metrics
   */
  copilotOrganizationUsageMetrics: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CopilotUsageMetrics28DayReport>;

  /**
   * Use this endpoint to retrieve download links for the Copilot organization user-teams report for a specific day. The report provides user-team join data for Copilot across the organization, with one entry per user-team pair.  The report contains user-team membership data for the specified day, enabling consumers to join with the existing organization user reports to compute team-level usage metrics. Reports are generated daily and made available for download through signed URLs with a limited expiration time.  The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed.  Organization owners and authorized users with fine-grained "View Organization Copilot Metrics" permission can retrieve Copilot metrics reports for the organization. OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  For more information about organization metrics attribution, see [How are metrics attributed across organizations](https://docs.github.com/copilot/concepts/copilot-metrics#how-are-metrics-attributed-across-organizations).
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-organization-user-teams-report-for-a-specific-day
   */
  copilotOrganizationUserTeamsOneDayReport: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the Copilot organization user usage metrics report for a specific day. The report provides detailed user-level usage data and engagement metrics for Copilot features across the organization.  The report contains user-specific metrics for the specified day, including individual user engagement statistics, feature usage patterns, and adoption metrics broken down by user. This report allows authorized users to analyze Copilot usage at the user level to understand adoption patterns and identify opportunities for increased engagement.  Reports are generated daily and made available for download through signed URLs with a limited expiration time. The response includes download links to the report files, along with the specific date of the report. The report covers a complete day for which data has been processed.  Organization owners and authorized users with fine-grained "View Organization Copilot Metrics" permission can retrieve Copilot metrics reports for the organization. OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  For more information about organization metrics attribution, see [How are metrics attributed across organizations](https://docs.github.com/copilot/concepts/copilot-metrics#how-are-metrics-attributed-across-organizations).
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-organization-users-usage-metrics-for-a-specific-day
   */
  copilotOrganizationUsersOneDayUsageMetrics: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The day to request data for, in `YYYY-MM-DD` format. */
    day: string;
  }) => Promise<CopilotUsageMetrics1DayReport>;

  /**
   * Use this endpoint to retrieve download links for the latest 28-day organization users Copilot usage metrics report. The report provides detailed user-level usage data and engagement metrics for Copilot features across the organization.  The report contains user-specific metrics for the previous 28 days, including individual user engagement statistics, feature usage patterns, and adoption metrics broken down by user. This report allows authorized users to analyze Copilot usage at the user level to understand adoption patterns and identify opportunities for increased engagement.  Reports are generated daily and made available for download through signed URLs with a limited expiration time. The response includes download links to the report files, along with the specific date range covered by the report. The report covers a complete 28-day period ending on the most recent day for which data has been processed.  Organization owners and authorized users with fine-grained "View Organization Copilot Metrics" permission can retrieve Copilot metrics reports for the organization. OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.  For more information about organization metrics attribution, see [How are metrics attributed across organizations](https://docs.github.com/copilot/concepts/copilot-metrics#how-are-metrics-attributed-across-organizations).
   * @see https://docs.github.com/rest/copilot/copilot-usage-metrics#get-copilot-organization-users-usage-metrics
   */
  copilotOrganizationUsersUsageMetrics: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CopilotUsageMetrics28DayReport>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Gets the GitHub Copilot seat details for a member of an organization who currently has access to GitHub Copilot.  The seat object contains information about the user's most recent Copilot activity. Users must have telemetry enabled in their IDE for Copilot in the IDE activity to be reflected in `last_activity_at`. For more information about activity data, see [Metrics data properties for GitHub Copilot](https://docs.github.com/copilot/reference/metrics-data).  Only organization owners can view Copilot seat assignment details for members of their organization.  OAuth app tokens and personal access tokens (classic) need either the `manage_billing:copilot` or `read:org` scopes to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-user-management#get-copilot-seat-assignment-details-for-a-user
   */
  getCopilotSeatDetailsForUser: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<CopilotSeatDetails>;

  /**
   * > [!NOTE] > This endpoint is in public preview and is subject to change.  Gets the Copilot cloud agent configuration for a repository, including MCP server configuration, enabled review tools, Actions workflow approval settings, and firewall configuration.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/copilot/copilot-cloud-agent-management#get-copilot-cloud-agent-configuration-for-a-repository
   */
  getCopilotCloudAgentConfiguration: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<{ mcp_configuration: { [key: string]: unknown } | null; enabled_tools: { codeql: boolean; copilot_code_review: boolean; secret_scanning: boolean; dependency_vulnerability_checks: boolean }; require_actions_workflow_approval: boolean; is_firewall_enabled: boolean; is_firewall_recommended_allowlist_enabled: boolean; custom_allowlist: (string)[] }>;
};
