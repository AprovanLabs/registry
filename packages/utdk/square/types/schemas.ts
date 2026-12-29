/** ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`. */
export type AchDetails = {
  /** The routing number for the bank account. */
  routing_number?: string | null;
  /** The last few digits of the bank account number. */
  account_number_suffix?: string | null;
  /** The type of the bank account performing the transfer. The account type can be `CHECKING`, `SAVINGS`, or `UNKNOWN`. */
  account_type?: string | null;
};

export type AcceptedPaymentMethods = {
  /** Whether Apple Pay is accepted at checkout. */
  apple_pay?: boolean | null;
  /** Whether Google Pay is accepted at checkout. */
  google_pay?: boolean | null;
  /** Whether Cash App Pay is accepted at checkout. */
  cash_app_pay?: boolean | null;
  /** Whether Afterpay/Clearpay is accepted at checkout. */
  afterpay_clearpay?: boolean | null;
  /** Whether ACH bank transfer payments are accepted at checkout. When enabled, buyers can pay directly from their bank account via Plaid. This payment method is supported only for seller locations in the United States. When omitted from CreatePaymentLink, ACH is enabled for eligible one-time USD payments unless the seller has disabled ACH in their merchant settings. Set this field to false to disable ACH for the link. Existing links retain their saved setting when this field is omitted from an update. */
  bank_account?: boolean | null;
};

/** Defines the fields that are included in the response body of a request to the [AddGroupToCustomer](api-endpoint:Customers-AddGroupToCustomer) endpoint. */
export type AddGroupToCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Represents an additional recipient (other than the merchant) receiving a portion of this tender. */
export type AdditionalRecipient = {
  /** The location ID for a recipient (other than the merchant) receiving a portion of this tender. */
  location_id: string;
  /** The description of the additional recipient. */
  description?: string | null;
  /** The amount of money distributed to the recipient. */
  amount_money: Money;
  /** The unique ID for the RETIRED `AdditionalRecipientReceivable` object. This field should be empty for any `AdditionalRecipient` objects created after the retirement. */
  receivable_id?: string | null;
};

/** Represents a postal address in a country.  For more information, see [Working with Addresses](https://developer.squareup.com/docs/build-basics/working-with-addresses). */
export type Address = {
  /** The first line of the address.  Fields that start with `address_line` provide the address's most specific details, like street number, street name, and building name. They do *not* provide less specific details like city, state/province, or country (these details are provided in other fields). */
  address_line_1?: string | null;
  /** The second line of the address, if any. */
  address_line_2?: string | null;
  /** The third line of the address, if any. */
  address_line_3?: string | null;
  /** The city or town of the address. For a full list of field meanings by country, see [Working with Addresses](https://developer.squareup.com/docs/build-basics/working-with-addresses). */
  locality?: string | null;
  /** A civil region within the address's `locality`, if any. */
  sublocality?: string | null;
  /** A civil region within the address's `sublocality`, if any. */
  sublocality_2?: string | null;
  /** A civil region within the address's `sublocality_2`, if any. */
  sublocality_3?: string | null;
  /** A civil entity within the address's country. In the US, this is the state. For a full list of field meanings by country, see [Working with Addresses](https://developer.squareup.com/docs/build-basics/working-with-addresses). */
  administrative_district_level_1?: string | null;
  /** A civil entity within the address's `administrative_district_level_1`. In the US, this is the county. */
  administrative_district_level_2?: string | null;
  /** A civil entity within the address's `administrative_district_level_2`, if any. */
  administrative_district_level_3?: string | null;
  /** The address's postal code. For a full list of field meanings by country, see [Working with Addresses](https://developer.squareup.com/docs/build-basics/working-with-addresses). */
  postal_code?: string | null;
  /** The address's country, in the two-letter format of ISO 3166. For example, `US` or `FR`. See [Country](#type-country) for possible values */
  country?: Country;
  /** Optional first name when it's representing recipient. */
  first_name?: string | null;
  /** Optional last name when it's representing recipient. */
  last_name?: string | null;
};

/** Additional details about Afterpay payments. */
export type AfterpayDetails = {
  /** Email address on the buyer's Afterpay account. */
  email_address?: string | null;
};

/** Details about the application that took the payment. */
export type ApplicationDetails = {
  /** The Square product, such as Square Point of Sale (POS),  Square Invoices, or Square Virtual Terminal. See [ExternalSquareProduct](#type-externalsquareproduct) for possible values */
  square_product?: ApplicationDetailsExternalSquareProduct;
  /** The Square ID assigned to the application used to take the payment.  Application developers can use this information to identify payments that  their application processed.  For example, if a developer uses a custom application to process payments,  this field contains the application ID from the Developer Dashboard.  If a seller uses a [Square App Marketplace](https://developer.squareup.com/docs/app-marketplace)  application to process payments, the field contains the corresponding application ID. */
  application_id?: string | null;
};

/** A list of products to return to external callers. */
export type ApplicationDetailsExternalSquareProduct = "APPOINTMENTS" | "ECOMMERCE_API" | "INVOICES" | "ONLINE_STORE" | "OTHER" | "RESTAURANTS" | "RETAIL" | "SQUARE_POS" | "TERMINAL_API" | "VIRTUAL_TERMINAL";

/** Defines the values for the `archived_state` query expression  used in [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems)  to return the archived, not archived or either type of catalog items. */
export type ArchivedState = "ARCHIVED_STATE_NOT_ARCHIVED" | "ARCHIVED_STATE_ARCHIVED" | "ARCHIVED_STATE_ALL";

/** Additional details about BANK_ACCOUNT type payments. */
export type BankAccountPaymentDetails = {
  /** The name of the bank associated with the bank account. */
  bank_name?: string | null;
  /** The type of the bank transfer. The type can be `ACH` or `UNKNOWN`. */
  transfer_type?: string | null;
  /** The ownership type of the bank account performing the transfer. The type can be `INDIVIDUAL`, `COMPANY`, or `ACCOUNT_TYPE_UNKNOWN`. */
  account_ownership_type?: string | null;
  /** Uniquely identifies the bank account for this seller and can be used to determine if payments are from the same bank account. */
  fingerprint?: string | null;
  /** The two-letter ISO code representing the country the bank account is located in. */
  country?: string | null;
  /** The statement description as sent to the bank. */
  statement_description?: string | null;
  /** ACH-specific information about the transfer. The information is only populated if the `transfer_type` is `ACH`. */
  ach_details?: AchDetails;
  /** Information about errors encountered during the request. */
  errors?: (Error)[] | null;
};

export type BatchChangeInventoryRequest = {
  /** A client-supplied, universally unique identifier (UUID) for the request.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) in the [API Development 101](https://developer.squareup.com/docs/buildbasics) section for more information. */
  idempotency_key: string;
  /** The set of physical counts and inventory adjustments to be made. Changes are applied based on the client-supplied timestamp and may be sent out of order. */
  changes?: (InventoryChange)[] | null;
  /** Indicates whether the current physical count should be ignored if the quantity is unchanged since the last physical count. Default: `true`. */
  ignore_unchanged_counts?: boolean | null;
};

export type BatchChangeInventoryResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The current counts for all objects referenced in the request. */
  counts?: (InventoryCount)[];
  /** Changes created for the request. */
  changes?: (InventoryChange)[];
};

export type BatchDeleteCatalogObjectsRequest = {
  /** The IDs of the CatalogObjects to be deleted. When an object is deleted, other objects in the graph that depend on that object will be deleted as well (for example, deleting a CatalogItem will delete its CatalogItemVariation. */
  object_ids: (string)[];
};

export type BatchDeleteCatalogObjectsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The IDs of all CatalogObjects deleted by this request. */
  deleted_object_ids?: (string)[];
  /** The database [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) of this deletion in RFC 3339 format, e.g., "2016-09-04T23:59:33.123Z". */
  deleted_at?: string;
};

export type BatchRetrieveCatalogObjectsRequest = {
  /** The IDs of the CatalogObjects to be retrieved. */
  object_ids: (string)[];
  /** If `true`, the response will include additional objects that are related to the requested objects. Related objects are defined as any objects referenced by ID by the results in the `objects` field of the response. These objects are put in the `related_objects` field. Setting this to `true` is helpful when the objects are needed for immediate display to a user. This process only goes one level deep. Objects referenced by the related objects will not be included. For example,  if the `objects` field of the response contains a CatalogItem, its associated CatalogCategory objects, CatalogTax objects, CatalogImage objects and CatalogModifierLists will be returned in the `related_objects` field of the response. If the `objects` field of the response contains a CatalogItemVariation, its parent CatalogItem will be returned in the `related_objects` field of the response.  Default value: `false` */
  include_related_objects?: boolean | null;
  /** The specific version of the catalog objects to be included in the response.  This allows you to retrieve historical versions of objects. The specified version value is matched against the [CatalogObject](entity:CatalogObject)s' `version` attribute. If not included, results will be from the current version of the catalog. */
  catalog_version?: number | null;
  /** Indicates whether to include (`true`) or not (`false`) in the response deleted objects, namely, those with the `is_deleted` attribute set to `true`. */
  include_deleted_objects?: boolean | null;
  /** Specifies whether or not to include the `path_to_root` list for each returned category instance. The `path_to_root` list consists of `CategoryPathToRootNode` objects and specifies the path that starts with the immediate parent category of the returned category and ends with its root category. If the returned category is a top-level category, the `path_to_root` list is empty and is not returned in the response payload. */
  include_category_path_to_root?: boolean | null;
  /** Options to include related resources in the response. */
  include_options?: IncludeOptions;
};

export type BatchRetrieveCatalogObjectsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** A list of [CatalogObject](entity:CatalogObject)s returned. */
  objects?: (CatalogObject)[];
  /** A list of [CatalogObject](entity:CatalogObject)s referenced by the object in the `objects` field. */
  related_objects?: (CatalogObject)[];
  /** A list of [CatalogObject](entity:CatalogObject)s referenced by the object in the `objects` field and specifically requested. */
  included_resources?: IncludedResources;
};

export type BatchRetrieveInventoryChangesRequest = {
  /** The filter to return results by `CatalogObject` ID. The filter is only applicable when set. The default value is null. */
  catalog_object_ids?: (string)[] | null;
  /** The filter to return results by `Location` ID. The filter is only applicable when set. The default value is null. */
  location_ids?: (string)[] | null;
  /** The filter to return results by `InventoryChangeType` values other than `TRANSFER`. The default value is `[PHYSICAL_COUNT, ADJUSTMENT]`. */
  types?: (InventoryChangeType)[] | null;
  /** The filter to return `ADJUSTMENT` query results by `InventoryState`. This filter is only applied when set. The default value is null. */
  states?: (InventoryState)[] | null;
  /** The filter to return results with their `calculated_at` value after the given time as specified in an RFC 3339 timestamp. The default value is the UNIX epoch of (`1970-01-01T00:00:00Z`). */
  updated_after?: string | null;
  /** The filter to return results with their `created_at` or `calculated_at` value strictly before the given time as specified in an RFC 3339 timestamp. The default value is the UNIX epoch of (`1970-01-01T00:00:00Z`). */
  updated_before?: string | null;
  /** A pagination cursor returned by a previous call to this endpoint. Provide this to retrieve the next set of results for the original query.  See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
  cursor?: string | null;
  /** The number of [records](entity:InventoryChange) to return. */
  limit?: number | null;
  /** Specification of how returned inventory changes should be ordered.  Currently, inventory changes can only be ordered by the occurred_at field. The default sort order for occurred_at is ASC (changes are returned oldest-first by default). */
  sort?: BatchRetrieveInventoryChangesSort;
  /** The filter to return `ADJUSTMENT` query results by inventory adjustment reason. This filter is only applied when set. The request cannot include both `reason_ids` and `states`. */
  reason_ids?: (InventoryAdjustmentReasonId)[] | null;
};

export type BatchRetrieveInventoryChangesResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The current calculated inventory changes for the requested objects and locations. */
  changes?: (InventoryChange)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response. See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
  cursor?: string;
};

export type BatchRetrieveInventoryChangesSort = {
  /** The field to sort inventory changes by. See [Field](#type-field) for possible values */
  field?: BatchRetrieveInventoryChangesSortField;
  /** The order to sort inventory changes by. See [SortOrder](#type-sortorder) for possible values */
  order?: SortOrder;
};

export type BatchRetrieveInventoryChangesSortField = "OCCURRED_AT";

export type BatchRetrieveInventoryCountsRequest = {
  /** The filter to return results by `CatalogObject` ID. The filter is applicable only when set.  The default is null. */
  catalog_object_ids?: (string)[] | null;
  /** The filter to return results by `Location` ID. This filter is applicable only when set. The default is null. */
  location_ids?: (string)[] | null;
  /** The filter to return results with their `calculated_at` value after the given time as specified in an RFC 3339 timestamp. The default value is the UNIX epoch of (`1970-01-01T00:00:00Z`). */
  updated_after?: string | null;
  /** A pagination cursor returned by a previous call to this endpoint. Provide this to retrieve the next set of results for the original query.  See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
  cursor?: string | null;
  /** The filter to return results by `InventoryState`. The filter is only applicable when set. Ignored are untracked states of `NONE`, `SOLD`, and `UNLINKED_RETURN`. The default is null. */
  states?: (InventoryState)[] | null;
  /** The number of [records](entity:InventoryCount) to return. */
  limit?: number | null;
};

export type BatchRetrieveInventoryCountsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The current calculated inventory counts for the requested objects and locations. */
  counts?: (InventoryCount)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response.  See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
  cursor?: string;
};

/** Defines the fields that are included in requests to the `BatchRetrieveOrders` endpoint. */
export type BatchRetrieveOrdersRequest = {
  /** The ID of the location for these orders. This field is optional: omit it to retrieve orders within the scope of the current authorization's merchant ID. */
  location_id?: string | null;
  /** The IDs of the orders to retrieve. A maximum of 100 orders can be retrieved per request. */
  order_ids: (string)[];
};

/** Defines the fields that are included in the response body of a request to the `BatchRetrieveOrders` endpoint. */
export type BatchRetrieveOrdersResponse = {
  /** The requested orders. This will omit any requested orders that do not exist. */
  orders?: (Order)[];
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

export type BatchUpsertCatalogObjectsRequest = {
  /** A value you specify that uniquely identifies this request among all your requests. A common way to create a valid idempotency key is to use a Universally unique identifier (UUID).  If you're unsure whether a particular request was successful, you can reattempt it with the same idempotency key without worrying about creating duplicate objects.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
  idempotency_key: string;
  /** A batch of CatalogObjects to be inserted/updated atomically. The objects within a batch will be inserted in an all-or-nothing fashion, i.e., if an error occurs attempting to insert or update an object within a batch, the entire batch will be rejected. However, an error in one batch will not affect other batches within the same request.  For each object, its `updated_at` field is ignored and replaced with a current [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates), and its `is_deleted` field must not be set to `true`.  To modify an existing object, supply its ID. To create a new object, use an ID starting with `#`. These IDs may be used to create relationships between an object and attributes of other objects that reference it. For example, you can create a CatalogItem with ID `#ABC` and a CatalogItemVariation with its `item_id` attribute set to `#ABC` in order to associate the CatalogItemVariation with its parent CatalogItem.  Any `#`-prefixed IDs are valid only within a single atomic batch, and will be replaced by server-generated IDs.  Each batch may contain up to 1,000 objects. The total number of objects across all batches for a single request may not exceed 10,000. If either of these limits is violated, an error will be returned and no objects will be inserted or updated. */
  batches: (CatalogObjectBatch)[];
};

export type BatchUpsertCatalogObjectsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The created successfully created CatalogObjects. */
  objects?: (CatalogObject)[];
  /** The database [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) of this update in RFC 3339 format, e.g., "2016-09-04T23:59:33.123Z". */
  updated_at?: string;
  /** The mapping between client and server IDs for this upsert. */
  id_mappings?: (CatalogIdMapping)[];
};

/** Defines the customer data provided in individual create requests for a [BulkCreateCustomers](api-endpoint:Customers-BulkCreateCustomers) operation. */
export type BulkCreateCustomerData = {
  /** The given name (that is, the first name) associated with the customer profile. */
  given_name?: string | null;
  /** The family name (that is, the last name) associated with the customer profile. */
  family_name?: string | null;
  /** A business name associated with the customer profile. */
  company_name?: string | null;
  /** A nickname for the customer profile. */
  nickname?: string | null;
  /** The email address associated with the customer profile. */
  email_address?: string | null;
  /** The physical address associated with the customer profile. For maximum length constraints, see [Customer addresses](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#address). The `first_name` and `last_name` fields are ignored if they are present in the request. */
  address?: Address;
  /** The phone number associated with the customer profile. The phone number must be valid and can contain 9–16 digits, with an optional `+` prefix and country code. For more information, see [Customer phone numbers](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#phone-number). */
  phone_number?: string | null;
  /** An optional second ID used to associate the customer profile with an entity in another system. */
  reference_id?: string | null;
  /** A custom note associated with the customer profile. */
  note?: string | null;
  /** The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format. For example, specify `1998-09-21` for September 21, 1998, or `09-21` for September 21. Birthdays are returned in `YYYY-MM-DD` format, where `YYYY` is the specified birth year or `0000` if a birth year is not specified. */
  birthday?: string | null;
  /** The tax ID associated with the customer profile. This field is available only for customers of sellers in EU countries or the United Kingdom. For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
  tax_ids?: CustomerTaxIds;
};

/** Defines the body parameters that can be included in requests to the [BulkCreateCustomers](api-endpoint:Customers-BulkCreateCustomers) endpoint. */
export type BulkCreateCustomersRequest = {
  /** A map of 1 to 100 individual create requests, represented by `idempotency key: { customer data }` key-value pairs.  Each key is an [idempotency key](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) that uniquely identifies the create request. Each value contains the customer data used to create the customer profile. */
  customers: { [key: string]: BulkCreateCustomerData | undefined };
};

/** Defines the fields included in the response body from the [BulkCreateCustomers](api-endpoint:Customers-BulkCreateCustomers) endpoint. */
export type BulkCreateCustomersResponse = {
  /** A map of responses that correspond to individual create requests, represented by key-value pairs.  Each key is the idempotency key that was provided for a create request and each value is the corresponding response. If the request succeeds, the value is the new customer profile. If the request fails, the value contains any errors that occurred during the request. */
  responses?: { [key: string]: CreateCustomerResponse | undefined };
  /** Any top-level errors that prevented the bulk operation from running. */
  errors?: (Error)[];
};

/** Defines the body parameters that can be included in requests to the [BulkDeleteCustomers](api-endpoint:Customers-BulkDeleteCustomers) endpoint. */
export type BulkDeleteCustomersRequest = {
  /** The IDs of the [customer profiles](entity:Customer) to delete. */
  customer_ids: (string)[];
};

/** Defines the fields included in the response body from the [BulkDeleteCustomers](api-endpoint:Customers-BulkDeleteCustomers) endpoint. */
export type BulkDeleteCustomersResponse = {
  /** A map of responses that correspond to individual delete requests, represented by key-value pairs.  Each key is the customer ID that was specified for a delete request and each value is the corresponding response. If the request succeeds, the value is an empty object (`{ }`). If the request fails, the value contains any errors that occurred during the request. */
  responses?: { [key: string]: DeleteCustomerResponse | undefined };
  /** Any top-level errors that prevented the bulk operation from running. */
  errors?: (Error)[];
};

/** Represents a [BulkDeleteLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkDeleteLocationCustomAttributes) request. */
export type BulkDeleteLocationCustomAttributesRequest = {
  /** The data used to update the `CustomAttribute` objects. The keys must be unique and are used to map to the corresponding response. */
  values: { [key: string]: BulkDeleteLocationCustomAttributesRequestLocationCustomAttributeDeleteRequest | undefined };
};

/** Represents an individual delete request in a [BulkDeleteLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkDeleteLocationCustomAttributes) request. An individual request contains an optional ID of the associated custom attribute definition and optional key of the associated custom attribute definition. */
export type BulkDeleteLocationCustomAttributesRequestLocationCustomAttributeDeleteRequest = {
  /** The key of the associated custom attribute definition. Represented as a qualified key if the requesting app is not the definition owner. */
  key?: string;
};

/** Represents a [BulkDeleteLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkDeleteLocationCustomAttributes) response, which contains a map of responses that each corresponds to an individual delete request. */
export type BulkDeleteLocationCustomAttributesResponse = {
  /** A map of responses that correspond to individual delete requests. Each response has the same key as the corresponding request. */
  values: { [key: string]: BulkDeleteLocationCustomAttributesResponseLocationCustomAttributeDeleteResponse | undefined };
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Represents an individual delete response in a [BulkDeleteLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkDeleteLocationCustomAttributes) request. */
export type BulkDeleteLocationCustomAttributesResponseLocationCustomAttributeDeleteResponse = {
  /** The ID of the location associated with the custom attribute. */
  location_id?: string;
  /** Errors that occurred while processing the individual LocationCustomAttributeDeleteRequest request */
  errors?: (Error)[];
};

/** Defines the body parameters that can be included in requests to the [BulkRetrieveCustomers](api-endpoint:Customers-BulkRetrieveCustomers) endpoint. */
export type BulkRetrieveCustomersRequest = {
  /** The IDs of the [customer profiles](entity:Customer) to retrieve. */
  customer_ids: (string)[];
};

/** Defines the fields included in the response body from the [BulkRetrieveCustomers](api-endpoint:Customers-BulkRetrieveCustomers) endpoint. */
export type BulkRetrieveCustomersResponse = {
  /** A map of responses that correspond to individual retrieve requests, represented by key-value pairs.  Each key is the customer ID that was specified for a retrieve request and each value is the corresponding response. If the request succeeds, the value is the requested customer profile. If the request fails, the value contains any errors that occurred during the request. */
  responses?: { [key: string]: RetrieveCustomerResponse | undefined };
  /** Any top-level errors that prevented the bulk operation from running. */
  errors?: (Error)[];
};

/** Defines input parameters in a call to the [BulkSwapPlan](api-endpoint:Subscriptions-BulkSwapPlan) endpoint. */
export type BulkSwapPlanRequest = {
  /** The ID of the new subscription plan variation.  This field is required. */
  new_plan_variation_id: string;
  /** The ID of the plan variation whose subscriptions should be swapped. Active subscriptions using this plan variation will be subscribed to the new plan variation on their next billing day. */
  old_plan_variation_id: string;
  /** The ID of the location to associate with the swapped subscriptions. */
  location_id: string;
};

/** Defines output parameters in a response of the [BulkSwapPlan](api-endpoint:Subscriptions-BulkSwapPlan) endpoint. */
export type BulkSwapPlanResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The number of affected subscriptions. */
  affected_subscriptions?: number;
};

/** Defines the customer data provided in individual update requests for a [BulkUpdateCustomers](api-endpoint:Customers-BulkUpdateCustomers) operation. */
export type BulkUpdateCustomerData = {
  /** The given name (that is, the first name) associated with the customer profile. */
  given_name?: string | null;
  /** The family name (that is, the last name) associated with the customer profile. */
  family_name?: string | null;
  /** A business name associated with the customer profile. */
  company_name?: string | null;
  /** A nickname for the customer profile. */
  nickname?: string | null;
  /** The email address associated with the customer profile. */
  email_address?: string | null;
  /** The physical address associated with the customer profile. For maximum length constraints, see [Customer addresses](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#address). The `first_name` and `last_name` fields are ignored if they are present in the request. */
  address?: Address;
  /** The phone number associated with the customer profile. The phone number must be valid and can contain 9–16 digits, with an optional `+` prefix and country code. For more information, see [Customer phone numbers](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#phone-number). */
  phone_number?: string | null;
  /** An optional second ID used to associate the customer profile with an entity in another system. */
  reference_id?: string | null;
  /** An custom note associates with the customer profile. */
  note?: string | null;
  /** The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format. For example, specify `1998-09-21` for September 21, 1998, or `09-21` for September 21. Birthdays are returned in `YYYY-MM-DD` format, where `YYYY` is the specified birth year or `0000` if a birth year is not specified. */
  birthday?: string | null;
  /** The tax ID associated with the customer profile. This field is available only for customers of sellers in EU countries or the United Kingdom. For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
  tax_ids?: CustomerTaxIds;
  /** The current version of the customer profile.  As a best practice, you should include this field to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control. */
  version?: number;
};

/** Defines the body parameters that can be included in requests to the [BulkUpdateCustomers](api-endpoint:Customers-BulkUpdateCustomers) endpoint. */
export type BulkUpdateCustomersRequest = {
  /** A map of 1 to 100 individual update requests, represented by `customer ID: { customer data }` key-value pairs.  Each key is the ID of the [customer profile](entity:Customer) to update. To update a customer profile that was created by merging existing profiles, provide the ID of the newly created profile.  Each value contains the updated customer data. Only new or changed fields are required. To add or update a field, specify the new value. To remove a field, specify `null`. */
  customers: { [key: string]: BulkUpdateCustomerData | undefined };
};

/** Defines the fields included in the response body from the [BulkUpdateCustomers](api-endpoint:Customers-BulkUpdateCustomers) endpoint. */
export type BulkUpdateCustomersResponse = {
  /** A map of responses that correspond to individual update requests, represented by key-value pairs.  Each key is the customer ID that was specified for an update request and each value is the corresponding response. If the request succeeds, the value is the updated customer profile. If the request fails, the value contains any errors that occurred during the request. */
  responses?: { [key: string]: UpdateCustomerResponse | undefined };
  /** Any top-level errors that prevented the bulk operation from running. */
  errors?: (Error)[];
};

/** Represents a [BulkUpsertLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkUpsertLocationCustomAttributes) request. */
export type BulkUpsertLocationCustomAttributesRequest = {
  /** A map containing 1 to 25 individual upsert requests. For each request, provide an arbitrary ID that is unique for this `BulkUpsertLocationCustomAttributes` request and the information needed to create or update a custom attribute. */
  values: { [key: string]: BulkUpsertLocationCustomAttributesRequestLocationCustomAttributeUpsertRequest | undefined };
};

/** Represents an individual upsert request in a [BulkUpsertLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkUpsertLocationCustomAttributes) request. An individual request contains a location ID, the custom attribute to create or update, and an optional idempotency key. */
export type BulkUpsertLocationCustomAttributesRequestLocationCustomAttributeUpsertRequest = {
  /** The ID of the target [location](entity:Location). */
  location_id: string;
  /** The custom attribute to create or update, with following fields: - `key`. This key must match the `key` of a custom attribute definition in the Square seller account. If the requesting application is not the definition owner, you must provide the qualified key. - `value`. This value must conform to the `schema` specified by the definition. For more information, see [Supported data types](https://developer.squareup.com/docs/devtools/customattributes/overview#supported-data-types).. - `version`. To enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control, specify the current version of the custom attribute.  If this is not important for your application, `version` can be set to -1. */
  custom_attribute: CustomAttribute;
  /** A unique identifier for this individual upsert request, used to ensure idempotency. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
};

/** Represents a [BulkUpsertLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkUpsertLocationCustomAttributes) response, which contains a map of responses that each corresponds to an individual upsert request. */
export type BulkUpsertLocationCustomAttributesResponse = {
  /** A map of responses that correspond to individual upsert requests. Each response has the same ID as the corresponding request and contains either a `location_id` and `custom_attribute` or an `errors` field. */
  values?: { [key: string]: BulkUpsertLocationCustomAttributesResponseLocationCustomAttributeUpsertResponse | undefined };
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Represents a response for an individual upsert request in a [BulkUpsertLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkUpsertLocationCustomAttributes) operation. */
export type BulkUpsertLocationCustomAttributesResponseLocationCustomAttributeUpsertResponse = {
  /** The ID of the location associated with the custom attribute. */
  location_id?: string;
  /** The new or updated custom attribute. */
  custom_attribute?: CustomAttribute;
  /** Any errors that occurred while processing the individual request. */
  errors?: (Error)[];
};

/** The hours of operation for a location. */
export type BusinessHours = {
  /** The list of time periods during which the business is open. There can be at most 10 periods per day. */
  periods?: (BusinessHoursPeriod)[] | null;
};

/** Represents a period of time during which a business location is open. */
export type BusinessHoursPeriod = {
  /** The day of the week for this time period. See [DayOfWeek](#type-dayofweek) for possible values */
  day_of_week?: DayOfWeek;
  /** The start time of a business hours period, specified in local time using partial-time RFC 3339 format. For example, `8:30:00` for a period starting at 8:30 in the morning. Note that the seconds value is always :00, but it is appended for conformance to the RFC. */
  start_local_time?: string | null;
  /** The end time of a business hours period, specified in local time using partial-time RFC 3339 format. For example, `21:00:00` for a period ending at 9:00 in the evening. Note that the seconds value is always :00, but it is appended for conformance to the RFC. */
  end_local_time?: string | null;
};

/** Additional details about a Buy Now Pay Later payment type. */
export type BuyNowPayLaterDetails = {
  /** The brand used for the Buy Now Pay Later payment. The brand can be `AFTERPAY`, `CLEARPAY` or `UNKNOWN`. */
  brand?: string | null;
  /** Details about an Afterpay payment. These details are only populated if the `brand` is `AFTERPAY`. */
  afterpay_details?: AfterpayDetails;
  /** Details about a Clearpay payment. These details are only populated if the `brand` is `CLEARPAY`. */
  clearpay_details?: ClearpayDetails;
  /** Information about errors encountered during the payment. */
  errors?: (Error)[];
};

export type CalculateOrderRequest = {
  /** The order to be calculated. Expects the entire order, not a sparse update. */
  order: Order;
  /** Identifies one or more loyalty reward tiers to apply during the order calculation. The discounts defined by the reward tiers are added to the order only to preview the effect of applying the specified rewards. The rewards do not correspond to actual redemptions; that is, no `reward`s are created. Therefore, the reward `id`s are random strings used only to reference the reward tier. */
  proposed_rewards?: (OrderReward)[] | null;
};

export type CalculateOrderResponse = {
  /** The calculated version of the order provided in the request. */
  order?: Order;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Describes a `CancelInvoice` request. */
export type CancelInvoiceRequest = {
  /** The version of the [invoice](entity:Invoice) to cancel. If you do not know the version, you can call  [GetInvoice](api-endpoint:Invoices-GetInvoice) or [ListInvoices](api-endpoint:Invoices-ListInvoices). */
  version: number;
};

/** The response returned by the `CancelInvoice` request. */
export type CancelInvoiceResponse = {
  /** The canceled invoice. */
  invoice?: Invoice;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Describes a request to cancel a payment using [CancelPaymentByIdempotencyKey](api-endpoint:Payments-CancelPaymentByIdempotencyKey). */
export type CancelPaymentByIdempotencyKeyRequest = {
  /** The `idempotency_key` identifying the payment to be canceled. */
  idempotency_key: string;
};

/** Defines the response returned by [CancelPaymentByIdempotencyKey](api-endpoint:Payments-CancelPaymentByIdempotencyKey). On success, `errors` is empty. */
export type CancelPaymentByIdempotencyKeyResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Defines the response returned by [CancelPayment](api-endpoint:Payments-CancelPayment). */
export type CancelPaymentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The successfully canceled `Payment` object. */
  payment?: Payment;
};

/** Defines output parameters in a response from the  [CancelSubscription](api-endpoint:Subscriptions-CancelSubscription) endpoint. */
export type CancelSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The specified subscription scheduled for cancellation according to the action created by the request. */
  subscription?: Subscription;
  /** A list of a single `CANCEL` action scheduled for the subscription. */
  actions?: (SubscriptionAction)[];
};

/** Represents the payment details of a card to be used for payments. These details are determined by the payment token generated by Web Payments SDK. */
export type Card = {
  /** Unique ID for this card. Generated by Square. */
  id?: string;
  /** The card's brand. See [CardBrand](#type-cardbrand) for possible values */
  card_brand?: CardBrand;
  /** The last 4 digits of the card number. */
  last_4?: string;
  /** The expiration month of the associated card as an integer between 1 and 12. */
  exp_month?: number | null;
  /** The four-digit year of the card's expiration date. */
  exp_year?: number | null;
  /** The name of the cardholder. */
  cardholder_name?: string | null;
  /** The billing address for this card. `US` postal codes can be provided as a 5-digit zip code or 9-digit ZIP+4 (example: `12345-6789`). For a full list of field meanings by country, see [Working with Addresses](https://developer.squareup.com/docs/build-basics/common-data-types/working-with-addresses). */
  billing_address?: Address;
  /** Intended as a Square-assigned identifier, based on the card number, to identify the card across multiple locations within a single application. */
  fingerprint?: string;
  /** **Required** The ID of a [customer](entity:Customer) to be associated with the card. */
  customer_id?: string | null;
  /** The ID of the merchant associated with the card. */
  merchant_id?: string;
  /** An optional user-defined reference ID that associates this card with another entity in an external system. For example, a customer ID from an external customer management system. */
  reference_id?: string | null;
  /** Indicates whether or not a card can be used for payments. */
  enabled?: boolean;
  /** The type of the card. The Card object includes this field only in response to Payments API calls. See [CardType](#type-cardtype) for possible values */
  card_type?: CardType;
  /** Indicates whether the card is prepaid or not. See [CardPrepaidType](#type-cardprepaidtype) for possible values */
  prepaid_type?: CardPrepaidType;
  /** The first six digits of the card number, known as the Bank Identification Number (BIN). Only the Payments API returns this field. */
  bin?: string;
  /** Timestamp for when the card object was created on Square’s servers. In RFC 3339 format, e.g., "2016-09-04T23:59:33.123Z". */
  created_at?: string;
  /** Timestamp for when the card object was disabled on Square’s servers. In RFC 3339 format, e.g., "2016-09-04T23:59:33.123Z". */
  disabled_at?: string;
  /** Current version number of the card. Increments with each card update. Requests to update an existing Card object will be rejected unless the version in the request matches the current version for the Card. */
  version?: number;
  /** The card's co-brand if available. For example, an Afterpay virtual card would have a co-brand of AFTERPAY. See [CardCoBrand](#type-cardcobrand) for possible values */
  card_co_brand?: CardCoBrand;
  /** An alert from the issuing bank about the card status. Alerts can indicate whether future charges to the card are likely to fail. For more information, see [Manage Card on File Declines](https://developer.squareup.com/docs/cards-api/manage-card-on-file-declines).  This field is present only if there's an active issuer alert. See [IssuerAlert](#type-issueralert) for possible values */
  issuer_alert?: CardIssuerAlert;
  /** The timestamp of when the current issuer alert was received and processed, in RFC 3339 format.  This field is present only if there's an active issuer alert. */
  issuer_alert_at?: string;
  /** Indicates whether the card is linked to a Health Savings Account (HSA) or Flexible Spending Account (FSA), based on the card BIN. */
  hsa_fsa?: boolean;
};

/** Indicates a card's brand, such as `VISA` or `MASTERCARD`. */
export type CardBrand = "OTHER_BRAND" | "VISA" | "MASTERCARD" | "AMERICAN_EXPRESS" | "DISCOVER" | "DISCOVER_DINERS" | "JCB" | "CHINA_UNIONPAY" | "SQUARE_GIFT_CARD" | "SQUARE_CAPITAL_CARD" | "INTERAC" | "EFTPOS" | "FELICA" | "EBT" | "QUICPAY" | "ID" | "TRANSPORTATION_IC" | "CARNET";

/** Indicates the brand for a co-branded card. */
export type CardCoBrand = "UNKNOWN" | "AFTERPAY" | "CLEARPAY";

/** Indicates the type of issuer alert for a [card on file](entity:Card). */
export type CardIssuerAlert = "ISSUER_ALERT_CARD_CLOSED";

/** Reflects the current status of a card payment. Contains only non-confidential information. */
export type CardPaymentDetails = {
  /** The card payment's current state. The state can be AUTHORIZED, CAPTURED, VOIDED, or FAILED. */
  status?: string;
  /** The credit card's non-confidential details. */
  card?: Card;
  /** The method used to enter the card's details for the payment. The method can be `KEYED`, `SWIPED`, `EMV`, `ON_FILE`, or `CONTACTLESS`. */
  entry_method?: string;
  /** The status code returned from the Card Verification Value (CVV) check. The code can be `CVV_ACCEPTED`, `CVV_REJECTED`, or `CVV_NOT_CHECKED`. */
  cvv_status?: string;
  /** The status code returned from the Address Verification System (AVS) check. The code can be `AVS_ACCEPTED`, `AVS_REJECTED`, or `AVS_NOT_CHECKED`. */
  avs_status?: string;
  /** The status code returned by the card issuer that describes the payment's authorization status. */
  auth_result_code?: string;
  /** For EMV payments, the application ID identifies the EMV application used for the payment. */
  application_identifier?: string;
  /** For EMV payments, the human-readable name of the EMV application used for the payment. */
  application_name?: string;
  /** For EMV payments, the cryptogram generated for the payment. */
  application_cryptogram?: string;
  /** For EMV payments, the method used to verify the cardholder's identity. The method can be `PIN`, `SIGNATURE`, `PIN_AND_SIGNATURE`, `ON_DEVICE`, or `NONE`. */
  verification_method?: string;
  /** For EMV payments, the results of the cardholder verification. The result can be `SUCCESS`, `FAILURE`, or `UNKNOWN`. */
  verification_results?: string;
  /** The statement description sent to the card networks.  Note: The actual statement description varies and is likely to be truncated and appended with additional information on a per issuer basis. */
  statement_description?: string;
  /** __Deprecated__: Use `Payment.device_details` instead.  Details about the device that took the payment. */
  device_details?: DeviceDetails;
  /** The timeline for card payments. */
  card_payment_timeline?: CardPaymentTimeline;
  /** Whether the card must be physically present for the payment to be refunded.  If set to `true`, the card must be present. */
  refund_requires_card_presence?: boolean;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** Additional information about a card_surcharge on the payment. */
  applied_card_surcharge_details?: CardSurchargeDetails;
  /** The type of digital wallet used for this card payment, if applicable. Currently only populated for in-person Apple Pay payments. Detection has no false positives but may have false negatives (some Apple Pay payments may not be detected).  For payments with `source_type` of `WALLET`, see `DigitalWalletDetails` instead.  Values: `APPLE_PAY` */
  wallet_type?: string;
};

/** The timeline for card payments. */
export type CardPaymentTimeline = {
  /** The timestamp when the payment was authorized, in RFC 3339 format. */
  authorized_at?: string | null;
  /** The timestamp when the payment was captured, in RFC 3339 format. */
  captured_at?: string | null;
  /** The timestamp when the payment was voided, in RFC 3339 format. */
  voided_at?: string | null;
};

/** Indicates a card's prepaid type, such as `NOT_PREPAID` or `PREPAID`. */
export type CardPrepaidType = "UNKNOWN_PREPAID_TYPE" | "NOT_PREPAID" | "PREPAID";

/** Details related to an attempt to apply a card surcharge to this payment.  When surcharge eligibility is not known in advance, such as when the card type (debit or credit) is required to make the eligibility determination, proposed_card_surcharge_money and proposed_additional_amount_money will match the values in the request, while card_surcharge_money and additional_amount_money are present only when the payment has a surcharge applied. */
export type CardSurchargeDetails = {
  /** A specific surcharge levied by the merchant, if a card payment is used, instead of cash or some other payment type. Should only include the base surcharge amount. Any additional fees related to the surcharge (e.g. taxes on the surcharge) should only be included in the additional_amount_money. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts). The currency code must match the currency associated with the business that is accepting the payment. */
  card_surcharge_money?: Money;
};

/** Indicates a card's type, such as `CREDIT` or `DEBIT`. */
export type CardType = "UNKNOWN_CARD_TYPE" | "CREDIT" | "DEBIT";

/** Additional details about `WALLET` type payments with the `brand` of `CASH_APP`. */
export type CashAppDetails = {
  /** The name of the Cash App account holder. */
  buyer_full_name?: string | null;
  /** The country of the Cash App account holder, in ISO 3166-1-alpha-2 format.  For possible values, see [Country](entity:Country). */
  buyer_country_code?: string | null;
  /** $Cashtag of the Cash App account holder. */
  buyer_cashtag?: string;
};

/** Stores details about a cash payment. Contains only non-confidential information. For more information, see  [Take Cash Payments](https://developer.squareup.com/docs/payments-api/take-payments/cash-payments). */
export type CashPaymentDetails = {
  /** The amount and currency of the money supplied by the buyer. */
  buyer_supplied_money: Money;
  /** The amount of change due back to the buyer.  This read-only field is calculated from the `amount_money` and `buyer_supplied_money` fields. */
  change_back_money?: Money;
};

/** Represents a time period of availability. */
export type CatalogAvailabilityPeriod = {
  /** The start time of an availability period, specified in local time using partial-time RFC 3339 format. For example, `8:30:00` for a period starting at 8:30 in the morning. Note that the seconds value is always :00, but it is appended for conformance to the RFC. */
  start_local_time?: string | null;
  /** The end time of an availability period, specified in local time using partial-time RFC 3339 format. For example, `21:00:00` for a period ending at 9:00 in the evening. Note that the seconds value is always :00, but it is appended for conformance to the RFC. */
  end_local_time?: string | null;
  /** The day of the week for this availability period. See [DayOfWeek](#type-dayofweek) for possible values */
  day_of_week?: DayOfWeek;
};

/** A category to which a `CatalogItem` instance belongs. */
export type CatalogCategory = {
  /** The category name. This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points. */
  name?: string | null;
  /** The IDs of images associated with this `CatalogCategory` instance. Currently these images are not displayed by Square, but are free to be displayed in 3rd party applications. */
  image_ids?: (string)[] | null;
  /** The type of the category. See [CatalogCategoryType](#type-catalogcategorytype) for possible values */
  category_type?: CatalogCategoryType;
  /** The parent category of this category instance. This includes the parent category ID and an ordinal value that determines the category's relative position among sibling categories with the same parent. */
  parent_category?: CatalogObjectCategory;
  /** Indicates whether a category is a top level category, which does not have any parent_category. */
  is_top_level?: boolean | null;
  /** A list of IDs representing channels, such as a Square Online site, where the category can be made visible. */
  channels?: (string)[] | null;
  /** The IDs of the `CatalogAvailabilityPeriod` objects associated with the category. */
  availability_period_ids?: (string)[] | null;
  /** Indicates whether the category is visible (`true`) or hidden (`false`) on all of the seller's Square Online sites. */
  online_visibility?: boolean | null;
  /** The top-level category in a category hierarchy. */
  root_category?: string;
  /** The SEO data for a seller's Square Online store. */
  ecom_seo_data?: CatalogEcomSeoData;
  /** The path from the category to its root category. The first node of the path is the parent of the category and the last is the root category. The path is empty if the category is a root category. */
  path_to_root?: (CategoryPathToRootNode)[] | null;
};

/** Indicates the type of a category. */
export type CatalogCategoryType = "REGULAR_CATEGORY" | "MENU_CATEGORY" | "KITCHEN_CATEGORY";

/** Contains information defining a custom attribute. Custom attributes are intended to store additional information about a catalog object or to associate a catalog object with an entity in another system. Do not use custom attributes to store any sensitive information (personally identifiable information, card details, etc.). [Read more about custom attributes](https://developer.squareup.com/docs/catalog-api/add-custom-attributes) */
export type CatalogCustomAttributeDefinition = {
  /** The type of this custom attribute. Cannot be modified after creation. Required. See [CatalogCustomAttributeDefinitionType](#type-catalogcustomattributedefinitiontype) for possible values */
  type: CatalogCustomAttributeDefinitionType;
  /**  The name of this definition for API and seller-facing UI purposes. The name must be unique within the (merchant, application) pair. Required. May not be empty and may not exceed 255 characters. Can be modified after creation. */
  name: string;
  /** Seller-oriented description of the meaning of this Custom Attribute, any constraints that the seller should observe, etc. May be displayed as a tooltip in Square UIs. */
  description?: string | null;
  /** __Read only.__ Contains information about the application that created this custom attribute definition. */
  source_application?: SourceApplication;
  /** The set of `CatalogObject` types that this custom atttribute may be applied to. Currently, only `ITEM`, `ITEM_VARIATION`, `MODIFIER`, `MODIFIER_LIST`, and `CATEGORY` are allowed. At least one type must be included. See [CatalogObjectType](#type-catalogobjecttype) for possible values */
  allowed_object_types: (CatalogObjectType)[];
  /** The visibility of a custom attribute in seller-facing UIs (including Square Point of Sale applications and Square Dashboard). May be modified. See [CatalogCustomAttributeDefinitionSellerVisibility](#type-catalogcustomattributedefinitionsellervisibility) for possible values */
  seller_visibility?: CatalogCustomAttributeDefinitionSellerVisibility;
  /** The visibility of a custom attribute to applications other than the application that created the attribute. See [CatalogCustomAttributeDefinitionAppVisibility](#type-catalogcustomattributedefinitionappvisibility) for possible values */
  app_visibility?: CatalogCustomAttributeDefinitionAppVisibility;
  /** Optionally, populated when `type` = `STRING`, unset otherwise. */
  string_config?: CatalogCustomAttributeDefinitionStringConfig;
  /** Optionally, populated when `type` = `NUMBER`, unset otherwise. */
  number_config?: CatalogCustomAttributeDefinitionNumberConfig;
  /** Populated when `type` is set to `SELECTION`, unset otherwise. */
  selection_config?: CatalogCustomAttributeDefinitionSelectionConfig;
  /** The number of custom attributes that reference this custom attribute definition. Set by the server in response to a ListCatalog request with `include_counts` set to `true`.  If the actual count is greater than 100, `custom_attribute_usage_count` will be set to `100`. */
  custom_attribute_usage_count?: number;
  /** The name of the desired custom attribute key that can be used to access the custom attribute value on catalog objects. Cannot be modified after the custom attribute definition has been created. Must be between 1 and 60 characters, and may only contain the characters `[a-zA-Z0-9_-]`. */
  key?: string | null;
};

/** Defines the visibility of a custom attribute to applications other than their creating application. */
export type CatalogCustomAttributeDefinitionAppVisibility = "APP_VISIBILITY_HIDDEN" | "APP_VISIBILITY_READ_ONLY" | "APP_VISIBILITY_READ_WRITE_VALUES";

export type CatalogCustomAttributeDefinitionNumberConfig = {
  /** An integer between 0 and 5 that represents the maximum number of positions allowed after the decimal in number custom attribute values For example:  - if the precision is 0, the quantity can be 1, 2, 3, etc. - if the precision is 1, the quantity can be 0.1, 0.2, etc. - if the precision is 2, the quantity can be 0.01, 0.12, etc.  Default: 5 */
  precision?: number | null;
};

/** Configuration associated with `SELECTION`-type custom attribute definitions. */
export type CatalogCustomAttributeDefinitionSelectionConfig = {
  /** The maximum number of selections that can be set. The maximum value for this attribute is 100. The default value is 1. The value can be modified, but changing the value will not affect existing custom attribute values on objects. Clients need to handle custom attributes with more selected values than allowed by this limit. */
  max_allowed_selections?: number | null;
  /** The set of valid `CatalogCustomAttributeSelections`. Up to a maximum of 100 selections can be defined. Can be modified. */
  allowed_selections?: (CatalogCustomAttributeDefinitionSelectionConfigCustomAttributeSelection)[] | null;
};

/** A named selection for this `SELECTION`-type custom attribute definition. */
export type CatalogCustomAttributeDefinitionSelectionConfigCustomAttributeSelection = {
  /** Unique ID set by Square. */
  uid?: string | null;
  /** Selection name, unique within `allowed_selections`. */
  name: string;
};

/** Defines the visibility of a custom attribute to sellers in Square client applications, Square APIs or in Square UIs (including Square Point of Sale applications and Square Dashboard). */
export type CatalogCustomAttributeDefinitionSellerVisibility = "SELLER_VISIBILITY_HIDDEN" | "SELLER_VISIBILITY_READ_WRITE_VALUES";

/** Configuration associated with Custom Attribute Definitions of type `STRING`. */
export type CatalogCustomAttributeDefinitionStringConfig = {
  /** If true, each Custom Attribute instance associated with this Custom Attribute Definition must have a unique value within the seller's catalog. For example, this may be used for a value like a SKU that should not be duplicated within a seller's catalog. May not be modified after the definition has been created. */
  enforce_uniqueness?: boolean | null;
};

/** Defines the possible types for a custom attribute. */
export type CatalogCustomAttributeDefinitionType = "STRING" | "BOOLEAN" | "NUMBER" | "SELECTION";

/** An instance of a custom attribute. Custom attributes can be defined and added to `ITEM` and `ITEM_VARIATION` type catalog objects. [Read more about custom attributes](https://developer.squareup.com/docs/catalog-api/add-custom-attributes). */
export type CatalogCustomAttributeValue = {
  /** The name of the custom attribute. */
  name?: string | null;
  /** The string value of the custom attribute.  Populated if `type` = `STRING`. */
  string_value?: string | null;
  /** The id of the [CatalogCustomAttributeDefinition](entity:CatalogCustomAttributeDefinition) this value belongs to. */
  custom_attribute_definition_id?: string;
  /** A copy of type from the associated `CatalogCustomAttributeDefinition`. See [CatalogCustomAttributeDefinitionType](#type-catalogcustomattributedefinitiontype) for possible values */
  type?: CatalogCustomAttributeDefinitionType;
  /** Populated if `type` = `NUMBER`. Contains a string representation of a decimal number, using a `.` as the decimal separator. */
  number_value?: string | null;
  /** A `true` or `false` value. Populated if `type` = `BOOLEAN`. */
  boolean_value?: boolean | null;
  /** One or more choices from `allowed_selections`. Populated if `type` = `SELECTION`. */
  selection_uid_values?: (string)[] | null;
  /** If the associated `CatalogCustomAttributeDefinition` object is defined by another application, this key is prefixed by the defining application ID. For example, if the CatalogCustomAttributeDefinition has a key attribute of "cocoa_brand" and the defining application ID is "abcd1234", this key is "abcd1234:cocoa_brand" when the application making the request is different from the application defining the custom attribute definition. Otherwise, the key is simply "cocoa_brand". */
  key?: string;
};

/** A discount applicable to items. */
export type CatalogDiscount = {
  /** The discount name. This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points. */
  name?: string | null;
  /** Indicates whether the discount is a fixed amount or percentage, or entered at the time of sale. See [CatalogDiscountType](#type-catalogdiscounttype) for possible values */
  discount_type?: CatalogDiscountType;
  /** The percentage of the discount as a string representation of a decimal number, using a `.` as the decimal separator and without a `%` sign. A value of `7.5` corresponds to `7.5%`. Specify a percentage of `0` if `discount_type` is `VARIABLE_PERCENTAGE`.  Do not use this field for amount-based or variable discounts. */
  percentage?: string | null;
  /** The amount of the discount. Specify an amount of `0` if `discount_type` is `VARIABLE_AMOUNT`.  Do not use this field for percentage-based or variable discounts. */
  amount_money?: Money;
  /** Indicates whether a mobile staff member needs to enter their PIN to apply the discount to a payment in the Square Point of Sale app. */
  pin_required?: boolean | null;
  /** The color of the discount display label in the Square Point of Sale app. This must be a valid hex color code. */
  label_color?: string | null;
  /** Indicates whether this discount should reduce the price used to calculate tax.  Most discounts should use `MODIFY_TAX_BASIS`. However, in some circumstances taxes must be calculated based on an item's price, ignoring a particular discount. For example, in many US jurisdictions, a manufacturer coupon or instant rebate reduces the price a customer pays but does not reduce the sale price used to calculate how much sales tax is due. In this case, the discount representing that manufacturer coupon should have `DO_NOT_MODIFY_TAX_BASIS` for this field.  If you are unsure whether you need to use this field, consult your tax professional. See [CatalogDiscountModifyTaxBasis](#type-catalogdiscountmodifytaxbasis) for possible values */
  modify_tax_basis?: CatalogDiscountModifyTaxBasis;
  /** For a percentage discount, the maximum absolute value of the discount. For example, if a 50% discount has a `maximum_amount_money` of $20, a $100 purchase will yield a $20 discount, not a $50 discount. */
  maximum_amount_money?: Money;
};

export type CatalogDiscountModifyTaxBasis = "MODIFY_TAX_BASIS" | "DO_NOT_MODIFY_TAX_BASIS";

/** How to apply a CatalogDiscount to a CatalogItem. */
export type CatalogDiscountType = "FIXED_PERCENTAGE" | "FIXED_AMOUNT" | "VARIABLE_PERCENTAGE" | "VARIABLE_AMOUNT";

/** SEO data for for a seller's Square Online store. */
export type CatalogEcomSeoData = {
  /** The SEO title used for the Square Online store. */
  page_title?: string | null;
  /** The SEO description used for the Square Online store. */
  page_description?: string | null;
  /** The SEO permalink used for the Square Online store. */
  permalink?: string | null;
};

/** A mapping between a temporary client-supplied ID and a permanent server-generated ID.  When calling [UpsertCatalogObject](api-endpoint:Catalog-UpsertCatalogObject) or [BatchUpsertCatalogObjects](api-endpoint:Catalog-BatchUpsertCatalogObjects) to create a [CatalogObject](entity:CatalogObject) instance, you can supply a temporary ID for the to-be-created object, especially when the object is to be referenced elsewhere in the same request body. This temporary ID can be any string unique within the call, but must be prefixed by "#".  After the request is submitted and the object created, a permanent server-generated ID is assigned to the new object. The permanent ID is unique across the Square catalog. */
export type CatalogIdMapping = {
  /** The client-supplied temporary `#`-prefixed ID for a new `CatalogObject`. */
  client_object_id?: string | null;
  /** The permanent ID for the CatalogObject created by the server. */
  object_id?: string | null;
};

/** An image file to use in Square catalogs. It can be associated with `CatalogItem`, `CatalogItemVariation`, `CatalogCategory`, and `CatalogModifierList` objects. Only the images on items and item variations are exposed in Dashboard. Only the first image on an item is displayed in Square Point of Sale (SPOS). Images on items and variations are displayed through Square Online Store. Images on other object types are for use by 3rd party application developers. */
export type CatalogImage = {
  /** The internal name to identify this image in calls to the Square API. This is a searchable attribute for use in applicable query filters using the [SearchCatalogObjects](api-endpoint:Catalog-SearchCatalogObjects). It is not unique and should not be shown in a buyer facing context. */
  name?: string | null;
  /** The URL of this image, generated by Square after an image is uploaded using the [CreateCatalogImage](api-endpoint:Catalog-CreateCatalogImage) endpoint. To modify the image, use the UpdateCatalogImage endpoint. Do not change the URL field. */
  url?: string | null;
  /** A caption that describes what is shown in the image. Displayed in the Square Online Store. This is a searchable attribute for use in applicable query filters using the [SearchCatalogObjects](api-endpoint:Catalog-SearchCatalogObjects). */
  caption?: string | null;
  /** The immutable order ID for this image object created by the Photo Studio service in Square Online Store. */
  photo_studio_order_id?: string | null;
};

export type CatalogInfoResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** Limits that apply to this API. */
  limits?: CatalogInfoResponseLimits;
  /** Names and abbreviations for standard units. */
  standard_unit_description_group?: StandardUnitDescriptionGroup;
};

export type CatalogInfoResponseLimits = {
  /** The maximum number of objects that may appear within a single batch in a `/v2/catalog/batch-upsert` request. */
  batch_upsert_max_objects_per_batch?: number | null;
  /** The maximum number of objects that may appear across all batches in a `/v2/catalog/batch-upsert` request. */
  batch_upsert_max_total_objects?: number | null;
  /** The maximum number of object IDs that may appear in a `/v2/catalog/batch-retrieve` request. */
  batch_retrieve_max_object_ids?: number | null;
  /** The maximum number of results that may be returned in a page of a `/v2/catalog/search` response. */
  search_max_page_limit?: number | null;
  /** The maximum number of object IDs that may be included in a single `/v2/catalog/batch-delete` request. */
  batch_delete_max_object_ids?: number | null;
  /** The maximum number of item IDs that may be included in a single `/v2/catalog/update-item-taxes` request. */
  update_item_taxes_max_item_ids?: number | null;
  /** The maximum number of tax IDs to be enabled that may be included in a single `/v2/catalog/update-item-taxes` request. */
  update_item_taxes_max_taxes_to_enable?: number | null;
  /** The maximum number of tax IDs to be disabled that may be included in a single `/v2/catalog/update-item-taxes` request. */
  update_item_taxes_max_taxes_to_disable?: number | null;
  /** The maximum number of item IDs that may be included in a single `/v2/catalog/update-item-modifier-lists` request. */
  update_item_modifier_lists_max_item_ids?: number | null;
  /** The maximum number of modifier list IDs to be enabled that may be included in a single `/v2/catalog/update-item-modifier-lists` request. */
  update_item_modifier_lists_max_modifier_lists_to_enable?: number | null;
  /** The maximum number of modifier list IDs to be disabled that may be included in a single `/v2/catalog/update-item-modifier-lists` request. */
  update_item_modifier_lists_max_modifier_lists_to_disable?: number | null;
};

/** A [CatalogObject](entity:CatalogObject) instance of the `ITEM` type, also referred to as an item, in the catalog. */
export type CatalogItem = {
  /** The item's name. This is a searchable attribute for use in applicable query filters, its value must not be empty, and the length is of Unicode code points. */
  name?: string | null;
  /** The item's description. This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points.  Deprecated at 2022-07-20, this field is planned to retire in 6 months. You should migrate to use `description_html` to set the description of the [CatalogItem](entity:CatalogItem) instance.  The `description` and `description_html` field values are kept in sync. If you try to set the both fields, the `description_html` text value overwrites the `description` value. Updates in one field are also reflected in the other, except for when you use an early version before Square API 2022-07-20 and `description_html` is set to blank, setting the `description` value to null does not nullify `description_html`. */
  description?: string | null;
  /** The text of the item's display label in the Square Point of Sale app. Only up to the first five characters of the string are used. This attribute is searchable, and its value length is of Unicode code points. */
  abbreviation?: string | null;
  /** The color of the item's display label in the Square Point of Sale app. This must be a valid hex color code. */
  label_color?: string | null;
  /** Indicates whether the item is taxable (`true`) or non-taxable (`false`). Default is `true`. */
  is_taxable?: boolean | null;
  /** The ID of the item's category, if any. Deprecated since 2023-12-13. Use `CatalogItem.categories`, instead. */
  category_id?: string | null;
  /** The override to a product name to display to users */
  buyer_facing_name?: string | null;
  /** A set of IDs indicating the taxes enabled for this item. When updating an item, any taxes listed here will be added to the item. Taxes may also be added to or deleted from an item using `UpdateItemTaxes`. */
  tax_ids?: (string)[] | null;
  /** A set of `CatalogItemModifierListInfo` objects representing the modifier lists that apply to this item, along with the overrides and min and max limits that are specific to this item. Modifier lists may also be added to or deleted from an item using `UpdateItemModifierLists`. */
  modifier_list_info?: (CatalogItemModifierListInfo)[] | null;
  /** A list of [CatalogItemVariation](entity:CatalogItemVariation) objects for this item. An item must have at least one variation. */
  variations?: (CatalogObject)[] | null;
  /** The product type of the item. Once set, the `product_type` value cannot be modified.  Items of the `LEGACY_SQUARE_ONLINE_SERVICE` and `LEGACY_SQUARE_ONLINE_MEMBERSHIP` product types can be updated but cannot be created using the API. See [CatalogItemProductType](#type-catalogitemproducttype) for possible values */
  product_type?: CatalogItemProductType;
  /** If `false`, the Square Point of Sale app will present the `CatalogItem`'s details screen immediately, allowing the merchant to choose `CatalogModifier`s before adding the item to the cart.  This is the default behavior.  If `true`, the Square Point of Sale app will immediately add the item to the cart with the pre-selected modifiers, and merchants can edit modifiers by drilling down onto the item's details.  Third-party clients are encouraged to implement similar behaviors. */
  skip_modifier_screen?: boolean | null;
  /** List of item options IDs for this item. Used to manage and group item variations in a specified order.  Maximum: 6 item options. */
  item_options?: (CatalogItemOptionForItem)[] | null;
  /** Deprecated. A URI pointing to a published e-commerce product page for the Item. */
  ecom_uri?: string | null;
  /** Deprecated. A comma-separated list of encoded URIs pointing to a set of published e-commerce images for the Item. */
  ecom_image_uris?: (string)[] | null;
  /** The IDs of images associated with this `CatalogItem` instance. These images will be shown to customers in Square Online Store. The first image will show up as the icon for this item in POS. */
  image_ids?: (string)[] | null;
  /** A name to sort the item by. If this name is unspecified, namely, the `sort_name` field is absent, the regular `name` field is used for sorting. Its value must not be empty.  It is currently supported for sellers of the Japanese locale only. */
  sort_name?: string | null;
  /** The list of categories to which this item belongs. Each entry includes the category ID and an ordinal value that determines the item's relative position within that category. */
  categories?: (CatalogObjectCategory)[] | null;
  /** The item's description as expressed in valid HTML elements. The length of this field value, including those of HTML tags, is of Unicode points. With application query filters, the text values of the HTML elements and attributes are searchable. Invalid or unsupported HTML elements or attributes are ignored.  Supported HTML elements include: - `a`: Link. Supports linking to website URLs, email address, and telephone numbers. - `b`, `strong`:  Bold text - `br`: Line break - `code`: Computer code - `div`: Section - `h1-h6`: Headings - `i`, `em`: Italics - `li`: List element - `ol`: Numbered list - `p`: Paragraph - `ul`: Bullet list - `u`: Underline   Supported HTML attributes include: - `align`: Alignment of the text content - `href`: Link destination - `rel`: Relationship between link's target and source - `target`: Place to open the linked document */
  description_html?: string | null;
  /** A server-generated plaintext version of the `description_html` field, without formatting tags. */
  description_plaintext?: string;
  /** (Optional) Name that the restaurant wants to display to their kitchen workers instead of the customer-facing name. e.g., customer name might be "Big John's Mega Burger" and the kitchen name is "12oz beef burger" */
  kitchen_name?: string | null;
  /** A list of IDs representing channels, such as a Square Online site, where the item can be made visible or available. This field is read only and cannot be edited. */
  channels?: (string)[] | null;
  /** Indicates whether this item is archived (`true`) or not (`false`). */
  is_archived?: boolean | null;
  /** The SEO data for a seller's Square Online store. */
  ecom_seo_data?: CatalogEcomSeoData;
  /** The food and beverage-specific details for the `FOOD_AND_BEV` item. */
  food_and_beverage_details?: CatalogItemFoodAndBeverageDetails;
  /** The item's reporting category. */
  reporting_category?: CatalogObjectCategory;
  /** Indicates whether this item is alcoholic (`true`) or not (`false`). */
  is_alcoholic?: boolean | null;
};

/** The food and beverage-specific details of a `FOOD_AND_BEV` item. */
export type CatalogItemFoodAndBeverageDetails = {
  /** The calorie count (in the unit of kcal) for the `FOOD_AND_BEV` type of items. */
  calorie_count?: number | null;
  /** The dietary preferences for the `FOOD_AND_BEV` item. */
  dietary_preferences?: (CatalogItemFoodAndBeverageDetailsDietaryPreference)[] | null;
  /** The ingredients for the `FOOD_AND_BEV` type item. */
  ingredients?: (CatalogItemFoodAndBeverageDetailsIngredient)[] | null;
};

/** Dietary preferences that can be assigned to an `FOOD_AND_BEV` item and its ingredients. */
export type CatalogItemFoodAndBeverageDetailsDietaryPreference = {
  /** The dietary preference type. Supported values include `STANDARD` and `CUSTOM` as specified in `FoodAndBeverageDetails.DietaryPreferenceType`. See [DietaryPreferenceType](#type-dietarypreferencetype) for possible values */
  type?: CatalogItemFoodAndBeverageDetailsDietaryPreferenceType;
  /** The name of the dietary preference from a standard pre-defined list. This should be null if it's a custom dietary preference. See [StandardDietaryPreference](#type-standarddietarypreference) for possible values */
  standard_name?: CatalogItemFoodAndBeverageDetailsDietaryPreferenceStandardDietaryPreference;
  /** The name of a user-defined custom dietary preference. This should be null if it's a standard dietary preference. */
  custom_name?: string | null;
};

/** Standard dietary preferences for food and beverage items that are recommended on item creation. */
export type CatalogItemFoodAndBeverageDetailsDietaryPreferenceStandardDietaryPreference = "DAIRY_FREE" | "GLUTEN_FREE" | "HALAL" | "KOSHER" | "NUT_FREE" | "VEGAN" | "VEGETARIAN";

/** The type of dietary preference for the `FOOD_AND_BEV` type of items and integredients. */
export type CatalogItemFoodAndBeverageDetailsDietaryPreferenceType = "STANDARD" | "CUSTOM";

/** Describes the ingredient used in a `FOOD_AND_BEV` item. */
export type CatalogItemFoodAndBeverageDetailsIngredient = {
  /** The dietary preference type of the ingredient. Supported values include `STANDARD` and `CUSTOM` as specified in `FoodAndBeverageDetails.DietaryPreferenceType`. See [DietaryPreferenceType](#type-dietarypreferencetype) for possible values */
  type?: CatalogItemFoodAndBeverageDetailsDietaryPreferenceType;
  /** The name of the ingredient from a standard pre-defined list. This should be null if it's a custom dietary preference. See [StandardIngredient](#type-standardingredient) for possible values */
  standard_name?: CatalogItemFoodAndBeverageDetailsIngredientStandardIngredient;
  /** The name of a custom user-defined ingredient. This should be null if it's a standard dietary preference. */
  custom_name?: string | null;
};

/** Standard ingredients for food and beverage items that are recommended on item creation. */
export type CatalogItemFoodAndBeverageDetailsIngredientStandardIngredient = "CELERY" | "CRUSTACEANS" | "EGGS" | "FISH" | "GLUTEN" | "LUPIN" | "MILK" | "MOLLUSCS" | "MUSTARD" | "PEANUTS" | "SESAME" | "SOY" | "SULPHITES" | "TREE_NUTS";

/** Controls how a modifier list is applied to a specific item. This object allows for item-specific customization of modifier list behavior and provides the ability to override global modifier list settings. */
export type CatalogItemModifierListInfo = {
  /** The ID of the `CatalogModifierList` controlled by this `CatalogModifierListInfo`. */
  modifier_list_id: string;
  /** A set of `CatalogModifierOverride` objects that override default modifier settings for this item. */
  modifier_overrides?: (CatalogModifierOverride)[] | null;
  /** The minimum number of modifiers that must be selected from this modifier list. Values:  - 0: No selection is required. - -1: Default value, the attribute was not set by the client. When `max_selected_modifiers` is also -1, use the minimum and maximum selection values set on the `CatalogItemModifierList`. - &gt;0: The required minimum modifier selections. This can be larger than the total `CatalogModifiers` when `allow_quantities` is enabled. - &lt; -1: Invalid. Treated as no selection required. */
  min_selected_modifiers?: number | null;
  /** The maximum number of modifiers that can be selected. Values:  - 0: No maximum limit. - -1: Default value, the attribute was not set by the client. When `min_selected_modifiers` is also -1, use the minimum and maximum selection values set on the `CatalogItemModifierList`. - &gt;0: The maximum total modifier selections. This can be larger than the total `CatalogModifiers` when `allow_quantities` is enabled. - &lt; -1: Invalid. Treated as no maximum limit. */
  max_selected_modifiers?: number | null;
  /** If `true`, enable this `CatalogModifierList`. The default value is `true`. */
  enabled?: boolean | null;
  /** The position of this `CatalogItemModifierListInfo` object within the `modifier_list_info` list applied to a `CatalogItem` instance. */
  ordinal?: number | null;
  /** Controls whether multiple quantities of the same modifier can be selected for this item. - `YES` means that every modifier in the `CatalogModifierList` can have multiple quantities selected for this item. - `NO` means that each modifier in the `CatalogModifierList` can be selected only once for this item. - `NOT_SET` means that the `allow_quantities` setting on the `CatalogModifierList` is obeyed. See [CatalogModifierToggleOverrideType](#type-catalogmodifiertoggleoverridetype) for possible values */
  allow_quantities?: CatalogModifierToggleOverrideType;
  /** Controls whether conversational mode is enabled for modifiers on this item.  - `YES` means conversational mode is enabled for every modifier in the `CatalogModifierList`. - `NO` means that conversational mode is not enabled for any modifier in the `CatalogModifierList`. - `NOT_SET` means that conversational mode is not enabled for any modifier in the `CatalogModifierList`. See [CatalogModifierToggleOverrideType](#type-catalogmodifiertoggleoverridetype) for possible values */
  is_conversational?: CatalogModifierToggleOverrideType;
  /** Controls whether all modifiers for this item are hidden from customer receipts. - `YES` means that all modifiers in the `CatalogModifierList` are hidden from customer receipts for this item. - `NO` means that all modifiers in the `CatalogModifierList` are visible on customer receipts for this item. - `NOT_SET` means that the `hidden_from_customer` setting on the `CatalogModifierList` is obeyed. See [CatalogModifierToggleOverrideType](#type-catalogmodifiertoggleoverridetype) for possible values */
  hidden_from_customer_override?: CatalogModifierToggleOverrideType;
};

/** A group of variations for a `CatalogItem`. */
export type CatalogItemOption = {
  /** The item option's display name for the seller. Must be unique across all item options. This is a searchable attribute for use in applicable query filters. */
  name?: string | null;
  /** The item option's display name for the customer. This is a searchable attribute for use in applicable query filters. */
  display_name?: string | null;
  /** The item option's human-readable description. Displayed in the Square Point of Sale app for the seller and in the Online Store or on receipts for the buyer. This is a searchable attribute for use in applicable query filters. */
  description?: string | null;
  /** If true, display colors for entries in `values` when present. */
  show_colors?: boolean | null;
  /** A list of CatalogObjects containing the `CatalogItemOptionValue`s for this item. */
  values?: (CatalogObject)[] | null;
};

/** An option that can be assigned to an item. For example, a t-shirt item may offer a color option or a size option. */
export type CatalogItemOptionForItem = {
  /** The unique id of the item option, used to form the dimensions of the item option matrix in a specified order. */
  item_option_id?: string | null;
};

/** An enumerated value that can link a `CatalogItemVariation` to an item option as one of its item option values. */
export type CatalogItemOptionValue = {
  /** Unique ID of the associated item option. */
  item_option_id?: string | null;
  /** Name of this item option value. This is a searchable attribute for use in applicable query filters. */
  name?: string | null;
  /** A human-readable description for the option value. This is a searchable attribute for use in applicable query filters. */
  description?: string | null;
  /** The HTML-supported hex color for the item option (e.g., "#ff8d4e85"). Only displayed if `show_colors` is enabled on the parent `ItemOption`. When left unset, `color` defaults to white ("#ffffff") when `show_colors` is enabled on the parent `ItemOption`. */
  color?: string | null;
  /** Determines where this option value appears in a list of option values. */
  ordinal?: number | null;
};

/** A `CatalogItemOptionValue` links an item variation to an item option as an item option value. For example, a t-shirt item may offer a color option and a size option. An item option value would represent each variation of t-shirt: For example, "Color:Red, Size:Small" or "Color:Blue, Size:Medium". */
export type CatalogItemOptionValueForItemVariation = {
  /** The unique id of an item option. */
  item_option_id?: string | null;
  /** The unique id of the selected value for the item option. */
  item_option_value_id?: string | null;
};

/** The type of a CatalogItem. Connect V2 only allows the creation of `REGULAR` or `APPOINTMENTS_SERVICE` items. */
export type CatalogItemProductType = "REGULAR" | "GIFT_CARD" | "APPOINTMENTS_SERVICE" | "FOOD_AND_BEV" | "EVENT" | "DIGITAL" | "DONATION" | "LEGACY_SQUARE_ONLINE_SERVICE" | "LEGACY_SQUARE_ONLINE_MEMBERSHIP";

/** An item variation, representing a product for sale, in the Catalog object model. Each [item](entity:CatalogItem) must have at least one item variation and can have at most 250 item variations.  An item variation can be sellable, stockable, or both if it has a unit of measure for its count for the sold number of the variation, the stocked number of the variation, or both. For example, when a variation representing wine is stocked and sold by the bottle, the variation is both stockable and sellable. But when a variation of the wine is sold by the glass, the sold units cannot be used as a measure of the stocked units. This by-the-glass variation is sellable, but not stockable. To accurately keep track of the wine's inventory count at any time, the sellable count must be converted to stockable count. Typically, the seller defines this unit conversion. For example, 1 bottle equals 5 glasses. The Square API exposes the `stockable_conversion` property on the variation to specify the conversion. Thus, when two glasses of the wine are sold, the sellable count decreases by 2, and the stockable count automatically decreases by 0.4 bottle according to the conversion. */
export type CatalogItemVariation = {
  /** The ID of the `CatalogItem` associated with this item variation. */
  item_id?: string | null;
  /** The item variation's name. This is a searchable attribute for use in applicable query filters.  Its value has a maximum length of 255 Unicode code points. However, when the parent [item](entity:CatalogItem) uses [item options](entity:CatalogItemOption), this attribute is auto-generated, read-only, and can be longer than 255 Unicode code points. */
  name?: string | null;
  /** The item variation's SKU, if any. This is a searchable attribute for use in applicable query filters. */
  sku?: string | null;
  /** The universal product code (UPC) of the item variation, if any. This is a searchable attribute for use in applicable query filters.  The value of this attribute should be a number of 12-14 digits long.  This restriction is enforced on the Square Seller Dashboard, Square Point of Sale or Retail Point of Sale apps, where this attribute shows in the GTIN field. If a non-compliant UPC value is assigned to this attribute using the API, the value is not editable on the Seller Dashboard, Square Point of Sale or Retail Point of Sale apps unless it is updated to fit the expected format. */
  upc?: string | null;
  /** The order in which this item variation should be displayed. This value is read-only. On writes, the ordinal for each item variation within a parent `CatalogItem` is set according to the item variations's position. On reads, the value is not guaranteed to be sequential or unique. */
  ordinal?: number;
  /** Indicates whether the item variation's price is fixed or determined at the time of sale. See [CatalogPricingType](#type-catalogpricingtype) for possible values */
  pricing_type?: CatalogPricingType;
  /** The item variation's price, if fixed pricing is used. */
  price_money?: Money;
  /** Per-location price and inventory overrides. */
  location_overrides?: (ItemVariationLocationOverrides)[] | null;
  /** If `true`, inventory tracking is active for the variation at all locations by default. This value can be overridden for specific locations using `ItemVariationLocationOverrides.track_inventory`. If unset at both levels, inventory tracking is disabled. */
  track_inventory?: boolean | null;
  /** Indicates whether the item variation displays an alert when its inventory quantity is less than or equal to its `inventory_alert_threshold`.  Deprecated because this field has never been global. See [InventoryAlertType](#type-inventoryalerttype) for possible values */
  inventory_alert_type?: InventoryAlertType;
  /** If the inventory quantity for the variation is less than or equal to this value and `inventory_alert_type` is `LOW_QUANTITY`, the variation displays an alert in the merchant dashboard. This value is always an integer.  Deprecated because this field has never been global. */
  inventory_alert_threshold?: number | null;
  /** Arbitrary user metadata to associate with the item variation. This attribute value length is of Unicode code points. */
  user_data?: string | null;
  /** If the `CatalogItem` that owns this item variation is of type `APPOINTMENTS_SERVICE`, then this is the duration of the service in milliseconds. For example, a 30 minute appointment would have the value `1800000`, which is equal to 30 (minutes) * 60 (seconds per minute) * 1000 (milliseconds per second). */
  service_duration?: number | null;
  /** If the `CatalogItem` that owns this item variation is of type `APPOINTMENTS_SERVICE`, a bool representing whether this service is available for booking. */
  available_for_booking?: boolean | null;
  /** List of item option values associated with this item variation. Listed in the same order as the item options of the parent item. */
  item_option_values?: (CatalogItemOptionValueForItemVariation)[] | null;
  /** ID of the ‘CatalogMeasurementUnit’ that is used to measure the quantity sold of this item variation. If left unset, the item will be sold in whole quantities. */
  measurement_unit_id?: string | null;
  /** Whether this variation can be sold. The inventory count of a sellable variation indicates the number of units available for sale. When a variation is both stockable and sellable, its sellable inventory count can be smaller than or equal to its stockable count. */
  sellable?: boolean | null;
  /** Whether stock is counted directly on this variation (TRUE) or only on its components (FALSE). When a variation is both stockable and sellable, the inventory count of a stockable variation keeps track of the number of units of this variation in stock and is not an indicator of the number of units of the variation that can be sold. */
  stockable?: boolean | null;
  /** The IDs of images associated with this `CatalogItemVariation` instance. These images will be shown to customers in Square Online Store. */
  image_ids?: (string)[] | null;
  /** Tokens of employees that can perform the service represented by this variation. Only valid for variations of type `APPOINTMENTS_SERVICE`. */
  team_member_ids?: (string)[] | null;
  /** The unit conversion rule, as prescribed by the [CatalogStockConversion](entity:CatalogStockConversion) type, that describes how this non-stockable (i.e., sellable/receivable) item variation is converted to/from the stockable item variation sharing the same parent item. With the stock conversion, you can accurately track inventory when an item variation is sold in one unit, but stocked in another unit. */
  stockable_conversion?: CatalogStockConversion;
  /** (Optional) Name that the restaurant wants to display to their kitchen workers instead of the customer-facing name. e.g., customer name might be "Mega-Jumbo Triplesized" and the kitchen name is "Large container" */
  kitchen_name?: string | null;
  /** Details of the vendor this product is purchased from. This field can be set only if the seller has an active subscription to either Square for Retail Premium or Square for Restaurants Premium. */
  vendor_information?: (CatalogItemVariationVendorInformation)[] | null;
};

/** Information about the vendor of an item variation. */
export type CatalogItemVariationVendorInformation = {
  /** ID of the [Vendor](entity:Vendor) linked to a default cost of this product. When the product is added to a purchase order, the default cost is pre-filled. This field is not validated. Clients should gracefully handle cases where the vendor_id does not match any existing vendor. */
  vendor_id?: string | null;
  /** Unique identifier of this product in the specified vendor's' inventory system. When the product is added to a purchase order, the vendor code is pre-filled based on the selected vendor. */
  vendor_code?: string | null;
  /** The unit cost of the linked product, when purchased from the linked vendor. */
  unit_cost_money?: Money;
};

/** Represents the unit used to measure a `CatalogItemVariation` and specifies the precision for decimal quantities. */
export type CatalogMeasurementUnit = {
  /** Indicates the unit used to measure the quantity of a catalog item variation. */
  measurement_unit?: MeasurementUnit;
  /** An integer between 0 and 5 that represents the maximum number of positions allowed after the decimal in quantities measured with this unit. For example:  - if the precision is 0, the quantity can be 1, 2, 3, etc. - if the precision is 1, the quantity can be 0.1, 0.2, etc. - if the precision is 2, the quantity can be 0.01, 0.12, etc.  Default: 3 */
  precision?: number | null;
};

/** A modifier that can be applied to items at the time of sale. For example, a cheese modifier for a burger, or a flavor modifier for a serving of ice cream. */
export type CatalogModifier = {
  /** The modifier name.  This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points. */
  name?: string | null;
  /** The modifier price. */
  price_money?: Money;
  /** When `true`, this modifier is selected by default when displaying the modifier list. This setting can be overridden at the item level using `CatalogModifierListInfo.modifier_overrides`. */
  on_by_default?: boolean | null;
  /** Determines where this `CatalogModifier` appears in the `CatalogModifierList`. */
  ordinal?: number | null;
  /** The ID of the `CatalogModifierList` associated with this modifier. */
  modifier_list_id?: string | null;
  /** Location-specific price overrides. */
  location_overrides?: (ModifierLocationOverrides)[] | null;
  /** (Optional) Name that the restaurant wants to display to their kitchen workers instead of the customer-facing name. e.g., customer name might be "Double Baconize" and the kitchen name is "Add 2x bacon" */
  kitchen_name?: string | null;
  /** The ID of the image associated with this `CatalogModifier` instance. Currently this image is not displayed by Square, but is free to be displayed in 3rd party applications. */
  image_id?: string | null;
  /** When `true`, this modifier is hidden from online ordering channels. This setting can be overridden at the item level using `CatalogModifierListInfo.modifier_overrides`. */
  hidden_online?: boolean | null;
  /** Child `CatalogModifierList`s that this `CatalogModifier` nests for multi-step choices. When a customer or staff member selects this modifier, the relevant follow-up modifier list appears. For example, selecting "Hummus" reveals a secondary "Choose Hummus Flavor" set, and selecting a flavor could reveal a third-level portion size set.  Each entry references a child modifier list. Each modifier can nest up to 15 child modifier lists, and supports up to 3 levels of nesting depth. The order in `child_modifier_list_ids` determines display order during checkout. */
  child_modifier_list_ids?: (string)[] | null;
  /** The text color for this modifier on Kitchen Display System (KDS) tickets. Kitchen staff use the color to identify important modifiers quickly. See [CatalogModifierColor](#type-catalogmodifiercolor) for possible values */
  kitchen_color?: CatalogModifierColor;
};

/** The text color for a `CatalogModifier` on Kitchen Display System (KDS) tickets. */
export type CatalogModifierColor = "BURGUNDY" | "TAUPE" | "BROWN" | "FOREST" | "TEAL" | "SKY" | "ORANGE" | "YELLOW" | "GREEN" | "BLUE" | "PURPLE" | "PINK" | "GOLD" | "BURGUNDY_DARK" | "RED_DARK" | "BROWN_DARK" | "FOREST_DARK" | "BLUE_BRIGHT" | "PURPLE_DARK" | "PINK_BRIGHT" | "ORANGE_DARK" | "SKY_DARK" | "PURPLE_MID";

/** A container for a list of modifiers, or a text-based modifier. For text-based modifiers, this represents text configuration for an item. (For example, custom text to print on a t-shirt). For non text-based modifiers, this represents a list of modifiers that can be applied to items at the time of sale. (For example, a list of condiments for a hot dog, or a list of ice cream flavors). Each element of the modifier list is a `CatalogObject` instance of the `MODIFIER` type. */
export type CatalogModifierList = {
  /** The name of the `CatalogModifierList` instance. This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points. */
  name?: string | null;
  /** The position of this `CatalogModifierList` within a list of `CatalogModifierList` instances. */
  ordinal?: number | null;
  /** __Deprecated__: Indicates whether a single (`SINGLE`) modifier or multiple (`MULTIPLE`) modifiers can be selected. Use `min_selected_modifiers` and `max_selected_modifiers` instead. See [CatalogModifierListSelectionType](#type-catalogmodifierlistselectiontype) for possible values */
  selection_type?: CatalogModifierListSelectionType;
  /** A non-empty list of `CatalogModifier` objects to be included in the `CatalogModifierList`, for non text-based modifiers when the `modifier_type` attribute is `LIST`. Each element of this list is a `CatalogObject` instance of the `MODIFIER` type, containing the following attributes: ``` { "id": "{{catalog_modifier_id}}", "type": "MODIFIER", "modifier_data": {{a CatalogModifier instance>}} } ``` */
  modifiers?: (CatalogObject)[] | null;
  /** The IDs of images associated with this `CatalogModifierList` instance. Currently these images are not displayed on Square products, but may be displayed in 3rd-party applications. */
  image_ids?: (string)[] | null;
  /** When `true`, allows multiple quantities of the same modifier to be selected. */
  allow_quantities?: boolean | null;
  /** True if modifiers belonging to this list can be used conversationally. */
  is_conversational?: boolean | null;
  /** The type of the modifier.  When this `modifier_type` value is `TEXT`,  the `CatalogModifierList` represents a text-based modifier. When this `modifier_type` value is `LIST`, the `CatalogModifierList` contains a list of `CatalogModifier` objects. See [CatalogModifierListModifierType](#type-catalogmodifierlistmodifiertype) for possible values */
  modifier_type?: CatalogModifierListModifierType;
  /** The maximum length, in Unicode points, of the text string of the text-based modifier as represented by this `CatalogModifierList` object with the `modifier_type` set to `TEXT`. */
  max_length?: number | null;
  /** Whether the text string must be a non-empty string (`true`) or not (`false`) for a text-based modifier as represented by this `CatalogModifierList` object with the `modifier_type` set to `TEXT`. */
  text_required?: boolean | null;
  /** A note for internal use by the business.  For example, for a text-based modifier applied to a T-shirt item, if the buyer-supplied text of "Hello, Kitty!" is to be printed on the T-shirt, this `internal_name` attribute can be "Use italic face" as an instruction for the business to follow.  For non text-based modifiers, this `internal_name` attribute can be used to include SKUs, internal codes, or supplemental descriptions for internal use. */
  internal_name?: string | null;
  /** The minimum number of modifiers that must be selected from this list. The value can be overridden with `CatalogItemModifierListInfo`.  Values:  - 0: No selection is required. - -1: Default value, the attribute was not set by the client. Treated as no selection required. - &gt;0: The required minimum modifier selections. This can be larger than the total `CatalogModifiers` when `allow_quantities` is enabled. - &lt; -1: Invalid. Treated as no selection required. */
  min_selected_modifiers?: number | null;
  /** The maximum number of modifiers that must be selected from this list. The value can be overridden with `CatalogItemModifierListInfo`.  Values:  - 0: No maximum limit. - -1: Default value, the attribute was not set by the client. Treated as no maximum limit. - &gt;0: The maximum total modifier selections. This can be larger than the total `CatalogModifiers` when `allow_quantities` is enabled. - &lt; -1: Invalid. Treated as no maximum limit. */
  max_selected_modifiers?: number | null;
  /** If `true`, modifiers from this list are hidden from customer receipts. The default value is `false`. This setting can be overridden with `CatalogItemModifierListInfo.hidden_from_customer_override`. */
  hidden_from_customer?: boolean | null;
};

/** Defines the type of `CatalogModifierList`. */
export type CatalogModifierListModifierType = "LIST" | "TEXT";

/** Indicates whether a CatalogModifierList supports multiple selections. */
export type CatalogModifierListSelectionType = "SINGLE" | "MULTIPLE";

/** Options to control how to override the default behavior of the specified modifier. */
export type CatalogModifierOverride = {
  /** The ID of the `CatalogModifier` whose default behavior is being overridden. */
  modifier_id: string;
  /** __Deprecated__: Use `on_by_default_override` instead. */
  on_by_default?: boolean | null;
  /** If `YES`, this setting overrides the `hidden_online` setting on the `CatalogModifier` object, and the modifier is always hidden from online sales channels. If `NO`, the modifier is not hidden. It is always visible in online sales channels for this catalog item. `NOT_SET` means the `hidden_online` setting on the `CatalogModifier` object is obeyed. See [CatalogModifierToggleOverrideType](#type-catalogmodifiertoggleoverridetype) for possible values */
  hidden_online_override?: CatalogModifierToggleOverrideType;
  /** If `YES`, this setting overrides the `on_by_default` setting on the `CatalogModifier` object, and the modifier is always selected by default for the catalog item.  If `NO`, the modifier is not selected by default for this catalog item. `NOT_SET` means the `on_by_default` setting on the `CatalogModifier` object is obeyed. See [CatalogModifierToggleOverrideType](#type-catalogmodifiertoggleoverridetype) for possible values */
  on_by_default_override?: CatalogModifierToggleOverrideType;
};

/** Item level overrides for bool attributes */
export type CatalogModifierToggleOverrideType = "NO" | "YES" | "NOT_SET";

/** The wrapper object for the catalog entries of a given object type.  Depending on the `type` attribute value, a `CatalogObject` instance assumes a type-specific data to yield the corresponding type of catalog object.  For example, if `type=ITEM`, the `CatalogObject` instance must have the ITEM-specific data set on the `item_data` attribute. The resulting `CatalogObject` instance is also a `CatalogItem` instance.  In general, if `type=<OBJECT_TYPE>`, the `CatalogObject` instance must have the `<OBJECT_TYPE>`-specific data set on the `<object_type>_data` attribute. The resulting `CatalogObject` instance is also a `Catalog<ObjectType>` instance.  For a more detailed discussion of the Catalog data model, please see the [Design a Catalog](https://developer.squareup.com/docs/catalog-api/design-a-catalog) guide. */
export type CatalogObject = {
  /** The type of this object. Each object type has expected properties expressed in a structured format within its corresponding `*_data` field below. See [CatalogObjectType](#type-catalogobjecttype) for possible values */
  type: CatalogObjectType;
  /** An identifier to reference this object in the catalog. When a new `CatalogObject` is inserted, the client should set the id to a temporary identifier starting with a "`#`" character. Other objects being inserted or updated within the same request may use this identifier to refer to the new object.  When the server receives the new object, it will supply a unique identifier that replaces the temporary identifier for all future references. */
  id: string;
  /** Last modification [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) in RFC 3339 format, e.g., `"2016-08-15T23:59:33.123Z"` would indicate the UTC time (denoted by `Z`) of August 15, 2016 at 23:59:33 and 123 milliseconds. */
  updated_at?: string;
  /** The version of the object. When updating an object, the version supplied should match the version in the database. If it does not, the server attempts a three-way merge. If the client's changes and the concurrent changes don't overlap, the merge succeeds silently. A `VERSION_MISMATCH` error is only returned when both sides changed the same field to different values.  Use the same API version (`Square-Version` header) for both reading and writing catalog objects. The server uses the API version on a write request to determine which missing fields the client intentionally cleared versus which fields the client simply could not see at that version. If a client reads an object at an older API version and writes it back at a newer version, fields that were introduced between those two versions will be absent from the request, and the server will interpret that absence as an intentional clear. */
  version?: number;
  /** If `true`, the object has been deleted from the database. Must be `false` for new objects being inserted. When deleted, the `updated_at` field will equal the deletion time. */
  is_deleted?: boolean | null;
  /** A map (key-value pairs) of application-defined custom attribute values. The value of a key-value pair is a [CatalogCustomAttributeValue](entity:CatalogCustomAttributeValue) object. The key is the `key` attribute value defined in the associated [CatalogCustomAttributeDefinition](entity:CatalogCustomAttributeDefinition) object defined by the application making the request.  If the `CatalogCustomAttributeDefinition` object is defined by another application, the `CatalogCustomAttributeDefinition`'s key attribute value is prefixed by the defining application ID. For example, if the `CatalogCustomAttributeDefinition` has a `key` attribute of `"cocoa_brand"` and the defining application ID is `"abcd1234"`, the key in the map is `"abcd1234:cocoa_brand"` if the application making the request is different from the application defining the custom attribute definition. Otherwise, the key used in the map is simply `"cocoa_brand"`.  Application-defined custom attributes are set at a global (location-independent) level. Custom attribute values are intended to store additional information about a catalog object or associations with an entity in another system. Do not use custom attributes to store any sensitive information (personally identifiable information, card details, etc.). */
  custom_attribute_values?: { [key: string]: CatalogCustomAttributeValue | undefined } | null;
  /** The Connect v1 IDs for this object at each location where it is present, where they differ from the object's Connect V2 ID. The field will only be present for objects that have been created or modified by legacy APIs. */
  catalog_v1_ids?: (CatalogV1Id)[] | null;
  /** Controls whether this object is present at all locations, including future locations.  Most object types have independent location control, including `TAX`, `DISCOUNT`, and `MODIFIER_LIST`.  `ITEM` and `ITEM_VARIATION` have separate settings, but a variation can only be enabled at locations where its parent item is enabled. Disabling a variation everywhere is valid even when the parent item is enabled at specific locations.  `MODIFIER` objects nested within a `MODIFIER_LIST` inherit location settings from their parent. Some object types, including `CATEGORY`, `IMAGE`, and `CUSTOM_ATTRIBUTE_DEFINITION`, must always be globally enabled and cannot use location-specific fields.  The field operates in two modes. When true (the default), the object is available at all current and future locations except those in `absent_at_location_ids`. When false, the object is available only at locations in `present_at_location_ids`. The unused list in each mode is ignored. */
  present_at_all_locations?: boolean | null;
  /** Locations where the object is present, used when `present_at_all_locations` is false.  When `present_at_all_locations` is true, this field is ignored since the object is already present everywhere. Can include deactivated locations. Empty strings are rejected. */
  present_at_location_ids?: (string)[] | null;
  /** Locations where the object is not present, used when `present_at_all_locations` is true.  When `present_at_all_locations` is false, this field is ignored since the object is already absent everywhere except those in `present_at_location_ids`. Can include deactivated locations. Empty strings are rejected. */
  absent_at_location_ids?: (string)[] | null;
  /** Structured data for a `CatalogItem`, set for CatalogObjects of type `ITEM`. */
  item_data?: CatalogItem;
  /** Structured data for a `CatalogCategory`, set for CatalogObjects of type `CATEGORY`. */
  category_data?: CatalogCategory;
  /** Structured data for a `CatalogItemVariation`, set for CatalogObjects of type `ITEM_VARIATION`. */
  item_variation_data?: CatalogItemVariation;
  /** Structured data for a `CatalogTax`, set for CatalogObjects of type `TAX`. */
  tax_data?: CatalogTax;
  /** Structured data for a `CatalogDiscount`, set for CatalogObjects of type `DISCOUNT`. */
  discount_data?: CatalogDiscount;
  /** Structured data for a `CatalogModifierList`, set for CatalogObjects of type `MODIFIER_LIST`. */
  modifier_list_data?: CatalogModifierList;
  /** Structured data for a `CatalogModifier`, set for CatalogObjects of type `MODIFIER`. */
  modifier_data?: CatalogModifier;
  /** Structured data for a `CatalogTimePeriod`, set for CatalogObjects of type `TIME_PERIOD`. */
  time_period_data?: CatalogTimePeriod;
  /** Structured data for a `CatalogProductSet`, set for CatalogObjects of type `PRODUCT_SET`. */
  product_set_data?: CatalogProductSet;
  /** Structured data for a `CatalogPricingRule`, set for CatalogObjects of type `PRICING_RULE`. A `CatalogPricingRule` object often works with a `CatalogProductSet` object or a `CatalogTimePeriod` object. */
  pricing_rule_data?: CatalogPricingRule;
  /** Structured data for a `CatalogImage`, set for CatalogObjects of type `IMAGE`. */
  image_data?: CatalogImage;
  /** Structured data for a `CatalogMeasurementUnit`, set for CatalogObjects of type `MEASUREMENT_UNIT`. */
  measurement_unit_data?: CatalogMeasurementUnit;
  /** Structured data for a `CatalogSubscriptionPlan`, set for CatalogObjects of type `SUBSCRIPTION_PLAN`. */
  subscription_plan_data?: CatalogSubscriptionPlan;
  /** Structured data for a `CatalogItemOption`, set for CatalogObjects of type `ITEM_OPTION`. */
  item_option_data?: CatalogItemOption;
  /** Structured data for a `CatalogItemOptionValue`, set for CatalogObjects of type `ITEM_OPTION_VAL`. */
  item_option_value_data?: CatalogItemOptionValue;
  /** Structured data for a `CatalogCustomAttributeDefinition`, set for CatalogObjects of type `CUSTOM_ATTRIBUTE_DEFINITION`. */
  custom_attribute_definition_data?: CatalogCustomAttributeDefinition;
  /** Structured data for a `CatalogQuickAmountsSettings`, set for CatalogObjects of type `QUICK_AMOUNTS_SETTINGS`. */
  quick_amounts_settings_data?: CatalogQuickAmountsSettings;
  /** Structured data for a `CatalogSubscriptionPlanVariation`, set for CatalogObjects of type `SUBSCRIPTION_PLAN_VARIATION`. */
  subscription_plan_variation_data?: CatalogSubscriptionPlanVariation;
  /** Structured data for a `CatalogAvailabilityPeriod`, set for CatalogObjects of type `AVAILABILITY_PERIOD`. */
  availability_period_data?: CatalogAvailabilityPeriod;
};

/** A batch of catalog objects. */
export type CatalogObjectBatch = {
  /** A list of CatalogObjects belonging to this batch. */
  objects: (CatalogObject)[];
};

/** A category that can be assigned to an item or a parent category that can be assigned  to another category. For example, a clothing category can be assigned to a t-shirt item or  be made as the parent category to the pants category. */
export type CatalogObjectCategory = {
  /** The ID of the object's category. */
  id?: string;
  /** The position of this object within the specified category. When an item is assigned to a category, the ordinal determines the item's position relative to other items in the same category. When used for a parent category reference, the ordinal determines the category's position among its sibling categories. */
  ordinal?: number | null;
};

/** Possible types of CatalogObjects returned from the catalog, each containing type-specific properties in the `*_data` field corresponding to the specified object type. */
export type CatalogObjectType = "ITEM" | "IMAGE" | "CATEGORY" | "ITEM_VARIATION" | "TAX" | "DISCOUNT" | "MODIFIER_LIST" | "MODIFIER" | "PRICING_RULE" | "PRODUCT_SET" | "TIME_PERIOD" | "MEASUREMENT_UNIT" | "SUBSCRIPTION_PLAN_VARIATION" | "ITEM_OPTION" | "ITEM_OPTION_VAL" | "CUSTOM_ATTRIBUTE_DEFINITION" | "QUICK_AMOUNTS_SETTINGS" | "SUBSCRIPTION_PLAN" | "AVAILABILITY_PERIOD";

/** Defines how discounts are automatically applied to a set of items that match the pricing rule during the active time period. */
export type CatalogPricingRule = {
  /** User-defined name for the pricing rule. For example, "Buy one get one free" or "10% off". */
  name?: string | null;
  /** A list of unique IDs for the catalog time periods when this pricing rule is in effect. If left unset, the pricing rule is always in effect. */
  time_period_ids?: (string)[] | null;
  /** Unique ID for the `CatalogDiscount` to take off the price of all matched items. */
  discount_id?: string | null;
  /** Unique ID for the `CatalogProductSet` that will be matched by this rule. A match rule matches within the entire cart, and can match multiple times. This field will always be set. */
  match_products_id?: string | null;
  /** __Deprecated__: Please use the `exclude_products_id` field to apply an exclude set instead. Exclude sets allow better control over quantity ranges and offer more flexibility for which matched items receive a discount.  `CatalogProductSet` to apply the pricing to. An apply rule matches within the subset of the cart that fits the match rules (the match set). An apply rule can only match once in the match set. If not supplied, the pricing will be applied to all products in the match set. Other products retain their base price, or a price generated by other rules. */
  apply_products_id?: string | null;
  /** `CatalogProductSet` to exclude from the pricing rule. An exclude rule matches within the subset of the cart that fits the match rules (the match set). An exclude rule can only match once in the match set. If not supplied, the pricing will be applied to all products in the match set. Other products retain their base price, or a price generated by other rules. */
  exclude_products_id?: string | null;
  /** Represents the date the Pricing Rule is valid from. Represented in RFC 3339 full-date format (YYYY-MM-DD). */
  valid_from_date?: string | null;
  /** Represents the local time the pricing rule should be valid from. Represented in RFC 3339 partial-time format (HH:MM:SS). Partial seconds will be truncated. */
  valid_from_local_time?: string | null;
  /** Represents the date the Pricing Rule is valid until. Represented in RFC 3339 full-date format (YYYY-MM-DD). */
  valid_until_date?: string | null;
  /** Represents the local time the pricing rule should be valid until. Represented in RFC 3339 partial-time format (HH:MM:SS). Partial seconds will be truncated. */
  valid_until_local_time?: string | null;
  /** If an `exclude_products_id` was given, controls which subset of matched products is excluded from any discounts.  Default value: `LEAST_EXPENSIVE` See [ExcludeStrategy](#type-excludestrategy) for possible values */
  exclude_strategy?: ExcludeStrategy;
  /** The minimum order subtotal (before discounts or taxes are applied) that must be met before this rule may be applied. */
  minimum_order_subtotal_money?: Money;
  /** A list of IDs of customer groups, the members of which are eligible for discounts specified in this pricing rule. Notice that a group ID is generated by the Customers API. If this field is not set, the specified discount applies to matched products sold to anyone whether the buyer has a customer profile created or not. If this `customer_group_ids_any` field is set, the specified discount applies only to matched products sold to customers belonging to the specified customer groups. */
  customer_group_ids_any?: (string)[] | null;
};

/** Indicates whether the price of a CatalogItemVariation should be entered manually at the time of sale. */
export type CatalogPricingType = "FIXED_PRICING" | "VARIABLE_PRICING";

/** Represents a collection of catalog objects for the purpose of applying a `PricingRule`. Including a catalog object will include all of its subtypes. For example, including a category in a product set will include all of its items and associated item variations in the product set. Including an item in a product set will also include its item variations. */
export type CatalogProductSet = {
  /** User-defined name for the product set. For example, "Clearance Items" or "Winter Sale Items". */
  name?: string | null;
  /**  Unique IDs for any `CatalogObject` included in this product set. Any number of these catalog objects can be in an order for a pricing rule to apply.  This can be used with `product_ids_all` in a parent `CatalogProductSet` to match groups of products for a bulk discount, such as a discount for an entree and side combo.  Only one of `product_ids_all`, `product_ids_any`, or `all_products` can be set.  Max: 5000 catalog object IDs. */
  product_ids_any?: (string)[] | null;
  /** Unique IDs for any `CatalogObject` included in this product set. All objects in this set must be included in an order for a pricing rule to apply.  Only one of `product_ids_all`, `product_ids_any`, or `all_products` can be set.  Max: 5000 catalog object IDs. */
  product_ids_all?: (string)[] | null;
  /** If set, there must be exactly this many items from `products_any` or `products_all` in the cart for the discount to apply.  Cannot be combined with either `quantity_min` or `quantity_max`. */
  quantity_exact?: number | null;
  /** If set, there must be at least this many items from `products_any` or `products_all` in a cart for the discount to apply. See `quantity_exact`. Defaults to 0 if `quantity_exact`, `quantity_min` and `quantity_max` are all unspecified. */
  quantity_min?: number | null;
  /** If set, the pricing rule will apply to a maximum of this many items from `products_any` or `products_all`. */
  quantity_max?: number | null;
  /** If set to `true`, the product set will include every item in the catalog. Only one of `product_ids_all`, `product_ids_any`, or `all_products` can be set. */
  all_products?: boolean | null;
};

/** A query composed of one or more different types of filters to narrow the scope of targeted objects when calling the `SearchCatalogObjects` endpoint.  Although a query can have multiple filters, only certain query types can be combined per call to [SearchCatalogObjects](api-endpoint:Catalog-SearchCatalogObjects). Any combination of the following types may be used together: - [exact_query](entity:CatalogQueryExact) - [prefix_query](entity:CatalogQueryPrefix) - [range_query](entity:CatalogQueryRange) - [sorted_attribute_query](entity:CatalogQuerySortedAttribute) - [text_query](entity:CatalogQueryText)  All other query types cannot be combined with any others.  When a query filter is based on an attribute, the attribute must be searchable. Searchable attributes are listed as follows, along their parent types that can be searched for with applicable query filters.  Searchable attribute and objects queryable by searchable attributes: - `name`:  `CatalogItem`, `CatalogItemVariation`, `CatalogCategory`, `CatalogTax`, `CatalogDiscount`, `CatalogModifier`, `CatalogModifierList`, `CatalogItemOption`, `CatalogItemOptionValue` - `description`: `CatalogItem`, `CatalogItemOptionValue` - `abbreviation`: `CatalogItem` - `upc`: `CatalogItemVariation` - `sku`: `CatalogItemVariation` - `caption`: `CatalogImage` - `display_name`: `CatalogItemOption`  For example, to search for [CatalogItem](entity:CatalogItem) objects by searchable attributes, you can use the `"name"`, `"description"`, or `"abbreviation"` attribute in an applicable query filter. */
export type CatalogQuery = {
  /** A query expression to sort returned query result by the given attribute. */
  sorted_attribute_query?: CatalogQuerySortedAttribute;
  /** An exact query expression to return objects with attribute name and value matching the specified attribute name and value exactly. Value matching is case insensitive. */
  exact_query?: CatalogQueryExact;
  /** A set query expression to return objects with attribute name and value matching the specified attribute name and any of the specified attribute values exactly. Value matching is case insensitive. */
  set_query?: CatalogQuerySet;
  /** A prefix query expression to return objects with attribute values that have a prefix matching the specified string value. Value matching is case insensitive. */
  prefix_query?: CatalogQueryPrefix;
  /** A range query expression to return objects with numeric values that lie in the specified range. */
  range_query?: CatalogQueryRange;
  /** A text query expression to return objects whose searchable attributes contain all of the given keywords, irrespective of their order. For example, if a `CatalogItem` contains custom attribute values of `{"name": "t-shirt"}` and `{"description": "Small, Purple"}`, the query filter of `{"keywords": ["shirt", "sma", "purp"]}` returns this item. */
  text_query?: CatalogQueryText;
  /** A query expression to return items that have any of the specified taxes (as identified by the corresponding `CatalogTax` object IDs) enabled. */
  items_for_tax_query?: CatalogQueryItemsForTax;
  /** A query expression to return items that have any of the given modifier list (as identified by the corresponding `CatalogModifierList`s IDs) enabled. */
  items_for_modifier_list_query?: CatalogQueryItemsForModifierList;
  /** A query expression to return items that contains the specified item options (as identified the corresponding `CatalogItemOption` IDs). */
  items_for_item_options_query?: CatalogQueryItemsForItemOptions;
  /** A query expression to return item variations (of the [CatalogItemVariation](entity:CatalogItemVariation) type) that contain all of the specified `CatalogItemOption` IDs. */
  item_variations_for_item_option_values_query?: CatalogQueryItemVariationsForItemOptionValues;
  /** A query expression to return `CatalogModifier` objects that nest the specified modifier lists (via `child_modifier_list_ids`) */
  modifiers_for_child_list_query?: CatalogQueryModifiersForChildList;
};

/** The query filter to return the search result by exact match of the specified attribute name and value. */
export type CatalogQueryExact = {
  /** The name of the attribute to be searched. Matching of the attribute name is exact. */
  attribute_name: string;
  /** The desired value of the search attribute. Matching of the attribute value is case insensitive and can be partial. For example, if a specified value of "sma", objects with the named attribute value of "Small", "small" are both matched. */
  attribute_value: string;
};

/** The query filter to return the item variations containing the specified item option value IDs. */
export type CatalogQueryItemVariationsForItemOptionValues = {
  /** A set of `CatalogItemOptionValue` IDs to be used to find associated `CatalogItemVariation`s. All ItemVariations that contain all of the given Item Option Values (in any order) will be returned. */
  item_option_value_ids?: (string)[] | null;
};

/** The query filter to return the items containing the specified item option IDs. */
export type CatalogQueryItemsForItemOptions = {
  /** A set of `CatalogItemOption` IDs to be used to find associated `CatalogItem`s. All Items that contain all of the given Item Options (in any order) will be returned. */
  item_option_ids?: (string)[] | null;
};

/** The query filter to return the items containing the specified modifier list IDs. */
export type CatalogQueryItemsForModifierList = {
  /** A set of `CatalogModifierList` IDs to be used to find associated `CatalogItem`s. */
  modifier_list_ids: (string)[];
};

/** The query filter to return the items containing the specified tax IDs. */
export type CatalogQueryItemsForTax = {
  /** A set of `CatalogTax` IDs to be used to find associated `CatalogItem`s. */
  tax_ids: (string)[];
};

/** Query to find `CatalogModifier` objects that reference a given `CatalogModifierList` in their `child_modifier_list_ids` field. */
export type CatalogQueryModifiersForChildList = {
  /** The `CatalogModifierList` IDs to find parent `CatalogModifier`s for. Returns `CatalogModifier` objects where `child_modifier_list_ids` contains any of these IDs. */
  child_modifier_list_ids: (string)[];
};

/** The query filter to return the search result whose named attribute values are prefixed by the specified attribute value. */
export type CatalogQueryPrefix = {
  /** The name of the attribute to be searched. */
  attribute_name: string;
  /** The desired prefix of the search attribute value. */
  attribute_prefix: string;
};

/** The query filter to return the search result whose named attribute values fall between the specified range. */
export type CatalogQueryRange = {
  /** The name of the attribute to be searched. */
  attribute_name: string;
  /** The desired minimum value for the search attribute (inclusive). */
  attribute_min_value?: number | null;
  /** The desired maximum value for the search attribute (inclusive). */
  attribute_max_value?: number | null;
};

/** The query filter to return the search result(s) by exact match of the specified `attribute_name` and any of the `attribute_values`. */
export type CatalogQuerySet = {
  /** The name of the attribute to be searched. Matching of the attribute name is exact. */
  attribute_name: string;
  /** The desired values of the search attribute. Matching of the attribute values is exact and case insensitive. A maximum of 250 values may be searched in a request. */
  attribute_values: (string)[];
};

/** The query expression to specify the key to sort search results. */
export type CatalogQuerySortedAttribute = {
  /** The attribute whose value is used as the sort key. */
  attribute_name: string;
  /** The first attribute value to be returned by the query. Ascending sorts will return only objects with this value or greater, while descending sorts will return only objects with this value or less. If unset, start at the beginning (for ascending sorts) or end (for descending sorts). */
  initial_attribute_value?: string | null;
  /** The desired sort order, `"ASC"` (ascending) or `"DESC"` (descending). See [SortOrder](#type-sortorder) for possible values */
  sort_order?: SortOrder;
};

/** The query filter to return the search result whose searchable attribute values contain all of the specified keywords or tokens, independent of the token order or case. */
export type CatalogQueryText = {
  /** A list of 1, 2, or 3 search keywords. Keywords with fewer than 3 alphanumeric characters are ignored. */
  keywords: (string)[];
};

/** Represents a Quick Amount in the Catalog. */
export type CatalogQuickAmount = {
  /** Represents the type of the Quick Amount. See [CatalogQuickAmountType](#type-catalogquickamounttype) for possible values */
  type: CatalogQuickAmountType;
  /** Represents the actual amount of the Quick Amount with Money type. */
  amount: Money;
  /** Describes the ranking of the Quick Amount provided by machine learning model, in the range [0, 100]. MANUAL type amount will always have score = 100. */
  score?: number | null;
  /** The order in which this Quick Amount should be displayed. */
  ordinal?: number | null;
};

/** Determines the type of a specific Quick Amount. */
export type CatalogQuickAmountType = "QUICK_AMOUNT_TYPE_MANUAL" | "QUICK_AMOUNT_TYPE_AUTO";

/** A parent Catalog Object model represents a set of Quick Amounts and the settings control the amounts. */
export type CatalogQuickAmountsSettings = {
  /** Represents the option seller currently uses on Quick Amounts. See [CatalogQuickAmountsSettingsOption](#type-catalogquickamountssettingsoption) for possible values */
  option: CatalogQuickAmountsSettingsOption;
  /** Represents location's eligibility for auto amounts The boolean should be consistent with whether there are AUTO amounts in the `amounts`. */
  eligible_for_auto_amounts?: boolean | null;
  /** Represents a set of Quick Amounts at this location. */
  amounts?: (CatalogQuickAmount)[] | null;
};

/** Determines a seller's option on Quick Amounts feature. */
export type CatalogQuickAmountsSettingsOption = "DISABLED" | "MANUAL" | "AUTO";

/** Represents the rule of conversion between a stockable [CatalogItemVariation](entity:CatalogItemVariation) and a non-stockable sell-by or receive-by `CatalogItemVariation` that share the same underlying stock. */
export type CatalogStockConversion = {
  /** References to the stockable [CatalogItemVariation](entity:CatalogItemVariation) for this stock conversion. Selling, receiving or recounting the non-stockable `CatalogItemVariation` defined with a stock conversion results in adjustments of this stockable `CatalogItemVariation`. This immutable field must reference a stockable `CatalogItemVariation` that shares the parent [CatalogItem](entity:CatalogItem) of the converted `CatalogItemVariation.` */
  stockable_item_variation_id: string;
  /** The quantity of the stockable item variation (as identified by `stockable_item_variation_id`) equivalent to the non-stockable item variation quantity (as specified in `nonstockable_quantity`) as defined by this stock conversion.  It accepts a decimal number in a string format that can take up to 10 digits before the decimal point and up to 5 digits after the decimal point. */
  stockable_quantity: string;
  /** The converted equivalent quantity of the non-stockable [CatalogItemVariation](entity:CatalogItemVariation) in its measurement unit. The `stockable_quantity` value and this `nonstockable_quantity` value together define the conversion ratio between stockable item variation and the non-stockable item variation. It accepts a decimal number in a string format that can take up to 10 digits before the decimal point and up to 5 digits after the decimal point. */
  nonstockable_quantity: string;
};

/** Describes a subscription plan. A subscription plan represents what you want to sell in a subscription model, and includes references to each of the associated subscription plan variations. For more information, see [Subscription Plans and Variations](https://developer.squareup.com/docs/subscriptions-api/plans-and-variations). */
export type CatalogSubscriptionPlan = {
  /** The name of the plan. */
  name: string;
  /** A list of SubscriptionPhase containing the [SubscriptionPhase](entity:SubscriptionPhase) for this plan. This field it required. Not including this field will throw a REQUIRED_FIELD_MISSING error */
  phases?: (SubscriptionPhase)[] | null;
  /** The list of subscription plan variations available for this product */
  subscription_plan_variations?: (CatalogObject)[] | null;
  /** The list of IDs of `CatalogItems` that are eligible for subscription by this SubscriptionPlan's variations. */
  eligible_item_ids?: (string)[] | null;
  /** The list of IDs of `CatalogCategory` that are eligible for subscription by this SubscriptionPlan's variations. */
  eligible_category_ids?: (string)[] | null;
  /** If true, all items in the merchant's catalog are subscribable by this SubscriptionPlan. */
  all_items?: boolean | null;
};

/** Describes a subscription plan variation. A subscription plan variation represents how the subscription for a product or service is sold. For more information, see [Subscription Plans and Variations](https://developer.squareup.com/docs/subscriptions-api/plans-and-variations). */
export type CatalogSubscriptionPlanVariation = {
  /** The name of the plan variation. */
  name: string;
  /** A list containing each [SubscriptionPhase](entity:SubscriptionPhase) for this plan variation. */
  phases: (SubscriptionPhase)[];
  /** The id of the subscription plan, if there is one. */
  subscription_plan_id?: string | null;
  /** The day of the month the billing period starts. */
  monthly_billing_anchor_date?: number | null;
  /** Whether bills for this plan variation can be split for proration. */
  can_prorate?: boolean | null;
  /** The ID of a "successor" plan variation to this one. If the field is set, and this object is disabled at all locations, it indicates that this variation is deprecated and the object identified by the successor ID be used in its stead. */
  successor_plan_variation_id?: string | null;
};

/** A tax applicable to an item. */
export type CatalogTax = {
  /** The tax's name. This is a searchable attribute for use in applicable query filters, and its value length is of Unicode code points. */
  name?: string | null;
  /** Whether the tax is calculated based on a payment's subtotal or total. See [TaxCalculationPhase](#type-taxcalculationphase) for possible values */
  calculation_phase?: TaxCalculationPhase;
  /** Whether the tax is `ADDITIVE` or `INCLUSIVE`. See [TaxInclusionType](#type-taxinclusiontype) for possible values */
  inclusion_type?: TaxInclusionType;
  /** The percentage of the tax in decimal form, using a `'.'` as the decimal separator and without a `'%'` sign. A value of `7.5` corresponds to 7.5%. For a location-specific tax rate, contact the tax authority of the location or a tax consultant. */
  percentage?: string | null;
  /** If `true`, the fee applies to custom amounts entered into the Square Point of Sale app that are not associated with a particular `CatalogItem`. */
  applies_to_custom_amounts?: boolean | null;
  /** A Boolean flag to indicate whether the tax is displayed as enabled (`true`) in the Square Point of Sale app or not (`false`). */
  enabled?: boolean | null;
  /** The ID of a `CatalogProductSet` object. If set, the tax is applicable to all products in the product set. */
  applies_to_product_set_id?: string | null;
};

/** Represents a time period - either a single period or a repeating period. */
export type CatalogTimePeriod = {
  /** An iCalendar (RFC 5545) [event](https://tools.ietf.org/html/rfc5545#section-3.6.1), which specifies the name, timing, duration and recurrence of this time period.  Example:  ``` DTSTART:20190707T180000 DURATION:P2H RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR ```  Only `SUMMARY`, `DTSTART`, `DURATION` and `RRULE` fields are supported. `DTSTART` must be in local (unzoned) time format. Note that while `BEGIN:VEVENT` and `END:VEVENT` is not required in the request. The response will always include them. */
  event?: string | null;
};

/** A Square API V1 identifier of an item, including the object ID and its associated location ID. */
export type CatalogV1Id = {
  /** The ID for an object used in the Square API V1, if the object ID differs from the Square API V2 object ID. */
  catalog_v1_id?: string | null;
  /** The ID of the `Location` this Connect V1 ID is associated with. */
  location_id?: string | null;
};

/** A node in the path from a retrieved category to its root node. */
export type CategoryPathToRootNode = {
  /** The category's ID. */
  category_id?: string | null;
  /** The category's name. */
  category_name?: string | null;
};

/** Defines input parameters in a request to the [ChangeBillingAnchorDate](api-endpoint:Subscriptions-ChangeBillingAnchorDate) endpoint. */
export type ChangeBillingAnchorDateRequest = {
  /** The anchor day for the billing cycle. */
  monthly_billing_anchor_date?: number | null;
  /** The `YYYY-MM-DD`-formatted date when the scheduled `BILLING_ANCHOR_CHANGE` action takes place on the subscription.  When this date is unspecified or falls within the current billing cycle, the billing anchor date is changed immediately. */
  effective_date?: string | null;
};

/** Defines output parameters in a request to the [ChangeBillingAnchorDate](api-endpoint:Subscriptions-ChangeBillingAnchorDate) endpoint. */
export type ChangeBillingAnchorDateResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The specified subscription for updating billing anchor date. */
  subscription?: Subscription;
  /** A list of a single billing anchor date change for the subscription. */
  actions?: (SubscriptionAction)[];
};

/** Supported timings when a pending change, as an action, takes place to a subscription. */
export type ChangeTiming = "IMMEDIATE" | "END_OF_BILLING_CYCLE";

export type CheckoutLocationSettings = {
  /** The ID of the location that these settings apply to. */
  location_id?: string | null;
  /** Indicates whether customers are allowed to leave notes at checkout. */
  customer_notes_enabled?: boolean | null;
  /** Policy information is displayed at the bottom of the checkout pages. You can set a maximum of two policies. */
  policies?: (CheckoutLocationSettingsPolicy)[] | null;
  /** The branding settings for this location. */
  branding?: CheckoutLocationSettingsBranding;
  /** The tip settings for this location. */
  tipping?: CheckoutLocationSettingsTipping;
  /** The coupon settings for this location. */
  coupons?: CheckoutLocationSettingsCoupons;
  /** The timestamp when the settings were last updated, in RFC 3339 format. Examples for January 25th, 2020 6:25:34pm Pacific Standard Time: UTC: 2020-01-26T02:25:34Z Pacific Standard Time with UTC offset: 2020-01-25T18:25:34-08:00 */
  updated_at?: string;
};

export type CheckoutLocationSettingsBranding = {
  /** Show the location logo on the checkout page. See [HeaderType](#type-headertype) for possible values */
  header_type?: CheckoutLocationSettingsBrandingHeaderType;
  /** The HTML-supported hex color for the button on the checkout page (for example, "#FFFFFF"). */
  button_color?: string | null;
  /** The shape of the button on the checkout page. See [ButtonShape](#type-buttonshape) for possible values */
  button_shape?: CheckoutLocationSettingsBrandingButtonShape;
};

export type CheckoutLocationSettingsBrandingButtonShape = "SQUARED" | "ROUNDED" | "PILL";

export type CheckoutLocationSettingsBrandingHeaderType = "BUSINESS_NAME" | "FRAMED_LOGO" | "FULL_WIDTH_LOGO";

export type CheckoutLocationSettingsCoupons = {
  /** Indicates whether coupons are enabled for this location. */
  enabled?: boolean | null;
};

export type CheckoutLocationSettingsPolicy = {
  /** A unique ID to identify the policy when making changes. You must set the UID for policy updates, but it’s optional when setting new policies. */
  uid?: string | null;
  /** The title of the policy. This is required when setting the description, though you can update it in a different request. */
  title?: string | null;
  /** The description of the policy. */
  description?: string | null;
};

export type CheckoutLocationSettingsTipping = {
  /** Set three custom percentage amounts that buyers can select at checkout. If Smart Tip is enabled, this only applies to transactions totaling $10 or more. */
  percentages?: (number)[] | null;
  /** Enables Smart Tip Amounts. If Smart Tip Amounts is enabled, tipping works as follows: If a transaction is less than $10, the available tipping options include No Tip, $1, $2, or $3. If a transaction is $10 or more, the available tipping options include No Tip, 15%, 20%, or 25%.  You can set custom percentage amounts with the `percentages` field. */
  smart_tipping_enabled?: boolean | null;
  /** Set the pre-selected percentage amounts that appear at checkout. If Smart Tip is enabled, this only applies to transactions totaling $10 or more. */
  default_percent?: number | null;
  /** Show the Smart Tip Amounts for this location. */
  smart_tips?: (Money)[] | null;
  /** Set the pre-selected whole amount that appears at checkout when Smart Tip is enabled and the transaction amount is less than $10. */
  default_smart_tip?: Money;
};

export type CheckoutMerchantSettings = {
  /** The set of payment methods accepted for the merchant's account. */
  payment_methods?: CheckoutMerchantSettingsPaymentMethods;
  /** The timestamp when the settings were last updated, in RFC 3339 format. Examples for January 25th, 2020 6:25:34pm Pacific Standard Time: UTC: 2020-01-26T02:25:34Z Pacific Standard Time with UTC offset: 2020-01-25T18:25:34-08:00 */
  updated_at?: string;
};

export type CheckoutMerchantSettingsPaymentMethods = {
  /** Apple Pay. */
  apple_pay?: CheckoutMerchantSettingsPaymentMethodsPaymentMethod;
  /** Google Pay. */
  google_pay?: CheckoutMerchantSettingsPaymentMethodsPaymentMethod;
  /** Cash App Pay. */
  cash_app?: CheckoutMerchantSettingsPaymentMethodsPaymentMethod;
  /** Bank account (ACH). Enabled by default for eligible sellers who have not saved an ACH preference. A saved enabled or disabled choice takes precedence. */
  bank_account?: CheckoutMerchantSettingsPaymentMethodsPaymentMethod;
  /** Afterpay/Clearpay. */
  afterpay_clearpay?: CheckoutMerchantSettingsPaymentMethodsAfterpayClearpay;
};

/** The settings allowed for AfterpayClearpay. */
export type CheckoutMerchantSettingsPaymentMethodsAfterpayClearpay = {
  /** Afterpay is shown as an option for order totals falling within the configured range. */
  order_eligibility_range?: CheckoutMerchantSettingsPaymentMethodsAfterpayClearpayEligibilityRange;
  /** Afterpay is shown as an option for item totals falling within the configured range. */
  item_eligibility_range?: CheckoutMerchantSettingsPaymentMethodsAfterpayClearpayEligibilityRange;
  /** Indicates whether the payment method is enabled for the account. */
  enabled?: boolean;
};

/** A range of purchase price that qualifies. */
export type CheckoutMerchantSettingsPaymentMethodsAfterpayClearpayEligibilityRange = {
  /** The lower bound of the range. */
  min: Money;
  /** The upper bound of the range. */
  max: Money;
};

/** The settings allowed for a payment method. */
export type CheckoutMerchantSettingsPaymentMethodsPaymentMethod = {
  /** Indicates whether the payment method is enabled for the account. */
  enabled?: boolean | null;
};

export type CheckoutOptions = {
  /** Indicates whether the payment allows tipping. */
  allow_tipping?: boolean | null;
  /** The custom fields requesting information from the buyer. */
  custom_fields?: (CustomField)[] | null;
  /** The ID of the subscription plan for the buyer to pay and subscribe. For more information, see [Subscription Plan Checkout](https://developer.squareup.com/docs/checkout-api/subscription-plan-checkout). */
  subscription_plan_id?: string | null;
  /** The confirmation page URL to redirect the buyer to after Square processes the payment. */
  redirect_url?: string | null;
  /** The email address that buyers can use to contact the seller. */
  merchant_support_email?: string | null;
  /** Indicates whether to include the address fields in the payment form. */
  ask_for_shipping_address?: boolean | null;
  /** The methods allowed for buyers during checkout. */
  accepted_payment_methods?: AcceptedPaymentMethods;
  /** The amount of money that the developer is taking as a fee for facilitating the payment on behalf of the seller.  The amount cannot be more than 90% of the total amount of the payment.  The amount must be specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/common-data-types/working-with-monetary-amounts).  The fee currency code must match the currency associated with the seller that is accepting the payment. The application must be from a developer account in the same country and using the same currency code as the seller. For more information about the application fee scenario, see [Take Payments and Collect Fees](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees).  To set this field, `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission is required. For more information, see [Permissions](https://developer.squareup.com/docs/payments-api/collect-fees/additional-considerations#permissions). */
  app_fee_money?: Money;
  /** The fee associated with shipping to be applied to the `Order` as a service charge. */
  shipping_fee?: ShippingFee;
  /** Indicates whether to include the `Add coupon` section for the buyer to provide a Square marketing coupon in the payment form. */
  enable_coupon?: boolean | null;
  /** Indicates whether to include the `REWARDS` section for the buyer to opt in to loyalty, redeem rewards in the payment form, or both. */
  enable_loyalty?: boolean | null;
  /** Indicates how the buyer's phone number is collected on the checkout page. When `REQUIRED` (default), the buyer must provide a phone number to complete checkout. When `OPTIONAL`, the phone field is shown but not required. When `HIDDEN`, the field is not shown. Leaving this field unset preserves the historical behavior (`REQUIRED`). See [PhoneCollection](#type-phonecollection) for possible values */
  phone_collection?: CheckoutOptionsPhoneCollection;
};

export type CheckoutOptionsPhoneCollection = "REQUIRED" | "OPTIONAL" | "HIDDEN";

/** Additional details about Clearpay payments. */
export type ClearpayDetails = {
  /** Email address on the buyer's Clearpay account. */
  email_address?: string | null;
};

/** Defines the fields that are included in requests to the [CloneOrder](api-endpoint:Orders-CloneOrder) endpoint. */
export type CloneOrderRequest = {
  /** The ID of the order to clone. */
  order_id: string;
  /** An optional order version for concurrency protection.  If a version is provided, it must match the latest stored version of the order to clone. If a version is not provided, the API clones the latest version. */
  version?: number;
  /** A value you specify that uniquely identifies this clone request.  If you are unsure whether a particular order was cloned successfully, you can reattempt the call with the same idempotency key without worrying about creating duplicate cloned orders. The originally cloned order is returned.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
};

/** Defines the fields that are included in the response body of a request to the [CloneOrder](api-endpoint:Orders-CloneOrder) endpoint. */
export type CloneOrderResponse = {
  /** The cloned order. */
  order?: Order;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Describes a request to complete (capture) a payment using [CompletePayment](api-endpoint:Payments-CompletePayment).  By default, payments are set to `autocomplete` immediately after they are created. To complete payments manually, set `autocomplete` to `false`. */
export type CompletePaymentRequest = {
  /** Used for optimistic concurrency. This opaque token identifies the current `Payment` version that the caller expects. If the server has a different version of the Payment, the update fails and a response with a VERSION_MISMATCH error is returned. */
  version_token?: string | null;
};

/** Defines the response returned by[CompletePayment](api-endpoint:Payments-CompletePayment). */
export type CompletePaymentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The successfully completed payment. */
  payment?: Payment;
};

/** Latitude and longitude coordinates. */
export type Coordinates = {
  /** The latitude of the coordinate expressed in degrees. */
  latitude?: number | null;
  /** The longitude of the coordinate expressed in degrees. */
  longitude?: number | null;
};

/** Indicates the country associated with another entity, such as a business. Values are in [ISO 3166-1-alpha-2 format](http://www.iso.org/iso/home/standards/country_codes.htm). */
export type Country = "ZZ" | "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BQ" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CV" | "CW" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KP" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "SS" | "ST" | "SV" | "SX" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW";

/** Creates a card from the source (payment token or payment id). Accessible via HTTP requests at POST https://connect.squareup.com/v2/cards */
export type CreateCardRequest = {
  /** A unique string that identifies this CreateCard request. Keys can be any valid string and must be unique for every request.  Max: 45 characters  See [Idempotency keys](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
  idempotency_key: string;
  /** The ID of the source which represents the card information to be stored. This can be a card nonce or a payment id. */
  source_id: string;
  /** An identifying token generated by [Payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer). Verification tokens encapsulate customer device information and 3-D Secure challenge results to indicate that Square has verified the buyer identity.  See the [SCA Overview](https://developer.squareup.com/docs/sca-overview). */
  verification_token?: string;
  /** Payment details associated with the card to be stored. */
  card: Card;
};

/** Defines the fields that are included in the response body of a request to the [CreateCard](api-endpoint:Cards-CreateCard) endpoint.  Note: if there are errors processing the request, the card field will not be present. */
export type CreateCardResponse = {
  /** Errors resulting from the request. */
  errors?: (Error)[];
  /** The card created by the request. */
  card?: Card;
};

export type CreateCatalogImageRequest = {
  /** A unique string that identifies this CreateCatalogImage request. Keys can be any valid string but must be unique for every CreateCatalogImage request.  See [Idempotency keys](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
  idempotency_key: string;
  /** Unique ID of the `CatalogObject` to attach this `CatalogImage` object to. Leave this field empty to create unattached images, for example if you are building an integration where an image can be attached to catalog items at a later time. */
  object_id?: string;
  /** The new `CatalogObject` of the `IMAGE` type, namely, a `CatalogImage` object, to encapsulate the specified image file. */
  image: CatalogObject;
  /** If this is set to `true`, the image created will be the primary, or first image of the object referenced by `object_id`. If the `CatalogObject` already has a primary `CatalogImage`, setting this field to `true` will replace the primary image. If this is set to `false` and you use the Square API version 2021-12-15 or later, the image id will be appended to the list of `image_ids` on the object.  With Square API version 2021-12-15 or later, the default value is `false`. Otherwise, the effective default value is `true`. */
  is_primary?: boolean;
};

export type CreateCatalogImageResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The newly created `CatalogImage` including a Square-generated URL for the encapsulated image file. */
  image?: CatalogObject;
};

/** Defines the body parameters that can be included in a request to the [CreateCustomerGroup](api-endpoint:CustomerGroups-CreateCustomerGroup) endpoint. */
export type CreateCustomerGroupRequest = {
  /** The idempotency key for the request. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
  /** The customer group to create. */
  group: CustomerGroup;
};

/** Defines the fields that are included in the response body of a request to the [CreateCustomerGroup](api-endpoint:CustomerGroups-CreateCustomerGroup) endpoint.  Either `errors` or `group` is present in a given response (never both). */
export type CreateCustomerGroupResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The successfully created customer group. */
  group?: CustomerGroup;
};

/** Defines the body parameters that can be included in a request to the `CreateCustomer` endpoint. */
export type CreateCustomerRequest = {
  /** The idempotency key for the request.	For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
  /** The given name (that is, the first name) associated with the customer profile.  The maximum length for this value is 300 characters. */
  given_name?: string;
  /** The family name (that is, the last name) associated with the customer profile.  The maximum length for this value is 300 characters. */
  family_name?: string;
  /** A business name associated with the customer profile.  The maximum length for this value is 500 characters. */
  company_name?: string;
  /** A nickname for the customer profile.  The maximum length for this value is 100 characters. */
  nickname?: string;
  /** The email address associated with the customer profile.  The maximum length for this value is 254 characters. */
  email_address?: string;
  /** The physical address associated with the customer profile. For maximum length constraints, see  [Customer addresses](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#address). The `first_name` and `last_name` fields are ignored if they are present in the request. */
  address?: Address;
  /** The phone number associated with the customer profile. The phone number must be valid and can contain 9–16 digits, with an optional `+` prefix and country code. For more information, see [Customer phone numbers](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#phone-number). */
  phone_number?: string;
  /** An optional second ID used to associate the customer profile with an entity in another system.  The maximum length for this value is 100 characters. */
  reference_id?: string;
  /** A custom note associated with the customer profile. */
  note?: string;
  /** The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format. For example, specify `1998-09-21` for September 21, 1998, or `09-21` for September 21. Birthdays are returned in `YYYY-MM-DD` format, where `YYYY` is the specified birth year or `0000` if a birth year is not specified. */
  birthday?: string;
  /** The tax ID associated with the customer profile. This field is available only for customers of sellers in EU countries or the United Kingdom. For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
  tax_ids?: CustomerTaxIds;
};

/** Defines the fields that are included in the response body of a request to the [CreateCustomer](api-endpoint:Customers-CreateCustomer) or [BulkCreateCustomers](api-endpoint:Customers-BulkCreateCustomers) endpoint.  Either `errors` or `customer` is present in a given response (never both). */
export type CreateCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The created customer. */
  customer?: Customer;
};

/** Represents an input to a call to [CreateInventoryAdjustmentReason](api-endpoint:Inventory-CreateInventoryAdjustmentReason). */
export type CreateInventoryAdjustmentReasonRequest = {
  /** A client-supplied, universally unique identifier to make this [CreateInventoryAdjustmentReason](api-endpoint:Inventory-CreateInventoryAdjustmentReason) request idempotent. */
  idempotency_key: string;
  /** The custom inventory adjustment reason to create. Only custom adjustment reasons can be created. */
  adjustment_reason: InventoryAdjustmentReason;
};

/** Represents an output from a call to [CreateInventoryAdjustmentReason](api-endpoint:Inventory-CreateInventoryAdjustmentReason). */
export type CreateInventoryAdjustmentReasonResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The successfully created inventory adjustment reason. */
  adjustment_reason?: InventoryAdjustmentReason;
};

/** Represents a [CreateInvoiceAttachment](api-endpoint:Invoices-CreateInvoiceAttachment) request. */
export type CreateInvoiceAttachmentRequest = {
  /** A unique string that identifies the `CreateInvoiceAttachment` request. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
  /** The description of the attachment to display on the invoice. */
  description?: string;
};

/** Represents a [CreateInvoiceAttachment](api-endpoint:Invoices-CreateInvoiceAttachment) response. */
export type CreateInvoiceAttachmentResponse = {
  /** Metadata about the attachment that was added to the invoice. */
  attachment?: InvoiceAttachment;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Describes a `CreateInvoice` request. */
export type CreateInvoiceRequest = {
  /** The invoice to create. */
  invoice: Invoice;
  /** A unique string that identifies the `CreateInvoice` request. If you do not  provide `idempotency_key` (or provide an empty string as the value), the endpoint  treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
};

/** The response returned by the `CreateInvoice` request. */
export type CreateInvoiceResponse = {
  /** The newly created invoice. */
  invoice?: Invoice;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Represents a [CreateLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-CreateLocationCustomAttributeDefinition) request. */
export type CreateLocationCustomAttributeDefinitionRequest = {
  /** The custom attribute definition to create. Note the following: - With the exception of the `Selection` data type, the `schema` is specified as a simple URL to the JSON schema definition hosted on the Square CDN. For more information, including supported values and constraints, see [Supported data types](https://developer.squareup.com/docs/devtools/customattributes/overview#supported-data-types). - `name` is required unless `visibility` is set to `VISIBILITY_HIDDEN`. */
  custom_attribute_definition: CustomAttributeDefinition;
  /** A unique identifier for this request, used to ensure idempotency. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
};

/** Represents a [CreateLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-CreateLocationCustomAttributeDefinition) response. Either `custom_attribute_definition` or `errors` is present in the response. */
export type CreateLocationCustomAttributeDefinitionResponse = {
  /** The new custom attribute definition. */
  custom_attribute_definition?: CustomAttributeDefinition;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** The request object for the [CreateLocation](api-endpoint:Locations-CreateLocation) endpoint. */
export type CreateLocationRequest = {
  /** The initial values of the location being created. The `name` field is required and must be unique within a seller account. All other fields are optional, but any information you care about for the location should be included. The remaining fields are automatically added based on the data from the [main location](https://developer.squareup.com/docs/locations-api#about-the-main-location). */
  location?: Location;
};

/** The response object returned by the [CreateLocation](api-endpoint:Locations-CreateLocation) endpoint. */
export type CreateLocationResponse = {
  /** Information about [errors](https://developer.squareup.com/docs/build-basics/handling-errors) encountered during the request. */
  errors?: (Error)[];
  /** The newly created `Location` object. */
  location?: Location;
};

export type CreateOrderRequest = {
  /** The order to create. If this field is set, the only other top-level field that can be set is the `idempotency_key`. */
  order?: Order;
  /** A value you specify that uniquely identifies this order among orders you have created.  If you are unsure whether a particular order was created successfully, you can try it again with the same idempotency key without worrying about creating duplicate orders.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
};

/** Defines the fields that are included in the response body of a request to the `CreateOrder` endpoint.  Either `errors` or `order` is present in a given response, but never both. */
export type CreateOrderResponse = {
  /** The newly created order. */
  order?: Order;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

export type CreatePaymentLinkRequest = {
  /** A unique string that identifies this `CreatePaymentLinkRequest` request. If you do not provide a unique string (or provide an empty string as the value), the endpoint treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency). */
  idempotency_key?: string;
  /** A description of the payment link. You provide this optional description that is useful in your application context. It is not used anywhere. */
  description?: string;
  /** Describes an ad hoc item and price for which to generate a quick pay checkout link. For more information, see [Quick Pay Checkout](https://developer.squareup.com/docs/checkout-api/quick-pay-checkout). */
  quick_pay?: QuickPay;
  /** Describes the `Order` for which to create a checkout link. For more information, see [Square Order Checkout](https://developer.squareup.com/docs/checkout-api/square-order-checkout). */
  order?: Order;
  /** Describes optional fields to add to the resulting checkout page. For more information, see [Optional Checkout Configurations](https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations). */
  checkout_options?: CheckoutOptions;
  /** Describes fields to prepopulate in the resulting checkout page. For more information, see [Prepopulate the shipping address](https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations#prepopulate-the-shipping-address). */
  pre_populated_data?: PrePopulatedData;
  /** A note for the payment. After processing the payment, Square adds this note to the resulting `Payment` as well as the post payment confirmation email. */
  payment_note?: string;
};

export type CreatePaymentLinkResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The created payment link. */
  payment_link?: PaymentLink;
  /** The list of related objects. */
  related_resources?: PaymentLinkRelatedResources;
};

/** Describes a request to create a payment using [CreatePayment](api-endpoint:Payments-CreatePayment). */
export type CreatePaymentRequest = {
  /** The ID for the source of funds for this payment. This could be a payment token generated by the Web Payments SDK for any of its [supported methods](https://developer.squareup.com/docs/web-payments/overview#explore-payment-methods), including cards, bank transfers, Afterpay or Cash App Pay. If recording a payment that the seller received outside of Square, specify either "CASH" or "EXTERNAL". For more information, see [Take Payments](https://developer.squareup.com/docs/payments-api/take-payments). */
  source_id: string;
  /** A unique string that identifies this `CreatePayment` request. Keys can be any valid string but must be unique for every `CreatePayment` request.  Note: The number of allowed characters might be less than the stated maximum, if multi-byte characters are used.  For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency). */
  idempotency_key: string;
  /** The amount of money to accept for this payment, not including `tip_money`.  The amount must be specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts).  The currency code must match the currency associated with the business that is accepting the payment. */
  amount_money?: Money;
  /** The amount designated as a tip, in addition to `amount_money`.  The amount must be specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts).  Tips for external vendors such as a 3rd party delivery courier must be recorded using Order.service_charges.  The currency code must match the currency associated with the business that is accepting the payment. */
  tip_money?: Money;
  /** The amount of money that the developer is taking as a fee for facilitating the payment on behalf of the seller.  The amount cannot be more than 90% of the total amount of the payment.  The amount must be specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts).  The fee currency code must match the currency associated with the seller that is accepting the payment. The application must be from a developer account in the same country and using the same currency code as the seller.  For more information about the application fee scenario, see [Take Payments and Collect Fees](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees).  To set this field, `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission is required. For more information, see [Permissions](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees#permissions). */
  app_fee_money?: Money;
  /** Details pertaining to recipients of the application fee. The sum of the amounts in the app_fee_allocations must equal the app_fee_money amount, if present. If populated, an allocation must be present for every party that expects to receive a portion of the application fee, including the application developer. */
  app_fee_allocations?: (unknown)[];
  /** The duration of time after the payment's creation when Square automatically either completes or cancels the payment depending on the `delay_action` field value. For more information, see [Time threshold](https://developer.squareup.com/docs/payments-api/take-payments/card-payments/delayed-capture#time-threshold).  This parameter should be specified as a time duration, in RFC 3339 format.  Note: This feature is only supported for card payments. This parameter can only be set for a delayed capture payment (`autocomplete=false`).  Default:  - Card-present payments: "PT36H" (36 hours) from the creation time. - Card-not-present payments: "P7D" (7 days) from the creation time. */
  delay_duration?: string;
  /** The action to be applied to the payment when the `delay_duration` has elapsed. The action must be CANCEL or COMPLETE. For more information, see [Time Threshold](https://developer.squareup.com/docs/payments-api/take-payments/card-payments/delayed-capture#time-threshold).  Default: CANCEL */
  delay_action?: string;
  /** If set to `true`, this payment will be completed when possible. If set to `false`, this payment is held in an approved state until either explicitly completed (captured) or canceled (voided). For more information, see [Delayed capture](https://developer.squareup.com/docs/payments-api/take-payments/card-payments#delayed-capture-of-a-card-payment).  Default: true */
  autocomplete?: boolean;
  /** Associates a previously created order with this payment. */
  order_id?: string;
  /** The [Customer](entity:Customer) ID of the customer associated with the payment.  This is required if the `source_id` refers to a card on file created using the Cards API. */
  customer_id?: string;
  /** The location ID to associate with the payment. If not specified, the [main location](https://developer.squareup.com/docs/locations-api#about-the-main-location) is used. */
  location_id?: string;
  /** An optional [TeamMember](entity:TeamMember) ID to associate with this payment. */
  team_member_id?: string;
  /** A user-defined ID to associate with the payment.  You can use this field to associate the payment to an entity in an external system (for example, you might specify an order ID that is generated by a third-party shopping cart). */
  reference_id?: string;
  /** An identifying token generated by [payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer). Verification tokens encapsulate customer device information and 3-D Secure challenge results to indicate that Square has verified the buyer identity.  For more information, see [SCA Overview](https://developer.squareup.com/docs/sca-overview). */
  verification_token?: string;
  /** If set to `true` and charging a Square Gift Card, a payment might be returned with `amount_money` equal to less than what was requested. For example, a request for $20 when charging a Square Gift Card with a balance of $5 results in an APPROVED payment of $5. You might choose to prompt the buyer for an additional payment to cover the remainder or cancel the Gift Card payment. This field cannot be `true` when `autocomplete = true`.  For more information, see [Partial amount with Square Gift Cards](https://developer.squareup.com/docs/payments-api/take-payments#partial-payment-gift-card).  Default: false */
  accept_partial_authorization?: boolean;
  /** The buyer's email address. */
  buyer_email_address?: string;
  /** The buyer's phone number. Must follow the following format: 1. A leading + symbol (followed by a country code) 2. The phone number can contain spaces and the special characters `(` , `)` , `-` , and `.`. Alphabetical characters aren't allowed. 3. The phone number must contain between 9 and 16 digits. */
  buyer_phone_number?: string;
  /** The buyer's billing address. */
  billing_address?: Address;
  /** The buyer's shipping address. */
  shipping_address?: Address;
  /** An optional note to be entered by the developer when creating a payment. */
  note?: string;
  /** Optional additional payment information to include on the customer's card statement as part of the statement description. This can be, for example, an invoice number, ticket number, or short description that uniquely identifies the purchase.  Note that the `statement_description_identifier` might get truncated on the statement description to fit the required information including the Square identifier (SQ *) and name of the seller taking the payment. */
  statement_description_identifier?: string;
  /** Additional details required when recording a cash payment (`source_id` is CASH). */
  cash_details?: CashPaymentDetails;
  /** Additional details required when recording an external payment (`source_id` is EXTERNAL). */
  external_details?: ExternalPaymentDetails;
  /** Details about the customer making the payment. */
  customer_details?: CustomerDetails;
  /** An optional field for specifying the offline payment details. This is intended for internal 1st-party callers only. */
  offline_payment_details?: OfflinePaymentDetails;
};

/** Defines the response returned by [CreatePayment](api-endpoint:Payments-CreatePayment).  If there are errors processing the request, the `payment` field might not be present, or it might be present with a status of `FAILED`. */
export type CreatePaymentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The newly created payment. */
  payment?: Payment;
};

/** Defines input parameters in a request to the  [CreateSubscription](api-endpoint:Subscriptions-CreateSubscription) endpoint. */
export type CreateSubscriptionRequest = {
  /** A unique string that identifies this `CreateSubscription` request. If you do not provide a unique string (or provide an empty string as the value), the endpoint treats each request as independent.  For more information, see [Idempotency keys](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string;
  /** The ID of the location the subscription is associated with. */
  location_id: string;
  /** The ID of the [subscription plan variation](https://developer.squareup.com/docs/subscriptions-api/plans-and-variations#plan-variations) created using the Catalog API. */
  plan_variation_id?: string;
  /** The ID of the [customer](entity:Customer) subscribing to the subscription plan variation. */
  customer_id: string;
  /** The `YYYY-MM-DD`-formatted date to start the subscription.  If it is unspecified, the subscription starts immediately. */
  start_date?: string;
  /** The `YYYY-MM-DD`-formatted date when the newly created subscription is scheduled for cancellation.   This date overrides the cancellation date set in the plan variation configuration. If the cancellation date is earlier than the end date of a subscription cycle, the subscription stops at the canceled date and the subscriber is sent a prorated invoice at the beginning of the canceled cycle.   When the subscription plan of the newly created subscription has a fixed number of cycles and the `canceled_date` occurs before the subscription plan completes, the specified `canceled_date` sets the date when the subscription stops through the end of the last cycle. */
  canceled_date?: string;
  /** The tax to add when billing the subscription. The percentage is expressed in decimal form, using a `'.'` as the decimal separator and without a `'%'` sign. For example, a value of 7.5 corresponds to 7.5%. */
  tax_percentage?: string;
  /** A custom price which overrides the cost of a subscription plan variation with `STATIC` pricing. This field does not affect itemized subscriptions with `RELATIVE` pricing. Instead,  you should edit the Subscription's [order template](https://developer.squareup.com/docs/subscriptions-api/manage-subscriptions#phases-and-order-templates). */
  price_override_money?: Money;
  /** The ID of the [subscriber's](entity:Customer) [card](entity:Card) to charge. If it is not specified, the subscriber receives an invoice via email with a link to pay for their subscription. */
  card_id?: string;
  /** The timezone that is used in date calculations for the subscription. If unset, defaults to the location timezone. If a timezone is not configured for the location, defaults to "America/New_York". Format: the IANA Timezone Database identifier for the location timezone. For a list of time zones, see [List of tz database time zones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). */
  timezone?: string;
  /** The origination details of the subscription. */
  source?: SubscriptionSource;
  /** The day-of-the-month to change the billing date to. */
  monthly_billing_anchor_date?: number;
  /** array of phases for this subscription */
  phases?: (Phase)[];
};

/** Defines output parameters in a response from the [CreateSubscription](api-endpoint:Subscriptions-CreateSubscription) endpoint. */
export type CreateSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The newly created subscription.  For more information, see [Subscription object](https://developer.squareup.com/docs/subscriptions-api/manage-subscriptions#subscription-object). */
  subscription?: Subscription;
};

/** Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://wikipedia.org/wiki/ISO_4217). */
export type Currency = "UNKNOWN_CURRENCY" | "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYR" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNY" | "COP" | "COU" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HRK" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LTL" | "LVL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRO" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLL" | "SLE" | "SOS" | "SRD" | "SSP" | "STD" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "USS" | "UYI" | "UYU" | "UZS" | "VEF" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XTS" | "XXX" | "YER" | "ZAR" | "ZMK" | "ZMW" | "BTC" | "XUS";

/** A custom attribute value. Each custom attribute value has a corresponding `CustomAttributeDefinition` object. */
export type CustomAttribute = {
  /** The identifier of the custom attribute definition and its corresponding custom attributes. This value can be a simple key, which is the key that is provided when the custom attribute definition is created, or a qualified key, if the requesting application is not the definition owner. The qualified key consists of the application ID of the custom attribute definition owner followed by the simple key that was provided when the definition was created. It has the format application_id:simple key.  The value for a simple key can contain up to 60 alphanumeric characters, periods (.), underscores (_), and hyphens (-). */
  key?: string | null;
  /** The value assigned to the custom attribute. It is validated against the custom attribute definition's schema on write operations. For more information about custom attribute values, see [Custom Attributes Overview](https://developer.squareup.com/docs/devtools/customattributes/overview). */
  value?: unknown;
  /** Read only. The current version of the custom attribute. This field is incremented when the custom attribute is changed. When updating an existing custom attribute value, you can provide this field and specify the current version of the custom attribute to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency). This field can also be used to enforce strong consistency for reads. For more information about strong consistency for reads, see [Custom Attributes Overview](https://developer.squareup.com/docs/devtools/customattributes/overview). */
  version?: number;
  /** A copy of the `visibility` field value for the associated custom attribute definition. See [CustomAttributeDefinitionVisibility](#type-customattributedefinitionvisibility) for possible values */
  visibility?: CustomAttributeDefinitionVisibility;
  /** A copy of the associated custom attribute definition object. This field is only set when the optional field is specified on the request. */
  definition?: CustomAttributeDefinition;
  /** The timestamp that indicates when the custom attribute was created or was most recently updated, in RFC 3339 format. */
  updated_at?: string;
  /** The timestamp that indicates when the custom attribute was created, in RFC 3339 format. */
  created_at?: string;
};

/** Represents a definition for custom attribute values. A custom attribute definition specifies the key, visibility, schema, and other properties for a custom attribute. */
export type CustomAttributeDefinition = {
  /** The identifier of the custom attribute definition and its corresponding custom attributes. This value can be a simple key, which is the key that is provided when the custom attribute definition is created, or a qualified key, if the requesting application is not the definition owner. The qualified key consists of the application ID of the custom attribute definition owner followed by the simple key that was provided when the definition was created. It has the format application_id:simple key.  The value for a simple key can contain up to 60 alphanumeric characters, periods (.), underscores (_), and hyphens (-).  This field can not be changed after the custom attribute definition is created. This field is required when creating a definition and must be unique per application, seller, and resource type. */
  key?: string | null;
  /** The JSON schema for the custom attribute definition, which determines the data type of the corresponding custom attributes. For more information, see [Custom Attributes Overview](https://developer.squareup.com/docs/devtools/customattributes/overview). This field is required when creating a definition. */
  schema?: { [key: string]: unknown } | null;
  /** The name of the custom attribute definition for API and seller-facing UI purposes. The name must be unique within the seller and application pair. This field is required if the `visibility` field is `VISIBILITY_READ_ONLY` or `VISIBILITY_READ_WRITE_VALUES`. */
  name?: string | null;
  /** Seller-oriented description of the custom attribute definition, including any constraints that the seller should observe. May be displayed as a tooltip in Square UIs. This field is required if the `visibility` field is `VISIBILITY_READ_ONLY` or `VISIBILITY_READ_WRITE_VALUES`. */
  description?: string | null;
  /** Specifies how the custom attribute definition and its values should be shared with the seller and other applications. If no value is specified, the value defaults to `VISIBILITY_HIDDEN`. See [Visibility](#type-visibility) for possible values */
  visibility?: CustomAttributeDefinitionVisibility;
  /** Read only. The current version of the custom attribute definition. The value is incremented each time the custom attribute definition is updated. When updating a custom attribute definition, you can provide this field and specify the current version of the custom attribute definition to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency).  On writes, this field must be set to the latest version. Stale writes are rejected.  This field can also be used to enforce strong consistency for reads. For more information about strong consistency for reads, see [Custom Attributes Overview](https://developer.squareup.com/docs/devtools/customattributes/overview). */
  version?: number;
  /** The timestamp that indicates when the custom attribute definition was created or most recently updated, in RFC 3339 format. */
  updated_at?: string;
  /** The timestamp that indicates when the custom attribute definition was created, in RFC 3339 format. */
  created_at?: string;
};

/** The level of permission that a seller or other applications requires to view this custom attribute definition. The `Visibility` field controls who can read and write the custom attribute values and custom attribute definition. */
export type CustomAttributeDefinitionVisibility = "VISIBILITY_HIDDEN" | "VISIBILITY_READ_ONLY" | "VISIBILITY_READ_WRITE_VALUES";

/** Supported custom attribute query expressions for calling the [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems) endpoint to search for items or item variations. */
export type CustomAttributeFilter = {
  /** A query expression to filter items or item variations by matching their custom attributes' `custom_attribute_definition_id` property value against the the specified id. Exactly one of `custom_attribute_definition_id` or `key` must be specified. */
  custom_attribute_definition_id?: string | null;
  /** A query expression to filter items or item variations by matching their custom attributes' `key` property value against the specified key. Exactly one of `custom_attribute_definition_id` or `key` must be specified. */
  key?: string | null;
  /** A query expression to filter items or item variations by matching their custom attributes' `string_value`  property value against the specified text. Exactly one of `string_filter`, `number_filter`, `selection_uids_filter`, or `bool_filter` must be specified. */
  string_filter?: string | null;
  /** A query expression to filter items or item variations with their custom attributes containing a number value within the specified range. Exactly one of `string_filter`, `number_filter`, `selection_uids_filter`, or `bool_filter` must be specified. */
  number_filter?: Range;
  /** A query expression to filter items or item variations by matching  their custom attributes' `selection_uid_values` values against the specified selection uids. Exactly one of `string_filter`, `number_filter`, `selection_uids_filter`, or `bool_filter` must be specified. */
  selection_uids_filter?: (string)[] | null;
  /** A query expression to filter items or item variations by matching their custom attributes' `boolean_value` property values against the specified Boolean expression. Exactly one of `string_filter`, `number_filter`, `selection_uids_filter`, or `bool_filter` must be specified. */
  bool_filter?: boolean | null;
};

/** Describes a custom form field to add to the checkout page to collect more information from buyers during checkout. For more information, see [Specify checkout options](https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations#specify-checkout-options-1). */
export type CustomField = {
  /** The title of the custom field. */
  title: string;
};

/** Represents a Square customer profile in the Customer Directory of a Square seller. */
export type Customer = {
  /** A unique Square-assigned ID for the customer profile.  If you need this ID for an API request, use the ID returned when you created the customer profile or call the [SearchCustomers](api-endpoint:Customers-SearchCustomers)  or [ListCustomers](api-endpoint:Customers-ListCustomers) endpoint. */
  id?: string;
  /** The timestamp when the customer profile was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp when the customer profile was last updated, in RFC 3339 format. */
  updated_at?: string;
  /** The given name (that is, the first name) associated with the customer profile. */
  given_name?: string | null;
  /** The family name (that is, the last name) associated with the customer profile. */
  family_name?: string | null;
  /** A nickname for the customer profile. */
  nickname?: string | null;
  /** A business name associated with the customer profile. */
  company_name?: string | null;
  /** The email address associated with the customer profile. */
  email_address?: string | null;
  /** The physical address associated with the customer profile. */
  address?: Address;
  /** The phone number associated with the customer profile. */
  phone_number?: string | null;
  /** The birthday associated with the customer profile, in `YYYY-MM-DD` format. For example, `1998-09-21` represents September 21, 1998, and `0000-09-21` represents September 21 (without a birth year). */
  birthday?: string | null;
  /** An optional second ID used to associate the customer profile with an entity in another system. */
  reference_id?: string | null;
  /** A custom note associated with the customer profile. */
  note?: string | null;
  /** Represents general customer preferences. */
  preferences?: CustomerPreferences;
  /** The method used to create the customer profile. See [CustomerCreationSource](#type-customercreationsource) for possible values */
  creation_source?: CustomerCreationSource;
  /** The IDs of [customer groups](entity:CustomerGroup) the customer belongs to. */
  group_ids?: (string)[] | null;
  /** The IDs of [customer segments](entity:CustomerSegment) the customer belongs to. */
  segment_ids?: (string)[] | null;
  /** The Square-assigned version number of the customer profile. The version number is incremented each time an update is committed to the customer profile, except for changes to customer segment membership. */
  version?: number;
  /** The tax ID associated with the customer profile. This field is present only for customers of sellers in EU countries or the United Kingdom.  For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
  tax_ids?: CustomerTaxIds;
};

/** The customer address filter. This filter is used in a [CustomerCustomAttributeFilterValue](entity:CustomerCustomAttributeFilterValue) filter when searching by an `Address`-type custom attribute. */
export type CustomerAddressFilter = {
  /** The postal code to search for. Only an `exact` match is supported. */
  postal_code?: CustomerTextFilter;
  /** The country code to search for. See [Country](#type-country) for possible values */
  country?: Country;
};

/** Indicates the method used to create the customer profile. */
export type CustomerCreationSource = "OTHER" | "APPOINTMENTS" | "COUPON" | "DELETION_RECOVERY" | "DIRECTORY" | "EGIFTING" | "EMAIL_COLLECTION" | "FEEDBACK" | "IMPORT" | "INVOICES" | "LOYALTY" | "MARKETING" | "MERGE" | "ONLINE_STORE" | "INSTANT_PROFILE" | "TERMINAL" | "THIRD_PARTY" | "THIRD_PARTY_IMPORT" | "UNMERGE_RECOVERY";

/** The creation source filter.  If one or more creation sources are set, customer profiles are included in, or excluded from, the result if they match at least one of the filter criteria. */
export type CustomerCreationSourceFilter = {
  /** The list of creation sources used as filtering criteria. See [CustomerCreationSource](#type-customercreationsource) for possible values */
  values?: (CustomerCreationSource)[] | null;
  /** Indicates whether a customer profile matching the filter criteria should be included in the result or excluded from the result.  Default: `INCLUDE`. See [CustomerInclusionExclusion](#type-customerinclusionexclusion) for possible values */
  rule?: CustomerInclusionExclusion;
};

/** The custom attribute filter. Use this filter in a set of [custom attribute filters](entity:CustomerCustomAttributeFilters) to search based on the value or last updated date of a customer-related [custom attribute](entity:CustomAttribute). */
export type CustomerCustomAttributeFilter = {
  /** The `key` of the [custom attribute](entity:CustomAttribute) to filter by. The key is the identifier of the custom attribute (and the corresponding custom attribute definition) and can be retrieved using the [Customer Custom Attributes API](api:CustomerCustomAttributes). */
  key: string;
  /** A filter that corresponds to the data type of the target custom attribute. For example, provide the `phone` filter to search based on the value of a `PhoneNumber`-type custom attribute. The data type is specified by the schema field of the custom attribute definition, which can be retrieved using the [Customer Custom Attributes API](api:CustomerCustomAttributes).  You must provide this `filter` field, the `updated_at` field, or both. */
  filter?: CustomerCustomAttributeFilterValue;
  /** The date range for when the custom attribute was last updated. The date range can include `start_at`, `end_at`, or both. Range boundaries are inclusive. Dates are specified as RFC 3339 timestamps.  You must provide this `updated_at` field, the `filter` field, or both. */
  updated_at?: TimeRange;
};

/** A type-specific filter used in a [custom attribute filter](entity:CustomerCustomAttributeFilter) to search based on the value  of a customer-related [custom attribute](entity:CustomAttribute). */
export type CustomerCustomAttributeFilterValue = {
  /** A filter for a query based on the value of an `Email`-type custom attribute. This filter is case-insensitive and can include `exact` or `fuzzy`, but not both.  For an `exact` match, provide the complete email address.  For a `fuzzy` match, provide a query expression containing one or more query tokens to match against the email address. Square removes any punctuation (including periods (.), underscores (_), and the @ symbol) and tokenizes the email addresses on spaces. A match is found if a tokenized email address contains all the tokens in the search query, irrespective of the token order. For example, `Steven gmail` matches steven.jones@gmail.com and mygmail@stevensbakery.com. */
  email?: CustomerTextFilter;
  /** A filter for a query based on the value of a `PhoneNumber`-type custom attribute. This filter is case-insensitive and can include `exact` or `fuzzy`, but not both.  For an `exact` match, provide the complete phone number. This is always an E.164-compliant phone number that starts with the + sign followed by the country code and subscriber number. For example, the format for a US phone number is +12061112222.  For a `fuzzy` match, provide a query expression containing one or more query tokens to match against the phone number. Square removes any punctuation and tokenizes the expression on spaces. A match is found if a tokenized phone number contains all the tokens in the search query, irrespective of the token order. For example, `415 123 45` is tokenized to `415`, `123`, and `45`, which matches +14151234567 and +12345674158, but does not match +1234156780. Similarly, the expression `415` matches +14151234567, +12345674158, and +1234156780. */
  phone?: CustomerTextFilter;
  /** A filter for a query based on the value of a `String`-type custom attribute. This filter is case-insensitive and  can include `exact` or `fuzzy`, but not both.  For an `exact` match, provide the complete string.  For a `fuzzy` match, provide a query expression containing one or more query tokens in any order that contain complete words to match against the string. Square tokenizes the expression using a grammar-based tokenizer. For example, the expressions `quick brown`, `brown quick`, and `quick fox` match "The quick brown fox jumps over the lazy dog". However, `quick foxes` and `qui` do not match. */
  text?: CustomerTextFilter;
  /** A filter for a query based on the display name for a `Selection`-type custom attribute value. This filter is case-sensitive and can contain `any`, `all`, or both. The `none` condition is not supported.  Provide the display name of each item that you want to search for. To find the display names for the selection, use the  [Customer Custom Attributes API](api:CustomerCustomAttributes) to retrieve the corresponding custom attribute definition and then check the `schema.items.names` field. For more information, see [Search based on selection](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#custom-attribute-value-filter-selection).  Note that when a `Selection`-type custom attribute is assigned to a customer profile, the custom attribute value is a list of one or more UUIDs (sourced from the `schema.items.enum` field) that map to the item names. These UUIDs are unique per seller. */
  selection?: FilterValue;
  /** A filter for a query based on the value of a `Date`-type custom attribute.  Provide a date range for this filter using `start_at`, `end_at`, or both. Range boundaries are inclusive. Dates can be specified in `YYYY-MM-DD` format or as RFC 3339 timestamps. */
  date?: TimeRange;
  /** A filter for a query based on the value of a `Number`-type custom attribute, which can be an integer or a decimal with up to 5 digits of precision.  Provide a numerical range for this filter using `start_at`, `end_at`, or both. Range boundaries are inclusive. Numbers are specified as decimals or integers. The absolute value of range boundaries must not exceed `(2^63-1)/10^5`, or 92233720368547. */
  number?: FloatNumberRange;
  /** A filter for a query based on the value of a `Boolean`-type custom attribute. */
  boolean?: boolean | null;
  /** A filter for a query based on the value of an `Address`-type custom attribute. The filter can include `postal_code`, `country`, or both. */
  address?: CustomerAddressFilter;
};

/** The custom attribute filters in a set of [customer filters](entity:CustomerFilter) used in a search query. Use this filter to search based on [custom attributes](entity:CustomAttribute) that are assigned to customer profiles. For more information, see [Search by custom attribute](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#search-by-custom-attribute). */
export type CustomerCustomAttributeFilters = {
  /** The custom attribute filters. Each filter must specify `key` and include the `filter` field with a type-specific filter, the `updated_at` field, or both. The provided keys must be unique within the list of custom attribute filters. */
  filters?: (CustomerCustomAttributeFilter)[] | null;
};

/** Details about the customer making the payment. */
export type CustomerDetails = {
  /** Indicates whether the customer initiated the payment. */
  customer_initiated?: boolean | null;
  /** Indicates that the seller keyed in payment details on behalf of the customer. This is used to flag a payment as Mail Order / Telephone Order (MOTO). */
  seller_keyed_in?: boolean | null;
};

/** Represents the filtering criteria in a [search query](entity:CustomerQuery) that defines how to filter customer profiles returned in [SearchCustomers](api-endpoint:Customers-SearchCustomers) results. */
export type CustomerFilter = {
  /** A filter to select customers based on their creation source. */
  creation_source?: CustomerCreationSourceFilter;
  /** A filter to select customers based on when they were created. */
  created_at?: TimeRange;
  /** A filter to select customers based on when they were last updated. */
  updated_at?: TimeRange;
  /** A filter to [select customers by their email address](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#search-by-email-address)  visible to the seller.  This filter is case-insensitive.  For [exact matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#exact-search-by-email-address), this filter causes the search to return customer profiles  whose `email_address` field value are identical to the email address provided in the query.  For [fuzzy matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#fuzzy-search-by-email-address),  this filter causes the search to return customer profiles  whose `email_address` field value has a token-wise partial match against the filtering  expression in the query. For example, with `Steven gmail` provided in a search query, the search returns customers whose email address is `steven.johnson@gmail.com`  or `mygmail@stevensbakery.com`. Square removes any punctuation (including periods (.), underscores (_), and the @ symbol) and tokenizes the email addresses on spaces. A match is found if a tokenized email address contains all the tokens in the search query,  irrespective of the token order. */
  email_address?: CustomerTextFilter;
  /** A filter to [select customers by their phone numbers](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#search-by-phone-number) visible to the seller.  For [exact matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#exact-search-by-phone-number), this filter returns customers whose phone number matches the specified query expression. The number in the query must be of an E.164-compliant form. In particular, it must include the leading `+` sign followed by a country code and then a subscriber number. For example, the standard E.164 form of a US phone number is `+12062223333` and an E.164-compliant variation is `+1 (206) 222-3333`. To match the query expression, stored customer phone numbers are converted to the standard E.164 form.  For [fuzzy matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#fuzzy-search-by-phone-number), this filter returns customers whose phone number matches the token or tokens provided in the query expression. For example, with `415` provided in a search query, the search returns customers with the phone numbers `+1-415-212-1200`, `+1-212-415-1234`, and `+1 (551) 234-1567`. Similarly, a search query of `415 123` returns customers with the phone numbers `+1-212-415-1234` and `+1 (551) 234-1567` but not `+1-212-415-1200`. A match is found if a tokenized phone number contains all the tokens in the search query, irrespective of the token order. */
  phone_number?: CustomerTextFilter;
  /** A filter to [select customers by their reference IDs](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#search-by-reference-id). This filter is case-insensitive.  [Exact matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#exact-search-by-reference-id)  of a customer's reference ID against a query's reference ID is evaluated as an exact match between two strings, character by character in the given order.  [Fuzzy matching](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#fuzzy-search-by-reference-id)  of stored reference IDs against queried reference IDs works  exactly the same as fuzzy matching on email addresses. Non-alphanumeric characters  are replaced by spaces to tokenize stored and queried reference IDs. A match is found if a tokenized stored reference ID contains all tokens specified in any order in the query. For example, a query of `NYC M` matches customer profiles with the `reference_id` value of `NYC_M_35_JOHNSON` and `NYC_27_MURRAY`. */
  reference_id?: CustomerTextFilter;
  /** A filter to select customers based on the [groups](entity:CustomerGroup) they belong to. Group membership is controlled by sellers and developers.  The `group_ids` filter has the following syntax: ``` "group_ids": { "any":  ["{group_a_id}", "{group_b_id}", ...], "all":  ["{group_1_id}", "{group_2_id}", ...], "none": ["{group_i_id}", "{group_ii_id}", ...] } ```  You can use any combination of the `any`, `all`, and `none` fields in the filter. With `any`, the search returns customers in groups `a` or `b` or any other group specified in the list. With `all`, the search returns customers in groups `1` and `2` and all other groups specified in the list. With `none`, the search returns customers not in groups `i` or `ii` or any other group specified in the list.  If any of the search conditions are not met, including when an invalid or non-existent group ID is provided, the result is an empty object (`{}`). */
  group_ids?: FilterValue;
  /** A filter to select customers based on one or more custom attributes.   This filter can contain up to 10 custom attribute filters. Each custom attribute filter specifies filtering criteria for a target custom attribute. If multiple custom attribute filters are provided, they are combined as an `AND` operation.  To be valid for a search, the custom attributes must be visible to the requesting application. For more information, including example queries, see [Search by custom attribute](https://developer.squareup.com/docs/customers-api/use-the-api/search-customers#search-by-custom-attribute).  Square returns matching customer profiles, which do not contain custom attributes. To retrieve customer-related custom attributes, use the [Customer Custom Attributes API](api:CustomerCustomAttributes). For example, you can call [RetrieveCustomerCustomAttribute](api-endpoint:CustomerCustomAttributes-RetrieveCustomerCustomAttribute) using a customer ID from the result set. */
  custom_attribute?: CustomerCustomAttributeFilters;
  /**  A filter to select customers based on the [segments](entity:CustomerSegment) they belong to. Segment membership is dynamic and adjusts automatically based on whether customers meet the segment criteria.  You can provide up to three segment IDs in the filter, using any combination of the `all`, `any`, and `none` fields. For the following example, the results include customers who belong to both segment A and segment B but do not belong to segment C.  ``` "segment_ids": { "all":  ["{segment_A_id}", "{segment_B_id}"], "none":  ["{segment_C_id}"] } ```  If an invalid or non-existent segment ID is provided in the filter, Square stops processing the request and returns a `400 BAD_REQUEST` error that includes the segment ID. */
  segment_ids?: FilterValue;
};

/** Represents a group of customer profiles.   Customer groups can be created, be modified, and have their membership defined using  the Customers API or within the Customer Directory in the Square Seller Dashboard or Point of Sale. */
export type CustomerGroup = {
  /** A unique Square-generated ID for the customer group. */
  id?: string;
  /** The name of the customer group. */
  name: string;
  /** The timestamp when the customer group was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp when the customer group was last updated, in RFC 3339 format. */
  updated_at?: string;
};

/** Indicates whether customers should be included in, or excluded from, the result set when they match the filtering criteria. */
export type CustomerInclusionExclusion = "INCLUDE" | "EXCLUDE";

/** Represents communication preferences for the customer profile. */
export type CustomerPreferences = {
  /** Indicates whether the customer has unsubscribed from marketing campaign emails. A value of `true` means that the customer chose to opt out of email marketing from the current Square seller or from all Square sellers. This value is read-only from the Customers API. */
  email_unsubscribed?: boolean | null;
};

/** Represents filtering and sorting criteria for a [SearchCustomers](api-endpoint:Customers-SearchCustomers) request. */
export type CustomerQuery = {
  /** The filtering criteria for the search query. A query can contain multiple filters in any combination. Multiple filters are combined as `AND` statements.  __Note:__ Combining multiple filters as `OR` statements is not supported. Instead, send multiple single-filter searches and join the result sets. */
  filter?: CustomerFilter;
  /** Sorting criteria for query results. The default behavior is to sort  customers alphabetically by `given_name` and `family_name`. */
  sort?: CustomerSort;
};

/** Represents a group of customer profiles that match one or more predefined filter criteria.   Segments (also known as Smart Groups) are defined and created within the Customer Directory in the Square Seller Dashboard or Point of Sale. */
export type CustomerSegment = {
  /** A unique Square-generated ID for the segment. */
  id?: string;
  /** The name of the segment. */
  name: string;
  /** The timestamp when the segment was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp when the segment was last updated, in RFC 3339 format. */
  updated_at?: string;
};

/** Represents the sorting criteria in a [search query](entity:CustomerQuery) that defines how to sort customer profiles returned in [SearchCustomers](api-endpoint:Customers-SearchCustomers) results. */
export type CustomerSort = {
  /** Indicates the fields to use as the sort key, which is either the default set of fields or `created_at`.  The default value is `DEFAULT`. See [CustomerSortField](#type-customersortfield) for possible values */
  field?: CustomerSortField;
  /** Indicates the order in which results should be sorted based on the sort field value. Strings use standard alphabetic comparison to determine order. Strings representing numbers are sorted as strings.  The default value is `ASC`. See [SortOrder](#type-sortorder) for possible values */
  order?: SortOrder;
};

/** Specifies customer attributes as the sort key to customer profiles returned from a search. */
export type CustomerSortField = "DEFAULT" | "CREATED_AT";

/** Represents the tax ID associated with a [customer profile](entity:Customer). The corresponding `tax_ids` field is available only for customers of sellers in EU countries or the United Kingdom.  For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
export type CustomerTaxIds = {
  /** The EU VAT identification number for the customer. For example, `IE3426675K`. The ID can contain alphanumeric characters only. */
  eu_vat?: string | null;
};

/** A filter to select customers based on exact or fuzzy matching of customer attributes against a specified query. Depending on the customer attributes,  the filter can be case-sensitive. This filter can be exact or fuzzy, but it cannot be both. */
export type CustomerTextFilter = {
  /** Use the exact filter to select customers whose attributes match exactly the specified query. */
  exact?: string | null;
  /** Use the fuzzy filter to select customers whose attributes match the specified query  in a fuzzy manner. When the fuzzy option is used, search queries are tokenized, and then  each query token must be matched somewhere in the searched attribute. For single token queries,  this is effectively the same behavior as a partial match operation. */
  fuzzy?: string | null;
};

/** Indicates the specific day  of the week. */
export type DayOfWeek = "SUN" | "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT";

export type DeleteCatalogObjectResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The IDs of all catalog objects deleted by this request. Multiple IDs may be returned when associated objects are also deleted, for example a catalog item variation will be deleted (and its ID included in this field) when its parent catalog item is deleted. */
  deleted_object_ids?: (string)[];
  /** The database [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) of this deletion in RFC 3339 format, e.g., `2016-09-04T23:59:33.123Z`. */
  deleted_at?: string;
};

/** Defines the fields that are included in the response body of a request to the [DeleteCustomerGroup](api-endpoint:CustomerGroups-DeleteCustomerGroup) endpoint. */
export type DeleteCustomerGroupResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Defines the fields that are included in the response body of a request to the `DeleteCustomer` endpoint. */
export type DeleteCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Represents an input to a call to [DeleteInventoryAdjustmentReason](api-endpoint:Inventory-DeleteInventoryAdjustmentReason). */
export type DeleteInventoryAdjustmentReasonRequest = {
  /** The identifier of the custom inventory adjustment reason to soft delete. */
  reason_id: InventoryAdjustmentReasonId;
};

/** Represents an output from a call to [DeleteInventoryAdjustmentReason](api-endpoint:Inventory-DeleteInventoryAdjustmentReason). */
export type DeleteInventoryAdjustmentReasonResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The successfully soft-deleted inventory adjustment reason. */
  adjustment_reason?: InventoryAdjustmentReason;
};

/** Represents a [DeleteInvoiceAttachment](api-endpoint:Invoices-DeleteInvoiceAttachment) response. */
export type DeleteInvoiceAttachmentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Describes a `DeleteInvoice` response. */
export type DeleteInvoiceResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Represents a response from a delete request containing error messages if there are any. */
export type DeleteLocationCustomAttributeDefinitionResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

export type DeletePaymentLinkResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The ID of the link that is deleted. */
  id?: string;
  /** The ID of the order that is canceled. When a payment link is deleted, Square updates the the `state` (of the order that the checkout link created) to CANCELED. */
  cancelled_order_id?: string;
};

/** Defines output parameters in a response of the [DeleteSubscriptionAction](api-endpoint:Subscriptions-DeleteSubscriptionAction) endpoint. */
export type DeleteSubscriptionActionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The subscription that has the specified action deleted. */
  subscription?: Subscription;
};

/** Details about a refund's destination. */
export type DestinationDetails = {
  /** Details about a card refund. Only populated if the destination_type is `CARD`. */
  card_details?: DestinationDetailsCardRefundDetails;
  /** Details about a cash refund. Only populated if the destination_type is `CASH`. */
  cash_details?: DestinationDetailsCashRefundDetails;
  /** Details about an external refund. Only populated if the destination_type is `EXTERNAL`. */
  external_details?: DestinationDetailsExternalRefundDetails;
};

export type DestinationDetailsCardRefundDetails = {
  /** The card's non-confidential details. */
  card?: Card;
  /** The method used to enter the card's details for the refund. The method can be `KEYED`, `SWIPED`, `EMV`, `ON_FILE`, or `CONTACTLESS`. */
  entry_method?: string | null;
  /** The authorization code provided by the issuer when a refund is approved. */
  auth_result_code?: string | null;
};

/** Stores details about a cash refund. Contains only non-confidential information. */
export type DestinationDetailsCashRefundDetails = {
  /** The amount and currency of the money supplied by the seller. */
  seller_supplied_money: Money;
  /** The amount of change due back to the seller. This read-only field is calculated from the `amount_money` and `seller_supplied_money` fields. */
  change_back_money?: Money;
};

/** Stores details about an external refund. Contains only non-confidential information. */
export type DestinationDetailsExternalRefundDetails = {
  /** The type of external refund the seller paid to the buyer. It can be one of the following: - CHECK - Refunded using a physical check. - BANK_TRANSFER - Refunded using external bank transfer. - OTHER\_GIFT\_CARD - Refunded using a non-Square gift card. - CRYPTO - Refunded using a crypto currency. - SQUARE_CASH - Refunded using Square Cash App. - SOCIAL - Refunded using peer-to-peer payment applications. - EXTERNAL - A third-party application gathered this refund outside of Square. - EMONEY - Refunded using an E-money provider. - CARD - A credit or debit card that Square does not support. - STORED_BALANCE - Use for house accounts, store credit, and so forth. - FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals - OTHER - A type not listed here. */
  type: string;
  /** A description of the external refund source. For example, "Food Delivery Service". */
  source: string;
  /** An ID to associate the refund to its originating source. */
  source_id?: string | null;
};

/** Details about the device that took the payment. */
export type DeviceDetails = {
  /** The Square-issued ID of the device. */
  device_id?: string | null;
  /** The Square-issued installation ID for the device. */
  device_installation_id?: string | null;
  /** The name of the device set by the seller. */
  device_name?: string | null;
};

/** Additional details about `WALLET` type payments. Contains only non-confidential information. */
export type DigitalWalletDetails = {
  /** The status of the `WALLET` payment. The status can be `AUTHORIZED`, `CAPTURED`, `VOIDED`, or `FAILED`. */
  status?: string | null;
  /** The brand used for the `WALLET` payment. The brand can be `CASH_APP`, `PAYPAY`, `ALIPAY`, `RAKUTEN_PAY`, `AU_PAY`, `D_BARAI`, `MERPAY`, `WECHAT_PAY`, `LIGHTNING` or `UNKNOWN`. */
  brand?: string | null;
  /** Brand-specific details for payments with the `brand` of `CASH_APP`. */
  cash_app_details?: CashAppDetails;
  /** Brand-specific details for payments with the `brand` of `LIGHTNING`. */
  lightning_details?: LightningDetails;
  /** Information about errors encountered during the payment. */
  errors?: (Error)[];
};

/** Defines the fields that are included in the response body of a request to the [DisableCard](api-endpoint:Cards-DisableCard) endpoint.  Note: if there are errors processing the request, the card field will not be present. */
export type DisableCardResponse = {
  /** Information on errors encountered during the request. */
  errors?: (Error)[];
  /** The retrieved card. */
  card?: Card;
};

/** Details specific to electronic money payments. */
export type ElectronicMoneyDetails = {
  /** Details specific to FeliCa payments. */
  felica_details?: FelicaDetails;
};

/** Represents an error encountered during a request to the Connect API.  See [Handling errors](https://developer.squareup.com/docs/build-basics/handling-errors) for more information. */
export type Error = {
  /** The high-level category for the error. See [ErrorCategory](#type-errorcategory) for possible values */
  category: ErrorCategory;
  /** The specific code of the error. See [ErrorCode](#type-errorcode) for possible values */
  code: ErrorCode;
  /** A human-readable description of the error for debugging purposes. */
  detail?: string;
  /** The name of the field provided in the original request (if any) that the error pertains to. */
  field?: string;
};

/** Indicates which high-level category of error has occurred during a request to the Connect API. */
export type ErrorCategory = "API_ERROR" | "AUTHENTICATION_ERROR" | "INVALID_REQUEST_ERROR" | "RATE_LIMIT_ERROR" | "PAYMENT_METHOD_ERROR" | "REFUND_ERROR" | "MERCHANT_SUBSCRIPTION_ERROR" | "EXTERNAL_VENDOR_ERROR";

/** Indicates the specific error that occurred during a request to a Square API. */
export type ErrorCode = "INTERNAL_SERVER_ERROR" | "UNAUTHORIZED" | "ACCESS_TOKEN_EXPIRED" | "ACCESS_TOKEN_REVOKED" | "CLIENT_DISABLED" | "FORBIDDEN" | "INSUFFICIENT_SCOPES" | "APPLICATION_DISABLED" | "V1_APPLICATION" | "V1_ACCESS_TOKEN" | "CARD_PROCESSING_NOT_ENABLED" | "MERCHANT_SUBSCRIPTION_NOT_FOUND" | "BAD_REQUEST" | "MISSING_REQUIRED_PARAMETER" | "INCORRECT_TYPE" | "INVALID_TIME" | "INVALID_TIME_RANGE" | "INVALID_VALUE" | "INVALID_CURSOR" | "UNKNOWN_QUERY_PARAMETER" | "CONFLICTING_PARAMETERS" | "EXPECTED_JSON_BODY" | "INVALID_SORT_ORDER" | "VALUE_REGEX_MISMATCH" | "VALUE_TOO_SHORT" | "VALUE_TOO_LONG" | "VALUE_TOO_LOW" | "VALUE_TOO_HIGH" | "VALUE_EMPTY" | "ARRAY_LENGTH_TOO_LONG" | "ARRAY_LENGTH_TOO_SHORT" | "ARRAY_EMPTY" | "EXPECTED_BOOLEAN" | "EXPECTED_INTEGER" | "EXPECTED_FLOAT" | "EXPECTED_STRING" | "EXPECTED_OBJECT" | "EXPECTED_ARRAY" | "EXPECTED_MAP" | "EXPECTED_BASE64_ENCODED_BYTE_ARRAY" | "INVALID_ARRAY_VALUE" | "INVALID_ENUM_VALUE" | "INVALID_CONTENT_TYPE" | "INVALID_FORM_VALUE" | "CUSTOMER_NOT_FOUND" | "ONE_INSTRUMENT_EXPECTED" | "NO_FIELDS_SET" | "TOO_MANY_MAP_ENTRIES" | "MAP_KEY_LENGTH_TOO_SHORT" | "MAP_KEY_LENGTH_TOO_LONG" | "CUSTOMER_MISSING_NAME" | "CUSTOMER_MISSING_EMAIL" | "INVALID_PAUSE_LENGTH" | "INVALID_DATE" | "UNSUPPORTED_COUNTRY" | "UNSUPPORTED_CURRENCY" | "APPLE_TTP_PIN_TOKEN" | "CARD_EXPIRED" | "INVALID_EXPIRATION" | "INVALID_EXPIRATION_YEAR" | "INVALID_EXPIRATION_DATE" | "UNSUPPORTED_CARD_BRAND" | "UNSUPPORTED_ENTRY_METHOD" | "INVALID_ENCRYPTED_CARD" | "INVALID_CARD" | "PAYMENT_AMOUNT_MISMATCH" | "GENERIC_DECLINE" | "CVV_FAILURE" | "ADDRESS_VERIFICATION_FAILURE" | "INVALID_ACCOUNT" | "CURRENCY_MISMATCH" | "INSUFFICIENT_FUNDS" | "INSUFFICIENT_PERMISSIONS" | "CARDHOLDER_INSUFFICIENT_PERMISSIONS" | "INVALID_LOCATION" | "TRANSACTION_LIMIT" | "VOICE_FAILURE" | "PAN_FAILURE" | "EXPIRATION_FAILURE" | "CARD_NOT_SUPPORTED" | "READER_DECLINED" | "INVALID_PIN" | "MISSING_PIN" | "MISSING_ACCOUNT_TYPE" | "INVALID_POSTAL_CODE" | "INVALID_FEES" | "MANUALLY_ENTERED_PAYMENT_NOT_SUPPORTED" | "PAYMENT_LIMIT_EXCEEDED" | "GIFT_CARD_AVAILABLE_AMOUNT" | "ACCOUNT_UNUSABLE" | "BUYER_REFUSED_PAYMENT" | "DELAYED_TRANSACTION_EXPIRED" | "DELAYED_TRANSACTION_CANCELED" | "DELAYED_TRANSACTION_CAPTURED" | "DELAYED_TRANSACTION_FAILED" | "CARD_TOKEN_EXPIRED" | "CARD_TOKEN_USED" | "AMOUNT_TOO_HIGH" | "AMOUNT_TOO_LOW" | "UNSUPPORTED_INSTRUMENT_TYPE" | "REFUND_AMOUNT_INVALID" | "REFUND_ALREADY_PENDING" | "PAYMENT_NOT_REFUNDABLE" | "PAYMENT_NOT_REFUNDABLE_DUE_TO_DISPUTE" | "REFUND_ERROR_PAYMENT_NEEDS_COMPLETION" | "REFUND_DECLINED" | "INSUFFICIENT_PERMISSIONS_FOR_REFUND" | "INVALID_CARD_DATA" | "SOURCE_USED" | "SOURCE_EXPIRED" | "UNSUPPORTED_LOYALTY_REWARD_TIER" | "LOCATION_MISMATCH" | "ORDER_UNPAID_NOT_RETURNABLE" | "PARTIAL_PAYMENT_DELAY_CAPTURE_NOT_SUPPORTED" | "IDEMPOTENCY_KEY_REUSED" | "UNEXPECTED_VALUE" | "SANDBOX_NOT_SUPPORTED" | "INVALID_EMAIL_ADDRESS" | "INVALID_PHONE_NUMBER" | "CHECKOUT_EXPIRED" | "BAD_CERTIFICATE" | "INVALID_SQUARE_VERSION_FORMAT" | "API_VERSION_INCOMPATIBLE" | "CARD_PRESENCE_REQUIRED" | "UNSUPPORTED_SOURCE_TYPE" | "CARD_MISMATCH" | "PLAID_ERROR" | "PLAID_ERROR_ITEM_LOGIN_REQUIRED" | "PLAID_ERROR_RATE_LIMIT" | "PLAID_ERROR_INVALID_ACCESS_TOKEN" | "PLAID_ERROR_INVALID_ACCOUNT_ID" | "PLAID_ERROR_NO_ACCOUNTS" | "PLAID_ERROR_ITEM_NOT_FOUND" | "PLAID_ERROR_INSUFFICIENT_CREDENTIALS" | "PLAID_ERROR_ITEM_NOT_SUPPORTED" | "PLAID_ERROR_PRODUCT_NOT_READY" | "PAYMENT_SOURCE_NOT_ENABLED_FOR_TARGET" | "CARD_DECLINED" | "VERIFY_CVV_FAILURE" | "VERIFY_AVS_FAILURE" | "CARD_DECLINED_CALL_ISSUER" | "CARD_DECLINED_VERIFICATION_REQUIRED" | "BAD_EXPIRATION" | "CHIP_INSERTION_REQUIRED" | "ALLOWABLE_PIN_TRIES_EXCEEDED" | "RESERVATION_DECLINED" | "UNKNOWN_BODY_PARAMETER" | "CART_INELIGIBLE_FOR_EBT" | "NOT_FOUND" | "APPLE_PAYMENT_PROCESSING_CERTIFICATE_HASH_NOT_FOUND" | "METHOD_NOT_ALLOWED" | "NOT_ACCEPTABLE" | "REQUEST_TIMEOUT" | "CONFLICT" | "GONE" | "REQUEST_ENTITY_TOO_LARGE" | "UNSUPPORTED_MEDIA_TYPE" | "UNPROCESSABLE_ENTITY" | "RATE_LIMITED" | "NOT_IMPLEMENTED" | "BAD_GATEWAY" | "SERVICE_UNAVAILABLE" | "TEMPORARY_ERROR" | "GATEWAY_TIMEOUT";

/** Indicates which products matched by a CatalogPricingRule will be excluded if the pricing rule uses an exclude set. */
export type ExcludeStrategy = "LEAST_EXPENSIVE" | "MOST_EXPENSIVE" | "MOST_EXPENSIVE_LOWEST_VALUE";

/** Stores details about an external payment. Contains only non-confidential information. For more information, see  [Take External Payments](https://developer.squareup.com/docs/payments-api/take-payments/external-payments). */
export type ExternalPaymentDetails = {
  /** The type of external payment the seller received. It can be one of the following: - CHECK - Paid using a physical check. - BANK_TRANSFER - Paid using external bank transfer. - OTHER\_GIFT\_CARD - Paid using a non-Square gift card. - CRYPTO - Paid using a crypto currency. - SQUARE_CASH - Paid using Square Cash App. - SOCIAL - Paid using peer-to-peer payment applications. - EXTERNAL - A third-party application gathered this payment outside of Square. - EMONEY - Paid using an E-money provider. - CARD - A credit or debit card that Square does not support. - STORED_BALANCE - Use for house accounts, store credit, and so forth. - FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals - OTHER - A type not listed here. */
  type: string;
  /** A description of the external payment source. For example,  "Food Delivery Service". */
  source: string;
  /** An ID to associate the payment to its originating source. */
  source_id?: string | null;
  /** The fees paid to the source. The `amount_money` minus this field is  the net amount seller receives. */
  source_fee_money?: Money;
};

/** Details for Felica payments. */
export type FelicaDetails = {
  /** The terminal id for a Felica payment. */
  terminal_id?: string | null;
  /** The masked card number for a Felica payment. */
  felica_masked_card_number?: string | null;
  /** The Felica sub-brand of the payment. See [FelicaBrand](#type-felicabrand) for possible values */
  felica_brand?: FelicaDetailsFelicaBrand;
};

/** A Felica card's "sub-brand"--the actual brand on the Felica card */
export type FelicaDetailsFelicaBrand = "UNKNOWN" | "FELICA_ID" | "FELICA_TRANSPORTATION" | "FELICA_QP";

/** A filter to select resources based on an exact field value. For any given value, the value can only be in one property. Depending on the field, either all properties can be set or only a subset will be available.  Refer to the documentation of the field. */
export type FilterValue = {
  /** A list of terms that must be present on the field of the resource. */
  all?: (string)[] | null;
  /** A list of terms where at least one of them must be present on the field of the resource. */
  any?: (string)[] | null;
  /** A list of terms that must not be present on the field the resource */
  none?: (string)[] | null;
};

/** Specifies a decimal number range. */
export type FloatNumberRange = {
  /** A decimal value indicating where the range starts. */
  start_at?: string | null;
  /** A decimal value indicating where the range ends. */
  end_at?: string | null;
};

/** Contains details about how to fulfill this order. Orders can only be created with at most one fulfillment using the API. However, orders returned by the Orders API might contain multiple fulfillments because sellers can create multiple fulfillments using Square products such as Square Online. */
export type Fulfillment = {
  /** A unique ID that identifies the fulfillment only within this order. */
  uid?: string | null;
  /** The type of the fulfillment. See [FulfillmentType](#type-fulfillmenttype) for possible values */
  type?: FulfillmentType;
  /** The state of the fulfillment. See [FulfillmentState](#type-fulfillmentstate) for possible values */
  state?: FulfillmentState;
  /** Describes what order line items this fulfillment applies to. It can be `ALL` or `ENTRY_LIST` with a supplied list of fulfillment entries. See [FulfillmentFulfillmentLineItemApplication](#type-fulfillmentfulfillmentlineitemapplication) for possible values */
  line_item_application?: FulfillmentFulfillmentLineItemApplication;
  /** A list of entries pertaining to the fulfillment of an order. Each entry must reference a valid `uid` for an order line item in the `line_item_uid` field, as well as a `quantity` to fulfill.  Multiple entries can reference the same line item `uid`, as long as the total quantity among all fulfillment entries referencing a single line item does not exceed the quantity of the order's line item itself.  An order cannot be marked as `COMPLETED` before all fulfillments are `COMPLETED`, `CANCELED`, or `FAILED`. Fulfillments can be created and completed independently before order completion. */
  entries?: (FulfillmentFulfillmentEntry)[];
  /** Application-defined data attached to this fulfillment. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** Contains details for a pickup fulfillment. These details are required when the fulfillment type is `PICKUP`. */
  pickup_details?: FulfillmentPickupDetails;
  /** Contains details for a shipment fulfillment. These details are required when the fulfillment type is `SHIPMENT`.  A shipment fulfillment's relationship to fulfillment `state`: `PROPOSED`: A shipment is requested. `RESERVED`: Fulfillment in progress. Shipment processing. `PREPARED`: Shipment packaged. Shipping label created. `COMPLETED`: Package has been shipped. `CANCELED`: Shipment has been canceled. `FAILED`: Shipment has failed. */
  shipment_details?: FulfillmentShipmentDetails;
  /** Describes delivery details of an order fulfillment. */
  delivery_details?: FulfillmentDeliveryDetails;
  /** Contains details for an in-store fulfillment. These details are required when the fulfillment type is `IN_STORE`. */
  in_store_details?: FulfillmentInStoreDetails;
};

/** Describes delivery details of an order fulfillment. */
export type FulfillmentDeliveryDetails = {
  /** The contact information for the person to receive the fulfillment. */
  recipient?: FulfillmentRecipient;
  /** Indicates the fulfillment delivery schedule type. If `SCHEDULED`, then `deliver_at` is required. The default is `SCHEDULED`. See [OrderFulfillmentDeliveryDetailsScheduleType](#type-orderfulfillmentdeliverydetailsscheduletype) for possible values */
  schedule_type?: FulfillmentDeliveryDetailsOrderFulfillmentDeliveryDetailsScheduleType;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z").  Must be in RFC 3339 timestamp format, e.g., "2016-09-04T23:59:33.123Z". */
  placed_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) that represents the start of the delivery period. The application can set this field while the fulfillment `state` is `PROPOSED`, `RESERVED`, or `PREPARED` (any time before the terminal state such as `COMPLETED`, `CANCELED`, and `FAILED`).  The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z").  For fulfillments with the schedule type `ASAP`, this is automatically set to the current time plus `prep_time_duration`, if available. */
  deliver_at?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) needed to prepare and deliver this fulfillment. The duration must be in RFC 3339 format (for example, "PT30M" for 30 minutes). Don't confuse "M" for months with "M" for minutes. "P5M" means 5 months, while "PT5M" means 5 minutes. */
  prep_time_duration?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) after `deliver_at` in which to deliver the order. Applications can set this field when the fulfillment `state` is `PROPOSED`, `RESERVED`, or `PREPARED` (any time before the terminal state such as `COMPLETED`, `CANCELED`, and `FAILED`).  The duration must be in RFC 3339 format (for example, "PT30M" for 30 minutes). Don't confuse "M" for months with "M" for minutes. "P5M" means 5 months, while "PT5M" means 5 minutes. */
  delivery_window_duration?: string | null;
  /** Provides additional instructions about the delivery fulfillment. It is displayed in the Square Point of Sale application and set by the API. */
  note?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicates when the seller completed the fulfillment. This field is automatically set when  fulfillment `state` changes to `COMPLETED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  completed_at?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicates when the seller started processing the fulfillment. This field is automatically set when the fulfillment `state` changes to `RESERVED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  in_progress_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was rejected. This field is automatically set when the fulfillment `state` changes to `FAILED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  rejected_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the seller marked the fulfillment as ready for courier pickup. This field is automatically set when the fulfillment `state` changes to PREPARED. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  ready_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was delivered to the recipient. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  delivered_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was canceled. This field is automatically set when the fulfillment `state` changes to `CANCELED`.  The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  canceled_at?: string;
  /** The delivery cancellation reason. Max length: 100 characters. */
  cancel_reason?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when an order can be picked up by the courier for delivery. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  courier_pickup_at?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) after `courier_pickup_at` in which the courier should pick up the order. The duration must be in RFC 3339 format (for example, "PT30M" for 30 minutes). Don't confuse "M" for months with "M" for minutes. "P5M" means 5 months, while "PT5M" means 5 minutes. */
  courier_pickup_window_duration?: string | null;
  /** Whether the delivery is preferred to be no contact. */
  is_no_contact_delivery?: boolean | null;
  /** A note to provide additional instructions about how to deliver the order. */
  dropoff_notes?: string | null;
  /** The name of the courier provider. */
  courier_provider_name?: string | null;
  /** The support phone number of the courier. */
  courier_support_phone_number?: string | null;
  /** The identifier for the delivery created by Square. */
  square_delivery_id?: string | null;
  /** The identifier for the delivery created by the third-party courier service. */
  external_delivery_id?: string | null;
  /** The flag to indicate the delivery is managed by a third party (ie DoorDash), which means we may not receive all recipient information for PII purposes. */
  managed_delivery?: boolean | null;
};

/** The schedule type of the delivery fulfillment. */
export type FulfillmentDeliveryDetailsOrderFulfillmentDeliveryDetailsScheduleType = "SCHEDULED" | "ASAP";

/** Links an order line item to a fulfillment. Each entry must reference a valid `uid` for an order line item in the `line_item_uid` field, as well as a `quantity` to fulfill. */
export type FulfillmentFulfillmentEntry = {
  /** A unique ID that identifies the fulfillment entry only within this order. */
  uid?: string | null;
  /** The `uid` from the order line item. */
  line_item_uid: string;
  /** The quantity of the line item being fulfilled, formatted as a decimal number. For example, `"3"`.  Fulfillments for line items with a `quantity_unit` can have non-integer quantities. For example, `"1.70000"`. */
  quantity: string;
  /** Application-defined data attached to this fulfillment entry. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
};

/** The `line_item_application` describes what order line items this fulfillment applies to. It can be `ALL` or `ENTRY_LIST` with a supplied list of fulfillment entries. */
export type FulfillmentFulfillmentLineItemApplication = "ALL" | "ENTRY_LIST";

/** Contains the details necessary to fulfill an in-store order. */
export type FulfillmentInStoreDetails = {
  /** A note to provide additional instructions about the in-store fulfillment displayed in the Square Point of Sale application and set by the API. */
  note?: string | null;
  /** Information about the person to receive this in-store fulfillment. */
  recipient?: FulfillmentRecipient;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  placed_at?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was completed. This field is automatically set when the fulfillment `state` changes to `COMPLETED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  completed_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicates when the seller started processing the fulfillment. This field is automatically set when the fulfillment `state` changes to `RESERVED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  in_progress_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was moved to the `PREPARED` state, which indicates that the fulfillment is ready. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  prepared_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was canceled. This field is automatically set when the fulfillment `state` changes to `CANCELED`. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  canceled_at?: string;
};

/** Contains details necessary to fulfill a pickup order. */
export type FulfillmentPickupDetails = {
  /** Information about the person to pick up this fulfillment from a physical location. */
  recipient?: FulfillmentRecipient;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when this fulfillment expires if it is not marked in progress. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future. If `expires_at` is not set, any new payments attached to the order are automatically completed. */
  expires_at?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) after which an in-progress pickup fulfillment is automatically moved to the `COMPLETED` state. The duration must be in RFC 3339 format (for example, "PT4H" for 4 hours).  If not set, this pickup fulfillment remains in progress until it is canceled or completed. */
  auto_complete_duration?: string | null;
  /** The schedule type of the pickup fulfillment. Defaults to `SCHEDULED`. See [FulfillmentPickupDetailsScheduleType](#type-fulfillmentpickupdetailsscheduletype) for possible values */
  schedule_type?: FulfillmentPickupDetailsScheduleType;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., "2016-09-04T23:59:33.123Z".  For fulfillments with the schedule type `ASAP`, this is automatically set to the current time plus `prep_time_duration`, if available. */
  pickup_at?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) in which the order should be picked up after the `pickup_at` timestamp. The duration must be in RFC 3339 format (for example, "PT30M" for 30 minutes). Don't confuse "M" for months with "M" for minutes. "P5M" means 5 months, while "PT5M" means 5 minutes.  Can be used as an informational guideline for merchants. */
  pickup_window_duration?: string | null;
  /** The [duration](https://developer.squareup.com/docs/build-basics/working-with-dates) needed to prepare this fulfillment. The duration must be in RFC 3339 format (for example, "PT30M" for 30 minutes). Don't confuse "M" for months with "M" for minutes. "P5M" means 5 months, while "PT5M" means 5 minutes. */
  prep_time_duration?: string | null;
  /** A note to provide additional instructions about the pickup fulfillment displayed in the Square Point of Sale application and set by the API. */
  note?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  placed_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was marked in progress. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  accepted_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  rejected_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  ready_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment expired. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  expired_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  picked_up_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  canceled_at?: string;
  /** A description of why the pickup was canceled. The maximum length: 100 characters. */
  cancel_reason?: string | null;
  /** If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup. */
  is_curbside_pickup?: boolean | null;
  /** Specific details for curbside pickup. These details can only be populated if `is_curbside_pickup` is set to `true`. */
  curbside_pickup_details?: FulfillmentPickupDetailsCurbsidePickupDetails;
};

/** Specific details for curbside pickup. */
export type FulfillmentPickupDetailsCurbsidePickupDetails = {
  /** Specific details for curbside pickup, such as parking number and vehicle model. */
  curbside_details?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  buyer_arrived_at?: string | null;
};

/** The schedule type of the pickup fulfillment. */
export type FulfillmentPickupDetailsScheduleType = "SCHEDULED" | "ASAP";

/** Information about the fulfillment recipient. */
export type FulfillmentRecipient = {
  /** The ID of the customer associated with the fulfillment.  If `customer_id` is provided, the fulfillment recipient's `display_name`, `email_address`, and `phone_number` are automatically populated from the targeted customer profile. If these fields are set in the request, the request values override the information from the customer profile. If the targeted customer profile does not contain the necessary information and these fields are left unset, the request results in an error. */
  customer_id?: string | null;
  /** The display name of the fulfillment recipient. This field is required.  If provided, the display name overrides the corresponding customer profile value indicated by `customer_id`. */
  display_name?: string | null;
  /** The email address of the fulfillment recipient.  If provided, the email address overrides the corresponding customer profile value indicated by `customer_id`. */
  email_address?: string | null;
  /** The phone number of the fulfillment recipient. This field is required.  If provided, the phone number overrides the corresponding customer profile value indicated by `customer_id`. */
  phone_number?: string | null;
  /** The address of the fulfillment recipient. This field is required.  If provided, the address overrides the corresponding customer profile value indicated by `customer_id`. */
  address?: Address;
};

/** Contains the details necessary to fulfill a shipment order. */
export type FulfillmentShipmentDetails = {
  /** Information about the person to receive this shipment fulfillment. */
  recipient?: FulfillmentRecipient;
  /** The shipping carrier being used to ship this fulfillment (such as UPS, FedEx, or USPS). */
  carrier?: string | null;
  /** A note with additional information for the shipping carrier. */
  shipping_note?: string | null;
  /** A description of the type of shipping product purchased from the carrier (such as First Class, Priority, or Express). */
  shipping_type?: string | null;
  /** The reference number provided by the carrier to track the shipment's progress. */
  tracking_number?: string | null;
  /** A link to the tracking webpage on the carrier's website. */
  tracking_url?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the shipment was requested. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  placed_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when this fulfillment was moved to the `RESERVED` state, which  indicates that preparation of this shipment has begun. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  in_progress_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when this fulfillment was moved to the `PREPARED` state, which indicates that the fulfillment is packaged. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  packaged_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the shipment is expected to be delivered to the shipping carrier. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  expected_shipped_at?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when this fulfillment was moved to the `COMPLETED` state, which indicates that the fulfillment has been given to the shipping carrier. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  shipped_at?: string;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating the shipment was canceled. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  canceled_at?: string | null;
  /** A description of why the shipment was canceled. */
  cancel_reason?: string | null;
  /** The [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) indicating when the shipment failed to be completed. The timestamp must be in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  failed_at?: string;
  /** A description of why the shipment failed to be completed. */
  failure_reason?: string | null;
};

/** The current state of this fulfillment. */
export type FulfillmentState = "PROPOSED" | "RESERVED" | "PREPARED" | "COMPLETED" | "CANCELED" | "FAILED";

/** The type of fulfillment. */
export type FulfillmentType = "PICKUP" | "SHIPMENT" | "DELIVERY" | "IN_STORE";

/** Describes a `GetInvoice` response. */
export type GetInvoiceResponse = {
  /** The invoice requested. */
  invoice?: Invoice;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Defines the response returned by [GetRefund](api-endpoint:Refunds-GetPaymentRefund).  Note: If there are errors processing the request, the refund field might not be present or it might be present in a FAILED state. */
export type GetPaymentRefundResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The requested `PaymentRefund`. */
  refund?: PaymentRefund;
};

/** Defines the response returned by [GetPayment](api-endpoint:Payments-GetPayment). */
export type GetPaymentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The requested `Payment`. */
  payment?: Payment;
};

/** Options to include related resources of the requested `CatalogObject`s. Related resources will be included in `IncludedResources` in the response. */
export type IncludeOptions = {
  /** Resources to include in the response. See [IncludeType](#type-includetype) for possible values */
  include?: (IncludeType)[] | null;
};

/** Related resources of requested `CatalogObject`s to include as part of the response. */
export type IncludeType = "INCLUDE_NESTED_MODIFIERS" | "INCLUDE_ANCESTOR_MODIFIERS";

/** Related resources of the response `CatalogObject`s requested using `IncludeOptions` */
export type IncludedResources = {
  /** Nested `CatalogModifierList`s as requested via `INCLUDE_NESTED_MODIFIERS`. */
  nested_modifiers?: (CatalogObject)[] | null;
  /** Ancestor `CatalogModifierList`s as requested via INCLUDE_ANCESTOR_MODIFIERS */
  ancestor_modifiers?: (CatalogObject)[] | null;
};

/** Represents a change in state or quantity of product inventory at a particular time and location. */
export type InventoryAdjustment = {
  /** A unique ID generated by Square for the `InventoryAdjustment`. */
  id?: string;
  /** An optional ID provided by the application to tie the `InventoryAdjustment` to an external system. */
  reference_id?: string | null;
  /** The [inventory state](entity:InventoryState) of the related quantity of items before the adjustment. See [InventoryState](#type-inventorystate) for possible values */
  from_state?: InventoryState;
  /** The [inventory state](entity:InventoryState) of the related quantity of items after the adjustment. See [InventoryState](#type-inventorystate) for possible values */
  to_state?: InventoryState;
  /** The Square-generated ID of the [Location](entity:Location) where the related quantity of items is being tracked before the adjustment. */
  from_location_id?: string | null;
  /** The Square-generated ID of the [Location](entity:Location) where the related quantity of items is being tracked after the adjustment. */
  to_location_id?: string | null;
  /** The Square-generated ID of the [CatalogObject](entity:CatalogObject) being tracked. */
  catalog_object_id?: string | null;
  /** The [type](entity:CatalogObjectType) of the [CatalogObject](entity:CatalogObject) being tracked.   The Inventory API supports setting and reading the `"catalog_object_type": "ITEM_VARIATION"` field value.  In addition, it can also read the `"catalog_object_type": "ITEM"` field value that is set by the Square Restaurants app. */
  catalog_object_type?: string | null;
  /** The number of items affected by the adjustment as a decimal string. Can support up to 5 digits after the decimal point. */
  quantity?: string | null;
  /** The total price paid for goods associated with the adjustment. Present if and only if `to_state` is `SOLD`. Always non-negative. */
  total_price_money?: Money;
  /** A client-generated RFC 3339-formatted timestamp that indicates when the inventory adjustment took place. For inventory adjustment updates, the `occurred_at` timestamp cannot be older than 24 hours or in the future relative to the time of the request. */
  occurred_at?: string | null;
  /** An RFC 3339-formatted timestamp that indicates when the inventory adjustment is received. */
  created_at?: string;
  /** Information about the application that caused the inventory adjustment. */
  source?: SourceApplication;
  /** The Square-generated ID of the [Employee](entity:Employee) responsible for the inventory adjustment. */
  employee_id?: string | null;
  /** The Square-generated ID of the [Team Member](entity:TeamMember) responsible for the inventory adjustment. */
  team_member_id?: string | null;
  /** The Square-generated ID of the [Transaction](entity:Transaction) that caused the adjustment. Only relevant for payment-related state transitions. */
  transaction_id?: string;
  /** The Square-generated ID of the [Refund](entity:Refund) that caused the adjustment. Only relevant for refund-related state transitions. */
  refund_id?: string;
  /** The Square-generated ID of the purchase order that caused the adjustment. Only relevant for state transitions from the Square for Retail app. */
  purchase_order_id?: string;
  /** The Square-generated ID of the goods receipt that caused the adjustment. Only relevant for state transitions from the Square for Retail app. */
  goods_receipt_id?: string;
  /** An adjustment group bundling the related adjustments of item variations through stock conversions in a single inventory event. */
  adjustment_group?: InventoryAdjustmentGroup;
  /** The total amount paid by the merchant to the supplying vendor for these units of the product. This field is only applicable for stock receive adjustments that introduce stock into the system (from_state is NONE or UNLINKED_RETURN). May be empty. This field will only accept writes if the merchant has an active subscription for either Retail Plus, Restaurants Plus, or Restaurants Premium. */
  cost_money?: Money;
  /** The Square-generated ID of the Vendor from which the merchant purchased this product. This field is only applicable for stock receive adjustments that introduce stock into the system (from_state is NONE or UNLINKED_RETURN). This field will only accept writes if the merchant has an active subscription for either Retail Plus, Restaurants Plus, or Restaurants Premium. */
  vendor_id?: string | null;
  /** The Square-generated ID of the InventoryPhysicalCount (recount) that generated this adjustment, if applicable. The quantity of an adjustment generated by a physical count cannot be edited. */
  physical_count_id?: string;
  /** Identifies the reason for this inventory adjustment. */
  reason_id?: InventoryAdjustmentReasonId;
};

export type InventoryAdjustmentGroup = {
  /** A unique ID generated by Square for the `InventoryAdjustmentGroup`. */
  id?: string;
  /** The inventory adjustment of the composed variation. */
  root_adjustment_id?: string;
  /** Representative `from_state` for adjustments within the group. For example, for a group adjustment from `IN_STOCK` to `SOLD`, there can be two component adjustments in the group: one from `IN_STOCK`to `COMPOSED` and the other one from `COMPOSED` to `SOLD`. Here, the representative `from_state` for the `InventoryAdjustmentGroup` is `IN_STOCK`. See [InventoryState](#type-inventorystate) for possible values */
  from_state?: InventoryState;
  /** Representative `to_state` for adjustments within group. For example, for a group adjustment from `IN_STOCK` to `SOLD`, the two component adjustments in the group can be from `IN_STOCK` to `COMPOSED` and from `COMPOSED` to `SOLD`. Here, the representative `to_state` of the `InventoryAdjustmentGroup` is `SOLD`. See [InventoryState](#type-inventorystate) for possible values */
  to_state?: InventoryState;
};

/** Represents an inventory adjustment reason. */
export type InventoryAdjustmentReason = {
  /** The identifier for this inventory adjustment reason. */
  id: InventoryAdjustmentReasonId;
  /** The seller-facing name for a custom inventory adjustment reason. This field is empty for standard and system-generated adjustment reasons. */
  name?: string | null;
  /** Indicates whether this inventory adjustment reason increases or decreases inventory. This field is set for custom reasons and for standard seller-selectable reasons. It is empty for system-generated inventory events. See [Direction](#type-direction) for possible values */
  direction?: InventoryAdjustmentReasonDirection;
  /** An RFC 3339-formatted timestamp that indicates when the custom adjustment reason was created. This field is empty for standard adjustment reasons. */
  created_at?: string;
  /** An RFC 3339-formatted timestamp that indicates when the custom adjustment reason was last updated. This field is empty for standard adjustment reasons. */
  updated_at?: string;
  /** Indicates whether this custom inventory adjustment reason has been deleted. Deleted custom reasons can still be retrieved by ID, but are omitted from list responses unless deleted reasons are explicitly included. To restore a deleted custom reason, call [RestoreInventoryAdjustmentReason](api-endpoint:Inventory-RestoreInventoryAdjustmentReason). This field is always `false` for standard and system-generated adjustment reasons. */
  is_deleted?: boolean | null;
};

export type InventoryAdjustmentReasonDirection = "INCREASE" | "DECREASE";

/** Identifies a standard or custom inventory adjustment reason. */
export type InventoryAdjustmentReasonId = {
  /** The adjustment reason type. See [Type](#type-type) for possible values */
  type: InventoryAdjustmentReasonIdType;
  /** The Square-generated ID of the custom adjustment reason. This field is only set when `type` is `CUSTOM`. */
  custom_reason_id?: string | null;
};

/** The type of inventory adjustment reason.  Custom reasons use `CUSTOM` and include a `custom_reason_id`. Standard seller-selectable reasons use `RECEIVED`, `DAMAGED`, `THEFT`, `LOST`, `RETURNED`, `SPOILAGE_WASTE`, `SAMPLES_PROMOTIONAL`, `INTERNAL_USE`, `VENDOR_RETURN`, or `PRODUCTION_WASTE`.  The writable standard reasons with direction `INCREASE` are `RECEIVED` and `RETURNED`. The writable standard reasons with direction `DECREASE` are `DAMAGED`, `THEFT`, `LOST`, `SPOILAGE_WASTE`, `SAMPLES_PROMOTIONAL`, `INTERNAL_USE`, `VENDOR_RETURN`, and `PRODUCTION_WASTE`.  The `SALE`, `RECOUNT`, `TRANSFER`, `IN_TRANSIT`, and `CANCELED_SALE` values identify system-generated inventory events. These values can be returned by Square, but cannot be used when writing inventory adjustments. */
export type InventoryAdjustmentReasonIdType = "RECEIVED" | "DAMAGED" | "THEFT" | "LOST" | "RETURNED" | "SPOILAGE_WASTE" | "SAMPLES_PROMOTIONAL" | "INTERNAL_USE" | "VENDOR_RETURN" | "PRODUCTION_WASTE" | "SALE" | "RECOUNT" | "TRANSFER" | "IN_TRANSIT" | "CANCELED_SALE" | "CUSTOM";

/** Indicates whether Square should alert the merchant when the inventory quantity of a CatalogItemVariation is low. */
export type InventoryAlertType = "NONE" | "LOW_QUANTITY";

/** Represents a single physical count, inventory, adjustment, or transfer that is part of the history of inventory changes for a particular [CatalogObject](entity:CatalogObject) instance. */
export type InventoryChange = {
  /** Indicates how the inventory change is applied. See [InventoryChangeType](entity:InventoryChangeType) for all possible values. See [InventoryChangeType](#type-inventorychangetype) for possible values */
  type?: InventoryChangeType;
  /** Contains details about the physical count when `type` is `PHYSICAL_COUNT`, and is unset for all other change types. */
  physical_count?: InventoryPhysicalCount;
  /** Contains details about the inventory adjustment when `type` is `ADJUSTMENT`, and is unset for all other change types. */
  adjustment?: InventoryAdjustment;
  /** The [CatalogMeasurementUnit](entity:CatalogMeasurementUnit) object representing the catalog measurement unit associated with the inventory change. */
  measurement_unit?: CatalogMeasurementUnit;
  /** The ID of the [CatalogMeasurementUnit](entity:CatalogMeasurementUnit) object representing the catalog measurement unit associated with the inventory change. */
  measurement_unit_id?: string;
};

/** Indicates how the inventory change was applied to a tracked product quantity. */
export type InventoryChangeType = "PHYSICAL_COUNT" | "ADJUSTMENT";

/** Represents Square-estimated quantity of items in a particular state at a particular seller location based on the known history of physical counts and inventory adjustments. The absence of an inventory count indicates that the catalog object hasn't interacted with the given inventory state at the given location. */
export type InventoryCount = {
  /** The Square-generated ID of the [CatalogObject](entity:CatalogObject) being tracked. */
  catalog_object_id?: string | null;
  /** The [type](entity:CatalogObjectType) of the [CatalogObject](entity:CatalogObject) being tracked.   The Inventory API supports setting and reading the `"catalog_object_type": "ITEM_VARIATION"` field value.  In addition, it can also read the `"catalog_object_type": "ITEM"` field value that is set by the Square Restaurants app. */
  catalog_object_type?: string | null;
  /** The current [inventory state](entity:InventoryState) for the related quantity of items. See [InventoryState](#type-inventorystate) for possible values */
  state?: InventoryState;
  /** The Square-generated ID of the [Location](entity:Location) where the related quantity of items is being tracked. */
  location_id?: string | null;
  /** The number of items affected by the estimated count as a decimal string. Can support up to 5 digits after the decimal point. */
  quantity?: string | null;
  /** An RFC 3339-formatted timestamp that indicates when the most recent physical count or adjustment affecting the estimated count is received. */
  calculated_at?: string;
  /** Whether the inventory count is for composed variation (TRUE) or not (FALSE). If true, the inventory count will not be present in the response of any of these endpoints: [BatchChangeInventory](api-endpoint:Inventory-BatchChangeInventory), [BatchRetrieveInventoryChanges](api-endpoint:Inventory-BatchRetrieveInventoryChanges), [BatchRetrieveInventoryCounts](api-endpoint:Inventory-BatchRetrieveInventoryCounts), and [RetrieveInventoryChanges](api-endpoint:Inventory-RetrieveInventoryChanges). */
  is_estimated?: boolean;
};

/** Represents the quantity of an item variation that is physically present at a specific location, verified by a seller or a seller's employee. For example, a physical count might come from an employee counting the item variations on hand or from syncing with an external system. */
export type InventoryPhysicalCount = {
  /** A unique Square-generated ID for the [InventoryPhysicalCount](entity:InventoryPhysicalCount). */
  id?: string;
  /** An optional ID provided by the application to tie the [InventoryPhysicalCount](entity:InventoryPhysicalCount) to an external system. */
  reference_id?: string | null;
  /** The Square-generated ID of the [CatalogObject](entity:CatalogObject) being tracked. */
  catalog_object_id?: string | null;
  /** The [type](entity:CatalogObjectType) of the [CatalogObject](entity:CatalogObject) being tracked.   The Inventory API supports setting and reading the `"catalog_object_type": "ITEM_VARIATION"` field value.  In addition, it can also read the `"catalog_object_type": "ITEM"` field value that is set by the Square Restaurants app. */
  catalog_object_type?: string | null;
  /** The current [inventory state](entity:InventoryState) for the related quantity of items. See [InventoryState](#type-inventorystate) for possible values */
  state?: InventoryState;
  /** The Square-generated ID of the [Location](entity:Location) where the related quantity of items is being tracked. */
  location_id?: string | null;
  /** The number of items affected by the physical count as a decimal string. The number can support up to 5 digits after the decimal point. */
  quantity?: string | null;
  /** Information about the application with which the physical count is submitted. */
  source?: SourceApplication;
  /** The Square-generated ID of the [Employee](entity:Employee) responsible for the physical count. */
  employee_id?: string | null;
  /** The Square-generated ID of the [Team Member](entity:TeamMember) responsible for the physical count. */
  team_member_id?: string | null;
  /** A client-generated RFC 3339-formatted timestamp that indicates when the physical count was examined. For physical count updates, the `occurred_at` timestamp cannot be older than 24 hours or in the future relative to the time of the request. */
  occurred_at?: string | null;
  /** An RFC 3339-formatted timestamp that indicates when the physical count is received. */
  created_at?: string;
  /** The Square-generated ID of the InventoryAdjustment that was generated by this physical count in order to adjust the current stock count to reflect the re-counted quantity. This field may be empty if the merchant does not have an active subscription for either Retail Plus, Restaurants Plus, or Restaurants Premium. */
  adjustment_id?: string;
};

/** Indicates the state of a tracked item quantity in the lifecycle of goods. */
export type InventoryState = "CUSTOM" | "IN_STOCK" | "SOLD" | "RETURNED_BY_CUSTOMER" | "RESERVED_FOR_SALE" | "SOLD_ONLINE" | "ORDERED_FROM_VENDOR" | "RECEIVED_FROM_VENDOR" | "IN_TRANSIT_TO" | "NONE" | "WASTE" | "UNLINKED_RETURN" | "COMPOSED" | "DECOMPOSED" | "SUPPORTED_BY_NEWER_VERSION" | "IN_TRANSIT" | "UNTRACKED";

/** Stores information about an invoice. You use the Invoices API to create and manage invoices. For more information, see [Invoices API Overview](https://developer.squareup.com/docs/invoices-api/overview). */
export type Invoice = {
  /** The Square-assigned ID of the invoice. */
  id?: string;
  /** The Square-assigned version number, which is incremented each time an update is committed to the invoice. */
  version?: number;
  /** The ID of the location that this invoice is associated with.   If specified in a `CreateInvoice` request, the value must match the `location_id` of the associated order. */
  location_id?: string | null;
  /** The ID of the [order](entity:Order) for which the invoice is created.  This field is required when creating an invoice, and the order must be in the `OPEN` state.  To view the line items and other information for the associated order, call the  [RetrieveOrder](api-endpoint:Orders-RetrieveOrder) endpoint using the order ID. */
  order_id?: string | null;
  /** The customer who receives the invoice. This customer data is displayed on the invoice and used by Square to deliver the invoice.   This field is required to publish an invoice, and it must specify the `customer_id`. */
  primary_recipient?: InvoiceRecipient;
  /** The payment schedule for the invoice, represented by one or more payment requests that define payment settings, such as amount due and due date. An invoice supports the following payment request combinations: - One balance - One deposit with one balance - 2–12 installments  - One deposit with 2–12 installments  This field is required when creating an invoice. It must contain at least one payment request.  All payment requests for the invoice must equal the total order amount. For more information, see  [Configuring payment requests](https://developer.squareup.com/docs/invoices-api/create-publish-invoices#payment-requests).  Adding `INSTALLMENT` payment requests to an invoice requires an  [Invoices Plus subscription](https://developer.squareup.com/docs/invoices-api/overview#invoices-plus-subscription). */
  payment_requests?: (InvoicePaymentRequest)[] | null;
  /** The delivery method that Square uses to send the invoice, reminders, and receipts to the customer. After the invoice is published, Square processes the invoice based on the delivery method and payment request settings, either immediately or on the `scheduled_at` date, if specified. For example, Square might send the invoice or receipt for an automatic payment. For invoices with automatic payments, this field must be set to `EMAIL`.  One of the following is required when creating an invoice: - (Recommended) This `delivery_method` field. To configure an automatic payment, the `automatic_payment_source` field of the payment request is also required. - The deprecated `request_method` field of the payment request. Note that `invoice` objects returned in responses do not include `request_method`. See [InvoiceDeliveryMethod](#type-invoicedeliverymethod) for possible values */
  delivery_method?: InvoiceDeliveryMethod;
  /** A user-friendly invoice number that is displayed on the invoice. The value is unique within a location. If not provided when creating an invoice, Square assigns a value. It increments from 1 and is padded with zeros making it 7 characters long (for example, 0000001 and 0000002). */
  invoice_number?: string | null;
  /** The title of the invoice, which is displayed on the invoice. */
  title?: string | null;
  /** The description of the invoice, which is displayed on the invoice. */
  description?: string | null;
  /** The timestamp when the invoice is scheduled for processing, in RFC 3339 format. After the invoice is published, Square processes the invoice on the specified date, according to the delivery method and payment request settings.  If the field is not set, Square processes the invoice immediately after it is published. */
  scheduled_at?: string | null;
  /** A temporary link to the Square-hosted payment page where the customer can pay the invoice. If the link expires, customers can provide the email address or phone number associated with the invoice and request a new link directly from the expired payment page.   This field is added after the invoice is published and reaches the scheduled date (if one is defined). */
  public_url?: string;
  /** The current amount due for the invoice. In addition to the amount due on the next payment request, this includes any overdue payment amounts. */
  next_payment_amount_money?: Money;
  /** The status of the invoice. See [InvoiceStatus](#type-invoicestatus) for possible values */
  status?: InvoiceStatus;
  /** The time zone used to interpret calendar dates on the invoice, such as `due_date`. When an invoice is created, this field is set to the `timezone` specified for the seller location. The value cannot be changed.  For example, a payment `due_date` of 2021-03-09 with a `timezone` of America/Los\_Angeles becomes overdue at midnight on March 9 in America/Los\_Angeles (which equals a UTC timestamp of 2021-03-10T08:00:00Z). */
  timezone?: string;
  /** The timestamp when the invoice was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp when the invoice was last updated, in RFC 3339 format. */
  updated_at?: string;
  /** The payment methods that customers can use to pay the invoice on the Square-hosted invoice page. This setting is independent of any automatic payment requests for the invoice.  This field is required when creating an invoice and must set at least one payment method to `true`. */
  accepted_payment_methods?: InvoiceAcceptedPaymentMethods;
  /** Additional seller-defined fields that are displayed on the invoice. For more information, see [Custom fields](https://developer.squareup.com/docs/invoices-api/overview#custom-fields).  Adding custom fields to an invoice requires an  [Invoices Plus subscription](https://developer.squareup.com/docs/invoices-api/overview#invoices-plus-subscription).  Max: 2 custom fields */
  custom_fields?: (InvoiceCustomField)[] | null;
  /** The ID of the [subscription](entity:Subscription) associated with the invoice. This field is present only on subscription billing invoices. */
  subscription_id?: string;
  /** The date of the sale or the date that the service is rendered, in `YYYY-MM-DD` format. This field can be used to specify a past or future date which is displayed on the invoice. */
  sale_or_service_date?: string | null;
  /** **France only.** The payment terms and conditions that are displayed on the invoice. For more information,  see [Payment conditions](https://developer.squareup.com/docs/invoices-api/overview#payment-conditions).  For countries other than France, Square returns an `INVALID_REQUEST_ERROR` with a `BAD_REQUEST` code and  "Payment conditions are not supported for this location's country" detail if this field is included in `CreateInvoice` or `UpdateInvoice` requests. */
  payment_conditions?: string | null;
  /** Indicates whether to allow a customer to save a credit or debit card as a card on file or a bank transfer as a bank account on file. If `true`, Square displays a __Save my card on file__ or __Save my bank on file__ checkbox on the invoice payment page. Stored payment information can be used for future automatic payments. The default value is `false`. */
  store_payment_method_enabled?: boolean | null;
  /** Metadata about the attachments on the invoice. Invoice attachments are managed using the [CreateInvoiceAttachment](api-endpoint:Invoices-CreateInvoiceAttachment) and [DeleteInvoiceAttachment](api-endpoint:Invoices-DeleteInvoiceAttachment) endpoints. */
  attachments?: (InvoiceAttachment)[];
  /** The ID of the [team member](entity:TeamMember) who created the invoice. This field is present only on invoices created in the Square Dashboard or Square Invoices app by a logged-in team member. */
  creator_team_member_id?: string;
};

/** The payment methods that customers can use to pay an [invoice](entity:Invoice) on the Square-hosted invoice payment page. */
export type InvoiceAcceptedPaymentMethods = {
  /** Indicates whether credit card or debit card payments are accepted. The default value is `false`. */
  card?: boolean | null;
  /** Indicates whether Square gift card payments are accepted. The default value is `false`. */
  square_gift_card?: boolean | null;
  /** Indicates whether ACH bank transfer payments are accepted. The default value is `false`. */
  bank_account?: boolean | null;
  /** Indicates whether Afterpay (also known as Clearpay) payments are accepted. The default value is `false`.  This option is allowed only for invoices that have a single payment request of the `BALANCE` type. This payment method is supported if the seller account accepts Afterpay payments and the seller location is in a country where Afterpay invoice payments are supported. As a best practice, consider enabling an additional payment method when allowing `buy_now_pay_later` payments. For more information, including detailed requirements and processing limits, see [Buy Now Pay Later payments with Afterpay](https://developer.squareup.com/docs/invoices-api/overview#buy-now-pay-later). */
  buy_now_pay_later?: boolean | null;
  /** Indicates whether Cash App payments are accepted. The default value is `false`.  This payment method is supported only for seller [locations](entity:Location) in the United States. */
  cash_app_pay?: boolean | null;
};

/** Represents a file attached to an [invoice](entity:Invoice). */
export type InvoiceAttachment = {
  /** The Square-assigned ID of the attachment. */
  id?: string;
  /** The file name of the attachment, which is displayed on the invoice. */
  filename?: string;
  /** The description of the attachment, which is displayed on the invoice. This field maps to the seller-defined **Message** field. */
  description?: string;
  /** The file size of the attachment in bytes. */
  filesize?: number;
  /** The MD5 hash that was generated from the file contents. */
  hash?: string;
  /** The mime type of the attachment. The following mime types are supported:  image/gif, image/jpeg, image/png, image/tiff, image/bmp, application/pdf. */
  mime_type?: string;
  /** The timestamp when the attachment was uploaded, in RFC 3339 format. */
  uploaded_at?: string;
};

/** Indicates the automatic payment method for an [invoice payment request](entity:InvoicePaymentRequest). */
export type InvoiceAutomaticPaymentSource = "NONE" | "CARD_ON_FILE" | "BANK_ON_FILE";

/** An additional seller-defined and customer-facing field to include on the invoice. For more information,  see [Custom fields](https://developer.squareup.com/docs/invoices-api/overview#custom-fields).  Adding custom fields to an invoice requires an  [Invoices Plus subscription](https://developer.squareup.com/docs/invoices-api/overview#invoices-plus-subscription). */
export type InvoiceCustomField = {
  /** The label or title of the custom field. This field is required for a custom field. */
  label?: string | null;
  /** The text of the custom field. If omitted, only the label is rendered. */
  value?: string | null;
  /** The location of the custom field on the invoice. This field is required for a custom field. See [InvoiceCustomFieldPlacement](#type-invoicecustomfieldplacement) for possible values */
  placement?: InvoiceCustomFieldPlacement;
};

/** Indicates where to render a custom field on the Square-hosted invoice page and in emailed or PDF  copies of the invoice. */
export type InvoiceCustomFieldPlacement = "ABOVE_LINE_ITEMS" | "BELOW_LINE_ITEMS";

/** Indicates how Square delivers the [invoice](entity:Invoice) to the customer. */
export type InvoiceDeliveryMethod = "EMAIL" | "SHARE_MANUALLY" | "SMS";

/** Describes query filters to apply. */
export type InvoiceFilter = {
  /** Limits the search to the specified locations. A location is required.  In the current implementation, only one location can be specified. */
  location_ids: (string)[];
  /** Limits the search to the specified customers, within the specified locations.  Specifying a customer is optional. In the current implementation,  a maximum of one customer can be specified. */
  customer_ids?: (string)[] | null;
};

/** Describes a payment request reminder (automatic notification) that Square sends to the customer. You configure a reminder relative to the payment request `due_date`. */
export type InvoicePaymentReminder = {
  /** A Square-assigned ID that uniquely identifies the reminder within the `InvoicePaymentRequest`. */
  uid?: string;
  /** The number of days before (a negative number) or after (a positive number) the payment request `due_date` when the reminder is sent. For example, -3 indicates that the reminder should be sent 3 days before the payment request `due_date`. */
  relative_scheduled_days?: number | null;
  /** The reminder message. */
  message?: string | null;
  /** The status of the reminder. See [InvoicePaymentReminderStatus](#type-invoicepaymentreminderstatus) for possible values */
  status?: InvoicePaymentReminderStatus;
  /** If sent, the timestamp when the reminder was sent, in RFC 3339 format. */
  sent_at?: string;
};

/** The status of a payment request reminder. */
export type InvoicePaymentReminderStatus = "PENDING" | "NOT_APPLICABLE" | "SENT";

/** Represents a payment request for an [invoice](entity:Invoice). Invoices can specify a maximum of 13 payment requests, with up to 12 `INSTALLMENT` request types. For more information,  see [Configuring payment requests](https://developer.squareup.com/docs/invoices-api/create-publish-invoices#payment-requests).  Adding `INSTALLMENT` payment requests to an invoice requires an  [Invoices Plus subscription](https://developer.squareup.com/docs/invoices-api/overview#invoices-plus-subscription). */
export type InvoicePaymentRequest = {
  /** The Square-generated ID of the payment request in an [invoice](entity:Invoice). */
  uid?: string | null;
  /** Indicates how Square processes the payment request. DEPRECATED at version 2021-01-21. Replaced by the `Invoice.delivery_method` and `InvoicePaymentRequest.automatic_payment_source` fields.  One of the following is required when creating an invoice: - (Recommended) The `delivery_method` field of the invoice. To configure an automatic payment, the `automatic_payment_source` field of the payment request is also required. - This `request_method` field. Note that `invoice` objects returned in responses do not include `request_method`. See [InvoiceRequestMethod](#type-invoicerequestmethod) for possible values */
  request_method?: InvoiceRequestMethod;
  /** Identifies the payment request type. This type defines how the payment request amount is determined.  This field is required to create a payment request. See [InvoiceRequestType](#type-invoicerequesttype) for possible values */
  request_type?: InvoiceRequestType;
  /** The due date (in the invoice's time zone) for the payment request, in `YYYY-MM-DD` format. This field is required to create a payment request. If an `automatic_payment_source` is defined for the request, Square charges the payment source on this date.  After this date, the invoice becomes overdue. For example, a payment `due_date` of 2021-03-09 with a `timezone` of America/Los\_Angeles becomes overdue at midnight on March 9 in America/Los\_Angeles (which equals a UTC timestamp of 2021-03-10T08:00:00Z). */
  due_date?: string | null;
  /** If the payment request specifies `DEPOSIT` or `INSTALLMENT` as the `request_type`,  this indicates the request amount. You cannot specify this when `request_type` is `BALANCE` or when the  payment request includes the `percentage_requested` field. */
  fixed_amount_requested_money?: Money;
  /** Specifies the amount for the payment request in percentage:  - When the payment `request_type` is `DEPOSIT`, it is the percentage of the order's total amount. - When the payment `request_type` is `INSTALLMENT`, it is the percentage of the order's total less  the deposit, if requested. The sum of the `percentage_requested` in all installment  payment requests must be equal to 100.  You cannot specify this when the payment `request_type` is `BALANCE` or when the  payment request specifies the `fixed_amount_requested_money` field. */
  percentage_requested?: string | null;
  /** If set to true, the Square-hosted invoice page (the `public_url` field of the invoice)  provides a place for the customer to pay a tip.   This field is allowed only on the final payment request   and the payment `request_type` must be `BALANCE` or `INSTALLMENT`. */
  tipping_enabled?: boolean | null;
  /** The payment method for an automatic payment.  The default value is `NONE`. See [InvoiceAutomaticPaymentSource](#type-invoiceautomaticpaymentsource) for possible values */
  automatic_payment_source?: InvoiceAutomaticPaymentSource;
  /** The ID of the credit or debit card on file to charge for the payment request. To get the cards on file for a customer, call [ListCards](api-endpoint:Cards-ListCards) and include the `customer_id` of the invoice recipient. */
  card_id?: string | null;
  /** A list of one or more reminders to send for the payment request. */
  reminders?: (InvoicePaymentReminder)[] | null;
  /** The amount of the payment request, computed using the order amount and information from the various payment request fields (`request_type`, `fixed_amount_requested_money`, and `percentage_requested`). */
  computed_amount_money?: Money;
  /** The amount of money already paid for the specific payment request.  This amount might include a rounding adjustment if the most recent invoice payment  was in cash in a currency that rounds cash payments (such as, `CAD` or `AUD`). */
  total_completed_amount_money?: Money;
  /** If the most recent payment was a cash payment  in a currency that rounds cash payments (such as, `CAD` or `AUD`) and the payment  is rounded from `computed_amount_money` in the payment request, then this  field specifies the rounding adjustment applied. This amount  might be negative. */
  rounding_adjustment_included_money?: Money;
};

/** Describes query criteria for searching invoices. */
export type InvoiceQuery = {
  /** Query filters to apply in searching invoices.  For more information, see [Search for invoices](https://developer.squareup.com/docs/invoices-api/retrieve-list-search-invoices#search-invoices). */
  filter: InvoiceFilter;
  /** Describes the sort order for the search result. */
  sort?: InvoiceSort;
};

/** Represents a snapshot of customer data. This object stores customer data that is displayed on the invoice  and that Square uses to deliver the invoice.  When you provide a customer ID for a draft invoice, Square retrieves the associated customer profile and populates  the remaining `InvoiceRecipient` fields. You cannot update these fields after the invoice is published.  Square updates the customer ID in response to a merge operation, but does not update other fields. */
export type InvoiceRecipient = {
  /** The ID of the customer. This is the customer profile ID that  you provide when creating a draft invoice. */
  customer_id?: string | null;
  /** The recipient's given (that is, first) name. */
  given_name?: string;
  /** The recipient's family (that is, last) name. */
  family_name?: string;
  /** The recipient's email address. */
  email_address?: string;
  /** The recipient's physical address. */
  address?: Address;
  /** The recipient's phone number. */
  phone_number?: string;
  /** The name of the recipient's company. */
  company_name?: string;
  /** The recipient's tax IDs. The country of the seller account determines whether this field  is available for the customer. For more information, see [Invoice recipient tax IDs](https://developer.squareup.com/docs/invoices-api/overview#recipient-tax-ids). */
  tax_ids?: InvoiceRecipientTaxIds;
};

/** Represents the tax IDs for an invoice recipient. The country of the seller account determines  whether the corresponding `tax_ids` field is available for the customer. For more information,  see [Invoice recipient tax IDs](https://developer.squareup.com/docs/invoices-api/overview#recipient-tax-ids). */
export type InvoiceRecipientTaxIds = {
  /** The EU VAT identification number for the invoice recipient. For example, `IE3426675K`. */
  eu_vat?: string;
};

/** Specifies the action for Square to take for processing the invoice. For example,  email the invoice, charge a customer's card on file, or do nothing. DEPRECATED at version 2021-01-21. The corresponding `request_method` field is replaced by the `Invoice.delivery_method` and `InvoicePaymentRequest.automatic_payment_source` fields. */
export type InvoiceRequestMethod = "EMAIL" | "CHARGE_CARD_ON_FILE" | "SHARE_MANUALLY" | "CHARGE_BANK_ON_FILE" | "SMS" | "SMS_CHARGE_CARD_ON_FILE" | "SMS_CHARGE_BANK_ON_FILE";

/** Indicates the type of the payment request. For more information, see  [Configuring payment requests](https://developer.squareup.com/docs/invoices-api/create-publish-invoices#payment-requests). */
export type InvoiceRequestType = "BALANCE" | "DEPOSIT" | "INSTALLMENT";

/** Identifies the sort field and sort order. */
export type InvoiceSort = {
  /** The field to use for sorting. See [InvoiceSortField](#type-invoicesortfield) for possible values */
  field: InvoiceSortField;
  /** The order to use for sorting the results. See [SortOrder](#type-sortorder) for possible values */
  order?: SortOrder;
};

/** The field to use for sorting. */
export type InvoiceSortField = "INVOICE_SORT_DATE";

/** Indicates the status of an [invoice](entity:Invoice). */
export type InvoiceStatus = "DRAFT" | "UNPAID" | "SCHEDULED" | "PARTIALLY_PAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED" | "CANCELED" | "FAILED" | "PAYMENT_PENDING";

/** Price and inventory alerting overrides for a `CatalogItemVariation` at a specific `Location`. */
export type ItemVariationLocationOverrides = {
  /** The ID of the `Location`. This can include locations that are deactivated. */
  location_id?: string | null;
  /** The price of the `CatalogItemVariation` at the given `Location`, or blank for variable pricing. */
  price_money?: Money;
  /** The pricing type (fixed or variable) for the `CatalogItemVariation` at the given `Location`. See [CatalogPricingType](#type-catalogpricingtype) for possible values */
  pricing_type?: CatalogPricingType;
  /** Indicates whether inventory tracking is active for the `CatalogItemVariation` at this `Location`. When set, this value explicitly overrides the global `track_inventory` setting. When unset, the location should use the global value. If both global and location-level values are unset, inventory tracking is disabled. */
  track_inventory?: boolean | null;
  /** Indicates whether the `CatalogItemVariation` displays an alert when its inventory quantity is less than or equal to its `inventory_alert_threshold`. See [InventoryAlertType](#type-inventoryalerttype) for possible values */
  inventory_alert_type?: InventoryAlertType;
  /** If the inventory quantity for the variation is less than or equal to this value and `inventory_alert_type` is `LOW_QUANTITY`, the variation displays an alert in the merchant dashboard.  This value is always an integer. */
  inventory_alert_threshold?: number | null;
  /** Indicates whether the overridden item variation is sold out at the specified location.  When inventory tracking is enabled on the item variation either globally or at the specified location, the item variation is automatically marked as sold out when its inventory count reaches zero. The seller can manually set the item variation as sold out even when the inventory count is greater than zero. Attempts by an application to set this attribute are ignored. Regardless how the sold-out status is set, applications should treat its inventory count as zero when this attribute value is `true`. */
  sold_out?: boolean;
  /** The seller-assigned timestamp, of the RFC 3339 format, to indicate when this sold-out variation becomes available again at the specified location. Attempts by an application to set this attribute are ignored. When the current time is later than this attribute value, the affected item variation is no longer sold out. */
  sold_out_valid_until?: string;
};

/** Additional details about `WALLET` type payments with the `brand` of `LIGHTNING`. */
export type LightningDetails = {
  /** Payment URL for the lightning payment, a.k.a. the invoice. */
  payment_url?: string | null;
};

/** Defines the fields that are included in the response body of a request to the [ListCards](api-endpoint:Cards-ListCards) endpoint.  Note: if there are errors processing the request, the card field will not be present. */
export type ListCardsResponse = {
  /** Information on errors encountered during the request. */
  errors?: (Error)[];
  /** The requested list of `Card`s. */
  cards?: (Card)[];
  /** The pagination cursor to be used in a subsequent request. If empty, this is the final response.  See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
  cursor?: string;
};

export type ListCatalogResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response. See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
  cursor?: string;
  /** The CatalogObjects returned. */
  objects?: (CatalogObject)[];
};

/** Defines the fields that are included in the response body of a request to the [ListCustomerGroups](api-endpoint:CustomerGroups-ListCustomerGroups) endpoint.  Either `errors` or `groups` is present in a given response (never both). */
export type ListCustomerGroupsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** A list of customer groups belonging to the current seller. */
  groups?: (CustomerGroup)[];
  /** A pagination cursor to retrieve the next set of results for your original query to the endpoint. This value is present only if the request succeeded and additional results are available.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

/** Defines the fields that are included in the response body for requests to the `ListCustomerSegments` endpoint.  Either `errors` or `segments` is present in a given response (never both). */
export type ListCustomerSegmentsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The list of customer segments belonging to the associated Square account. */
  segments?: (CustomerSegment)[];
  /** A pagination cursor to be used in subsequent calls to `ListCustomerSegments` to retrieve the next set of query results. The cursor is only present if the request succeeded and additional results are available.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

/** Defines the fields that are included in the response body of a request to the `ListCustomers` endpoint.  Either `errors` or `customers` is present in a given response (never both). */
export type ListCustomersResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The customer profiles associated with the Square account or an empty object (`{}`) if none are found. Only customer profiles with public information (`given_name`, `family_name`, `company_name`, `email_address`, or `phone_number`) are included in the response. */
  customers?: (Customer)[];
  /** A pagination cursor to retrieve the next set of results for the original query. A cursor is only present if the request succeeded and additional results are available.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** The total count of customers associated with the Square account. Only customer profiles with public information (`given_name`, `family_name`, `company_name`, `email_address`, or `phone_number`) are counted. This field is present only if `count` is set to `true` in the request. */
  count?: number;
};

/** Represents an output from a call to [ListInventoryAdjustmentReasons](api-endpoint:Inventory-ListInventoryAdjustmentReasons). */
export type ListInventoryAdjustmentReasonsResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The standard, system-generated, and custom inventory adjustment reasons available to the seller. */
  adjustment_reasons?: (InventoryAdjustmentReason)[];
};

/** Describes a `ListInvoice` response. */
export type ListInvoicesResponse = {
  /** The invoices retrieved. */
  invoices?: (Invoice)[];
  /** When a response is truncated, it includes a cursor that you can use in a  subsequent request to retrieve the next set of invoices. If empty, this is the final  response.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Represents a [ListLocationCustomAttributeDefinitions](api-endpoint:LocationCustomAttributes-ListLocationCustomAttributeDefinitions) response. Either `custom_attribute_definitions`, an empty object, or `errors` is present in the response. If additional results are available, the `cursor` field is also present along with `custom_attribute_definitions`. */
export type ListLocationCustomAttributeDefinitionsResponse = {
  /** The retrieved custom attribute definitions. If no custom attribute definitions are found, Square returns an empty object (`{}`). */
  custom_attribute_definitions?: (CustomAttributeDefinition)[];
  /** The cursor to provide in your next call to this endpoint to retrieve the next page of results for your original request. This field is present only if the request succeeded and additional results are available. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Defines the fields that are included in the response body of a request to the [ListLocations](api-endpoint:Locations-ListLocations) endpoint.  Either `errors` or `locations` is present in a given response (never both). */
export type ListLocationsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The business locations. */
  locations?: (Location)[];
};

export type ListPaymentLinksResponse = {
  /** Errors that occurred during the request. */
  errors?: (Error)[];
  /** The list of payment links. */
  payment_links?: (PaymentLink)[];
  /**   When a response is truncated, it includes a cursor that you can use in a subsequent request to retrieve the next set of gift cards. If a cursor is not present, this is the final response. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

export type ListPaymentRefundsRequestSortField = "CREATED_AT" | "UPDATED_AT";

/** Defines the response returned by [ListPaymentRefunds](api-endpoint:Refunds-ListPaymentRefunds).  Either `errors` or `refunds` is present in a given response (never both). */
export type ListPaymentRefundsResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The list of requested refunds. */
  refunds?: (PaymentRefund)[];
  /** The pagination cursor to be used in a subsequent request. If empty, this is the final response.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

export type ListPaymentsRequestSortField = "CREATED_AT" | "OFFLINE_CREATED_AT" | "UPDATED_AT";

/** Defines the response returned by [ListPayments](api-endpoint:Payments-ListPayments). */
export type ListPaymentsResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The requested list of payments. */
  payments?: (Payment)[];
  /** The pagination cursor to be used in a subsequent request. If empty, this is the final response.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

/** Defines output parameters in a response from the [ListSubscriptionEvents](api-endpoint:Subscriptions-ListSubscriptionEvents). */
export type ListSubscriptionEventsResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The retrieved subscription events. */
  subscription_events?: (SubscriptionEvent)[];
  /** When the total number of resulting subscription events exceeds the limit of a paged response,  the response includes a cursor for you to use in a subsequent request to fetch the next set of events. If the cursor is unset, the response contains the last page of the results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

/** Represents one of a business' [locations](https://developer.squareup.com/docs/locations-api). */
export type Location = {
  /** A short generated string of letters and numbers that uniquely identifies this location instance. */
  id?: string;
  /** The name of the location. This information appears in the Seller Dashboard as the nickname. A location name must be unique within a seller account. */
  name?: string | null;
  /** The physical address of the location. */
  address?: Address;
  /** The [IANA time zone](https://www.iana.org/time-zones) identifier for the time zone of the location. For example, `America/Los_Angeles`. */
  timezone?: string | null;
  /** The Square features that are enabled for the location. See [LocationCapability](entity:LocationCapability) for possible values. See [LocationCapability](#type-locationcapability) for possible values */
  capabilities?: (LocationCapability)[];
  /** The status of the location. See [LocationStatus](#type-locationstatus) for possible values */
  status?: LocationStatus;
  /** The time when the location was created, in RFC 3339 format. For more information, see [Working with Dates](https://developer.squareup.com/docs/build-basics/working-with-dates). */
  created_at?: string;
  /** The ID of the merchant that owns the location. */
  merchant_id?: string;
  /** The country of the location, in the two-letter format of ISO 3166. For example, `US` or `JP`.  See [Country](entity:Country) for possible values. See [Country](#type-country) for possible values */
  country?: Country;
  /** The language associated with the location, in [BCP 47 format](https://tools.ietf.org/html/bcp47#appendix-A). For more information, see [Language Preferences](https://developer.squareup.com/docs/build-basics/general-considerations/language-preferences). */
  language_code?: string | null;
  /** The currency used for all transactions at this location, in ISO 4217 format. For example, the currency code for US dollars is `USD`. See [Currency](entity:Currency) for possible values. See [Currency](#type-currency) for possible values */
  currency?: Currency;
  /** The phone number of the location. For example, `+1 855-700-6000`. */
  phone_number?: string | null;
  /** The name of the location's overall business. This name is present on receipts and other customer-facing branding, and can be changed no more than three times in a twelve-month period. */
  business_name?: string | null;
  /** The type of the location. See [LocationType](#type-locationtype) for possible values */
  type?: LocationType;
  /** The website URL of the location.  For example, `https://squareup.com`. */
  website_url?: string | null;
  /** The hours of operation for the location. */
  business_hours?: BusinessHours;
  /** The email address of the location. This can be unique to the location and is not always the email address for the business owner or administrator. */
  business_email?: string | null;
  /** The description of the location. For example, `Main Street location`. */
  description?: string | null;
  /** The Twitter username of the location without the '@' symbol. For example, `Square`. */
  twitter_username?: string | null;
  /** The Instagram username of the location without the '@' symbol. For example, `square`. */
  instagram_username?: string | null;
  /** The Facebook profile URL of the location. The URL should begin with 'facebook.com/'. For example, `https://www.facebook.com/square`. */
  facebook_url?: string | null;
  /** The physical coordinates (latitude and longitude) of the location. */
  coordinates?: Coordinates;
  /** The URL of the logo image for the location. When configured in the Seller Dashboard (Receipts section), the logo appears on transactions (such as receipts and invoices) that Square generates on behalf of the seller. This image should have a roughly square (1:1) aspect ratio and should be at least 200x200 pixels. */
  logo_url?: string;
  /** The URL of the Point of Sale background image for the location. */
  pos_background_url?: string;
  /** A four-digit number that describes the kind of goods or services sold at the location. The [merchant category code (MCC)](https://developer.squareup.com/docs/locations-api#initialize-a-merchant-category-code) of the location as standardized by ISO 18245. For example, `5045`, for a location that sells computer goods and software. */
  mcc?: string | null;
  /** The URL of a full-format logo image for the location. When configured in the Seller Dashboard (Receipts section), the logo appears on transactions (such as receipts and invoices) that Square generates on behalf of the seller. This image can be wider than it is tall and should be at least 1280x648 pixels. */
  full_format_logo_url?: string;
  /** The tax IDs for this location. */
  tax_ids?: TaxIds;
  /** The custom text that appears on receipts issued for this location. This text can also be configured in the Seller Dashboard (Receipts section). */
  custom_receipt_text?: string | null;
  /** The return policy that appears on receipts issued for this location. This text can also be configured in the Seller Dashboard (Receipts section). */
  return_policy?: string | null;
};

/** The capabilities a location might have. */
export type LocationCapability = "CREDIT_CARD_PROCESSING" | "AUTOMATIC_TRANSFERS" | "UNLINKED_REFUNDS";

/** A location's status. */
export type LocationStatus = "ACTIVE" | "INACTIVE";

/** A location's type. */
export type LocationType = "PHYSICAL" | "MOBILE";

/** Represents a unit of measurement to use with a quantity, such as ounces or inches. Exactly one of the following fields are required: `custom_unit`, `area_unit`, `length_unit`, `volume_unit`, and `weight_unit`. */
export type MeasurementUnit = {
  /** A custom unit of measurement defined by the seller using the Point of Sale app or ad-hoc as an order line item. */
  custom_unit?: MeasurementUnitCustom;
  /** Represents a standard area unit. See [MeasurementUnitArea](#type-measurementunitarea) for possible values */
  area_unit?: MeasurementUnitArea;
  /** Represents a standard length unit. See [MeasurementUnitLength](#type-measurementunitlength) for possible values */
  length_unit?: MeasurementUnitLength;
  /** Represents a standard volume unit. See [MeasurementUnitVolume](#type-measurementunitvolume) for possible values */
  volume_unit?: MeasurementUnitVolume;
  /** Represents a standard unit of weight or mass. See [MeasurementUnitWeight](#type-measurementunitweight) for possible values */
  weight_unit?: MeasurementUnitWeight;
  /** Reserved for API integrations that lack the ability to specify a real measurement unit See [MeasurementUnitGeneric](#type-measurementunitgeneric) for possible values */
  generic_unit?: MeasurementUnitGeneric;
  /** Represents a standard unit of time. See [MeasurementUnitTime](#type-measurementunittime) for possible values */
  time_unit?: MeasurementUnitTime;
  /** Represents the type of the measurement unit. See [MeasurementUnitUnitType](#type-measurementunitunittype) for possible values */
  type?: MeasurementUnitUnitType;
};

/** Unit of area used to measure a quantity. */
export type MeasurementUnitArea = "IMPERIAL_ACRE" | "IMPERIAL_SQUARE_INCH" | "IMPERIAL_SQUARE_FOOT" | "IMPERIAL_SQUARE_YARD" | "IMPERIAL_SQUARE_MILE" | "METRIC_SQUARE_CENTIMETER" | "METRIC_SQUARE_METER" | "METRIC_SQUARE_KILOMETER";

/** The information needed to define a custom unit, provided by the seller. */
export type MeasurementUnitCustom = {
  /** The name of the custom unit, for example "bushel". */
  name: string;
  /** The abbreviation of the custom unit, such as "bsh" (bushel). This appears in the cart for the Point of Sale app, and in reports. */
  abbreviation: string;
};

export type MeasurementUnitGeneric = "UNIT";

/** The unit of length used to measure a quantity. */
export type MeasurementUnitLength = "IMPERIAL_INCH" | "IMPERIAL_FOOT" | "IMPERIAL_YARD" | "IMPERIAL_MILE" | "METRIC_MILLIMETER" | "METRIC_CENTIMETER" | "METRIC_METER" | "METRIC_KILOMETER";

/** Unit of time used to measure a quantity (a duration). */
export type MeasurementUnitTime = "GENERIC_MILLISECOND" | "GENERIC_SECOND" | "GENERIC_MINUTE" | "GENERIC_HOUR" | "GENERIC_DAY";

/** Describes the type of this unit and indicates which field contains the unit information. This is an ‘open’ enum. */
export type MeasurementUnitUnitType = "TYPE_CUSTOM" | "TYPE_AREA" | "TYPE_LENGTH" | "TYPE_VOLUME" | "TYPE_WEIGHT" | "TYPE_GENERIC";

/** The unit of volume used to measure a quantity. */
export type MeasurementUnitVolume = "GENERIC_FLUID_OUNCE" | "GENERIC_SHOT" | "GENERIC_CUP" | "GENERIC_PINT" | "GENERIC_QUART" | "GENERIC_GALLON" | "IMPERIAL_CUBIC_INCH" | "IMPERIAL_CUBIC_FOOT" | "IMPERIAL_CUBIC_YARD" | "METRIC_MILLILITER" | "METRIC_LITER";

/** Unit of weight used to measure a quantity. */
export type MeasurementUnitWeight = "IMPERIAL_WEIGHT_OUNCE" | "IMPERIAL_POUND" | "IMPERIAL_STONE" | "METRIC_MILLIGRAM" | "METRIC_GRAM" | "METRIC_KILOGRAM";

/** Location-specific overrides for specified properties of a `CatalogModifier` object. */
export type ModifierLocationOverrides = {
  /** The ID of the `Location` object representing the location. This can include a deactivated location. */
  location_id?: string | null;
  /** The overridden price at the specified location. If this is unspecified, the modifier price is not overridden. The modifier becomes free of charge at the specified location, when this `price_money` field is set to 0. */
  price_money?: Money;
  /** Indicates whether the modifier is sold out at the specified location or not. As an example, for cheese (modifier) burger (item), when the modifier is sold out, it is the cheese, but not the burger, that is sold out. The seller can manually set this sold out status. Attempts by an application to set this attribute are ignored. */
  sold_out?: boolean;
};

/** Represents an amount of money. `Money` fields can be signed or unsigned. Fields that do not explicitly define whether they are signed or unsigned are considered unsigned and can only hold positive amounts. For signed fields, the sign of the value indicates the purpose of the money transfer. See [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts) for more information. */
export type Money = {
  /** The amount of money, in the smallest denomination of the currency indicated by `currency`. For example, when `currency` is `USD`, `amount` is in cents. Monetary amounts can be positive or negative. See the specific field description to determine the meaning of the sign in a particular case. */
  amount?: number | null;
  /** The type of currency, in __ISO 4217 format__. For example, the currency code for US dollars is `USD`.  See [Currency](entity:Currency) for possible values. See [Currency](#type-currency) for possible values */
  currency?: Currency;
};

/** Details specific to offline payments. */
export type OfflinePaymentDetails = {
  /** The client-side timestamp of when the offline payment was created, in RFC 3339 format. */
  client_created_at?: string;
};

/** Contains all information related to a single order to process with Square, including line items that specify the products to purchase. `Order` objects also include information about any associated tenders, refunds, and returns.  All Connect V2 Transactions have all been converted to Orders including all associated itemization data. */
export type Order = {
  /** The order's unique ID. */
  id?: string;
  /** The ID of the seller location that this order is associated with. */
  location_id: string;
  /** A client-specified ID to associate an entity in another system with this order. */
  reference_id?: string | null;
  /** The latest source details of the order.  This field reflects the most recent source that interacted with or modified the order, and may change during the order lifecycle. For example: - An order created via API (source.name = "MyPOS") paid with Square Terminal may have source updated to reflect the Terminal application (which uses REGISTER, like POS) - An order updated or completed by a different application may have source updated to reflect that application.  To preserve the original source from order creation regardless of subsequent updates, use the `creation_source` field instead. */
  source?: OrderSource;
  /** The ID of the [customer](entity:Customer) associated with the order.  You should specify a `customer_id` on the order (or the payment) to ensure that transactions are reliably linked to customers. Omitting this field might result in the creation of new [instant profiles](https://developer.squareup.com/docs/customers-api/what-it-does#instant-profiles). */
  customer_id?: string | null;
  /** The line items included in the order. */
  line_items?: (OrderLineItem)[] | null;
  /** The list of all taxes associated with the order.  Taxes can be scoped to either `ORDER` or `LINE_ITEM`. For taxes with `LINE_ITEM` scope, an `OrderLineItemAppliedTax` must be added to each line item that the tax applies to. For taxes with `ORDER` scope, the server generates an `OrderLineItemAppliedTax` for every line item.  On reads, each tax in the list includes the total amount of that tax applied to the order.  __IMPORTANT__: If `LINE_ITEM` scope is set on any taxes in this field, using the deprecated `line_items.taxes` field results in an error. Use `line_items.applied_taxes` instead. */
  taxes?: (OrderLineItemTax)[] | null;
  /** The list of all discounts associated with the order.  Discounts can be scoped to either `ORDER` or `LINE_ITEM`. For discounts scoped to `LINE_ITEM`, an `OrderLineItemAppliedDiscount` must be added to each line item that the discount applies to. For discounts with `ORDER` scope, the server generates an `OrderLineItemAppliedDiscount` for every line item.  __IMPORTANT__: If `LINE_ITEM` scope is set on any discounts in this field, using the deprecated `line_items.discounts` field results in an error. Use `line_items.applied_discounts` instead. */
  discounts?: (OrderLineItemDiscount)[] | null;
  /** A list of service charges applied to the order. */
  service_charges?: (OrderServiceCharge)[] | null;
  /** Details about order fulfillment.  Orders can only be created with at most one fulfillment. However, orders returned by the API might contain multiple fulfillments. */
  fulfillments?: (Fulfillment)[] | null;
  /** A collection of items from sale orders being returned in this one. Normally part of an itemized return or exchange. There is exactly one `Return` object per sale `Order` being referenced. */
  returns?: (OrderReturn)[];
  /** The rollup of the returned money amounts. */
  return_amounts?: OrderMoneyAmounts;
  /** The net money amounts (sale money - return money). */
  net_amounts?: OrderMoneyAmounts;
  /** A positive rounding adjustment to the total of the order. This adjustment is commonly used to apply cash rounding when the minimum unit of account is smaller than the lowest physical denomination of the currency. */
  rounding_adjustment?: OrderRoundingAdjustment;
  /** The tenders that were used to pay for the order. */
  tenders?: (Tender)[];
  /** The refunds that are part of this order. */
  refunds?: (Refund)[];
  /** Application-defined data attached to this order. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see  [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** The timestamp for when the order was created, at server side, in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  created_at?: string;
  /** The timestamp for when the order was last updated, at server side, in RFC 3339 format (for example, "2016-09-04T23:59:33.123Z"). */
  updated_at?: string;
  /** The timestamp for when the order reached a terminal [state](entity:OrderState), in RFC 3339 format (for example "2016-09-04T23:59:33.123Z"). */
  closed_at?: string;
  /** The current state of the order. See [OrderState](#type-orderstate) for possible values */
  state?: OrderState;
  /** The version number, which is incremented each time an update is committed to the order. Orders not created through the API do not include a version number and therefore cannot be updated.  [Read more about working with versions](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders). */
  version?: number;
  /** The total amount of money to collect for the order. */
  total_money?: Money;
  /** The total amount of tax money to collect for the order. */
  total_tax_money?: Money;
  /** The total amount of discount money to collect for the order. */
  total_discount_money?: Money;
  /** The total amount of tip money to collect for the order. */
  total_tip_money?: Money;
  /** The total amount of money collected in service charges for the order.  Note: `total_service_charge_money` is the sum of `applied_money` fields for each individual service charge. Therefore, `total_service_charge_money` only includes inclusive tax amounts, not additive tax amounts. */
  total_service_charge_money?: Money;
  /** A short-term identifier for the order (such as a customer first name, table number, or auto-generated order number that resets daily). */
  ticket_name?: string | null;
  /** Pricing options for an order. The options affect how the order's price is calculated. They can be used, for example, to apply automatic price adjustments that are based on preconfigured [pricing rules](entity:CatalogPricingRule). */
  pricing_options?: OrderPricingOptions;
  /** A set-like list of Rewards that have been added to the Order. */
  rewards?: (OrderReward)[];
  /** The net amount of money due on the order. */
  net_amount_due_money?: Money;
};

/** A lightweight description of an [order](entity:Order) that is returned when `returned_entries` is `true` on a [SearchOrdersRequest](api-endpoint:Orders-SearchOrders). */
export type OrderEntry = {
  /** The ID of the order. */
  order_id?: string | null;
  /** The version number, which is incremented each time an update is committed to the order. Orders that were not created through the API do not include a version number and therefore cannot be updated.  [Read more about working with versions.](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders) */
  version?: number;
  /** The location ID the order belongs to. */
  location_id?: string | null;
};

/** Represents a line item in an order. Each line item describes a different product to purchase, with its own quantity and price details. */
export type OrderLineItem = {
  /** A unique ID that identifies the line item only within this order. */
  uid?: string | null;
  /** The name of the line item. */
  name?: string | null;
  /** The count, or measurement, of a line item being purchased:  If `quantity` is a whole number, and `quantity_unit` is not specified, then `quantity` denotes an item count.  For example: `3` apples.  If `quantity` is a whole or decimal number, and `quantity_unit` is also specified, then `quantity` denotes a measurement.  For example: `2.25` pounds of broccoli.  For more information, see [Specify item quantity and measurement unit](https://developer.squareup.com/docs/orders-api/create-orders#specify-item-quantity-and-measurement-unit).  Line items with a quantity of `0` are automatically removed when paying for or otherwise completing the order. */
  quantity: string;
  /** The measurement unit and decimal precision that this line item's quantity is measured in. */
  quantity_unit?: OrderQuantityUnit;
  /** An optional note associated with the line item. */
  note?: string | null;
  /** The [CatalogItemVariation](entity:CatalogItemVariation) ID applied to this line item. */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this line item references. */
  catalog_version?: number | null;
  /** The name of the variation applied to this line item. */
  variation_name?: string | null;
  /** The type of line item: an itemized sale, a non-itemized sale (custom amount), or the activation or reloading of a gift card. See [OrderLineItemItemType](#type-orderlineitemitemtype) for possible values */
  item_type?: OrderLineItemItemType;
  /** Application-defined data attached to this line item. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** The [CatalogModifier](entity:CatalogModifier)s applied to this line item. */
  modifiers?: (OrderLineItemModifier)[] | null;
  /** The list of references to taxes applied to this line item. Each `OrderLineItemAppliedTax` has a `tax_uid` that references the `uid` of a top-level `OrderLineItemTax` applied to the line item. On reads, the amount applied is populated.  An `OrderLineItemAppliedTax` is automatically created on every line item for all `ORDER` scoped taxes added to the order. `OrderLineItemAppliedTax` records for `LINE_ITEM` scoped taxes must be added in requests for the tax to apply to any line items.  To change the amount of a tax, modify the referenced top-level tax. */
  applied_taxes?: (OrderLineItemAppliedTax)[] | null;
  /** The list of references to discounts applied to this line item. Each `OrderLineItemAppliedDiscount` has a `discount_uid` that references the `uid` of a top-level `OrderLineItemDiscounts` applied to the line item. On reads, the amount applied is populated.  An `OrderLineItemAppliedDiscount` is automatically created on every line item for all `ORDER` scoped discounts that are added to the order. `OrderLineItemAppliedDiscount` records for `LINE_ITEM` scoped discounts must be added in requests for the discount to apply to any line items.  To change the amount of a discount, modify the referenced top-level discount. */
  applied_discounts?: (OrderLineItemAppliedDiscount)[] | null;
  /** The list of references to service charges applied to this line item. Each `OrderLineItemAppliedServiceCharge` has a `service_charge_id` that references the `uid` of a top-level `OrderServiceCharge` applied to the line item. On reads, the amount applied is populated.  To change the amount of a service charge, modify the referenced top-level service charge. */
  applied_service_charges?: (OrderLineItemAppliedServiceCharge)[] | null;
  /** The base price for a single unit of the line item. Note - If inclusive tax is set on this item it will be included in this value. */
  base_price_money?: Money;
  /** The total price of all item variations sold in this line item. The price is calculated as `base_price_money` multiplied by `quantity`. It does not include modifiers. Note - If inclusive tax is set on this item it will be included in this value. */
  variation_total_price_money?: Money;
  /** The amount of money made in gross sales for this line item. The amount is calculated as the sum of the variation's total price and each modifier's total price. For inclusive tax items in the US, Canada, and Japan, tax is deducted from `gross_sales_money`. For Europe and Australia, inclusive tax remains as part of the gross sale calculation. */
  gross_sales_money?: Money;
  /** The total amount of tax money to collect for the line item. */
  total_tax_money?: Money;
  /** The total amount of discount money to collect for the line item. */
  total_discount_money?: Money;
  /** The total amount of money to collect for this line item. */
  total_money?: Money;
  /** Describes pricing adjustments that are blocked from automatic application to a line item. For more information, see [Apply Taxes and Discounts](https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts). */
  pricing_blocklists?: OrderLineItemPricingBlocklists;
  /** The total amount of apportioned service charge money to collect for the line item. */
  total_service_charge_money?: Money;
};

/** Represents an applied portion of a discount to a line item in an order.  Order scoped discounts have automatically applied discounts present for each line item. Line-item scoped discounts must have applied discounts added manually for any applicable line items. The corresponding applied money is automatically computed based on participating line items. */
export type OrderLineItemAppliedDiscount = {
  /** A unique ID that identifies the applied discount only within this order. */
  uid?: string | null;
  /** The `uid` of the discount that the applied discount represents. It must reference a discount present in the `order.discounts` field.  This field is immutable. To change which discounts apply to a line item, you must delete the discount and re-add it as a new `OrderLineItemAppliedDiscount`. */
  discount_uid: string;
  /** The amount of money applied by the discount to the line item. */
  applied_money?: Money;
};

export type OrderLineItemAppliedServiceCharge = {
  /** A unique ID that identifies the applied service charge only within this order. */
  uid?: string | null;
  /** The `uid` of the service charge that the applied service charge represents. It must reference a service charge present in the `order.service_charges` field.  This field is immutable. To change which service charges apply to a line item, delete and add a new `OrderLineItemAppliedServiceCharge`. */
  service_charge_uid: string;
  /** The amount of money applied by the service charge to the line item. */
  applied_money?: Money;
};

/** Represents an applied portion of a tax to a line item in an order.  Order-scoped taxes automatically include the applied taxes in each line item. Line item taxes must be referenced from any applicable line items. The corresponding applied money is automatically computed, based on the set of participating line items. */
export type OrderLineItemAppliedTax = {
  /** A unique ID that identifies the applied tax only within this order. */
  uid?: string | null;
  /** The `uid` of the tax for which this applied tax represents. It must reference a tax present in the `order.taxes` field.  This field is immutable. To change which taxes apply to a line item, delete and add a new `OrderLineItemAppliedTax`. */
  tax_uid: string;
  /** The amount of money applied by the tax to the line item. */
  applied_money?: Money;
  /** Indicates whether the tax was automatically applied to the order based on the catalog configuration. For an example, see [Automatically Apply Taxes to an Order](https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes). */
  auto_applied?: boolean;
};

/** Represents a discount that applies to one or more line items in an order.  Fixed-amount, order-scoped discounts are distributed across all non-zero line item totals. The amount distributed to each line item is relative to the amount contributed by the item to the order subtotal. */
export type OrderLineItemDiscount = {
  /** A unique ID that identifies the discount only within this order. */
  uid?: string | null;
  /** The catalog object ID referencing [CatalogDiscount](entity:CatalogDiscount). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this discount references. */
  catalog_version?: number | null;
  /** The discount's name. */
  name?: string | null;
  /** The type of the discount.  Discounts that do not reference a catalog object ID must have a type of `FIXED_PERCENTAGE` or `FIXED_AMOUNT`. See [OrderLineItemDiscountType](#type-orderlineitemdiscounttype) for possible values */
  type?: OrderLineItemDiscountType;
  /** The percentage of the discount, as a string representation of a decimal number. A value of `7.25` corresponds to a percentage of 7.25%.  `percentage` is not set for amount-based discounts. */
  percentage?: string | null;
  /** The total declared monetary amount of the discount.  `amount_money` is not set for percentage-based discounts. */
  amount_money?: Money;
  /** The amount of discount actually applied to the line item.  The amount represents the amount of money applied as a line-item scoped discount. When an amount-based discount is scoped to the entire order, the value of `applied_money` is different than `amount_money` because the total amount of the discount is distributed across all line items. */
  applied_money?: Money;
  /** Application-defined data attached to this discount. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** Indicates the level at which the discount applies. For `ORDER` scoped discounts, Square generates references in `applied_discounts` on all order line items that do not have them. For `LINE_ITEM` scoped discounts, the discount only applies to line items with a discount reference in their `applied_discounts` field.  This field is immutable. To change the scope of a discount, you must delete the discount and re-add it as a new discount. See [OrderLineItemDiscountScope](#type-orderlineitemdiscountscope) for possible values */
  scope?: OrderLineItemDiscountScope;
  /** The reward IDs corresponding to this discount. The application and specification of discounts that have `reward_ids` are completely controlled by the backing criteria corresponding to the reward tiers of the rewards that are added to the order through the Loyalty API. To manually unapply discounts that are the result of added rewards, the rewards must be removed from the order through the Loyalty API. */
  reward_ids?: (string)[];
  /** The object ID of a [pricing rule](entity:CatalogPricingRule) to be applied automatically to this discount. The specification and application of the discounts, to which a `pricing_rule_id` is assigned, are completely controlled by the corresponding pricing rule. */
  pricing_rule_id?: string;
};

/** Indicates whether this is a line-item or order-level discount. */
export type OrderLineItemDiscountScope = "OTHER_DISCOUNT_SCOPE" | "LINE_ITEM" | "ORDER";

/** Indicates how the discount is applied to the associated line item or order. */
export type OrderLineItemDiscountType = "UNKNOWN_DISCOUNT" | "FIXED_PERCENTAGE" | "FIXED_AMOUNT" | "VARIABLE_PERCENTAGE" | "VARIABLE_AMOUNT";

/** Represents the line item type. */
export type OrderLineItemItemType = "ITEM" | "CUSTOM_AMOUNT" | "GIFT_CARD";

/** A [CatalogModifier](entity:CatalogModifier). */
export type OrderLineItemModifier = {
  /** A unique ID that identifies the modifier only within this order. */
  uid?: string | null;
  /** The catalog object ID referencing [CatalogModifier](entity:CatalogModifier). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this modifier references. */
  catalog_version?: number | null;
  /** The name of the item modifier. */
  name?: string | null;
  /** The quantity of the line item modifier. The modifier quantity can be 0 or more. For example, suppose a restaurant offers a cheeseburger on the menu. When a buyer orders this item, the restaurant records the purchase by creating an `Order` object with a line item for a burger. The line item includes a line item modifier: the name is cheese and the quantity is 1. The buyer has the option to order extra cheese (or no cheese). If the buyer chooses the extra cheese option, the modifier quantity increases to 2. If the buyer does not want any cheese, the modifier quantity is set to 0. */
  quantity?: string | null;
  /** The base price for the modifier.  `base_price_money` is required for ad hoc modifiers. If both `catalog_object_id` and `base_price_money` are set, `base_price_money` will override the predefined [CatalogModifier](entity:CatalogModifier) price. */
  base_price_money?: Money;
  /** The total price of the item modifier for its line item. This is the modifier's `base_price_money` multiplied by the line item's quantity. */
  total_price_money?: Money;
  /** Application-defined data attached to this order. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see  [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** The `uid` of the parent modifier, if this modifier is nested under another modifier. */
  parent_modifier_uid?: string | null;
};

/** Describes pricing adjustments that are blocked from automatic application to a line item. For more information, see [Apply Taxes and Discounts](https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts). */
export type OrderLineItemPricingBlocklists = {
  /** A list of discounts blocked from applying to the line item. Discounts can be blocked by the `discount_uid` (for ad hoc discounts) or the `discount_catalog_object_id` (for catalog discounts). */
  blocked_discounts?: (OrderLineItemPricingBlocklistsBlockedDiscount)[] | null;
  /** A list of taxes blocked from applying to the line item. Taxes can be blocked by the `tax_uid` (for ad hoc taxes) or the `tax_catalog_object_id` (for catalog taxes). */
  blocked_taxes?: (OrderLineItemPricingBlocklistsBlockedTax)[] | null;
  /** A list of service charges blocked from applying to the line item. Service charges can be blocked by the `service_charge_uid` (for ad hoc service charges) or the `service_charge_catalog_object_id` (for catalog service charges). */
  blocked_service_charges?: (OrderLineItemPricingBlocklistsBlockedServiceCharge)[] | null;
};

/** A discount to block from applying to a line item. The discount must be identified by either `discount_uid` or `discount_catalog_object_id`, but not both. */
export type OrderLineItemPricingBlocklistsBlockedDiscount = {
  /** A unique ID of the `BlockedDiscount` within the order. */
  uid?: string | null;
  /** The `uid` of the discount that should be blocked. Use this field to block ad hoc discounts. For catalog discounts, use the `discount_catalog_object_id` field. */
  discount_uid?: string | null;
  /** The `catalog_object_id` of the discount that should be blocked. Use this field to block catalog discounts. For ad hoc discounts, use the `discount_uid` field. */
  discount_catalog_object_id?: string | null;
};

/** A service charge to block from applying to a line item. The service charge must be identified by either `service_charge_uid` or `service_charge_catalog_object_id`, but not both. */
export type OrderLineItemPricingBlocklistsBlockedServiceCharge = {
  /** A unique ID of the `BlockedServiceCharge` within the order. */
  uid?: string | null;
  /** The `uid` of the service charge that should be blocked. Use this field to block ad hoc service charges. For catalog service charges, use the  `service_charge_catalog_object_id` field. */
  service_charge_uid?: string | null;
  /** The `catalog_object_id` of the service charge that should be blocked. Use this field to block catalog service charges. For ad hoc service charges, use the `service_charge_uid` field. */
  service_charge_catalog_object_id?: string | null;
};

/** A tax to block from applying to a line item. The tax must be identified by either `tax_uid` or `tax_catalog_object_id`, but not both. */
export type OrderLineItemPricingBlocklistsBlockedTax = {
  /** A unique ID of the `BlockedTax` within the order. */
  uid?: string | null;
  /** The `uid` of the tax that should be blocked. Use this field to block ad hoc taxes. For catalog, taxes use the `tax_catalog_object_id` field. */
  tax_uid?: string | null;
  /** The `catalog_object_id` of the tax that should be blocked. Use this field to block catalog taxes. For ad hoc taxes, use the `tax_uid` field. */
  tax_catalog_object_id?: string | null;
};

/** Represents a tax that applies to one or more line item in the order.  Fixed-amount, order-scoped taxes are distributed across all non-zero line item totals. The amount distributed to each line item is relative to the amount the item contributes to the order subtotal. */
export type OrderLineItemTax = {
  /** A unique ID that identifies the tax only within this order. */
  uid?: string | null;
  /** The catalog object ID referencing [CatalogTax](entity:CatalogTax). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this tax references. */
  catalog_version?: number | null;
  /** The tax's name. */
  name?: string | null;
  /** Indicates the calculation method used to apply the tax. See [OrderLineItemTaxType](#type-orderlineitemtaxtype) for possible values */
  type?: OrderLineItemTaxType;
  /** The percentage of the tax, as a string representation of a decimal number. For example, a value of `"7.25"` corresponds to a percentage of 7.25%. */
  percentage?: string | null;
  /** Application-defined data attached to this tax. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** The amount of money applied to the order by the tax.  - For percentage-based taxes, `applied_money` is the money calculated using the percentage. */
  applied_money?: Money;
  /** Indicates the level at which the tax applies. For `ORDER` scoped taxes, Square generates references in `applied_taxes` on all order line items that do not have them. For `LINE_ITEM` scoped taxes, the tax only applies to line items with references in their `applied_taxes` field.  This field is immutable. To change the scope, you must delete the tax and re-add it as a new tax. See [OrderLineItemTaxScope](#type-orderlineitemtaxscope) for possible values */
  scope?: OrderLineItemTaxScope;
  /** Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see [Automatically Apply Taxes to an Order](https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes). */
  auto_applied?: boolean;
};

/** Indicates whether this is a line-item or order-level tax. */
export type OrderLineItemTaxScope = "OTHER_TAX_SCOPE" | "LINE_ITEM" | "ORDER";

/** Indicates how the tax is applied to the associated line item or order. */
export type OrderLineItemTaxType = "UNKNOWN_TAX" | "ADDITIVE" | "INCLUSIVE";

/** A collection of various money amounts. */
export type OrderMoneyAmounts = {
  /** The total money. */
  total_money?: Money;
  /** The money associated with taxes. */
  tax_money?: Money;
  /** The money associated with discounts. */
  discount_money?: Money;
  /** The money associated with tips. */
  tip_money?: Money;
  /** The money associated with service charges. */
  service_charge_money?: Money;
};

/** Pricing options for an order. The options affect how the order's price is calculated. They can be used, for example, to apply automatic price adjustments that are based on preconfigured [pricing rules](entity:CatalogPricingRule). */
export type OrderPricingOptions = {
  /** The option to determine whether pricing rule-based discounts are automatically applied to an order. */
  auto_apply_discounts?: boolean | null;
  /** The option to determine whether rule-based taxes are automatically applied to an order when the criteria of the corresponding rules are met. */
  auto_apply_taxes?: boolean | null;
};

/** Contains the measurement unit for a quantity and a precision that specifies the number of digits after the decimal point for decimal quantities. */
export type OrderQuantityUnit = {
  /** A [MeasurementUnit](entity:MeasurementUnit) that represents the unit of measure for the quantity. */
  measurement_unit?: MeasurementUnit;
  /** For non-integer quantities, represents the number of digits after the decimal point that are recorded for this quantity.  For example, a precision of 1 allows quantities such as `"1.0"` and `"1.1"`, but not `"1.01"`.  Min: 0. Max: 5. */
  precision?: number | null;
  /** The catalog object ID referencing the [CatalogMeasurementUnit](entity:CatalogMeasurementUnit).  This field is set when this is a catalog-backed measurement unit. */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this measurement unit references.  This field is set when this is a catalog-backed measurement unit. */
  catalog_version?: number | null;
};

/** The set of line items, service charges, taxes, discounts, tips, and other items being returned in an order. */
export type OrderReturn = {
  /** A unique ID that identifies the return only within this order. */
  uid?: string | null;
  /** An order that contains the original sale of these return line items. This is unset for unlinked returns. */
  source_order_id?: string | null;
  /** A collection of line items that are being returned. */
  return_line_items?: (OrderReturnLineItem)[] | null;
  /** A collection of service charges that are being returned. */
  return_service_charges?: (OrderReturnServiceCharge)[] | null;
  /** A collection of references to taxes being returned for an order, including the total applied tax amount to be returned. The taxes must reference a top-level tax ID from the source order. */
  return_taxes?: (OrderReturnTax)[] | null;
  /** A collection of references to discounts being returned for an order, including the total applied discount amount to be returned. The discounts must reference a top-level discount ID from the source order. */
  return_discounts?: (OrderReturnDiscount)[] | null;
  /** A collection of references to tips being returned for an order. */
  return_tips?: (OrderReturnTip)[] | null;
  /** A positive or negative rounding adjustment to the total value being returned. Adjustments are commonly used to apply cash rounding when the minimum unit of the account is smaller than the lowest physical denomination of the currency. */
  rounding_adjustment?: OrderRoundingAdjustment;
  /** An aggregate monetary value being returned by this return entry. */
  return_amounts?: OrderMoneyAmounts;
};

/** Represents a discount being returned that applies to one or more return line items in an order.  Fixed-amount, order-scoped discounts are distributed across all non-zero return line item totals. The amount distributed to each return line item is relative to that item’s contribution to the order subtotal. */
export type OrderReturnDiscount = {
  /** A unique ID that identifies the returned discount only within this order. */
  uid?: string | null;
  /** The discount `uid` from the order that contains the original application of this discount. */
  source_discount_uid?: string | null;
  /** The catalog object ID referencing [CatalogDiscount](entity:CatalogDiscount). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this discount references. */
  catalog_version?: number | null;
  /** The discount's name. */
  name?: string | null;
  /** The type of the discount. If it is created by the API, it is `FIXED_PERCENTAGE` or `FIXED_AMOUNT`.  Discounts that do not reference a catalog object ID must have a type of `FIXED_PERCENTAGE` or `FIXED_AMOUNT`. See [OrderLineItemDiscountType](#type-orderlineitemdiscounttype) for possible values */
  type?: OrderLineItemDiscountType;
  /** The percentage of the tax, as a string representation of a decimal number. A value of `"7.25"` corresponds to a percentage of 7.25%.  `percentage` is not set for amount-based discounts. */
  percentage?: string | null;
  /** The total declared monetary amount of the discount.  `amount_money` is not set for percentage-based discounts. */
  amount_money?: Money;
  /** The amount of discount actually applied to this line item. When an amount-based discount is at the order level, this value is different from `amount_money` because the discount is distributed across the line items. */
  applied_money?: Money;
  /** Indicates the level at which the `OrderReturnDiscount` applies. For `ORDER` scoped discounts, the server generates references in `applied_discounts` on all `OrderReturnLineItem`s. For `LINE_ITEM` scoped discounts, the discount is only applied to `OrderReturnLineItem`s with references in their `applied_discounts` field. See [OrderLineItemDiscountScope](#type-orderlineitemdiscountscope) for possible values */
  scope?: OrderLineItemDiscountScope;
};

/** The line item being returned in an order. */
export type OrderReturnLineItem = {
  /** A unique ID for this return line-item entry. */
  uid?: string | null;
  /** The `uid` of the line item in the original sale order. */
  source_line_item_uid?: string | null;
  /** The name of the line item. */
  name?: string | null;
  /** The quantity returned, formatted as a decimal number. For example, `"3"`.  Line items with a `quantity_unit` can have non-integer quantities. For example, `"1.70000"`. */
  quantity: string;
  /** The unit and precision that this return line item's quantity is measured in. */
  quantity_unit?: OrderQuantityUnit;
  /** The note of the return line item. */
  note?: string | null;
  /** The [CatalogItemVariation](entity:CatalogItemVariation) ID applied to this return line item. */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this line item references. */
  catalog_version?: number | null;
  /** The name of the variation applied to this return line item. */
  variation_name?: string | null;
  /** The type of line item: an itemized return, a non-itemized return (custom amount), or the return of an unactivated gift card sale. See [OrderLineItemItemType](#type-orderlineitemitemtype) for possible values */
  item_type?: OrderLineItemItemType;
  /** The [CatalogModifier](entity:CatalogModifier)s applied to this line item. */
  return_modifiers?: (OrderReturnLineItemModifier)[] | null;
  /** The list of references to `OrderReturnTax` entities applied to the return line item. Each `OrderLineItemAppliedTax` has a `tax_uid` that references the `uid` of a top-level `OrderReturnTax` applied to the return line item. On reads, the applied amount is populated. */
  applied_taxes?: (OrderLineItemAppliedTax)[] | null;
  /** The list of references to `OrderReturnDiscount` entities applied to the return line item. Each `OrderLineItemAppliedDiscount` has a `discount_uid` that references the `uid` of a top-level `OrderReturnDiscount` applied to the return line item. On reads, the applied amount is populated. */
  applied_discounts?: (OrderLineItemAppliedDiscount)[] | null;
  /** The base price for a single unit of the line item. */
  base_price_money?: Money;
  /** The total price of all item variations returned in this line item. The price is calculated as `base_price_money` multiplied by `quantity` and does not include modifiers. */
  variation_total_price_money?: Money;
  /** The gross return amount of money calculated as (item base price + modifiers price) * quantity. */
  gross_return_money?: Money;
  /** The total amount of tax money to return for the line item. */
  total_tax_money?: Money;
  /** The total amount of discount money to return for the line item. */
  total_discount_money?: Money;
  /** The total amount of money to return for this line item. */
  total_money?: Money;
  /** The list of references to `OrderReturnServiceCharge` entities applied to the return line item. Each `OrderLineItemAppliedServiceCharge` has a `service_charge_uid` that references the `uid` of a top-level `OrderReturnServiceCharge` applied to the return line item. On reads, the applied amount is populated. */
  applied_service_charges?: (OrderLineItemAppliedServiceCharge)[] | null;
  /** The total amount of apportioned service charge money to return for the line item. */
  total_service_charge_money?: Money;
};

/** A line item modifier being returned. */
export type OrderReturnLineItemModifier = {
  /** A unique ID that identifies the return modifier only within this order. */
  uid?: string | null;
  /** The modifier `uid` from the order's line item that contains the original sale of this line item modifier. */
  source_modifier_uid?: string | null;
  /** The catalog object ID referencing [CatalogModifier](entity:CatalogModifier). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this line item modifier references. */
  catalog_version?: number | null;
  /** The name of the item modifier. */
  name?: string | null;
  /** The base price for the modifier.  `base_price_money` is required for ad hoc modifiers. If both `catalog_object_id` and `base_price_money` are set, `base_price_money` overrides the predefined [CatalogModifier](entity:CatalogModifier) price. */
  base_price_money?: Money;
  /** The total price of the item modifier for its line item. This is the modifier's `base_price_money` multiplied by the line item's quantity. */
  total_price_money?: Money;
  /** The quantity of the line item modifier. The modifier quantity can be 0 or more. For example, suppose a restaurant offers a cheeseburger on the menu. When a buyer orders this item, the restaurant records the purchase by creating an `Order` object with a line item for a burger. The line item includes a line item modifier: the name is cheese and the quantity is 1. The buyer has the option to order extra cheese (or no cheese). If the buyer chooses the extra cheese option, the modifier quantity increases to 2. If the buyer does not want any cheese, the modifier quantity is set to 0. */
  quantity?: string | null;
};

/** Represents the service charge applied to the original order. */
export type OrderReturnServiceCharge = {
  /** A unique ID that identifies the return service charge only within this order. */
  uid?: string | null;
  /** The service charge `uid` from the order containing the original service charge. `source_service_charge_uid` is `null` for unlinked returns. */
  source_service_charge_uid?: string | null;
  /** The name of the service charge. */
  name?: string | null;
  /** The catalog object ID of the associated [OrderServiceCharge](entity:OrderServiceCharge). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this service charge references. */
  catalog_version?: number | null;
  /** The percentage of the service charge, as a string representation of a decimal number. For example, a value of `"7.25"` corresponds to a percentage of 7.25%.  Either `percentage` or `amount_money` should be set, but not both. */
  percentage?: string | null;
  /** The amount of a non-percentage-based service charge.  Either `percentage` or `amount_money` should be set, but not both. */
  amount_money?: Money;
  /** The amount of money applied to the order by the service charge, including any inclusive tax amounts, as calculated by Square.  - For fixed-amount service charges, `applied_money` is equal to `amount_money`. - For percentage-based service charges, `applied_money` is the money calculated using the percentage. */
  applied_money?: Money;
  /** The total amount of money to collect for the service charge.  __NOTE__: If an inclusive tax is applied to the service charge, `total_money` does not equal `applied_money` plus `total_tax_money` because the inclusive tax amount is already included in both `applied_money` and `total_tax_money`. */
  total_money?: Money;
  /** The total amount of tax money to collect for the service charge. */
  total_tax_money?: Money;
  /** The calculation phase after which to apply the service charge. See [OrderServiceChargeCalculationPhase](#type-orderservicechargecalculationphase) for possible values */
  calculation_phase?: OrderServiceChargeCalculationPhase;
  /** Indicates whether the surcharge can be taxed. Service charges calculated in the `TOTAL_PHASE` cannot be marked as taxable. */
  taxable?: boolean | null;
  /** The list of references to `OrderReturnTax` entities applied to the `OrderReturnServiceCharge`. Each `OrderLineItemAppliedTax` has a `tax_uid` that references the `uid` of a top-level `OrderReturnTax` that is being applied to the `OrderReturnServiceCharge`. On reads, the applied amount is populated. */
  applied_taxes?: (OrderLineItemAppliedTax)[] | null;
  /** Indicates whether the service charge will be treated as a value-holding line item or apportioned toward a line item. See [OrderServiceChargeTreatmentType](#type-orderservicechargetreatmenttype) for possible values */
  treatment_type?: OrderServiceChargeTreatmentType;
  /** Indicates the level at which the apportioned service charge applies. For `ORDER` scoped service charges, Square generates references in `applied_service_charges` on all order line items that do not have them. For `LINE_ITEM` scoped service charges, the service charge only applies to line items with a service charge reference in their `applied_service_charges` field.  This field is immutable. To change the scope of an apportioned service charge, you must delete the apportioned service charge and re-add it as a new apportioned service charge. See [OrderServiceChargeScope](#type-orderservicechargescope) for possible values */
  scope?: OrderServiceChargeScope;
  /** The type of the service charge. See [OrderServiceChargeType](#type-orderservicechargetype) for possible values */
  type?: OrderServiceChargeType;
};

/** Represents a tax being returned that applies to one or more return line items in an order.  Fixed-amount, order-scoped taxes are distributed across all non-zero return line item totals. The amount distributed to each return line item is relative to that item’s contribution to the order subtotal. */
export type OrderReturnTax = {
  /** A unique ID that identifies the returned tax only within this order. */
  uid?: string | null;
  /** The tax `uid` from the order that contains the original tax charge. */
  source_tax_uid?: string | null;
  /** The catalog object ID referencing [CatalogTax](entity:CatalogTax). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this tax references. */
  catalog_version?: number | null;
  /** The tax's name. */
  name?: string | null;
  /** Indicates the calculation method used to apply the tax. See [OrderLineItemTaxType](#type-orderlineitemtaxtype) for possible values */
  type?: OrderLineItemTaxType;
  /** The percentage of the tax, as a string representation of a decimal number. For example, a value of `"7.25"` corresponds to a percentage of 7.25%. */
  percentage?: string | null;
  /** The amount of money applied by the tax in an order. */
  applied_money?: Money;
  /** Indicates the level at which the `OrderReturnTax` applies. For `ORDER` scoped taxes, Square generates references in `applied_taxes` on all `OrderReturnLineItem`s. For `LINE_ITEM` scoped taxes, the tax is only applied to `OrderReturnLineItem`s with references in their `applied_discounts` field. See [OrderLineItemTaxScope](#type-orderlineitemtaxscope) for possible values */
  scope?: OrderLineItemTaxScope;
};

/** A tip being returned. */
export type OrderReturnTip = {
  /** A unique ID that identifies the tip only within this order. */
  uid?: string | null;
  /** The amount of tip being returned -- */
  applied_money?: Money;
  /** The tender `uid` from the order that contains the original application of this tip. */
  source_tender_uid?: string | null;
  /** The tender `id` from the order that contains the original application of this tip. */
  source_tender_id?: string | null;
};

/** Represents a reward that can be applied to an order if the necessary reward tier criteria are met. Rewards are created through the Loyalty API. */
export type OrderReward = {
  /** The identifier of the reward. */
  id: string;
  /** The identifier of the reward tier corresponding to this reward. */
  reward_tier_id: string;
};

/** A rounding adjustment of the money being returned. Commonly used to apply cash rounding when the minimum unit of the account is smaller than the lowest physical denomination of the currency. */
export type OrderRoundingAdjustment = {
  /** A unique ID that identifies the rounding adjustment only within this order. */
  uid?: string | null;
  /** The name of the rounding adjustment from the original sale order. */
  name?: string | null;
  /** The actual rounding adjustment amount. */
  amount_money?: Money;
};

/** Represents a service charge applied to an order. */
export type OrderServiceCharge = {
  /** A unique ID that identifies the service charge only within this order. */
  uid?: string | null;
  /** The name of the service charge. This is unused and null for AUTO_GRATUITY to match the behavior on Bills. */
  name?: string | null;
  /** The catalog object ID referencing the service charge [CatalogObject](entity:CatalogObject). */
  catalog_object_id?: string | null;
  /** The version of the catalog object that this service charge references. */
  catalog_version?: number | null;
  /** The service charge percentage as a string representation of a decimal number. For example, `"7.25"` indicates a service charge of 7.25%.  Exactly 1 of `percentage` or `amount_money` should be set. */
  percentage?: string | null;
  /** The amount of a non-percentage-based service charge.  Exactly one of `percentage` or `amount_money` should be set. */
  amount_money?: Money;
  /** The amount of money applied to the order by the service charge, including any inclusive tax amounts, as calculated by Square.  - For fixed-amount service charges, `applied_money` is equal to `amount_money`. - For percentage-based service charges, `applied_money` is the money calculated using the percentage. */
  applied_money?: Money;
  /** The total amount of money to collect for the service charge.  __Note__: If an inclusive tax is applied to the service charge, `total_money` does not equal `applied_money` plus `total_tax_money` because the inclusive tax amount is already included in both `applied_money` and `total_tax_money`. */
  total_money?: Money;
  /** The total amount of tax money to collect for the service charge. */
  total_tax_money?: Money;
  /** The calculation phase at which to apply the service charge. See [OrderServiceChargeCalculationPhase](#type-orderservicechargecalculationphase) for possible values */
  calculation_phase?: OrderServiceChargeCalculationPhase;
  /** Indicates whether the service charge can be taxed. If set to `true`, order-level taxes automatically apply to the service charge. Note that service charges calculated in the `TOTAL_PHASE` cannot be marked as taxable. */
  taxable?: boolean | null;
  /** The list of references to the taxes applied to this service charge. Each `OrderLineItemAppliedTax` has a `tax_uid` that references the `uid` of a top-level `OrderLineItemTax` that is being applied to this service charge. On reads, the amount applied is populated.  An `OrderLineItemAppliedTax` is automatically created on every taxable service charge for all `ORDER` scoped taxes that are added to the order. `OrderLineItemAppliedTax` records for `LINE_ITEM` scoped taxes must be added in requests for the tax to apply to any taxable service charge. Taxable service charges have the `taxable` field set to `true` and calculated in the `SUBTOTAL_PHASE`.  To change the amount of a tax, modify the referenced top-level tax. */
  applied_taxes?: (OrderLineItemAppliedTax)[] | null;
  /** Application-defined data attached to this service charge. Metadata fields are intended to store descriptive references or associations with an entity in another system or store brief information about the object. Square does not process this field; it only stores and returns it in relevant API calls. Do not use metadata to store any sensitive information (such as personally identifiable information or card details).  Keys written by applications must be 60 characters or less and must be in the character set `[a-zA-Z0-9_-]`. Entries can also include metadata generated by Square. These keys are prefixed with a namespace, separated from the key with a ':' character.  Values have a maximum length of 255 characters.  An application can have up to 10 entries per metadata field.  Entries written by applications are private and can only be read or modified by the same application.  For more information, see [Metadata](https://developer.squareup.com/docs/build-basics/metadata). */
  metadata?: { [key: string]: string | undefined } | null;
  /** The type of the service charge. See [OrderServiceChargeType](#type-orderservicechargetype) for possible values */
  type?: OrderServiceChargeType;
  /** Indicates whether the service charge will be treated as a value-holding line item or apportioned toward a line item. See [OrderServiceChargeTreatmentType](#type-orderservicechargetreatmenttype) for possible values */
  treatment_type?: OrderServiceChargeTreatmentType;
  /** Indicates the level at which the apportioned service charge applies. For `ORDER` scoped service charges, Square generates references in `applied_service_charges` on all order line items that do not have them. For `LINE_ITEM` scoped service charges, the service charge only applies to line items with a service charge reference in their `applied_service_charges` field.  This field is immutable. To change the scope of an apportioned service charge, you must delete the apportioned service charge and re-add it as a new apportioned service charge. See [OrderServiceChargeScope](#type-orderservicechargescope) for possible values */
  scope?: OrderServiceChargeScope;
};

/** Represents a phase in the process of calculating order totals. Service charges are applied after the indicated phase.  [Read more about how order totals are calculated.](https://developer.squareup.com/docs/orders-api/how-it-works#how-totals-are-calculated) */
export type OrderServiceChargeCalculationPhase = "SUBTOTAL_PHASE" | "TOTAL_PHASE" | "APPORTIONED_PERCENTAGE_PHASE" | "APPORTIONED_AMOUNT_PHASE";

/** Indicates whether this is a line-item or order-level apportioned service charge. */
export type OrderServiceChargeScope = "OTHER_SERVICE_CHARGE_SCOPE" | "LINE_ITEM" | "ORDER";

/** Indicates whether the service charge will be treated as a value-holding line item or apportioned toward a line item. */
export type OrderServiceChargeTreatmentType = "LINE_ITEM_TREATMENT" | "APPORTIONED_TREATMENT";

export type OrderServiceChargeType = "AUTO_GRATUITY" | "CUSTOM";

/** Represents the origination details of an order. */
export type OrderSource = {
  /** The name used to identify the place (physical or digital) that an order originates. If unset, the name defaults to the name of the application that created the order. */
  name?: string | null;
};

/** The state of the order. */
export type OrderState = "OPEN" | "COMPLETED" | "CANCELED" | "DRAFT";

/** Defines input parameters in a request to the [PauseSubscription](api-endpoint:Subscriptions-PauseSubscription) endpoint. */
export type PauseSubscriptionRequest = {
  /** The `YYYY-MM-DD`-formatted date when the scheduled `PAUSE` action takes place on the subscription.  When this date is unspecified or falls within the current billing cycle, the subscription is paused on the starting date of the next billing cycle. */
  pause_effective_date?: string | null;
  /** The number of billing cycles the subscription will be paused before it is reactivated.   When this is set, a `RESUME` action is also scheduled to take place on the subscription at  the end of the specified pause cycle duration. In this case, neither `resume_effective_date`  nor `resume_change_timing` may be specified. */
  pause_cycle_duration?: number | null;
  /** The date when the subscription is reactivated by a scheduled `RESUME` action.  This date must be at least one billing cycle ahead of `pause_effective_date`. */
  resume_effective_date?: string | null;
  /** The timing whether the subscription is reactivated immediately or at the end of the billing cycle, relative to  `resume_effective_date`. See [ChangeTiming](#type-changetiming) for possible values */
  resume_change_timing?: ChangeTiming;
  /** The user-provided reason to pause the subscription. */
  pause_reason?: string | null;
};

/** Defines output parameters in a response from the [PauseSubscription](api-endpoint:Subscriptions-PauseSubscription) endpoint. */
export type PauseSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The subscription to be paused by the scheduled `PAUSE` action. */
  subscription?: Subscription;
  /** The list of a `PAUSE` action and a possible `RESUME` action created by the request. */
  actions?: (SubscriptionAction)[];
};

/** Defines the fields that are included in requests to the [PayOrder](api-endpoint:Orders-PayOrder) endpoint. */
export type PayOrderRequest = {
  /** A value you specify that uniquely identifies this request among requests you have sent. If you are unsure whether a particular payment request was completed successfully, you can reattempt it with the same idempotency key without worrying about duplicate payments.  For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency). */
  idempotency_key: string;
  /** The version of the order being paid. If not supplied, the latest version will be paid. */
  order_version?: number | null;
  /** The IDs of the [payments](entity:Payment) to collect. The payment total must match the order total. */
  payment_ids?: (string)[] | null;
};

/** Defines the fields that are included in the response body of a request to the [PayOrder](api-endpoint:Orders-PayOrder) endpoint. */
export type PayOrderResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The paid, updated [order](entity:Order). */
  order?: Order;
};

/** Represents a payment processed by the Square API. */
export type Payment = {
  /** A unique ID for the payment. */
  id?: string;
  /** The timestamp of when the payment was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp of when the payment was last updated, in RFC 3339 format. */
  updated_at?: string;
  /** The amount processed for this payment, not including `tip_money`.  The amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts). */
  amount_money?: Money;
  /** The amount designated as a tip for the seller's staff.    Tips for external vendors such as a 3rd party delivery courier must be recorded using Order.service_charges.  This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts). */
  tip_money?: Money;
  /** The total amount for the payment, including `amount_money` and `tip_money`. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts). */
  total_money?: Money;
  /** The amount the developer is taking as a fee for facilitating the payment on behalf of the seller. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Take Payments and Collect Fees](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees).  The amount cannot be more than 90% of the `total_money` value.  To set this field, `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission is required. For more information, see [Permissions](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees#permissions). */
  app_fee_money?: Money;
  /** Details pertaining to recipients of the application fee. */
  app_fee_allocations?: (unknown)[] | null;
  /** The amount of money approved for this payment. This value may change if Square chooses to obtain reauthorization as part of a call to [UpdatePayment](api-endpoint:Payments-UpdatePayment). */
  approved_money?: Money;
  /** The processing fees and fee adjustments assessed by Square for this payment. */
  processing_fee?: (ProcessingFee)[];
  /** The total amount of the payment refunded to date.   This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). */
  refunded_money?: Money;
  /** Indicates whether the payment is APPROVED, PENDING, COMPLETED, CANCELED, or FAILED. */
  status?: string;
  /** The duration of time after the payment's creation when Square automatically applies the `delay_action` to the payment. This automatic `delay_action` applies only to payments that do not reach a terminal state (COMPLETED, CANCELED, or FAILED) before the `delay_duration` time period.  This field is specified as a time duration, in RFC 3339 format.  Notes: This feature is only supported for card payments.  Default:  - Card-present payments: "PT36H" (36 hours) from the creation time. - Card-not-present payments: "P7D" (7 days) from the creation time. */
  delay_duration?: string;
  /** The action to be applied to the payment when the `delay_duration` has elapsed.  Current values include `CANCEL` and `COMPLETE`. */
  delay_action?: string | null;
  /** The read-only timestamp of when the `delay_action` is automatically applied, in RFC 3339 format.  Note that this field is calculated by summing the payment's `delay_duration` and `created_at` fields. The `created_at` field is generated by Square and might not exactly match the time on your local machine. */
  delayed_until?: string;
  /** The source type for this payment.  Current values include `CARD`, `BANK_ACCOUNT`, `WALLET`, `BUY_NOW_PAY_LATER`, `SQUARE_ACCOUNT`, `CASH` and `EXTERNAL`. For information about these payment source types, see [Take Payments](https://developer.squareup.com/docs/payments-api/take-payments). */
  source_type?: string;
  /** Details about a card payment. These details are only populated if the source_type is `CARD`. */
  card_details?: CardPaymentDetails;
  /** Details about a cash payment. These details are only populated if the source_type is `CASH`. */
  cash_details?: CashPaymentDetails;
  /** Details about a bank account payment. These details are only populated if the source_type is `BANK_ACCOUNT`. */
  bank_account_details?: BankAccountPaymentDetails;
  /** Details specific to electronic money payments. */
  electronic_money_details?: ElectronicMoneyDetails;
  /** Details about an external payment. The details are only populated  if the `source_type` is `EXTERNAL`. */
  external_details?: ExternalPaymentDetails;
  /** Details about an wallet payment. The details are only populated  if the `source_type` is `WALLET`. */
  wallet_details?: DigitalWalletDetails;
  /** Details about a Buy Now Pay Later payment. The details are only populated if the `source_type` is `BUY_NOW_PAY_LATER`. For more information, see  [Afterpay Payments](https://developer.squareup.com/docs/payments-api/take-payments/afterpay-payments). */
  buy_now_pay_later_details?: BuyNowPayLaterDetails;
  /** Details about a Square Account payment. The details are only populated if the `source_type` is `SQUARE_ACCOUNT`. */
  square_account_details?: SquareAccountDetails;
  /** The ID of the location associated with the payment. */
  location_id?: string;
  /** The ID of the order associated with the payment. */
  order_id?: string;
  /** An optional ID that associates the payment with an entity in another system. */
  reference_id?: string;
  /** The ID of the customer associated with the payment. If the ID is  not provided in the `CreatePayment` request that was used to create the `Payment`,  Square may use information in the request  (such as the billing and shipping address, email address, and payment source)  to identify a matching customer profile in the Customer Directory.  If found, the profile ID is used. If a profile is not found, the  API attempts to create an  [instant profile](https://developer.squareup.com/docs/customers-api/what-it-does#instant-profiles).  If the API cannot create an  instant profile (either because the seller has disabled it or the  seller's region prevents creating it), this field remains unset. Note that  this process is asynchronous and it may take some time before a  customer ID is added to the payment. */
  customer_id?: string;
  /** __Deprecated__: Use `Payment.team_member_id` instead.  An optional ID of the employee associated with taking the payment. */
  employee_id?: string;
  /** An optional ID of the [TeamMember](entity:TeamMember) associated with taking the payment. */
  team_member_id?: string | null;
  /** A list of `refund_id`s identifying refunds for the payment. */
  refund_ids?: (string)[];
  /** Provides information about the risk associated with the payment, as determined by Square. This field is present for payments to sellers that have opted in to receive risk evaluations. */
  risk_evaluation?: RiskEvaluation;
  /** An optional ID for a Terminal checkout that is associated with the payment. */
  terminal_checkout_id?: string;
  /** The buyer's email address. */
  buyer_email_address?: string;
  /** The buyer's billing address. */
  billing_address?: Address;
  /** The buyer's shipping address. */
  shipping_address?: Address;
  /** An optional note to include when creating a payment. */
  note?: string;
  /** Additional payment information that gets added to the customer's card statement as part of the statement description.  Note that the `statement_description_identifier` might get truncated on the statement description to fit the required information including the Square identifier (SQ *) and the name of the seller taking the payment. */
  statement_description_identifier?: string;
  /** Actions that can be performed on this payment: - `EDIT_AMOUNT_UP` - The payment amount can be edited up. - `EDIT_AMOUNT_DOWN` - The payment amount can be edited down. - `EDIT_TIP_AMOUNT_UP` - The tip amount can be edited up. - `EDIT_TIP_AMOUNT_DOWN` - The tip amount can be edited down. - `EDIT_DELAY_ACTION` - The delay_action can be edited. */
  capabilities?: (string)[];
  /** The payment's receipt number. The field is missing if a payment is canceled. */
  receipt_number?: string;
  /** The URL for the payment's receipt. The field is only populated for COMPLETED payments. */
  receipt_url?: string;
  /** Details about the device that took the payment. */
  device_details?: DeviceDetails;
  /** Details about the application that took the payment. */
  application_details?: ApplicationDetails;
  buyer_currency_exchange?: unknown;
  /** Whether or not this payment was taken offline. */
  is_offline_payment?: boolean;
  /** Additional information about the payment if it was taken offline. */
  offline_payment_details?: OfflinePaymentDetails;
  /** Used for optimistic concurrency. This opaque token identifies a specific version of the `Payment` object. */
  version_token?: string | null;
};

export type PaymentLink = {
  /** The Square-assigned ID of the payment link. */
  id?: string;
  /** The Square-assigned version number, which is incremented each time an update is committed to the payment link. */
  version: number;
  /** The optional description of the `payment_link` object. It is primarily for use by your application and is not used anywhere. */
  description?: string | null;
  /** The ID of the order associated with the payment link. */
  order_id?: string;
  /** The checkout options configured for the payment link. For more information, see [Optional Checkout Configurations](https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations). */
  checkout_options?: CheckoutOptions;
  /** Describes buyer data to prepopulate on the checkout page. */
  pre_populated_data?: PrePopulatedData;
  /** The shortened URL of the payment link. */
  url?: string;
  /** The long URL of the payment link. */
  long_url?: string;
  /** The timestamp when the payment link was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp when the payment link was last updated, in RFC 3339 format. */
  updated_at?: string;
  /** A note for the payment. After processing the payment, Square adds this note to the resulting `Payment` as well as the post payment confirmation email. */
  payment_note?: string | null;
};

export type PaymentLinkRelatedResources = {
  /** The order associated with the payment link. */
  orders?: (Order)[] | null;
  /** The subscription plan associated with the payment link. */
  subscription_plans?: (CatalogObject)[] | null;
};

/** Represents a refund of a payment made using Square. Contains information about the original payment and the amount of money refunded. */
export type PaymentRefund = {
  /** The unique ID for this refund, generated by Square. */
  id: string;
  /** The refund's status: - `PENDING` - Awaiting approval. - `COMPLETED` - Successfully completed. - `REJECTED` - The refund was rejected. - `FAILED` - An error occurred. */
  status?: string | null;
  /** The location ID associated with the payment this refund is attached to. */
  location_id?: string | null;
  /** Flag indicating whether or not the refund is linked to an existing payment in Square. */
  unlinked?: boolean;
  /** The destination type for this refund.  Current values include `CARD`, `BANK_ACCOUNT`, `WALLET`, `BUY_NOW_PAY_LATER`, `CASH`, `EXTERNAL`, and `SQUARE_ACCOUNT`. */
  destination_type?: string | null;
  /** Contains information about the refund destination. This field is populated only if `destination_id` is defined in the `RefundPayment` request. */
  destination_details?: DestinationDetails;
  /** The amount of money refunded. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). */
  amount_money: Money;
  /** The amount of money the application developer contributed to help cover the refunded amount. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts). */
  app_fee_money?: Money;
  /** Details pertaining to contributors to the refund of the application fee. */
  app_fee_allocations?: (unknown)[];
  /** Processing fees and fee adjustments assessed by Square for this refund. */
  processing_fee?: (ProcessingFee)[] | null;
  /** The ID of the payment associated with this refund. */
  payment_id?: string | null;
  /** The ID of the order associated with the refund. */
  order_id?: string | null;
  /** The reason for the refund. */
  reason?: string | null;
  /** The timestamp of when the refund was created, in RFC 3339 format. */
  created_at?: string;
  /** The timestamp of when the refund was last updated, in RFC 3339 format. */
  updated_at?: string;
  /** An optional ID of the team member associated with taking the payment. */
  team_member_id?: string;
  /** An optional ID for a Terminal refund. */
  terminal_refund_id?: string;
};

/** Represents a phase, which can override subscription phases as defined by plan_id */
export type Phase = {
  /** id of subscription phase */
  uid?: string | null;
  /** index of phase in total subscription plan */
  ordinal?: number | null;
  /** id of order to be used in billing */
  order_template_id?: string | null;
  /** the uid from the plan's phase in catalog */
  plan_phase_uid?: string | null;
};

/** Represents the arguments used to construct a new phase. */
export type PhaseInput = {
  /** index of phase in total subscription plan */
  ordinal: number;
  /** id of order to be used in billing */
  order_template_id?: string | null;
};

/** Describes buyer data to prepopulate in the payment form. For more information, see [Optional Checkout Configurations](https://developer.squareup.com/docs/checkout-api/optional-checkout-configurations). */
export type PrePopulatedData = {
  /** The buyer email to prepopulate in the payment form. */
  buyer_email?: string | null;
  /** The buyer phone number to prepopulate in the payment form. */
  buyer_phone_number?: string | null;
  /** The buyer address to prepopulate in the payment form. */
  buyer_address?: Address;
};

/** Represents the Square processing fee. */
export type ProcessingFee = {
  /** The timestamp of when the fee takes effect, in RFC 3339 format. */
  effective_at?: string | null;
  /** The type of fee assessed or adjusted. The fee type can be `INITIAL` or `ADJUSTMENT`. */
  type?: string | null;
  /** The fee amount, which might be negative, that is assessed or adjusted by Square.  Positive values represent funds being assessed, while negative values represent funds being returned. */
  amount_money?: Money;
};

/** Indicates the Square product used to generate a change. */
export type Product = "SQUARE_POS" | "EXTERNAL_API" | "BILLING" | "APPOINTMENTS" | "INVOICES" | "ONLINE_STORE" | "PAYROLL" | "DASHBOARD" | "ITEM_LIBRARY_IMPORT" | "OTHER";

/** Describes a `PublishInvoice` request. */
export type PublishInvoiceRequest = {
  /** The version of the [invoice](entity:Invoice) to publish. This must match the current version of the invoice; otherwise, the request is rejected. */
  version: number;
  /** A unique string that identifies the `PublishInvoice` request. If you do not  provide `idempotency_key` (or provide an empty string as the value), the endpoint  treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
};

/** Describes a `PublishInvoice` response. */
export type PublishInvoiceResponse = {
  /** The published invoice. */
  invoice?: Invoice;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** Describes an ad hoc item and price to generate a quick pay checkout link. For more information, see [Quick Pay Checkout](https://developer.squareup.com/docs/checkout-api/quick-pay-checkout). */
export type QuickPay = {
  /** The ad hoc item name. In the resulting `Order`, this name appears as the line item name. */
  name: string;
  /** The price of the item. */
  price_money: Money;
  /** The ID of the business location the checkout is associated with. */
  location_id: string;
};

/** The range of a number value between the specified lower and upper bounds. */
export type Range = {
  /** The lower bound of the number range. At least one of `min` or `max` must be specified. If unspecified, the results will have no minimum value. */
  min?: string | null;
  /** The upper bound of the number range. At least one of `min` or `max` must be specified. If unspecified, the results will have no maximum value. */
  max?: string | null;
};

/** Represents a refund processed for a Square transaction. */
export type Refund = {
  /** The refund's unique ID. */
  id: string;
  /** The ID of the refund's associated location. */
  location_id: string;
  /** The ID of the transaction that the refunded tender is part of. */
  transaction_id?: string | null;
  /** The ID of the refunded tender. */
  tender_id?: string | null;
  /** The timestamp for when the refund was created, in RFC 3339 format. */
  created_at?: string;
  /** The reason for the refund being issued. */
  reason: string;
  /** The amount of money refunded to the buyer. */
  amount_money: Money;
  /** The current status of the refund (`PENDING`, `APPROVED`, `REJECTED`, or `FAILED`). See [RefundStatus](#type-refundstatus) for possible values */
  status: RefundStatus;
  /** The amount of Square processing fee money refunded to the *merchant*. */
  processing_fee_money?: Money;
  /** Additional recipients (other than the merchant) receiving a portion of this refund. For example, fees assessed on a refund of a purchase by a third party integration. */
  additional_recipients?: (AdditionalRecipient)[] | null;
};

/** Describes a request to refund a payment using [RefundPayment](api-endpoint:Refunds-RefundPayment). */
export type RefundPaymentRequest = {
  /**  A unique string that identifies this `RefundPayment` request. The key can be any valid string but must be unique for every `RefundPayment` request.  Keys are limited to a max of 45 characters - however, the number of allowed characters might be less than 45, if multi-byte characters are used.  For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency). */
  idempotency_key: string;
  /** The amount of money to refund.  This amount cannot be more than the `total_money` value of the payment minus the total amount of all previously completed refunds for this payment.  This amount must be specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents). For more information, see [Working with Monetary Amounts](https://developer.squareup.com/docs/build-basics/working-with-monetary-amounts).  The currency code must match the currency associated with the business that is charging the card. */
  amount_money: Money;
  /** The amount of money the developer contributes to help cover the refunded amount. This amount is specified in the smallest denomination of the applicable currency (for example, US dollar amounts are specified in cents).  The value cannot be more than the `amount_money`.  You can specify this parameter in a refund request only if the same parameter was also included when taking the payment. This is part of the application fee scenario the API supports. For more information, see [Take Payments and Collect Fees](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees).  To set this field, `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission is required. For more information, see [Permissions](https://developer.squareup.com/docs/payments-api/take-payments-and-collect-fees#permissions). */
  app_fee_money?: Money;
  /** Details pertaining to contributors to the refund of the application fee. The sum of the amounts in the app_fee_allocations must equal the app_fee_money amount, if present. If populated, an allocation must be present for every party that expects to contribute a portion of the refunded application fee, including the application developer. */
  app_fee_allocations?: (unknown)[] | null;
  /** The unique ID of the payment being refunded. Required when unlinked=false, otherwise must not be set. */
  payment_id?: string | null;
  /** The ID indicating where funds will be refunded to. Required for unlinked refunds. For more information, see [Process an Unlinked Refund](https://developer.squareup.com/docs/refunds-api/unlinked-refunds).  For refunds linked to Square payments, `destination_id` is usually omitted; in this case, funds will be returned to the original payment source. The field may be specified in order to request a cross-method refund to a gift card. For more information, see [Cross-method refunds to gift cards](https://developer.squareup.com/docs/payments-api/refund-payments#cross-method-refunds-to-gift-cards). */
  destination_id?: string | null;
  /** Indicates that the refund is not linked to a Square payment. If set to true, `destination_id` and `location_id` must be supplied while `payment_id` must not be provided. */
  unlinked?: boolean | null;
  /** The location ID associated with the unlinked refund. Required for requests specifying `unlinked=true`. Otherwise, if included when `unlinked=false`, will throw an error. */
  location_id?: string | null;
  /** The [Customer](entity:Customer) ID of the customer associated with the refund. This is required if the `destination_id` refers to a card on file created using the Cards API. Only allowed when `unlinked=true`. */
  customer_id?: string | null;
  /** A description of the reason for the refund. */
  reason?: string | null;
  /**  Used for optimistic concurrency. This opaque token identifies the current `Payment` version that the caller expects. If the server has a different version of the Payment, the update fails and a response with a VERSION_MISMATCH error is returned. If the versions match, or the field is not provided, the refund proceeds as normal. */
  payment_version_token?: string | null;
  /** An optional [TeamMember](entity:TeamMember) ID to associate with this refund. */
  team_member_id?: string | null;
  /** Additional details required when recording an unlinked cash refund (`destination_id` is CASH). */
  cash_details?: DestinationDetailsCashRefundDetails;
  /** Additional details required when recording an unlinked external refund (`destination_id` is EXTERNAL). */
  external_details?: DestinationDetailsExternalRefundDetails;
};

/** Defines the response returned by [RefundPayment](api-endpoint:Refunds-RefundPayment).  If there are errors processing the request, the `refund` field might not be present, or it might be present with a status of `FAILED`. */
export type RefundPaymentResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The successfully created `PaymentRefund`. */
  refund?: PaymentRefund;
};

/** Indicates a refund's current status. */
export type RefundStatus = "PENDING" | "APPROVED" | "REJECTED" | "FAILED";

/** Defines the fields that are included in the response body of a request to the [RemoveGroupFromCustomer](api-endpoint:Customers-RemoveGroupFromCustomer) endpoint. */
export type RemoveGroupFromCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Represents an input to a call to [RestoreInventoryAdjustmentReason](api-endpoint:Inventory-RestoreInventoryAdjustmentReason). */
export type RestoreInventoryAdjustmentReasonRequest = {
  /** The identifier of the soft-deleted custom inventory adjustment reason to restore. */
  reason_id: InventoryAdjustmentReasonId;
};

/** Represents an output from a call to [RestoreInventoryAdjustmentReason](api-endpoint:Inventory-RestoreInventoryAdjustmentReason). */
export type RestoreInventoryAdjustmentReasonResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The successfully restored inventory adjustment reason. */
  adjustment_reason?: InventoryAdjustmentReason;
};

/** Defines input parameters in a request to the [ResumeSubscription](api-endpoint:Subscriptions-ResumeSubscription) endpoint. */
export type ResumeSubscriptionRequest = {
  /** The `YYYY-MM-DD`-formatted date when the subscription reactivated. */
  resume_effective_date?: string | null;
  /** The timing to resume a subscription, relative to the specified `resume_effective_date` attribute value. See [ChangeTiming](#type-changetiming) for possible values */
  resume_change_timing?: ChangeTiming;
};

/** Defines output parameters in a response from the  [ResumeSubscription](api-endpoint:Subscriptions-ResumeSubscription) endpoint. */
export type ResumeSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The resumed subscription. */
  subscription?: Subscription;
  /** A list of `RESUME` actions created by the request and scheduled for the subscription. */
  actions?: (SubscriptionAction)[];
};

/** Defines the fields that are included in the response body of a request to the [RetrieveCard](api-endpoint:Cards-RetrieveCard) endpoint.  Note: if there are errors processing the request, the card field will not be present. */
export type RetrieveCardResponse = {
  /** Information on errors encountered during the request. */
  errors?: (Error)[];
  /** The retrieved card. */
  card?: Card;
};

export type RetrieveCatalogObjectResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The `CatalogObject`s returned. */
  object?: CatalogObject;
  /** A list of `CatalogObject`s referenced by the object in the `object` field. */
  related_objects?: (CatalogObject)[];
};

/** Defines the fields that are included in the response body of a request to the [RetrieveCustomerGroup](api-endpoint:CustomerGroups-RetrieveCustomerGroup) endpoint.  Either `errors` or `group` is present in a given response (never both). */
export type RetrieveCustomerGroupResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The retrieved customer group. */
  group?: CustomerGroup;
};

/** Defines the fields that are included in the response body of a request to the `RetrieveCustomer` endpoint.  Either `errors` or `customer` is present in a given response (never both). */
export type RetrieveCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The requested customer. */
  customer?: Customer;
};

/** Defines the fields that are included in the response body for requests to the `RetrieveCustomerSegment` endpoint.  Either `errors` or `segment` is present in a given response (never both). */
export type RetrieveCustomerSegmentResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The retrieved customer segment. */
  segment?: CustomerSegment;
};

/** Represents an input to a call to [RetrieveInventoryAdjustmentReason](api-endpoint:Inventory-RetrieveInventoryAdjustmentReason). */
export type RetrieveInventoryAdjustmentReasonRequest = {
  /** The identifier of the inventory adjustment reason to retrieve. */
  reason_id: InventoryAdjustmentReasonId;
};

/** Represents an output from a call to [RetrieveInventoryAdjustmentReason](api-endpoint:Inventory-RetrieveInventoryAdjustmentReason). */
export type RetrieveInventoryAdjustmentReasonResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The successfully retrieved inventory adjustment reason. Deleted custom reasons can be retrieved by ID and have `is_deleted` set to `true`. */
  adjustment_reason?: InventoryAdjustmentReason;
};

export type RetrieveInventoryAdjustmentResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The requested [InventoryAdjustment](entity:InventoryAdjustment). */
  adjustment?: InventoryAdjustment;
};

export type RetrieveInventoryCountResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The current calculated inventory counts for the requested object and locations. */
  counts?: (InventoryCount)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response.  See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
  cursor?: string;
};

export type RetrieveInventoryPhysicalCountResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The requested [InventoryPhysicalCount](entity:InventoryPhysicalCount). */
  count?: InventoryPhysicalCount;
};

/** Represents a [RetrieveLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-RetrieveLocationCustomAttributeDefinition) response. Either `custom_attribute_definition` or `errors` is present in the response. */
export type RetrieveLocationCustomAttributeDefinitionResponse = {
  /** The retrieved custom attribute definition. */
  custom_attribute_definition?: CustomAttributeDefinition;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** Defines the fields that the [RetrieveLocation](api-endpoint:Locations-RetrieveLocation) endpoint returns in a response. */
export type RetrieveLocationResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The requested location. */
  location?: Location;
};

export type RetrieveLocationSettingsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The location settings. */
  location_settings?: CheckoutLocationSettings;
};

export type RetrieveMerchantSettingsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The merchant settings. */
  merchant_settings?: CheckoutMerchantSettings;
};

export type RetrieveOrderResponse = {
  /** The requested order. */
  order?: Order;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

export type RetrievePaymentLinkResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The payment link that is retrieved. */
  payment_link?: PaymentLink;
};

/** Defines output parameters in a response from the [RetrieveSubscription](api-endpoint:Subscriptions-RetrieveSubscription) endpoint. */
export type RetrieveSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The subscription retrieved. */
  subscription?: Subscription;
};

/** Represents fraud risk information for the associated payment.  When you take a payment through Square's Payments API (using the `CreatePayment` endpoint), Square evaluates it and assigns a risk level to the payment. Sellers can use this information to determine the course of action (for example, provide the goods/services or refund the payment). */
export type RiskEvaluation = {
  /** The timestamp when payment risk was evaluated, in RFC 3339 format. */
  created_at?: string;
  /** The risk level associated with the payment See [RiskEvaluationRiskLevel](#type-riskevaluationrisklevel) for possible values */
  risk_level?: RiskEvaluationRiskLevel;
};

export type RiskEvaluationRiskLevel = "PENDING" | "NORMAL" | "MODERATE" | "HIGH";

/** Defines the request body for the [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems) endpoint. */
export type SearchCatalogItemsRequest = {
  /** The text filter expression to return items or item variations containing specified text in the `name`, `description`, or `abbreviation` attribute value of an item, or in the `name`, `sku`, or `upc` attribute value of an item variation. */
  text_filter?: string;
  /** The category id query expression to return items containing the specified category IDs. */
  category_ids?: (string)[];
  /** The stock-level query expression to return item variations with the specified stock levels. See [SearchCatalogItemsRequestStockLevel](#type-searchcatalogitemsrequeststocklevel) for possible values */
  stock_levels?: (SearchCatalogItemsRequestStockLevel)[];
  /** The enabled-location query expression to return items and item variations having specified enabled locations. */
  enabled_location_ids?: (string)[];
  /** The pagination token, returned in the previous response, used to fetch the next batch of pending results. */
  cursor?: string;
  /** The maximum number of results to return per page. The default value is 100. */
  limit?: number;
  /** The order to sort the results by item names. The default sort order is ascending (`ASC`). See [SortOrder](#type-sortorder) for possible values */
  sort_order?: SortOrder;
  /** The product types query expression to return items or item variations having the specified product types. */
  product_types?: (CatalogItemProductType)[];
  /** The customer-attribute filter to return items or item variations matching the specified custom attribute expressions. A maximum number of 10 custom attribute expressions are supported in a single call to the [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems) endpoint. */
  custom_attribute_filters?: (CustomAttributeFilter)[];
  /** The query filter to return not archived (`ARCHIVED_STATE_NOT_ARCHIVED`), archived (`ARCHIVED_STATE_ARCHIVED`), or either type (`ARCHIVED_STATE_ALL`) of items. */
  archived_state?: ArchivedState;
  /** Options to include related resources in the response. */
  include_options?: IncludeOptions;
};

/** Defines supported stock levels of the item inventory. */
export type SearchCatalogItemsRequestStockLevel = "OUT" | "LOW";

/** Defines the response body returned from the [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems) endpoint. */
export type SearchCatalogItemsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** Returned items matching the specified query expressions. */
  items?: (CatalogObject)[];
  /** Pagination token used in the next request to return more of the search result. */
  cursor?: string;
  /** Ids of returned item variations matching the specified query expression. */
  matched_variation_ids?: (string)[];
  /** Related resources included in the response as requested via include_options */
  included_resources?: IncludedResources;
};

export type SearchCatalogObjectsRequest = {
  /** The pagination cursor returned in the previous response. Leave unset for an initial request. See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
  cursor?: string;
  /** The desired set of object types to appear in the search results.  If this is unspecified, the operation returns objects of all the top level types at the version of the Square API used to make the request. Object types that are nested onto other object types are not included in the defaults.  At the current API version the default object types are: ITEM, CATEGORY, TAX, DISCOUNT, MODIFIER_LIST,  PRICING_RULE, PRODUCT_SET, TIME_PERIOD, MEASUREMENT_UNIT, SUBSCRIPTION_PLAN, ITEM_OPTION, CUSTOM_ATTRIBUTE_DEFINITION, QUICK_AMOUNT_SETTINGS.  Note that if you wish for the query to return objects belonging to nested types (i.e., COMPONENT, IMAGE, ITEM_OPTION_VAL, ITEM_VARIATION, or MODIFIER), you must explicitly include all the types of interest in this field. */
  object_types?: (CatalogObjectType)[];
  /** If `true`, deleted objects will be included in the results. Defaults to `false`. Deleted objects will have their `is_deleted` field set to `true`. If `include_deleted_objects` is `true`, then the `include_category_path_to_root` request parameter must be `false`. Both properties cannot be `true` at the same time. */
  include_deleted_objects?: boolean;
  /** If `true`, the response will include additional objects that are related to the requested objects. Related objects are objects that are referenced by object ID by the objects in the response. This is helpful if the objects are being fetched for immediate display to a user. This process only goes one level deep. Objects referenced by the related objects will not be included. For example:  If the `objects` field of the response contains a CatalogItem, its associated CatalogCategory objects, CatalogTax objects, CatalogImage objects and CatalogModifierLists will be returned in the `related_objects` field of the response. If the `objects` field of the response contains a CatalogItemVariation, its parent CatalogItem will be returned in the `related_objects` field of the response.  Default value: `false` */
  include_related_objects?: boolean;
  /** Return objects modified after this [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates), in RFC 3339 format, e.g., `2016-09-04T23:59:33.123Z`. The timestamp is exclusive - objects with a timestamp equal to `begin_time` will not be included in the response. */
  begin_time?: string;
  /** A query to be used to filter or sort the results. If no query is specified, the entire catalog will be returned. */
  query?: CatalogQuery;
  /** A limit on the number of results to be returned in a single page. The limit is advisory - the implementation may return more or fewer results. If the supplied limit is negative, zero, or is higher than the maximum limit of 1,000, it will be ignored. */
  limit?: number;
  /** Specifies whether or not to include the `path_to_root` list for each returned category instance. The `path_to_root` list consists of `CategoryPathToRootNode` objects and specifies the path that starts with the immediate parent category of the returned category and ends with its root category. If the returned category is a top-level category, the `path_to_root` list is empty and is not returned in the response payload. If `include_category_path_to_root` is `true`, then the `include_deleted_objects` request parameter must be `false`. Both properties cannot be `true` at the same time. */
  include_category_path_to_root?: boolean;
  /** Options to include related resources in the response. */
  include_options?: IncludeOptions;
};

export type SearchCatalogObjectsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response. See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
  cursor?: string;
  /** The CatalogObjects returned. */
  objects?: (CatalogObject)[];
  /** A list of CatalogObjects referenced by the objects in the `objects` field. */
  related_objects?: (CatalogObject)[];
  /** When the associated product catalog was last updated. Will match the value for `end_time` or `cursor` if either field is included in the `SearchCatalog` request. */
  latest_time?: string;
  /** A list of [CatalogObject](entity:CatalogObject)s referenced by the object in the `objects` field and specifically requested. */
  included_resources?: IncludedResources;
};

/** Defines the fields that are included in the request body of a request to the `SearchCustomers` endpoint. */
export type SearchCustomersRequest = {
  /** Include the pagination cursor in subsequent calls to this endpoint to retrieve the next set of results associated with the original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results. If the specified limit is invalid, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 100.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  limit?: number;
  /** The filtering and sorting criteria for the search request. If a query is not specified, Square returns all customer profiles ordered alphabetically by `given_name` and `family_name`. */
  query?: CustomerQuery;
  /** Indicates whether to return the total count of matching customers in the `count` field of the response.  The default value is `false`. */
  count?: boolean;
};

/** Defines the fields that are included in the response body of a request to the `SearchCustomers` endpoint.  Either `errors` or `customers` is present in a given response (never both). */
export type SearchCustomersResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The customer profiles that match the search query. If any search condition is not met, the result is an empty object (`{}`). Only customer profiles with public information (`given_name`, `family_name`, `company_name`, `email_address`, or `phone_number`) are included in the response. */
  customers?: (Customer)[];
  /** A pagination cursor that can be used during subsequent calls to `SearchCustomers` to retrieve the next set of results associated with the original query. Pagination cursors are only present when a request succeeds and additional results are available.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** The total count of customers associated with the Square account that match the search query. Only customer profiles with public information (`given_name`, `family_name`, `company_name`, `email_address`, or `phone_number`) are counted. This field is present only if `count` is set to `true` in the request. */
  count?: number;
};

/** Describes a `SearchInvoices` request. */
export type SearchInvoicesRequest = {
  /** Describes the query criteria for searching invoices. */
  query: InvoiceQuery;
  /** The maximum number of invoices to return (200 is the maximum `limit`).  If not provided, the server uses a default limit of 100 invoices. */
  limit?: number;
  /** A pagination cursor returned by a previous call to this endpoint.  Provide this cursor to retrieve the next set of results for your original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

/** Describes a `SearchInvoices` response. */
export type SearchInvoicesResponse = {
  /** The list of invoices returned by the search. */
  invoices?: (Invoice)[];
  /** When a response is truncated, it includes a cursor that you can use in a  subsequent request to fetch the next set of invoices. If empty, this is the final  response.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

/** A filter based on the order `customer_id` and any tender `customer_id` associated with the order. It does not filter based on the [FulfillmentRecipient](entity:FulfillmentRecipient) `customer_id`. */
export type SearchOrdersCustomerFilter = {
  /** A list of customer IDs to filter by.  Max: 10 customer ids. */
  customer_ids?: (string)[] | null;
};

/** Filter for `Order` objects based on whether their `CREATED_AT`, `CLOSED_AT`, or `UPDATED_AT` timestamps fall within a specified time range. You can specify the time range and which timestamp to filter for. You can filter for only one time range at a time.  For each time range, the start time and end time are inclusive. If the end time is absent, it defaults to the time of the first request for the cursor.  __Important:__ If you use the `DateTimeFilter` in a `SearchOrders` query, you must set the `sort_field` in [OrdersSort](entity:SearchOrdersSort) to the same field you filter for. For example, if you set the `CLOSED_AT` field in `DateTimeFilter`, you must set the `sort_field` in `SearchOrdersSort` to `CLOSED_AT`. Otherwise, `SearchOrders` throws an error. [Learn more about filtering orders by time range.](https://developer.squareup.com/docs/orders-api/manage-orders/search-orders#important-note-about-filtering-orders-by-time-range) */
export type SearchOrdersDateTimeFilter = {
  /** The time range for filtering on the `created_at` timestamp. If you use this value, you must set the `sort_field` in the `OrdersSearchSort` object to `CREATED_AT`. */
  created_at?: TimeRange;
  /** The time range for filtering on the `updated_at` timestamp. If you use this value, you must set the `sort_field` in the `OrdersSearchSort` object to `UPDATED_AT`. */
  updated_at?: TimeRange;
  /** The time range for filtering on the `closed_at` timestamp. If you use this value, you must set the `sort_field` in the `OrdersSearchSort` object to `CLOSED_AT`. */
  closed_at?: TimeRange;
};

/** Filtering criteria to use for a `SearchOrders` request. Multiple filters are ANDed together. */
export type SearchOrdersFilter = {
  /** Filter by [OrderState](entity:OrderState). */
  state_filter?: SearchOrdersStateFilter;
  /** Filter for results within a time range.  __Important:__ If you filter for orders by time range, you must set `SearchOrdersSort` to sort by the same field. [Learn more about filtering orders by time range.](https://developer.squareup.com/docs/orders-api/manage-orders/search-orders#important-note-about-filtering-orders-by-time-range) */
  date_time_filter?: SearchOrdersDateTimeFilter;
  /** Filter by the fulfillment type or state. */
  fulfillment_filter?: SearchOrdersFulfillmentFilter;
  /** Filter by the source of the order. */
  source_filter?: SearchOrdersSourceFilter;
  /** Filter by customers associated with the order. */
  customer_filter?: SearchOrdersCustomerFilter;
};

/** Filter based on [order fulfillment](entity:Fulfillment) information. */
export type SearchOrdersFulfillmentFilter = {
  /** A list of [fulfillment types](entity:FulfillmentType) to filter for. The list returns orders if any of its fulfillments match any of the fulfillment types listed in this field. See [FulfillmentType](#type-fulfillmenttype) for possible values */
  fulfillment_types?: (FulfillmentType)[] | null;
  /** A list of [fulfillment states](entity:FulfillmentState) to filter for. The list returns orders if any of its fulfillments match any of the fulfillment states listed in this field. See [FulfillmentState](#type-fulfillmentstate) for possible values */
  fulfillment_states?: (FulfillmentState)[] | null;
};

/** Contains query criteria for the search. */
export type SearchOrdersQuery = {
  /** Criteria to filter results by. */
  filter?: SearchOrdersFilter;
  /** Criteria to sort results by. */
  sort?: SearchOrdersSort;
};

export type SearchOrdersRequest = {
  /** The location IDs for the orders to query. All locations must belong to the same merchant.  Max: 10 location IDs. */
  location_ids?: (string)[];
  /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for your original query. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** Query conditions used to filter or sort the results. Note that when retrieving additional pages using a cursor, you must use the original query. */
  query?: SearchOrdersQuery;
  /** The maximum number of results to be returned in a single page.  Default: `500` Max: `1000` */
  limit?: number;
  /** A Boolean that controls the format of the search results. If `true`, `SearchOrders` returns [OrderEntry](entity:OrderEntry) objects. If `false`, `SearchOrders` returns complete order objects.  Default: `false`. */
  return_entries?: boolean;
};

/** Either the `order_entries` or `orders` field is set, depending on whether `return_entries` is set on the [SearchOrdersRequest](api-endpoint:Orders-SearchOrders). */
export type SearchOrdersResponse = {
  /** A list of [OrderEntries](entity:OrderEntry) that fit the query conditions. The list is populated only if `return_entries` is set to `true` in the request. */
  order_entries?: (OrderEntry)[];
  /** A list of [Order](entity:Order) objects that match the query conditions. The list is populated only if `return_entries` is set to `false` in the request. */
  orders?: (Order)[];
  /** The pagination cursor to be used in a subsequent request. If unset, this is the final response. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** [Errors](entity:Error) encountered during the search. */
  errors?: (Error)[];
};

/** Sorting criteria for a `SearchOrders` request. Results can only be sorted by a timestamp field. */
export type SearchOrdersSort = {
  /** The field to sort by.  __Important:__ When using a [DateTimeFilter](entity:SearchOrdersFilter), `sort_field` must match the timestamp field that the `DateTimeFilter` uses to filter. For example, if you set your `sort_field` to `CLOSED_AT` and you use a `DateTimeFilter`, your `DateTimeFilter` must filter for orders by their `CLOSED_AT` date. If this field does not match the timestamp field in `DateTimeFilter`, `SearchOrders` returns an error.  Default: `CREATED_AT`. See [SearchOrdersSortField](#type-searchorderssortfield) for possible values */
  sort_field: SearchOrdersSortField;
  /** The chronological order in which results are returned. Defaults to `DESC`. See [SortOrder](#type-sortorder) for possible values */
  sort_order?: SortOrder;
};

/** Specifies which timestamp to use to sort `SearchOrder` results. */
export type SearchOrdersSortField = "CREATED_AT" | "UPDATED_AT" | "CLOSED_AT";

/** A filter based on order `source` information. */
export type SearchOrdersSourceFilter = {
  /** Filters by the [Source](entity:OrderSource) `name`. The filter returns any orders with a `source.name` that matches any of the listed source names.  Max: 10 source names. */
  source_names?: (string)[] | null;
};

/** Filter by the current order `state`. */
export type SearchOrdersStateFilter = {
  /** States to filter for. See [OrderState](#type-orderstate) for possible values */
  states: (OrderState)[];
};

/** Represents a set of query expressions (filters) to narrow the scope of targeted subscriptions returned by  the [SearchSubscriptions](api-endpoint:Subscriptions-SearchSubscriptions) endpoint. */
export type SearchSubscriptionsFilter = {
  /** A filter to select subscriptions based on the subscribing customer IDs. */
  customer_ids?: (string)[] | null;
  /** A filter to select subscriptions based on the location. */
  location_ids?: (string)[] | null;
  /** A filter to select subscriptions based on the source application. */
  source_names?: (string)[] | null;
};

/** Represents a query, consisting of specified query expressions, used to search for subscriptions. */
export type SearchSubscriptionsQuery = {
  /** A list of query expressions. */
  filter?: SearchSubscriptionsFilter;
};

/** Defines input parameters in a request to the  [SearchSubscriptions](api-endpoint:Subscriptions-SearchSubscriptions) endpoint. */
export type SearchSubscriptionsRequest = {
  /** When the total number of resulting subscriptions exceeds the limit of a paged response,  specify the cursor returned from a preceding response here to fetch the next set of results. If the cursor is unset, the response contains the last page of the results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
  /** The upper limit on the number of subscriptions to return in a paged response. */
  limit?: number;
  /** A subscription query consisting of specified filtering conditions.  If this `query` field is unspecified, the `SearchSubscriptions` call will return all subscriptions. */
  query?: SearchSubscriptionsQuery;
  /** An option to include related information in the response.   The supported values are:   - `actions`: to include scheduled actions on the targeted subscriptions. */
  include?: (string)[];
};

/** Defines output parameters in a response from the [SearchSubscriptions](api-endpoint:Subscriptions-SearchSubscriptions) endpoint. */
export type SearchSubscriptionsResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The subscriptions matching the specified query expressions. */
  subscriptions?: (Subscription)[];
  /** When the total number of resulting subscription exceeds the limit of a paged response,  the response includes a cursor for you to use in a subsequent request to fetch the next set of results. If the cursor is unset, the response contains the last page of the results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
  cursor?: string;
};

export type ShippingFee = {
  /** The name for the shipping fee. */
  name?: string | null;
  /** The amount and currency for the shipping fee. */
  charge: Money;
};

/** The order (e.g., chronological or alphabetical) in which results from a request are returned. */
export type SortOrder = "DESC" | "ASC";

/** Represents information about the application used to generate a change. */
export type SourceApplication = {
  /** __Read only__ The [product](entity:Product) type of the application. See [Product](#type-product) for possible values */
  product?: Product;
  /** __Read only__ The Square-assigned ID of the application. This field is used only if the [product](entity:Product) type is `EXTERNAL_API`. */
  application_id?: string | null;
  /** __Read only__ The display name of the application (for example, `"Custom Application"` or `"Square POS 4.74 for Android"`). */
  name?: string | null;
};

/** Additional details about Square Account payments. */
export type SquareAccountDetails = {
  /** Unique identifier for the payment source used for this payment. */
  payment_source_token?: string | null;
  /** Information about errors encountered during the request. */
  errors?: (Error)[] | null;
};

/** Contains the name and abbreviation for standard measurement unit. */
export type StandardUnitDescription = {
  /** Identifies the measurement unit being described. */
  unit?: MeasurementUnit;
  /** UI display name of the measurement unit. For example, 'Pound'. */
  name?: string | null;
  /** UI display abbreviation for the measurement unit. For example, 'lb'. */
  abbreviation?: string | null;
};

/** Group of standard measurement units. */
export type StandardUnitDescriptionGroup = {
  /** List of standard (non-custom) measurement units in this description group. */
  standard_unit_descriptions?: (StandardUnitDescription)[] | null;
  /** IETF language tag. */
  language_code?: string | null;
};

/** Represents a subscription purchased by a customer.  For more information, see [Manage Subscriptions](https://developer.squareup.com/docs/subscriptions-api/manage-subscriptions). */
export type Subscription = {
  /** The Square-assigned ID of the subscription. */
  id?: string;
  /** The ID of the location associated with the subscription. */
  location_id?: string;
  /** The ID of the subscribed-to [subscription plan variation](entity:CatalogSubscriptionPlanVariation). */
  plan_variation_id?: string;
  /** The ID of the subscribing [customer](entity:Customer) profile. */
  customer_id?: string;
  /** The `YYYY-MM-DD`-formatted date (for example, 2013-01-15) to start the subscription. */
  start_date?: string;
  /** The `YYYY-MM-DD`-formatted date (for example, 2013-01-15) to cancel the subscription,  when the subscription status changes to `CANCELED` and the subscription billing stops.  If this field is not set, the subscription ends according its subscription plan.  This field cannot be updated, other than being cleared. */
  canceled_date?: string | null;
  /** The `YYYY-MM-DD`-formatted date up to when the subscriber is invoiced for the subscription.  After the invoice is sent for a given billing period, this date will be the last day of the billing period. For example, suppose for the month of May a subscriber gets an invoice (or charged the card) on May 1. For the monthly billing scenario, this date is then set to May 31. */
  charged_through_date?: string;
  /** The current status of the subscription. See [SubscriptionStatus](#type-subscriptionstatus) for possible values */
  status?: SubscriptionStatus;
  /** The tax amount applied when billing the subscription. The percentage is expressed in decimal form, using a `'.'` as the decimal separator and without a `'%'` sign. For example, a value of `7.5` corresponds to 7.5%. */
  tax_percentage?: string | null;
  /** The IDs of the [invoices](entity:Invoice) created for the subscription, listed in order when the invoices were created (newest invoices appear first). */
  invoice_ids?: (string)[];
  /** A custom price which overrides the cost of a subscription plan variation with `STATIC` pricing. This field does not affect itemized subscriptions with `RELATIVE` pricing. Instead,  you should edit the Subscription's [order template](https://developer.squareup.com/docs/subscriptions-api/manage-subscriptions#phases-and-order-templates). */
  price_override_money?: Money;
  /** The version of the object. When updating an object, the version supplied must match the version in the database, otherwise the write will be rejected as conflicting. */
  version?: number;
  /** The timestamp when the subscription was created, in RFC 3339 format. */
  created_at?: string;
  /** The ID of the [subscriber's](entity:Customer) [card](entity:Card) used to charge for the subscription. */
  card_id?: string | null;
  /** Timezone that will be used in date calculations for the subscription. Defaults to the timezone of the location based on `location_id`. Format: the IANA Timezone Database identifier for the location timezone (for example, `America/Los_Angeles`). */
  timezone?: string;
  /** The origination details of the subscription. */
  source?: SubscriptionSource;
  /** The list of scheduled actions on this subscription. It is set only in the response from   [RetrieveSubscription](api-endpoint:Subscriptions-RetrieveSubscription) with the query parameter of `include=actions` or from  [SearchSubscriptions](api-endpoint:Subscriptions-SearchSubscriptions) with the input parameter  of `include:["actions"]`. */
  actions?: (SubscriptionAction)[] | null;
  /** The day of the month on which the subscription will issue invoices and publish orders. */
  monthly_billing_anchor_date?: number;
  /** array of phases for this subscription */
  phases?: (Phase)[];
  /** The `YYYY-MM-DD`-formatted date when the subscription enters a terminal state. */
  completed_date?: string | null;
};

/** Represents an action as a pending change to a subscription. */
export type SubscriptionAction = {
  /** The ID of an action scoped to a subscription. */
  id?: string;
  /** The type of the action. See [SubscriptionActionType](#type-subscriptionactiontype) for possible values */
  type?: SubscriptionActionType;
  /** The `YYYY-MM-DD`-formatted date when the action occurs on the subscription. */
  effective_date?: string | null;
  /** The new billing anchor day value, for a `CHANGE_BILLING_ANCHOR_DATE` action. */
  monthly_billing_anchor_date?: number | null;
  /** A list of Phases, to pass phase-specific information used in the swap. */
  phases?: (Phase)[] | null;
  /** The target subscription plan variation that a subscription switches to, for a `SWAP_PLAN` action. */
  new_plan_variation_id?: string | null;
};

/** Supported types of an action as a pending change to a subscription. */
export type SubscriptionActionType = "CANCEL" | "PAUSE" | "RESUME" | "SWAP_PLAN" | "CHANGE_BILLING_ANCHOR_DATE" | "COMPLETE";

/** Determines the billing cadence of a [Subscription](entity:Subscription) */
export type SubscriptionCadence = "DAILY" | "WEEKLY" | "EVERY_TWO_WEEKS" | "THIRTY_DAYS" | "SIXTY_DAYS" | "NINETY_DAYS" | "MONTHLY" | "EVERY_TWO_MONTHS" | "QUARTERLY" | "EVERY_FOUR_MONTHS" | "EVERY_SIX_MONTHS" | "ANNUAL" | "EVERY_TWO_YEARS";

/** Describes changes to a subscription and the subscription status. */
export type SubscriptionEvent = {
  /** The ID of the subscription event. */
  id: string;
  /** Type of the subscription event. See [SubscriptionEventSubscriptionEventType](#type-subscriptioneventsubscriptioneventtype) for possible values */
  subscription_event_type: SubscriptionEventSubscriptionEventType;
  /** The `YYYY-MM-DD`-formatted date (for example, 2013-01-15) when the subscription event occurred. */
  effective_date: string;
  /** The day-of-the-month the billing anchor date was changed to, if applicable. */
  monthly_billing_anchor_date?: number;
  /** Additional information about the subscription event. */
  info?: SubscriptionEventInfo;
  /** A list of Phases, to pass phase-specific information used in the swap. */
  phases?: (Phase)[] | null;
  /** The ID of the subscription plan variation associated with the subscription. */
  plan_variation_id: string;
};

/** Provides information about the subscription event. */
export type SubscriptionEventInfo = {
  /** A human-readable explanation for the event. */
  detail?: string | null;
  /** An info code indicating the subscription event that occurred. See [InfoCode](#type-infocode) for possible values */
  code?: SubscriptionEventInfoCode;
};

/** Supported info codes of a subscription event. */
export type SubscriptionEventInfoCode = "LOCATION_NOT_ACTIVE" | "LOCATION_CANNOT_ACCEPT_PAYMENT" | "CUSTOMER_DELETED" | "CUSTOMER_NO_EMAIL" | "CUSTOMER_NO_NAME" | "USER_PROVIDED";

/** Supported types of an event occurred to a subscription. */
export type SubscriptionEventSubscriptionEventType = "START_SUBSCRIPTION" | "PLAN_CHANGE" | "STOP_SUBSCRIPTION" | "DEACTIVATE_SUBSCRIPTION" | "RESUME_SUBSCRIPTION" | "PAUSE_SUBSCRIPTION" | "BILLING_ANCHOR_DATE_CHANGED";

/** Describes a phase in a subscription plan variation. For more information, see [Subscription Plans and Variations](https://developer.squareup.com/docs/subscriptions-api/plans-and-variations). */
export type SubscriptionPhase = {
  /** The Square-assigned ID of the subscription phase. This field cannot be changed after a `SubscriptionPhase` is created. */
  uid?: string | null;
  /** The billing cadence of the phase. For example, weekly or monthly. This field cannot be changed after a `SubscriptionPhase` is created. See [SubscriptionCadence](#type-subscriptioncadence) for possible values */
  cadence: SubscriptionCadence;
  /** The number of `cadence`s the phase lasts. If not set, the phase never ends. Only the last phase can be indefinite. This field cannot be changed after a `SubscriptionPhase` is created. */
  periods?: number | null;
  /** The amount to bill for each `cadence`. Failure to specify this field results in a `MISSING_REQUIRED_PARAMETER` error at runtime. */
  recurring_price_money?: Money;
  /** The position this phase appears in the sequence of phases defined for the plan, indexed from 0. This field cannot be changed after a `SubscriptionPhase` is created. */
  ordinal?: number | null;
  /** The subscription pricing. */
  pricing?: SubscriptionPricing;
};

/** Describes the pricing for the subscription. */
export type SubscriptionPricing = {
  /** RELATIVE or STATIC See [SubscriptionPricingType](#type-subscriptionpricingtype) for possible values */
  type?: SubscriptionPricingType;
  /** The ids of the discount catalog objects */
  discount_ids?: (string)[] | null;
  /** The price of the subscription, if STATIC */
  price_money?: Money;
};

/** Determines the pricing of a [Subscription](entity:Subscription) */
export type SubscriptionPricingType = "STATIC" | "RELATIVE";

/** The origination details of the subscription. */
export type SubscriptionSource = {
  /** The name used to identify the place (physical or digital) that a subscription originates. If unset, the name defaults to the name of the application that created the subscription. */
  name?: string | null;
};

/** Supported subscription statuses. */
export type SubscriptionStatus = "PENDING" | "ACTIVE" | "CANCELED" | "DEACTIVATED" | "PAUSED" | "COMPLETED";

/** Defines input parameters in a call to the [SwapPlan](api-endpoint:Subscriptions-SwapPlan) endpoint. */
export type SwapPlanRequest = {
  /** The ID of the new subscription plan variation.  This field is required. */
  new_plan_variation_id?: string | null;
  /** A list of PhaseInputs, to pass phase-specific information used in the swap. */
  phases?: (PhaseInput)[] | null;
};

/** Defines output parameters in a response of the  [SwapPlan](api-endpoint:Subscriptions-SwapPlan) endpoint. */
export type SwapPlanResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The subscription with the updated subscription plan. */
  subscription?: Subscription;
  /** A list of a `SWAP_PLAN` action created by the request. */
  actions?: (SubscriptionAction)[];
};

/** When to calculate the taxes due on a cart. */
export type TaxCalculationPhase = "TAX_SUBTOTAL_PHASE" | "TAX_TOTAL_PHASE";

/** Identifiers for the location used by various governments for tax purposes. */
export type TaxIds = {
  /** The EU VAT number for this location. For example, `IE3426675K`. If the EU VAT number is present, it is well-formed and has been validated with VIES, the VAT Information Exchange System. */
  eu_vat?: string;
  /** The SIRET (Système d'Identification du Répertoire des Entreprises et de leurs Etablissements) number is a 14-digit code issued by the French INSEE. For example, `39922799000021`. */
  fr_siret?: string;
  /** The French government uses the NAF (Nomenclature des Activités Françaises) to display and track economic statistical data. This is also called the APE (Activite Principale de l’Entreprise) code. For example, `6910Z`. */
  fr_naf?: string;
  /** The NIF (Numero de Identificacion Fiscal) number is a nine-character tax identifier used in Spain. If it is present, it has been validated. For example, `73628495A`. */
  es_nif?: string;
  /** The QII (Qualified Invoice Issuer) number is a 14-character tax identifier used in Japan. For example, `T1234567890123`. */
  jp_qii?: string;
};

/** Whether to the tax amount should be additional to or included in the CatalogItem price. */
export type TaxInclusionType = "ADDITIVE" | "INCLUSIVE";

/** Represents a tender (i.e., a method of payment) used in a Square transaction. */
export type Tender = {
  /** The tender's unique ID. It is the associated payment ID. */
  id?: string;
  /** The ID of the transaction's associated location. */
  location_id?: string | null;
  /** The ID of the tender's associated transaction. */
  transaction_id?: string | null;
  /** The timestamp for when the tender was created, in RFC 3339 format. */
  created_at?: string;
  /** An optional note associated with the tender at the time of payment. */
  note?: string | null;
  /** The total amount of the tender, including `tip_money`. If the tender has a `payment_id`, the `total_money` of the corresponding [Payment](entity:Payment) will be equal to the `amount_money` of the tender. */
  amount_money?: Money;
  /** The tip's amount of the tender. */
  tip_money?: Money;
  /** The amount of any Square processing fees applied to the tender.  This field is not immediately populated when a new transaction is created. It is usually available after about ten seconds. */
  processing_fee_money?: Money;
  /** If the tender is associated with a customer or represents a customer's card on file, this is the ID of the associated customer. */
  customer_id?: string | null;
  /** The type of tender, such as `CARD` or `CASH`. See [TenderType](#type-tendertype) for possible values */
  type: TenderType;
  /** The details of the card tender.  This value is present only if the value of `type` is `CARD`. */
  card_details?: TenderCardDetails;
  /** The details of the cash tender.  This value is present only if the value of `type` is `CASH`. */
  cash_details?: TenderCashDetails;
  /** The details of the bank account tender.  This value is present only if the value of `type` is `BANK_ACCOUNT`. */
  bank_account_details?: TenderBankAccountDetails;
  /** The details of a Buy Now Pay Later tender.  This value is present only if the value of `type` is `BUY_NOW_PAY_LATER`. */
  buy_now_pay_later_details?: TenderBuyNowPayLaterDetails;
  /** The details of a Square Account tender.  This value is present only if the value of `type` is `SQUARE_ACCOUNT`. */
  square_account_details?: TenderSquareAccountDetails;
  /** Additional recipients (other than the merchant) receiving a portion of this tender. For example, fees assessed on the purchase by a third party integration. */
  additional_recipients?: (AdditionalRecipient)[] | null;
  /** The ID of the [Payment](entity:Payment) that corresponds to this tender. This value is only present for payments created with the v2 Payments API. */
  payment_id?: string | null;
};

/** Represents the details of a tender with `type` `BANK_ACCOUNT`.  See [BankAccountPaymentDetails](entity:BankAccountPaymentDetails) for more exposed details of a bank account payment. */
export type TenderBankAccountDetails = {
  /** The bank account payment's current state.  See [TenderBankAccountPaymentDetailsStatus](entity:TenderBankAccountDetailsStatus) for possible values. See [TenderBankAccountDetailsStatus](#type-tenderbankaccountdetailsstatus) for possible values */
  status?: TenderBankAccountDetailsStatus;
};

/** Indicates the bank account payment's current status. */
export type TenderBankAccountDetailsStatus = "PENDING" | "COMPLETED" | "FAILED";

/** Represents the details of a tender with `type` `BUY_NOW_PAY_LATER`. */
export type TenderBuyNowPayLaterDetails = {
  /** The Buy Now Pay Later brand. See [Brand](#type-brand) for possible values */
  buy_now_pay_later_brand?: TenderBuyNowPayLaterDetailsBrand;
  /** The buy now pay later payment's current state (such as `AUTHORIZED` or `CAPTURED`). See [TenderBuyNowPayLaterDetailsStatus](entity:TenderBuyNowPayLaterDetailsStatus) for possible values. See [Status](#type-status) for possible values */
  status?: TenderBuyNowPayLaterDetailsStatus;
};

export type TenderBuyNowPayLaterDetailsBrand = "OTHER_BRAND" | "AFTERPAY";

export type TenderBuyNowPayLaterDetailsStatus = "AUTHORIZED" | "CAPTURED" | "VOIDED" | "FAILED";

/** Represents additional details of a tender with `type` `CARD` or `SQUARE_GIFT_CARD` */
export type TenderCardDetails = {
  /** The credit card payment's current state (such as `AUTHORIZED` or `CAPTURED`). See [TenderCardDetailsStatus](entity:TenderCardDetailsStatus) for possible values. See [TenderCardDetailsStatus](#type-tendercarddetailsstatus) for possible values */
  status?: TenderCardDetailsStatus;
  /** The credit card's non-confidential details. */
  card?: Card;
  /** The method used to enter the card's details for the transaction. See [TenderCardDetailsEntryMethod](#type-tendercarddetailsentrymethod) for possible values */
  entry_method?: TenderCardDetailsEntryMethod;
};

/** Indicates the method used to enter the card's details. */
export type TenderCardDetailsEntryMethod = "SWIPED" | "KEYED" | "EMV" | "ON_FILE" | "CONTACTLESS";

/** Indicates the card transaction's current status. */
export type TenderCardDetailsStatus = "AUTHORIZED" | "CAPTURED" | "VOIDED" | "FAILED";

/** Represents the details of a tender with `type` `CASH`. */
export type TenderCashDetails = {
  /** The total amount of cash provided by the buyer, before change is given. */
  buyer_tendered_money?: Money;
  /** The amount of change returned to the buyer. */
  change_back_money?: Money;
};

/** Represents the details of a tender with `type` `SQUARE_ACCOUNT`. */
export type TenderSquareAccountDetails = {
  /** The Square Account payment's current state (such as `AUTHORIZED` or `CAPTURED`). See [TenderSquareAccountDetailsStatus](entity:TenderSquareAccountDetailsStatus) for possible values. See [Status](#type-status) for possible values */
  status?: TenderSquareAccountDetailsStatus;
};

export type TenderSquareAccountDetailsStatus = "AUTHORIZED" | "CAPTURED" | "VOIDED" | "FAILED";

/** Indicates a tender's type. */
export type TenderType = "CARD" | "CASH" | "THIRD_PARTY_CARD" | "SQUARE_GIFT_CARD" | "NO_SALE" | "BANK_ACCOUNT" | "WALLET" | "BUY_NOW_PAY_LATER" | "SQUARE_ACCOUNT" | "OTHER";

/** Represents a generic time range. The start and end values are represented in RFC 3339 format. Time ranges are customized to be inclusive or exclusive based on the needs of a particular endpoint. Refer to the relevant endpoint-specific documentation to determine how time ranges are handled. */
export type TimeRange = {
  /** A datetime value in RFC 3339 format indicating when the time range starts. */
  start_at?: string | null;
  /** A datetime value in RFC 3339 format indicating when the time range ends. */
  end_at?: string | null;
};

export type UpdateCatalogImageRequest = {
  /** A unique string that identifies this UpdateCatalogImage request. Keys can be any valid string but must be unique for every UpdateCatalogImage request.  See [Idempotency keys](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
  idempotency_key: string;
};

export type UpdateCatalogImageResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The newly updated `CatalogImage` including a Square-generated URL for the encapsulated image file. */
  image?: CatalogObject;
};

/** Defines the body parameters that can be included in a request to the [UpdateCustomerGroup](api-endpoint:CustomerGroups-UpdateCustomerGroup) endpoint. */
export type UpdateCustomerGroupRequest = {
  /** The `CustomerGroup` object including all the updates you want to make. */
  group: CustomerGroup;
};

/** Defines the fields that are included in the response body of a request to the [UpdateCustomerGroup](api-endpoint:CustomerGroups-UpdateCustomerGroup) endpoint.  Either `errors` or `group` is present in a given response (never both). */
export type UpdateCustomerGroupResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The successfully updated customer group. */
  group?: CustomerGroup;
};

/** Defines the body parameters that can be included in a request to the `UpdateCustomer` endpoint. */
export type UpdateCustomerRequest = {
  /** The given name (that is, the first name) associated with the customer profile.  The maximum length for this value is 300 characters. */
  given_name?: string | null;
  /** The family name (that is, the last name) associated with the customer profile.  The maximum length for this value is 300 characters. */
  family_name?: string | null;
  /** A business name associated with the customer profile.  The maximum length for this value is 500 characters. */
  company_name?: string | null;
  /** A nickname for the customer profile.  The maximum length for this value is 100 characters. */
  nickname?: string | null;
  /** The email address associated with the customer profile.  The maximum length for this value is 254 characters. */
  email_address?: string | null;
  /** The physical address associated with the customer profile. Only new or changed fields are required in the request.  For maximum length constraints, see [Customer addresses](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#address). The `first_name` and `last_name` fields are ignored if they are present in the request. */
  address?: Address;
  /** The phone number associated with the customer profile. The phone number must be valid and can contain 9–16 digits, with an optional `+` prefix and country code. For more information, see [Customer phone numbers](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#phone-number). */
  phone_number?: string | null;
  /** An optional second ID used to associate the customer profile with an entity in another system.  The maximum length for this value is 100 characters. */
  reference_id?: string | null;
  /** A custom note associated with the customer profile. */
  note?: string | null;
  /** The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format. For example, specify `1998-09-21` for September 21, 1998, or `09-21` for September 21. Birthdays are returned in `YYYY-MM-DD` format, where `YYYY` is the specified birth year or `0000` if a birth year is not specified. */
  birthday?: string | null;
  /** The current version of the customer profile.  As a best practice, you should include this field to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control. For more information, see [Update a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#update-a-customer-profile). */
  version?: number;
  /** The tax ID associated with the customer profile. This field is available only for customers of sellers in EU countries or the United Kingdom. For more information, see [Customer tax IDs](https://developer.squareup.com/docs/customers-api/what-it-does#customer-tax-ids). */
  tax_ids?: CustomerTaxIds;
};

/** Defines the fields that are included in the response body of a request to the [UpdateCustomer](api-endpoint:Customers-UpdateCustomer) or [BulkUpdateCustomers](api-endpoint:Customers-BulkUpdateCustomers) endpoint.  Either `errors` or `customer` is present in a given response (never both). */
export type UpdateCustomerResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The updated customer. */
  customer?: Customer;
};

/** Represents an input to a call to [UpdateInventoryAdjustmentReason](api-endpoint:Inventory-UpdateInventoryAdjustmentReason). */
export type UpdateInventoryAdjustmentReasonRequest = {
  /** The identifier of the custom inventory adjustment reason to update. */
  reason_id: InventoryAdjustmentReasonId;
  /** The requested custom inventory adjustment reason update. Only the `name` field can be updated. Deleted custom reasons cannot be updated. To restore a deleted custom reason, call [RestoreInventoryAdjustmentReason](api-endpoint:Inventory-RestoreInventoryAdjustmentReason). */
  adjustment_reason: InventoryAdjustmentReason;
};

/** Represents an output from a call to [UpdateInventoryAdjustmentReason](api-endpoint:Inventory-UpdateInventoryAdjustmentReason). */
export type UpdateInventoryAdjustmentReasonResponse = {
  /** Errors encountered when the request fails. */
  errors?: (Error)[];
  /** The successfully updated inventory adjustment reason. */
  adjustment_reason?: InventoryAdjustmentReason;
};

export type UpdateInventoryAdjustmentRequest = {
  /** A client-supplied, universally unique identifier (UUID) for the request.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) in the [Build Basics](https://developer.squareup.com/docs/buildbasics) section for more information. */
  idempotency_key: string;
  /** Represents the updates being written to a past/existing inventory adjustment. This works using sparse updates, meaning that any fields omitted from the inputted InventoryAdjustment will retain their values.  Only updates to the quantity, cost_money, vendor_id, and reason_id fields of an InventoryAdjustment can be made here. Note that the quantity field must be provided, but it can be identical to the current quantity if there are no desired quantity changes. cost_money and vendor_id can only be written to adjustments that add stock to the system (from_state of NONE or UNLINKED_RETURN) and to untracked sale adjustments. reason_id can be changed to any reason that is valid for the adjustment's state transition. The reason of a system-generated adjustment (for example, SALE or RECOUNT) cannot be changed. Adjustments generated by Square from other records cannot be updated. This includes inferred adjustments created by physical counts, transfer-like cross-location adjustments, and component adjustments. Adjustments linked to purchase orders cannot be updated. Adjustments linked to sales can only have cost_money and vendor_id updated, and only for untracked sales. Restock adjustments linked to an itemized return can have their quantity updated, up to the quantity remaining on the return. Adjustments older than one year cannot be updated. */
  adjustment: InventoryAdjustment;
};

export type UpdateInventoryAdjustmentResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The newly updated adjustment. */
  adjustment?: InventoryAdjustment;
};

/** Describes a `UpdateInvoice` request. */
export type UpdateInvoiceRequest = {
  /** The invoice fields to add, change, or clear. Fields can be cleared using null values or the `remove` field (for individual payment requests or reminders). The current invoice `version` is also required. For more information, including requirements, limitations, and more examples, see [Update an Invoice](https://developer.squareup.com/docs/invoices-api/update-invoices). */
  invoice: Invoice;
  /** A unique string that identifies the `UpdateInvoice` request. If you do not provide `idempotency_key` (or provide an empty string as the value), the endpoint treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
  /** The list of fields to clear. Although this field is currently supported, we recommend using null values or the `remove` field when possible. For examples, see [Update an Invoice](https://developer.squareup.com/docs/invoices-api/update-invoices). */
  fields_to_clear?: (string)[] | null;
};

/** Describes a `UpdateInvoice` response. */
export type UpdateInvoiceResponse = {
  /** The updated invoice. */
  invoice?: Invoice;
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
};

export type UpdateItemModifierListsRequest = {
  /** The IDs of the catalog items associated with the CatalogModifierList objects being updated. */
  item_ids: (string)[];
  /** The IDs of the CatalogModifierList objects to enable for the CatalogItem. At least one of `modifier_lists_to_enable` or `modifier_lists_to_disable` must be specified. */
  modifier_lists_to_enable?: (string)[] | null;
  /** The IDs of the CatalogModifierList objects to disable for the CatalogItem. At least one of `modifier_lists_to_enable` or `modifier_lists_to_disable` must be specified. */
  modifier_lists_to_disable?: (string)[] | null;
};

export type UpdateItemModifierListsResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The database [timestamp](https://developer.squareup.com/docs/build-basics/common-data-types/working-with-dates) of this update in RFC 3339 format, e.g., `2016-09-04T23:59:33.123Z`. */
  updated_at?: string;
};

export type UpdateItemTaxesRequest = {
  /** IDs for the CatalogItems associated with the CatalogTax objects being updated. No more than 1,000 IDs may be provided. */
  item_ids: (string)[];
  /** IDs of the CatalogTax objects to enable. At least one of `taxes_to_enable` or `taxes_to_disable` must be specified. */
  taxes_to_enable?: (string)[] | null;
  /** IDs of the CatalogTax objects to disable. At least one of `taxes_to_enable` or `taxes_to_disable` must be specified. */
  taxes_to_disable?: (string)[] | null;
};

export type UpdateItemTaxesResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The database [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates) of this update in RFC 3339 format, e.g., `2016-09-04T23:59:33.123Z`. */
  updated_at?: string;
};

/** Represents an [UpdateLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-UpdateLocationCustomAttributeDefinition) request. */
export type UpdateLocationCustomAttributeDefinitionRequest = {
  /** The custom attribute definition that contains the fields to update. This endpoint supports sparse updates, so only new or changed fields need to be included in the request. Only the following fields can be updated: - `name` - `description` - `visibility` - `schema` for a `Selection` data type. Only changes to the named options or the maximum number of allowed selections are supported.  For more information, see [Update a location custom attribute definition](https://developer.squareup.com/docs/location-custom-attributes-api/custom-attribute-definitions#update-custom-attribute-definition). To enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control, specify the current version of the custom attribute definition.  If this is not important for your application, `version` can be set to -1. */
  custom_attribute_definition: CustomAttributeDefinition;
  /** A unique identifier for this request, used to ensure idempotency. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
};

/** Represents an [UpdateLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-UpdateLocationCustomAttributeDefinition) response. Either `custom_attribute_definition` or `errors` is present in the response. */
export type UpdateLocationCustomAttributeDefinitionResponse = {
  /** The updated custom attribute definition. */
  custom_attribute_definition?: CustomAttributeDefinition;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

/** The request object for the [UpdateLocation](api-endpoint:Locations-UpdateLocation) endpoint. */
export type UpdateLocationRequest = {
  /** The `Location` object with only the fields to update. */
  location?: Location;
};

/** The response object returned by the [UpdateLocation](api-endpoint:Locations-UpdateLocation) endpoint. */
export type UpdateLocationResponse = {
  /** Information about errors encountered during the request. */
  errors?: (Error)[];
  /** The updated `Location` object. */
  location?: Location;
};

export type UpdateLocationSettingsRequest = {
  /** Describe your updates using the `location_settings` object. Make sure it contains only the fields that have changed. */
  location_settings: CheckoutLocationSettings;
};

export type UpdateLocationSettingsResponse = {
  /** Any errors that occurred when updating the location settings. */
  errors?: (Error)[];
  /** The updated location settings. */
  location_settings?: CheckoutLocationSettings;
};

export type UpdateMerchantSettingsRequest = {
  /** Describe your updates using the `merchant_settings` object. Make sure it contains only the fields that have changed. */
  merchant_settings: CheckoutMerchantSettings;
};

export type UpdateMerchantSettingsResponse = {
  /** Any errors that occurred when updating the merchant settings. */
  errors?: (Error)[];
  /** The updated merchant settings. */
  merchant_settings?: CheckoutMerchantSettings;
};

/** Defines the fields that are included in requests to the [UpdateOrder](api-endpoint:Orders-UpdateOrder) endpoint. */
export type UpdateOrderRequest = {
  /** The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#sparse-order-objects) containing only the fields to update and the version to which the update is being applied. */
  order?: Order;
  /** The [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#identifying-fields-to-delete) fields to clear. For example, `line_items[uid].note`. For more information, see [Deleting fields](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#deleting-fields). */
  fields_to_clear?: (string)[] | null;
  /** A value you specify that uniquely identifies this update request.  If you are unsure whether a particular update was applied to an order successfully, you can reattempt it with the same idempotency key without worrying about creating duplicate updates to the order. The latest order version is returned.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key?: string | null;
};

/** Defines the fields that are included in the response body of a request to the [UpdateOrder](api-endpoint:Orders-UpdateOrder) endpoint. */
export type UpdateOrderResponse = {
  /** The updated order. */
  order?: Order;
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
};

export type UpdatePaymentLinkRequest = {
  /** The `payment_link` object describing the updates to apply. For more information, see [Update a payment link](https://developer.squareup.com/docs/checkout-api/manage-checkout#update-a-payment-link). */
  payment_link: PaymentLink;
};

export type UpdatePaymentLinkResponse = {
  /** Any errors that occurred when updating the payment link. */
  errors?: (Error)[];
  /** The updated payment link. */
  payment_link?: PaymentLink;
};

/** Describes a request to update a payment using [UpdatePayment](api-endpoint:Payments-UpdatePayment). */
export type UpdatePaymentRequest = {
  /** The updated `Payment` object. */
  payment?: Payment;
  /** A unique string that identifies this `UpdatePayment` request. Keys can be any valid string but must be unique for every `UpdatePayment` request.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
  idempotency_key: string;
};

/** Defines the response returned by [UpdatePayment](api-endpoint:Payments-UpdatePayment). */
export type UpdatePaymentResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The updated payment. */
  payment?: Payment;
};

/** Defines input parameters in a request to the  [UpdateSubscription](api-endpoint:Subscriptions-UpdateSubscription) endpoint. */
export type UpdateSubscriptionRequest = {
  /** The subscription object containing the current version, and fields to update. Unset fields will be left at their current server values, and JSON `null` values will be treated as a request to clear the relevant data. */
  subscription?: Subscription;
};

/** Defines output parameters in a response from the [UpdateSubscription](api-endpoint:Subscriptions-UpdateSubscription) endpoint. */
export type UpdateSubscriptionResponse = {
  /** Errors encountered during the request. */
  errors?: (Error)[];
  /** The updated subscription. */
  subscription?: Subscription;
};

export type UpsertCatalogObjectRequest = {
  /** A value you specify that uniquely identifies this request among all your requests. A common way to create a valid idempotency key is to use a Universally unique identifier (UUID).  If you're unsure whether a particular request was successful, you can reattempt it with the same idempotency key without worrying about creating duplicate objects.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
  idempotency_key: string;
  /** A CatalogObject to be created or updated.  - For updates, the object must be active (the `is_deleted` field is not `true`). - For creates, the object ID must start with `#`. The provided ID is replaced with a server-generated ID. */
  object: CatalogObject;
};

export type UpsertCatalogObjectResponse = {
  /** Any errors that occurred during the request. */
  errors?: (Error)[];
  /** The successfully created or updated CatalogObject. */
  catalog_object?: CatalogObject;
  /** The mapping between client and server IDs for this upsert. */
  id_mappings?: (CatalogIdMapping)[];
};

/** Enumeration of visibility-filter values used to set the ability to view custom attributes or custom attribute definitions. */
export type VisibilityFilter = "ALL" | "READ" | "READ_WRITE";
