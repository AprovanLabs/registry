import type { AddGroupToCustomerResponse, Address, ArchivedState, BatchChangeInventoryResponse, BatchDeleteCatalogObjectsResponse, BatchRetrieveCatalogObjectsResponse, BatchRetrieveInventoryChangesResponse, BatchRetrieveInventoryChangesSort, BatchRetrieveInventoryCountsResponse, BatchRetrieveOrdersResponse, BatchUpsertCatalogObjectsResponse, BulkCreateCustomerData, BulkCreateCustomersResponse, BulkDeleteCustomersResponse, BulkDeleteLocationCustomAttributesRequestLocationCustomAttributeDeleteRequest, BulkDeleteLocationCustomAttributesResponse, BulkRetrieveCustomersResponse, BulkSwapPlanResponse, BulkUpdateCustomerData, BulkUpdateCustomersResponse, BulkUpsertLocationCustomAttributesRequestLocationCustomAttributeUpsertRequest, BulkUpsertLocationCustomAttributesResponse, CalculateOrderResponse, CancelInvoiceResponse, CancelPaymentByIdempotencyKeyResponse, CancelPaymentResponse, CancelSubscriptionResponse, Card, CashPaymentDetails, CatalogInfoResponse, CatalogItemProductType, CatalogObject, CatalogObjectBatch, CatalogObjectType, CatalogQuery, ChangeBillingAnchorDateResponse, ChangeTiming, CheckoutLocationSettings, CheckoutMerchantSettings, CheckoutOptions, CloneOrderResponse, CompletePaymentResponse, CreateCardResponse, CreateCatalogImageRequest, CreateCatalogImageResponse, CreateCustomerGroupResponse, CreateCustomerResponse, CreateInventoryAdjustmentReasonResponse, CreateInvoiceAttachmentRequest, CreateInvoiceAttachmentResponse, CreateInvoiceResponse, CreateLocationCustomAttributeDefinitionResponse, CreateLocationResponse, CreateOrderResponse, CreatePaymentLinkResponse, CreatePaymentResponse, CreateSubscriptionResponse, CustomAttributeDefinition, CustomAttributeFilter, CustomerDetails, CustomerGroup, CustomerQuery, CustomerSortField, CustomerTaxIds, DeleteCatalogObjectResponse, DeleteCustomerGroupResponse, DeleteCustomerResponse, DeleteInventoryAdjustmentReasonResponse, DeleteInvoiceAttachmentResponse, DeleteInvoiceResponse, DeleteLocationCustomAttributeDefinitionResponse, DeletePaymentLinkResponse, DeleteSubscriptionActionResponse, DestinationDetailsCashRefundDetails, DestinationDetailsExternalRefundDetails, DisableCardResponse, ExternalPaymentDetails, GetInvoiceResponse, GetPaymentRefundResponse, GetPaymentResponse, IncludeOptions, InventoryAdjustment, InventoryAdjustmentReason, InventoryAdjustmentReasonId, InventoryChange, InventoryChangeType, InventoryState, Invoice, InvoiceQuery, ListCardsResponse, ListCatalogResponse, ListCustomerGroupsResponse, ListCustomerSegmentsResponse, ListCustomersResponse, ListInventoryAdjustmentReasonsResponse, ListInvoicesResponse, ListLocationCustomAttributeDefinitionsResponse, ListLocationsResponse, ListPaymentLinksResponse, ListPaymentRefundsRequestSortField, ListPaymentRefundsResponse, ListPaymentsRequestSortField, ListPaymentsResponse, ListSubscriptionEventsResponse, Location, Money, OfflinePaymentDetails, Order, OrderReward, PauseSubscriptionResponse, PayOrderResponse, Payment, PaymentLink, Phase, PhaseInput, PrePopulatedData, PublishInvoiceResponse, QuickPay, RefundPaymentResponse, RemoveGroupFromCustomerResponse, RestoreInventoryAdjustmentReasonResponse, ResumeSubscriptionResponse, RetrieveCardResponse, RetrieveCatalogObjectResponse, RetrieveCustomerGroupResponse, RetrieveCustomerResponse, RetrieveCustomerSegmentResponse, RetrieveInventoryAdjustmentReasonResponse, RetrieveInventoryAdjustmentResponse, RetrieveInventoryCountResponse, RetrieveInventoryPhysicalCountResponse, RetrieveLocationCustomAttributeDefinitionResponse, RetrieveLocationResponse, RetrieveLocationSettingsResponse, RetrieveMerchantSettingsResponse, RetrieveOrderResponse, RetrievePaymentLinkResponse, RetrieveSubscriptionResponse, SearchCatalogItemsRequestStockLevel, SearchCatalogItemsResponse, SearchCatalogObjectsResponse, SearchCustomersResponse, SearchInvoicesResponse, SearchOrdersQuery, SearchOrdersResponse, SearchSubscriptionsQuery, SearchSubscriptionsResponse, SortOrder, Subscription, SubscriptionSource, SwapPlanResponse, UpdateCatalogImageRequest, UpdateCatalogImageResponse, UpdateCustomerGroupResponse, UpdateCustomerResponse, UpdateInventoryAdjustmentReasonResponse, UpdateInventoryAdjustmentResponse, UpdateInvoiceResponse, UpdateItemModifierListsResponse, UpdateItemTaxesResponse, UpdateLocationCustomAttributeDefinitionResponse, UpdateLocationResponse, UpdateLocationSettingsResponse, UpdateMerchantSettingsResponse, UpdateOrderResponse, UpdatePaymentLinkResponse, UpdatePaymentResponse, UpdateSubscriptionResponse, UpsertCatalogObjectResponse, VisibilityFilter } from "./schemas.js";

