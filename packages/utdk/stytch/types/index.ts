import type { ApiAttributeV1Attributes, ApiB2BIdpV1B2BIdpOauthAuthorizeResponse, ApiB2BIdpV1B2BIdpOauthAuthorizeStartResponse, ApiB2BImpersonationV1AuthenticateResponse, ApiB2BMagicV1AuthenticateRequestLocale, ApiB2BMagicV1AuthenticateResponse, ApiB2BMagicV1B2BMagicLinksDiscoveryAuthenticateResponse, ApiB2BMagicV1B2BMagicLinksEmailDiscoverySendResponse, ApiB2BMagicV1B2BMagicLinksEmailInviteResponse, ApiB2BMagicV1B2BMagicLinksEmailLoginOrSignupResponse, ApiB2BMagicV1InviteRequestLocale, ApiB2BMagicV1LoginOrSignupRequestLocale, ApiB2BMagicV1SendRequestLocale, ApiB2BOauthV1AuthenticateRequestLocale, ApiB2BOauthV1AuthenticateResponse, ApiB2BOauthV1B2BOauthDiscoveryAuthenticateResponse, ApiB2BOtpV1AuthenticateRequestLocale, ApiB2BOtpV1B2BOtpEmailAuthenticateResponse, ApiB2BOtpV1B2BOtpEmailDiscoveryAuthenticateResponse, ApiB2BOtpV1B2BOtpEmailDiscoverySendResponse, ApiB2BOtpV1B2BOtpEmailLoginOrSignupResponse, ApiB2BOtpV1B2BOtpSmsAuthenticateResponse, ApiB2BOtpV1B2BOtpSmsSendResponse, ApiB2BOtpV1LoginOrSignupRequestLocale, ApiB2BOtpV1SendRequestLocale, ApiB2BPasswordV1AuthenticateRequestLocale, ApiB2BPasswordV1AuthenticateResponse, ApiB2BPasswordV1B2BPasswordsDiscoveryAuthenticateResponse, ApiB2BPasswordV1B2BPasswordsDiscoveryEmailResetResponse, ApiB2BPasswordV1B2BPasswordsDiscoveryEmailResetStartResponse, ApiB2BPasswordV1B2BPasswordsEmailRequireResetResponse, ApiB2BPasswordV1B2BPasswordsEmailResetResponse, ApiB2BPasswordV1B2BPasswordsEmailResetStartResponse, ApiB2BPasswordV1B2BPasswordsExistingPasswordResetResponse, ApiB2BPasswordV1B2BPasswordsSessionResetResponse, ApiB2BPasswordV1MigrateRequestHashType, ApiB2BPasswordV1MigrateResponse, ApiB2BPasswordV1ResetRequestLocale, ApiB2BPasswordV1ResetStartRequestLocale, ApiB2BPasswordV1StrengthCheckResponse, ApiB2BRbacV1B2BRbacOrganizationsGetOrgPolicyResponse, ApiB2BRbacV1B2BRbacOrganizationsSetOrgPolicyResponse, ApiB2BRbacV1OrgPolicy, ApiB2BRbacV1PolicyResponse, ApiB2BRecoveryCodesV1GetResponse, ApiB2BRecoveryCodesV1RecoverResponse, ApiB2BRecoveryCodesV1RotateResponse, ApiB2BScimV1B2BScimConnectionCreateResponse, ApiB2BScimV1B2BScimConnectionDeleteResponse, ApiB2BScimV1B2BScimConnectionGetGroupsResponse, ApiB2BScimV1B2BScimConnectionGetResponse, ApiB2BScimV1B2BScimConnectionRotateCancelRequest, ApiB2BScimV1B2BScimConnectionRotateCancelResponse, ApiB2BScimV1B2BScimConnectionRotateCompleteRequest, ApiB2BScimV1B2BScimConnectionRotateCompleteResponse, ApiB2BScimV1B2BScimConnectionRotateStartRequest, ApiB2BScimV1B2BScimConnectionRotateStartResponse, ApiB2BScimV1B2BScimConnectionUpdateResponse, ApiB2BScimV1CreateRequestIdentityProvider, ApiB2BScimV1ScimGroupImplicitRoleAssignments, ApiB2BScimV1UpdateRequestIdentityProvider, ApiB2BSessionV1AttestResponse, ApiB2BSessionV1AuthenticateResponse, ApiB2BSessionV1AuthorizationCheck, ApiB2BSessionV1ExchangeAccessTokenResponse, ApiB2BSessionV1ExchangeRequestLocale, ApiB2BSessionV1ExchangeResponse, ApiB2BSessionV1GetJwksResponse, ApiB2BSessionV1GetResponse, ApiB2BSessionV1MigrateResponse, ApiB2BSessionV1RevokeResponse, ApiB2BTotpV1AuthenticateResponse, ApiB2BTotpV1CreateResponse, ApiB2BTotpV1MigrateResponse, ApiConnectedappsV1ConnectedAppsClientsCreateResponse, ApiConnectedappsV1ConnectedAppsClientsDeleteResponse, ApiConnectedappsV1ConnectedAppsClientsGetResponse, ApiConnectedappsV1ConnectedAppsClientsSearchResponse, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateCancelRequest, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateCancelResponse, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateRequest, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateResponse, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateStartRequest, ApiConnectedappsV1ConnectedAppsClientsSecretsRotateStartResponse, ApiConnectedappsV1ConnectedAppsClientsUpdateResponse, ApiConnectedappsV1CreateRequestClientType, ApiConsumerRbacV1PolicyResponse, ApiCryptoWalletV1AuthenticateResponse, ApiCryptoWalletV1AuthenticateStartResponse, ApiCryptoWalletV1SiweParams, ApiDebugV1WhoamiResponse, ApiDiscoveryV1CreateRequestFirstPartyConnectedAppsAllowedType, ApiDiscoveryV1CreateRequestThirdPartyConnectedAppsAllowedType, ApiDiscoveryV1DiscoveryIntermediateSessionsExchangeResponse, ApiDiscoveryV1DiscoveryListResponse, ApiDiscoveryV1DiscoveryOrganizationsCreateResponse, ApiDiscoveryV1ExchangeRequestLocale, ApiFraudV1FraudEmailRiskResponse, ApiFraudV1FraudFingerprintLookupResponse, ApiFraudV1FraudRulesListResponse, ApiFraudV1FraudRulesSetResponse, ApiFraudV1FraudVerdictReasonsListResponse, ApiFraudV1FraudVerdictReasonsOverrideResponse, ApiFraudV1Metadata, ApiFraudV1OverrideRequestAction, ApiFraudV1RuleAction, ApiIdpV1IdpOauthAuthorizeResponse, ApiIdpV1IdpOauthAuthorizeStartResponse, ApiImpersonationV1AuthenticateResponse, ApiM2MV1M2MClientsCreateResponse, ApiM2MV1M2MClientsDeleteResponse, ApiM2MV1M2MClientsGetResponse, ApiM2MV1M2MClientsSearchResponse, ApiM2MV1M2MClientsSecretsRotateCancelRequest, ApiM2MV1M2MClientsSecretsRotateCancelResponse, ApiM2MV1M2MClientsSecretsRotateRequest, ApiM2MV1M2MClientsSecretsRotateResponse, ApiM2MV1M2MClientsSecretsRotateStartRequest, ApiM2MV1M2MClientsSecretsRotateStartResponse, ApiM2MV1M2MClientsUpdateResponse, ApiM2MV1M2MSearchQuery, ApiM2MV1UpdateRequestStatus, ApiMagicV1AuthenticateResponse, ApiMagicV1CreateResponse, ApiMagicV1InviteRequestLocale, ApiMagicV1LoginOrCreateRequestLocale, ApiMagicV1MagicLinksEmailInviteResponse, ApiMagicV1MagicLinksEmailLoginOrCreateResponse, ApiMagicV1MagicLinksEmailRevokeInviteResponse, ApiMagicV1MagicLinksEmailSendResponse, ApiMagicV1Options, ApiMagicV1SendRequestLocale, ApiOauthV1AttachResponse, ApiOauthV1AuthenticateResponse, ApiOrganizationV1ConnectedAppsResponse, ApiOrganizationV1CreateRequestFirstPartyConnectedAppsAllowedType, ApiOrganizationV1CreateRequestThirdPartyConnectedAppsAllowedType, ApiOrganizationV1CreateResponse, ApiOrganizationV1DeleteExternalIdResponse, ApiOrganizationV1DeleteResponse, ApiOrganizationV1EmailImplicitRoleAssignment, ApiOrganizationV1GetConnectedAppResponse, ApiOrganizationV1GetResponse, ApiOrganizationV1MetricsResponse, ApiOrganizationV1OrganizationsMembersConnectedAppsRevokeRequest, ApiOrganizationV1OrganizationsMembersConnectedAppsRevokeResponse, ApiOrganizationV1OrganizationsMembersCreateResponse, ApiOrganizationV1OrganizationsMembersDeleteExternalIdResponse, ApiOrganizationV1OrganizationsMembersDeleteMfaPhoneNumberResponse, ApiOrganizationV1OrganizationsMembersDeletePasswordResponse, ApiOrganizationV1OrganizationsMembersDeleteResponse, ApiOrganizationV1OrganizationsMembersDeleteTotpResponse, ApiOrganizationV1OrganizationsMembersGetConnectedAppsResponse, ApiOrganizationV1OrganizationsMembersGetResponse, ApiOrganizationV1OrganizationsMembersOauthProvidersGithubResponse, ApiOrganizationV1OrganizationsMembersOauthProvidersGoogleResponse, ApiOrganizationV1OrganizationsMembersOauthProvidersHubspotResponse, ApiOrganizationV1OrganizationsMembersOauthProvidersMicrosoftResponse, ApiOrganizationV1OrganizationsMembersOauthProvidersSlackResponse, ApiOrganizationV1OrganizationsMembersOidcProvidersResponse, ApiOrganizationV1OrganizationsMembersReactivateRequest, ApiOrganizationV1OrganizationsMembersReactivateResponse, ApiOrganizationV1OrganizationsMembersSearchResponse, ApiOrganizationV1OrganizationsMembersStartEmailUpdateResponse, ApiOrganizationV1OrganizationsMembersUnlinkRetiredEmailResponse, ApiOrganizationV1OrganizationsMembersUpdateResponse, ApiOrganizationV1SearchQuery, ApiOrganizationV1SearchResponse, ApiOrganizationV1StartEmailUpdateRequestDeliveryMethod, ApiOrganizationV1StartEmailUpdateRequestLocale, ApiOrganizationV1UpdateRequestFirstPartyConnectedAppsAllowedType, ApiOrganizationV1UpdateRequestThirdPartyConnectedAppsAllowedType, ApiOrganizationV1UpdateResponse, ApiOtpV1AuthenticateResponse, ApiOtpV1LoginOrCreateRequestLocale, ApiOtpV1OtpEmailLoginOrCreateResponse, ApiOtpV1OtpEmailSendResponse, ApiOtpV1OtpSmsLoginOrCreateResponse, ApiOtpV1OtpSmsSendResponse, ApiOtpV1OtpWhatsappLoginOrCreateResponse, ApiOtpV1OtpWhatsappSendResponse, ApiOtpV1SendRequestLocale, ApiPasswordV1Argon2Config, ApiPasswordV1AuthenticateResponse, ApiPasswordV1CreateResponse, ApiPasswordV1Md5Config, ApiPasswordV1MigrateRequestHashType, ApiPasswordV1MigrateResponse, ApiPasswordV1PasswordsEmailResetResponse, ApiPasswordV1PasswordsEmailResetStartResponse, ApiPasswordV1PasswordsExistingPasswordResetResponse, ApiPasswordV1PasswordsSessionResetResponse, ApiPasswordV1Pbkdf2Config, ApiPasswordV1ResetStartRequestLocale, ApiPasswordV1ScryptConfig, ApiPasswordV1Sha1Config, ApiPasswordV1Sha512Config, ApiPasswordV1StrengthCheckResponse, ApiProjectV1MetricsResponse, ApiSessionV1AttestResponse, ApiSessionV1AuthenticateResponse, ApiSessionV1AuthorizationCheck, ApiSessionV1ExchangeAccessTokenResponse, ApiSessionV1GetJwksResponse, ApiSessionV1GetResponse, ApiSessionV1MigrateResponse, ApiSessionV1RevokeResponse, ApiSsoV1AuthenticateRequestLocale, ApiSsoV1AuthenticateResponse, ApiSsoV1ConnectionImplicitRoleAssignment, ApiSsoV1CreateConnectionRequestIdentityProvider, ApiSsoV1DeleteConnectionResponse, ApiSsoV1GetConnectionsResponse, ApiSsoV1GroupImplicitRoleAssignment, ApiSsoV1SamlConnectionImplicitRoleAssignment, ApiSsoV1SamlGroupImplicitRoleAssignment, ApiSsoV1SsoExternalCreateConnectionResponse, ApiSsoV1SsoExternalUpdateConnectionResponse, ApiSsoV1SsoOidcCreateConnectionResponse, ApiSsoV1SsoOidcUpdateConnectionResponse, ApiSsoV1SsoSamlCreateConnectionResponse, ApiSsoV1SsoSamlDeleteEncryptionPrivateKeyResponse, ApiSsoV1SsoSamlDeleteVerificationCertificateResponse, ApiSsoV1SsoSamlUpdateByUrlResponse, ApiSsoV1SsoSamlUpdateConnectionResponse, ApiSsoV1UpdateConnectionRequestIdentityProvider, ApiTotpV1AuthenticateResponse, ApiTotpV1CreateResponse, ApiTotpV1RecoverResponse, ApiTotpV1RecoveryCodesResponse, ApiUserV1ConnectedAppsResponse, ApiUserV1CreateResponse, ApiUserV1DeleteBiometricRegistrationResponse, ApiUserV1DeleteCryptoWalletResponse, ApiUserV1DeleteEmailResponse, ApiUserV1DeleteExternalIdResponse, ApiUserV1DeleteOAuthRegistrationResponse, ApiUserV1DeletePasswordResponse, ApiUserV1DeletePhoneNumberResponse, ApiUserV1DeleteResponse, ApiUserV1DeleteTotpResponse, ApiUserV1DeleteWebAuthnRegistrationResponse, ApiUserV1ExchangePrimaryFactorResponse, ApiUserV1GetResponse, ApiUserV1Name, ApiUserV1RevokeRequest, ApiUserV1RevokeResponse, ApiUserV1SearchResponse, ApiUserV1SearchUsersQuery, ApiUserV1UpdateResponse, ApiWebauthnV1AuthenticateResponse, ApiWebauthnV1AuthenticateStartResponse, ApiWebauthnV1ListCredentialsResponse, ApiWebauthnV1RegisterResponse, ApiWebauthnV1RegisterStartResponse, ApiWebauthnV1UpdateResponse } from "./schemas.js";

