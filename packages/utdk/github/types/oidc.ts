import type { EmptyObject, OidcCustomPropertyInclusion, OidcCustomSub } from "./schemas.js";

export type OidcOperations = {
  /**
   * Lists the repository custom properties that are included in the OIDC token for repository actions in an enterprise.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#list-oidc-custom-property-inclusions-for-an-enterprise
   */
  listOidcCustomPropertyInclusionsForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<(OidcCustomPropertyInclusion)[]>;

  /**
   * Adds a repository custom property to be included in the OIDC token for repository actions in an enterprise.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#create-an-oidc-custom-property-inclusion-for-an-enterprise
   */
  createOidcCustomPropertyInclusionForEnterprise: (input: {
    /** The name of the custom property to include in the OIDC token */
    custom_property_name: string;
    /** The slug version of the enterprise name. */
    enterprise: string;
  }) => Promise<OidcCustomPropertyInclusion>;

  /**
   * Removes a repository custom property from being included in the OIDC token for repository actions in an enterprise.  OAuth app tokens and personal access tokens (classic) need the `admin:enterprise` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#delete-an-oidc-custom-property-inclusion-for-an-enterprise
   */
  deleteOidcCustomPropertyInclusionForEnterprise: (input: {
    /** The slug version of the enterprise name. */
    enterprise: string;
    /** The name of the custom property to remove from OIDC token inclusion */
    custom_property_name: string;
  }) => Promise<undefined>;

  /**
   * Lists the repository custom properties that are included in the OIDC token for repository actions in an organization.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#list-oidc-custom-property-inclusions-for-an-organization
   */
  listOidcCustomPropertyInclusionsForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<(OidcCustomPropertyInclusion)[]>;

  /**
   * Adds a repository custom property to be included in the OIDC token for repository actions in an organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#create-an-oidc-custom-property-inclusion-for-an-organization
   */
  createOidcCustomPropertyInclusionForOrg: (input: {
    /** The name of the custom property to include in the OIDC token */
    custom_property_name: string;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OidcCustomPropertyInclusion>;

  /**
   * Removes a repository custom property from being included in the OIDC token for repository actions in an organization.  OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#delete-an-oidc-custom-property-inclusion-for-an-organization
   */
  deleteOidcCustomPropertyInclusionForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
    /** The name of the custom property to remove from OIDC token inclusion */
    custom_property_name: string;
  }) => Promise<undefined>;

  /**
   * Gets the customization template for an OpenID Connect (OIDC) subject claim.  OAuth app tokens and personal access tokens (classic) need the `read:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#get-the-customization-template-for-an-oidc-subject-claim-for-an-organization
   */
  getOidcCustomSubTemplateForOrg: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<OidcCustomSub>;

  /**
   * Creates or updates the customization template for an OpenID Connect (OIDC) subject claim.  OAuth app tokens and personal access tokens (classic) need the `write:org` scope to use this endpoint.
   * @see https://docs.github.com/rest/actions/oidc#set-the-customization-template-for-an-oidc-subject-claim-for-an-organization
   */
  updateOidcCustomSubTemplateForOrg: (input: {
    /** Array of unique strings. Each claim key can only contain alphanumeric characters and underscores. */
    include_claim_keys?: (string)[];
    /** Whether to opt in to the immutable OIDC subject claim format for the organization. When `true`, new OIDC tokens will use a stable, repository-ID-based `sub` claim instead of the name-based format. */
    use_immutable_subject?: boolean;
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<EmptyObject>;
};
