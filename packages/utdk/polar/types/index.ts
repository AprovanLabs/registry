import type { AddressInput, AggregationFunction, AttachedCustomFieldCreate, Benefit, BenefitCreate, BenefitCustomUpdate, BenefitDiscordUpdate, BenefitDownloadablesUpdate, BenefitFeatureFlagUpdate, BenefitGitHubRepositoryUpdate, BenefitLicenseKeysUpdate, BenefitMeterCreditUpdate, BenefitSlackSharedChannelUpdate, BenefitSortProperty, BenefitType, Checkout, CheckoutLink, CheckoutLinkCreate, CheckoutLinkSortProperty, CheckoutSortProperty, CheckoutStatus, CountAggregation, CustomerCancellationReason, Discount, DiscountCreate, DiscountDuration, DiscountSortProperty, DiscountType, Event, EventCreateCustomer, EventCreateExternalCustomer, EventNamesSortProperty, EventSortProperty, EventSource, EventsIngestResponse, ExistingProductPrice, Filter, LicenseKeyActivationCreated, LicenseKeyActivationRead, LicenseKeyRead, LicenseKeyStatus, LicenseKeyWithActivations, ListResourceBenefit, ListResourceBenefitDownloadableFile, ListResourceBenefitGrant, ListResourceCheckout, ListResourceCheckoutLink, ListResourceDiscount, ListResourceEvent, ListResourceEventName, ListResourceLicenseKeyRead, ListResourceMeter, ListResourceOrder, ListResourceOrganization, ListResourcePayment, ListResourceProduct, ListResourceRefund, ListResourceSubscription, ListResourceWebhookDelivery, ListResourceWebhookEndpoint, ListResourceWithCursorPaginationEvent, MetadataQuery, Meter, MeterQuantities, MeterSortProperty, MeterUnit, Order, OrderInvoice, OrderReceipt, OrderSortProperty, OrderStatus, Organization, OrganizationCompanyLegalEntitySchema, OrganizationCustomerEmailSettings, OrganizationCustomerPortalSettings, OrganizationDetails, OrganizationDisputeSettingsUpdate, OrganizationFeatureSettingsUpdate, OrganizationIndividualLegalEntitySchema, OrganizationSocialLink, OrganizationSortProperty, OrganizationSubscriptionSettings, Payment, PaymentSortProperty, PaymentStatus, PresentmentCurrency, Product, ProductBillingType, ProductCreate, ProductPriceCustomCreate, ProductPriceFixedCreate, ProductPriceMeteredTiersCreate, ProductPriceMeteredUnitCreate, ProductPriceSeatBasedCreate, ProductPriceUnitBasedCreate, ProductSortProperty, ProductVisibility, PropertyAggregation, RecurringInterval, Refund, RefundSortProperty, RotatedLicenseKey, Subscription, SubscriptionCreateCustomer, SubscriptionCreateExternalCustomer, SubscriptionSortProperty, SubscriptionStatus, SubscriptionUpdate, TaxBehaviorOption, TimeInterval, TrialInterval, UniqueAggregation, ValidatedLicenseKey, WebhookEndpoint, WebhookEventType } from "./schemas.js";

