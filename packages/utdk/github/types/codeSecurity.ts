import type { CodeScanningDefaultSetupOptions, CodeScanningOptions, CodeSecurityConfiguration, CodeSecurityConfigurationForRepository, CodeSecurityConfigurationRepositories, CodeSecurityDefaultConfigurations } from "./schemas.js";

export type CodeSecurityOperations = {
  /**
   * Lists all code security configurations available in an enterprise.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-code-security-configurations-for-an-enterprise
   */
  getConfigurationsForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
  }) => Promise<(CodeSecurityConfiguration)[]>;

  /**
   * Creates a code security configuration in an enterprise.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#create-a-code-security-configuration-for-an-enterprise
   */
  createConfigurationForEnterprise: (input: {
    /** The name of the code security configuration. Must be unique within the enterprise. */
    name: string;
    /** A description of the code security configuration */
    description?: string;
    /** The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features.  > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.  */
    advanced_security?: "enabled" | "disabled" | "code_security" | "secret_protection";
    /** The enablement status of GitHub Code Security features. */
    code_security?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependency Graph */
    dependency_graph?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Automatic dependency submission */
    dependency_graph_autosubmit_action?: "enabled" | "disabled" | "not_set";
    /** Feature options for Automatic dependency submission */
    dependency_graph_autosubmit_action_options?: { labeled_runners?: boolean };
    /** The enablement status of Dependabot alerts */
    dependabot_alerts?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot security updates */
    dependabot_security_updates?: "enabled" | "disabled" | "not_set";
    code_scanning_options?: CodeScanningOptions;
    /** The enablement status of code scanning default setup */
    code_scanning_default_setup?: "enabled" | "disabled" | "not_set";
    code_scanning_default_setup_options?: CodeScanningDefaultSetupOptions;
    /** The enablement status of code scanning delegated alert dismissal */
    code_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of GitHub Secret Protection features. */
    secret_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning */
    secret_scanning?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning push protection */
    secret_scanning_push_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning validity checks */
    secret_scanning_validity_checks?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning non provider patterns */
    secret_scanning_non_provider_patterns?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Copilot secret scanning */
    secret_scanning_generic_secrets?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated alert dismissal */
    secret_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning extended metadata */
    secret_scanning_extended_metadata?: "enabled" | "disabled" | "not_set";
    /** The enablement status of private vulnerability reporting */
    private_vulnerability_reporting?: "enabled" | "disabled" | "not_set";
    /** The enforcement status for a security configuration */
    enforcement?: "enforced" | "unenforced";
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Lists the default code security configurations for an enterprise.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-default-code-security-configurations-for-an-enterprise
   */
  getDefaultConfigurationsForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<CodeSecurityDefaultConfigurations>;

  /**
   * Gets a code security configuration available in an enterprise.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#retrieve-a-code-security-configuration-of-an-enterprise
   */
  getSingleConfigurationForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Updates a code security configuration in an enterprise.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#update-a-custom-code-security-configuration-for-an-enterprise
   */
  updateEnterpriseConfiguration: (input: {
    /** The name of the code security configuration. Must be unique across the enterprise. */
    name?: string;
    /** A description of the code security configuration */
    description?: string;
    /** The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features.  > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.  */
    advanced_security?: "enabled" | "disabled" | "code_security" | "secret_protection";
    /** The enablement status of GitHub Code Security features. */
    code_security?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependency Graph */
    dependency_graph?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Automatic dependency submission */
    dependency_graph_autosubmit_action?: "enabled" | "disabled" | "not_set";
    /** Feature options for Automatic dependency submission */
    dependency_graph_autosubmit_action_options?: { labeled_runners?: boolean };
    /** The enablement status of Dependabot alerts */
    dependabot_alerts?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot security updates */
    dependabot_security_updates?: "enabled" | "disabled" | "not_set";
    /** The enablement status of code scanning default setup */
    code_scanning_default_setup?: "enabled" | "disabled" | "not_set";
    code_scanning_default_setup_options?: CodeScanningDefaultSetupOptions;
    code_scanning_options?: CodeScanningOptions;
    /** The enablement status of code scanning delegated alert dismissal */
    code_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of GitHub Secret Protection features. */
    secret_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning */
    secret_scanning?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning push protection */
    secret_scanning_push_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning validity checks */
    secret_scanning_validity_checks?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning non-provider patterns */
    secret_scanning_non_provider_patterns?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Copilot secret scanning */
    secret_scanning_generic_secrets?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated alert dismissal */
    secret_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning extended metadata */
    secret_scanning_extended_metadata?: "enabled" | "disabled" | "not_set";
    /** The enablement status of private vulnerability reporting */
    private_vulnerability_reporting?: "enabled" | "disabled" | "not_set";
    /** The enforcement status for a security configuration */
    enforcement?: "enforced" | "unenforced";
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Deletes a code security configuration from an enterprise. Repositories attached to the configuration will retain their settings but will no longer be associated with the configuration.  The authenticated user must be an administrator for the enterprise to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#delete-a-code-security-configuration-for-an-enterprise
   */
  deleteConfigurationForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<undefined>;

  /**
   * Attaches an enterprise code security configuration to repositories. If the repositories specified are already attached to a configuration, they will be re-attached to the provided configuration.  If insufficient GHAS licenses are available to attach the configuration to a repository, only free features will be enabled.  The authenticated user must be an administrator for the enterprise to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#attach-an-enterprise-configuration-to-repositories
   */
  attachEnterpriseConfiguration: (input: {
    /** The type of repositories to attach the configuration to. */
    scope: "all" | "all_without_configurations";
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Sets a code security configuration as a default to be applied to new repositories in your enterprise.  This configuration will be applied by default to the matching repository type when created, but only for organizations within the enterprise that do not already have a default code security configuration set.  The authenticated user must be an administrator for the enterprise to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#set-a-code-security-configuration-as-a-default-for-an-enterprise
   */
  setConfigurationAsDefaultForEnterprise: (input: {
    /** Specify which types of repository this security configuration should be applied to by default. */
    default_for_new_repos?: "all" | "none" | "private_and_internal" | "public";
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<{ default_for_new_repos?: "all" | "none" | "private_and_internal" | "public"; configuration?: CodeSecurityConfiguration }>;

  /**
   * Lists the repositories associated with an enterprise code security configuration in an organization.  The authenticated user must be an administrator of the enterprise in order to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-repositories-associated-with-an-enterprise-code-security-configuration
   */
  getRepositoriesForEnterpriseConfiguration: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned.  Can be: `all`, `attached`, `attaching`, `removed`, `enforced`, `failed`, `updating`, `removed_by_enterprise` */
    status?: string;
  }) => Promise<(CodeSecurityConfigurationRepositories)[]>;

  /**
   * Lists all code security configurations available in an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-code-security-configurations-for-an-organization
   */
  getConfigurationsForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The target type of the code security configuration */
    target_type?: "global" | "all";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
  }) => Promise<(CodeSecurityConfiguration)[]>;

  /**
   * Creates a code security configuration in an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#create-a-code-security-configuration
   */
  createConfiguration: (input: {
    /** The name of the code security configuration. Must be unique within the organization. */
    name: string;
    /** A description of the code security configuration */
    description?: string;
    /** The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features.  > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.  */
    advanced_security?: "enabled" | "disabled" | "code_security" | "secret_protection";
    /** The enablement status of GitHub Code Security features. */
    code_security?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependency Graph */
    dependency_graph?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Automatic dependency submission */
    dependency_graph_autosubmit_action?: "enabled" | "disabled" | "not_set";
    /** Feature options for Automatic dependency submission */
    dependency_graph_autosubmit_action_options?: { labeled_runners?: boolean };
    /** The enablement status of Dependabot alerts */
    dependabot_alerts?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot security updates */
    dependabot_security_updates?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot delegated alert dismissal. Requires Dependabot alerts to be enabled. */
    dependabot_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    code_scanning_options?: CodeScanningOptions;
    /** The enablement status of code scanning default setup */
    code_scanning_default_setup?: "enabled" | "disabled" | "not_set";
    code_scanning_default_setup_options?: CodeScanningDefaultSetupOptions;
    /** The enablement status of code scanning delegated alert dismissal */
    code_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of GitHub Secret Protection features. */
    secret_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning */
    secret_scanning?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning push protection */
    secret_scanning_push_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated bypass */
    secret_scanning_delegated_bypass?: "enabled" | "disabled" | "not_set";
    /** Feature options for secret scanning delegated bypass */
    secret_scanning_delegated_bypass_options?: { reviewers?: ({ reviewer_id: number; reviewer_type: "TEAM" | "ROLE"; mode?: "ALWAYS" | "EXEMPT" })[] };
    /** The enablement status of secret scanning validity checks */
    secret_scanning_validity_checks?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning non provider patterns */
    secret_scanning_non_provider_patterns?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Copilot secret scanning */
    secret_scanning_generic_secrets?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated alert dismissal */
    secret_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning extended metadata */
    secret_scanning_extended_metadata?: "enabled" | "disabled" | "not_set";
    /** The enablement status of private vulnerability reporting */
    private_vulnerability_reporting?: "enabled" | "disabled" | "not_set";
    /** The enforcement status for a security configuration */
    enforcement?: "enforced" | "unenforced";
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Lists the default code security configurations for an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-default-code-security-configurations
   */
  getDefaultConfigurations: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<CodeSecurityDefaultConfigurations>;

  /**
   * Detach code security configuration(s) from a set of repositories. Repositories will retain their settings but will no longer be associated with the configuration.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#detach-configurations-from-repositories
   */
  detachConfiguration: (input: {
    /** An array of repository IDs to detach from configurations. Up to 250 IDs can be provided. */
    selected_repository_ids: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<undefined>;

  /**
   * Gets a code security configuration available in an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-a-code-security-configuration
   */
  getConfiguration: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Updates a code security configuration in an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#update-a-code-security-configuration
   */
  updateConfiguration: (input: {
    /** The name of the code security configuration. Must be unique within the organization. */
    name?: string;
    /** A description of the code security configuration */
    description?: string;
    /** The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features.  > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.  */
    advanced_security?: "enabled" | "disabled" | "code_security" | "secret_protection";
    /** The enablement status of GitHub Code Security features. */
    code_security?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependency Graph */
    dependency_graph?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Automatic dependency submission */
    dependency_graph_autosubmit_action?: "enabled" | "disabled" | "not_set";
    /** Feature options for Automatic dependency submission */
    dependency_graph_autosubmit_action_options?: { labeled_runners?: boolean };
    /** The enablement status of Dependabot alerts */
    dependabot_alerts?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot security updates */
    dependabot_security_updates?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Dependabot delegated alert dismissal. Requires Dependabot alerts to be enabled. */
    dependabot_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of code scanning default setup */
    code_scanning_default_setup?: "enabled" | "disabled" | "not_set";
    code_scanning_default_setup_options?: CodeScanningDefaultSetupOptions;
    code_scanning_options?: CodeScanningOptions;
    /** The enablement status of code scanning delegated alert dismissal */
    code_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of GitHub Secret Protection features. */
    secret_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning */
    secret_scanning?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning push protection */
    secret_scanning_push_protection?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated bypass */
    secret_scanning_delegated_bypass?: "enabled" | "disabled" | "not_set";
    /** Feature options for secret scanning delegated bypass */
    secret_scanning_delegated_bypass_options?: { reviewers?: ({ reviewer_id: number; reviewer_type: "TEAM" | "ROLE"; mode?: "ALWAYS" | "EXEMPT" })[] };
    /** The enablement status of secret scanning validity checks */
    secret_scanning_validity_checks?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning non-provider patterns */
    secret_scanning_non_provider_patterns?: "enabled" | "disabled" | "not_set";
    /** The enablement status of Copilot secret scanning */
    secret_scanning_generic_secrets?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning delegated alert dismissal */
    secret_scanning_delegated_alert_dismissal?: "enabled" | "disabled" | "not_set";
    /** The enablement status of secret scanning extended metadata */
    secret_scanning_extended_metadata?: "enabled" | "disabled" | "not_set";
    /** The enablement status of private vulnerability reporting */
    private_vulnerability_reporting?: "enabled" | "disabled" | "not_set";
    /** The enforcement status for a security configuration */
    enforcement?: "enforced" | "unenforced";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<CodeSecurityConfiguration>;

  /**
   * Deletes the desired code security configuration from an organization. Repositories attached to the configuration will retain their settings but will no longer be associated with the configuration.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#delete-a-code-security-configuration
   */
  deleteConfiguration: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<undefined>;

  /**
   * Attach a code security configuration to a set of repositories. If the repositories specified are already attached to a configuration, they will be re-attached to the provided configuration.  If insufficient GHAS licenses are available to attach the configuration to a repository, only free features will be enabled.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#attach-a-configuration-to-repositories
   */
  attachConfiguration: (input: {
    /** The type of repositories to attach the configuration to. `selected` means the configuration will be attached to only the repositories specified by `selected_repository_ids` */
    scope: "all" | "all_without_configurations" | "public" | "private_or_internal" | "selected";
    /** An array of repository IDs to attach the configuration to. You can only provide a list of repository ids when the `scope` is set to `selected`. */
    selected_repository_ids?: (number)[];
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Sets a code security configuration as a default to be applied to new repositories in your organization.  This configuration will be applied to the matching repository type (all, none, public, private and internal) by default when they are created.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#set-a-code-security-configuration-as-a-default-for-an-organization
   */
  setConfigurationAsDefault: (input: {
    /** Specify which types of repository this security configuration should be applied to by default. */
    default_for_new_repos?: "all" | "none" | "private_and_internal" | "public";
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
  }) => Promise<{ default_for_new_repos?: "all" | "none" | "private_and_internal" | "public"; configuration?: CodeSecurityConfiguration }>;

  /**
   * Lists the repositories associated with a code security configuration in an organization.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-repositories-associated-with-a-code-security-configuration
   */
  getRepositoriesForConfiguration: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The unique identifier of the code security configuration. */
    configuration_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    before?: string;
    /** A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    after?: string;
    /** A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned.  Can be: `all`, `attached`, `attaching`, `detached`, `removed`, `enforced`, `failed`, `updating`, `removed_by_enterprise` */
    status?: string;
  }) => Promise<(CodeSecurityConfigurationRepositories)[]>;

  /**
   * Get the code security configuration that manages a repository's code security settings.  The authenticated user must be an administrator or security manager for the organization to use this endpoint.  OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint.
   * @see https://docs.github.com/rest/code-security/configurations#get-the-code-security-configuration-associated-with-a-repository
   */
  getConfigurationForRepository: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<CodeSecurityConfigurationForRepository>;
};
