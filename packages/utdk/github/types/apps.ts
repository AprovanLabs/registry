import type { AppPermissions, Authorization, HookDelivery, HookDeliveryItem, Installation, InstallationToken, Integration, IntegrationInstallationRequest, MarketplaceListingPlan, MarketplacePurchase, Repository, UserMarketplacePurchase, WebhookConfig, WebhookConfigContentType, WebhookConfigInsecureSsl, WebhookConfigSecret, WebhookConfigUrl } from "./schemas.js";

export type AppsOperations = {
  /**
   * Returns the GitHub App associated with the authentication credentials used. To see how many app installations are associated with this GitHub App, see the `installations_count` in the response. For more details about your app's installations, see the "[List installations for the authenticated app](https://docs.github.com/rest/apps/apps#list-installations-for-the-authenticated-app)" endpoint.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#get-the-authenticated-app
   */
  getAuthenticated: () => Promise<Integration>;

  /**
   * Use this endpoint to complete the handshake necessary when implementing the [GitHub App Manifest flow](https://docs.github.com/apps/building-github-apps/creating-github-apps-from-a-manifest/). When you create a GitHub App with the manifest flow, you receive a temporary `code` used to retrieve the GitHub App's `id`, `pem` (private key), and `webhook_secret`.
   * @see https://docs.github.com/rest/apps/apps#create-a-github-app-from-a-manifest
   */
  createFromManifest: (input: {
    code: string;
  }) => Promise<Integration & { client_id: string; client_secret: string; webhook_secret: string | null; pem: string; [key: string]: unknown }>;

  /**
   * Returns the webhook configuration for a GitHub App. For more information about configuring a webhook for your app, see "[Creating a GitHub App](/developers/apps/creating-a-github-app)."  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/webhooks#get-a-webhook-configuration-for-an-app
   */
  getWebhookConfigForApp: () => Promise<WebhookConfig>;

  /**
   * Updates the webhook configuration for a GitHub App. For more information about configuring a webhook for your app, see "[Creating a GitHub App](/developers/apps/creating-a-github-app)."  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/webhooks#update-a-webhook-configuration-for-an-app
   */
  updateWebhookConfigForApp: (input: {
    url?: WebhookConfigUrl;
    content_type?: WebhookConfigContentType;
    secret?: WebhookConfigSecret;
    insecure_ssl?: WebhookConfigInsecureSsl;
  }) => Promise<WebhookConfig>;

  /**
   * Returns a list of webhook deliveries for the webhook configured for a GitHub App.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/webhooks#list-deliveries-for-an-app-webhook
   */
  listWebhookDeliveries: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** Used for pagination: the starting delivery from which the page of deliveries is fetched. Refer to the `link` header for the next and previous page cursors. */
    cursor?: string;
    /** Returns webhook deliveries filtered by delivery outcome classification based on `status_code` range. A `status` of `success` returns deliveries with a `status_code` in the 200-399 range (inclusive). A `status` of `failure` returns deliveries with a `status_code` in the 400-599 range (inclusive). */
    status?: "success" | "failure";
  }) => Promise<(HookDeliveryItem)[]>;

  /**
   * Returns a delivery for the webhook configured for a GitHub App.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/webhooks#get-a-delivery-for-an-app-webhook
   */
  getWebhookDelivery: (input: {
    delivery_id: number;
  }) => Promise<HookDelivery>;

  /**
   * Redeliver a delivery for the webhook configured for a GitHub App.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/webhooks#redeliver-a-delivery-for-an-app-webhook
   */
  redeliverWebhookDelivery: (input: {
    delivery_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Lists all the pending installation requests for the authenticated GitHub App.
   * @see https://docs.github.com/rest/apps/apps#list-installation-requests-for-the-authenticated-app
   */
  listInstallationRequestsForAuthenticatedApp: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(IntegrationInstallationRequest)[]>;

  /**
   * The permissions the installation has are included under the `permissions` key.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#list-installations-for-the-authenticated-app
   */
  listInstallations: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
    /** Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. */
    since?: string;
    outdated?: string;
  }) => Promise<(Installation)[]>;

  /**
   * Enables an authenticated GitHub App to find an installation's information using the installation id.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#get-an-installation-for-the-authenticated-app
   */
  getInstallation: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
  }) => Promise<Installation>;

  /**
   * Uninstalls a GitHub App on a user, organization, or enterprise account. If you prefer to temporarily suspend an app's access to your account's resources, then we recommend the "[Suspend an app installation](https://docs.github.com/rest/apps/apps#suspend-an-app-installation)" endpoint.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#delete-an-installation-for-the-authenticated-app
   */
  deleteInstallation: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
  }) => Promise<undefined>;

  /**
   * Creates an installation access token that enables a GitHub App to make authenticated API requests for the app's installation on an organization or individual account. Installation tokens expire one hour from the time you create them. Using an expired token produces a status code of `401 - Unauthorized`, and requires creating a new installation token. By default the installation token has access to all repositories that the installation can access.  > [!NOTE] > Starting April 27, 2026, GitHub began a staged rollout of a stateless format (`ghs_APPID_JWT`) to all newly minted GitHub App installation tokens, making them more performant and improving the reliability of our API surface. If your application expects or relies on installation tokens being exactly 40 characters long, it may not handle this new token format correctly. You can now validate your apps and workflows using a temporary request header that lets you enable the token format on demand. For more information about the temporary header, see [the GitHub blog](https://github.blog/changelog/2026-05-15-github-app-installation-tokens-per-request-override-header).  Optionally, you can use the `repositories` or `repository_ids` body parameters to specify individual repositories that the installation access token can access. If you don't use `repositories` or `repository_ids` to grant access to specific repositories, the installation access token will have access to all repositories that the installation was granted access to. The installation access token cannot be granted access to repositories that the installation was not granted access to. Up to 500 repositories can be listed in this manner.  Optionally, use the `permissions` body parameter to specify the permissions that the installation access token should have. If `permissions` is not specified, the installation access token will have all of the permissions that were granted to the app. The installation access token cannot be granted permissions that the app was not granted.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#create-an-installation-access-token-for-an-app
   */
  createInstallationAccessToken: (input: {
    /** List of repository names that the token should have access to */
    repositories?: (string)[];
    /** List of repository IDs that the token should have access to */
    repository_ids?: (number)[];
    permissions?: AppPermissions;
    /** The unique identifier of the installation. */
    installation_id: number;
  }) => Promise<InstallationToken>;

  /**
   * Suspends a GitHub App on a user, organization, or enterprise account, which blocks the app from accessing the account's resources. When a GitHub App is suspended, the app's access to the GitHub API or webhook events is blocked for that account.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#suspend-an-app-installation
   */
  suspendInstallation: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
  }) => Promise<undefined>;

  /**
   * Removes a GitHub App installation suspension.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#unsuspend-an-app-installation
   */
  unsuspendInstallation: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
  }) => Promise<undefined>;

  /**
   * OAuth and GitHub application owners can revoke a grant for their application and a specific user. You must provide a valid OAuth `access_token` as an input parameter and the grant for the token's owner will be deleted. Deleting an application's grant will also delete all OAuth tokens associated with the application for the user. Once deleted, the application will have no access to the user's account and will no longer be listed on [the application authorizations settings screen within GitHub](https://github.com/settings/applications#authorized).
   * @see https://docs.github.com/rest/apps/oauth-applications#delete-an-app-authorization
   */
  deleteAuthorization: (input: {
    /** The OAuth access token used to authenticate to the GitHub API. */
    access_token: string;
    /** The client ID of the GitHub app. */
    client_id: string;
  }) => Promise<undefined>;

  /**
   * OAuth applications and GitHub applications with OAuth authorizations can use this API method for checking OAuth token validity without exceeding the normal rate limits for failed login attempts. Authentication works differently with this particular endpoint. Invalid tokens will return `404 NOT FOUND`.
   * @see https://docs.github.com/rest/apps/oauth-applications#check-a-token
   */
  checkToken: (input: {
    /** The access_token of the OAuth or GitHub application. */
    access_token: string;
    /** The client ID of the GitHub app. */
    client_id: string;
  }) => Promise<Authorization>;

  /**
   * OAuth applications and GitHub applications with OAuth authorizations can use this API method to reset a valid OAuth token without end-user involvement. Applications must save the "token" property in the response because changes take effect immediately. Invalid tokens will return `404 NOT FOUND`.
   * @see https://docs.github.com/rest/apps/oauth-applications#reset-a-token
   */
  resetToken: (input: {
    /** The access_token of the OAuth or GitHub application. */
    access_token: string;
    /** The client ID of the GitHub app. */
    client_id: string;
  }) => Promise<Authorization>;

  /**
   * OAuth  or GitHub application owners can revoke a single token for an OAuth application or a GitHub application with an OAuth authorization.
   * @see https://docs.github.com/rest/apps/oauth-applications#delete-an-app-token
   */
  deleteToken: (input: {
    /** The OAuth access token used to authenticate to the GitHub API. */
    access_token: string;
    /** The client ID of the GitHub app. */
    client_id: string;
  }) => Promise<undefined>;

  /**
   * Use a non-scoped user access token to create a repository-scoped and/or permission-scoped user access token. You can specify which repositories the token can access and which permissions are granted to the token.  Invalid tokens will return `404 NOT FOUND`.
   * @see https://docs.github.com/rest/apps/apps#create-a-scoped-access-token
   */
  scopeToken: (input: {
    /** The access token used to authenticate to the GitHub API. */
    access_token: string;
    /** The name of the user or organization to scope the user access token to. **Required** unless `target_id` is specified. */
    target?: string;
    /** The ID of the user or organization to scope the user access token to. **Required** unless `target` is specified. */
    target_id?: number;
    /** The list of repository names to scope the user access token to. `repositories` may not be specified if `repository_ids` is specified. */
    repositories?: (string)[];
    /** The list of repository IDs to scope the user access token to. `repository_ids` may not be specified if `repositories` is specified. */
    repository_ids?: (number)[];
    permissions?: AppPermissions;
    /** The client ID of the GitHub app. */
    client_id: string;
  }) => Promise<Authorization>;

  /**
   * > [!NOTE] > The `:app_slug` is just the URL-friendly name of your GitHub App. You can find this on the settings page for your GitHub App (e.g., `https://github.com/settings/apps/:app_slug`).
   * @see https://docs.github.com/rest/apps/apps#get-an-app
   */
  getBySlug: (input: {
    app_slug: string;
  }) => Promise<Integration>;

  /**
   * List repositories that an app installation can access.
   * @see https://docs.github.com/rest/apps/installations#list-repositories-accessible-to-the-app-installation
   */
  listReposAccessibleToInstallation: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; repositories: (Repository & { custom_properties?: { [key: string]: unknown } })[]; repository_selection?: string }>;

  /**
   * Revokes the installation token you're using to authenticate as an installation and access this endpoint.  Once an installation token is revoked, the token is invalidated and cannot be used. Other endpoints that require the revoked installation token must have a new installation token to work. You can create a new token using the "[Create an installation access token for an app](https://docs.github.com/rest/apps/apps#create-an-installation-access-token-for-an-app)" endpoint.
   * @see https://docs.github.com/rest/apps/installations#revoke-an-installation-access-token
   */
  revokeInstallationAccessToken: () => Promise<undefined>;

  /**
   * Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#get-a-subscription-plan-for-an-account
   */
  getSubscriptionPlanForAccount: (input: {
    /** account_id parameter */
    account_id: number;
  }) => Promise<MarketplacePurchase>;

  /**
   * Lists all plans that are part of your GitHub Marketplace listing.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#list-plans
   */
  listPlans: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MarketplaceListingPlan)[]>;

  /**
   * Returns user and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#list-accounts-for-a-plan
   */
  listAccountsForPlan: (input: {
    /** The unique identifier of the plan. */
    plan_id: number;
    /** The property to sort the results by. */
    sort?: "created" | "updated";
    /** To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter. */
    direction?: "asc" | "desc";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MarketplacePurchase)[]>;

  /**
   * Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#get-a-subscription-plan-for-an-account-stubbed
   */
  getSubscriptionPlanForAccountStubbed: (input: {
    /** account_id parameter */
    account_id: number;
  }) => Promise<MarketplacePurchase>;

  /**
   * Lists all plans that are part of your GitHub Marketplace listing.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#list-plans-stubbed
   */
  listPlansStubbed: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MarketplaceListingPlan)[]>;

  /**
   * Returns repository and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change.  GitHub Apps must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint. OAuth apps must use [basic authentication](https://docs.github.com/rest/authentication/authenticating-to-the-rest-api#using-basic-authentication) with their client ID and client secret to access this endpoint.
   * @see https://docs.github.com/rest/apps/marketplace#list-accounts-for-a-plan-stubbed
   */
  listAccountsForPlanStubbed: (input: {
    /** The unique identifier of the plan. */
    plan_id: number;
    /** The property to sort the results by. */
    sort?: "created" | "updated";
    /** To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter. */
    direction?: "asc" | "desc";
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(MarketplacePurchase)[]>;

  /**
   * Enables an authenticated GitHub App to find the organization's installation information.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#get-an-organization-installation-for-the-authenticated-app
   */
  getOrgInstallation: (input: {
    /** The organization name. The name is not case sensitive. */
    org: string;
  }) => Promise<Installation>;

  /**
   * Enables an authenticated GitHub App to find the repository's installation information. The installation's account type will be either an organization or a user account, depending which account the repository belongs to.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#get-a-repository-installation-for-the-authenticated-app
   */
  getRepoInstallation: (input: {
    /** The account owner of the repository. The name is not case sensitive. */
    owner: string;
    /** The name of the repository without the `.git` extension. The name is not case sensitive. */
    repo: string;
  }) => Promise<Installation>;

  /**
   * Lists installations of your GitHub App that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access.  The authenticated user has explicit permission to access repositories they own, repositories where they are a collaborator, and repositories that they can access through an organization membership.  You can find the permissions for the installation under the `permissions` key.
   * @see https://docs.github.com/rest/apps/installations#list-app-installations-accessible-to-the-user-access-token
   */
  listInstallationsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; installations: (Installation)[] }>;

  /**
   * List repositories that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access for an installation.  The authenticated user has explicit permission to access repositories they own, repositories where they are a collaborator, and repositories that they can access through an organization membership.  The access the user has to each repository is included in the hash under the `permissions` key.
   * @see https://docs.github.com/rest/apps/installations#list-repositories-accessible-to-the-user-access-token
   */
  listInstallationReposForAuthenticatedUser: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<{ total_count: number; repository_selection?: string; repositories: (Repository & { custom_properties?: { [key: string]: unknown } })[] }>;

  /**
   * Add a single repository to an installation. The authenticated user must have admin access to the repository.  This endpoint only works for PATs (classic) with the `repo` scope.
   * @see https://docs.github.com/rest/apps/installations#add-a-repository-to-an-app-installation
   */
  addRepoToInstallationForAuthenticatedUser: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Remove a single repository from an installation. The authenticated user must have admin access to the repository. The installation must have the `repository_selection` of `selected`.  This endpoint only works for PATs (classic) with the `repo` scope.
   * @see https://docs.github.com/rest/apps/installations#remove-a-repository-from-an-app-installation
   */
  removeRepoFromInstallationForAuthenticatedUser: (input: {
    /** The unique identifier of the installation. */
    installation_id: number;
    /** The unique identifier of the repository. */
    repository_id: number;
  }) => Promise<undefined>;

  /**
   * Lists the active subscriptions for the authenticated user.
   * @see https://docs.github.com/rest/apps/marketplace#list-subscriptions-for-the-authenticated-user
   */
  listSubscriptionsForAuthenticatedUser: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(UserMarketplacePurchase)[]>;

  /**
   * Lists the active subscriptions for the authenticated user.
   * @see https://docs.github.com/rest/apps/marketplace#list-subscriptions-for-the-authenticated-user-stubbed
   */
  listSubscriptionsForAuthenticatedUserStubbed: (input: {
    /** The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    per_page?: number;
    /** The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)." */
    page?: number;
  }) => Promise<(UserMarketplacePurchase)[]>;

  /**
   * Enables an authenticated GitHub App to find the user’s installation information.  You must use a [JWT](https://docs.github.com/apps/building-github-apps/authenticating-with-github-apps/#authenticating-as-a-github-app) to access this endpoint.
   * @see https://docs.github.com/rest/apps/apps#get-a-user-installation-for-the-authenticated-app
   */
  getUserInstallation: (input: {
    /** The handle for the GitHub user account. */
    username: string;
  }) => Promise<Installation>;
};