export type PolarClient = {
  /**
   * List events.  **Scopes**: `events:read` `events:write`
   */
  listEvents: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Query to filter events. */
    query?: string | null;
    /** Filter events following filter clauses. JSON string following the same schema a meter filter clause.  */
    filter?: string | null;
    /** Filter events after this timestamp. */
    start_timestamp?: string | null;
    /** Filter events before this timestamp. */
    end_timestamp?: string | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by external customer ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by a meter filter clause. */
    meter_id?: string | null;
    /** Filter by event name. */
    name?: string | (string)[] | null;
    /** Filter by event source. */
    source?: EventSource | (EventSource)[] | null;
    /** When combined with depth, use this event as the anchor instead of root events. */
    parent_id?: string | null;
    /** Fetch descendants up to this depth. When set: 0=root events only, 1=roots+children, etc. Max 5. When not set, returns all events. */
    depth?: number | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (EventSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceEvent | ListResourceWithCursorPaginationEvent>;

  /**
   * List event names.  **Scopes**: `events:read` `events:write`
   */
  listEventNames: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by external customer ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by event source. */
    source?: EventSource | (EventSource)[] | null;
    /** Query to filter event names. */
    query?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (EventNamesSortProperty)[] | null;
  }) => Promise<ListResourceEventName>;

  /**
   * Get an event by ID.  **Scopes**: `events:read` `events:write`
   */
  getEvent: (input: {
    /** The event ID. */
    id: string;
  }) => Promise<Event>;

  /**
   * Ingest batch of events.  **Scopes**: `events:write`
   */
  ingestEvents: (input: {
    /** List of events to ingest. */
    events: (EventCreateCustomer | EventCreateExternalCustomer)[];
  }) => Promise<EventsIngestResponse>;

  /**
   * List checkout sessions.  **Scopes**: `checkouts:read` `checkouts:write`
   */
  listCheckoutSessions: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by product ID. */
    product_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by customer external ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by checkout session status. */
    status?: CheckoutStatus | (CheckoutStatus)[] | null;
    /** Filter by customer email. */
    query?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (CheckoutSortProperty)[] | null;
  }) => Promise<ListResourceCheckout>;

  /**
   * Create a checkout session.  **Scopes**: `checkouts:write`
   */
  createCheckoutSession: (input: {
    /** The interval unit for the trial period. */
    trial_interval?: TrialInterval | null;
    /** The number of interval units for the trial period. */
    trial_interval_count?: number | null;
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** Key-value object storing custom field values. */
    custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
    /** ID of the discount to apply to the checkout. */
    discount_id?: string | null;
    /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
    allow_discount_codes?: boolean;
    /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
    require_billing_address?: boolean;
    amount?: number | null;
    /** Predefined number of seats (works with seat-based pricing only) */
    seats?: number | null;
    /** Minimum number of seats (works with seat-based pricing only) */
    min_seats?: number | null;
    /** Maximum number of seats (works with seat-based pricing only) */
    max_seats?: number | null;
    /** Predefined number of units (works with unit-based pricing only) */
    units?: number | null;
    /** Minimum number of units (works with unit-based pricing only) */
    min_units?: number | null;
    /** Maximum number of units (works with unit-based pricing only) */
    max_units?: number | null;
    /** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
    allow_trial?: boolean;
    /** ID of an existing customer in the organization. The customer data will be pre-filled in the checkout form. The resulting order will be linked to this customer. */
    customer_id?: string | null;
    /** Whether the customer is a business or an individual. If `true`, the customer will be required to fill their full billing address and billing name. */
    is_business_customer?: boolean;
    /** ID of the customer in your system. If a matching customer exists on Polar, the resulting order will be linked to this customer. Otherwise, a new customer will be created with this external ID set. */
    external_customer_id?: string | null;
    customer_name?: string | null;
    customer_email?: string | null;
    customer_ip_address?: string | null;
    customer_billing_name?: string | null;
    customer_billing_address?: AddressInput | null;
    customer_tax_id?: string | null;
    /** Key-value object allowing you to store additional information that'll be copied to the created customer.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    customer_metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** ID of a subscription to upgrade. It must be on a free pricing. If checkout is successful, metadata set on this checkout will be copied to the subscription, and existing keys will be overwritten. */
    subscription_id?: string | null;
    /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
    success_url?: string | null;
    /** When set, a back button will be shown in the checkout to return to this URL. */
    return_url?: string | null;
    /** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
    embed_origin?: string | null;
    locale?: string | null;
    currency?: PresentmentCurrency | null;
    /** List of product IDs available to select at that checkout. The first one will be selected by default. */
    products: (string)[];
    /** Optional mapping of product IDs to a list of ad-hoc prices to create for that product. If not set, catalog prices of the product will be used. */
    prices?: { [key: string]: (ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[] | undefined } | null;
  }) => Promise<Checkout>;

  /**
   * Get a checkout session by ID.  **Scopes**: `checkouts:read` `checkouts:write`
   */
  getCheckoutSession: (input: {
    /** The checkout session ID. */
    id: string;
  }) => Promise<Checkout>;

  /**
   * Update a checkout session.  **Scopes**: `checkouts:write`
   */
  updateCheckoutSession: (input: {
    /** Key-value object storing custom field values. */
    custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
    /** ID of the product to checkout. Must be present in the checkout's product list. */
    product_id?: string | null;
    amount?: number | null;
    /** Number of seats for seat-based pricing. */
    seats?: number | null;
    /** Number of units for unit-based pricing. */
    units?: number | null;
    is_business_customer?: boolean | null;
    customer_name?: string | null;
    customer_email?: string | null;
    customer_billing_name?: string | null;
    customer_billing_address?: AddressInput | null;
    customer_tax_id?: string | null;
    locale?: string | null;
    /** The interval unit for the trial period. */
    trial_interval?: TrialInterval | null;
    /** The number of interval units for the trial period. */
    trial_interval_count?: number | null;
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    currency?: PresentmentCurrency | null;
    /** ID of the discount to apply to the checkout. */
    discount_id?: string | null;
    /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
    allow_discount_codes?: boolean | null;
    /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. If you preset the billing address, this setting will be automatically set to `true`. */
    require_billing_address?: boolean | null;
    /** Whether to enable the trial period for the checkout session. If `false`, the trial period will be disabled, even if the selected product has a trial configured. */
    allow_trial?: boolean | null;
    customer_ip_address?: string | null;
    /** Key-value object allowing you to store additional information that'll be copied to the created customer.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    customer_metadata?: { [key: string]: string | number | number | boolean | undefined } | null;
    /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
    success_url?: string | null;
    /** When set, a back button will be shown in the checkout to return to this URL. */
    return_url?: string | null;
    /** If you plan to embed the checkout session, set this to the Origin of the embedding page. It'll allow the Polar iframe to communicate with the parent page. */
    embed_origin?: string | null;
    /** ID of the product price to checkout. Must correspond to a price present in the checkout's product list. */
    product_price_id?: string | null;
    /** The checkout session ID. */
    id: string;
  }) => Promise<Checkout>;

  /**
   * List subscriptions.  **Scopes**: `subscriptions:read` `subscriptions:write`
   */
  listSubscriptions: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by product ID. */
    product_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by customer external ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by discount ID. */
    discount_id?: string | (string)[] | null;
    /** Filter by active or inactive subscription. */
    active?: boolean | null;
    /** Filter by subscription status. */
    status?: SubscriptionStatus | (SubscriptionStatus)[] | null;
    /** Filter by subscriptions that are set to cancel at period end. */
    cancel_at_period_end?: boolean | null;
    /** Filter by customer cancellation reason. */
    customer_cancellation_reason?: CustomerCancellationReason | (CustomerCancellationReason)[] | null;
    /** Filter by cancellation date (after or equal to). */
    canceled_at_after?: string | null;
    /** Filter by cancellation date (before or equal to). */
    canceled_at_before?: string | null;
    /** Only include subscriptions started after this date. */
    started_after?: string | null;
    /** Only include subscriptions started before this date. */
    started_before?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (SubscriptionSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceSubscription>;

  /**
   * Create a subscription programmatically.  This endpoint only allows to create subscription on free products. For paid products, use the checkout flow.  No initial order will be created and no confirmation email will be sent.  **Scopes**: `subscriptions:write`
   */
  createSubscription: (input: {
    body: SubscriptionCreateCustomer | SubscriptionCreateExternalCustomer;
  }) => Promise<Subscription>;

  /**
   * Get a subscription by ID.  **Scopes**: `subscriptions:read` `subscriptions:write`
   */
  getSubscription: (input: {
    /** The subscription ID. */
    id: string;
  }) => Promise<Subscription>;

  /**
   * Update a subscription.  **Scopes**: `subscriptions:write`
   */
  updateSubscription: (input: {
    body: SubscriptionUpdate;
    /** The subscription ID. */
    id: string;
  }) => Promise<Subscription>;

  /**
   * Revoke a subscription, i.e cancel immediately.  **Scopes**: `subscriptions:write`
   */
  revokeSubscription: (input: {
    /** The subscription ID. */
    id: string;
  }) => Promise<Subscription>;

  /**
   * List products.  **Scopes**: `products:read` `products:write`
   */
  listProducts: (input: {
    /** Filter by product ID. */
    id?: string | (string)[] | null;
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by product name. */
    query?: string | null;
    /** Filter on archived products. */
    is_archived?: boolean | null;
    /** Filter on recurring products. If `true`, only subscriptions tiers are returned. If `false`, only one-time purchase products are returned.  */
    is_recurring?: boolean | null;
    /** Filter products granting specific benefit. */
    benefit_id?: string | (string)[] | null;
    /** Filter by visibility. */
    visibility?: (ProductVisibility)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (ProductSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceProduct>;

  /**
   * Create a product.  **Scopes**: `products:write`
   */
  createProduct: (input: {
    body: ProductCreate;
  }) => Promise<Product>;

  /**
   * Get a product by ID.  **Scopes**: `products:read` `products:write`
   */
  getProduct: (input: {
    /** The product ID. */
    id: string;
  }) => Promise<Product>;

  /**
   * Update a product.  **Scopes**: `products:write`
   */
  updateProduct: (input: {
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** The interval unit for the trial period. */
    trial_interval?: TrialInterval | null;
    /** The number of interval units for the trial period. */
    trial_interval_count?: number | null;
    name?: string | null;
    /** The description of the product. */
    description?: string | null;
    /** Whether the product is archived. If `true`, the product won't be available for purchase anymore. Existing customers will still have access to their benefits, and subscriptions will continue normally. */
    is_archived?: boolean | null;
    /** The visibility of the product. */
    visibility?: ProductVisibility | null;
    /** List of available prices for this product. If you want to keep existing prices, include them in the list as an `ExistingProductPrice` object. */
    prices?: (ExistingProductPrice | ProductPriceFixedCreate | ProductPriceCustomCreate | ProductPriceSeatBasedCreate | ProductPriceUnitBasedCreate | ProductPriceMeteredUnitCreate | ProductPriceMeteredTiersCreate)[] | null;
    /** List of file IDs. Each one must be on the same organization as the product, of type `product_media` and correctly uploaded. */
    medias?: (string)[] | null;
    attached_custom_fields?: (AttachedCustomFieldCreate)[] | null;
    /** The recurring interval of the product. If `None`, the product is a one-time purchase. **Can only be set on legacy recurring products. Once set, it can't be changed.** */
    recurring_interval?: RecurringInterval | null;
    /** Number of interval units of the subscription. If this is set to 1 the charge will happen every interval (e.g. every month), if set to 2 it will be every other month, and so on. Once set, it can't be changed.** */
    recurring_interval_count?: number | null;
    /** The product ID. */
    id: string;
  }) => Promise<Product>;

  /**
   * Delete a product.  Only products without orders, subscriptions, trials or discounts can be deleted. Products that are in use can only be archived.  **Scopes**: `products:write`
   */
  deleteProduct: (input: {
    /** The product ID. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Update benefits granted by a product.  **Scopes**: `products:write`
   */
  updateProductBenefits: (input: {
    /** List of benefit IDs. Each one must be on the same organization as the product. */
    benefits: (string)[];
    /** The product ID. */
    id: string;
  }) => Promise<Product>;

  /**
   * Get license keys connected to the given organization & filters.  **Scopes**: `license_keys:read` `license_keys:write`
   */
  listLicenseKeys: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by benefit ID. */
    benefit_id?: string | (string)[] | null;
    /** Filter by license key status. */
    status?: LicenseKeyStatus | (LicenseKeyStatus)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
  }) => Promise<ListResourceLicenseKeyRead>;

  /**
   * Get a license key.  **Scopes**: `license_keys:read` `license_keys:write`
   */
  getLicenseKey: (input: {
    id: string;
  }) => Promise<LicenseKeyWithActivations>;

  /**
   * Update a license key.  **Scopes**: `license_keys:write`
   */
  updateLicenseKey: (input: {
    status?: LicenseKeyStatus | null;
    usage?: number;
    limit_activations?: number | null;
    limit_usage?: number | null;
    expires_at?: string | null;
    id: string;
  }) => Promise<LicenseKeyRead>;

  /**
   * Rotate a license key.  Generates a new key string for the same license key record. The previous key string immediately stops validating. Status, usage, limits, expiry, and activations are preserved.  **Scopes**: `license_keys:write`
   */
  rotateLicenseKey: (input: {
    id: string;
  }) => Promise<RotatedLicenseKey>;

  /**
   * Get a license key activation.  **Scopes**: `license_keys:read` `license_keys:write`
   */
  getActivation: (input: {
    id: string;
    activation_id: string;
  }) => Promise<LicenseKeyActivationRead>;

  /**
   * Validate a license key.  **Scopes**: `license_keys:write`
   */
  validateLicenseKey: (input: {
    key: string;
    organization_id: string;
    activation_id?: string | null;
    benefit_id?: string | null;
    customer_id?: string | null;
    increment_usage?: number | null;
    /** Key-value object allowing you to set conditions that must match when validating the license key.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    conditions?: { [key: string]: string | number | number | boolean | undefined };
  }) => Promise<ValidatedLicenseKey>;

  /**
   * Activate a license key instance.  **Scopes**: `license_keys:write`
   */
  activateLicenseKey: (input: {
    key: string;
    organization_id: string;
    label: string;
    /** Key-value object allowing you to set conditions that must match when validating the license key.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    conditions?: { [key: string]: string | number | number | boolean | undefined };
    /** Key-value object allowing you to store additional information about the activation  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    meta?: { [key: string]: string | number | number | boolean | undefined };
  }) => Promise<LicenseKeyActivationCreated>;

  /**
   * Deactivate a license key instance.  **Scopes**: `license_keys:write`
   */
  deactivateLicenseKey: (input: {
    key: string;
    organization_id: string;
    activation_id: string;
  }) => Promise<undefined>;

  /**
   * List orders.  **Scopes**: `orders:read`
   */
  listOrders: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by product ID. */
    product_id?: string | (string)[] | null;
    /** Filter by product billing type. `recurring` will filter data corresponding to subscriptions creations or renewals. `one_time` will filter data corresponding to one-time purchases. */
    product_billing_type?: ProductBillingType | (ProductBillingType)[] | null;
    /** Filter by discount ID. */
    discount_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by customer external ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by checkout ID. */
    checkout_id?: string | (string)[] | null;
    /** Filter by subscription ID. */
    subscription_id?: string | (string)[] | null;
    /** Filter by order status. */
    status?: OrderStatus | (OrderStatus)[] | null;
    /** Only include orders created after this date */
    created_after?: string | null;
    /** Only include orders created before this date */
    created_before?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (OrderSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceOrder>;

  /**
   * Create a draft order for an off-session charge against a saved payment method. The order is created with `status=draft` and no invoice number; call `POST /v1/orders/{id}/finalize` to attempt the charge.  The organization must have the `off_session_charges_enabled` feature flag.  **Scopes**: `orders:write`
   */
  createOrder: (input: {
    /** Key-value object storing custom field values. */
    custom_field_data?: { [key: string]: string | number | boolean | string | null | undefined };
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** The ID of the organization the order belongs to. **Required unless you use an organization token.** The customer and product must belong to this organization. */
    organization_id?: string | null;
    /** The currency to charge in (ISO 4217, lowercase, e.g. `usd`). Defaults to the organization's default currency; specify it to force a different one, or when the product isn't priced in the organization's default currency. */
    currency?: string | null;
    /** A custom amount to charge, in the smallest currency unit. Overrides the product's price; defaults to the product's configured price (0 for free products). A positive amount must be at least the currency's minimum. Can't be combined with `units`. */
    amount?: number | null;
    /** The number of units to charge for. Required when the product has unit-based pricing, and rejected otherwise. The amount comes from the price's tiers. Can't be combined with `amount`. */
    units?: number | null;
    /** A custom description for the order's line item, shown on the invoice and receipt (e.g. `5,000 tokens`). Defaults to the product name. */
    description?: string | null;
    /** The ID of the customer the order is for. Must belong to the order's organization. */
    customer_id: string;
    /** The ID of the one-time product to charge for. Must belong to the order's organization. Only fixed-price, free and unit-based products are supported. */
    product_id: string;
  }) => Promise<Order>;

  /**
   * Get an order by ID.  **Scopes**: `orders:read`
   */
  getOrder: (input: {
    /** The order ID. */
    id: string;
  }) => Promise<Order>;

  /**
   * Update an order.  **Scopes**: `orders:write`
   */
  updateOrder: (input: {
    /** The name of the customer that should appear on the invoice. */
    billing_name?: string | null;
    /** The address of the customer that should appear on the invoice. Address fields used for tax calculation can only be updated on draft orders. */
    billing_address?: AddressInput | null;
    /** The order ID. */
    id: string;
  }) => Promise<Order>;

  /**
   * Finalize a draft order and synchronously attempt an off-session charge.  On success, the order transitions to `paid` and benefit grants fire before the response returns. On failure (decline, missing payment method, SCA challenge), the order stays in `draft` and a 4xx error is returned.  If the charge requires customer authentication (`PaymentActionRequired`), send the customer to `https://polar.sh/<org-slug>/portal/orders/<order-id>/pay` (`https://sandbox.polar.sh/...` in the sandbox) to authenticate and pay it in the customer portal.  The request fails with 412 if the order is not in `draft` status.  **Scopes**: `orders:write`
   */
  finalizeOrder: (input: {
    /** ID of the payment method to charge. Must belong to the order's customer. Falls back to the customer's default payment method when unset. */
    payment_method_id?: string | null;
    /** The order ID. */
    id: string;
  }) => Promise<Order>;

  /**
   * Get an order's invoice data.  **Scopes**: `orders:read`
   */
  getOrderInvoice: (input: {
    /** The order ID. */
    id: string;
  }) => Promise<OrderInvoice>;

  /**
   * Trigger generation of an order's invoice.  **Scopes**: `orders:read`
   */
  generateOrderInvoice: (input: {
    /** The order ID. */
    id: string;
  }) => Promise<unknown>;

  /**
   * Get a presigned URL to download an order's receipt PDF.  **Scopes**: `orders:read`
   */
  getOrderReceipt: (input: {
    /** The order ID. */
    id: string;
  }) => Promise<OrderReceipt>;

  /**
   * List organizations.  **Scopes**: `organizations:read` `organizations:write`
   */
  listOrganizations: (input: {
    /** Filter by slug. */
    slug?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (OrganizationSortProperty)[] | null;
  }) => Promise<ListResourceOrganization>;

  /**
   * Create an organization.  **Scopes**: `organizations:write`
   */
  createOrganization: (input: {
    name: string;
    slug: string;
    avatar_url?: string | null;
    legal_entity?: OrganizationIndividualLegalEntitySchema | OrganizationCompanyLegalEntitySchema | null;
    /** Public support email. */
    email?: string | null;
    /** Official website of the organization. */
    website?: string | null;
    /** Link to social profiles. */
    socials?: (OrganizationSocialLink)[] | null;
    /** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
    details?: OrganizationDetails | null;
    /** Two-letter country code (ISO 3166-1 alpha-2). */
    country?: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | null;
    feature_settings?: OrganizationFeatureSettingsUpdate | null;
    subscription_settings?: OrganizationSubscriptionSettings | null;
    customer_email_settings?: OrganizationCustomerEmailSettings | null;
    customer_portal_settings?: OrganizationCustomerPortalSettings | null;
    /** Default presentment currency for the organization */
    default_presentment_currency?: PresentmentCurrency;
    /** Default tax behavior applied on products. */
    default_tax_behavior?: TaxBehaviorOption;
  }) => Promise<Organization>;

  /**
   * Get an organization by ID.  **Scopes**: `organizations:read` `organizations:write`
   */
  getOrganization: (input: {
    /** The organization ID. */
    id: string;
  }) => Promise<Organization>;

  /**
   * Update an organization.  **Scopes**: `organizations:write`
   */
  updateOrganization: (input: {
    name?: string | null;
    avatar_url?: string | null;
    /** Public support email. */
    email?: string | null;
    /** Official website of the organization. */
    website?: string | null;
    /** Links to social profiles. */
    socials?: (OrganizationSocialLink)[] | null;
    /** Additional, private, business details Polar needs about active organizations for compliance (KYC). */
    details?: OrganizationDetails | null;
    /** Two-letter country code (ISO 3166-1 alpha-2). */
    country?: "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | null;
    feature_settings?: OrganizationFeatureSettingsUpdate | null;
    subscription_settings?: OrganizationSubscriptionSettings | null;
    customer_email_settings?: OrganizationCustomerEmailSettings | null;
    customer_portal_settings?: OrganizationCustomerPortalSettings | null;
    dispute_settings?: OrganizationDisputeSettingsUpdate | null;
    /** Default presentment currency for the organization */
    default_presentment_currency?: PresentmentCurrency | null;
    /** Default tax behavior applied on products. */
    default_tax_behavior?: TaxBehaviorOption | null;
    /** Whether members must access this organization through its SSO connection. Turning this on requires an active SSO session for this organization and at least one enabled SSO connection. */
    sso_enforced?: boolean | null;
    embed_hosts?: (string)[] | null;
    /** The organization ID. */
    id: string;
  }) => Promise<Organization>;

  /**
   * List discounts.  **Scopes**: `discounts:read` `discounts:write`
   */
  listDiscounts: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by name. */
    query?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (DiscountSortProperty)[] | null;
  }) => Promise<ListResourceDiscount>;

  /**
   * Create a discount.  **Scopes**: `discounts:write`
   */
  createDiscount: (input: {
    body: DiscountCreate;
  }) => Promise<Discount>;

  /**
   * Get a discount by ID.  **Scopes**: `discounts:read` `discounts:write`
   */
  getDiscount: (input: {
    /** The discount ID. */
    id: string;
  }) => Promise<Discount>;

  /**
   * Update a discount.  **Scopes**: `discounts:write`
   */
  updateDiscount: (input: {
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    name?: string | null;
    /** Code customers can use to apply the discount during checkout. Must be between 3 and 256 characters long and contain only alphanumeric characters.If not provided, the discount can only be applied via the API. */
    code?: string | null;
    /** Optional timestamp after which the discount is redeemable. */
    starts_at?: string | null;
    /** Optional timestamp after which the discount is no longer redeemable. */
    ends_at?: string | null;
    /** Optional maximum number of times the discount can be redeemed. */
    max_redemptions?: number | null;
    /** Optional maximum number of times the discount can be redeemed by a single customer. */
    max_redemptions_per_customer?: number | null;
    duration?: DiscountDuration | null;
    duration_in_months?: number | null;
    type?: DiscountType | null;
    amounts?: { [key: string]: number | undefined } | null;
    basis_points?: number | null;
    products?: (string)[] | null;
    amount?: number | null;
    currency?: PresentmentCurrency | null;
    /** The discount ID. */
    id: string;
  }) => Promise<Discount>;

  /**
   * Delete a discount.  **Scopes**: `discounts:write`
   */
  deleteDiscount: (input: {
    /** The discount ID. */
    id: string;
  }) => Promise<undefined>;

  /**
   * List meters.  **Scopes**: `meters:read` `meters:write`
   */
  listMeters: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by name. */
    query?: string | null;
    /** Filter on archived meters. */
    is_archived?: boolean | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (MeterSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceMeter>;

  /**
   * Create a meter.  **Scopes**: `meters:write`
   */
  createMeter: (input: {
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** The name of the meter. Will be shown on customer's invoices and usage. */
    name: string;
    /** The unit of the meter. */
    unit?: MeterUnit;
    /** The label for the custom unit, e.g. 'request'. Required when unit is 'custom'. */
    custom_label?: string | null;
    /** The multiplier to convert from the base unit to display scale, e.g. 1000 to display per 1000 units. Defaults to 1 when not provided. */
    custom_multiplier?: number | null;
    /** The filter to apply on events that'll be used to calculate the meter. */
    filter: Filter;
    /** The aggregation to apply on the filtered events to calculate the meter. */
    aggregation: CountAggregation | PropertyAggregation | UniqueAggregation;
    /** The ID of the organization owning the meter. **Required unless you use an organization token.** */
    organization_id?: string | null;
  }) => Promise<Meter>;

  /**
   * Get a meter by ID.  **Scopes**: `meters:read` `meters:write`
   */
  getMeter: (input: {
    /** The meter ID. */
    id: string;
  }) => Promise<Meter>;

  /**
   * Update a meter.  **Scopes**: `meters:write`
   */
  updateMeter: (input: {
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** The name of the meter. Will be shown on customer's invoices and usage. */
    name?: string | null;
    /** The unit of the meter. */
    unit?: MeterUnit | null;
    /** The label for the custom unit. Required when unit is 'custom'. */
    custom_label?: string | null;
    /** The multiplier to convert from base unit to display scale. Required when unit is 'custom'. */
    custom_multiplier?: number | null;
    /** The filter to apply on events that'll be used to calculate the meter. */
    filter?: Filter | null;
    /** The aggregation to apply on the filtered events to calculate the meter. */
    aggregation?: CountAggregation | PropertyAggregation | UniqueAggregation | null;
    /** Whether the meter is archived. Archived meters are no longer used for billing. */
    is_archived?: boolean | null;
    /** The meter ID. */
    id: string;
  }) => Promise<Meter>;

  /**
   * Get quantities of a meter over a time period.  **Scopes**: `meters:read` `meters:write`
   */
  getMeterQuantities: (input: {
    /** The meter ID. */
    id: string;
    /** Start timestamp. */
    start_timestamp: string;
    /** End timestamp. */
    end_timestamp: string;
    /** Interval between two timestamps. */
    interval: TimeInterval;
    /** Timezone to use for the timestamps. Default is UTC. */
    timezone?: "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Bissau" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Ciudad_Juarez" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Coyhaique" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Nelson" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Nuuk" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Punta_Arenas" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Atyrau" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Barnaul" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Chita" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Famagusta" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qostanay" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Srednekolymsk" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Tomsk" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yangon" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "CET" | "CST6CDT" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "EET" | "EST" | "EST5EDT" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/GMT+1" | "Etc/GMT+10" | "Etc/GMT+11" | "Etc/GMT+12" | "Etc/GMT+2" | "Etc/GMT+3" | "Etc/GMT+4" | "Etc/GMT+5" | "Etc/GMT+6" | "Etc/GMT+7" | "Etc/GMT+8" | "Etc/GMT+9" | "Etc/GMT-0" | "Etc/GMT-1" | "Etc/GMT-10" | "Etc/GMT-11" | "Etc/GMT-12" | "Etc/GMT-13" | "Etc/GMT-14" | "Etc/GMT-2" | "Etc/GMT-3" | "Etc/GMT-4" | "Etc/GMT-5" | "Etc/GMT-6" | "Etc/GMT-7" | "Etc/GMT-8" | "Etc/GMT-9" | "Etc/GMT0" | "Etc/Greenwich" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Astrakhan" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Kirov" | "Europe/Kyiv" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Saratov" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Ulyanovsk" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "Factory" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "HST" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "MET" | "MST" | "MST7MDT" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "PST8PDT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Bougainville" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kanton" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "WET" | "Zulu";
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by external customer ID. */
    external_customer_id?: string | (string)[] | null;
    /** If set, will first compute the quantities per customer before aggregating them using the given function. If not set, the quantities will be aggregated across all events. */
    customer_aggregation_function?: AggregationFunction | null;
    metadata?: MetadataQuery;
  }) => Promise<MeterQuantities>;

  /**
   * List benefits.  **Scopes**: `benefits:read` `benefits:write`
   */
  listBenefits: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by benefit type. */
    type?: BenefitType | (BenefitType)[] | null;
    /** Filter by benefit IDs. */
    id?: string | (string)[] | null;
    /** Exclude benefits with these IDs. */
    exclude_id?: string | (string)[] | null;
    /** Filter by description. */
    query?: string | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (BenefitSortProperty)[] | null;
    metadata?: MetadataQuery;
  }) => Promise<ListResourceBenefit>;

  /**
   * Create a benefit, for example license keys, file downloads or Discord access.  **Scopes**: `benefits:write`
   */
  createBenefit: (input: {
    body: BenefitCreate;
  }) => Promise<Benefit>;

  /**
   * Get a benefit by ID.  **Scopes**: `benefits:read` `benefits:write`
   */
  getBenefit: (input: {
    /** The benefit ID. */
    id: string;
  }) => Promise<Benefit>;

  /**
   * Update a benefit.  **Scopes**: `benefits:write`
   */
  updateBenefit: (input: {
    body: BenefitCustomUpdate | BenefitDiscordUpdate | BenefitGitHubRepositoryUpdate | BenefitDownloadablesUpdate | BenefitLicenseKeysUpdate | BenefitMeterCreditUpdate | BenefitFeatureFlagUpdate | BenefitSlackSharedChannelUpdate;
    /** The benefit ID. */
    id: string;
  }) => Promise<Benefit>;

  /**
   * Delete a benefit.  > [!WARNING] > Every grants associated with the benefit will be revoked. > Users will lose access to the benefit.  **Scopes**: `benefits:write`
   */
  deleteBenefit: (input: {
    /** The benefit ID. */
    id: string;
  }) => Promise<undefined>;

  /**
   * List the downloadable files for a benefit with their download statistics.  **Scopes**: `benefits:read` `benefits:write`
   */
  listBenefitFiles: (input: {
    /** The benefit ID. */
    id: string;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
  }) => Promise<ListResourceBenefitDownloadableFile>;

  /**
   * List the individual grants for a benefit.  It's especially useful to check if a user has been granted a benefit.  **Scopes**: `benefits:read` `benefits:write`
   */
  listBenefitGrants: (input: {
    /** The benefit ID. */
    id: string;
    /** Filter by granted status. If `true`, only granted benefits will be returned. If `false`, only revoked benefits will be returned.  */
    is_granted?: boolean | null;
    /** Filter by customer. */
    customer_id?: string | (string)[] | null;
    /** Filter by member. */
    member_id?: string | (string)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
  }) => Promise<ListResourceBenefitGrant>;

  /**
   * List payments.  **Scopes**: `payments:read`
   */
  listPayments: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by checkout ID. */
    checkout_id?: string | (string)[] | null;
    /** Filter by order ID. */
    order_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by payment status. */
    status?: PaymentStatus | (PaymentStatus)[] | null;
    /** Filter by payment method. */
    method?: string | (string)[] | null;
    /** Filter by customer email. */
    customer_email?: string | (string)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (PaymentSortProperty)[] | null;
  }) => Promise<ListResourcePayment>;

  /**
   * Get a payment by ID.  **Scopes**: `payments:read`
   */
  getPayment: (input: {
    /** The payment ID. */
    id: string;
  }) => Promise<Payment>;

  /**
   * List refunds.  **Scopes**: `refunds:read` `refunds:write`
   */
  listRefunds: (input: {
    /** Filter by refund ID. */
    id?: string | (string)[] | null;
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by order ID. */
    order_id?: string | (string)[] | null;
    /** Filter by subscription ID. */
    subscription_id?: string | (string)[] | null;
    /** Filter by customer ID. */
    customer_id?: string | (string)[] | null;
    /** Filter by customer external ID. */
    external_customer_id?: string | (string)[] | null;
    /** Filter by `succeeded`. */
    succeeded?: boolean | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (RefundSortProperty)[] | null;
  }) => Promise<ListResourceRefund>;

  /**
   * Create a refund.  **Scopes**: `refunds:write`
   */
  createRefund: (input: {
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    order_id: string;
    /** Reason for the refund. */
    reason: "duplicate" | "fraudulent" | "customer_request" | "service_disruption" | "satisfaction_guarantee" | "other";
    /** Amount to refund in cents. Minimum is 1. */
    amount: number;
    /** An internal comment about the refund. */
    comment?: string | null;
    /** Should this refund trigger the associated customer benefits to be revoked?  **Note:** Only allowed in case the `order` is a one-time purchase. Subscriptions automatically revoke customer benefits once the subscription itself is revoked, i.e fully canceled. */
    revoke_benefits?: boolean;
  }) => Promise<Refund>;

  /**
   * List webhook endpoints.  **Scopes**: `webhooks:read` `webhooks:write`
   */
  listWebhookEndpoints: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
  }) => Promise<ListResourceWebhookEndpoint>;

  /**
   * Create a webhook endpoint.  **Scopes**: `webhooks:write`
   */
  createWebhookEndpoint: (input: {
    /** The URL where the webhook events will be sent. */
    url: string;
    /** An optional name for the webhook endpoint to help organize and identify it. */
    name?: string | null;
    /** The API version that'll be used in event payloads. */
    api_version?: "2026-04" | "2026-10";
    /** The format of the webhook payload. */
    format: "raw" | "discord" | "slack";
    /** The events that will trigger the webhook. */
    events: (WebhookEventType)[];
    /** The organization ID associated with the webhook endpoint. **Required unless you use an organization token.** */
    organization_id?: string | null;
  }) => Promise<WebhookEndpoint>;

  /**
   * Get a webhook endpoint by ID.  **Scopes**: `webhooks:read` `webhooks:write`
   */
  getWebhookEndpoint: (input: {
    /** The webhook endpoint ID. */
    id: string;
  }) => Promise<WebhookEndpoint>;

  /**
   * Update a webhook endpoint.  **Scopes**: `webhooks:write`
   */
  updateWebhookEndpoint: (input: {
    url?: string | null;
    /** An optional name for the webhook endpoint. Set to `null` to clear it. */
    name?: string | null;
    /** The API version that'll be used in event payloads. */
    api_version?: "2026-04" | "2026-10" | null;
    format?: "raw" | "discord" | "slack" | null;
    events?: (WebhookEventType)[] | null;
    /** Whether the webhook endpoint is enabled. */
    enabled?: boolean | null;
    /** The webhook endpoint ID. */
    id: string;
  }) => Promise<WebhookEndpoint>;

  /**
   * Delete a webhook endpoint.  **Scopes**: `webhooks:write`
   */
  deleteWebhookEndpoint: (input: {
    /** The webhook endpoint ID. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Regenerate a webhook endpoint secret.  **Scopes**: `webhooks:write`
   */
  resetWebhookEndpointSecret: (input: {
    /** The webhook endpoint ID. */
    id: string;
  }) => Promise<WebhookEndpoint>;

  /**
   * List webhook deliveries.  Deliveries are all the attempts to deliver a webhook event to an endpoint.  **Scopes**: `webhooks:read` `webhooks:write`
   */
  listWebhookDeliveries: (input: {
    /** Filter by webhook endpoint ID. */
    endpoint_id?: string | (string)[] | null;
    /** Filter deliveries after this timestamp. */
    start_timestamp?: string | null;
    /** Filter deliveries before this timestamp. */
    end_timestamp?: string | null;
    /** Filter by delivery success status. */
    succeeded?: boolean | null;
    /** Query to filter webhook deliveries. */
    query?: string | null;
    /** Filter by HTTP response code class (2xx, 3xx, 4xx, 5xx). */
    http_code_class?: "2xx" | "3xx" | "4xx" | "5xx" | null;
    /** Filter by webhook event type. */
    event_type?: WebhookEventType | (WebhookEventType)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
  }) => Promise<ListResourceWebhookDelivery>;

  /**
   * Schedule the re-delivery of a webhook event.  **Scopes**: `webhooks:write`
   */
  redeliverWebhookEvent: (input: {
    /** The webhook event ID. */
    id: string;
  }) => Promise<unknown>;

  /**
   * List checkout links.  **Scopes**: `checkout_links:read` `checkout_links:write`
   */
  listCheckoutLinks: (input: {
    /** Filter by organization ID. */
    organization_id?: string | (string)[] | null;
    /** Filter by product ID. */
    product_id?: string | (string)[] | null;
    /** Page number, defaults to 1. */
    page?: number;
    /** Size of a page, defaults to 10. Maximum is 100. */
    limit?: number;
    /** Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order. */
    sorting?: (CheckoutLinkSortProperty)[] | null;
  }) => Promise<ListResourceCheckoutLink>;

  /**
   * Create a checkout link.  **Scopes**: `checkout_links:write`
   */
  createCheckoutLink: (input: {
    body: CheckoutLinkCreate;
  }) => Promise<CheckoutLink>;

  /**
   * Get a checkout link by ID.  **Scopes**: `checkout_links:read` `checkout_links:write`
   */
  getCheckoutLink: (input: {
    /** The checkout link ID. */
    id: string;
  }) => Promise<CheckoutLink>;

  /**
   * Update a checkout link.  **Scopes**: `checkout_links:write`
   */
  updateCheckoutLink: (input: {
    /** The interval unit for the trial period. */
    trial_interval?: TrialInterval | null;
    /** The number of interval units for the trial period. */
    trial_interval_count?: number | null;
    /** Key-value object allowing you to store additional information.  The key must be a string with a maximum length of **40 characters**. The value must be either:  * A string with a maximum length of **500 characters** * An integer * A floating-point number * A boolean  You can store up to **50 key-value pairs**. */
    metadata?: { [key: string]: string | number | number | boolean | undefined };
    /** List of products that will be available to select at checkout. */
    products?: (string)[] | null;
    label?: string | null;
    /** Whether to allow the customer to apply discount codes. If you apply a discount through `discount_id`, it'll still be applied, but the customer won't be able to change it. */
    allow_discount_codes?: boolean | null;
    /** Whether to require the customer to fill their full billing address, instead of just the country. Customers in the US will always be required to fill their full address, regardless of this setting. */
    require_billing_address?: boolean | null;
    /** ID of the discount to apply to the checkout. If the discount is not applicable anymore when opening the checkout link, it'll be ignored. */
    discount_id?: string | null;
    /** Preconfigured number of seats for seat-based pricing. When set, checkout sessions created from this link are locked to this number of seats and the customer won't be able to change it. All products on the link must use seat-based pricing and allow this number of seats. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
    seats?: number | null;
    /** Preconfigured number of units for unit-based pricing. When set, checkout sessions created from this link are locked to this number of units and the customer won't be able to change it. All products on the link must use unit-based pricing and allow this number of units. If the products no longer accommodate this value when the link is opened, it'll be ignored. */
    units?: number | null;
    /** URL where the customer will be redirected after a successful payment.You can add the `checkout_id={CHECKOUT_ID}` query parameter to retrieve the checkout session id. */
    success_url?: string | null;
    /** When set, a back button will be shown in the checkout to return to this URL. */
    return_url?: string | null;
    /** The checkout link ID. */
    id: string;
  }) => Promise<CheckoutLink>;

  /**
   * Delete a checkout link.  **Scopes**: `checkout_links:write`
   */
  deleteCheckoutLink: (input: {
    /** The checkout link ID. */
    id: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