export type StytchClient = {
  /**
   * Retrieve details of a specific Connected App by `client_id`.
   */
  apiConnectedappsV1ConnectedAppsClientsGet: (input: {
    /** The ID of the Connected App client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsGetResponse>;

  /**
   * Updates mutable fields of a Connected App. Cannot update Client Type, Client ID, or Secrets.
   */
  apiConnectedappsV1ConnectedAppsClientsUpdate: (input: {
    /** A human-readable name for the client. */
    client_name?: string;
    /** A human-readable description for the client. */
    client_description?: string;
    /** Array of redirect URI values for use in OAuth Authorization flows. */
    redirect_urls?: (string)[];
    /** Valid for first party clients only. If `true`, an authorization token granted to this Client can be exchanged for a full Stytch session. */
    full_access_allowed?: boolean;
    /** The number of minutes before the access token expires. The default is 60 minutes. */
    access_token_expiry_minutes?: number;
    /** The custom audience for the access token. */
    access_token_custom_audience?: string;
    /** The content of the access token custom claims template. The template must be a valid JSON object. */
    access_token_template_content?: string;
    /** Array of redirect URI values for use in OIDC Logout flows. */
    post_logout_redirect_urls?: (string)[];
    /** The logo URL of the Connected App, if any. */
    logo_url?: string;
    /** Valid for first party clients only. If true, the client does not need to request explicit user consent for the `offline_access` scope. */
    bypass_consent_for_offline_access?: boolean;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsUpdateResponse>;

  /**
   * Deletes a Connected App.
   */
  apiConnectedappsV1ConnectedAppsClientsDelete: (input: {
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsDeleteResponse>;

  /**
   * Search for Connected Apps. Supports cursor-based pagination. Specific filters coming soon.
   */
  apiConnectedappsV1ConnectedAppsClientsSearch: (input: {
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsSearchResponse>;

  /**
   * Creates a new Connected App. If the Connected App `client_type` is `first_party` or `third_party` a `client_secret` is returned.  **Important:** This is the only time you will be able to view the generated `client_secret` in the API response. Stytch stores a hash of the `client_secret` and cannot recover the value if lost. Be sure to persist the `client_secret` in a secure location. If the `client_secret` is lost, you will need to trigger a secret rotation flow to receive another one.
   */
  apiConnectedappsV1ConnectedAppsClientsCreate: (input: {
    /** The type of Connected App. Supported values are `first_party`, `first_party_public`, `third_party`, and `third_party_public`. */
    client_type: ApiConnectedappsV1CreateRequestClientType;
    /** A human-readable name for the client. */
    client_name?: string;
    /** A human-readable description for the client. */
    client_description?: string;
    /** Array of redirect URI values for use in OAuth Authorization flows. */
    redirect_urls?: (string)[];
    /** Valid for first party clients only. If `true`, an authorization token granted to this Client can be exchanged for a full Stytch session. */
    full_access_allowed?: boolean;
    /** The number of minutes before the access token expires. The default is 60 minutes. */
    access_token_expiry_minutes?: number;
    /** The custom audience for the access token. */
    access_token_custom_audience?: string;
    /** The content of the access token custom claims template. The template must be a valid JSON object. */
    access_token_template_content?: string;
    /** Array of redirect URI values for use in OIDC Logout flows. */
    post_logout_redirect_urls?: (string)[];
    /** The logo URL of the Connected App, if any. */
    logo_url?: string;
    /** Valid for first party clients only. If true, the client does not need to request explicit user consent for the `offline_access` scope. */
    bypass_consent_for_offline_access?: boolean;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsCreateResponse>;

  /**
   * Initiate the rotation of a Connected App client secret. After this endpoint is called, both the client's `client_secret` and `next_client_secret` will be valid. To complete the secret rotation flow, update all usages of `client_secret` to `next_client_secret` and call the Rotate Secret Endpoint to complete the flow. Secret rotation can be cancelled using the Cancel Secret Rotation endpoint.  **Important:** This is the only time you will be able to view the generated `next_client_secret` in the API response. Stytch stores a hash of the `next_client_secret` and cannot recover the value if lost. Be sure to persist the `next_client_secret` in a secure location. If the `next_client_secret` is lost, you will need to trigger a secret rotation flow to receive another one.
   */
  apiConnectedappsV1ConnectedAppsClientsSecretsRotateStart: (input: {
    body: ApiConnectedappsV1ConnectedAppsClientsSecretsRotateStartRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsSecretsRotateStartResponse>;

  /**
   * Cancel the rotation of a Connected App client secret started with the Start Secret Rotation Endpoint. After this endpoint is called, the client's `next_client_secret` is discarded and only the original `client_secret` will be valid.
   */
  apiConnectedappsV1ConnectedAppsClientsSecretsRotateCancel: (input: {
    body: ApiConnectedappsV1ConnectedAppsClientsSecretsRotateCancelRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsSecretsRotateCancelResponse>;

  /**
   * Complete the rotation of a Connected App client secret started with the Rotate Secret Start Endpoint. After this endpoint is called, the client's `next_client_secret` becomes its `client_secret` and the previous `client_secret` will no longer be valid.
   */
  apiConnectedappsV1ConnectedAppsClientsSecretsRotate: (input: {
    body: ApiConnectedappsV1ConnectedAppsClientsSecretsRotateRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiConnectedappsV1ConnectedAppsClientsSecretsRotateResponse>;

  /**
   * Gets a paginated list of all SCIM Groups associated with a given Connection.
   */
  apiB2BScimV1B2BScimConnectionGetGroups: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionGetGroupsResponse>;

  /**
   * Update a SCIM Connection.
   */
  apiB2BScimV1B2BScimConnectionUpdate: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    identity_provider?: ApiB2BScimV1UpdateRequestIdentityProvider;
    /** An array of SCIM group implicit role assignments. Each object in the array must contain a `group_id` and a `role_id`. */
    scim_group_implicit_role_assignments?: (ApiB2BScimV1ScimGroupImplicitRoleAssignments)[];
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionUpdateResponse>;

  /**
   * Deletes a SCIM Connection.
   */
  apiB2BScimV1B2BScimConnectionDelete: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionDeleteResponse>;

  /**
   * Start a SCIM token rotation.
   */
  apiB2BScimV1B2BScimConnectionRotateStart: (input: {
    body: ApiB2BScimV1B2BScimConnectionRotateStartRequest;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionRotateStartResponse>;

  /**
   * Completes a SCIM token rotation. This will complete the current token rotation process and update the active token to be the new token supplied in the [start SCIM token rotation](https://stytch.com/docs/b2b/api/scim-rotate-token-start) response.
   */
  apiB2BScimV1B2BScimConnectionRotateComplete: (input: {
    body: ApiB2BScimV1B2BScimConnectionRotateCompleteRequest;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionRotateCompleteResponse>;

  /**
   * Cancel a SCIM token rotation. This will cancel the current token rotation process, keeping the original token active.
   */
  apiB2BScimV1B2BScimConnectionRotateCancel: (input: {
    body: ApiB2BScimV1B2BScimConnectionRotateCancelRequest;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SCIM connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionRotateCancelResponse>;

  /**
   * Get SCIM Connection.
   */
  apiB2BScimV1B2BScimConnectionGet: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionGetResponse>;

  /**
   * Create a new SCIM Connection.
   */
  apiB2BScimV1B2BScimConnectionCreate: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    identity_provider?: ApiB2BScimV1CreateRequestIdentityProvider;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BScimV1B2BScimConnectionCreateResponse>;

  /**
   * Creates an Organization. An `organization_name` and a unique `organization_slug` are required.  If no Organization authentication setting parameters are passed in, `email_invites` will default to `ALL_ALLOWED` so that the Organization has a way to add Members. Otherwise, `email_invites` will default to `NOT_ALLOWED`.  *See the [Organization authentication settings](https://stytch.com/docs/b2b/api/org-auth-settings) resource to learn more about fields like `email_jit_provisioning`, `email_invites`, `sso_jit_provisioning`, etc., and their behaviors.
   */
  apiOrganizationV1Create: (input: {
    /** The name of the Organization. Must be between 1 and 128 characters in length. */
    organization_name: string;
    /** The unique URL slug of the Organization. The slug only accepts alphanumeric characters and the following reserved characters: `-` `.` `_` `~`. Must be between 2 and 128 characters in length. Wherever an organization_id is expected in a path or request parameter, you may also use the organization_slug as a convenience. */
    organization_slug?: string;
    /** The image URL of the Organization logo. */
    organization_logo_url?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data. */
    trusted_metadata?: { [key: string]: unknown };
    /** An identifier that can be used in API calls wherever a organization_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within a project, but may be reused across different projects in the same workspace. */
    organization_external_id?: string;
    /** The authentication setting that controls the JIT provisioning of Members when authenticating via SSO. The accepted values are:     `ALL_ALLOWED` – the default setting, new Members will be automatically provisioned upon successful authentication via any of the Organization's `sso_active_connections`.     `RESTRICTED` – only new Members with SSO logins that comply with `sso_jit_provisioning_allowed_connections` can be provisioned upon authentication.     `NOT_ALLOWED` – disable JIT provisioning via SSO.    */
    sso_jit_provisioning?: string;
    /** An array of email domains that allow invites or JIT provisioning for new Members. This list is enforced when either `email_invites` or `email_jit_provisioning` is set to `RESTRICTED`.             Common domains such as `gmail.com` are not allowed. See the [common email domains resource](https://stytch.com/docs/b2b/api/common-email-domains) for the full list. */
    email_allowed_domains?: (string)[];
    /** The authentication setting that controls how a new Member can be provisioned by authenticating via Email Magic Link or OAuth. The accepted values are:     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be provisioned upon authentication via Email Magic Link or OAuth.     `NOT_ALLOWED` – the default setting, disables JIT provisioning via Email Magic Link and OAuth.    */
    email_jit_provisioning?: string;
    /** The authentication setting that controls how a new Member can be invited to an organization by email. The accepted values are:     `ALL_ALLOWED` – any new Member can be invited to join via email.     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be invited via email.     `NOT_ALLOWED` – disable email invites.    */
    email_invites?: string;
    /** The setting that controls which authentication methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_auth_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.    */
    auth_methods?: string;
    /** An array of allowed authentication methods. This list is enforced when `auth_methods` is set to `RESTRICTED`.   The list's accepted values are: `sso`, `magic_link`, `email_otp`, `password`, `google_oauth`, `microsoft_oauth`, `slack_oauth`, `github_oauth`, and `hubspot_oauth`.    */
    allowed_auth_methods?: (string)[];
    /** The setting that controls the MFA policy for all Members in the Organization. The accepted values are:     `REQUIRED_FOR_ALL` – All Members within the Organization will be required to complete MFA every time they wish to log in. However, any active Session that existed prior to this setting change will remain valid.     `OPTIONAL` – The default value. The Organization does not require MFA by default for all Members. Members will be required to complete MFA only if their `mfa_enrolled` status is set to true.    */
    mfa_policy?: string;
    /** Implicit role assignments based off of email domains.   For each domain-Role pair, all Members whose email addresses have the specified email domain will be granted the   associated Role, regardless of their login method. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment)   for more information about role assignment. */
    rbac_email_implicit_role_assignments?: (ApiOrganizationV1EmailImplicitRoleAssignment)[];
    /** The setting that controls which MFA methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_mfa_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.    */
    mfa_methods?: string;
    /** An array of allowed MFA authentication methods. This list is enforced when `mfa_methods` is set to `RESTRICTED`.   The list's accepted values are: `sms_otp` and `totp`.    */
    allowed_mfa_methods?: (string)[];
    /** The authentication setting that controls how a new Member can JIT provision into an organization by tenant. The accepted values are:     `RESTRICTED` – only new Members with tenants in `allowed_oauth_tenants` can JIT provision via tenant.     `NOT_ALLOWED` – the default setting, disables JIT provisioning by OAuth Tenant.    */
    oauth_tenant_jit_provisioning?: string;
    /** A map of allowed OAuth tenants. If this field is not passed in, the Organization will not allow JIT provisioning by OAuth Tenant. Allowed keys are "slack", "hubspot", and "github". */
    allowed_oauth_tenants?: { [key: string]: unknown };
    /** A list of email domains that are claimed by the Organization. */
    claimed_email_domains?: (string)[];
    /** The authentication setting that sets the Organization's policy towards first party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any first party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only first party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no first party Connected Apps are permitted.    */
    first_party_connected_apps_allowed_type?: ApiOrganizationV1CreateRequestFirstPartyConnectedAppsAllowedType;
    /** An array of first party Connected App IDs that are allowed for the Organization. Only used when the Organization's `first_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_first_party_connected_apps?: (string)[];
    /** The authentication setting that sets the Organization's policy towards third party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any third party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only third party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no third party Connected Apps are permitted.    */
    third_party_connected_apps_allowed_type?: ApiOrganizationV1CreateRequestThirdPartyConnectedAppsAllowedType;
    /** An array of third party Connected App IDs that are allowed for the Organization. Only used when the Organization's `third_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_third_party_connected_apps?: (string)[];
  }) => Promise<ApiOrganizationV1CreateResponse>;

  /**
   * Returns an Organization specified by `organization_id`.
   */
  apiOrganizationV1Get: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
  }) => Promise<ApiOrganizationV1GetResponse>;

  /**
   * Updates an Organization specified by `organization_id`. An Organization must always have at least one auth setting set to either `RESTRICTED` or `ALL_ALLOWED` in order to provision new Members.  *See the [Organization authentication settings](https://stytch.com/docs/b2b/api/org-auth-settings) resource to learn more about fields like `email_jit_provisioning`, `email_invites`, `sso_jit_provisioning`, etc., and their behaviors.
   */
  apiOrganizationV1Update: (input: {
    /** The name of the Organization. Must be between 1 and 128 characters in length.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.name` action on the `stytch.organization` Resource. */
    organization_name?: string;
    /** The unique URL slug of the Organization. The slug only accepts alphanumeric characters and the following reserved characters: `-` `.` `_` `~`. Must be between 2 and 128 characters in length. Wherever an organization_id is expected in a path or request parameter, you may also use the organization_slug as a convenience.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.slug` action on the `stytch.organization` Resource. */
    organization_slug?: string;
    /** The image URL of the Organization logo.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.logo-url` action on the `stytch.organization` Resource. */
    organization_logo_url?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data.           If a session header is passed into the request, this field may **not** be passed into the request. You cannot           update trusted metadata when acting as a Member. */
    trusted_metadata?: { [key: string]: unknown };
    /** An identifier that can be used in API calls wherever a organization_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within a project, but may be reused across different projects in the same workspace. */
    organization_external_id?: string;
    /** The default connection used for SSO when there are multiple active connections.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.default-sso-connection` action on the `stytch.organization` Resource. */
    sso_default_connection_id?: string;
    /** The authentication setting that controls the JIT provisioning of Members when authenticating via SSO. The accepted values are:     `ALL_ALLOWED` – the default setting, new Members will be automatically provisioned upon successful authentication via any of the Organization's `sso_active_connections`.     `RESTRICTED` – only new Members with SSO logins that comply with `sso_jit_provisioning_allowed_connections` can be provisioned upon authentication.     `NOT_ALLOWED` – disable JIT provisioning via SSO.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.sso-jit-provisioning` action on the `stytch.organization` Resource. */
    sso_jit_provisioning?: string;
    /** An array of `connection_id`s that reference [SAML Connection objects](https://stytch.com/docs/b2b/api/saml-connection-object).   Only these connections will be allowed to JIT provision Members via SSO when `sso_jit_provisioning` is set to `RESTRICTED`.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.sso-jit-provisioning` action on the `stytch.organization` Resource. */
    sso_jit_provisioning_allowed_connections?: (string)[];
    /** An array of email domains that allow invites or JIT provisioning for new Members. This list is enforced when either `email_invites` or `email_jit_provisioning` is set to `RESTRICTED`.             Common domains such as `gmail.com` are not allowed. See the [common email domains resource](https://stytch.com/docs/b2b/api/common-email-domains) for the full list.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-domains` action on the `stytch.organization` Resource. */
    email_allowed_domains?: (string)[];
    /** The authentication setting that controls how a new Member can be provisioned by authenticating via Email Magic Link or OAuth. The accepted values are:     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be provisioned upon authentication via Email Magic Link or OAuth.     `NOT_ALLOWED` – the default setting, disables JIT provisioning via Email Magic Link and OAuth.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.email-jit-provisioning` action on the `stytch.organization` Resource. */
    email_jit_provisioning?: string;
    /** The authentication setting that controls how a new Member can be invited to an organization by email. The accepted values are:     `ALL_ALLOWED` – any new Member can be invited to join via email.     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be invited via email.     `NOT_ALLOWED` – disable email invites.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.email-invites` action on the `stytch.organization` Resource. */
    email_invites?: string;
    /** The setting that controls which authentication methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_auth_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-auth-methods` action on the `stytch.organization` Resource. */
    auth_methods?: string;
    /** An array of allowed authentication methods. This list is enforced when `auth_methods` is set to `RESTRICTED`.   The list's accepted values are: `sso`, `magic_link`, `email_otp`, `password`, `google_oauth`, `microsoft_oauth`, `slack_oauth`, `github_oauth`, and `hubspot_oauth`.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-auth-methods` action on the `stytch.organization` Resource. */
    allowed_auth_methods?: (string)[];
    /** The setting that controls the MFA policy for all Members in the Organization. The accepted values are:     `REQUIRED_FOR_ALL` – All Members within the Organization will be required to complete MFA every time they wish to log in. However, any active Session that existed prior to this setting change will remain valid.     `OPTIONAL` – The default value. The Organization does not require MFA by default for all Members. Members will be required to complete MFA only if their `mfa_enrolled` status is set to true.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.mfa-policy` action on the `stytch.organization` Resource. */
    mfa_policy?: string;
    /** Implicit role assignments based off of email domains.   For each domain-Role pair, all Members whose email addresses have the specified email domain will be granted the   associated Role, regardless of their login method. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment)   for more information about role assignment.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.implicit-roles` action on the `stytch.organization` Resource. */
    rbac_email_implicit_role_assignments?: (ApiOrganizationV1EmailImplicitRoleAssignment)[];
    /** The setting that controls which MFA methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_mfa_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-mfa-methods` action on the `stytch.organization` Resource. */
    mfa_methods?: string;
    /** An array of allowed MFA authentication methods. This list is enforced when `mfa_methods` is set to `RESTRICTED`.   The list's accepted values are: `sms_otp` and `totp`.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-mfa-methods` action on the `stytch.organization` Resource. */
    allowed_mfa_methods?: (string)[];
    /** The authentication setting that controls how a new Member can JIT provision into an organization by tenant. The accepted values are:     `RESTRICTED` – only new Members with tenants in `allowed_oauth_tenants` can JIT provision via tenant.     `NOT_ALLOWED` – the default setting, disables JIT provisioning by OAuth Tenant.     If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.oauth-tenant-jit-provisioning` action on the `stytch.organization` Resource. */
    oauth_tenant_jit_provisioning?: string;
    /** A map of allowed OAuth tenants. If this field is not passed in, the Organization will not allow JIT provisioning by OAuth Tenant. Allowed keys are "slack", "hubspot", and "github".  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.allowed-oauth-tenants` action on the `stytch.organization` Resource. */
    allowed_oauth_tenants?: { [key: string]: unknown };
    /** A list of email domains that are claimed by the Organization. */
    claimed_email_domains?: (string)[];
    /** The authentication setting that sets the Organization's policy towards first party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any first party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only first party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no first party Connected Apps are permitted.    */
    first_party_connected_apps_allowed_type?: ApiOrganizationV1UpdateRequestFirstPartyConnectedAppsAllowedType;
    /** An array of first party Connected App IDs that are allowed for the Organization. Only used when the Organization's `first_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_first_party_connected_apps?: (string)[];
    /** The authentication setting that sets the Organization's policy towards third party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any third party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only third party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no third party Connected Apps are permitted.    */
    third_party_connected_apps_allowed_type?: ApiOrganizationV1UpdateRequestThirdPartyConnectedAppsAllowedType;
    /** An array of third party Connected App IDs that are allowed for the Organization. Only used when the Organization's `third_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_third_party_connected_apps?: (string)[];
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1UpdateResponse>;

  /**
   * Deletes an Organization specified by `organization_id`. All Members of the Organization will also be deleted.
   */
  apiOrganizationV1Delete: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1DeleteResponse>;

  /**
   *  **Warning**: This endpoint is not recommended for use in login flows. Scaling issues may occur, as search performance may vary from ~150 milliseconds to 9 seconds depending on query complexity and rate limits are set to 100 requests/minute.  Search across your Organizations. Returns an array of Organization objects.
   */
  apiOrganizationV1Search: (input: {
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
    /** The optional query object contains the operator, i.e. `AND` or `OR`, and the operands that will filter your results. Only an operator is required. If you include no operands, no filtering will be applied. If you include no query object, it will return all Organizations with no filtering applied. */
    query?: ApiOrganizationV1SearchQuery;
  }) => Promise<ApiOrganizationV1SearchResponse>;

  /**
   * Metrics
   */
  apiOrganizationV1Metrics: (input: {
    organization_id: string;
  }) => Promise<ApiOrganizationV1MetricsResponse>;

  /**
   * Retrieves a list of Connected Apps for the Organization that have been installed by Members. Installation comprises successful completion of an authorization flow with a Connected App that has not been revoked.  Connected Apps may be uninstalled if an Organization changes its `first_party_connected_apps_allowed_type` or `third_party_connected_apps_allowed_type` policies.
   */
  apiOrganizationV1ConnectedApps: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1ConnectedAppsResponse>;

  /**
   * Get Connected App for Organization retrieves information about the specified Connected App as well as a list of the Organization's Members who have the App installed along with the scopes they requested at completion of their last authorization with the App.
   */
  apiOrganizationV1GetConnectedApp: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the Connected App. */
    connected_app_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1GetConnectedAppResponse>;

  /**
   * Deleteexternalid
   */
  apiOrganizationV1DeleteExternalId: (input: {
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1DeleteExternalIdResponse>;

  /**
   * Updates a Member specified by `organization_id` and `member_id`.
   */
  apiOrganizationV1OrganizationsMembersUpdate: (input: {
    /** The name of the Member.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.name` action on the `stytch.member` Resource. Alternatively, if the Member Session matches the Member associated with the `member_id` passed in the request, the authorization check will also allow a Member Session that has permission to perform the `update.info.name` action on the `stytch.self` Resource. */
    name?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data.           If a session header is passed into the request, this field may **not** be passed into the request. You cannot           update trusted metadata when acting as a Member. */
    trusted_metadata?: { [key: string]: unknown };
    /** An arbitrary JSON object of application-specific data. These fields can be edited directly by the   frontend SDK, and should not be used to store critical information. See the [Metadata resource](https://stytch.com/docs/b2b/api/metadata)   for complete field behavior details.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.untrusted-metadata` action on the `stytch.member` Resource. Alternatively, if the Member Session matches the Member associated with the `member_id` passed in the request, the authorization check will also allow a Member Session that has permission to perform the `update.info.untrusted-metadata` action on the `stytch.self` Resource. */
    untrusted_metadata?: { [key: string]: unknown };
    /** Identifies the Member as a break glass user - someone who has permissions to authenticate into an Organization by bypassing the Organization's settings. A break glass account is typically used for emergency purposes to gain access outside of normal authentication procedures. Refer to the [Organization object](https://stytch.com/docs/b2b/api/organization-object) and its `auth_methods` and `allowed_auth_methods` fields for more details.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.is-breakglass` action on the `stytch.member` Resource. */
    is_breakglass?: boolean;
    /** Sets the Member's phone number. Throws an error if the Member already has a phone number. To change the Member's phone number, use the [Delete member phone number endpoint](https://stytch.com/docs/b2b/api/delete-member-mfa-phone-number) to delete the Member's existing phone number first.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.mfa-phone` action on the `stytch.member` Resource. Alternatively, if the Member Session matches the Member associated with the `member_id` passed in the request, the authorization check will also allow a Member Session that has permission to perform the `update.info.mfa-phone` action on the `stytch.self` Resource. */
    mfa_phone_number?: string;
    /** Sets whether the Member is enrolled in MFA. If true, the Member must complete an MFA step whenever they wish to log in to their Organization. If false, the Member only needs to complete an MFA step if the Organization's MFA policy is set to `REQUIRED_FOR_ALL`.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.mfa-enrolled` action on the `stytch.member` Resource. Alternatively, if the Member Session matches the Member associated with the `member_id` passed in the request, the authorization check will also allow a Member Session that has permission to perform the `update.settings.mfa-enrolled` action on the `stytch.self` Resource. */
    mfa_enrolled?: boolean;
    /** Roles to explicitly assign to this Member.  Will completely replace any existing explicitly assigned roles. See the  [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment.     If a Role is removed from a Member, and the Member is also implicitly assigned this Role from an SSO connection    or an SSO group, we will by default revoke any existing sessions for the Member that contain any SSO    authentication factors with the affected connection ID. You can preserve these sessions by passing in the    `preserve_existing_sessions` parameter with a value of `true`.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.roles` action on the `stytch.member` Resource. */
    roles?: (string)[];
    /** Whether to preserve existing sessions when explicit Roles that are revoked are also implicitly assigned   by SSO connection or SSO group. Defaults to `false` - that is, existing Member Sessions that contain SSO   authentication factors with the affected SSO connection IDs will be revoked. */
    preserve_existing_sessions?: boolean;
    /** The Member's default MFA method. This value is used to determine which secondary MFA method to use in the case of multiple methods registered for a Member. The current possible values are `sms_otp` and `totp`.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.settings.default-mfa-method` action on the `stytch.member` Resource. Alternatively, if the Member Session matches the Member associated with the `member_id` passed in the request, the authorization check will also allow a Member Session that has permission to perform the `update.settings.default-mfa-method` action on the `stytch.self` Resource. */
    default_mfa_method?: string;
    /** Updates the Member's `email_address`, if provided. This will clear any existing passwords and require re-verification of the new email address.         If a Member's email address is changed, other Members in the same Organization cannot use the old email address, although the Member may update back to their old email address.         A Member's email address can only be useable again by other Members if the Member is deleted.  If this field is provided and a session header is passed into the request, the Member Session must have permission to perform the `update.info.email` action on the `stytch.member` Resource. Members cannot update their own email address. */
    email_address?: string;
    /** An identifier that can be used in most API calls where a `member_id` is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within an organization, but may be reused across different organizations in the same project. */
    external_id?: string;
    /** If `unlink_email` is `true` and an `email_address` is provided, the Member's previous email will be deleted instead of retired. Defaults to `false`. */
    unlink_email?: boolean;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersUpdateResponse>;

  /**
   * Deletes a Member specified by `organization_id` and `member_id`.
   */
  apiOrganizationV1OrganizationsMembersDelete: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersDeleteResponse>;

  /**
   * Reactivates a deleted Member's status and its associated email status (if applicable) to active, specified by `organization_id` and `member_id`. This endpoint will only work for Members with at least one verified email where their `email_address_verified` is `true`.  Note that this endpoint does not accept an `external_id`. The Stytch `member_id` must be provided.
   */
  apiOrganizationV1OrganizationsMembersReactivate: (input: {
    body: ApiOrganizationV1OrganizationsMembersReactivateRequest;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersReactivateResponse>;

  /**
   * Delete a Member's MFA phone number.   To change a Member's phone number, you must first call this endpoint to delete the existing phone number.  Existing Member Sessions that include a phone number authentication factor will not be revoked if the phone number is deleted, and MFA will not be enforced until the Member logs in again. If you wish to enforce MFA immediately after a phone number is deleted, you can do so by prompting the Member to enter a new phone number and calling the [OTP SMS send](https://stytch.com/docs/b2b/api/otp-sms-send) endpoint, then calling the [OTP SMS Authenticate](https://stytch.com/docs/b2b/api/authenticate-otp-sms) endpoint.
   */
  apiOrganizationV1OrganizationsMembersDeleteMfaPhoneNumber: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersDeleteMfaPhoneNumberResponse>;

  /**
   * Delete a Member's MFA TOTP registration.  To mint a new registration for a Member, you must first call this endpoint to delete the existing registration.  Existing Member Sessions that include the TOTP authentication factor will not be revoked if the registration is deleted, and MFA will not be enforced until the Member logs in again.
   */
  apiOrganizationV1OrganizationsMembersDeleteTotp: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersDeleteTotpResponse>;

  /**
   *  **Warning**: This endpoint is not recommended for use in login flows. Scaling issues may occur, as search performance may vary from ~150 milliseconds to 9 seconds depending on query complexity and rate limits are set to 100 requests/minute.  Search for Members within specified Organizations. An array with at least one `organization_id` is required. Submitting an empty `query` returns all non-deleted Members within the specified Organizations.  All fuzzy search filters require a minimum of three characters.
   */
  apiOrganizationV1OrganizationsMembersSearch: (input: {
    /** An array of organization_ids. At least one value is required. */
    organization_ids: (string)[];
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
    /** The optional query object contains the operator, i.e. `AND` or `OR`, and the operands that will filter your results. Only an operator is required. If you include no operands, no filtering will be applied. If you include no query object, it will return all Members with no filtering applied. */
    query?: ApiOrganizationV1SearchQuery;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersSearchResponse>;

  /**
   * Delete a Member's password.   This endpoint only works for Organization-scoped passwords. For cross-org password Projects, use [Require Password Reset By Email](https://stytch.com/docs/b2b/api/passwords-require-reset-by-email) instead.
   */
  apiOrganizationV1OrganizationsMembersDeletePassword: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a Member's password. */
    member_password_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersDeletePasswordResponse>;

  /**
   * Get a Member by `member_id`. This endpoint does not require an `organization_id`, enabling you to get members across organizations. This is a dangerous operation. Incorrect use may open you up to indirect object reference (IDOR) attacks. We recommend using the [Get Member](https://stytch.com/docs/b2b/api/get-member) API instead.
   */
  apiOrganizationV1OrganizationsMembersDangerouslyGet: (input: {
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. */
    member_id: string;
    /** Whether to include deleted Members in the response. Defaults to false. */
    include_deleted?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersGetResponse>;

  /**
   * Retrieve the saved OIDC access tokens and ID tokens for a member. After a successful OIDC login, Stytch will save the  issued access token and ID token from the identity provider. If a refresh token has been issued, Stytch will refresh the  access token automatically.
   */
  apiOrganizationV1OrganizationsMembersOidcProviders: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** Whether to return the refresh token Stytch has stored for the OAuth Provider. Defaults to false. **Important:** If your application exchanges the refresh token, Stytch may not be able to automatically refresh access tokens in the future. */
    include_refresh_token?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOidcProvidersResponse>;

  /**
   * Unlinks a retired email address from a Member specified by their `organization_id` and `member_id`. The email address to be retired can be identified in the request body by either its `email_id`, its `email_address`, or both. If using both identifiers they must refer to the same email.  A previously active email address can be marked as retired in one of two ways:  - It's replaced with a new primary email address during an explicit Member update. - A new email address is surfaced by an OAuth, SAML or OIDC provider. In this case the new email address becomes the   Member's primary email address and the old primary email address is retired.  A retired email address cannot be used by other Members in the same Organization. However, unlinking retired email addresses allows them to be subsequently re-used by other Organization Members. Retired email addresses can be viewed on the [Member object](https://stytch.com/docs/b2b/api/member-object).
   */
  apiOrganizationV1OrganizationsMembersUnlinkRetiredEmail: (input: {
    /** The globally unique UUID of a Member's email. */
    email_id?: string;
    /** The email address of the Member. */
    email_address?: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersUnlinkRetiredEmailResponse>;

  /**
   * Starts a self-serve email update for a Member specified by their `organization_id` and `member_id`. To perform a self-serve update, members must be active and have an active, verified email address.  The new email address must meet the following requirements:  - Must not be in use by another member (retired emails count as used until they are [unlinked](https://stytch.com/docs/b2b/api/unlink-retired-member-email)) - Must not be updating for another member (i.e. two members cannot attempt to update to the same email at once)  The member will receive an Email Magic Link (or Email OTP Code, if `EMAIL_OTP` is specified as the delivery method) that expires in 5 minutes. If they do not verify their new email address in that timeframe, the email will be freed up for other members to use.  If using Email Magic Links, the magic link will redirect to your `login_redirect_url` (or the configured default if one isn't provided), and you should invoke the [Authenticate Magic Link](https://stytch.com/docs/b2b/api/authenticate-magic-link) endpoint as normal to complete the flow.  If using Email OTP Codes, you should invoke the [Authenticate Email OTP Code](https://stytch.com/docs/b2b/api/authenticate-email-otp) endpoint as normal to complete the flow. Make sure to pass the new email address to the endpoint.
   */
  apiOrganizationV1OrganizationsMembersStartEmailUpdate: (input: {
    /** The new email address for the Member. */
    email_address: string;
    /** The URL that the Member clicks from the login Email Magic Link. This URL should be an endpoint in the backend server that   verifies the request by querying Stytch's authenticate endpoint and finishes the login. If this value is not passed, the default login   redirect URL that you set in your Dashboard is used. If you have not set a default login redirect URL, an error is returned. */
    login_redirect_url?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOrganizationV1StartEmailUpdateRequestLocale;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic Links - Login”. */
    login_template_id?: string;
    /** The method that should be used to verify a member's new email address. The options are `EMAIL_MAGIC_LINK` or `EMAIL_OTP`. This field is optional, if no value is provided, `EMAIL_MAGIC_LINK` will be used. */
    delivery_method?: ApiOrganizationV1StartEmailUpdateRequestDeliveryMethod;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersStartEmailUpdateResponse>;

  /**
   * Member Get Connected Apps retrieves a list of Connected Apps with which the Member has successfully completed an authorization flow. If the Member revokes a Connected App's access (e.g. via the Revoke Connected App endpoint) then the Connected App will no longer be returned in the response. A Connected App's access may also be revoked if the Organization's allowed Connected App policy changes.
   */
  apiOrganizationV1OrganizationsMembersGetConnectedApps: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersGetConnectedAppsResponse>;

  /**
   * Deleteexternalid
   */
  apiOrganizationV1OrganizationsMembersDeleteExternalId: (input: {
    organization_id: string;
    member_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersDeleteExternalIdResponse>;

  /**
   * Creates a Member. An `organization_id` and `email_address` are required.
   */
  apiOrganizationV1OrganizationsMembersCreate: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The name of the Member. */
    name?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data. */
    trusted_metadata?: { [key: string]: unknown };
    /** An arbitrary JSON object of application-specific data. These fields can be edited directly by the   frontend SDK, and should not be used to store critical information. See the [Metadata resource](https://stytch.com/docs/b2b/api/metadata)   for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** Flag for whether or not to save a Member as `pending` or `active` in Stytch. It defaults to false. If true, new Members will be created with status `pending` in Stytch's backend. Their status will remain `pending` and they will continue to receive signup email templates for every Email Magic Link until that Member authenticates and becomes `active`. If false, new Members will be created with status `active`. */
    create_member_as_pending?: boolean;
    /** Identifies the Member as a break glass user - someone who has permissions to authenticate into an Organization by bypassing the Organization's settings. A break glass account is typically used for emergency purposes to gain access outside of normal authentication procedures. Refer to the [Organization object](https://stytch.com/docs/b2b/api/organization-object) and its `auth_methods` and `allowed_auth_methods` fields for more details. */
    is_breakglass?: boolean;
    /** The Member's phone number. A Member may only have one phone number. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). */
    mfa_phone_number?: string;
    /** Sets whether the Member is enrolled in MFA. If true, the Member must complete an MFA step whenever they wish to log in to their Organization. If false, the Member only needs to complete an MFA step if the Organization's MFA policy is set to `REQUIRED_FOR_ALL`. */
    mfa_enrolled?: boolean;
    /** Roles to explicitly assign to this Member. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment)    for more information about role assignment. */
    roles?: (string)[];
    /** An identifier that can be used in most API calls where a `member_id` is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within an organization, but may be reused across different organizations in the same project. */
    external_id?: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersCreateResponse>;

  /**
   * Get a Member by `member_id` or `email_address`.
   */
  apiOrganizationV1OrganizationsMembersGet: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id?: string;
    /** The email address of the Member. */
    email_address?: string;
  }) => Promise<ApiOrganizationV1OrganizationsMembersGetResponse>;

  /**
   * Retrieve the saved Google access token and ID token for a member. After a successful OAuth login, Stytch will save the  issued access token and ID token from the identity provider. If a refresh token has been issued, Stytch will refresh the  access token automatically.  Google One Tap does not return access tokens. If the member has only authenticated through Google One Tap and not through a regular Google OAuth flow, this endpoint will not return any tokens.  __Note:__ Google does not issue a refresh token on every login, and refresh tokens may expire if unused. To force a refresh token to be issued, pass the `?provider_prompt=consent` query param into the [Start Google OAuth flow](https://stytch.com/docs/b2b/api/oauth-google-start) endpoint.
   */
  apiOrganizationV1OrganizationsMembersOauthProvidersGoogle: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** Whether to return the refresh token Stytch has stored for the OAuth Provider. Defaults to false. **Important:** If your application exchanges the refresh token, Stytch may not be able to automatically refresh access tokens in the future. */
    include_refresh_token?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOauthProvidersGoogleResponse>;

  /**
   * Retrieve the saved Microsoft access token and ID token for a member. After a successful OAuth login, Stytch will save the issued access token and ID token from the identity provider. If a refresh token has been issued, Stytch will refresh the access token automatically.
   */
  apiOrganizationV1OrganizationsMembersOauthProvidersMicrosoft: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** Whether to return the refresh token Stytch has stored for the OAuth Provider. Defaults to false. **Important:** If your application exchanges the refresh token, Stytch may not be able to automatically refresh access tokens in the future. */
    include_refresh_token?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOauthProvidersMicrosoftResponse>;

  /**
   * Retrieve the saved Slack access token and ID token for a member. After a successful OAuth login, Stytch will save the  issued access token and ID token from the identity provider.
   */
  apiOrganizationV1OrganizationsMembersOauthProvidersSlack: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOauthProvidersSlackResponse>;

  /**
   * Retrieve the saved Hubspot access token and ID token for a member. After a successful OAuth login, Stytch will save the  issued access token and ID token from the identity provider. If a refresh token has been issued, Stytch will refresh the  access token automatically.
   */
  apiOrganizationV1OrganizationsMembersOauthProvidersHubspot: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** Whether to return the refresh token Stytch has stored for the OAuth Provider. Defaults to false. **Important:** If your application exchanges the refresh token, Stytch may not be able to automatically refresh access tokens in the future. */
    include_refresh_token?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOauthProvidersHubspotResponse>;

  /**
   * Retrieve the saved GitHub access token for a Member. After a successful OAuth login, Stytch will save the  issued access token from the identity provider. GitHub does not issue refresh tokens, but will invalidate access tokens after very long periods of inactivity.
   */
  apiOrganizationV1OrganizationsMembersOauthProvidersGithub: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** Whether to return the refresh token Stytch has stored for the OAuth Provider. Defaults to false. **Important:** If your application exchanges the refresh token, Stytch may not be able to automatically refresh access tokens in the future. */
    include_refresh_token?: boolean;
  }) => Promise<ApiOrganizationV1OrganizationsMembersOauthProvidersGithubResponse>;

  /**
   * Revoke Connected App revokes a Connected App's access to a Member and revokes all active tokens that have been created on the Member's behalf. New tokens cannot be created until the Member completes a new authorization flow with the Connected App.
   */
  apiOrganizationV1OrganizationsMembersConnectedAppsRevoke: (input: {
    body: ApiOrganizationV1OrganizationsMembersConnectedAppsRevokeRequest;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The ID of the Connected App. */
    connected_app_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiOrganizationV1OrganizationsMembersConnectedAppsRevokeResponse>;

  /**
   * Initiates a request for authorization of a Connected App to access a Member's account.  Call this endpoint using the query parameters from an OAuth Authorization request. This endpoint validates various fields (`scope`, `client_id`, `redirect_uri`, `prompt`, etc...) are correct and returns relevant information for rendering an OAuth Consent Screen.  This endpoint returns: - A public representation of the Connected App requesting authorization - Whether _explicit_ consent must be granted before proceeding with the authorization - A list of scopes the Member has the ability to grant the Connected App  Use this response to prompt the Member for consent (if necessary) before calling the [Submit OAuth Authorization](https://stytch.com/docs/b2b/api/connected-apps-oauth-authorize) endpoint.  Exactly one of the following must be provided to identify the Member granting authorization: - `organization_id` + `member_id` - `session_token` - `session_jwt`  If a `session_token` or `session_jwt` is passed, the OAuth Authorization will be linked to the Member's session for tracking purposes. One of these fields must be used if the Connected App intends to complete the [Exchange Access Token](https://stytch.com/docs/b2b/api/connected-app-access-token-exchange) flow.
   */
  apiB2BIdpV1B2BIdpOauthAuthorizeStart: (input: {
    /** The ID of the Connected App client. */
    client_id: string;
    /** The callback URI used to redirect the user after authentication. This is the same URI provided at the start of the OAuth flow.  This field is required when using the `authorization_code` grant. */
    redirect_uri: string;
    /** The OAuth 2.0 response type. For authorization code flows this value is `code`. */
    response_type: string;
    /** An array of scopes requested by the client. */
    scopes: (string)[];
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id?: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Space separated list that specifies how the Authorization Server should prompt the user for reauthentication and consent. Only `consent` is supported today. */
    prompt?: string;
  }) => Promise<ApiB2BIdpV1B2BIdpOauthAuthorizeStartResponse>;

  /**
   * Completes a request for authorization of a Connected App to access a Member's account.  Call this endpoint using the query parameters from an OAuth Authorization request, after previously validating those parameters using the [Preflight Check](https://stytch.com/docs/b2b/api/connected-apps-oauth-authorize-start) API. Note that this endpoint takes in a few additional parameters the preflight check does not- `state`, `nonce`, and `code_challenge`.  If the authorization was successful, the `redirect_uri` will contain a valid `authorization_code` embedded as a query parameter. If the authorization was unsuccessful, the `redirect_uri` will contain an OAuth2.1 `error_code`. In both cases, redirect the Member to the location for the response to be consumed by the Connected App.  Exactly one of the following must be provided to identify the Member granting authorization: - `organization_id` + `member_id` - `session_token` - `session_jwt`  If a `session_token` or `session_jwt` is passed, the OAuth Authorization will be linked to the Member's session for tracking purposes. One of these fields must be used if the Connected App intends to complete the [Exchange Access Token](https://stytch.com/docs/b2b/api/connected-app-access-token-exchange) flow.
   */
  apiB2BIdpV1B2BIdpOauthAuthorize: (input: {
    /** Indicates whether the user granted the requested scopes. */
    consent_granted: boolean;
    /** An array of scopes requested by the client. */
    scopes: (string)[];
    /** The ID of the Connected App client. */
    client_id: string;
    /** The callback URI used to redirect the user after authentication. This is the same URI provided at the start of the OAuth flow.  This field is required when using the `authorization_code` grant. */
    redirect_uri: string;
    /** The OAuth 2.0 response type. For authorization code flows this value is `code`. */
    response_type: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id?: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Space separated list that specifies how the Authorization Server should prompt the user for reauthentication and consent. Only `consent` is supported today. */
    prompt?: string;
    /** An opaque value used to maintain state between the request and callback. */
    state?: string;
    /** A string used to associate a client session with an ID token to mitigate replay attacks. */
    nonce?: string;
    /** A base64url encoded challenge derived from the code verifier for PKCE flows. */
    code_challenge?: string;
    resources?: (string)[];
  }) => Promise<ApiB2BIdpV1B2BIdpOauthAuthorizeResponse>;

  /**
   * Add a User to Stytch. A `user_id` is returned in the response that can then be used to perform other operations within Stytch. An `email` or a `phone_number` is required.
   */
  apiUserV1Create: (input: {
    /** The email address of the end user. */
    email?: string;
    /** The name of the user. Each field in the name object is optional. */
    name?: ApiUserV1Name;
    attributes?: ApiAttributeV1Attributes;
    /** The phone number to use for one-time passcodes. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). You may use +10000000000 to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    phone_number?: string;
    /** Flag for whether or not to save a user as pending vs active in Stytch. Defaults to false.         If true, users will be saved with status pending in Stytch's backend until authenticated.         If false, users will be created as active. An example usage of         a true flag would be to require users to verify their phone by entering the OTP code before creating         an account for them. */
    create_user_as_pending?: boolean;
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The `untrusted_metadata` field contains an arbitrary JSON object of application-specific data. Untrusted metadata can be edited by end users directly via the SDK, and **cannot be used to store critical information.** See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** An identifier that can be used in API calls wherever a user_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. */
    external_id?: string;
    /** Roles to explicitly assign to this User.    See the [RBAC guide](https://stytch.com/docs/guides/rbac/role-assignment) for more information about role assignment. */
    roles?: (string)[];
  }) => Promise<ApiUserV1CreateResponse>;

  /**
   * Get information about a specific User.
   */
  apiUserV1Get: (input: {
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiUserV1GetResponse>;

  /**
   * Update a User's attributes.  **Note:** In order to add a new email address or phone number to an existing User object, pass the new email address or phone number into the respective `/send` endpoint for the authentication method of your choice. If you specify the existing User's `user_id` while calling the `/send` endpoint, the new, unverified email address or phone number will be added to the existing User object. If the user successfully authenticates within 5 minutes of the `/send` request, the new email address or phone number will be marked as verified and remain permanently on the existing Stytch User. Otherwise, it will be removed from the User object, and any subsequent login requests using that phone number will create a new User. We require this process to guard against an account takeover vulnerability.
   */
  apiUserV1Update: (input: {
    /** The name of the user. Each field in the name object is optional. */
    name?: ApiUserV1Name;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The `untrusted_metadata` field contains an arbitrary JSON object of application-specific data. Untrusted metadata can be edited by end users directly via the SDK, and **cannot be used to store critical information.** See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** An identifier that can be used in API calls wherever a user_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. */
    external_id?: string;
    /** Roles to explicitly assign to this User.    See the [RBAC guide](https://stytch.com/docs/guides/rbac/role-assignment) for more information about role assignment. */
    roles?: (string)[];
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiUserV1UpdateResponse>;

  /**
   * Delete a User from Stytch.
   */
  apiUserV1Delete: (input: {
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiUserV1DeleteResponse>;

  /**
   *  **Warning**: This endpoint is not recommended for use in login flows. Scaling issues may occur, as search performance may vary from ~150 milliseconds to 9 seconds depending on query complexity and rate limits are set to 150 requests/minute.  Search for Users within your Stytch Project.  Use the `query` object to filter by different fields. See the `query.operands.filter_value` documentation below for a list of available filters.  ### Export all User data  Submit an empty `query` in your Search Users request to return all of your Stytch Project's Users.  [This Github repository](https://github.com/stytchauth/stytch-node-export-users) contains a utility that leverages the Search Users endpoint to export all of your User data to a CSV or JSON file.
   */
  apiUserV1Search: (input: {
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
    /** The optional query object contains the operator, i.e. `AND` or `OR`, and the operands that will filter your results. Only an operator is required. If you include no operands, no filtering will be applied. If you include no query object, it will return all results with no filtering applied. */
    query?: ApiUserV1SearchUsersQuery;
  }) => Promise<ApiUserV1SearchResponse>;

  /**
   * Exchange a user's email address or phone number for another.  Must pass either an `email_address` or a `phone_number`.  This endpoint only works if the user has exactly one factor. You are able to exchange the type of factor for another as well, i.e. exchange an `email_address` for a `phone_number`.  Use this endpoint with caution as it performs an admin level action.
   */
  apiUserV1ExchangePrimaryFactor: (input: {
    /** The email address to exchange to. */
    email_address?: string;
    /** The phone number to exchange to. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). */
    phone_number?: string;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiUserV1ExchangePrimaryFactorResponse>;

  /**
   * Delete an email from a User.
   */
  apiUserV1DeleteEmail: (input: {
    /** The `email_id` to be deleted. */
    email_id: string;
  }) => Promise<ApiUserV1DeleteEmailResponse>;

  /**
   * Delete a phone number from a User.
   */
  apiUserV1DeletePhoneNumber: (input: {
    /** The `phone_id` to be deleted. */
    phone_id: string;
  }) => Promise<ApiUserV1DeletePhoneNumberResponse>;

  /**
   * Delete a WebAuthn registration from a User.
   */
  apiUserV1DeleteWebAuthnRegistration: (input: {
    /** The `webauthn_registration_id` to be deleted. */
    webauthn_registration_id: string;
  }) => Promise<ApiUserV1DeleteWebAuthnRegistrationResponse>;

  /**
   * Delete a biometric registration from a User.
   */
  apiUserV1DeleteBiometricRegistration: (input: {
    /** The `biometric_registration_id` to be deleted. */
    biometric_registration_id: string;
  }) => Promise<ApiUserV1DeleteBiometricRegistrationResponse>;

  /**
   * Delete a TOTP from a User.
   */
  apiUserV1DeleteTotp: (input: {
    /** The `totp_id` to be deleted. */
    totp_id: string;
  }) => Promise<ApiUserV1DeleteTotpResponse>;

  /**
   * Delete a crypto wallet from a User.
   */
  apiUserV1DeleteCryptoWallet: (input: {
    /** The `crypto_wallet_id` to be deleted. */
    crypto_wallet_id: string;
  }) => Promise<ApiUserV1DeleteCryptoWalletResponse>;

  /**
   * Delete a password from a User.
   */
  apiUserV1DeletePassword: (input: {
    /** The `password_id` to be deleted. */
    password_id: string;
  }) => Promise<ApiUserV1DeletePasswordResponse>;

  /**
   * Delete an OAuth registration from a User.
   */
  apiUserV1DeleteOAuthRegistration: (input: {
    /** The `oauth_user_registration_id` to be deleted. */
    oauth_user_registration_id: string;
  }) => Promise<ApiUserV1DeleteOAuthRegistrationResponse>;

  /**
   * Deleteexternalid
   */
  apiUserV1DeleteExternalId: (input: {
    user_id: string;
  }) => Promise<ApiUserV1DeleteExternalIdResponse>;

  /**
   * User Get Connected Apps retrieves a list of Connected Apps with which the User has successfully completed an authorization flow. If the User revokes a Connected App's access (e.g. via the Revoke Connected App endpoint) then the Connected App will no longer be returned in the response.
   */
  apiUserV1ConnectedApps: (input: {
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiUserV1ConnectedAppsResponse>;

  /**
   * Revoke Connected App revokes a Connected App's access to a User and revokes all active tokens that have been created on the User's behalf. New tokens cannot be created until the User completes a new authorization flow with the Connected App.
   */
  apiUserV1Revoke: (input: {
    body: ApiUserV1RevokeRequest;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The ID of the Connected App. */
    connected_app_id: string;
  }) => Promise<ApiUserV1RevokeResponse>;

  /**
   * List all active Sessions for a given `user_id`. All timestamps are formatted according to the RFC 3339 standard and are expressed in UTC, e.g. `2021-12-29T12:33:09Z`.
   */
  apiSessionV1Get: (input: {
    /** The `user_id` to get active Sessions for. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiSessionV1GetResponse>;

  /**
   * Authenticate a session token or session JWT and retrieve associated session data. If `session_duration_minutes` is included, update the lifetime of the session to be that many minutes from now. All timestamps are formatted according to the RFC 3339 standard and are expressed in UTC, e.g. `2021-12-29T12:33:09Z`. This endpoint requires exactly one `session_jwt` or `session_token` as part of the request. If both are included, you will receive a `too_many_session_arguments` error.  You may provide a JWT that needs to be refreshed and is expired according to its `exp` claim. A new JWT will be returned if both the signature and the underlying Session are still valid. See our [How to use Stytch Session JWTs](https://stytch.com/docs/guides/sessions/using-jwts) guide for more information.
   */
  apiSessionV1Authenticate: (input: {
    /** The session token to authenticate. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now; minimum of 5 and a maximum of 527040 minutes (366 days). Note that a successful authentication will continue to extend the session this many minutes. */
    session_duration_minutes?: number;
    /** The JWT to authenticate. You may provide a JWT that has expired according to its `exp` claim and needs to be refreshed. If the signature is valid and the underlying session is still active then Stytch will return a new JWT. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If an `authorization_check` object is passed in, this endpoint will also check if the User is   authorized to perform the given action on the given Resource. A User is authorized if they are assigned a Role with adequate permissions.    If the User is not authorized to perform the specified action on the specified Resource, a 403 error will be thrown.   Otherwise, the response will contain a list of Roles that satisfied the authorization check. */
    authorization_check?: ApiSessionV1AuthorizationCheck;
  }) => Promise<ApiSessionV1AuthenticateResponse>;

  /**
   * Revoke a Session, immediately invalidating all of its session tokens. You can revoke a session in three ways: using its ID, or using one of its session tokens, or one of its JWTs. This endpoint requires exactly one of those to be included in the request. It will return an error if multiple are present.
   */
  apiSessionV1Revoke: (input: {
    /** The `session_id` to revoke. */
    session_id?: string;
    /** The session token to revoke. */
    session_token?: string;
    /** A JWT for the session to revoke. */
    session_jwt?: string;
  }) => Promise<ApiSessionV1RevokeResponse>;

  /**
   * Migrate a session from an external OIDC compliant endpoint. Stytch will call the external UserInfo endpoint defined in your Stytch Project settings in the [Dashboard](https://stytch.com/dashboard), and then perform a lookup using the `session_token`. If the response contains a valid email address, Stytch will attempt to match that email address with an existing User and create a Stytch Session. You will need to create the user before using this endpoint.
   */
  apiSessionV1Migrate: (input: {
    /** The authorization token Stytch will pass in to the external userinfo endpoint. */
    session_token: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiSessionV1MigrateResponse>;

  /**
   * Use this endpoint to exchange a Connected Apps Access Token back into a Stytch Session for the underlying User.  This session can be used with the Stytch SDKs and APIs.  The Access Token must contain the `full_access` scope (only available to First Party clients) and must not be more than 5 minutes old. Access Tokens may only be exchanged a single time.
   */
  apiSessionV1ExchangeAccessToken: (input: {
    /** The access token to exchange for a Stytch Session. Must be granted the `full_access` scope. */
    access_token: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiSessionV1ExchangeAccessTokenResponse>;

  /**
   * Get the JSON Web Key Set (JWKS) for a project.  Within the JWKS, the JSON Web Keys are rotated every ~6 months. Upon rotation, new JWTs will be signed using the new key, and both keys will be returned by this endpoint for a period of 1 month.  JWTs have a set lifetime of 5 minutes, so there will be a 5 minute period where some JWTs will be signed by the old keys, and some JWTs will be signed by the new keys. The correct key to use for validation is determined by matching the `kid` value of the JWT and key.  If you're using one of our [backend SDKs](https://stytch.com/docs/b2b/sdks), the JSON Web Key (JWK) rotation will be handled for you.  If you're using your own JWT validation library, many have built-in support for JWK rotation, and you'll just need to supply this API endpoint. If not, your application should decide which JWK to use for validation by inspecting the `kid` value.  See our [How to use Stytch Session JWTs](https://stytch.com/docs/guides/sessions/using-jwts) guide for more information.
   */
  apiSessionV1GetJwks: (input: {
    /** The `project_id` to get the JWKS for. */
    project_id: string;
  }) => Promise<ApiSessionV1GetJwksResponse>;

  /**
   * Exchange an auth token issued by a trusted identity provider for a Stytch session. You must first register a Trusted Auth Token profile in the Stytch dashboard [here](https://stytch.com/dashboard/trusted-auth-tokens). If a session token or session JWT is provided, it will add the trusted auth token as an authentication factor to the existing session.
   */
  apiSessionV1Attest: (input: {
    /** The ID of the trusted auth token profile to use for attestation. */
    profile_id: string;
    /** The trusted auth token to authenticate. */
    token: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** The `session_token` for the session that you wish to add the trusted auth token authentication factor to. */
    session_token?: string;
    /** The `session_jwt` for the session that you wish to add the trusted auth token authentication factor to. */
    session_jwt?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiSessionV1AttestResponse>;

  /**
   * Retrieves all active Sessions for a Member.
   */
  apiB2BSessionV1Get: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
  }) => Promise<ApiB2BSessionV1GetResponse>;

  /**
   * Authenticates a Session and updates its lifetime by the specified `session_duration_minutes`. If the `session_duration_minutes` is not specified, a Session will not be extended. This endpoint requires either a `session_jwt` or `session_token` be included in the request. It will return an error if both are present.  You may provide a JWT that needs to be refreshed and is expired according to its `exp` claim. A new JWT will be returned if both the signature and the underlying Session are still valid. See our [How to use Stytch Session JWTs](https://stytch.com/docs/b2b/guides/sessions/resources/using-jwts) guide for more information.  If an `authorization_check` object is passed in, this method will also check if the Member is authorized to perform the given action on the given Resource in the specified Organization. A Member is authorized if their Member Session contains a Role, assigned [explicitly or implicitly](https://stytch.com/docs/b2b/guides/rbac/role-assignment), with adequate permissions. In addition, the `organization_id` passed in the authorization check must match the Member's Organization.  If the Member is not authorized to perform the specified action on the specified Resource, or if the `organization_id` does not match the Member's Organization, a 403 error will be thrown. Otherwise, the response will contain a list of Roles that satisfied the authorization check.
   */
  apiB2BSessionV1Authenticate: (input: {
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If an `authorization_check` object is passed in, this endpoint will also check if the Member is   authorized to perform the given action on the given Resource in the specified Organization. A Member is authorized if   their Member Session contains a Role, assigned   [explicitly or implicitly](https://stytch.com/docs/b2b/guides/rbac/role-assignment), with adequate permissions.   In addition, the `organization_id` passed in the authorization check must match the Member's Organization.    The Roles on the Member Session may differ from the Roles you see on the Member object - Roles that are implicitly   assigned by SSO connection or SSO group will only be valid for a Member Session if there is at least one authentication   factor on the Member Session from the specified SSO connection.    If the Member is not authorized to perform the specified action on the specified Resource, or if the   `organization_id` does not match the Member's Organization, a 403 error will be thrown.   Otherwise, the response will contain a list of Roles that satisfied the authorization check. */
    authorization_check?: ApiB2BSessionV1AuthorizationCheck;
  }) => Promise<ApiB2BSessionV1AuthenticateResponse>;

  /**
   * Revoke a Session and immediately invalidate all its tokens. To revoke a specific Session, pass either the `member_session_id`, `session_token`, or `session_jwt`. To revoke all Sessions for a Member, pass the `member_id`.
   */
  apiB2BSessionV1Revoke: (input: {
    /** Globally unique UUID that identifies a specific Session in the Stytch API. The `member_session_id` is critical to perform operations on an Session, so be sure to preserve this value. */
    member_session_id?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. */
    member_id?: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BSessionV1RevokeResponse>;

  /**
   * Use this endpoint to exchange a Member's existing session for another session in a different Organization. This can be used to accept an invite, but not to create a new member via domain matching.  To create a new member via email domain JIT Provisioning, use the [Exchange Intermediate Session](https://stytch.com/docs/b2b/api/exchange-intermediate-session) flow instead.  If the user **has** already satisfied the authentication requirements of the Organization they are trying to switch into, this API will return `member_authenticated: true` and a `session_token` and `session_jwt`.  If the user **has not** satisfied the primary or secondary authentication requirements of the Organization they are attempting to switch into, this API will return `member_authenticated: false` and an `intermediate_session_token`.  If `primary_required` is set, prompt the user to fulfill the Organization's auth requirements using the options returned in `primary_required.allowed_auth_methods`.  If `primary_required` is null and `mfa_required` is set, check `mfa_required.member_options` to determine if the Member has SMS OTP or TOTP set up for MFA and prompt accordingly. If the Member has SMS OTP, check `mfa_required.secondary_auth_initiated` to see if the OTP has already been sent.  Include the `intermediate_session_token` returned above when calling the `authenticate()` method that the user needed to perform. Once the user has completed the authentication requirements they were missing, they will be granted a full `session_token` and `session_jwt` to indicate they have successfully logged into the Organization.  The `intermediate_session_token` can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to join a different Organization or create a new one. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.
   */
  apiB2BSessionV1Exchange: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The `session_token` belonging to the member that you wish to associate the email with. */
    session_token?: string;
    /** The `session_jwt` belonging to the member that you wish to associate the email with. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BSessionV1ExchangeRequestLocale;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BSessionV1ExchangeResponse>;

  /**
   * Use this endpoint to exchange a Connected Apps Access Token back into a Member Session for the underlying Member.  This session can be used with the Stytch SDKs and APIs.  The Access Token must contain the `full_access` scope (only available to First Party clients) and must not be more than 5 minutes old. Access Tokens may only be exchanged a single time.  Because the Member previously completed MFA and satisfied all Organization authentication requirements at the time of the original Access Token issuance, this endpoint will never return an `intermediate_session_token` or require MFA.
   */
  apiB2BSessionV1ExchangeAccessToken: (input: {
    /** The access token to exchange for a Stytch Session. Must be granted the `full_access` scope. */
    access_token: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BSessionV1ExchangeAccessTokenResponse>;

  /**
   * Exchange an auth token issued by a trusted identity provider for a Stytch session. You must first register a Trusted Auth Token profile in the Stytch dashboard [here](https://stytch.com/dashboard/trusted-auth-tokens).  If a session token or session JWT is provided, it will add the trusted auth token as an authentication factor to the existing session.
   */
  apiB2BSessionV1Attest: (input: {
    /** The ID of the trusted auth token profile to use for attestation. */
    profile_id: string;
    /** The trusted auth token to authenticate. The token must have an organization ID claim if JIT provisioning is enabled. */
    token: string;
    /** The organization ID that the session should be authenticated in. Must be provided if the trusted auth token does not have an organization ID claim. */
    organization_id?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** The `session_token` for the session that you wish to add the trusted auth token authentication factor to. */
    session_token?: string;
    /** The `session_jwt` for the session that you wish to add the trusted auth token authentication factor to. */
    session_jwt?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BSessionV1AttestResponse>;

  /**
   * Migrate a session from an external OIDC compliant endpoint. Stytch will call the external UserInfo endpoint defined in your Stytch Project settings in the [Dashboard](https://stytch.com/dashboard/migrations), and then perform a lookup using the `session_token`. If the response contains a valid email address, Stytch will attempt to match that email address with an existing Member in your Organization and create a Stytch Session. You will need to create the member before using this endpoint.
   */
  apiB2BSessionV1Migrate: (input: {
    /** The authorization token Stytch will pass in to the external userinfo endpoint. */
    session_token: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
  }) => Promise<ApiB2BSessionV1MigrateResponse>;

  /**
   * Get the JSON Web Key Set (JWKS) for a project.  Within the JWKS, the JSON Web Keys are rotated every ~6 months. Upon rotation, new JWTs will be signed using the new key, and both keys will be returned by this endpoint for a period of 1 month.  JWTs have a set lifetime of 5 minutes, so there will be a 5 minute period where some JWTs will be signed by the old keys, and some JWTs will be signed by the new keys. The correct key to use for validation is determined by matching the `kid` value of the JWT and key.  If you're using one of our [backend SDKs](https://stytch.com/docs/b2b/sdks), the JSON Web Key (JWK) rotation will be handled for you.  If you're using your own JWT validation library, many have built-in support for JWK rotation, and you'll just need to supply this API endpoint. If not, your application should decide which JWK to use for validation by inspecting the `kid` value.  See our [How to use Stytch Session JWTs](https://stytch.com/docs/b2b/guides/sessions/resources/using-jwts) guide for more information.
   */
  apiB2BSessionV1GetJwks: (input: {
    /** The `project_id` to get the JWKS for. */
    project_id: string;
  }) => Promise<ApiB2BSessionV1GetJwksResponse>;

  /**
   * Authenticate an impersonation token to impersonate a Member. This endpoint requires an impersonation token that is not expired or previously used.  A Stytch session will be created for the impersonated member with a 60 minute duration. Impersonated sessions cannot be extended.  Prior to this step, you can generate an impersonation token by visiting the Stytch Dashboard, viewing a member, and clicking the `Impersonate Member` button.
   */
  apiB2BImpersonationV1Authenticate: (input: {
    /** The Member Impersonation token to authenticate. Expires in 5 minutes by default. */
    impersonation_token: string;
  }) => Promise<ApiB2BImpersonationV1AuthenticateResponse>;

  /**
   * Get the active RBAC Policy for your current Stytch Project. An RBAC Policy is the canonical document that stores all defined Resources and Roles within your RBAC permissioning model.  When using the backend SDKs, the RBAC Policy will be cached to allow for local evaluations, eliminating the need for an extra request to Stytch. The policy will be refreshed if an authorization check is requested and the RBAC policy was last updated more than 5 minutes ago.  Resources and Roles can be created and managed within the [RBAC page](https://stytch.com/dashboard/rbac) in the Dashboard. Additionally, [Role assignment](https://stytch.com/docs/b2b/guides/rbac/role-assignment) can be programmatically managed through certain Stytch API endpoints.  Check out the [RBAC overview](https://stytch.com/docs/b2b/guides/rbac/overview) to learn more about Stytch's RBAC permissioning model.
   */
  apiB2BRbacV1Policy: () => Promise<ApiB2BRbacV1PolicyResponse>;

  /**
   *  The organization RBAC policy feature is currently in private beta and must be enabled for your Workspace. Please contact Stytch support at support@stytch.com to request access.  Get the active RBAC Policy for a specific Organization within your Stytch Project. An Organization RBAC Policy contains the roles that have been defined specifically for that organization, allowing for organization-specific permissioning models.  This endpoint returns the organization-scoped roles that supplement the project-level RBAC policy. Organization policies allow you to define custom roles that are specific to individual organizations within your project.  When using the backend SDKs, the RBAC Policy will be cached to allow for local evaluations, eliminating the need for an extra request to Stytch. The policy will be refreshed if an authorization check is requested and the RBAC policy was last updated more than 5 minutes ago.  Organization-specific roles can be created and managed through this API endpoint, providing fine-grained control over permissions at the organization level.  Check out the [RBAC overview](https://stytch.com/docs/b2b/guides/rbac/overview) to learn more about Stytch's RBAC permissioning model and organization-scoped policies.
   */
  apiB2BRbacV1B2BRbacOrganizationsGetOrgPolicy: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
  }) => Promise<ApiB2BRbacV1B2BRbacOrganizationsGetOrgPolicyResponse>;

  /**
   *  The organization RBAC policy feature is currently in private beta and must be enabled for your Workspace. Please contact Stytch support at support@stytch.com to request access.  Set the RBAC Policy for a specific Organization within your Stytch Project. An Organization RBAC Policy allows you to define roles that are specific to that organization, providing fine-grained control over permissions at the organization level.  This endpoint allows you to create, update, or replace the organization-scoped roles for a given organization. Organization policies supplement the project-level RBAC policy with additional roles that are only applicable within the context of that specific organization.  The organization policy consists of roles, where each role defines: - A unique `role_id` to identify the role - A human-readable `description` of the role's purpose - A set of `permissions` that specify which actions can be performed on which resources  When you set an organization policy, it will replace any existing organization-specific roles for that organization. The project-level RBAC policy remains unchanged.  Organization-specific roles are useful for scenarios where different organizations within your project require different permission structures, such as: - Multi-tenant applications with varying access levels per tenant - Organizations with custom approval workflows - Different organizational hierarchies requiring unique role definitions  Check out the [RBAC overview](https://stytch.com/docs/b2b/guides/rbac/overview) to learn more about Stytch's RBAC permissioning model and organization-scoped policies.
   */
  apiB2BRbacV1B2BRbacOrganizationsSetOrgPolicy: (input: {
    /** The organization-specific RBAC Policy that contains roles defined for this organization. Organization policies supplement the project-level RBAC policy with additional roles that are specific to the organization. */
    org_policy: ApiB2BRbacV1OrgPolicy;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
  }) => Promise<ApiB2BRbacV1B2BRbacOrganizationsSetOrgPolicyResponse>;

  /**
   * Allows a Member to complete an MFA flow by consuming a recovery code. This consumes the recovery code and returns a session token that can be used to authenticate the Member.
   */
  apiB2BRecoveryCodesV1Recover: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The recovery code generated by a secondary MFA method. This code is used to authenticate in place of the secondary MFA method if that method as a backup. */
    recovery_code: string;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BRecoveryCodesV1RecoverResponse>;

  /**
   * Returns a Member's full set of active recovery codes.
   */
  apiB2BRecoveryCodesV1Get: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
  }) => Promise<ApiB2BRecoveryCodesV1GetResponse>;

  /**
   * Rotate a Member's recovery codes. This invalidates all existing recovery codes and generates a new set of recovery codes.
   */
  apiB2BRecoveryCodesV1Rotate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
  }) => Promise<ApiB2BRecoveryCodesV1RotateResponse>;

  /**
   * Create a new TOTP instance for a Member. The Member can use the authenticator application of their choice to scan the QR code or enter the secret.   If the Member already has an active MFA factor, then passing an intermediate session token, session token, or session JWT with the existing MFA factor on it is required to prevent bypassing MFA.    Otherwise, passing an intermediate session token, session token, or session JWT is not required, but if passed must match the `member_id` passed.
   */
  apiB2BTotpV1Create: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The expiration for the TOTP registration. If the newly created TOTP registration is not authenticated within this time frame the member will have to restart the registration flow. Defaults to 60 (1 hour) with a minimum of 5 and a maximum of 1440. */
    expiration_minutes?: number;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
  }) => Promise<ApiB2BTotpV1CreateResponse>;

  /**
   * Authenticate a Member provided TOTP.
   */
  apiB2BTotpV1Authenticate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The code to authenticate. */
    code: string;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** Optionally sets the Member’s MFA enrollment status upon a successful authentication. If the Organization’s MFA policy is `REQUIRED_FOR_ALL`, this field will be ignored. If this field is not passed in, the Member’s `mfa_enrolled` boolean will not be affected. The options are:     `enroll` – sets the Member's `mfa_enrolled` boolean to `true`. The Member will be required to complete an MFA step upon subsequent logins to the Organization.     `unenroll` –  sets the Member's `mfa_enrolled` boolean to `false`. The Member will no longer be required to complete MFA steps when logging in to the Organization.    */
    set_mfa_enrollment?: string;
    /** If passed will set the authenticated method to the default MFA method. Completing an MFA authentication flow for the first time for a Member will implicitly set the method to the default MFA method. This option can be used to update the default MFA method if multiple are being used. */
    set_default_mfa?: boolean;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BTotpV1AuthenticateResponse>;

  /**
   * Migrate an existing TOTP instance for a Member. Recovery codes are not required and will be minted for the Member if not provided.
   */
  apiB2BTotpV1Migrate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The TOTP secret key shared between the authenticator app and the server used to generate TOTP codes. */
    secret: string;
    /** An existing set of recovery codes to be imported into Stytch to be used to authenticate in place of the secondary MFA method. */
    recovery_codes: (string)[];
  }) => Promise<ApiB2BTotpV1MigrateResponse>;

  /**
   * Get the active RBAC Policy for your current Stytch Project. An RBAC Policy is the canonical document that stores all defined Resources and Roles within your RBAC permissioning model.  When using the backend SDKs, the RBAC Policy will be cached to allow for local evaluations, eliminating the need for an extra request to Stytch. The policy will be refreshed if an authorization check is requested and the RBAC policy was last updated more than 5 minutes ago.  Resources and Roles can be created and managed within the [RBAC page](https://stytch.com/dashboard/rbac) in the Dashboard. Additionally, [Role assignment](https://stytch.com/docs/guides/rbac/role-assignment) can be programmatically managed through certain Stytch API endpoints.  Check out the [RBAC overview](https://stytch.com/docs/guides/rbac/overview) to learn more about Stytch's RBAC permissioning model.
   */
  apiConsumerRbacV1Policy: () => Promise<ApiConsumerRbacV1PolicyResponse>;

  /**
   * Initiate the authentication of a crypto wallet. After calling this endpoint, the user will need to sign a message containing the returned `challenge` field.  For Ethereum crypto wallets, you can optionally use the Sign In With Ethereum (SIWE) protocol for the message by passing in the `siwe_params`. The only required fields are `domain` and `uri`. If the crypto wallet detects that the domain in the message does not match the website's domain, it will display a warning to the user.  If not using the SIWE protocol, the message will simply consist of the project name and a random string.
   */
  apiCryptoWalletV1AuthenticateStart: (input: {
    /** The type of wallet to authenticate. Currently `ethereum` and `solana` are supported. Wallets for any EVM-compatible chains (such as Polygon or BSC) are also supported and are grouped under the `ethereum` type. */
    crypto_wallet_type: string;
    /** The crypto wallet address to authenticate. */
    crypto_wallet_address: string;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** The parameters for a Sign In With Ethereum (SIWE) message. May only be passed if the `crypto_wallet_type` is `ethereum`. */
    siwe_params?: ApiCryptoWalletV1SiweParams;
  }) => Promise<ApiCryptoWalletV1AuthenticateStartResponse>;

  /**
   * Complete the authentication of a crypto wallet by passing the signature.
   */
  apiCryptoWalletV1Authenticate: (input: {
    /** The type of wallet to authenticate. Currently `ethereum` and `solana` are supported. Wallets for any EVM-compatible chains (such as Polygon or BSC) are also supported and are grouped under the `ethereum` type. */
    crypto_wallet_type: string;
    /** The crypto wallet address to authenticate. */
    crypto_wallet_address: string;
    /** The signature from the message challenge. */
    signature: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiCryptoWalletV1AuthenticateResponse>;

  /**
   * Whoami
   */
  apiDebugV1Whoami: () => Promise<ApiDebugV1WhoamiResponse>;

  /**
   * Exchange an Intermediate Session for a fully realized [Member Session](https://stytch.com/docs/b2b/api/session-object) for the [Organization](https://stytch.com/docs/b2b/api/organization-object) that the user wishes to log into.  This endpoint can be used to accept invites and JIT Provision into a new Organization on the basis of the user's email domain or OAuth tenant.  If the user **has** already satisfied the authentication requirements of the Organization they are trying to exchange into and logged in with a method that verifies their email address, this API will return `member_authenticated: true` and a `session_token` and `session_jwt`.  If the user **has not** satisfied the primary or secondary authentication requirements of the Organization they are attempting to exchange into or is JIT Provisioning but did not log in via a method that provides email verification, this API will return `member_authenticated: false` and an `intermediate_session_token`.  If `primary_required` is returned, prompt the user to fulfill the Organization's auth requirements using the options returned in `primary_required.allowed_auth_methods`.  If `primary_required` is null and `mfa_required` is set, check `mfa_required.member_options` to determine if the Member has SMS OTP or TOTP set up for MFA and prompt accordingly. If the Member has SMS OTP, check `mfa_required.secondary_auth_initiated` to see if the OTP has already been sent.  Include the `intermediate_session_token` returned above when calling the `authenticate()` method that the user needed to perform. Once the user has completed the authentication requirements they were missing, they will be granted a full `session_token` and `session_jwt` to indicate they have successfully logged into the Organization.  The `intermediate_session_token` can also be used with the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization instead of joining an existing one.
   */
  apiDiscoveryV1DiscoveryIntermediateSessionsExchange: (input: {
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiDiscoveryV1ExchangeRequestLocale;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiDiscoveryV1DiscoveryIntermediateSessionsExchangeResponse>;

  /**
   * This endpoint allows you to exchange the `intermediate_session_token` returned when the user successfully completes a Discovery authentication flow to create a new [Organization](https://stytch.com/docs/b2b/api/organization-object) and [Member](https://stytch.com/docs/b2b/api/member-object) and log the user in. If the user wants to log into an existing Organization, use the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) instead.  Stytch **requires that users verify their email address** prior to creating a new Organization in order to prevent Account Takeover (ATO) attacks and phishing.  If the user authenticated using a method that **does not** provide real-time email verification (returning password auth, Github/Slack/Hubspot OAuth) this API will return `member_authenticated: false` and an `intermediate_session_token` to indicate that the user must perform additional authentication via one of the options listed in `primary_required.allowed_auth_methods` to finish logging in.  If you specified an `mfa_policy: REQUIRED_FOR_ALL` in the request, this API will return `member_authenticated: false`, an `intermediate_session_token`, and `mfa_required` in order to indicate that you must prompt the user to enroll in MFA.  Include the `intermediate_session_token` when calling the `authenticate()` method that the user needed to perform to verify their email or enroll in MFA. Once the user has completed the authentication requirements they were missing, they will be granted a full `session_token` and `session_jwt` and be successfully logged in.  If the user logged in with a method that **does** provide real-time email verification (Email Magic Links, Email OTP, Google/Microsoft OAuth, initial email verification when creating a new password) this API will return `member_authenticated: true` and a `session_jwt` and `session_token` to indicate that the user has successfully logged in.  The Member created by this endpoint will automatically be granted the `stytch_admin` Role. See the  [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/stytch-default) for more details on this Role.
   */
  apiDiscoveryV1DiscoveryOrganizationsCreate: (input: {
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** The name of the Organization. If the name is not specified, a default name will be created based on the email used to initiate the discovery flow. If the email domain is a common email provider such as gmail.com, or if the email is a .edu email, the organization name will be generated based on the name portion of the email. Otherwise, the organization name will be generated based on the email domain. */
    organization_name?: string;
    /** The unique URL slug of the Organization. A minimum of two characters is required. The slug only accepts alphanumeric characters and the following reserved characters: `-` `.` `_` `~`. If the slug is not specified, a default slug will be created based on the email used to initiate the discovery flow. If the email domain is a common email provider such as gmail.com, or if the email is a .edu email, the organization slug will be generated based on the name portion of the email. Otherwise, the organization slug will be generated based on the email domain. */
    organization_slug?: string;
    /** An identifier that can be used in API calls wherever a organization_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within a project, but may be reused across different projects in the same workspace. */
    organization_external_id?: string;
    /** The image URL of the Organization logo. */
    organization_logo_url?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data. */
    trusted_metadata?: { [key: string]: unknown };
    /** The authentication setting that controls the JIT provisioning of Members when authenticating via SSO. The accepted values are:     `ALL_ALLOWED` – the default setting, new Members will be automatically provisioned upon successful authentication via any of the Organization's `sso_active_connections`.     `RESTRICTED` – only new Members with SSO logins that comply with `sso_jit_provisioning_allowed_connections` can be provisioned upon authentication.     `NOT_ALLOWED` – disable JIT provisioning via SSO.    */
    sso_jit_provisioning?: string;
    /** An array of email domains that allow invites or JIT provisioning for new Members. This list is enforced when either `email_invites` or `email_jit_provisioning` is set to `RESTRICTED`.             Common domains such as `gmail.com` are not allowed. See the [common email domains resource](https://stytch.com/docs/b2b/api/common-email-domains) for the full list. */
    email_allowed_domains?: (string)[];
    /** The authentication setting that controls how a new Member can be provisioned by authenticating via Email Magic Link or OAuth. The accepted values are:     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be provisioned upon authentication via Email Magic Link or OAuth.     `NOT_ALLOWED` – the default setting, disables JIT provisioning via Email Magic Link and OAuth.    */
    email_jit_provisioning?: string;
    /** The authentication setting that controls how a new Member can be invited to an organization by email. The accepted values are:     `ALL_ALLOWED` – any new Member can be invited to join via email.     `RESTRICTED` – only new Members with verified emails that comply with `email_allowed_domains` can be invited via email.     `NOT_ALLOWED` – disable email invites.    */
    email_invites?: string;
    /** The setting that controls which authentication methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_auth_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.    */
    auth_methods?: string;
    /** An array of allowed authentication methods. This list is enforced when `auth_methods` is set to `RESTRICTED`.   The list's accepted values are: `sso`, `magic_link`, `email_otp`, `password`, `google_oauth`, `microsoft_oauth`, `slack_oauth`, `github_oauth`, and `hubspot_oauth`.    */
    allowed_auth_methods?: (string)[];
    /** The setting that controls the MFA policy for all Members in the Organization. The accepted values are:     `REQUIRED_FOR_ALL` – All Members within the Organization will be required to complete MFA every time they wish to log in. However, any active Session that existed prior to this setting change will remain valid.     `OPTIONAL` – The default value. The Organization does not require MFA by default for all Members. Members will be required to complete MFA only if their `mfa_enrolled` status is set to true.    */
    mfa_policy?: string;
    /** Implicit role assignments based off of email domains.   For each domain-Role pair, all Members whose email addresses have the specified email domain will be granted the   associated Role, regardless of their login method. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment)   for more information about role assignment. */
    rbac_email_implicit_role_assignments?: (ApiOrganizationV1EmailImplicitRoleAssignment)[];
    /** The setting that controls which MFA methods can be used by Members of an Organization. The accepted values are:     `ALL_ALLOWED` – the default setting which allows all authentication methods to be used.     `RESTRICTED` – only methods that comply with `allowed_mfa_methods` can be used for authentication. This setting does not apply to Members with `is_breakglass` set to `true`.    */
    mfa_methods?: string;
    /** An array of allowed MFA authentication methods. This list is enforced when `mfa_methods` is set to `RESTRICTED`.   The list's accepted values are: `sms_otp` and `totp`.    */
    allowed_mfa_methods?: (string)[];
    /** The authentication setting that controls how a new Member can JIT provision into an organization by tenant. The accepted values are:     `RESTRICTED` – only new Members with tenants in `allowed_oauth_tenants` can JIT provision via tenant.     `NOT_ALLOWED` – the default setting, disables JIT provisioning by OAuth Tenant.    */
    oauth_tenant_jit_provisioning?: string;
    /** A map of allowed OAuth tenants. If this field is not passed in, the Organization will not allow JIT provisioning by OAuth Tenant. Allowed keys are "slack", "hubspot", and "github". */
    allowed_oauth_tenants?: { [key: string]: unknown };
    /** The authentication setting that sets the Organization's policy towards first party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any first party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only first party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no first party Connected Apps are permitted.    */
    first_party_connected_apps_allowed_type?: ApiDiscoveryV1CreateRequestFirstPartyConnectedAppsAllowedType;
    /** An array of first party Connected App IDs that are allowed for the Organization. Only used when the Organization's `first_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_first_party_connected_apps?: (string)[];
    /** The authentication setting that sets the Organization's policy towards third party Connected Apps. The accepted values are:     `ALL_ALLOWED` – the default setting, any third party Connected App in the Project is permitted for use by Members.     `RESTRICTED` – only third party Connected Apps with IDs in `allowed_first_party_connected_apps` can be used by Members.     `NOT_ALLOWED` – no third party Connected Apps are permitted.    */
    third_party_connected_apps_allowed_type?: ApiDiscoveryV1CreateRequestThirdPartyConnectedAppsAllowedType;
    /** An array of third party Connected App IDs that are allowed for the Organization. Only used when the Organization's `third_party_connected_apps_allowed_type` is `RESTRICTED`. */
    allowed_third_party_connected_apps?: (string)[];
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiDiscoveryV1DiscoveryOrganizationsCreateResponse>;

  /**
   * List all possible organization relationships connected to a [Member Session](https://stytch.com/docs/b2b/api/session-object) or Intermediate Session.  When a Member Session is passed in, relationships with a type of `active_member`, `pending_member`, or `invited_member` will be returned, and any membership can be assumed by calling the [Exchange Session](https://stytch.com/docs/b2b/api/exchange-session) endpoint.  When an Intermediate Session is passed in, all relationship types - `active_member`, `pending_member`, `invited_member`,  `eligible_to_join_by_email_domain`, and `eligible_to_join_by_oauth_tenant` - will be returned,  and any membership can be assumed by calling the [Exchange Intermediate Session](https://stytch.com/docs/b2b/api/exchange-intermediate-session) endpoint.   This endpoint requires either an `intermediate_session_token`, `session_jwt` or `session_token` be included in the request. It will return an error if multiple are present.  This operation does not consume the Intermediate Session or Session Token passed in.
   */
  apiDiscoveryV1DiscoveryOrganizationsList: (input: {
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
  }) => Promise<ApiDiscoveryV1DiscoveryListResponse>;

  /**
   * Lookup the associated fingerprint for the `telemetry_id` returned from the `GetTelemetryID()` function. Learn more about the different fingerprint types and verdicts in our [DFP guide](https://stytch.com/docs/fraud/guides/device-fingerprinting/overview).  You can make a decision based on the recommended `verdict` in the response: * `ALLOW` - This is a known valid device grouping or device profile that is part of the default `ALLOW` listed set of known devices by Stytch. This grouping is made up of  verified device profiles that match the characteristics of known/authentic traffic origins. * `BLOCK` - This is a known bad or malicious device profile that is undesirable and should be blocked from completing the privileged action in question. * `CHALLENGE` - This is an unknown or potentially malicious device that should be put through increased friction such as 2FA or other forms of extended user verification before allowing the privileged action to proceed.  If the `telemetry_id` is expired or not found, this endpoint returns a 404 `telemetry_id_not_found` [error](https://stytch.com/docs/fraud/api/errors/404#telemetry_id_not_found). We recommend treating 404 errors as a `BLOCK`, since it could be a sign of an attacker trying to bypass DFP protections. See [Attacker-controlled telemetry IDs](https://stytch.com/docs/fraud/guides/device-fingerprinting/integration-steps/test-your-integration#attacker-controlled-telemetry-ids) for more information.
   */
  apiFraudV1FraudFingerprintLookup: (input: {
    /** The telemetry ID associated with the fingerprint getting looked up. */
    telemetry_id: string;
    /** External identifiers that you wish to associate with the given telemetry ID. You will be able to search for fingerprint results by these identifiers in the DFP analytics dashboard. External metadata fields may not exceed 65 characters. They may only contain alphanumerics and the characters `_` `-` `+` `.` or `@`. */
    external_metadata?: ApiFraudV1Metadata;
  }) => Promise<ApiFraudV1FraudFingerprintLookupResponse>;

  /**
   * Set a rule for a particular `visitor_id`, `browser_id`, `visitor_fingerprint`, `browser_fingerprint`, `hardware_fingerprint`, `network_fingerprint`, `cidr_block`, `asn`, or `country_code`. This is helpful in cases where you want to allow or block a specific user or fingerprint. You should be careful when setting rules for `browser_fingerprint`, `hardware_fingerprint`, or `network_fingerprint` as they can be shared across multiple users, and you could affect more users than intended.  You may not set an `ALLOW` rule for a `country_code`.  Rules are applied in the order specified above. For example, if an end user has an `ALLOW` rule set for their `visitor_id` but a `BLOCK` rule set for their `hardware_fingerprint`, they will receive an `ALLOW` verdict because the `visitor_id` rule takes precedence.  If there are conflicts between multiple `cidr_block` rules (for example, if the `ip_address` of the end user overlaps with multiple CIDR blocks that have rules set), the conflicts are resolved as follows: - The smallest block size takes precedence. For example, if an `ip_address` overlaps with a `cidr_block` rule of `ALLOW` for a block with a prefix of `/32` and a `cidr_block` rule of `BLOCK` with a prefix of `/24`, the rule match verdict will be `ALLOW`. - Among equivalent size blocks, `BLOCK` takes precedence over `CHALLENGE`, which takes precedence over `ALLOW`. For example, if an `ip_address` overlaps with two `cidr_block` rules with blocks of the same size that return `CHALLENGE` and `ALLOW`, the rule match verdict will be `CHALLENGE`.
   */
  apiFraudV1FraudRulesSet: (input: {
    /** The action that should be returned by a fingerprint lookup for that identifier with a `RULE_MATCH` reason. The following values are valid: `ALLOW`, `BLOCK`, `CHALLENGE`, or `NONE`. For country codes, `ALLOW` actions are not allowed. If a `NONE` action is specified, it will clear the stored rule. */
    action: ApiFraudV1RuleAction;
    /** The visitor ID we want to set a rule for. Only one identifier can be specified in the request. */
    visitor_id?: string;
    /** The browser ID we want to set a rule for. Only one identifier can be specified in the request. */
    browser_id?: string;
    /** The visitor fingerprint we want to set a rule for. Only one identifier can be specified in the request. */
    visitor_fingerprint?: string;
    /** The browser fingerprint we want to set a rule for. Only one identifier can be specified in the request. */
    browser_fingerprint?: string;
    /** The hardware fingerprint we want to set a rule for. Only one identifier can be specified in the request. */
    hardware_fingerprint?: string;
    /** The network fingerprint we want to set a rule for. Only one identifier can be specified in the request. */
    network_fingerprint?: string;
    /** The number of minutes until this rule expires. If no `expires_in_minutes` is specified, then the rule is kept permanently. */
    expires_in_minutes?: number;
    /** An optional description for the rule. */
    description?: string;
    /** The CIDR block we want to set a rule for. You may pass either an IP address or a CIDR block. The CIDR block prefix must be between 16 and 32, inclusive. If an end user's IP address is within this CIDR block, this rule will be applied. Only one identifier can be specified in the request. */
    cidr_block?: string;
    /** The country code we want to set a rule for. The country code must be a valid ISO 3166-1 alpha-2 code. You may not set `ALLOW` rules for country codes. Only one identifier can be specified in the request. */
    country_code?: string;
    /** The ASN we want to set a rule for. The ASN must be the string representation of an integer between 0 and 4294967295, inclusive. Only one identifier can be specified in the request. */
    asn?: string;
  }) => Promise<ApiFraudV1FraudRulesSetResponse>;

  /**
   * Get all rules that have been set for your project.
   */
  apiFraudV1FraudRulesList: (input: {
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 100 results. If your query returns more than 100 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor`, repeat the request with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make requests until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of results to return per page. The default limit is 10. A maximum of 100 results can be returned by a single get request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
  }) => Promise<ApiFraudV1FraudRulesListResponse>;

  /**
   * Use this endpoint to override the action returned for a specific verdict reason during a fingerprint lookup. For example, Stytch Device Fingerprinting returns a `CHALLENGE` verdict action by default for the verdict reason `VIRTUAL_MACHINE`. You can use this endpoint to override that reason to return an `ALLOW` verdict instead if you expect many legitimate users to be using a browser that runs in a virtual machine.
   */
  apiFraudV1FraudVerdictReasonsOverride: (input: {
    /** The verdict reason that you wish to override. For a list of possible reasons to override, see [Warning Flags (Verdict Reasons)](https://stytch.com/docs/docs/fraud/guides/device-fingerprinting/reference/warning-flags-verdict-reasons). You may not override the `RULE_MATCH` reason. */
    verdict_reason: string;
    /** The action that you want to be returned for the specified verdict reason. The override action must be one of `ALLOW`, `BLOCK`, or `CHALLENGE`. */
    override_action: ApiFraudV1OverrideRequestAction;
    /** An optional description for the verdict reason override. */
    override_description?: string;
  }) => Promise<ApiFraudV1FraudVerdictReasonsOverrideResponse>;

  /**
   * Get the list of verdict reasons returned by the Stytch Device Fingerprinting product along with their default actions and any overrides you may have defined. This is not an exhaustive list of verdict reasons, but it contains all verdict reasons that you may set an override on.  For a full list of possible verdict reasons, see [Warning Flags (Verdict Reasons)](https://stytch.com/docs/docs/fraud/guides/device-fingerprinting/reference/warning-flags-verdict-reasons).
   */
  apiFraudV1FraudVerdictReasonsList: (input: {
    /** Whether to return only verdict reasons that have overrides set. Defaults to false. */
    overrides_only?: boolean;
  }) => Promise<ApiFraudV1FraudVerdictReasonsListResponse>;

  /**
   * Get risk information for a specific email address. The response will contain a recommended action (`ALLOW`, `BLOCK`, or `CHALLENGE`) and a more granular `risk_score`. You can also check the `address_information` and `domain_information` fields for more information about the email address and email domain.  This feature is in beta. Reach out to us [here](mailto:fraud-team@stytch.com?subject=Email_Intelligence_Early_Access) if you'd like to request early access.
   */
  apiFraudV1FraudEmailRisk: (input: {
    /** The email address to check. */
    email_address: string;
  }) => Promise<ApiFraudV1FraudEmailRiskResponse>;

  /**
   * Initiates a request for authorization of a Connected App to access a User's account.  Call this endpoint using the query parameters from an OAuth Authorization request.  This endpoint validates various fields (`scope`, `client_id`, `redirect_uri`, `prompt`, etc...) are correct and returns relevant information for rendering an OAuth Consent Screen.  This endpoint returns: - A public representation of the Connected App requesting authorization - Whether _explicit_ user consent must be granted before proceeding with the authorization - A list of scopes the user has the ability to grant the Connected App  Use this response to prompt the user for consent (if necessary) before calling the [Submit OAuth Authorization](https://stytch.com/docs/api/connected-apps-oauth-authorize) endpoint.  Exactly one of the following must be provided to identify the user granting authorization: - `user_id` - `session_token` - `session_jwt`  If a `session_token` or `session_jwt` is passed, the OAuth Authorization will be linked to the user's session for tracking purposes. One of these fields must be used if the Connected App intends to complete the [Exchange Access Token](https://stytch.com/docs/api/connected-app-access-token-exchange) flow.
   */
  apiIdpV1IdpOauthAuthorizeStart: (input: {
    /** The ID of the Connected App client. */
    client_id: string;
    /** The callback URI used to redirect the user after authentication. This is the same URI provided at the start of the OAuth flow.  This field is required when using the `authorization_code` grant. */
    redirect_uri: string;
    /** The OAuth 2.0 response type. For authorization code flows this value is `code`. */
    response_type: string;
    /** An array of scopes requested by the client. */
    scopes: (string)[];
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Space separated list that specifies how the Authorization Server should prompt the user for reauthentication and consent. Only `consent` is supported today. */
    prompt?: string;
  }) => Promise<ApiIdpV1IdpOauthAuthorizeStartResponse>;

  /**
   * Completes a request for authorization of a Connected App to access a User's account.  Call this endpoint using the query parameters from an OAuth Authorization request, after previously validating those parameters using the [Preflight Check](https://stytch.com/docs/api/connected-apps-oauth-authorize-start) API. Note that this endpoint takes in a few additional parameters the preflight check does not- `state`, `nonce`, and `code_challenge`.  If the authorization was successful, the `redirect_uri` will contain a valid `authorization_code` embedded as a query parameter. If the authorization was unsuccessful, the `redirect_uri` will contain an OAuth2.1 `error_code`. In both cases, redirect the user to the location for the response to be consumed by the Connected App.   Exactly one of the following must be provided to identify the user granting authorization: - `user_id` - `session_token` - `session_jwt`  If a `session_token` or `session_jwt` is passed, the OAuth Authorization will be linked to the user's session for tracking purposes. One of these fields must be used if the Connected App intends to complete the [Exchange Access Token](https://stytch.com/docs/api/connected-app-access-token-exchange) flow.
   */
  apiIdpV1IdpOauthAuthorize: (input: {
    /** Indicates whether the user granted the requested scopes. */
    consent_granted: boolean;
    /** An array of scopes requested by the client. */
    scopes: (string)[];
    /** The ID of the Connected App client. */
    client_id: string;
    /** The callback URI used to redirect the user after authentication. This is the same URI provided at the start of the OAuth flow.  This field is required when using the `authorization_code` grant. */
    redirect_uri: string;
    /** The OAuth 2.0 response type. For authorization code flows this value is `code`. */
    response_type: string;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Space separated list that specifies how the Authorization Server should prompt the user for reauthentication and consent. Only `consent` is supported today. */
    prompt?: string;
    /** An opaque value used to maintain state between the request and callback. */
    state?: string;
    /** A string used to associate a client session with an ID token to mitigate replay attacks. */
    nonce?: string;
    /** A base64url encoded challenge derived from the code verifier for PKCE flows. */
    code_challenge?: string;
    resources?: (string)[];
  }) => Promise<ApiIdpV1IdpOauthAuthorizeResponse>;

  /**
   * Authenticate an impersonation token to impersonate a User. This endpoint requires an impersonation token that is not expired or previously used. A Stytch session will be created for the impersonated user with a 60 minute duration. Impersonated sessions cannot be extended.  Prior to this step, you can generate an impersonation token by visiting the Stytch Dashboard, viewing a user, and clicking the `Impersonate User` button.
   */
  apiImpersonationV1Authenticate: (input: {
    /** The User Impersonation token to authenticate. Expires in 5 minutes by default. */
    impersonation_token: string;
  }) => Promise<ApiImpersonationV1AuthenticateResponse>;

  /**
   * Gets information about an existing M2M Client.
   */
  apiM2MV1M2MClientsGet: (input: {
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsGetResponse>;

  /**
   * Updates an existing M2M Client. You can use this endpoint to activate or deactivate an M2M Client by changing its `status`. A deactivated M2M Client will not be allowed to perform future token exchange flows until it is reactivated.  **Important:** Deactivating an M2M Client will not invalidate any existing JWTs issued to the client, only prevent it from receiving new ones. To protect more-sensitive routes, pass a lower `max_token_age` value when[authenticating the token](https://stytch.com/docs/b2b/api/authenticate-m2m-token)[authenticating the token](https://stytch.com/docs/api/authenticate-m2m-token).
   */
  apiM2MV1M2MClientsUpdate: (input: {
    /** A human-readable name for the client. */
    client_name?: string;
    /** A human-readable description for the client. */
    client_description?: string;
    /** The status of the client - either `active` or `inactive`. */
    status?: ApiM2MV1UpdateRequestStatus;
    /** An array of scopes assigned to the client. */
    scopes?: (string)[];
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsUpdateResponse>;

  /**
   * Deletes the M2M Client.  **Important:** Deleting an M2M Client will not invalidate any existing JWTs issued to the client, only prevent it from receiving new ones. To protect more-sensitive routes, pass a lower `max_token_age` value when[authenticating the token](https://stytch.com/docs/b2b/api/authenticate-m2m-token)[authenticating the token](https://stytch.com/docs/api/authenticate-m2m-token).
   */
  apiM2MV1M2MClientsDelete: (input: {
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsDeleteResponse>;

  /**
   * Search for M2M Clients within your Stytch Project. Submit an empty `query` in the request to return all M2M Clients.  The following search filters are supported today: - `client_id`: Pass in a list of client IDs to get many clients in a single request - `client_name`: Search for clients by exact match on client name - `scopes`: Search for clients assigned a specific scope
   */
  apiM2MV1M2MClientsSearch: (input: {
    /** The `cursor` field allows you to paginate through your results. Each result array is limited to 1000 results. If your query returns more than 1000 results, you will need to paginate the responses using the `cursor`. If you receive a response that includes a non-null `next_cursor` in the `results_metadata` object, repeat the search call with the `next_cursor` value set to the `cursor` field to retrieve the next page of results. Continue to make search calls until the `next_cursor` in the response is null. */
    cursor?: string;
    /** The number of search results to return per page. The default limit is 100. A maximum of 1000 results can be returned by a single search request. If the total size of your result set is greater than one page size, you must paginate the response. See the `cursor` field. */
    limit?: number;
    /** The optional query object contains the operator, i.e. `AND` or `OR`, and the operands that will filter your results. Only an operator is required. If you include no operands, no filtering will be applied. If you include no query object, it will return all results with no filtering applied. */
    query?: ApiM2MV1M2MSearchQuery;
  }) => Promise<ApiM2MV1M2MClientsSearchResponse>;

  /**
   * Creates a new M2M Client. On initial client creation, you may pass in a custom `client_id` or `client_secret` to import an existing M2M client. If you do not pass in a custom `client_id` or `client_secret`, one will be generated automatically. The `client_id` must be unique among all clients in your project.  **Important:** This is the only time you will be able to view the generated `client_secret` in the API response. Stytch stores a hash of the `client_secret` and cannot recover the value if lost. Be sure to persist the `client_secret` in a secure location. If the `client_secret` is lost, you will need to trigger a secret rotation flow to receive another one.
   */
  apiM2MV1M2MClientsCreate: (input: {
    /** An array of scopes assigned to the client. */
    scopes: (string)[];
    /** If provided, the ID of the client to create. If not provided, Stytch will generate this value for you. The `client_id` must be unique within your project. */
    client_id?: string;
    /** If provided, the stored secret of the client to create. If not provided, Stytch will generate this value for you. If provided, the `client_secret` must be at least 8 characters long and pass entropy requirements. */
    client_secret?: string;
    /** A human-readable name for the client. */
    client_name?: string;
    /** A human-readable description for the client. */
    client_description?: string;
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
  }) => Promise<ApiM2MV1M2MClientsCreateResponse>;

  /**
   * Initiate the rotation of an M2M client secret. After this endpoint is called, both the client's `client_secret` and `next_client_secret` will be valid. To complete the secret rotation flow, update all usages of `client_secret` to `next_client_secret` and call the [Rotate Secret Endpoint](https://stytch.com/docs/b2b/api/m2m-rotate-secret)[Rotate Secret Endpoint](https://stytch.com/docs/api/m2m-rotate-secret) to complete the flow.Secret rotation can be cancelled using the [Rotate Cancel Endpoint](https://stytch.com/docs/b2b/api/m2m-rotate-secret-cancel)[Rotate Cancel Endpoint](https://stytch.com/docs/api/m2m-rotate-secret-cancel).  **Important:** This is the only time you will be able to view the generated `next_client_secret` in the API response. Stytch stores a hash of the `next_client_secret` and cannot recover the value if lost. Be sure to persist the `next_client_secret` in a secure location. If the `next_client_secret` is lost, you will need to trigger a secret rotation flow to receive another one.
   */
  apiM2MV1M2MClientsSecretsRotateStart: (input: {
    body: ApiM2MV1M2MClientsSecretsRotateStartRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsSecretsRotateStartResponse>;

  /**
   * Cancel the rotation of an M2M client secret started with the [Start Secret Rotation Endpoint](https://stytch.com/docs/b2b/api/m2m-rotate-secret-start) [Start Secret Rotation Endpoint](https://stytch.com/docs/api/m2m-rotate-secret-start). After this endpoint is called, the client's `next_client_secret` is discarded and only the original `client_secret` will be valid.
   */
  apiM2MV1M2MClientsSecretsRotateCancel: (input: {
    body: ApiM2MV1M2MClientsSecretsRotateCancelRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsSecretsRotateCancelResponse>;

  /**
   * Complete the rotation of an M2M client secret started with the [Start Secret Rotation Endpoint](https://stytch.com/docs/b2b/api/m2m-rotate-secret-start) [Start Secret Rotation Endpoint](https://stytch.com/docs/api/m2m-rotate-secret-start). After this endpoint is called, the client's `next_client_secret` becomes its `client_secret` and the previous `client_secret` will no longer be valid.
   */
  apiM2MV1M2MClientsSecretsRotate: (input: {
    body: ApiM2MV1M2MClientsSecretsRotateRequest;
    /** The ID of the client. */
    client_id: string;
  }) => Promise<ApiM2MV1M2MClientsSecretsRotateResponse>;

  /**
   * Authenticate a User given a Magic Link. This endpoint verifies that the Magic Link token is valid, hasn't expired or been previously used, and any optional security settings such as IP match or user agent match are satisfied.
   */
  apiMagicV1Authenticate: (input: {
    /** The Magic Link `token` from the `?token=` query parameter in the URL.        The redirect URL will look like `https://example.com/authenticate?stytch_token_type=magic_links&token=rM_kw42CWBhsHLF62V75jELMbvJ87njMe3tFVj7Qupu7`        In the redirect URL, the `stytch_token_type` will be `magic_link`. See [here](https://stytch.com/docs/workspace-management/redirect-urls) for more detail. */
    token: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Specify optional security settings. */
    options?: ApiMagicV1Options;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    code_verifier?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiMagicV1AuthenticateResponse>;

  /**
   * Create an Embeddable Magic Link token for a User.  ### Important usage notes  Carefully review the following notes before using Embeddable Magic Links:  * Embeddable Magic Link tokens are **sensitive values**. You should handle and store them securely. * Authenticating an Embeddable Magic Link token will not mark any of a user's delivery factors (email address or phone number) as verified, since we cannot confirm how the token was sent to the user. * Embeddable Magic Links are only available in our Consumer API, and not our B2B API.  When sending Embeddable Magic Links via email:  * Deliverability is paramount. Carefully test your email copy to ensure it reaches your users' inboxes. Small changes can result in your emails being sent to spam. * In some cases, email security bots may follow links within incoming emails before your users open them. This consumes the Embeddable Magic Link token, preventing the user from logging in when they later click the link. Our Email Magic Links product automatically prevents this (details [here](https://stytch.com/docs/consumer-auth/authentication/magic-links/redirect-routing)). However, when sending your own emails containing Embeddable Magic Links, you'll be responsible for detecting and stopping bot traffic using tools like CAPTCHA or [Device Fingerprinting](https://stytch.com/docs/fraud-risk/device-fingerprinting/overview).  We also recommend checking out our [Trusted Auth Tokens](https://stytch.com/docs/consumer-auth/authentication/trusted-auth-tokens/overview) product, which is available in both our Consumer and B2B APIs and can be a better fit for some use cases.
   */
  apiMagicV1Create: (input: {
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** Set the expiration for the Magic Link `token` in minutes. By default, it expires in 1 hour. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
  }) => Promise<ApiMagicV1CreateResponse>;

  /**
   * Send a magic link to an existing Stytch user using their email address. If you'd like to create a user and send them a magic link by email with one request, use our [log in or create endpoint](https://stytch.com/docs/api/log-in-or-create-user-by-email).  ### Add an email to an existing user This endpoint also allows you to add a new email address to an existing Stytch User. Including a `user_id`, `session_token`, or `session_jwt` in your Send Magic Link by email request will add the new, unverified email address to the existing Stytch User. If the user successfully authenticates within 5 minutes, the new email address will be marked as verified and remain permanently on the existing Stytch User. Otherwise, it will be removed from the User object, and any subsequent login requests using that email address will create a new User.  ### Next steps The user is emailed a magic link which redirects them to the provided [redirect URL](https://stytch.com/docs/guides/magic-links/email-magic-links/redirect-routing). Collect the `token` from the URL query parameters, and call [Authenticate magic link](https://stytch.com/docs/api/authenticate-magic-link) to complete authentication.
   */
  apiMagicV1MagicLinksEmailSend: (input: {
    /** The email address of the User to send the Magic Link to. */
    email: string;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Login”. */
    login_template_id?: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** The URL the end user clicks from the login Email Magic Link. This should be a URL that your app receives and parses and subsequently send an API request to authenticate the Magic Link and log in the User. If this value is not passed, the default login redirect URL that you set in your Dashboard is used. If you have not set a default login redirect URL, an error is returned. */
    login_magic_link_url?: string;
    /** The URL the end user clicks from the sign-up Email Magic Link. This should be a URL that your app receives and parses and subsequently send an API request to authenticate the Magic Link and sign-up the User. If this value is not passed, the default sign-up redirect URL that you set in your Dashboard is used. If you have not set a default sign-up redirect URL, an error is returned. */
    signup_magic_link_url?: string;
    /** Set the expiration for the login email magic link, in minutes. By default, it expires in 1 hour. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    login_expiration_minutes?: number;
    /** Set the expiration for the sign-up email magic link, in minutes. By default, it expires in 1 week. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    signup_expiration_minutes?: number;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    code_challenge?: string;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` of the user to associate the email with. */
    session_token?: string;
    /** The `session_jwt` of the user to associate the email with. */
    session_jwt?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiMagicV1SendRequestLocale;
    /** Use a custom template for sign-up emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Sign-up”. */
    signup_template_id?: string;
  }) => Promise<ApiMagicV1MagicLinksEmailSendResponse>;

  /**
   * Send either a login or signup Magic Link to the User based on if the email is associated with a User already. A new or pending User will receive a signup Magic Link. An active User will receive a login Magic Link. For more information on how to control the status your Users are created in see the `create_user_as_pending` flag.  ### Next steps The User is emailed a Magic Link which redirects them to the provided [redirect URL](https://stytch.com/docs/guides/magic-links/email-magic-links/redirect-routing). Collect the `token` from the URL query parameters and call [Authenticate Magic Link](https://stytch.com/docs/api/authenticate-magic-link) to complete authentication.
   */
  apiMagicV1MagicLinksEmailLoginOrCreate: (input: {
    /** The email address of the end user. */
    email: string;
    /** The URL the end user clicks from the login Email Magic Link. This should be a URL that your app receives and parses and subsequently send an API request to authenticate the Magic Link and log in the User. If this value is not passed, the default login redirect URL that you set in your Dashboard is used. If you have not set a default login redirect URL, an error is returned. */
    login_magic_link_url?: string;
    /** The URL the end user clicks from the sign-up Email Magic Link. This should be a URL that your app receives and parses and subsequently send an API request to authenticate the Magic Link and sign-up the User. If this value is not passed, the default sign-up redirect URL that you set in your Dashboard is used. If you have not set a default sign-up redirect URL, an error is returned. */
    signup_magic_link_url?: string;
    /** Set the expiration for the login email magic link, in minutes. By default, it expires in 1 hour. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    login_expiration_minutes?: number;
    /** Set the expiration for the sign-up email magic link, in minutes. By default, it expires in 1 week. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    signup_expiration_minutes?: number;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Login”. */
    login_template_id?: string;
    /** Use a custom template for sign-up emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Sign-up”. */
    signup_template_id?: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Flag for whether or not to save a user as pending vs active in Stytch. Defaults to false.         If true, users will be saved with status pending in Stytch's backend until authenticated.         If false, users will be created as active. An example usage of         a true flag would be to require users to verify their phone by entering the OTP code before creating         an account for them. */
    create_user_as_pending?: boolean;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    code_challenge?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiMagicV1LoginOrCreateRequestLocale;
  }) => Promise<ApiMagicV1MagicLinksEmailLoginOrCreateResponse>;

  /**
   * Create a User and send an invite Magic Link to the provided `email`. The User will be created with a `pending` status until they click the Magic Link in the invite email.  ### Next steps The User is emailed a Magic Link which redirects them to the provided [redirect URL](https://stytch.com/docs/guides/magic-links/email-magic-links/redirect-routing). Collect the `token` from the URL query parameters and call [Authenticate Magic Link](https://stytch.com/docs/api/authenticate-magic-link) to complete authentication.
   */
  apiMagicV1MagicLinksEmailInvite: (input: {
    /** The email address of the User to send the invite Magic Link to. */
    email: string;
    /** Use a custom template for invite emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Invite”. */
    invite_template_id?: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** The name of the user. Each field in the name object is optional. */
    name?: ApiUserV1Name;
    /** The URL the end user clicks from the Email Magic Link. This should be a URL that your app receives and parses and subsequently sends an API request to authenticate the Magic Link and log in the User. If this value is not passed, the default invite redirect URL that you set in your Dashboard is used. If you have not set a default sign-up redirect URL, an error is returned. */
    invite_magic_link_url?: string;
    /** Set the expiration for the email magic link, in minutes. By default, it expires in 1 hour. The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    invite_expiration_minutes?: number;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiMagicV1InviteRequestLocale;
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The `untrusted_metadata` field contains an arbitrary JSON object of application-specific data. Untrusted metadata can be edited by end users directly via the SDK, and **cannot be used to store critical information.** See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
  }) => Promise<ApiMagicV1MagicLinksEmailInviteResponse>;

  /**
   * Revoke a pending invite based on the `email` provided.
   */
  apiMagicV1MagicLinksEmailRevokeInvite: (input: {
    /** The email of the user. */
    email: string;
  }) => Promise<ApiMagicV1MagicLinksEmailRevokeInviteResponse>;

  /**
   * Authenticate a Member with a Magic Link. This endpoint requires a Magic Link token that is not expired or previously used. If the Member's status is `pending` or `invited`, they will be updated to `active`. Provide the `session_duration_minutes` parameter to set the lifetime of the session. If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp),  or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete the MFA step and acquire a full member session. The `intermediate_session_token` can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to join a different Organization or create a new one. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.
   */
  apiB2BMagicV1Authenticate: (input: {
    /** The Email Magic Link token to authenticate. */
    magic_links_token: string;
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_verifier?: string;
    /** Reuse an existing session instead of creating a new one. If you provide a `session_token`, Stytch will update the session.       If the `session_token` and `magic_links_token` belong to different Members, the `session_token` will be ignored. This endpoint will error if       both `session_token` and `session_jwt` are provided. */
    session_token?: string;
    /** Reuse an existing session instead of creating a new one. If you provide a `session_jwt`, Stytch will update the session. If the `session_jwt`       and `magic_links_token` belong to different Members, the `session_jwt` will be ignored. This endpoint will error if both `session_token` and `session_jwt`       are provided. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BMagicV1AuthenticateRequestLocale;
    /** Adds this primary authentication factor to the intermediate session token. If the resulting set of factors satisfies the organization's primary authentication requirements and MFA requirements, the intermediate session token will be consumed and converted to a member session. If not, the same intermediate session token will be returned. */
    intermediate_session_token?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BMagicV1AuthenticateResponse>;

  /**
   * Send either a login or signup magic link to a Member. A new, pending, or invited Member will receive a signup Email Magic Link. Members will have a `pending` status until they successfully authenticate. An active Member will receive a login Email Magic Link.  The magic link is valid for 60 minutes.
   */
  apiB2BMagicV1B2BMagicLinksEmailLoginOrSignup: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member. */
    email_address: string;
    /** The URL that the Member clicks from the login Email Magic Link. This URL should be an endpoint in the backend server that   verifies the request by querying Stytch's authenticate endpoint and finishes the login. If this value is not passed, the default login   redirect URL that you set in your Dashboard is used. If you have not set a default login redirect URL, an error is returned. */
    login_redirect_url?: string;
    /** The URL the Member clicks from the signup Email Magic Link. This URL should be an endpoint in the backend server that verifies   the request by querying Stytch's authenticate endpoint and finishes the login. If this value is not passed, the default sign-up redirect URL   that you set in your Dashboard is used. If you have not set a default sign-up redirect URL, an error is returned. */
    signup_redirect_url?: string;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_challenge?: string;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic Links - Login”. */
    login_template_id?: string;
    /** Use a custom template for signup emails. By default, it will use your default email template. The template must be from Stytch's built-in customizations or a custom HTML email for “Magic Links - Signup”. */
    signup_template_id?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BMagicV1LoginOrSignupRequestLocale;
    /** The expiration time, in minutes, for a login Email Magic Link. If not authenticated within this time frame, the email will need to be resent. Defaults to 60 (1 hour) with a minimum of 5 and a maximum of 10080 (1 week). */
    login_expiration_minutes?: number;
    /** The expiration time, in minutes, for a signup Email Magic Link. If not authenticated within this time frame, the email will need to be resent. Defaults to 60 (1 hour) with a minimum of 5 and a maximum of 10080 (1 week). */
    signup_expiration_minutes?: number;
  }) => Promise<ApiB2BMagicV1B2BMagicLinksEmailLoginOrSignupResponse>;

  /**
   * Send an invite email to a new Member to join an Organization. The Member will be created with an `invited` status until they successfully authenticate. Sending invites to `pending` Members will update their status to `invited`. Sending invites to already `active` Members will return an error.  The magic link invite will be valid for 1 week.  ## Revoke an invite  To revoke an existing invite, use the [Delete Member](https://stytch.com/docs/b2b/api/delete-member) endpoint. This will both delete the invited Member from the target Organization and revoke all existing invite emails.
   */
  apiB2BMagicV1B2BMagicLinksEmailInvite: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member. */
    email_address: string;
    /** The URL that the Member clicks from the invite Email Magic Link. This URL should be an endpoint in the backend server that verifies   the request by querying Stytch's authenticate endpoint and finishes the invite flow. If this value is not passed, the default `invite_redirect_url`   that you set in your Dashboard is used. If you have not set a default `invite_redirect_url`, an error is returned. */
    invite_redirect_url?: string;
    /** The `member_id` of the Member who sends the invite. */
    invited_by_member_id?: string;
    /** The name of the Member. */
    name?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data. */
    trusted_metadata?: { [key: string]: unknown };
    /** An arbitrary JSON object of application-specific data. These fields can be edited directly by the   frontend SDK, and should not be used to store critical information. See the [Metadata resource](https://stytch.com/docs/b2b/api/metadata)   for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** Use a custom template for invite emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic Links - Invite”. */
    invite_template_id?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BMagicV1InviteRequestLocale;
    /** Roles to explicitly assign to this Member. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment)    for more information about role assignment. */
    roles?: (string)[];
    /** The expiration time, in minutes, for an invite email. If not accepted within this time frame, the invite will need to be resent. Defaults to 10080 (1 week) with a minimum of 5 and a maximum of 10080. */
    invite_expiration_minutes?: number;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BMagicV1B2BMagicLinksEmailInviteResponse>;

  /**
   * Send a discovery magic link to an email address. The magic link is valid for 60 minutes.
   */
  apiB2BMagicV1B2BMagicLinksEmailDiscoverySend: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The URL that the end user clicks from the discovery Magic Link. This URL should be an endpoint in the backend server that   verifies the request by querying Stytch's discovery authenticate endpoint and continues the flow. If this value is not passed, the default   discovery redirect URL that you set in your Dashboard is used. If you have not set a default discovery redirect URL, an error is returned. */
    discovery_redirect_url?: string;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_challenge?: string;
    /** Use a custom template for discovery emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic Links - Login”. */
    login_template_id?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BMagicV1SendRequestLocale;
    /** The expiration time, in minutes, for an discovery magic link email. If not accepted within this time frame, the email will need to be resent. Defaults to 60 (1 hour) with a minimum of 5 and a maximum of 10080 (1 week). */
    discovery_expiration_minutes?: number;
  }) => Promise<ApiB2BMagicV1B2BMagicLinksEmailDiscoverySendResponse>;

  /**
   * Authenticates the Discovery Magic Link token and exchanges it for an Intermediate Session Token. Intermediate Session Tokens can be used for various Discovery login flows and are valid for 10 minutes.
   */
  apiB2BMagicV1B2BMagicLinksDiscoveryAuthenticate: (input: {
    /** The Discovery Email Magic Link token to authenticate. */
    discovery_magic_links_token: string;
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_verifier?: string;
  }) => Promise<ApiB2BMagicV1B2BMagicLinksDiscoveryAuthenticateResponse>;

  /**
   * Authenticate a Member given a `token`. This endpoint verifies that the member completed the OAuth flow by verifying that the token is valid and hasn't expired.  Provide the `session_duration_minutes` parameter to set the lifetime of the session. If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms) to complete the MFA step and acquire a full member session. The `intermediate_session_token` can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to join a different Organization or create a new one. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.  If the Member is logging in via an OAuth provider that does not fully verify the email, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `primary_required` field details the authentication flow the Member must perform in order to [complete a step-up authentication](https://stytch.com/docs/b2b/guides/oauth/auth-flows) into the organization. The `intermediate_session_token` must be passed into that authentication flow.  We're actively accepting requests for new OAuth providers! Please [email us](mailto:support@stytch.com) or [post in our community](https://stytch.com/docs/b2b/resources) if you are looking for an OAuth provider that is not currently supported.
   */
  apiB2BOauthV1Authenticate: (input: {
    /** The token to authenticate. */
    oauth_token: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_verifier?: string;
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BOauthV1AuthenticateRequestLocale;
    /** Adds this primary authentication factor to the intermediate session token. If the resulting set of factors satisfies the organization's primary authentication requirements and MFA requirements, the intermediate session token will be consumed and converted to a member session. If not, the same intermediate session token will be returned. */
    intermediate_session_token?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BOauthV1AuthenticateResponse>;

  /**
   * Authenticates the Discovery OAuth token and exchanges it for an Intermediate Session Token. Intermediate Session Tokens can be used for various Discovery login flows and are valid for 10 minutes.
   */
  apiB2BOauthV1B2BOauthDiscoveryAuthenticate: (input: {
    /** The Discovery OAuth token to authenticate. */
    discovery_oauth_token: string;
    session_token?: string;
    session_duration_minutes?: number;
    session_jwt?: string;
    session_custom_claims?: { [key: string]: unknown };
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_verifier?: string;
  }) => Promise<ApiB2BOauthV1B2BOauthDiscoveryAuthenticateResponse>;

  /**
   * Send a One-Time Passcode (OTP) to a Member's phone number.  If the Member already has a phone number, the `mfa_phone_number` field is not needed; the endpoint will send an OTP to the number associated with the Member. If the Member does not have a phone number, the endpoint will send an OTP to the `mfa_phone_number` provided and link the `mfa_phone_number` with the Member.  An error will be thrown if the Member already has a phone number and the provided `mfa_phone_number` does not match the existing one.  OTP codes expire after two minutes. Note that sending another OTP code before the first has expired will invalidate the first code.  If a Member has a phone number and is enrolled in MFA, then after a successful primary authentication event (e.g. [email magic link](https://stytch.com/docs/b2b/api/authenticate-magic-link) or [SSO](https://stytch.com/docs/b2b/api/sso-authenticate) login is complete), an SMS OTP will automatically be sent to their phone number. In that case, this endpoint should only be used for subsequent authentication events, such as prompting a Member for an OTP again after a period of inactivity.  If the Member already has an active MFA factor, then passing an intermediate session token, session token, or session JWT with the existing MFA factor on it is required to prevent bypassing MFA.    Otherwise, passing an intermediate session token, session token, or session JWT is not required, but if passed must match the `member_id` passed.  ### Cost to send SMS OTP Before configuring SMS or WhatsApp OTPs, please review how Stytch [bills the costs of international OTPs](https://stytch.com/pricing) and understand how to protect your app against [toll fraud](https://stytch.com/docs/guides/passcodes/toll-fraud/overview).  Even when international SMS is enabled, we do not support sending SMS to countries on our [Unsupported countries list](https://stytch.com/docs/guides/passcodes/unsupported-countries).  __Note:__ SMS to phone numbers outside of the US and Canada is disabled by default for customers who did not use SMS prior to October 2023. If you're interested in sending international SMS, please add those countries to your Project's allowlist via the [Dashboard](https://stytch.com/dashboard/country-code-allowlists) or [Programmatic Workspace Actions](https://stytch.com/docs/workspace-management/pwa/set-allowed-country-codes), and [add credit card details](https://stytch.com/dashboard/settings/billing) to your account.
   */
  apiB2BOtpV1B2BOtpSmsSend: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The phone number to send the OTP to. If the Member already has a phone number, this argument is not needed. */
    mfa_phone_number?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BOtpV1SendRequestLocale;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
  }) => Promise<ApiB2BOtpV1B2BOtpSmsSendResponse>;

  /**
   * SMS OTPs may not be used as a primary authentication mechanism. They can be used to complete an MFA requirement, or they can be used as a step-up factor to be added to an existing session.  This endpoint verifies that the one-time passcode (OTP) is valid and hasn't expired or been previously used. OTP codes expire after two minutes.  A given Member may only have a single active OTP code at any given time. If a Member requests another OTP code before the first one has expired, the first one will be invalidated.  Exactly one of `intermediate_session_token`, `session_token`, or `session_jwt` must be provided in the request. If an intermediate session token is provided, this operation will consume it.  Intermediate session tokens are generated upon successful calls to primary authenticate methods in the case where MFA is required, such as [email magic link authenticate](https://stytch.com/docs/b2b/api/authenticate-magic-link), or upon successful calls to discovery authenticate methods, such as [email magic link discovery authenticate](https://stytch.com/docs/b2b/api/authenticate-discovery-magic-link).  If the Organization's MFA policy is `REQUIRED_FOR_ALL`, a successful OTP authentication will change the Member's `mfa_enrolled` status to `true` if it is not already `true`. If the Organization's MFA policy is `OPTIONAL`, the Member's MFA enrollment can be toggled by passing in a value for the `set_mfa_enrollment` field. The Member's MFA enrollment can also be toggled through the [Update Member](https://stytch.com/docs/b2b/api/update-member) endpoint.  Provide the `session_duration_minutes` parameter to set the lifetime of the session. If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a duration of 60 minutes.
   */
  apiB2BOtpV1B2BOtpSmsAuthenticate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id: string;
    /** The code to authenticate. */
    code: string;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** Optionally sets the Member’s MFA enrollment status upon a successful authentication. If the Organization’s MFA policy is `REQUIRED_FOR_ALL`, this field will be ignored. If this field is not passed in, the Member’s `mfa_enrolled` boolean will not be affected. The options are:     `enroll` – sets the Member's `mfa_enrolled` boolean to `true`. The Member will be required to complete an MFA step upon subsequent logins to the Organization.     `unenroll` –  sets the Member's `mfa_enrolled` boolean to `false`. The Member will no longer be required to complete MFA steps when logging in to the Organization.    */
    set_mfa_enrollment?: string;
    set_default_mfa?: boolean;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BOtpV1B2BOtpSmsAuthenticateResponse>;

  /**
   * Send either a login or signup email OTP to a Member. A new, pending, or invited Member will receive a signup email OTP. Non-active members will have a pending status until they successfully authenticate. An active Member will receive a login email OTP.  The OTP is valid for 10 minutes. Only the most recently sent OTP is valid: when an OTP is sent, all OTPs previously sent to the same email address are invalidated, even if unused or unexpired.
   */
  apiB2BOtpV1B2BOtpEmailLoginOrSignup: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member. */
    email_address: string;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “OTP - Login”. */
    login_template_id?: string;
    /** Use a custom template for signup emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “OTP - Signup”. */
    signup_template_id?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BOtpV1LoginOrSignupRequestLocale;
    /** The expiration time, in minutes, for a login OTP email to a Member. If not authenticated within this time frame, the OTP will need to be resent. Defaults to 10 with a minimum of 2 and a maximum of 15. */
    login_expiration_minutes?: number;
    /** The expiration time, in minutes, for a signup OTP email to a Member. If not authenticated within this time frame, the OTP will need to be resent. Defaults to 10 with a minimum of 2 and a maximum of 15. */
    signup_expiration_minutes?: number;
  }) => Promise<ApiB2BOtpV1B2BOtpEmailLoginOrSignupResponse>;

  /**
   * Authenticate a Member with a one-time passcode (OTP). This endpoint requires an OTP that is not expired or previously used.  OTPs have a default expiry of 10 minutes. If the Member's status is `pending` or `invited`, they will be updated to `active`. Provide the `session_duration_minutes` parameter to set the lifetime of the session. If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp),  or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete the MFA step and acquire a full member session. The `intermediate_session_token` can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to join a different Organization or create a new one. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.
   */
  apiB2BOtpV1B2BOtpEmailAuthenticate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member. */
    email_address: string;
    /** The code to authenticate. */
    code: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** The Intermediate Session Token. This token does not necessarily belong to a specific instance of a Member, but represents a bag of factors that may be converted to a member session. The token can be used with the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete an MFA flow and log in to the Organization. The token has a default expiry of 10 minutes. It can also be used with the [Exchange Intermediate Session endpoint](https://stytch.com/docs/b2b/api/exchange-intermediate-session) to join a specific Organization that allows the factors represented by the intermediate session token; or the [Create Organization via Discovery endpoint](https://stytch.com/docs/b2b/api/create-organization-via-discovery) to create a new Organization and Member. Intermediate Session Tokens have a default expiry of 10 minutes. */
    intermediate_session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BOtpV1AuthenticateRequestLocale;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BOtpV1B2BOtpEmailAuthenticateResponse>;

  /**
   * Send a discovery OTP to an email address. The OTP is valid for 10 minutes. Only the most recently sent OTP is valid: when an OTP is sent, all OTPs previously sent to the same email address are invalidated, even if unused or unexpired.
   */
  apiB2BOtpV1B2BOtpEmailDiscoverySend: (input: {
    /** The email address to start the discovery flow for. */
    email_address: string;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “OTP - Login”. */
    login_template_id?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BOtpV1SendRequestLocale;
    /** The expiration time, in minutes, for a discovery OTP email. If not accepted within this time frame, the OTP will need to be resent. Defaults to 10 with a minimum of 2 and a maximum of 15. */
    discovery_expiration_minutes?: number;
  }) => Promise<ApiB2BOtpV1B2BOtpEmailDiscoverySendResponse>;

  /**
   * Authenticates the OTP and returns an intermediate session token. Intermediate session tokens can be used for various Discovery login flows and are valid for 10 minutes.
   */
  apiB2BOtpV1B2BOtpEmailDiscoveryAuthenticate: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The code to authenticate. */
    code: string;
  }) => Promise<ApiB2BOtpV1B2BOtpEmailDiscoveryAuthenticateResponse>;

  /**
   * Create a new user with a password. If `session_duration_minutes` is specified, a new session will be started as well.  If a user with this email already exists in your Stytch project, this endpoint will return a `duplicate_email` error. To add a password to an existing passwordless user, you'll need to either call the [Migrate password endpoint](https://stytch.com/docs/api/password-migrate) or prompt the user to complete one of our password reset flows.  This endpoint will return an error if the password provided does not meet our strength requirements, which you can check beforehand via the [Password strength check endpoint](https://stytch.com/docs/api/password-strength-check).  When creating new Passwords users, it's good practice to enforce an email verification flow. We'd recommend checking out our [Email verification guide](https://stytch.com/docs/guides/passwords/email-verification/overview) for more information.
   */
  apiPasswordV1Create: (input: {
    /** The email address of the end user. */
    email: string;
    /** The password for the user. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The `untrusted_metadata` field contains an arbitrary JSON object of application-specific data. Untrusted metadata can be edited by end users directly via the SDK, and **cannot be used to store critical information.** See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** The name of the user. Each field in the name object is optional. */
    name?: ApiUserV1Name;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiPasswordV1CreateResponse>;

  /**
   * Authenticate a user with their email address and password. This endpoint verifies that the user has a password currently set, and that the entered password is correct. There are two instances where the endpoint will return a `reset_password` error even if they enter their previous password:  **One:** The user's credentials appeared in the HaveIBeenPwned dataset. We force a password reset to ensure that the user is the legitimate owner of the email address, and not a malicious actor abusing the compromised credentials.  **Two:** A user that has previously authenticated with email/password uses a passwordless authentication method tied to the same email address (e.g. Magic Links, Google OAuth) for the first time. Any subsequent email/password authentication attempt will result in this error. We force a password reset in this instance in order to safely deduplicate the account by email address, without introducing the risk of a pre-hijack account takeover attack.   Imagine a bad actor creates many accounts using passwords and the known email addresses of their victims. If a victim comes to the site and logs in for the first time with an email-based passwordless authentication method then both the victim and the bad actor have credentials to access to the same account. To prevent this, any further email/password login attempts first require a password reset which can only be accomplished by someone with access to the underlying email address.
   */
  apiPasswordV1Authenticate: (input: {
    /** The email address of the end user. */
    email: string;
    /** The password for the user. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiPasswordV1AuthenticateResponse>;

  /**
   * This API allows you to check whether or not the user’s provided password is valid, and to provide feedback to the user on how to increase the strength of their password.  This endpoint adapts to your Project's password strength configuration. If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the default, your passwords are considered valid if the strength score is >= 3. If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), your passwords are considered valid if they meet the requirements that you've set with Stytch. You may update your password strength configuration in the [Stytch Dashboard](https://stytch.com/dashboard/password-strength-config).   ### Password feedback  The `feedback` object contains relevant fields for you to relay feedback to users that failed to create a strong enough password.  If you're using zxcvbn, the `feedback` object will contain `warning` and `suggestions` for any password that does not meet the zxcvbn strength requirements. You can return these strings directly to the user to help them craft a strong password.  If you're using LUDS, the `feedback` object will contain an object named `luds_requirements` which contain a collection of fields that the user failed or passed. You'll want to prompt the user to create a password that meets all of the requirements that they failed.
   */
  apiPasswordV1StrengthCheck: (input: {
    /** The password for the user. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** The email address of the end user. */
    email?: string;
  }) => Promise<ApiPasswordV1StrengthCheckResponse>;

  /**
   * Adds an existing password to a User's email that doesn't have a password yet. We support migrating users from passwords stored with `bcrypt`, `scrypt`, `argon2`, `MD-5`, `SHA-1`, `SHA-512`, or `PBKDF2`. This endpoint has a rate limit of 100 requests per second.
   */
  apiPasswordV1Migrate: (input: {
    /** The email address of the end user. */
    email: string;
    /** The password hash. For a Scrypt or PBKDF2 hash, the hash needs to be a base64 encoded string. */
    hash: string;
    /** The password hash used. Currently `bcrypt`, `scrypt`, `argon_2i`, `argon_2id`, `md_5`, `sha_1`, `sha_512`, and `pbkdf_2` are supported. */
    hash_type: ApiPasswordV1MigrateRequestHashType;
    /** Optional parameters for MD-5 hash types. */
    md_5_config?: ApiPasswordV1Md5Config;
    /** Required parameters if the argon2 hex form, as opposed to the encoded form, is supplied. */
    argon_2_config?: ApiPasswordV1Argon2Config;
    /** Optional parameters for SHA-1 hash types. */
    sha_1_config?: ApiPasswordV1Sha1Config;
    /** Optional parameters for SHA-512 hash types. */
    sha_512_config?: ApiPasswordV1Sha512Config;
    /** Required parameters if the scrypt is not provided in a [PHC encoded form](https://github.com/P-H-C/phc-string-format/blob/master/phc-sf-spec.md#phc-string-format). */
    scrypt_config?: ApiPasswordV1ScryptConfig;
    /** Required additional parameters for PBKDF2 hash keys. */
    pbkdf_2_config?: ApiPasswordV1Pbkdf2Config;
    /** The `trusted_metadata` field contains an arbitrary JSON object of application-specific data. See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    trusted_metadata?: { [key: string]: unknown };
    /** The `untrusted_metadata` field contains an arbitrary JSON object of application-specific data. Untrusted metadata can be edited by end users directly via the SDK, and **cannot be used to store critical information.** See the [Metadata](https://stytch.com/docs/api/metadata) reference for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** Whether to set the user's email as verified. This is a dangerous field, incorrect use may lead to users getting erroneously                 deduplicated into one User object. This flag should only be set if you can attest that the user owns the email address in question.                  */
    set_email_verified?: boolean;
    /** The name of the user. Each field in the name object is optional. */
    name?: ApiUserV1Name;
    /** The phone number of the user. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). */
    phone_number?: string;
    /** Whether to set the user's phone number as verified. This is a dangerous field, this flag should only be set if you can attest that    the user owns the phone number in question. */
    set_phone_number_verified?: boolean;
    /** If a new user is created, this will set an identifier that can be used in API calls wherever a user_id is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. */
    external_id?: string;
    /** Roles to explicitly assign to this User.    See the [RBAC guide](https://stytch.com/docs/guides/rbac/role-assignment) for more information about role assignment. */
    roles?: (string)[];
  }) => Promise<ApiPasswordV1MigrateResponse>;

  /**
   * Initiates a password reset for the email address provided. This will trigger an email to be sent to the address, containing a magic link that will allow them to set a new password and authenticate.
   */
  apiPasswordV1PasswordsEmailResetStart: (input: {
    /** The email of the User that requested the password reset. */
    email: string;
    /** The URL that the User is redirected to from the reset password magic link. This URL should display your application's reset password page.   Before rendering the reset page, extract the `token` from the query parameters. On the reset page, collect the new password and complete the flow by calling the corresponding Password Reset by Email endpoint.   If this parameter is not specified, the default Reset Password redirect URL configured in the Dashboard will be used. If you have not set a default Reset Password redirect URL, an error is returned. */
    reset_password_redirect_url?: string;
    /** Set the expiration for the password reset, in minutes. By default, it expires in 30 minutes.   The minimum expiration is 5 minutes and the maximum is 7 days (10080 mins). */
    reset_password_expiration_minutes?: number;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    code_challenge?: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** The URL that Users are redirected to upon clicking the "Log in without password" button in password reset emails.        After Users are redirected to the login redirect URL, your application should retrieve the `token` value from the URL parameters and call the [Magic Link Authenticate endpoint](https://stytch.com/docs/api/authenticate-magic-link) to log the User in without requiring a password reset. If this value is not provided, your project's default login redirect URL will be used. If you have not set a default login redirect URL, an error will be returned. */
    login_redirect_url?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiPasswordV1ResetStartRequestLocale;
    /** Use a custom template for password reset emails. By default, it will use your default email template.   Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Passwords - Password reset”. */
    reset_password_template_id?: string;
  }) => Promise<ApiPasswordV1PasswordsEmailResetStartResponse>;

  /**
   * Reset the user's password and authenticate them. This endpoint checks that the magic link `token` is valid, hasn't expired, or already been used – and can optionally require additional security settings, such as the IP address and user agent matching the initial reset request.  The provided password needs to meet our password strength requirements, which can be checked in advance with the password strength endpoint. If the token and password are accepted, the password is securely stored for future authentication and the user is authenticated.  Note that a successful password reset by email will revoke all active sessions for the `user_id`.
   */
  apiPasswordV1PasswordsEmailReset: (input: {
    /** The Passwords `token` from the `?token=` query parameter in the URL.        In the redirect URL, the `stytch_token_type` will be `login` or `reset_password`.        See examples and read more about redirect URLs [here](https://stytch.com/docs/workspace-management/redirect-urls). */
    token: string;
    /** The password for the user. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    code_verifier?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Specify optional security settings. */
    options?: ApiMagicV1Options;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiPasswordV1PasswordsEmailResetResponse>;

  /**
   * Reset the User's password using their existing password.  Note that a successful password reset via an existing password will revoke all active sessions for the `user_id`.
   */
  apiPasswordV1PasswordsExistingPasswordReset: (input: {
    /** The email address of the end user. */
    email: string;
    /** The user's existing password. */
    existing_password: string;
    /** The new password for the user. */
    new_password: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiPasswordV1PasswordsExistingPasswordResetResponse>;

  /**
   * Reset the user’s password using their existing session. The endpoint will error if the session does not have a password, email magic link, or email OTP authentication factor that has been issued within the last 5 minutes. This endpoint requires either a `session_jwt` or `session_token` be included in the request.  Note that a successful password reset via an existing session will revoke all active sessions for the `user_id`, except for the one used during the reset flow.
   */
  apiPasswordV1PasswordsSessionReset: (input: {
    /** The password for the user. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiPasswordV1PasswordsSessionResetResponse>;

  /**
   * This API allows you to check whether the user’s provided password is valid, and to provide feedback to the user on how to increase the strength of their password.  This endpoint adapts to your Project's password strength configuration. If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the default, your passwords are considered valid if the strength score is >= 3. If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), your passwords are considered valid if they meet the requirements that you've set with Stytch. You may update your password strength configuration on the [Passwords Policy page](https://stytch.com/dashboard/password-strength-config) in the Stytch Dashboard.  ## Password feedback The `zxcvbn_feedback` and `luds_feedback` objects contains relevant fields for you to relay feedback to users that failed to create a strong enough password.  If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the feedback object will contain warning and suggestions for any password that does not meet the [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy) strength requirements. You can return these strings directly to the user to help them craft a strong password.  If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), the feedback object will contain a collection of fields that the user failed or passed. You'll want to prompt the user to create a password that meets all requirements that they failed.
   */
  apiB2BPasswordV1StrengthCheck: (input: {
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** The email address of the Member. */
    email_address?: string;
  }) => Promise<ApiB2BPasswordV1StrengthCheckResponse>;

  /**
   *  **Warning:** This endpoint marks the Member's email address as verified. Do **not** use this endpoint unless the user has already verified their email address in your application.   Adds an existing password to a Member's email that doesn't have a password yet.  We support migrating members from passwords stored with bcrypt, scrypt, argon2, MD-5, SHA-1, SHA-512, and PBKDF2. This endpoint has a rate limit of 100 requests per second.  The Member's email will be marked as verified when you use this endpoint.  If you are using **cross-organization passwords**, i.e. allowing an end user to share the same password across all of their Organizations, call this method separately for each `organization_id` associated with the given `email_address` to ensure the password is set across all of their Organizations.
   */
  apiB2BPasswordV1Migrate: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The password hash. For a Scrypt or PBKDF2 hash, the hash needs to be a base64 encoded string. */
    hash: string;
    /** The password hash used. Currently `bcrypt`, `scrypt`, `argon_2i`, `argon_2id`, `md_5`, `sha_1`, `sha_512`, and `pbkdf_2` are supported. */
    hash_type: ApiB2BPasswordV1MigrateRequestHashType;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Optional parameters for MD-5 hash types. */
    md_5_config?: ApiPasswordV1Md5Config;
    /** Required parameters if the argon2 hex form, as opposed to the encoded form, is supplied. */
    argon_2_config?: ApiPasswordV1Argon2Config;
    /** Optional parameters for SHA-1 hash types. */
    sha_1_config?: ApiPasswordV1Sha1Config;
    /** Optional parameters for SHA-512 hash types. */
    sha_512_config?: ApiPasswordV1Sha512Config;
    /** Required parameters if the scrypt is not provided in a **PHC encoded form**. */
    scrypt_config?: ApiPasswordV1ScryptConfig;
    /** Required additional parameters for PBKDF2 hash keys. Note that we use the SHA-256 by default, please contact [support@stytch.com](mailto:support@stytch.com) if you use another hashing function. */
    pbkdf_2_config?: ApiPasswordV1Pbkdf2Config;
    /** The name of the Member. Each field in the name object is optional. */
    name?: string;
    /** An arbitrary JSON object for storing application-specific data or identity-provider-specific data. */
    trusted_metadata?: { [key: string]: unknown };
    /** An arbitrary JSON object of application-specific data. These fields can be edited directly by the   frontend SDK, and should not be used to store critical information. See the [Metadata resource](https://stytch.com/docs/b2b/api/metadata)   for complete field behavior details. */
    untrusted_metadata?: { [key: string]: unknown };
    /** Roles to explicitly assign to this Member.  Will completely replace any existing explicitly assigned roles. See the  [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment.     If a Role is removed from a Member, and the Member is also implicitly assigned this Role from an SSO connection    or an SSO group, we will by default revoke any existing sessions for the Member that contain any SSO    authentication factors with the affected connection ID. You can preserve these sessions by passing in the    `preserve_existing_sessions` parameter with a value of `true`. */
    roles?: (string)[];
    /** Whether to preserve existing sessions when explicit Roles that are revoked are also implicitly assigned   by SSO connection or SSO group. Defaults to `false` - that is, existing Member Sessions that contain SSO   authentication factors with the affected SSO connection IDs will be revoked. */
    preserve_existing_sessions?: boolean;
    /** The Member's phone number. A Member may only have one phone number. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). */
    mfa_phone_number?: string;
    /** Whether to set the user's phone number as verified. This is a dangerous field. This flag should only be set if you can attest that    the user owns the phone number in question. */
    set_phone_number_verified?: boolean;
    /** If a new member is created, this will set an identifier that can be used in most API calls where a `member_id` is expected. This is a string consisting of alphanumeric, `.`, `_`, `-`, or `|` characters with a maximum length of 128 characters. External IDs must be unique within an organization, but may be reused across different organizations in the same project. Note that if a member already exists, this field will be ignored. */
    external_id?: string;
  }) => Promise<ApiB2BPasswordV1MigrateResponse>;

  /**
   * Authenticate a member with their email address and password. This endpoint verifies that the member has a password currently set, and that the entered password is correct.  If you have breach detection during authentication enabled in your [password strength policy](https://stytch.com/docs/b2b/guides/passwords/strength-policy) and the member's credentials have appeared in the HaveIBeenPwned dataset, this endpoint will return a `member_reset_password` error even if the member enters a correct password. We force a password reset in this case to ensure that the member is the legitimate owner of the email address and not a malicious actor abusing the compromised credentials.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms) to complete the MFA step and acquire a full member session. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.
   */
  apiB2BPasswordV1Authenticate: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member. */
    email_address: string;
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BPasswordV1AuthenticateRequestLocale;
    /** Adds this primary authentication factor to the intermediate session token. If the resulting set of factors satisfies the organization's primary authentication requirements and MFA requirements, the intermediate session token will be consumed and converted to a member session. If not, the same intermediate session token will be returned. */
    intermediate_session_token?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BPasswordV1AuthenticateResponse>;

  /**
   * Initiates a password reset for the email address provided. This will trigger an email to be sent to the address, containing a magic link that will allow them to set a new password and authenticate.  This endpoint adapts to your Project's password strength configuration. If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the default, your passwords are considered valid if the strength score is >= 3. If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), your passwords are considered valid if they meet the requirements that you've set with Stytch. You may update your password strength configuration on the [Passwords Policy page](https://stytch.com/dashboard/password-strength-config) in the Stytch Dashboard.
   */
  apiB2BPasswordV1B2BPasswordsEmailResetStart: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The email address of the Member to start the email reset process for. */
    email_address: string;
    /** The URL that the Member is redirected to from the reset password magic link. This URL should display your application's reset password page.   Before rendering the reset page, extract the `token` from the query parameters. On the reset page, collect the new password and complete the flow by calling the corresponding Password Reset by Email endpoint.   If this parameter is not specified, the default Reset Password redirect URL configured in the Dashboard will be used. If you have not set a default Reset Password redirect URL, an error is returned. */
    reset_password_redirect_url?: string;
    /** Sets a time limit after which the email link to reset the member's password will no longer be valid. The minimum allowed expiration is 5 minutes and the maximum is 10080 minutes (7 days). By default, the expiration is 30 minutes. */
    reset_password_expiration_minutes?: number;
    /** A base64url encoded SHA256 hash of a one time secret used to validate that the request starts and ends on the same device. */
    code_challenge?: string;
    /** The URL that Members are redirected to upon clicking the "Log in without password" button in password reset emails.        After Members are redirected to the login redirect URL, your application should retrieve the `token` value from the URL parameters and call the [Magic Link Authenticate endpoint](https://stytch.com/docs/api/authenticate-magic-link) to log the Member in without requiring a password reset. If this value is not provided, your project's default login redirect URL will be used. If you have not set a default login redirect URL, an error will be returned. */
    login_redirect_url?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BPasswordV1ResetStartRequestLocale;
    /** Use a custom template for reset password emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Passwords - Reset Password”. */
    reset_password_template_id?: string;
    /** Use a custom template for verification emails sent during password reset flows. When cross-organization passwords are enabled for your Project, this template will be used the first time a user sets a password via a   password reset flow. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Passwords - Email Verification”. */
    verify_email_template_id?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsEmailResetStartResponse>;

  /**
   * Reset the Member's password and authenticate them. This endpoint checks that the password reset token is valid, hasn’t expired, or already been used.  The provided password needs to meet our password strength requirements, which can be checked in advance with the password strength endpoint. If the token and password are accepted, the password is securely stored for future authentication and the user is authenticated.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms) to complete the MFA step and acquire a full member session. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.  Note that a successful password reset by email will revoke all active sessions for the `member_id`.
   */
  apiB2BPasswordV1B2BPasswordsEmailReset: (input: {
    /** The password reset token to authenticate. */
    password_reset_token: string;
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** Reuse an existing session instead of creating a new one. If you provide a `session_token`, Stytch will update the session.       If the `session_token` and `magic_links_token` belong to different Members, the `session_token` will be ignored. This endpoint will error if       both `session_token` and `session_jwt` are provided. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Reuse an existing session instead of creating a new one. If you provide a `session_jwt`, Stytch will update the session. If the `session_jwt`       and `magic_links_token` belong to different Members, the `session_jwt` will be ignored. This endpoint will error if both `session_token` and `session_jwt`       are provided. */
    session_jwt?: string;
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    code_verifier?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BPasswordV1ResetRequestLocale;
    /** Adds this primary authentication factor to the intermediate session token. If the resulting set of factors satisfies the organization's primary authentication requirements and MFA requirements, the intermediate session token will be consumed and converted to a member session. If not, the same intermediate session token will be returned. */
    intermediate_session_token?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsEmailResetResponse>;

  /**
   * Require a password be reset by the associated email address. This endpoint is only functional for cross-org password use cases.  If there are is only one active Member using the associated email address in the Project, the password will be deleted.
   */
  apiB2BPasswordV1B2BPasswordsEmailRequireReset: (input: {
    /** The email address of the Member to start the email reset process for. */
    email_address: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id?: string;
    /** Globally unique UUID that identifies a specific Member. The `member_id` is critical to perform operations on a Member, so be sure to preserve this value. You may use an external_id here if one is set for the member. */
    member_id?: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiB2BPasswordV1B2BPasswordsEmailRequireResetResponse>;

  /**
   * Reset the Member's password using their existing session. The endpoint will error if the session does not contain an authentication factor that has been issued within the last 5 minutes. Either `session_token` or `session_jwt` should be provided.  Note that a successful password reset via an existing session will revoke all active sessions for the `member_id`, except for the one used during the reset flow.
   */
  apiB2BPasswordV1B2BPasswordsSessionReset: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BPasswordV1ResetRequestLocale;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsSessionResetResponse>;

  /**
   * Reset the member's password using their existing password.  This endpoint adapts to your Project's password strength configuration. If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the default, your passwords are considered valid if the strength score is >= 3. If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), your passwords are considered valid if they meet the requirements that you've set with Stytch. You may update your password strength configuration on the [Passwords Policy page](https://stytch.com/dashboard/password-strength-config) in the Stytch Dashboard.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms) to complete the MFA step and acquire a full member session. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.  Note that a successful password reset via an existing password will revoke all active sessions for the `member_id`.
   */
  apiB2BPasswordV1B2BPasswordsExistingPasswordReset: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The Member's current password that they supplied. */
    existing_password: string;
    /** The Member's elected new password. */
    new_password: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A secret token for a given Stytch Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** The JSON Web Token (JWT) for a given Stytch Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiB2BPasswordV1ResetRequestLocale;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsExistingPasswordResetResponse>;

  /**
   * Authenticate an email/password combination in the discovery flow. This authenticate flow is only valid for cross-org passwords use cases, and is not tied to a specific organization.  If you have breach detection during authentication enabled in your [password strength policy](https://stytch.com/docs/b2b/guides/passwords/strength-policy) and the member's credentials have appeared in the HaveIBeenPwned dataset, this endpoint will return a `member_reset_password` error even if the member enters a correct password. We force a password reset in this case to ensure that the member is the legitimate owner of the email address and not a malicious actor abusing the compromised credentials.  If successful, this endpoint will create a new intermediate session and return a list of discovered organizations that can be session exchanged into.
   */
  apiB2BPasswordV1B2BPasswordsDiscoveryAuthenticate: (input: {
    /** The email address of the Member. */
    email_address: string;
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsDiscoveryAuthenticateResponse>;

  /**
   * Initiates a password reset for the email address provided, when cross-org passwords are enabled. This will trigger an email to be sent to the address, containing a magic link that will allow them to set a new password and authenticate.  This endpoint adapts to your Project's password strength configuration. If you're using [zxcvbn](https://stytch.com/docs/guides/passwords/strength-policy), the default, your passwords are considered valid if the strength score is >= 3. If you're using [LUDS](https://stytch.com/docs/guides/passwords/strength-policy), your passwords are considered valid if they meet the requirements that you've set with Stytch. You may update your password strength configuration on the [Passwords Policy page](https://stytch.com/dashboard/password-strength-config) in the Stytch Dashboard.
   */
  apiB2BPasswordV1B2BPasswordsDiscoveryEmailResetStart: (input: {
    /** The email address of the Member to start the email reset process for. */
    email_address: string;
    /** The URL that the Member is redirected to from the reset password magic link. This URL should display your application's reset password page.   Before rendering the reset page, extract the `token` from the query parameters. On the reset page, collect the new password and complete the flow by calling the corresponding Password Reset by Email endpoint.   If this parameter is not specified, the default Reset Password redirect URL configured in the Dashboard will be used. If you have not set a default Reset Password redirect URL, an error is returned. */
    reset_password_redirect_url?: string;
    /** The URL that the end user clicks from the discovery Magic Link. This URL should be an endpoint in the backend server that   verifies the request by querying Stytch's discovery authenticate endpoint and continues the flow. If this value is not passed, the default   discovery redirect URL that you set in your Dashboard is used. If you have not set a default discovery redirect URL, an error is returned. */
    discovery_redirect_url?: string;
    /** Use a custom template for reset password emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Passwords - Reset Password”. */
    reset_password_template_id?: string;
    /** Sets a time limit after which the email link to reset the member's password will no longer be valid. The minimum allowed expiration is 5 minutes and the maximum is 10080 minutes (7 days). By default, the expiration is 30 minutes. */
    reset_password_expiration_minutes?: number;
    pkce_code_challenge?: string;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: string;
    /** Use a custom template for verification emails sent during password reset flows. When cross-organization passwords are enabled for your Project, this template will be used the first time a user sets a password via a   password reset flow. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Passwords - Email Verification”. */
    verify_email_template_id?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsDiscoveryEmailResetStartResponse>;

  /**
   * Reset the password associated with an email and start an intermediate session. This endpoint checks that the password reset token is valid, hasn’t expired, or already been used.  The provided password needs to meet the project's password strength requirements, which can be checked in advance with the password strength endpoint. If the token and password are accepted, the password is securely stored for future authentication and the user is authenticated.  Resetting a password will start an intermediate session and return a list of discovered organizations the session can be exchanged into.
   */
  apiB2BPasswordV1B2BPasswordsDiscoveryEmailReset: (input: {
    /** The password reset token to authenticate. */
    password_reset_token: string;
    /** The password to authenticate, reset, or set for the first time. Any UTF8 character is allowed, e.g. spaces, emojis, non-English characters, etc. */
    password: string;
    pkce_code_verifier?: string;
  }) => Promise<ApiB2BPasswordV1B2BPasswordsDiscoveryEmailResetResponse>;

  /**
   * Generate an OAuth Attach Token to pre-associate an OAuth flow with an existing Stytch User. Pass the returned `oauth_attach_token` to the same provider's OAuth Start endpoint to treat this OAuth flow as a login for that user instead of a signup for a new user.  Exactly one of `user_id`, `session_token`, or `session_jwt` must be provided to identify the target Stytch User.  **Note**: This is an optional step in the OAuth flow. Stytch can often determine whether to associate a new OAuth login with an existing User based on verified information (such as an email address) from the identity provider. This endpoint is useful for cases where we can't, such as missing or unverified provider information.  See our [OAuth email address behavior](https://stytch.com/docs/guides/oauth/email-behavior) resource for additional information.
   */
  apiOauthV1Attach: (input: {
    /** The OAuth provider's name. */
    provider: string;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
  }) => Promise<ApiOauthV1AttachResponse>;

  /**
   * Authenticate a User given a `token`. This endpoint verifies that the user completed the OAuth flow by verifying that the token is valid and hasn't expired. To initiate a Stytch session for the user while authenticating their OAuth token, include `session_duration_minutes`; a session with the identity provider, e.g. Google or Facebook, will always be initiated upon successful authentication.
   */
  apiOauthV1Authenticate: (input: {
    /** The OAuth `token` from the `?token=` query parameter in the URL.        The redirect URL will look like `https://example.com/authenticate?stytch_token_type=oauth&token=rM_kw42CWBhsHLF62V75jELMbvJ87njMe3tFVj7Qupu7`        In the redirect URL, the `stytch_token_type` will be `oauth`. See [here](https://stytch.com/docs/workspace-management/redirect-urls) for more detail. */
    token: string;
    /** Reuse an existing session instead of creating a new one. If you provide us with a `session_token`, then we'll update the session represented by this session token with this OAuth factor. If this `session_token` belongs to a different user than the OAuth token, the session_jwt will be ignored. This endpoint will error if both `session_token` and `session_jwt` are provided. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** Reuse an existing session instead of creating a new one. If you provide us with a `session_jwt`, then we'll update the session represented by this JWT with this OAuth factor. If this `session_jwt` belongs to a different user than the OAuth token, the session_jwt will be ignored. This endpoint will error if both `session_token` and `session_jwt` are provided. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    code_verifier?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiOauthV1AuthenticateResponse>;

  /**
   * Authenticate a User given a `method_id` (the associated `email_id` or `phone_id`) and a `code`. This endpoint verifies that the code is valid, hasn't expired or been previously used, and any optional security settings such as IP match or user agent match are satisfied. A given `method_id` may only have a single active OTP code at any given time, if a User requests another OTP code before the first one has expired, the first one will be invalidated.
   */
  apiOtpV1Authenticate: (input: {
    /** The `email_id` or `phone_id` involved in the given authentication. */
    method_id: string;
    /** The code to authenticate. */
    code: string;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Specify optional security settings. */
    options?: ApiMagicV1Options;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiOtpV1AuthenticateResponse>;

  /**
   * Send a one-time passcode (OTP) to a user's phone number. If you'd like to create a user and send them a passcode with one request, use our [log in or create](https://stytch.com/docs/api/log-in-or-create-user-by-sms) endpoint.  Note that sending another OTP code before the first has expired will invalidate the first code.  ### Cost to send SMS OTP Before configuring SMS or WhatsApp OTPs, please review how Stytch [bills the costs of international OTPs](https://stytch.com/pricing) and understand how to protect your app against [toll fraud](https://stytch.com/docs/guides/passcodes/toll-fraud/overview).  __Note:__ SMS to phone numbers outside of the US and Canada is disabled by default for customers who did not use SMS prior to October 2023. If you're interested in sending international SMS, please add those countries to your Project's allowlist via the [Dashboard](https://stytch.com/dashboard/country-code-allowlists) or [Programmatic Workspace Actions](https://stytch.com/docs/workspace-management/pwa/set-allowed-country-codes), and [add credit card details](https://stytch.com/dashboard/settings/billing) to your account.  Even when international SMS is enabled, we do not support sending SMS to countries on our [Unsupported countries list](https://stytch.com/docs/guides/passcodes/unsupported-countries).  ### Add a phone number to an existing user  This endpoint also allows you to add a new phone number to an existing Stytch User. Including a `user_id`, `session_token`, or `session_jwt` in your Send one-time passcode by SMS request will add the new, unverified phone number to the existing Stytch User. If the user successfully authenticates within 5 minutes, the new phone number will be marked as verified and remain permanently on the existing Stytch User. Otherwise, it will be removed from the User object, and any subsequent login requests using that phone number will create a new User.  ### Next steps  Collect the OTP which was delivered to the user. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `phone_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpSmsSend: (input: {
    /** The phone number to use for one-time passcodes. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). You may use +10000000000 to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    phone_number: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1SendRequestLocale;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
  }) => Promise<ApiOtpV1OtpSmsSendResponse>;

  /**
   * Send a One-Time Passcode (OTP) to a User using their phone number. If the phone number is not associated with a user already, a user will be created.  ### Cost to send SMS OTP Before configuring SMS or WhatsApp OTPs, please review how Stytch [bills the costs of international OTPs](https://stytch.com/pricing) and understand how to protect your app against [toll fraud](https://stytch.com/docs/guides/passcodes/toll-fraud/overview).  __Note:__ SMS to phone numbers outside of the US and Canada is disabled by default for customers who did not use SMS prior to October 2023. If you're interested in sending international SMS, please add those countries to your Project's allowlist via the [Dashboard](https://stytch.com/dashboard/country-code-allowlists) or [Programmatic Workspace Actions](https://stytch.com/docs/workspace-management/pwa/set-allowed-country-codes), and [add credit card details](https://stytch.com/dashboard/settings/billing) to your account.  Even when international SMS is enabled, we do not support sending SMS to countries on our [Unsupported countries list](https://stytch.com/docs/guides/passcodes/unsupported-countries).  ### Next steps  Collect the OTP which was delivered to the User. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `phone_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpSmsLoginOrCreate: (input: {
    /** The phone number to use for one-time passcodes. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). You may use +10000000000 to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    phone_number: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Flag for whether or not to save a user as pending vs active in Stytch. Defaults to false.         If true, users will be saved with status pending in Stytch's backend until authenticated.         If false, users will be created as active. An example usage of         a true flag would be to require users to verify their phone by entering the OTP code before creating         an account for them. */
    create_user_as_pending?: boolean;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1LoginOrCreateRequestLocale;
  }) => Promise<ApiOtpV1OtpSmsLoginOrCreateResponse>;

  /**
   * Send a One-Time Passcode (OTP) to a User's WhatsApp. If you'd like to create a user and send them a passcode with one request, use our [log in or create](https://stytch.com/docs/api/whatsapp-login-or-create) endpoint.  Note that sending another OTP code before the first has expired will invalidate the first code.  ### Cost to send SMS OTP Before configuring SMS or WhatsApp OTPs, please review how Stytch [bills the costs of international OTPs](https://stytch.com/pricing) and understand how to protect your app against [toll fraud](https://stytch.com/docs/guides/passcodes/toll-fraud/overview).  ### Add a phone number to an existing user  This endpoint also allows you to add a new phone number to an existing Stytch User. Including a `user_id`, `session_token`, or `session_jwt` in your Send one-time passcode by WhatsApp request will add the new, unverified phone number to the existing Stytch User. If the user successfully authenticates within 5 minutes, the new phone number will be marked as verified and remain permanently on the existing Stytch User. Otherwise, it will be removed from the User object, and any subsequent login requests using that phone number will create a new User.  ### Next steps  Collect the OTP which was delivered to the user. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `phone_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpWhatsappSend: (input: {
    /** The phone number to use for one-time passcodes. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). You may use +10000000000 to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    phone_number: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1SendRequestLocale;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
  }) => Promise<ApiOtpV1OtpWhatsappSendResponse>;

  /**
   * Send a one-time passcode (OTP) to a User's WhatsApp using their phone number. If the phone number is not associated with a User already, a User will be created.  ### Cost to send SMS OTP Before configuring SMS or WhatsApp OTPs, please review how Stytch [bills the costs of international OTPs](https://stytch.com/pricing) and understand how to protect your app against [toll fraud](https://stytch.com/docs/guides/passcodes/toll-fraud/overview).  ### Next steps  Collect the OTP which was delivered to the User. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `phone_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpWhatsappLoginOrCreate: (input: {
    /** The phone number to use for one-time passcodes. The phone number should be in E.164 format (i.e. +1XXXXXXXXXX). You may use +10000000000 to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    phone_number: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Flag for whether or not to save a user as pending vs active in Stytch. Defaults to false.         If true, users will be saved with status pending in Stytch's backend until authenticated.         If false, users will be created as active. An example usage of         a true flag would be to require users to verify their phone by entering the OTP code before creating         an account for them. */
    create_user_as_pending?: boolean;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1LoginOrCreateRequestLocale;
  }) => Promise<ApiOtpV1OtpWhatsappLoginOrCreateResponse>;

  /**
   * Send a One-Time Passcode (OTP) to a User using their email. If you'd like to create a user and send them a passcode with one request, use our [log in or create endpoint](https://stytch.com/docs/api/log-in-or-create-user-by-email-otp).  ### Add an email to an existing user This endpoint also allows you to add a new email address to an existing Stytch User. Including a `user_id`, `session_token`, or `session_jwt` in your Send one-time passcode by email request will add the new, unverified email address to the existing Stytch User. If the user successfully authenticates within 5 minutes, the new email address will be marked as verified and remain permanently on the existing Stytch User. Otherwise, it will be removed from the User object, and any subsequent login requests using that email address will create a new User.  ### Next steps Collect the OTP which was delivered to the user. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `email_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpEmailSend: (input: {
    /** The email address of the user to send the one-time passcode to. You may use sandbox@stytch.com to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    email: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1SendRequestLocale;
    /** The unique ID of a specific User. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “OTP - Login”. */
    login_template_id?: string;
    /** Use a custom template for sign-up emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “OTP - Sign-up”. */
    signup_template_id?: string;
  }) => Promise<ApiOtpV1OtpEmailSendResponse>;

  /**
   * Send a one-time passcode (OTP) to a User using their email. If the email is not associated with a User already, a User will be created.  ### Next steps  Collect the OTP which was delivered to the User. Call [Authenticate OTP](https://stytch.com/docs/api/authenticate-otp) using the OTP `code` along with the `phone_id` found in the response as the `method_id`.
   */
  apiOtpV1OtpEmailLoginOrCreate: (input: {
    /** The email address of the user to send the one-time passcode to. You may use sandbox@stytch.com to test this endpoint, see [Testing](https://stytch.com/docs/home#resources_testing) for more detail. */
    email: string;
    /** Set the expiration for the one-time passcode, in minutes. The minimum expiration is 1 minute and the maximum is 10 minutes. The default expiration is 2 minutes. */
    expiration_minutes?: number;
    /** Provided attributes to help with fraud detection. These values are pulled and passed into Stytch endpoints by your application. */
    attributes?: ApiAttributeV1Attributes;
    /** Flag for whether or not to save a user as pending vs active in Stytch. Defaults to false.         If true, users will be saved with status pending in Stytch's backend until authenticated.         If false, users will be created as active. An example usage of         a true flag would be to require users to verify their phone by entering the OTP code before creating         an account for them. */
    create_user_as_pending?: boolean;
    /** Used to determine which language to use when sending the user this delivery method. Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), French (`"fr"`) and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiOtpV1LoginOrCreateRequestLocale;
    /** Use a custom template for login emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Login”. */
    login_template_id?: string;
    /** Use a custom template for sign-up emails. By default, it will use your default email template. Templates can be added in the [Stytch dashboard](https://stytch.com/dashboard/templates) using our built-in customization options or custom HTML templates with type “Magic links - Sign-up”. */
    signup_template_id?: string;
  }) => Promise<ApiOtpV1OtpEmailLoginOrCreateResponse>;

  /**
   * Metrics
   */
  apiProjectV1Metrics: () => Promise<ApiProjectV1MetricsResponse>;

  /**
   * Get all SSO Connections owned by the organization.
   */
  apiSsoV1GetConnections: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1GetConnectionsResponse>;

  /**
   * Delete an existing SSO connection.
   */
  apiSsoV1DeleteConnection: (input: {
    /** The organization ID that the SSO connection belongs to. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SSO connection. SAML, OIDC, and External connection IDs can be provided. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1DeleteConnectionResponse>;

  /**
   * Authenticate a user given a token.  This endpoint verifies that the user completed the SSO Authentication flow by verifying that the token is valid and hasn't expired. Provide the `session_duration_minutes` parameter to set the lifetime of the session.  If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. To link this authentication event to an existing Stytch session, include either the `session_token` or `session_jwt` param.  If the Member is required to complete MFA to log in to the Organization, the returned value of `member_authenticated` will be `false`, and an `intermediate_session_token` will be returned. The `intermediate_session_token` can be passed into the [OTP SMS Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-otp-sms), [TOTP Authenticate endpoint](https://stytch.com/docs/b2b/api/authenticate-totp), or [Recovery Codes Recover endpoint](https://stytch.com/docs/b2b/api/recovery-codes-recover) to complete the MFA step and acquire a full member session. The `session_duration_minutes` and `session_custom_claims` parameters will be ignored.  If a valid `session_token` or `session_jwt` is passed in, the Member will not be required to complete an MFA step.
   */
  apiSsoV1Authenticate: (input: {
    /** The token to authenticate. */
    sso_token: string;
    /** A base64url encoded one time secret used to validate that the request starts and ends on the same device. */
    pkce_code_verifier?: string;
    /** The `session_token` belonging to the member that you wish to associate the email with. */
    session_token?: string;
    /** The `session_jwt` belonging to the member that you wish to associate the email with. */
    session_jwt?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will be created with a 60 minute duration. If you don't want   to use the Stytch session product, you can ignore the session fields in the response. */
    session_duration_minutes?: number;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in   `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To   delete a key, supply a null value. Custom claims made with reserved claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`) will be ignored.   Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the Member needs to complete an MFA step, and the Member has a phone number, this endpoint will pre-emptively send a one-time passcode (OTP) to the Member's phone number. The locale argument will be used to determine which language to use when sending the passcode.  Parameter is an [IETF BCP 47 language tag](https://www.w3.org/International/articles/language-tags/), e.g. `"en"`.  Currently supported languages are English (`"en"`), Spanish (`"es"`), and Brazilian Portuguese (`"pt-br"`); if no value is provided, the copy defaults to English.  Request support for additional languages [here](https://docs.google.com/forms/d/e/1FAIpQLScZSpAu_m2AmLXRT3F3kap-s_mcV6UTBitYn6CdyWP0-o7YjQ/viewform?usp=sf_link")!  */
    locale?: ApiSsoV1AuthenticateRequestLocale;
    /** Adds this primary authentication factor to the intermediate session token. If the resulting set of factors satisfies the organization's primary authentication requirements and MFA requirements, the intermediate session token will be consumed and converted to a member session. If not, the same intermediate session token will be returned. */
    intermediate_session_token?: string;
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the Member. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiSsoV1AuthenticateResponse>;

  /**
   * Create a new OIDC Connection.
   */
  apiSsoV1SsoOidcCreateConnection: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    /** Name of the IdP. Enum with possible values: `classlink`, `cyberark`, `duo`, `google-workspace`, `jumpcloud`, `keycloak`, `miniorange`, `microsoft-entra`, `okta`, `onelogin`, `pingfederate`, `rippling`, `salesforce`, `shibboleth`, or `generic`.  Specifying a known provider allows Stytch to handle any provider-specific logic. */
    identity_provider?: ApiSsoV1CreateConnectionRequestIdentityProvider;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoOidcCreateConnectionResponse>;

  /**
   * Updates an existing OIDC connection.  When the value of `issuer` changes, Stytch will attempt to retrieve the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata) document found at `$/.well-known/openid-configuration`. If the metadata document can be retrieved successfully, Stytch will use it to infer the values of `authorization_url`, `token_url`, `jwks_url`, and `userinfo_url`. The `client_id` and `client_secret` values cannot be inferred from the metadata document, and *must* be passed in explicitly.  If the metadata document cannot be retrieved, Stytch will still update the connection using values from the request body.  If the metadata document can be retrieved, and values are passed in the request body, the explicit values passed in from the request body will take precedence over the values inferred from the metadata document.   Note that a newly created connection will not become active until all of the following fields are provided: * `issuer` * `client_id` * `client_secret` * `authorization_url` * `token_url` * `userinfo_url` * `jwks_url`
   */
  apiSsoV1SsoOidcUpdateConnection: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    /** The OAuth2.0 client ID used to authenticate login attempts. This will be provided by the IdP. */
    client_id?: string;
    /** The secret belonging to the OAuth2.0 client used to authenticate login attempts. This will be provided by the IdP. */
    client_secret?: string;
    /** A case-sensitive `https://` URL that uniquely identifies the IdP. This will be provided by the IdP. */
    issuer?: string;
    /** The location of the URL that starts an OAuth login at the IdP. This will be provided by the IdP. */
    authorization_url?: string;
    /** The location of the URL that issues OAuth2.0 access tokens and OIDC ID tokens. This will be provided by the IdP. */
    token_url?: string;
    /** The location of the IDP's [UserInfo Endpoint](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). This will be provided by the IdP. */
    userinfo_url?: string;
    /** The location of the IdP's JSON Web Key Set, used to verify credentials issued by the IdP. This will be provided by the IdP. */
    jwks_url?: string;
    /** Name of the IdP. Enum with possible values: `classlink`, `cyberark`, `duo`, `google-workspace`, `jumpcloud`, `keycloak`, `miniorange`, `microsoft-entra`, `okta`, `onelogin`, `pingfederate`, `rippling`, `salesforce`, `shibboleth`, or `generic`.  Specifying a known provider allows Stytch to handle any provider-specific logic. */
    identity_provider?: ApiSsoV1UpdateConnectionRequestIdentityProvider;
    /** Include a space-separated list of custom scopes that you'd like to include. Note that this list must be URL encoded, e.g. the spaces must be expressed as %20. */
    custom_scopes?: string;
    /** An object that represents the attributes used to identify a Member. This object will map the IdP-defined User attributes to Stytch-specific values, which will appear on the member's Trusted Metadata. */
    attribute_mapping?: { [key: string]: unknown };
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific SSO `connection_id` for a Member. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoOidcUpdateConnectionResponse>;

  /**
   * Create a new SAML Connection.
   */
  apiSsoV1SsoSamlCreateConnection: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    /** Name of the IdP. Enum with possible values: `classlink`, `cyberark`, `duo`, `google-workspace`, `jumpcloud`, `keycloak`, `miniorange`, `microsoft-entra`, `okta`, `onelogin`, `pingfederate`, `rippling`, `salesforce`, `shibboleth`, or `generic`.  Specifying a known provider allows Stytch to handle any provider-specific logic. */
    identity_provider?: ApiSsoV1CreateConnectionRequestIdentityProvider;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoSamlCreateConnectionResponse>;

  /**
   * Updates an existing SAML connection.  Note that a newly created connection will not become active until all of the following are provided: * `idp_sso_url` * `attribute_mapping` * `idp_entity_id` * `x509_certificate`
   */
  apiSsoV1SsoSamlUpdateConnection: (input: {
    /** A globally unique name for the IdP. This will be provided by the IdP. */
    idp_entity_id?: string;
    /** A human-readable display name for the connection. */
    display_name?: string;
    /** An object that represents the attributes used to identify a Member. This object will map the IdP-defined User attributes to Stytch-specific values. Required attributes: `email` and one of `full_name` or `first_name` and `last_name`. */
    attribute_mapping?: { [key: string]: unknown };
    /** A certificate that Stytch will use to verify the sign-in assertion sent by the IdP, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format. See our [X509 guide](https://stytch.com/docs/b2b/api/saml-certificates) for more info. */
    x509_certificate?: string;
    /** The URL for which assertions for login requests will be sent. This will be provided by the IdP. */
    idp_sso_url?: string;
    /** All Members who log in with this SAML connection will implicitly receive the specified Roles. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment. */
    saml_connection_implicit_role_assignments?: (ApiSsoV1SamlConnectionImplicitRoleAssignment)[];
    /** Defines the names of the SAML groups  that grant specific role assignments. For each group-Role pair, if a Member logs in with this SAML connection and  belongs to the specified SAML group, they will be granted the associated Role. See the  [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment. Before adding any group implicit role assignments, you must add a "groups" key to your SAML connection's          `attribute_mapping`. Make sure that your IdP is configured to correctly send the group information. */
    saml_group_implicit_role_assignments?: (ApiSsoV1SamlGroupImplicitRoleAssignment)[];
    /** An alternative URL to use for the Audience Restriction. This value can be used when you wish to migrate an existing SAML integration to Stytch with zero downtime. Read our [SSO migration guide](https://stytch.com/docs/b2b/guides/migrations/additional-migration-considerations) for more info. */
    alternative_audience_uri?: string;
    /** Name of the IdP. Enum with possible values: `classlink`, `cyberark`, `duo`, `google-workspace`, `jumpcloud`, `keycloak`, `miniorange`, `microsoft-entra`, `okta`, `onelogin`, `pingfederate`, `rippling`, `salesforce`, `shibboleth`, or `generic`.  Specifying a known provider allows Stytch to handle any provider-specific logic. */
    identity_provider?: ApiSsoV1UpdateConnectionRequestIdentityProvider;
    /** A PKCS1 format RSA private key used for signing SAML requests. Only PKCS1 format (starting with "-----BEGIN RSA PRIVATE KEY-----") is supported. When provided, Stytch will generate a new x509 certificate from this key and return it in the signing_certificates array. */
    signing_private_key?: string;
    /** The NameID format the SAML Connection expects to use. Defaults to `urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress`. */
    nameid_format?: string;
    /** An alternative URL to use for the `AssertionConsumerServiceURL` in SP initiated SAML AuthNRequests. This value can be used when you wish to migrate an existing SAML integration to Stytch with zero downtime. Note that you will be responsible for proxying requests sent to the Alternative ACS URL to Stytch. Read our [SSO migration guide](https://stytch.com/docs/b2b/guides/migrations/additional-migration-considerations) for more info. */
    alternative_acs_url?: string;
    /** Determines whether IDP initiated auth is allowed for a given SAML connection. Defaults to false (IDP Initiated Auth is enabled). */
    idp_initiated_auth_disabled?: boolean;
    /** A PKCS1 format RSA private key used to decrypt encrypted SAML assertions. Only PKCS1 format (starting with "-----BEGIN RSA PRIVATE KEY-----") is supported. */
    saml_encryption_private_key?: string;
    allow_gateway_callback?: boolean;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific SSO `connection_id` for a Member. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoSamlUpdateConnectionResponse>;

  /**
   * Used to update an existing SAML connection using an IDP metadata URL.  A newly created connection will not become active until all the following are provided: * `idp_sso_url` * `idp_entity_id` * `x509_certificate` * `attribute_mapping` (must be supplied using [Update SAML Connection](update-saml-connection))
   */
  apiSsoV1SsoSamlUpdateByUrl: (input: {
    /** A URL that points to the IdP metadata. This will be provided by the IdP. */
    metadata_url: string;
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific SSO `connection_id` for a Member. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoSamlUpdateByUrlResponse>;

  /**
   * Delete a SAML verification certificate.  You may need to do this when rotating certificates from your IdP, since Stytch allows a maximum of 5 certificates per connection. There must always be at least one certificate per active connection.
   */
  apiSsoV1SsoSamlDeleteVerificationCertificate: (input: {
    /** The organization ID that the SAML connection belongs to. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** The ID of the SAML connection. */
    connection_id: string;
    /** The ID of the certificate to be deleted. */
    certificate_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoSamlDeleteVerificationCertificateResponse>;

  /**
   * Delete a SAML encryption private key.
   */
  apiSsoV1SsoSamlDeleteEncryptionPrivateKey: (input: {
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific SSO `connection_id` for a Member. */
    connection_id: string;
    /** The ID of the encryption private key to be deleted. */
    private_key_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoSamlDeleteEncryptionPrivateKeyResponse>;

  /**
   * Create a new External SSO Connection.
   */
  apiSsoV1SsoExternalCreateConnection: (input: {
    /** Globally unique UUID that identifies a different Organization within your Project. */
    external_organization_id: string;
    /** Globally unique UUID that identifies a specific SSO connection configured for a different Organization in your Project. */
    external_connection_id: string;
    /** A human-readable display name for the connection. */
    display_name?: string;
    connection_implicit_role_assignments?: (ApiSsoV1SamlConnectionImplicitRoleAssignment)[];
    group_implicit_role_assignments?: (ApiSsoV1SamlGroupImplicitRoleAssignment)[];
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoExternalCreateConnectionResponse>;

  /**
   * Updates an existing External SSO connection.
   */
  apiSsoV1SsoExternalUpdateConnection: (input: {
    /** A human-readable display name for the connection. */
    display_name?: string;
    /** All Members who log in with this External connection will implicitly receive the specified Roles. See the [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment. Implicit role assignments are not supported for External connections if the underlying SSO connection is an OIDC connection.  */
    external_connection_implicit_role_assignments?: (ApiSsoV1ConnectionImplicitRoleAssignment)[];
    /** Defines the names of the groups  that grant specific role assignments. For each group-Role pair, if a Member logs in with this external connection and  belongs to the specified group, they will be granted the associated Role. See the  [RBAC guide](https://stytch.com/docs/b2b/guides/rbac/role-assignment) for more information about role assignment. Before adding any group implicit role assignments to an external connection, you must add a "groups" key to the underlying SAML connection's          `attribute_mapping`. Make sure that the SAML connection IdP is configured to correctly send the group information. Implicit role assignments are not supported          for External connections if the underlying SSO connection is an OIDC connection. */
    external_group_implicit_role_assignments?: (ApiSsoV1GroupImplicitRoleAssignment)[];
    /** Globally unique UUID that identifies a specific Organization. The `organization_id` is critical to perform operations on an Organization, so be sure to preserve this value. You may also use the organization_slug or organization_external_id here as a convenience. */
    organization_id: string;
    /** Globally unique UUID that identifies a specific External SSO Connection. */
    connection_id: string;
    /** A Stytch session that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-Session"?: string;
    /** A Stytch Session JSON Web Token (JWT) that can be used to run the request with the given member's permissions. */
    "X-Stytch-Member-SessionJWT"?: string;
  }, options?: { headers?: { "X-Stytch-Member-Session"?: string; "X-Stytch-Member-SessionJWT"?: string } }) => Promise<ApiSsoV1SsoExternalUpdateConnectionResponse>;

  /**
   * Create a new TOTP instance for a user. The user can use the authenticator application of their choice to scan the QR code or enter the secret.
   */
  apiTotpV1Create: (input: {
    /** The `user_id` of an active user the TOTP registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The expiration for the TOTP instance. If the newly created TOTP is not authenticated within this time frame the TOTP will be unusable. Defaults to 1440 (1 day) with a minimum of 5 and a maximum of 1440. */
    expiration_minutes?: number;
  }) => Promise<ApiTotpV1CreateResponse>;

  /**
   * Authenticate a TOTP code entered by a user.
   */
  apiTotpV1Authenticate: (input: {
    /** The `user_id` of an active user the TOTP registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The TOTP code to authenticate. The TOTP code should consist of 6 digits. */
    totp_code: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiTotpV1AuthenticateResponse>;

  /**
   * Retrieve the recovery codes for a TOTP instance tied to a User.
   */
  apiTotpV1RecoveryCodes: (input: {
    /** The `user_id` of an active user the TOTP registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
  }) => Promise<ApiTotpV1RecoveryCodesResponse>;

  /**
   * Authenticate a recovery code for a TOTP instance.
   */
  apiTotpV1Recover: (input: {
    /** The `user_id` of an active user the TOTP registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The recovery code to authenticate. */
    recovery_code: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiTotpV1RecoverResponse>;

  /**
   * Initiate the process of creating a new Passkey or WebAuthn registration.   To optimize for Passkeys, set the `return_passkey_credential_options` field to `true`.  After calling this endpoint, the browser will need to call [navigator.credentials.create()](https://www.w3.org/TR/webauthn-2/#sctn-createCredential) with the data from [public_key_credential_creation_options](https://w3c.github.io/webauthn/#dictionary-makecredentialoptions) passed to the [navigator.credentials.create()](https://www.w3.org/TR/webauthn-2/#sctn-createCredential) request via the public key argument.  When using built-in browser methods like `navigator.credentials.create()`, set the `use_base64_url_encoding` option to `true`.  See our [WebAuthn setup guide](https://stytch.com/docs/guides/webauthn/api) for additional usage instructions and example code.
   */
  apiWebauthnV1RegisterStart: (input: {
    /** The `user_id` of an active user the Passkey or WebAuthn registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The domain for Passkeys or WebAuthn. Defaults to `window.location.hostname`. */
    domain: string;
    /** The user agent of the client. */
    user_agent?: string;
    /** The requested authenticator type of the Passkey or WebAuthn device. The two valid values are platform and cross-platform. If no value passed, we assume both values are allowed. */
    authenticator_type?: string;
    /** If true, the `public_key_credential_creation_options` returned will be optimized for Passkeys with `residentKey` set to `"required"` and `userVerification` set to `"preferred"`.        */
    return_passkey_credential_options?: boolean;
    override_id?: string;
    override_name?: string;
    override_display_name?: string;
    /** If true, values in the `public_key_credential_creation_options` will be base64 URL encoded. Set this option to true when using built-in browser methods like `navigator.credentials.create` and `navigator.credentials.get`. */
    use_base64_url_encoding?: boolean;
  }) => Promise<ApiWebauthnV1RegisterStartResponse>;

  /**
   * Complete the creation of a WebAuthn registration by passing the response from the [navigator.credentials.create()](https://www.w3.org/TR/webauthn-2/#sctn-createCredential) request to this endpoint as the `public_key_credential` parameter.   See our [WebAuthn setup guide](https://stytch.com/docs/guides/webauthn/api) for additional usage instructions and example code.
   */
  apiWebauthnV1Register: (input: {
    /** The `user_id` of an active user the Passkey or WebAuthn registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id: string;
    /** The response of the [navigator.credentials.create()](https://www.w3.org/TR/webauthn-2/#sctn-createCredential). */
    public_key_credential: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiWebauthnV1RegisterResponse>;

  /**
   * Initiate the authentication of a Passkey or WebAuthn registration.   To optimize for Passkeys, set the `return_passkey_credential_options` field to `true`.  After calling this endpoint, the browser will need to call [navigator.credentials.get()](https://www.w3.org/TR/webauthn-2/#sctn-getAssertion) with the data from `public_key_credential_request_options` passed to the [navigator.credentials.get()](https://www.w3.org/TR/webauthn-2/#sctn-getAssertion) request via the public key argument.  When using built-in browser methods like `navigator.credentials.get()`, set the `use_base64_url_encoding` option to `true`.  See our [WebAuthn setup guide](https://stytch.com/docs/guides/webauthn/api) for additional usage instructions and example code.
   */
  apiWebauthnV1AuthenticateStart: (input: {
    /** The domain for Passkeys or WebAuthn. Defaults to `window.location.hostname`. */
    domain: string;
    /** The `user_id` of an active user the Passkey or WebAuthn registration should be tied to. You may use an `external_id` here if one is set for the user. */
    user_id?: string;
    /** If true, the `public_key_credential_creation_options` returned will be optimized for Passkeys with `userVerification` set to `"preferred"`.        */
    return_passkey_credential_options?: boolean;
    /** If true, values in the `public_key_credential_creation_options` will be base64 URL encoded. Set this option to true when using built-in browser methods like `navigator.credentials.create` and `navigator.credentials.get`. */
    use_base64_url_encoding?: boolean;
  }) => Promise<ApiWebauthnV1AuthenticateStartResponse>;

  /**
   * Complete the authentication of a Passkey or WebAuthn registration by passing the response from the [navigator.credentials.get()](https://www.w3.org/TR/webauthn-2/#sctn-getAssertion) request to the authenticate endpoint.   See our [WebAuthn setup guide](https://stytch.com/docs/guides/webauthn/api) for additional usage instructions and example code.
   */
  apiWebauthnV1Authenticate: (input: {
    /** The response of the [navigator.credentials.create()](https://www.w3.org/TR/webauthn-2/#sctn-createCredential). */
    public_key_credential: string;
    /** The `session_token` associated with a User's existing Session. */
    session_token?: string;
    /** Set the session lifetime to be this many minutes from now. This will start a new session if one doesn't already exist,   returning both an opaque `session_token` and `session_jwt` for this session. Remember that the `session_jwt` will have a fixed lifetime of   five minutes regardless of the underlying session duration, and will need to be refreshed over time.    This value must be a minimum of 5 and a maximum of 527040 minutes (366 days).    If a `session_token` or `session_jwt` is provided then a successful authentication will continue to extend the session this many minutes.    If the `session_duration_minutes` parameter is not specified, a Stytch session will not be created. */
    session_duration_minutes?: number;
    /** The `session_jwt` associated with a User's existing Session. */
    session_jwt?: string;
    /** Add a custom claims map to the Session being authenticated. Claims are only created if a Session is initialized by providing a value in `session_duration_minutes`. Claims will be included on the Session object and in the JWT. To update a key in an existing Session, supply a new value. To delete a key, supply a null value.    Custom claims made with reserved claims ("iss", "sub", "aud", "exp", "nbf", "iat", "jti") will be ignored. Total custom claims size cannot exceed four kilobytes. */
    session_custom_claims?: { [key: string]: unknown };
    /** If the `telemetry_id` is passed, as part of this request, Stytch will call the [Fingerprint Lookup API](https://stytch.com/docs/fraud/api/fingerprint-lookup) and store the associated fingerprints and IPGEO information for the User. Your workspace must be enabled for Device Fingerprinting to use this feature. */
    telemetry_id?: string;
  }) => Promise<ApiWebauthnV1AuthenticateResponse>;

  /**
   * Updates a Passkey or WebAuthn registration.
   */
  apiWebauthnV1Update: (input: {
    /** The `name` of the WebAuthn registration or Passkey. */
    name: string;
    /** Globally unique UUID that identifies a Passkey or WebAuthn registration in the Stytch API. The `webauthn_registration_id` is used when you need to operate on a specific User's WebAuthn registration. */
    webauthn_registration_id: string;
  }) => Promise<ApiWebauthnV1UpdateResponse>;

  /**
   * List the public key credentials of the WebAuthn Registrations or Passkeys registered to a specific User.
   */
  apiWebauthnV1ListCredentials: (input: {
    /** The `user_id` of an active user the Passkey or WebAuthn registration should be tied to. */
    user_id: string;
    /** The domain for Passkeys or WebAuthn. Defaults to `window.location.hostname`. */
    domain: string;
  }) => Promise<ApiWebauthnV1ListCredentialsResponse>;
};

export * from "./schemas.js";
