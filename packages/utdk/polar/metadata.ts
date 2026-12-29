import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listEvents": {
    "accessPath": [
      "listEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/events/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "query",
      "filter",
      "start_timestamp",
      "end_timestamp",
      "customer_id",
      "external_customer_id",
      "meter_id",
      "name",
      "source",
      "parent_id",
      "depth",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Events",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "query": "Query to filter events.",
      "filter": "Filter events following filter clauses. JSON string following the same schema a meter filter clause. ",
      "start_timestamp": "Filter events after this timestamp.",
      "end_timestamp": "Filter events before this timestamp.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by external customer ID.",
      "meter_id": "Filter by a meter filter clause.",
      "name": "Filter by event name.",
      "source": "Filter by event source.",
      "parent_id": "When combined with depth, use this event as the anchor instead of root events.",
      "depth": "Fetch descendants up to this depth. When set: 0=root events only, 1=roots+children, etc. Max 5. When not set, returns all events.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "listEventNames": {
    "accessPath": [
      "listEventNames"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/events/names",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "customer_id",
      "external_customer_id",
      "source",
      "query",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Event Names",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by external customer ID.",
      "source": "Filter by event source.",
      "query": "Query to filter event names.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "getEvent": {
    "accessPath": [
      "getEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/events/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Event",
    "parameterDescriptions": {
      "id": "The event ID."
    }
  },
  "ingestEvents": {
    "accessPath": [
      "ingestEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "events"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/events/ingest",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ingest Events"
  },
  "listCheckoutSessions": {
    "accessPath": [
      "listCheckoutSessions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/checkouts/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "product_id",
      "customer_id",
      "external_customer_id",
      "status",
      "query",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Checkout Sessions",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "product_id": "Filter by product ID.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by customer external ID.",
      "status": "Filter by checkout session status.",
      "query": "Filter by customer email.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "createCheckoutSession": {
    "accessPath": [
      "createCheckoutSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "trial_interval",
      "trial_interval_count",
      "metadata",
      "custom_field_data",
      "discount_id",
      "allow_discount_codes",
      "require_billing_address",
      "amount",
      "seats",
      "min_seats",
      "max_seats",
      "units",
      "min_units",
      "max_units",
      "allow_trial",
      "customer_id",
      "is_business_customer",
      "external_customer_id",
      "customer_name",
      "customer_email",
      "customer_ip_address",
      "customer_billing_name",
      "customer_billing_address",
      "customer_tax_id",
      "customer_metadata",
      "subscription_id",
      "success_url",
      "return_url",
      "embed_origin",
      "locale",
      "currency",
      "products",
      "prices"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/checkouts/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Checkout Session"
  },
  "getCheckoutSession": {
    "accessPath": [
      "getCheckoutSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/checkouts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Checkout Session",
    "parameterDescriptions": {
      "id": "The checkout session ID."
    }
  },
  "updateCheckoutSession": {
    "accessPath": [
      "updateCheckoutSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_field_data",
      "product_id",
      "amount",
      "seats",
      "units",
      "is_business_customer",
      "customer_name",
      "customer_email",
      "customer_billing_name",
      "customer_billing_address",
      "customer_tax_id",
      "locale",
      "trial_interval",
      "trial_interval_count",
      "metadata",
      "currency",
      "discount_id",
      "allow_discount_codes",
      "require_billing_address",
      "allow_trial",
      "customer_ip_address",
      "customer_metadata",
      "success_url",
      "return_url",
      "embed_origin",
      "product_price_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/checkouts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Checkout Session",
    "parameterDescriptions": {
      "id": "The checkout session ID."
    }
  },
  "listSubscriptions": {
    "accessPath": [
      "listSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/subscriptions/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "product_id",
      "customer_id",
      "external_customer_id",
      "discount_id",
      "active",
      "status",
      "cancel_at_period_end",
      "customer_cancellation_reason",
      "canceled_at_after",
      "canceled_at_before",
      "started_after",
      "started_before",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Subscriptions",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "product_id": "Filter by product ID.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by customer external ID.",
      "discount_id": "Filter by discount ID.",
      "active": "Filter by active or inactive subscription.",
      "status": "Filter by subscription status.",
      "cancel_at_period_end": "Filter by subscriptions that are set to cancel at period end.",
      "customer_cancellation_reason": "Filter by customer cancellation reason.",
      "canceled_at_after": "Filter by cancellation date (after or equal to).",
      "canceled_at_before": "Filter by cancellation date (before or equal to).",
      "started_after": "Only include subscriptions started after this date.",
      "started_before": "Only include subscriptions started before this date.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "createSubscription": {
    "accessPath": [
      "createSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/subscriptions/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Subscription"
  },
  "getSubscription": {
    "accessPath": [
      "getSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/subscriptions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Subscription",
    "parameterDescriptions": {
      "id": "The subscription ID."
    }
  },
  "updateSubscription": {
    "accessPath": [
      "updateSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/subscriptions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Subscription",
    "parameterDescriptions": {
      "id": "The subscription ID."
    }
  },
  "revokeSubscription": {
    "accessPath": [
      "revokeSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/subscriptions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke Subscription",
    "parameterDescriptions": {
      "id": "The subscription ID."
    }
  },
  "listProducts": {
    "accessPath": [
      "listProducts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/products/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id",
      "organization_id",
      "query",
      "is_archived",
      "is_recurring",
      "benefit_id",
      "visibility",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Products",
    "parameterDescriptions": {
      "id": "Filter by product ID.",
      "organization_id": "Filter by organization ID.",
      "query": "Filter by product name.",
      "is_archived": "Filter on archived products.",
      "is_recurring": "Filter on recurring products. If `true`, only subscriptions tiers are returned. If `false`, only one-time purchase products are returned. ",
      "benefit_id": "Filter products granting specific benefit.",
      "visibility": "Filter by visibility.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "createProduct": {
    "accessPath": [
      "createProduct"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/products/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Product"
  },
  "getProduct": {
    "accessPath": [
      "getProduct"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/products/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Product"
  },
  "updateProduct": {
    "accessPath": [
      "updateProduct"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "trial_interval",
      "trial_interval_count",
      "name",
      "description",
      "is_archived",
      "visibility",
      "prices",
      "medias",
      "attached_custom_fields",
      "recurring_interval",
      "recurring_interval_count"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/products/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Product"
  },
  "deleteProduct": {
    "accessPath": [
      "deleteProduct"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/products/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Product"
  },
  "updateProductBenefits": {
    "accessPath": [
      "updateProductBenefits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "benefits"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/products/{id}/benefits",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Product Benefits"
  },
  "listLicenseKeys": {
    "accessPath": [
      "listLicenseKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/license-keys/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "benefit_id",
      "status",
      "page",
      "limit"
    ],
    "description": "List License Keys",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "benefit_id": "Filter by benefit ID.",
      "status": "Filter by license key status.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100."
    }
  },
  "getLicenseKey": {
    "accessPath": [
      "getLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/license-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get License Key"
  },
  "updateLicenseKey": {
    "accessPath": [
      "updateLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "usage",
      "limit_activations",
      "limit_usage",
      "expires_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/license-keys/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update License Key"
  },
  "rotateLicenseKey": {
    "accessPath": [
      "rotateLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/license-keys/{id}/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rotate License Key"
  },
  "getActivation": {
    "accessPath": [
      "getActivation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/license-keys/{id}/activations/{activation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "activation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Activation"
  },
  "validateLicenseKey": {
    "accessPath": [
      "validateLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "key",
      "organization_id",
      "activation_id",
      "benefit_id",
      "customer_id",
      "increment_usage",
      "conditions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/license-keys/validate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate License Key"
  },
  "activateLicenseKey": {
    "accessPath": [
      "activateLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "key",
      "organization_id",
      "label",
      "conditions",
      "meta"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/license-keys/activate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Activate License Key"
  },
  "deactivateLicenseKey": {
    "accessPath": [
      "deactivateLicenseKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "key",
      "organization_id",
      "activation_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/license-keys/deactivate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Deactivate License Key"
  },
  "listOrders": {
    "accessPath": [
      "listOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/orders/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "product_id",
      "product_billing_type",
      "discount_id",
      "customer_id",
      "external_customer_id",
      "checkout_id",
      "subscription_id",
      "status",
      "created_after",
      "created_before",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Orders",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "product_id": "Filter by product ID.",
      "product_billing_type": "Filter by product billing type. `recurring` will filter data corresponding to subscriptions creations or renewals. `one_time` will filter data corresponding to one-time purchases.",
      "discount_id": "Filter by discount ID.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by customer external ID.",
      "checkout_id": "Filter by checkout ID.",
      "subscription_id": "Filter by subscription ID.",
      "status": "Filter by order status.",
      "created_after": "Only include orders created after this date",
      "created_before": "Only include orders created before this date",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "createOrder": {
    "accessPath": [
      "createOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_field_data",
      "metadata",
      "organization_id",
      "currency",
      "amount",
      "units",
      "description",
      "customer_id",
      "product_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/orders/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Order"
  },
  "getOrder": {
    "accessPath": [
      "getOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/orders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Order",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "updateOrder": {
    "accessPath": [
      "updateOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "billing_name",
      "billing_address"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/orders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Order",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "finalizeOrder": {
    "accessPath": [
      "finalizeOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "payment_method_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/orders/{id}/finalize",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Finalize Order",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "getOrderInvoice": {
    "accessPath": [
      "getOrderInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/orders/{id}/invoice",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Order Invoice",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "generateOrderInvoice": {
    "accessPath": [
      "generateOrderInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/orders/{id}/invoice",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Generate Order Invoice",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "getOrderReceipt": {
    "accessPath": [
      "getOrderReceipt"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/orders/{id}/receipt",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Order Receipt",
    "parameterDescriptions": {
      "id": "The order ID."
    }
  },
  "listOrganizations": {
    "accessPath": [
      "listOrganizations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "slug",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Organizations",
    "parameterDescriptions": {
      "slug": "Filter by slug.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "createOrganization": {
    "accessPath": [
      "createOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "slug",
      "avatar_url",
      "legal_entity",
      "email",
      "website",
      "socials",
      "details",
      "country",
      "feature_settings",
      "subscription_settings",
      "customer_email_settings",
      "customer_portal_settings",
      "default_presentment_currency",
      "default_tax_behavior"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/organizations/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Organization"
  },
  "getOrganization": {
    "accessPath": [
      "getOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/organizations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Organization"
  },
  "updateOrganization": {
    "accessPath": [
      "updateOrganization"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "avatar_url",
      "email",
      "website",
      "socials",
      "details",
      "country",
      "feature_settings",
      "subscription_settings",
      "customer_email_settings",
      "customer_portal_settings",
      "dispute_settings",
      "default_presentment_currency",
      "default_tax_behavior",
      "sso_enforced",
      "embed_hosts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/organizations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Organization"
  },
  "listDiscounts": {
    "accessPath": [
      "listDiscounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/discounts/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "query",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Discounts",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "query": "Filter by name.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "createDiscount": {
    "accessPath": [
      "createDiscount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/discounts/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Discount"
  },
  "getDiscount": {
    "accessPath": [
      "getDiscount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/discounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Discount",
    "parameterDescriptions": {
      "id": "The discount ID."
    }
  },
  "updateDiscount": {
    "accessPath": [
      "updateDiscount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "name",
      "code",
      "starts_at",
      "ends_at",
      "max_redemptions",
      "max_redemptions_per_customer",
      "duration",
      "duration_in_months",
      "type",
      "amounts",
      "basis_points",
      "products",
      "amount",
      "currency"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/discounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Discount",
    "parameterDescriptions": {
      "id": "The discount ID."
    }
  },
  "deleteDiscount": {
    "accessPath": [
      "deleteDiscount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/discounts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Discount",
    "parameterDescriptions": {
      "id": "The discount ID."
    }
  },
  "listMeters": {
    "accessPath": [
      "listMeters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meters/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "query",
      "is_archived",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Meters",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "query": "Filter by name.",
      "is_archived": "Filter on archived meters.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "createMeter": {
    "accessPath": [
      "createMeter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "name",
      "unit",
      "custom_label",
      "custom_multiplier",
      "filter",
      "aggregation",
      "organization_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/meters/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Meter"
  },
  "getMeter": {
    "accessPath": [
      "getMeter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meters/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Meter",
    "parameterDescriptions": {
      "id": "The meter ID."
    }
  },
  "updateMeter": {
    "accessPath": [
      "updateMeter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "name",
      "unit",
      "custom_label",
      "custom_multiplier",
      "filter",
      "aggregation",
      "is_archived"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/meters/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Meter",
    "parameterDescriptions": {
      "id": "The meter ID."
    }
  },
  "getMeterQuantities": {
    "accessPath": [
      "getMeterQuantities"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meters/{id}/quantities",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_timestamp",
      "end_timestamp",
      "interval",
      "timezone",
      "customer_id",
      "external_customer_id",
      "customer_aggregation_function",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "Get Meter Quantities",
    "parameterDescriptions": {
      "id": "The meter ID.",
      "start_timestamp": "Start timestamp.",
      "end_timestamp": "End timestamp.",
      "interval": "Interval between two timestamps.",
      "timezone": "Timezone to use for the timestamps. Default is UTC.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by external customer ID.",
      "customer_aggregation_function": "If set, will first compute the quantities per customer before aggregating them using the given function. If not set, the quantities will be aggregated across all events.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "listBenefits": {
    "accessPath": [
      "listBenefits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/benefits/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "type",
      "id",
      "exclude_id",
      "query",
      "page",
      "limit",
      "sorting",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject"
      }
    },
    "description": "List Benefits",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "type": "Filter by benefit type.",
      "id": "Filter by benefit IDs.",
      "exclude_id": "Exclude benefits with these IDs.",
      "query": "Filter by description.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order.",
      "metadata": "Filter by metadata key-value pairs. It uses the `deepObject` style, e.g. `?metadata[key]=value`."
    }
  },
  "createBenefit": {
    "accessPath": [
      "createBenefit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/benefits/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Benefit"
  },
  "getBenefit": {
    "accessPath": [
      "getBenefit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/benefits/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Benefit"
  },
  "updateBenefit": {
    "accessPath": [
      "updateBenefit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/benefits/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Benefit"
  },
  "deleteBenefit": {
    "accessPath": [
      "deleteBenefit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/benefits/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Benefit"
  },
  "listBenefitFiles": {
    "accessPath": [
      "listBenefitFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/benefits/{id}/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit"
    ],
    "description": "List Benefit Files",
    "parameterDescriptions": {
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100."
    }
  },
  "listBenefitGrants": {
    "accessPath": [
      "listBenefitGrants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/benefits/{id}/grants",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "is_granted",
      "customer_id",
      "member_id",
      "page",
      "limit"
    ],
    "description": "List Benefit Grants",
    "parameterDescriptions": {
      "is_granted": "Filter by granted status. If `true`, only granted benefits will be returned. If `false`, only revoked benefits will be returned. ",
      "customer_id": "Filter by customer.",
      "member_id": "Filter by member.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100."
    }
  },
  "listPayments": {
    "accessPath": [
      "listPayments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/payments/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "checkout_id",
      "order_id",
      "customer_id",
      "status",
      "method",
      "customer_email",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Payments",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "checkout_id": "Filter by checkout ID.",
      "order_id": "Filter by order ID.",
      "customer_id": "Filter by customer ID.",
      "status": "Filter by payment status.",
      "method": "Filter by payment method.",
      "customer_email": "Filter by customer email.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "getPayment": {
    "accessPath": [
      "getPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/payments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Payment",
    "parameterDescriptions": {
      "id": "The payment ID."
    }
  },
  "listRefunds": {
    "accessPath": [
      "listRefunds"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/refunds/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id",
      "organization_id",
      "order_id",
      "subscription_id",
      "customer_id",
      "external_customer_id",
      "succeeded",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Refunds",
    "parameterDescriptions": {
      "id": "Filter by refund ID.",
      "organization_id": "Filter by organization ID.",
      "order_id": "Filter by order ID.",
      "subscription_id": "Filter by subscription ID.",
      "customer_id": "Filter by customer ID.",
      "external_customer_id": "Filter by customer external ID.",
      "succeeded": "Filter by `succeeded`.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "createRefund": {
    "accessPath": [
      "createRefund"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "order_id",
      "reason",
      "amount",
      "comment",
      "revoke_benefits"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/refunds/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Refund"
  },
  "listWebhookEndpoints": {
    "accessPath": [
      "listWebhookEndpoints"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "page",
      "limit"
    ],
    "description": "List Webhook Endpoints",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100."
    }
  },
  "createWebhookEndpoint": {
    "accessPath": [
      "createWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "name",
      "api_version",
      "format",
      "events",
      "organization_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks/endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Webhook Endpoint"
  },
  "getWebhookEndpoint": {
    "accessPath": [
      "getWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/endpoints/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Webhook Endpoint",
    "parameterDescriptions": {
      "id": "The webhook endpoint ID."
    }
  },
  "updateWebhookEndpoint": {
    "accessPath": [
      "updateWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "name",
      "api_version",
      "format",
      "events",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/webhooks/endpoints/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Webhook Endpoint",
    "parameterDescriptions": {
      "id": "The webhook endpoint ID."
    }
  },
  "deleteWebhookEndpoint": {
    "accessPath": [
      "deleteWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/webhooks/endpoints/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Webhook Endpoint",
    "parameterDescriptions": {
      "id": "The webhook endpoint ID."
    }
  },
  "resetWebhookEndpointSecret": {
    "accessPath": [
      "resetWebhookEndpointSecret"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/webhooks/endpoints/{id}/secret",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reset Webhook Endpoint Secret",
    "parameterDescriptions": {
      "id": "The webhook endpoint ID."
    }
  },
  "listWebhookDeliveries": {
    "accessPath": [
      "listWebhookDeliveries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/deliveries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "endpoint_id",
      "start_timestamp",
      "end_timestamp",
      "succeeded",
      "query",
      "http_code_class",
      "event_type",
      "page",
      "limit"
    ],
    "description": "List Webhook Deliveries",
    "parameterDescriptions": {
      "endpoint_id": "Filter by webhook endpoint ID.",
      "start_timestamp": "Filter deliveries after this timestamp.",
      "end_timestamp": "Filter deliveries before this timestamp.",
      "succeeded": "Filter by delivery success status.",
      "query": "Query to filter webhook deliveries.",
      "http_code_class": "Filter by HTTP response code class (2xx, 3xx, 4xx, 5xx).",
      "event_type": "Filter by webhook event type.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100."
    }
  },
  "redeliverWebhookEvent": {
    "accessPath": [
      "redeliverWebhookEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks/events/{id}/redeliver",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Redeliver Webhook Event",
    "parameterDescriptions": {
      "id": "The webhook event ID."
    }
  },
  "listCheckoutLinks": {
    "accessPath": [
      "listCheckoutLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/checkout-links/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "organization_id",
      "product_id",
      "page",
      "limit",
      "sorting"
    ],
    "description": "List Checkout Links",
    "parameterDescriptions": {
      "organization_id": "Filter by organization ID.",
      "product_id": "Filter by product ID.",
      "page": "Page number, defaults to 1.",
      "limit": "Size of a page, defaults to 10. Maximum is 100.",
      "sorting": "Sorting criterion. Several criteria can be used simultaneously and will be applied in order. Add a minus sign `-` before the criteria name to sort by descending order."
    }
  },
  "createCheckoutLink": {
    "accessPath": [
      "createCheckoutLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/checkout-links/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Checkout Link"
  },
  "getCheckoutLink": {
    "accessPath": [
      "getCheckoutLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/checkout-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Checkout Link",
    "parameterDescriptions": {
      "id": "The checkout link ID."
    }
  },
  "updateCheckoutLink": {
    "accessPath": [
      "updateCheckoutLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "trial_interval",
      "trial_interval_count",
      "metadata",
      "products",
      "label",
      "allow_discount_codes",
      "require_billing_address",
      "discount_id",
      "seats",
      "units",
      "success_url",
      "return_url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/checkout-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Checkout Link",
    "parameterDescriptions": {
      "id": "The checkout link ID."
    }
  },
  "deleteCheckoutLink": {
    "accessPath": [
      "deleteCheckoutLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/checkout-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Checkout Link",
    "parameterDescriptions": {
      "id": "The checkout link ID."
    }
  }
} satisfies ToolRuntimeMetadataMap;