export type SquareClient = {
  /**
   * Retrieves a list of cards owned by the account making the request. A max of 25 cards will be returned.
   */
  listCards: (input: {
    /** A pagination cursor returned by a previous call to this endpoint. Provide this to retrieve the next set of results for your original query.  See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
    cursor?: string;
    /** Limit results to cards associated with the customer supplied. By default, all cards owned by the merchant are returned. */
    customer_id?: string;
    /** Includes disabled cards. By default, all enabled cards owned by the merchant are returned. */
    include_disabled?: boolean;
    /** Limit results to cards associated with the reference_id supplied. */
    reference_id?: string;
    sort_order?: SortOrder;
  }) => Promise<ListCardsResponse>;

  /**
   * Adds a card on file to an existing merchant.
   */
  createCard: (input: {
    /** A unique string that identifies this CreateCard request. Keys can be any valid string and must be unique for every request.  Max: 45 characters  See [Idempotency keys](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
    idempotency_key: string;
    /** The ID of the source which represents the card information to be stored. This can be a card nonce or a payment id. */
    source_id: string;
    /** An identifying token generated by [Payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer). Verification tokens encapsulate customer device information and 3-D Secure challenge results to indicate that Square has verified the buyer identity.  See the [SCA Overview](https://developer.squareup.com/docs/sca-overview). */
    verification_token?: string;
    /** Payment details associated with the card to be stored. */
    card: Card;
  }) => Promise<CreateCardResponse>;

  /**
   * Retrieves details for a specific Card.
   */
  retrieveCard: (input: {
    /** Unique ID for the desired Card. */
    card_id: string;
  }) => Promise<RetrieveCardResponse>;

  /**
   * Disables the card, preventing any further updates or charges. Disabling an already disabled card is allowed but has no effect.
   */
  disableCard: (input: {
    /** Unique ID for the desired Card. */
    card_id: string;
  }) => Promise<DisableCardResponse>;

  /**
   * Deletes a set of [CatalogItem](entity:CatalogItem)s based on the provided list of target IDs and returns a set of successfully deleted IDs in the response. Deletion is a cascading event such that all children of the targeted object are also deleted. For example, deleting a CatalogItem will also delete all of its [CatalogItemVariation](entity:CatalogItemVariation) children.  `BatchDeleteCatalogObjects` succeeds even if only a portion of the targeted IDs can be deleted. The response will only include IDs that were actually deleted.  To ensure consistency, only one delete request is processed at a time per seller account. While one (batch or non-batch) delete request is being processed, other (batched and non-batched) delete requests are rejected with the `429` error code.
   */
  batchDeleteCatalogObjects: (input: {
    /** The IDs of the CatalogObjects to be deleted. When an object is deleted, other objects in the graph that depend on that object will be deleted as well (for example, deleting a CatalogItem will delete its CatalogItemVariation. */
    object_ids: (string)[];
  }) => Promise<BatchDeleteCatalogObjectsResponse>;

  /**
   * Returns a set of objects based on the provided ID. Each [CatalogItem](entity:CatalogItem) returned in the set includes all of its child information including: all of its [CatalogItemVariation](entity:CatalogItemVariation) objects, references to its [CatalogModifierList](entity:CatalogModifierList) objects, and the ids of any [CatalogTax](entity:CatalogTax) objects that apply to it.
   */
  batchRetrieveCatalogObjects: (input: {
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
  }) => Promise<BatchRetrieveCatalogObjectsResponse>;

  /**
   * Creates or updates up to 10,000 target objects based on the provided list of objects. The target objects are grouped into batches and each batch is inserted/updated in an all-or-nothing manner. If an object within a batch is malformed in some way, or violates a database constraint, the entire batch containing that item will be disregarded. However, other batches in the same request may still succeed. Each batch may contain up to 1,000 objects, and batches will be processed in order as long as the total object count for the request (items, variations, modifier lists, discounts, and taxes) is no more than 10,000.  This endpoint uses full-replacement semantics. The client must send the complete object, and any field absent from the request is interpreted as an intentional clear. This logic applies to nested objects as well. For example, omitting inlined children like variations will delete them.  To ensure consistency, only one update request is processed at a time per seller account. While one (batch or non-batch) update request is being processed, other (batched and non-batched) update requests are rejected with the `429` error code. Prefer batching related changes into a single call rather than issuing many small writes, since each write acquires the lock separately and parallel writes to the same seller will contend with each other, producing `429` errors.
   */
  batchUpsertCatalogObjects: (input: {
    /** A value you specify that uniquely identifies this request among all your requests. A common way to create a valid idempotency key is to use a Universally unique identifier (UUID).  If you're unsure whether a particular request was successful, you can reattempt it with the same idempotency key without worrying about creating duplicate objects.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
    idempotency_key: string;
    /** A batch of CatalogObjects to be inserted/updated atomically. The objects within a batch will be inserted in an all-or-nothing fashion, i.e., if an error occurs attempting to insert or update an object within a batch, the entire batch will be rejected. However, an error in one batch will not affect other batches within the same request.  For each object, its `updated_at` field is ignored and replaced with a current [timestamp](https://developer.squareup.com/docs/build-basics/working-with-dates), and its `is_deleted` field must not be set to `true`.  To modify an existing object, supply its ID. To create a new object, use an ID starting with `#`. These IDs may be used to create relationships between an object and attributes of other objects that reference it. For example, you can create a CatalogItem with ID `#ABC` and a CatalogItemVariation with its `item_id` attribute set to `#ABC` in order to associate the CatalogItemVariation with its parent CatalogItem.  Any `#`-prefixed IDs are valid only within a single atomic batch, and will be replaced by server-generated IDs.  Each batch may contain up to 1,000 objects. The total number of objects across all batches for a single request may not exceed 10,000. If either of these limits is violated, an error will be returned and no objects will be inserted or updated. */
    batches: (CatalogObjectBatch)[];
  }) => Promise<BatchUpsertCatalogObjectsResponse>;

  /**
   * Uploads an image file to be represented by a [CatalogImage](entity:CatalogImage) object that can be linked to an existing [CatalogObject](entity:CatalogObject) instance. The resulting `CatalogImage` is unattached to any `CatalogObject` if the `object_id` is not specified.  This `CreateCatalogImage` endpoint accepts HTTP multipart/form-data requests with a JSON part and an image file part in JPEG, PJPEG, PNG, or GIF format. The maximum file size is 15MB.
   */
  createCatalogImage: (input: {
    request?: CreateCatalogImageRequest;
    image_file?: string;
  }) => Promise<CreateCatalogImageResponse>;

  /**
   * Uploads a new image file to replace the existing one in the specified [CatalogImage](entity:CatalogImage) object.  This `UpdateCatalogImage` endpoint accepts HTTP multipart/form-data requests with a JSON part and an image file part in JPEG, PJPEG, PNG, or GIF format. The maximum file size is 15MB.
   */
  updateCatalogImage: (input: {
    request?: UpdateCatalogImageRequest;
    image_file?: string;
    /** The ID of the `CatalogImage` object to update the encapsulated image file. */
    image_id: string;
  }) => Promise<UpdateCatalogImageResponse>;

  /**
   * Retrieves information about the Square Catalog API, such as batch size limits that can be used by the `BatchUpsertCatalogObjects` endpoint.
   */
  catalogInfo: () => Promise<CatalogInfoResponse>;

  /**
   * Returns a list of all [CatalogObject](entity:CatalogObject)s of the specified types in the catalog.  The `types` parameter is specified as a comma-separated list of the [CatalogObjectType](entity:CatalogObjectType) values, for example, "`ITEM`, `ITEM_VARIATION`, `MODIFIER`, `MODIFIER_LIST`, `CATEGORY`, `DISCOUNT`, `TAX`, `IMAGE`". Always specify `types` explicitly. When upgrading to a newer API version, omitting `types` may cause new object types to appear in results that were not returned under the previous version.  __Important:__ ListCatalog does not return deleted catalog items. To retrieve deleted catalog items, use [SearchCatalogObjects](api-endpoint:Catalog-SearchCatalogObjects) and set the `include_deleted_objects` attribute value to `true`.
   */
  listCatalog: (input: {
    /** The pagination cursor returned in the previous response. Leave unset for an initial request. The page size is currently set to be 100. See [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information. */
    cursor?: string;
    /** An optional case-insensitive, comma-separated list of object types to retrieve.  The valid values are defined in the [CatalogObjectType](entity:CatalogObjectType) enum, for example, `ITEM`, `ITEM_VARIATION`, `CATEGORY`, `DISCOUNT`, `TAX`, `MODIFIER`, `MODIFIER_LIST`, `IMAGE`, etc.  If this is unspecified, the operation returns objects of all the top level types at the version of the Square API used to make the request. Object types that are nested onto other object types are not included in the defaults.  At the current API version the default object types are: ITEM, CATEGORY, TAX, DISCOUNT, MODIFIER_LIST,  PRICING_RULE, PRODUCT_SET, TIME_PERIOD, MEASUREMENT_UNIT, SUBSCRIPTION_PLAN, ITEM_OPTION, CUSTOM_ATTRIBUTE_DEFINITION, QUICK_AMOUNT_SETTINGS. */
    types?: string;
    /** The specific version of the catalog objects to be included in the response. This allows you to retrieve historical versions of objects. The specified version value is matched against the [CatalogObject](entity:CatalogObject)s' `version` attribute.  If not included, results will be from the current version of the catalog. */
    catalog_version?: number;
  }) => Promise<ListCatalogResponse>;

  /**
   * Creates a new or updates the specified [CatalogObject](entity:CatalogObject).  This endpoint uses full-replacement semantics. The client must send the complete object, and any field absent from the request is interpreted as an intentional clear. This logic applies to nested objects as well. For example, omitting inlined children like variations will delete them.  To ensure consistency, only one update request is processed at a time per seller account. While one (batch or non-batch) update request is being processed, other (batched and non-batched) update requests are rejected with the `429` error code.
   */
  upsertCatalogObject: (input: {
    /** A value you specify that uniquely identifies this request among all your requests. A common way to create a valid idempotency key is to use a Universally unique identifier (UUID).  If you're unsure whether a particular request was successful, you can reattempt it with the same idempotency key without worrying about creating duplicate objects.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) for more information. */
    idempotency_key: string;
    /** A CatalogObject to be created or updated.  - For updates, the object must be active (the `is_deleted` field is not `true`). - For creates, the object ID must start with `#`. The provided ID is replaced with a server-generated ID. */
    object: CatalogObject;
  }) => Promise<UpsertCatalogObjectResponse>;

  /**
   * Returns a single [CatalogItem](entity:CatalogItem) as a [CatalogObject](entity:CatalogObject) based on the provided ID. The returned object includes all of the relevant [CatalogItem](entity:CatalogItem) information including: [CatalogItemVariation](entity:CatalogItemVariation) children, references to its [CatalogModifierList](entity:CatalogModifierList) objects, and the ids of any [CatalogTax](entity:CatalogTax) objects that apply to it.
   */
  retrieveCatalogObject: (input: {
    /** The object ID of any type of catalog objects to be retrieved. */
    object_id: string;
    /** If `true`, the response will include additional objects that are related to the requested objects. Related objects are defined as any objects referenced by ID by the results in the `objects` field of the response. These objects are put in the `related_objects` field. Setting this to `true` is helpful when the objects are needed for immediate display to a user. This process only goes one level deep. Objects referenced by the related objects will not be included. For example,  if the `objects` field of the response contains a CatalogItem, its associated CatalogCategory objects, CatalogTax objects, CatalogImage objects and CatalogModifierLists will be returned in the `related_objects` field of the response. If the `objects` field of the response contains a CatalogItemVariation, its parent CatalogItem will be returned in the `related_objects` field of the response.  Default value: `false` */
    include_related_objects?: boolean;
    /** Requests objects as of a specific version of the catalog. This allows you to retrieve historical versions of objects. The value to retrieve a specific version of an object can be found in the version field of [CatalogObject](entity:CatalogObject)s. If not included, results will be from the current version of the catalog. */
    catalog_version?: number;
    /** Specifies whether or not to include the `path_to_root` list for each returned category instance. The `path_to_root` list consists of `CategoryPathToRootNode` objects and specifies the path that starts with the immediate parent category of the returned category and ends with its root category. If the returned category is a top-level category, the `path_to_root` list is empty and is not returned in the response payload. */
    include_category_path_to_root?: boolean;
  }) => Promise<RetrieveCatalogObjectResponse>;

  /**
   * Deletes a single [CatalogObject](entity:CatalogObject) based on the provided ID and returns the set of successfully deleted IDs in the response. Deletion is a cascading event such that all children of the targeted object are also deleted. For example, deleting a [CatalogItem](entity:CatalogItem) will also delete all of its [CatalogItemVariation](entity:CatalogItemVariation) children.  To ensure consistency, only one delete request is processed at a time per seller account. While one (batch or non-batch) delete request is being processed, other (batched and non-batched) delete requests are rejected with the `429` error code.
   */
  deleteCatalogObject: (input: {
    /** The ID of the catalog object to be deleted. When an object is deleted, other objects in the graph that depend on that object will be deleted as well (for example, deleting a catalog item will delete its catalog item variations). */
    object_id: string;
  }) => Promise<DeleteCatalogObjectResponse>;

  /**
   * Searches for [CatalogObject](entity:CatalogObject) of any type by matching supported search attribute values, excluding custom attribute values on items or item variations, against one or more of the specified query filters.  This (`SearchCatalogObjects`) endpoint differs from the [SearchCatalogItems](api-endpoint:Catalog-SearchCatalogItems) endpoint in the following aspects:  - `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects. - `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not. - `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does. - The both endpoints have different call conventions, including the query filter formats.  The `object_types` parameter is specified as a list of [CatalogObjectType](entity:CatalogObjectType) values. Always specify `object_types` explicitly. When upgrading to a newer API version, omitting `object_types` may cause new object types to appear in results that were not returned under the previous version.
   */
  searchCatalogObjects: (input: {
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
  }) => Promise<SearchCatalogObjectsResponse>;

  /**
   * Searches for catalog items or item variations by matching supported search attribute values, including custom attribute values, against one or more of the specified query filters.  This (`SearchCatalogItems`) endpoint differs from the [SearchCatalogObjects](api-endpoint:Catalog-SearchCatalogObjects) endpoint in the following aspects:  - `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects. - `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not. - `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does. - The both endpoints use different call conventions, including the query filter formats.
   */
  searchCatalogItems: (input: {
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
  }) => Promise<SearchCatalogItemsResponse>;

  /**
   * Updates the [CatalogModifierList](entity:CatalogModifierList) objects that apply to the targeted [CatalogItem](entity:CatalogItem) without having to perform an upsert on the entire item.
   */
  updateItemModifierLists: (input: {
    /** The IDs of the catalog items associated with the CatalogModifierList objects being updated. */
    item_ids: (string)[];
    /** The IDs of the CatalogModifierList objects to enable for the CatalogItem. At least one of `modifier_lists_to_enable` or `modifier_lists_to_disable` must be specified. */
    modifier_lists_to_enable?: (string)[] | null;
    /** The IDs of the CatalogModifierList objects to disable for the CatalogItem. At least one of `modifier_lists_to_enable` or `modifier_lists_to_disable` must be specified. */
    modifier_lists_to_disable?: (string)[] | null;
  }) => Promise<UpdateItemModifierListsResponse>;

  /**
   * Updates the [CatalogTax](entity:CatalogTax) objects that apply to the targeted [CatalogItem](entity:CatalogItem) without having to perform an upsert on the entire item.
   */
  updateItemTaxes: (input: {
    /** IDs for the CatalogItems associated with the CatalogTax objects being updated. No more than 1,000 IDs may be provided. */
    item_ids: (string)[];
    /** IDs of the CatalogTax objects to enable. At least one of `taxes_to_enable` or `taxes_to_disable` must be specified. */
    taxes_to_enable?: (string)[] | null;
    /** IDs of the CatalogTax objects to disable. At least one of `taxes_to_enable` or `taxes_to_disable` must be specified. */
    taxes_to_disable?: (string)[] | null;
  }) => Promise<UpdateItemTaxesResponse>;

  /**
   * Lists customer profiles associated with a Square account.  Under normal operating conditions, newly created or updated customer profiles become available for the listing operation in well under 30 seconds. Occasionally, propagation of the new or updated profiles can take closer to one minute or longer, especially during network incidents and outages.
   */
  listCustomers: (input: {
    /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for your original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results. If the specified limit is less than 1 or greater than 100, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 100.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    limit?: number;
    sort_field?: CustomerSortField;
    sort_order?: SortOrder;
    /** Indicates whether to return the total count of customers in the `count` field of the response.  The default value is `false`. */
    count?: boolean;
  }) => Promise<ListCustomersResponse>;

  /**
   * Creates a new customer for a business.  You must provide at least one of the following values in your request to this endpoint:  - `given_name` - `family_name` - `company_name` - `email_address` - `phone_number`
   */
  createCustomer: (input: {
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
  }) => Promise<CreateCustomerResponse>;

  /**
   * Creates multiple [customer profiles](entity:Customer) for a business.  This endpoint takes a map of individual create requests and returns a map of responses.  You must provide at least one of the following values in each create request:  - `given_name` - `family_name` - `company_name` - `email_address` - `phone_number`
   */
  bulkCreateCustomers: (input: {
    /** A map of 1 to 100 individual create requests, represented by `idempotency key: { customer data }` key-value pairs.  Each key is an [idempotency key](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) that uniquely identifies the create request. Each value contains the customer data used to create the customer profile. */
    customers: { [key: string]: BulkCreateCustomerData | undefined };
  }) => Promise<BulkCreateCustomersResponse>;

  /**
   * Deletes multiple customer profiles.  The endpoint takes a list of customer IDs and returns a map of responses.
   */
  bulkDeleteCustomers: (input: {
    /** The IDs of the [customer profiles](entity:Customer) to delete. */
    customer_ids: (string)[];
  }) => Promise<BulkDeleteCustomersResponse>;

  /**
   * Retrieves multiple customer profiles.  This endpoint takes a list of customer IDs and returns a map of responses.
   */
  bulkRetrieveCustomers: (input: {
    /** The IDs of the [customer profiles](entity:Customer) to retrieve. */
    customer_ids: (string)[];
  }) => Promise<BulkRetrieveCustomersResponse>;

  /**
   * Updates multiple customer profiles.  This endpoint takes a map of individual update requests and returns a map of responses.
   */
  bulkUpdateCustomers: (input: {
    /** A map of 1 to 100 individual update requests, represented by `customer ID: { customer data }` key-value pairs.  Each key is the ID of the [customer profile](entity:Customer) to update. To update a customer profile that was created by merging existing profiles, provide the ID of the newly created profile.  Each value contains the updated customer data. Only new or changed fields are required. To add or update a field, specify the new value. To remove a field, specify `null`. */
    customers: { [key: string]: BulkUpdateCustomerData | undefined };
  }) => Promise<BulkUpdateCustomersResponse>;

  /**
   * Retrieves the list of customer groups of a business.
   */
  listCustomerGroups: (input: {
    /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for your original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results. If the limit is less than 1 or greater than 50, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 50.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    limit?: number;
  }) => Promise<ListCustomerGroupsResponse>;

  /**
   * Creates a new customer group for a business.  The request must include the `name` value of the group.
   */
  createCustomerGroup: (input: {
    /** The idempotency key for the request. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string;
    /** The customer group to create. */
    group: CustomerGroup;
  }) => Promise<CreateCustomerGroupResponse>;

  /**
   * Retrieves a specific customer group as identified by the `group_id` value.
   */
  retrieveCustomerGroup: (input: {
    /** The ID of the customer group to retrieve. */
    group_id: string;
  }) => Promise<RetrieveCustomerGroupResponse>;

  /**
   * Updates a customer group as identified by the `group_id` value.
   */
  updateCustomerGroup: (input: {
    /** The `CustomerGroup` object including all the updates you want to make. */
    group: CustomerGroup;
    /** The ID of the customer group to update. */
    group_id: string;
  }) => Promise<UpdateCustomerGroupResponse>;

  /**
   * Deletes a customer group as identified by the `group_id` value.
   */
  deleteCustomerGroup: (input: {
    /** The ID of the customer group to delete. */
    group_id: string;
  }) => Promise<DeleteCustomerGroupResponse>;

  /**
   * Searches the customer profiles associated with a Square account using one or more supported query filters.  Calling `SearchCustomers` without any explicit query filter returns all customer profiles ordered alphabetically based on `given_name` and `family_name`.  Under normal operating conditions, newly created or updated customer profiles become available for the search operation in well under 30 seconds. Occasionally, propagation of the new or updated profiles can take closer to one minute or longer, especially during network incidents and outages.
   */
  searchCustomers: (input: {
    /** Include the pagination cursor in subsequent calls to this endpoint to retrieve the next set of results associated with the original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results. If the specified limit is invalid, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 100.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    limit?: number;
    /** The filtering and sorting criteria for the search request. If a query is not specified, Square returns all customer profiles ordered alphabetically by `given_name` and `family_name`. */
    query?: CustomerQuery;
    /** Indicates whether to return the total count of matching customers in the `count` field of the response.  The default value is `false`. */
    count?: boolean;
  }) => Promise<SearchCustomersResponse>;

  /**
   * Retrieves the list of customer segments of a business.
   */
  listCustomerSegments: (input: {
    /** A pagination cursor returned by previous calls to `ListCustomerSegments`. This cursor is used to retrieve the next set of query results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results. If the specified limit is less than 1 or greater than 50, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 50.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    limit?: number;
  }) => Promise<ListCustomerSegmentsResponse>;

  /**
   * Retrieves a specific customer segment as identified by the `segment_id` value.
   */
  retrieveCustomerSegment: (input: {
    /** The Square-issued ID of the customer segment. */
    segment_id: string;
  }) => Promise<RetrieveCustomerSegmentResponse>;

  /**
   * Returns details for a single customer.
   */
  retrieveCustomer: (input: {
    /** The ID of the customer to retrieve. */
    customer_id: string;
  }) => Promise<RetrieveCustomerResponse>;

  /**
   * Updates a customer profile. This endpoint supports sparse updates, so only new or changed fields are required in the request. To add or update a field, specify the new value. To remove a field, specify `null`.  To update a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.
   */
  updateCustomer: (input: {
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
    /** The ID of the customer to update. */
    customer_id: string;
  }) => Promise<UpdateCustomerResponse>;

  /**
   * Deletes a customer profile from a business.  To delete a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.
   */
  deleteCustomer: (input: {
    /** The ID of the customer to delete. */
    customer_id: string;
    /** The current version of the customer profile.  As a best practice, you should include this parameter to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control.  For more information, see [Delete a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#delete-customer-profile). */
    version?: number;
  }) => Promise<DeleteCustomerResponse>;

  /**
   * Adds a group membership to a customer.  The customer is identified by the `customer_id` value and the customer group is identified by the `group_id` value.
   */
  addGroupToCustomer: (input: {
    /** The ID of the customer to add to a group. */
    customer_id: string;
    /** The ID of the customer group to add the customer to. */
    group_id: string;
  }) => Promise<AddGroupToCustomerResponse>;

  /**
   * Removes a group membership from a customer.  The customer is identified by the `customer_id` value and the customer group is identified by the `group_id` value.
   */
  removeGroupFromCustomer: (input: {
    /** The ID of the customer to remove from the group. */
    customer_id: string;
    /** The ID of the customer group to remove the customer from. */
    group_id: string;
  }) => Promise<RemoveGroupFromCustomerResponse>;

  /**
   * Returns the standard and custom inventory adjustment reasons available to the seller.
   */
  listInventoryAdjustmentReasons: (input: {
    /** Indicates whether the response should include deleted custom inventory adjustment reasons. The default value is `false`. */
    include_deleted?: boolean;
    /** Indicates whether the response should include Square-generated system inventory adjustment reason codes that cannot be used to write adjustments from the Connect API, such as `SALE`, `RECOUNT`, `TRANSFER`, `IN_TRANSIT`, and `CANCELED_SALE`. The default value is `false`. */
    include_system_codes?: boolean;
  }) => Promise<ListInventoryAdjustmentReasonsResponse>;

  /**
   * Creates a custom inventory adjustment reason.
   */
  createInventoryAdjustmentReason: (input: {
    /** A client-supplied, universally unique identifier to make this [CreateInventoryAdjustmentReason](api-endpoint:Inventory-CreateInventoryAdjustmentReason) request idempotent. */
    idempotency_key: string;
    /** The custom inventory adjustment reason to create. Only custom adjustment reasons can be created. */
    adjustment_reason: InventoryAdjustmentReason;
  }) => Promise<CreateInventoryAdjustmentReasonResponse>;

  /**
   * Soft deletes a custom inventory adjustment reason.
   */
  deleteInventoryAdjustmentReason: (input: {
    /** The identifier of the custom inventory adjustment reason to soft delete. */
    reason_id: InventoryAdjustmentReasonId;
  }) => Promise<DeleteInventoryAdjustmentReasonResponse>;

  /**
   * Restores a soft-deleted custom inventory adjustment reason.
   */
  restoreInventoryAdjustmentReason: (input: {
    /** The identifier of the soft-deleted custom inventory adjustment reason to restore. */
    reason_id: InventoryAdjustmentReasonId;
  }) => Promise<RestoreInventoryAdjustmentReasonResponse>;

  /**
   * Returns the inventory adjustment reason identified by the provided `reason_id`. Deleted custom reasons can be retrieved by ID.
   */
  retrieveInventoryAdjustmentReason: (input: {
    /** The identifier of the inventory adjustment reason to retrieve. */
    reason_id: InventoryAdjustmentReasonId;
  }) => Promise<RetrieveInventoryAdjustmentReasonResponse>;

  /**
   * Updates a custom inventory adjustment reason.
   */
  updateInventoryAdjustmentReason: (input: {
    /** The identifier of the custom inventory adjustment reason to update. */
    reason_id: InventoryAdjustmentReasonId;
    /** The requested custom inventory adjustment reason update. Only the `name` field can be updated. Deleted custom reasons cannot be updated. To restore a deleted custom reason, call [RestoreInventoryAdjustmentReason](api-endpoint:Inventory-RestoreInventoryAdjustmentReason). */
    adjustment_reason: InventoryAdjustmentReason;
  }) => Promise<UpdateInventoryAdjustmentReasonResponse>;

  /**
   * Applies an update to the provided adjustment.  On success: returns the newly updated adjustment. On failure: returns a list of related errors.
   */
  updateInventoryAdjustment: (input: {
    /** A client-supplied, universally unique identifier (UUID) for the request.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) in the [Build Basics](https://developer.squareup.com/docs/buildbasics) section for more information. */
    idempotency_key: string;
    /** Represents the updates being written to a past/existing inventory adjustment. This works using sparse updates, meaning that any fields omitted from the inputted InventoryAdjustment will retain their values.  Only updates to the quantity, cost_money, vendor_id, and reason_id fields of an InventoryAdjustment can be made here. Note that the quantity field must be provided, but it can be identical to the current quantity if there are no desired quantity changes. cost_money and vendor_id can only be written to adjustments that add stock to the system (from_state of NONE or UNLINKED_RETURN) and to untracked sale adjustments. reason_id can be changed to any reason that is valid for the adjustment's state transition. The reason of a system-generated adjustment (for example, SALE or RECOUNT) cannot be changed. Adjustments generated by Square from other records cannot be updated. This includes inferred adjustments created by physical counts, transfer-like cross-location adjustments, and component adjustments. Adjustments linked to purchase orders cannot be updated. Adjustments linked to sales can only have cost_money and vendor_id updated, and only for untracked sales. Restock adjustments linked to an itemized return can have their quantity updated, up to the quantity remaining on the return. Adjustments older than one year cannot be updated. */
    adjustment: InventoryAdjustment;
  }) => Promise<UpdateInventoryAdjustmentResponse>;

  /**
   * Returns the [InventoryAdjustment](entity:InventoryAdjustment) object with the provided `adjustment_id`.
   */
  retrieveInventoryAdjustment: (input: {
    /** ID of the [InventoryAdjustment](entity:InventoryAdjustment) to retrieve. */
    adjustment_id: string;
  }) => Promise<RetrieveInventoryAdjustmentResponse>;

  /**
   * Applies adjustments and counts to the provided item quantities.  On success: returns the current calculated counts for all objects referenced in the request. On failure: returns a list of related errors.
   */
  batchChangeInventory: (input: {
    /** A client-supplied, universally unique identifier (UUID) for the request.  See [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency) in the [API Development 101](https://developer.squareup.com/docs/buildbasics) section for more information. */
    idempotency_key: string;
    /** The set of physical counts and inventory adjustments to be made. Changes are applied based on the client-supplied timestamp and may be sent out of order. */
    changes?: (InventoryChange)[] | null;
    /** Indicates whether the current physical count should be ignored if the quantity is unchanged since the last physical count. Default: `true`. */
    ignore_unchanged_counts?: boolean | null;
  }) => Promise<BatchChangeInventoryResponse>;

  /**
   * Returns historical physical counts and adjustments based on the provided filter criteria.  Results are paginated and sorted in ascending order according their `occurred_at` timestamp (oldest first).  BatchRetrieveInventoryChanges is a catch-all query endpoint for queries that cannot be handled by other, simpler endpoints.
   */
  batchRetrieveInventoryChanges: (input: {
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
  }) => Promise<BatchRetrieveInventoryChangesResponse>;

  /**
   * Returns current counts for the provided [CatalogObject](entity:CatalogObject)s at the requested [Location](entity:Location)s.  Results are paginated and sorted in descending order according to their `calculated_at` timestamp (newest first).  When `updated_after` is specified, only counts that have changed since that time (based on the server timestamp for the most recent change) are returned. This allows clients to perform a "sync" operation, for example in response to receiving a Webhook notification.
   */
  batchRetrieveInventoryCounts: (input: {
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
  }) => Promise<BatchRetrieveInventoryCountsResponse>;

  /**
   * Returns the [InventoryPhysicalCount](entity:InventoryPhysicalCount) object with the provided `physical_count_id`.
   */
  retrieveInventoryPhysicalCount: (input: {
    /** ID of the [InventoryPhysicalCount](entity:InventoryPhysicalCount) to retrieve. */
    physical_count_id: string;
  }) => Promise<RetrieveInventoryPhysicalCountResponse>;

  /**
   * Retrieves the current calculated stock count for a given [CatalogObject](entity:CatalogObject) at a given set of [Location](entity:Location)s. Responses are paginated and unsorted. For more sophisticated queries, use a batch endpoint.
   */
  retrieveInventoryCount: (input: {
    /** ID of the [CatalogObject](entity:CatalogObject) to retrieve. */
    catalog_object_id: string;
    /** The [Location](entity:Location) IDs to look up as a comma-separated list. An empty list queries all locations. */
    location_ids?: string;
    /** A pagination cursor returned by a previous call to this endpoint. Provide this to retrieve the next set of results for the original query.  See the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information. */
    cursor?: string;
  }) => Promise<RetrieveInventoryCountResponse>;

  /**
   * Returns a list of invoices for a given location. The response  is paginated. If truncated, the response includes a `cursor` that you     use in a subsequent request to retrieve the next set of invoices.
   */
  listInvoices: (input: {
    /** The ID of the location for which to list invoices. */
    location_id: string;
    /** A pagination cursor returned by a previous call to this endpoint.  Provide this cursor to retrieve the next set of results for your original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The maximum number of invoices to return (200 is the maximum `limit`).  If not provided, the server uses a default limit of 100 invoices. */
    limit?: number;
  }) => Promise<ListInvoicesResponse>;

  /**
   * Creates a draft [invoice](entity:Invoice)  for an order created using the Orders API.  A draft invoice remains in your account and no action is taken.  You must publish the invoice before Square can process it (send it to the customer's email address or charge the customer’s card on file).
   */
  createInvoice: (input: {
    /** The invoice to create. */
    invoice: Invoice;
    /** A unique string that identifies the `CreateInvoice` request. If you do not  provide `idempotency_key` (or provide an empty string as the value), the endpoint  treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string;
  }) => Promise<CreateInvoiceResponse>;

  /**
   * Searches for invoices from a location specified in  the filter. You can optionally specify customers in the filter for whom to  retrieve invoices. In the current implementation, you can only specify one location and  optionally one customer.  The response is paginated. If truncated, the response includes a `cursor`  that you use in a subsequent request to retrieve the next set of invoices.
   */
  searchInvoices: (input: {
    /** Describes the query criteria for searching invoices. */
    query: InvoiceQuery;
    /** The maximum number of invoices to return (200 is the maximum `limit`).  If not provided, the server uses a default limit of 100 invoices. */
    limit?: number;
    /** A pagination cursor returned by a previous call to this endpoint.  Provide this cursor to retrieve the next set of results for your original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
  }) => Promise<SearchInvoicesResponse>;

  /**
   * Retrieves an invoice by invoice ID.
   */
  getInvoice: (input: {
    /** The ID of the invoice to retrieve. */
    invoice_id: string;
  }) => Promise<GetInvoiceResponse>;

  /**
   * Updates an invoice. This endpoint supports sparse updates, so you only need to specify the fields you want to change along with the required `version` field. Some restrictions apply to updating invoices. For example, you cannot change the `order_id` or `location_id` field.
   */
  updateInvoice: (input: {
    /** The invoice fields to add, change, or clear. Fields can be cleared using null values or the `remove` field (for individual payment requests or reminders). The current invoice `version` is also required. For more information, including requirements, limitations, and more examples, see [Update an Invoice](https://developer.squareup.com/docs/invoices-api/update-invoices). */
    invoice: Invoice;
    /** A unique string that identifies the `UpdateInvoice` request. If you do not provide `idempotency_key` (or provide an empty string as the value), the endpoint treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string | null;
    /** The list of fields to clear. Although this field is currently supported, we recommend using null values or the `remove` field when possible. For examples, see [Update an Invoice](https://developer.squareup.com/docs/invoices-api/update-invoices). */
    fields_to_clear?: (string)[] | null;
    /** The ID of the invoice to update. */
    invoice_id: string;
  }) => Promise<UpdateInvoiceResponse>;

  /**
   * Deletes the specified invoice. When an invoice is deleted, the  associated order status changes to CANCELED. You can only delete a draft  invoice (you cannot delete a published invoice, including one that is scheduled for processing).
   */
  deleteInvoice: (input: {
    /** The ID of the invoice to delete. */
    invoice_id: string;
    /** The version of the [invoice](entity:Invoice) to delete. If you do not know the version, you can call [GetInvoice](api-endpoint:Invoices-GetInvoice) or  [ListInvoices](api-endpoint:Invoices-ListInvoices). */
    version?: number;
  }) => Promise<DeleteInvoiceResponse>;

  /**
   * Uploads a file and attaches it to an invoice. This endpoint accepts HTTP multipart/form-data file uploads with a JSON `request` part and a `file` part. The `file` part must be a `readable stream` that contains a file in a supported format: GIF, JPEG, PNG, TIFF, BMP, or PDF.  Invoices can have up to 10 attachments with a total file size of 25 MB. Attachments can be added only to invoices in the `DRAFT`, `SCHEDULED`, `UNPAID`, or `PARTIALLY_PAID` state.  __NOTE:__ When testing in the Sandbox environment, the total file size is limited to 1 KB.
   */
  createInvoiceAttachment: (input: {
    request?: CreateInvoiceAttachmentRequest;
    image_file?: string;
    /** The ID of the [invoice](entity:Invoice) to attach the file to. */
    invoice_id: string;
  }) => Promise<CreateInvoiceAttachmentResponse>;

  /**
   * Removes an attachment from an invoice and permanently deletes the file. Attachments can be removed only from invoices in the `DRAFT`, `SCHEDULED`, `UNPAID`, or `PARTIALLY_PAID` state.
   */
  deleteInvoiceAttachment: (input: {
    /** The ID of the [invoice](entity:Invoice) to delete the attachment from. */
    invoice_id: string;
    /** The ID of the [attachment](entity:InvoiceAttachment) to delete. */
    attachment_id: string;
  }) => Promise<DeleteInvoiceAttachmentResponse>;

  /**
   * Cancels an invoice. The seller cannot collect payments for  the canceled invoice.  You cannot cancel an invoice in the `DRAFT` state or in a terminal state: `PAID`, `REFUNDED`, `CANCELED`, or `FAILED`.
   */
  cancelInvoice: (input: {
    /** The version of the [invoice](entity:Invoice) to cancel. If you do not know the version, you can call  [GetInvoice](api-endpoint:Invoices-GetInvoice) or [ListInvoices](api-endpoint:Invoices-ListInvoices). */
    version: number;
    /** The ID of the [invoice](entity:Invoice) to cancel. */
    invoice_id: string;
  }) => Promise<CancelInvoiceResponse>;

  /**
   * Publishes the specified draft invoice.   After an invoice is published, Square  follows up based on the invoice configuration. For example, Square  sends the invoice to the customer's email address, charges the customer's card on file, or does  nothing. Square also makes the invoice available on a Square-hosted invoice page.   The invoice `status` also changes from `DRAFT` to a status  based on the invoice configuration. For example, the status changes to `UNPAID` if  Square emails the invoice or `PARTIALLY_PAID` if Square charges a card on file for a portion of the  invoice amount.  In addition to the required `ORDERS_WRITE` and `INVOICES_WRITE` permissions, `CUSTOMERS_READ` and `PAYMENTS_WRITE` are required when publishing invoices configured for card-on-file payments.
   */
  publishInvoice: (input: {
    /** The version of the [invoice](entity:Invoice) to publish. This must match the current version of the invoice; otherwise, the request is rejected. */
    version: number;
    /** A unique string that identifies the `PublishInvoice` request. If you do not  provide `idempotency_key` (or provide an empty string as the value), the endpoint  treats each request as independent.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string | null;
    /** The ID of the invoice to publish. */
    invoice_id: string;
  }) => Promise<PublishInvoiceResponse>;

  /**
   * Provides details about all of the seller's [locations](https://developer.squareup.com/docs/locations-api), including those with an inactive status. Locations are listed alphabetically by `name`.
   */
  listLocations: () => Promise<ListLocationsResponse>;

  /**
   * Creates a [location](https://developer.squareup.com/docs/locations-api). Creating new locations allows for separate configuration of receipt layouts, item prices, and sales reports. Developers can use locations to separate sales activity through applications that integrate with Square from sales activity elsewhere in a seller's account. Locations created programmatically with the Locations API last forever and are visible to the seller for their own management. Therefore, ensure that each location has a sensible and unique name.
   */
  createLocation: (input: {
    /** The initial values of the location being created. The `name` field is required and must be unique within a seller account. All other fields are optional, but any information you care about for the location should be included. The remaining fields are automatically added based on the data from the [main location](https://developer.squareup.com/docs/locations-api#about-the-main-location). */
    location?: Location;
  }) => Promise<CreateLocationResponse>;

  /**
   * Lists the location-related [custom attribute definitions](entity:CustomAttributeDefinition) that belong to a Square seller account. When all response pages are retrieved, the results include all custom attribute definitions that are visible to the requesting application, including those that are created by other applications and set to `VISIBILITY_READ_ONLY` or `VISIBILITY_READ_WRITE_VALUES`.
   */
  listLocationCustomAttributeDefinitions: (input: {
    visibility_filter?: VisibilityFilter;
    /** The maximum number of results to return in a single paged response. This limit is advisory. The response might contain more or fewer results. The minimum value is 1 and the maximum value is 100. The default value is 20. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    limit?: number;
    /** The cursor returned in the paged response from the previous call to this endpoint. Provide this cursor to retrieve the next page of results for your original request. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
  }) => Promise<ListLocationCustomAttributeDefinitionsResponse>;

  /**
   * Creates a location-related [custom attribute definition](entity:CustomAttributeDefinition) for a Square seller account. Use this endpoint to define a custom attribute that can be associated with locations. A custom attribute definition specifies the `key`, `visibility`, `schema`, and other properties for a custom attribute. After the definition is created, you can call [UpsertLocationCustomAttribute](api-endpoint:LocationCustomAttributes-UpsertLocationCustomAttribute) or [BulkUpsertLocationCustomAttributes](api-endpoint:LocationCustomAttributes-BulkUpsertLocationCustomAttributes) to set the custom attribute for locations.
   */
  createLocationCustomAttributeDefinition: (input: {
    /** The custom attribute definition to create. Note the following: - With the exception of the `Selection` data type, the `schema` is specified as a simple URL to the JSON schema definition hosted on the Square CDN. For more information, including supported values and constraints, see [Supported data types](https://developer.squareup.com/docs/devtools/customattributes/overview#supported-data-types). - `name` is required unless `visibility` is set to `VISIBILITY_HIDDEN`. */
    custom_attribute_definition: CustomAttributeDefinition;
    /** A unique identifier for this request, used to ensure idempotency. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string;
  }) => Promise<CreateLocationCustomAttributeDefinitionResponse>;

  /**
   * Retrieves a location-related [custom attribute definition](entity:CustomAttributeDefinition) from a Square seller account. To retrieve a custom attribute definition created by another application, the `visibility` setting must be `VISIBILITY_READ_ONLY` or `VISIBILITY_READ_WRITE_VALUES`.
   */
  retrieveLocationCustomAttributeDefinition: (input: {
    /** The key of the custom attribute definition to retrieve. If the requesting application is not the definition owner, you must use the qualified key. */
    key: string;
    /** The current version of the custom attribute definition, which is used for strongly consistent reads to guarantee that you receive the most up-to-date data. When included in the request, Square returns the specified version or a higher version if one exists. If the specified version is higher than the current version, Square returns a `BAD_REQUEST` error. */
    version?: number;
  }) => Promise<RetrieveLocationCustomAttributeDefinitionResponse>;

  /**
   * Updates a location-related [custom attribute definition](entity:CustomAttributeDefinition) for a Square seller account. Use this endpoint to update the following fields: `name`, `description`, `visibility`, or the `schema` for a `Selection` data type. Only the definition owner can update a custom attribute definition.
   */
  updateLocationCustomAttributeDefinition: (input: {
    /** The custom attribute definition that contains the fields to update. This endpoint supports sparse updates, so only new or changed fields need to be included in the request. Only the following fields can be updated: - `name` - `description` - `visibility` - `schema` for a `Selection` data type. Only changes to the named options or the maximum number of allowed selections are supported.  For more information, see [Update a location custom attribute definition](https://developer.squareup.com/docs/location-custom-attributes-api/custom-attribute-definitions#update-custom-attribute-definition). To enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control, specify the current version of the custom attribute definition.  If this is not important for your application, `version` can be set to -1. */
    custom_attribute_definition: CustomAttributeDefinition;
    /** A unique identifier for this request, used to ensure idempotency. For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string | null;
    /** The key of the custom attribute definition to update. */
    key: string;
  }) => Promise<UpdateLocationCustomAttributeDefinitionResponse>;

  /**
   * Deletes a location-related [custom attribute definition](entity:CustomAttributeDefinition) from a Square seller account. Deleting a custom attribute definition also deletes the corresponding custom attribute from all locations. Only the definition owner can delete a custom attribute definition.
   */
  deleteLocationCustomAttributeDefinition: (input: {
    /** The key of the custom attribute definition to delete. */
    key: string;
  }) => Promise<DeleteLocationCustomAttributeDefinitionResponse>;

  /**
   * Deletes [custom attributes](entity:CustomAttribute) for locations as a bulk operation. To delete a custom attribute owned by another application, the `visibility` setting must be `VISIBILITY_READ_WRITE_VALUES`.
   */
  bulkDeleteLocationCustomAttributes: (input: {
    /** The data used to update the `CustomAttribute` objects. The keys must be unique and are used to map to the corresponding response. */
    values: { [key: string]: BulkDeleteLocationCustomAttributesRequestLocationCustomAttributeDeleteRequest | undefined };
  }) => Promise<BulkDeleteLocationCustomAttributesResponse>;

  /**
   * Creates or updates [custom attributes](entity:CustomAttribute) for locations as a bulk operation. Use this endpoint to set the value of one or more custom attributes for one or more locations. A custom attribute is based on a custom attribute definition in a Square seller account, which is created using the [CreateLocationCustomAttributeDefinition](api-endpoint:LocationCustomAttributes-CreateLocationCustomAttributeDefinition) endpoint. This `BulkUpsertLocationCustomAttributes` endpoint accepts a map of 1 to 25 individual upsert requests and returns a map of individual upsert responses. Each upsert request has a unique ID and provides a location ID and custom attribute. Each upsert response is returned with the ID of the corresponding request. To create or update a custom attribute owned by another application, the `visibility` setting must be `VISIBILITY_READ_WRITE_VALUES`.
   */
  bulkUpsertLocationCustomAttributes: (input: {
    /** A map containing 1 to 25 individual upsert requests. For each request, provide an arbitrary ID that is unique for this `BulkUpsertLocationCustomAttributes` request and the information needed to create or update a custom attribute. */
    values: { [key: string]: BulkUpsertLocationCustomAttributesRequestLocationCustomAttributeUpsertRequest | undefined };
  }) => Promise<BulkUpsertLocationCustomAttributesResponse>;

  /**
   * Retrieves details of a single location. Specify "main" as the location ID to retrieve details of the [main location](https://developer.squareup.com/docs/locations-api#about-the-main-location).
   */
  retrieveLocation: (input: {
    /** The ID of the location to retrieve. Specify the string "main" to return the main location. */
    location_id: string;
  }) => Promise<RetrieveLocationResponse>;

  /**
   * Updates a [location](https://developer.squareup.com/docs/locations-api).
   */
  updateLocation: (input: {
    /** The `Location` object with only the fields to update. */
    location?: Location;
    /** The ID of the location to update. */
    location_id: string;
  }) => Promise<UpdateLocationResponse>;

  /**
   * Retrieves the location-level settings for a Square-hosted checkout page.
   */
  retrieveLocationSettings: (input: {
    /** The ID of the location for which to retrieve settings. */
    location_id: string;
  }) => Promise<RetrieveLocationSettingsResponse>;

  /**
   * Updates the location-level settings for a Square-hosted checkout page.
   */
  updateLocationSettings: (input: {
    /** Describe your updates using the `location_settings` object. Make sure it contains only the fields that have changed. */
    location_settings: CheckoutLocationSettings;
    /** The ID of the location for which to retrieve settings. */
    location_id: string;
  }) => Promise<UpdateLocationSettingsResponse>;

  /**
   * Retrieves the merchant-level settings for a Square-hosted checkout page.
   */
  retrieveMerchantSettings: () => Promise<RetrieveMerchantSettingsResponse>;

  /**
   * Updates the merchant-level settings for a Square-hosted checkout page.
   */
  updateMerchantSettings: (input: {
    /** Describe your updates using the `merchant_settings` object. Make sure it contains only the fields that have changed. */
    merchant_settings: CheckoutMerchantSettings;
  }) => Promise<UpdateMerchantSettingsResponse>;

  /**
   * Lists all payment links.
   */
  listPaymentLinks: (input: {
    /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for the original query. If a cursor is not provided, the endpoint returns the first page of the results. For more  information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** A limit on the number of results to return per page. The limit is advisory and the implementation might return more or less results. If the supplied limit is negative, zero, or greater than the maximum limit of 1000, it is ignored.  Default value: `100` */
    limit?: number;
  }) => Promise<ListPaymentLinksResponse>;

  /**
   * Creates a Square-hosted checkout page. Applications can share the resulting payment link with their buyer to pay for goods and services.
   */
  createPaymentLink: (input: {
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
  }) => Promise<CreatePaymentLinkResponse>;

  /**
   * Retrieves a payment link.
   */
  retrievePaymentLink: (input: {
    /** The ID of link to retrieve. */
    id: string;
  }) => Promise<RetrievePaymentLinkResponse>;

  /**
   * Updates a payment link. You can update the `payment_link` fields such as `description`, `checkout_options`, and  `pre_populated_data`. You cannot update other fields such as the `order_id`, `version`, `URL`, or `timestamp` field.
   */
  updatePaymentLink: (input: {
    /** The `payment_link` object describing the updates to apply. For more information, see [Update a payment link](https://developer.squareup.com/docs/checkout-api/manage-checkout#update-a-payment-link). */
    payment_link: PaymentLink;
    /** The ID of the payment link to update. */
    id: string;
  }) => Promise<UpdatePaymentLinkResponse>;

  /**
   * Deletes a payment link.
   */
  deletePaymentLink: (input: {
    /** The ID of the payment link to delete. */
    id: string;
  }) => Promise<DeletePaymentLinkResponse>;

  /**
   * Creates a new [order](entity:Order) that can include information about products for purchase and settings to apply to the purchase.  To pay for a created order, see [Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).  You can modify open orders using the [UpdateOrder](api-endpoint:Orders-UpdateOrder) endpoint.
   */
  createOrder: (input: {
    /** The order to create. If this field is set, the only other top-level field that can be set is the `idempotency_key`. */
    order?: Order;
    /** A value you specify that uniquely identifies this order among orders you have created.  If you are unsure whether a particular order was created successfully, you can try it again with the same idempotency key without worrying about creating duplicate orders.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string;
  }) => Promise<CreateOrderResponse>;

  /**
   * Retrieves a set of [orders](entity:Order) by their IDs.  If a given order ID does not exist, the ID is ignored instead of generating an error.
   */
  batchRetrieveOrders: (input: {
    /** The ID of the location for these orders. This field is optional: omit it to retrieve orders within the scope of the current authorization's merchant ID. */
    location_id?: string | null;
    /** The IDs of the orders to retrieve. A maximum of 100 orders can be retrieved per request. */
    order_ids: (string)[];
  }) => Promise<BatchRetrieveOrdersResponse>;

  /**
   * Enables applications to preview order pricing without creating an order.
   */
  calculateOrder: (input: {
    /** The order to be calculated. Expects the entire order, not a sparse update. */
    order: Order;
    /** Identifies one or more loyalty reward tiers to apply during the order calculation. The discounts defined by the reward tiers are added to the order only to preview the effect of applying the specified rewards. The rewards do not correspond to actual redemptions; that is, no `reward`s are created. Therefore, the reward `id`s are random strings used only to reference the reward tier. */
    proposed_rewards?: (OrderReward)[] | null;
  }) => Promise<CalculateOrderResponse>;

  /**
   * Creates a new order, in the `DRAFT` state, by duplicating an existing order. The newly created order has only the core fields (such as line items, taxes, and discounts) copied from the original order.
   */
  cloneOrder: (input: {
    /** The ID of the order to clone. */
    order_id: string;
    /** An optional order version for concurrency protection.  If a version is provided, it must match the latest stored version of the order to clone. If a version is not provided, the API clones the latest version. */
    version?: number;
    /** A value you specify that uniquely identifies this clone request.  If you are unsure whether a particular order was cloned successfully, you can reattempt the call with the same idempotency key without worrying about creating duplicate cloned orders. The originally cloned order is returned.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string | null;
  }) => Promise<CloneOrderResponse>;

  /**
   * Search all orders for one or more locations. Orders include all sales, returns, and exchanges regardless of how or when they entered the Square ecosystem (such as Point of Sale, Invoices, and Connect APIs).  `SearchOrders` requests need to specify which locations to search and define a [SearchOrdersQuery](entity:SearchOrdersQuery) object that controls how to sort or filter the results. Your `SearchOrdersQuery` can:    Set filter criteria.   Set the sort order.   Determine whether to return results as complete `Order` objects or as [OrderEntry](entity:OrderEntry) objects.  Note that details for orders processed with Square Point of Sale while in offline mode might not be transmitted to Square for up to 72 hours. Offline orders have a `created_at` value that reflects the time the order was transmitted to Square and created server-side, not the time the order was created on the Point of Sale device.
   */
  searchOrders: (input: {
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
  }) => Promise<SearchOrdersResponse>;

  /**
   * Retrieves an [Order](entity:Order) by ID.
   */
  retrieveOrder: (input: {
    /** The ID of the order to retrieve. */
    order_id: string;
  }) => Promise<RetrieveOrderResponse>;

  /**
   * Updates an open [order](entity:Order) by adding, replacing, or deleting fields. Orders with a `COMPLETED` or `CANCELED` state cannot be updated.  An `UpdateOrder` request requires the following:  - The `order_id` in the endpoint path, identifying the order to update. - The latest `version` of the order to update. - The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#sparse-order-objects) containing only the fields to update and the version to which the update is being applied. - If deleting fields, the [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#identifying-fields-to-delete) identifying the fields to clear.  To pay for an order, see [Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).
   */
  updateOrder: (input: {
    /** The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#sparse-order-objects) containing only the fields to update and the version to which the update is being applied. */
    order?: Order;
    /** The [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#identifying-fields-to-delete) fields to clear. For example, `line_items[uid].note`. For more information, see [Deleting fields](https://developer.squareup.com/docs/orders-api/manage-orders/update-orders#deleting-fields). */
    fields_to_clear?: (string)[] | null;
    /** A value you specify that uniquely identifies this update request.  If you are unsure whether a particular update was applied to an order successfully, you can reattempt it with the same idempotency key without worrying about creating duplicate updates to the order. The latest order version is returned.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key?: string | null;
    /** The ID of the order to update. */
    order_id: string;
  }) => Promise<UpdateOrderResponse>;

  /**
   * Pay for an [order](entity:Order) using one or more approved [payments](entity:Payment) or settle an order with a total of `0`.  The total of the `payment_ids` listed in the request must be equal to the order total. Orders with a total amount of `0` can be marked as paid by specifying an empty array of `payment_ids` in the request.  To be used with `PayOrder`, a payment must:  - Reference the order by specifying the `order_id` when [creating the payment](api-endpoint:Payments-CreatePayment). Any approved payments that reference the same `order_id` not specified in the `payment_ids` is canceled. - Be approved with [delayed capture](https://developer.squareup.com/docs/payments-api/take-payments/card-payments/delayed-capture). Using a delayed capture payment with `PayOrder` completes the approved payment.
   */
  payOrder: (input: {
    /** A value you specify that uniquely identifies this request among requests you have sent. If you are unsure whether a particular payment request was completed successfully, you can reattempt it with the same idempotency key without worrying about duplicate payments.  For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency). */
    idempotency_key: string;
    /** The version of the order being paid. If not supplied, the latest version will be paid. */
    order_version?: number | null;
    /** The IDs of the [payments](entity:Payment) to collect. The payment total must match the order total. */
    payment_ids?: (string)[] | null;
    /** The ID of the order being paid. */
    order_id: string;
  }) => Promise<PayOrderResponse>;

  /**
   * Retrieves a list of payments taken by the account making the request.  Results are eventually consistent, and new payments or changes to payments might take several seconds to appear.  The maximum results per page is 100.
   */
  listPayments: (input: {
    /** Indicates the start of the time range to retrieve payments for, in RFC 3339 format. The range is determined using the `created_at` field for each Payment. Inclusive. Default: The current time minus one year. */
    begin_time?: string;
    /** Indicates the end of the time range to retrieve payments for, in RFC 3339 format.  The range is determined using the `created_at` field for each Payment.  Default: The current time. */
    end_time?: string;
    /** The order in which results are listed by `ListPaymentsRequest.sort_field`: - `ASC` - Oldest to newest. - `DESC` - Newest to oldest (default). */
    sort_order?: string;
    /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for the original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** Limit results to the location supplied. By default, results are returned for the default (main) location associated with the seller. */
    location_id?: string;
    /** The exact amount in the `total_money` for a payment. */
    total?: number;
    /** The last four digits of a payment card. */
    last_4?: string;
    /** The brand of the payment card (for example, VISA). */
    card_brand?: string;
    /** The maximum number of results to be returned in a single page. It is possible to receive fewer results than the specified limit on a given page.  The default value of 100 is also the maximum allowed value. If the provided value is  greater than 100, it is ignored and the default value is used instead.  Default: `100` */
    limit?: number;
    /** Whether the payment was taken offline or not. */
    is_offline_payment?: boolean;
    /** Indicates the start of the time range for which to retrieve offline payments, in RFC 3339 format for timestamps. The range is determined using the `offline_payment_details.client_created_at` field for each Payment. If set, payments without a value set in `offline_payment_details.client_created_at` will not be returned.  Default: The current time. */
    offline_begin_time?: string;
    /** Indicates the end of the time range for which to retrieve offline payments, in RFC 3339 format for timestamps. The range is determined using the `offline_payment_details.client_created_at` field for each Payment. If set, payments without a value set in `offline_payment_details.client_created_at` will not be returned.  Default: The current time. */
    offline_end_time?: string;
    /** Indicates the start of the time range to retrieve payments for, in RFC 3339 format.  The range is determined using the `updated_at` field for each Payment. */
    updated_at_begin_time?: string;
    /** Indicates the end of the time range to retrieve payments for, in RFC 3339 format.  The range is determined using the `updated_at` field for each Payment. */
    updated_at_end_time?: string;
    sort_field?: ListPaymentsRequestSortField;
  }) => Promise<ListPaymentsResponse>;

  /**
   * Creates a payment using the provided source. You can use this endpoint  to charge a card (credit/debit card or     Square gift card) or record a payment that the seller received outside of Square  (cash payment from a buyer or a payment that an external entity  processed on behalf of the seller).  The endpoint creates a  `Payment` object and returns it in the response.
   */
  createPayment: (input: {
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
  }) => Promise<CreatePaymentResponse>;

  /**
   * Cancels (voids) a payment identified by the idempotency key that is specified in the request.  Use this method when the status of a `CreatePayment` request is unknown (for example, after you send a `CreatePayment` request, a network error occurs and you do not get a response). In this case, you can direct Square to cancel the payment using this endpoint. In the request, you provide the same idempotency key that you provided in your `CreatePayment` request that you want to cancel. After canceling the payment, you can submit your `CreatePayment` request again.  Note that if no payment with the specified idempotency key is found, no action is taken and the endpoint returns successfully.
   */
  cancelPaymentByIdempotencyKey: (input: {
    /** The `idempotency_key` identifying the payment to be canceled. */
    idempotency_key: string;
  }) => Promise<CancelPaymentByIdempotencyKeyResponse>;

  /**
   * Retrieves details for a specific payment.
   */
  getPayment: (input: {
    /** A unique ID for the desired payment. */
    payment_id: string;
  }) => Promise<GetPaymentResponse>;

  /**
   * Updates a payment with the APPROVED status. You can update the `amount_money` and `tip_money` using this endpoint.
   */
  updatePayment: (input: {
    /** The updated `Payment` object. */
    payment?: Payment;
    /** A unique string that identifies this `UpdatePayment` request. Keys can be any valid string but must be unique for every `UpdatePayment` request.  For more information, see [Idempotency](https://developer.squareup.com/docs/build-basics/common-api-patterns/idempotency). */
    idempotency_key: string;
    /** The ID of the payment to update. */
    payment_id: string;
  }) => Promise<UpdatePaymentResponse>;

  /**
   * Cancels (voids) a payment. You can use this endpoint to cancel a payment with  the APPROVED `status`.
   */
  cancelPayment: (input: {
    /** The ID of the payment to cancel. */
    payment_id: string;
  }) => Promise<CancelPaymentResponse>;

  /**
   * Completes (captures) a payment. By default, payments are set to complete immediately after they are created.  You can use this endpoint to complete a payment with the APPROVED `status`.
   */
  completePayment: (input: {
    /** Used for optimistic concurrency. This opaque token identifies the current `Payment` version that the caller expects. If the server has a different version of the Payment, the update fails and a response with a VERSION_MISMATCH error is returned. */
    version_token?: string | null;
    /** The unique ID identifying the payment to be completed. */
    payment_id: string;
  }) => Promise<CompletePaymentResponse>;

  /**
   * Retrieves a list of refunds for the account making the request.  Results are eventually consistent, and new refunds or changes to refunds might take several seconds to appear.  The maximum results per page is 100.
   */
  listPaymentRefunds: (input: {
    /** Indicates the start of the time range to retrieve each `PaymentRefund` for, in RFC 3339  format.  The range is determined using the `created_at` field for each `PaymentRefund`.   Default: The current time minus one year. */
    begin_time?: string;
    /** Indicates the end of the time range to retrieve each `PaymentRefund` for, in RFC 3339  format.  The range is determined using the `created_at` field for each `PaymentRefund`.  Default: The current time. */
    end_time?: string;
    /** The order in which results are listed by `PaymentRefund.created_at`: - `ASC` - Oldest to newest. - `DESC` - Newest to oldest (default). */
    sort_order?: string;
    /** A pagination cursor returned by a previous call to this endpoint. Provide this cursor to retrieve the next set of results for the original query.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** Limit results to the location supplied. By default, results are returned for all locations associated with the seller. */
    location_id?: string;
    /** If provided, only refunds with the given status are returned. For a list of refund status values, see [PaymentRefund](entity:PaymentRefund).  Default: If omitted, refunds are returned regardless of their status. */
    status?: string;
    /** If provided, only returns refunds whose payments have the indicated source type. Current values include `CARD`, `BANK_ACCOUNT`, `WALLET`, `CASH`, and `EXTERNAL`. For information about these payment source types, see [Take Payments](https://developer.squareup.com/docs/payments-api/take-payments).  Default: If omitted, refunds are returned regardless of the source type. */
    source_type?: string;
    /** The maximum number of results to be returned in a single page.  It is possible to receive fewer results than the specified limit on a given page.  If the supplied value is greater than 100, no more than 100 results are returned.  Default: 100 */
    limit?: number;
    /** Indicates the start of the time range to retrieve each `PaymentRefund` for, in RFC 3339 format.  The range is determined using the `updated_at` field for each `PaymentRefund`.  Default: If omitted, the time range starts at `begin_time`. */
    updated_at_begin_time?: string;
    /** Indicates the end of the time range to retrieve each `PaymentRefund` for, in RFC 3339 format.  The range is determined using the `updated_at` field for each `PaymentRefund`.  Default: The current time. */
    updated_at_end_time?: string;
    sort_field?: ListPaymentRefundsRequestSortField;
  }) => Promise<ListPaymentRefundsResponse>;

  /**
   * Refunds a payment. You can refund the entire payment amount or a portion of it. You can use this endpoint to refund a card payment or record a  refund of a cash or external payment. For more information, see [Refund Payment](https://developer.squareup.com/docs/payments-api/refund-payments).
   */
  refundPayment: (input: {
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
  }) => Promise<RefundPaymentResponse>;

  /**
   * Retrieves a specific refund using the `refund_id`.
   */
  getPaymentRefund: (input: {
    /** The unique ID for the desired `PaymentRefund`. */
    refund_id: string;
  }) => Promise<GetPaymentRefundResponse>;

  /**
   * Enrolls a customer in a subscription.  If you provide a card on file in the request, Square charges the card for the subscription. Otherwise, Square sends an invoice to the customer's email address. The subscription starts immediately, unless the request includes the optional `start_date`. Each individual subscription is associated with a particular location.  For more information, see [Create a subscription](https://developer.squareup.com/docs/subscriptions-api/manage-subscriptions#create-a-subscription).
   */
  createSubscription: (input: {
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
  }) => Promise<CreateSubscriptionResponse>;

  /**
   * Schedules a plan variation change for all active subscriptions under a given plan variation. For more information, see [Swap Subscription Plan Variations](https://developer.squareup.com/docs/subscriptions-api/swap-plan-variations).
   */
  bulkSwapPlan: (input: {
    /** The ID of the new subscription plan variation.  This field is required. */
    new_plan_variation_id: string;
    /** The ID of the plan variation whose subscriptions should be swapped. Active subscriptions using this plan variation will be subscribed to the new plan variation on their next billing day. */
    old_plan_variation_id: string;
    /** The ID of the location to associate with the swapped subscriptions. */
    location_id: string;
  }) => Promise<BulkSwapPlanResponse>;

  /**
   * Searches for subscriptions.  Results are ordered chronologically by subscription creation date. If the request specifies more than one location ID, the endpoint orders the result by location ID, and then by creation date within each location. If no locations are given in the query, all locations are searched.  You can also optionally specify `customer_ids` to search by customer. If left unset, all customers associated with the specified locations are returned. If the request specifies customer IDs, the endpoint orders results first by location, within location by customer ID, and within customer by subscription creation date.
   */
  searchSubscriptions: (input: {
    /** When the total number of resulting subscriptions exceeds the limit of a paged response,  specify the cursor returned from a preceding response here to fetch the next set of results. If the cursor is unset, the response contains the last page of the results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The upper limit on the number of subscriptions to return in a paged response. */
    limit?: number;
    /** A subscription query consisting of specified filtering conditions.  If this `query` field is unspecified, the `SearchSubscriptions` call will return all subscriptions. */
    query?: SearchSubscriptionsQuery;
    /** An option to include related information in the response.   The supported values are:   - `actions`: to include scheduled actions on the targeted subscriptions. */
    include?: (string)[];
  }) => Promise<SearchSubscriptionsResponse>;

  /**
   * Retrieves a specific subscription.
   */
  retrieveSubscription: (input: {
    /** The ID of the subscription to retrieve. */
    subscription_id: string;
    /** A query parameter to specify related information to be included in the response.   The supported query parameter values are:   - `actions`: to include scheduled actions on the targeted subscription. */
    include?: string;
  }) => Promise<RetrieveSubscriptionResponse>;

  /**
   * Updates a subscription by modifying or clearing `subscription` field values. To clear a field, set its value to `null`.
   */
  updateSubscription: (input: {
    /** The subscription object containing the current version, and fields to update. Unset fields will be left at their current server values, and JSON `null` values will be treated as a request to clear the relevant data. */
    subscription?: Subscription;
    /** The ID of the subscription to update. */
    subscription_id: string;
  }) => Promise<UpdateSubscriptionResponse>;

  /**
   * Deletes a scheduled action for a subscription.
   */
  deleteSubscriptionAction: (input: {
    /** The ID of the subscription the targeted action is to act upon. */
    subscription_id: string;
    /** The ID of the targeted action to be deleted. */
    action_id: string;
  }) => Promise<DeleteSubscriptionActionResponse>;

  /**
   * Changes the [billing anchor date](https://developer.squareup.com/docs/subscriptions-api/subscription-billing#billing-dates) for a subscription.
   */
  changeBillingAnchorDate: (input: {
    /** The anchor day for the billing cycle. */
    monthly_billing_anchor_date?: number | null;
    /** The `YYYY-MM-DD`-formatted date when the scheduled `BILLING_ANCHOR_CHANGE` action takes place on the subscription.  When this date is unspecified or falls within the current billing cycle, the billing anchor date is changed immediately. */
    effective_date?: string | null;
    /** The ID of the subscription to update the billing anchor date. */
    subscription_id: string;
  }) => Promise<ChangeBillingAnchorDateResponse>;

  /**
   * Schedules a `CANCEL` action to cancel an active subscription. This  sets the `canceled_date` field to the end of the active billing period. After this date,  the subscription status changes from ACTIVE to CANCELED.
   */
  cancelSubscription: (input: {
    /** The ID of the subscription to cancel. */
    subscription_id: string;
  }) => Promise<CancelSubscriptionResponse>;

  /**
   * Lists all [events](https://developer.squareup.com/docs/subscriptions-api/actions-events) for a specific subscription.
   */
  listSubscriptionEvents: (input: {
    /** The ID of the subscription to retrieve the events for. */
    subscription_id: string;
    /** When the total number of resulting subscription events exceeds the limit of a paged response,  specify the cursor returned from a preceding response here to fetch the next set of results. If the cursor is unset, the response contains the last page of the results.  For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination). */
    cursor?: string;
    /** The upper limit on the number of subscription events to return in a paged response. */
    limit?: number;
  }) => Promise<ListSubscriptionEventsResponse>;

  /**
   * Schedules a `PAUSE` action to pause an active subscription.
   */
  pauseSubscription: (input: {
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
    /** The ID of the subscription to pause. */
    subscription_id: string;
  }) => Promise<PauseSubscriptionResponse>;

  /**
   * Schedules a `RESUME` action to resume a paused or a deactivated subscription.
   */
  resumeSubscription: (input: {
    /** The `YYYY-MM-DD`-formatted date when the subscription reactivated. */
    resume_effective_date?: string | null;
    /** The timing to resume a subscription, relative to the specified `resume_effective_date` attribute value. See [ChangeTiming](#type-changetiming) for possible values */
    resume_change_timing?: ChangeTiming;
    /** The ID of the subscription to resume. */
    subscription_id: string;
  }) => Promise<ResumeSubscriptionResponse>;

  /**
   * Schedules a `SWAP_PLAN` action to swap a subscription plan variation in an existing subscription.  For more information, see [Swap Subscription Plan Variations](https://developer.squareup.com/docs/subscriptions-api/swap-plan-variations).
   */
  swapPlan: (input: {
    /** The ID of the new subscription plan variation.  This field is required. */
    new_plan_variation_id?: string | null;
    /** A list of PhaseInputs, to pass phase-specific information used in the swap. */
    phases?: (PhaseInput)[] | null;
    /** The ID of the subscription to swap the subscription plan for. */
    subscription_id: string;
  }) => Promise<SwapPlanResponse>;
};

export * from "./schemas.js";
