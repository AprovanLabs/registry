import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "account.get": {
    "accessPath": [
      "accountGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/account",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the authenticated account"
  },
  "collections.list": {
    "accessPath": [
      "collectionsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/collections",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List collections of models"
  },
  "collections.get": {
    "accessPath": [
      "collectionsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/collections/{collection_slug}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection_slug"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a collection of models",
    "parameterDescriptions": {
      "collection_slug": "The slug of the collection, like `super-resolution` or `image-restoration`. See [replicate.com/collections](https://replicate.com/collections).\n"
    }
  },
  "deployments.list": {
    "accessPath": [
      "deploymentsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/deployments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List deployments"
  },
  "deployments.create": {
    "accessPath": [
      "deploymentsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "hardware",
      "max_instances",
      "min_instances",
      "model",
      "name",
      "version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/deployments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a deployment"
  },
  "deployments.get": {
    "accessPath": [
      "deploymentsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/deployments/{deployment_owner}/{deployment_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deployment_owner",
      "deployment_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a deployment",
    "parameterDescriptions": {
      "deployment_owner": "The name of the user or organization that owns the deployment.\n",
      "deployment_name": "The name of the deployment.\n"
    }
  },
  "deployments.update": {
    "accessPath": [
      "deploymentsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "hardware",
      "max_instances",
      "min_instances",
      "version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/deployments/{deployment_owner}/{deployment_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deployment_owner",
      "deployment_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a deployment",
    "parameterDescriptions": {
      "deployment_owner": "The name of the user or organization that owns the deployment.\n",
      "deployment_name": "The name of the deployment.\n"
    }
  },
  "deployments.delete": {
    "accessPath": [
      "deploymentsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/deployments/{deployment_owner}/{deployment_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deployment_owner",
      "deployment_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a deployment",
    "parameterDescriptions": {
      "deployment_owner": "The name of the user or organization that owns the deployment.\n",
      "deployment_name": "The name of the deployment.\n"
    }
  },
  "deployments.predictions.create": {
    "accessPath": [
      "deploymentsPredictionsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input",
      "stream",
      "webhook",
      "webhook_events_filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Prefer",
      "Cancel-After"
    ],
    "method": "POST",
    "routeTemplate": "/v1/deployments/{deployment_owner}/{deployment_name}/predictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deployment_owner",
      "deployment_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a prediction using a deployment",
    "parameterDescriptions": {
      "deployment_owner": "The name of the user or organization that owns the deployment.\n",
      "deployment_name": "The name of the deployment.\n",
      "Prefer": "Leave the request open and wait for the model to finish generating output. Set to `wait=n` where n is a number of seconds between 1 and 60.\n\nSee [sync mode](https://replicate.com/docs/topics/predictions/create-a-prediction#sync-mode) for more information.\n",
      "Cancel-After": "The maximum time the prediction can run before it is automatically canceled. The lifetime is measured from when the prediction is created.\n\nThe duration can be specified as string with an optional unit suffix:\n- `s` for seconds (e.g., `30s`, `90s`)\n- `m` for minutes (e.g., `5m`, `15m`)\n- `h` for hours (e.g., `1h`, `2h30m`)\n- defaults to seconds if no unit suffix is provided (e.g. `30` is the same as `30s`)\n\nYou can combine units for more precision (e.g., `1h30m45s`).\n\nThe minimum allowed duration is 5 seconds.\n"
    }
  },
  "files.list": {
    "accessPath": [
      "filesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List files"
  },
  "files.create": {
    "accessPath": [
      "filesCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "filename",
      "metadata",
      "type"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a file"
  },
  "files.get": {
    "accessPath": [
      "filesGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a file",
    "parameterDescriptions": {
      "file_id": "The ID of the file to get"
    }
  },
  "files.delete": {
    "accessPath": [
      "filesDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a file",
    "parameterDescriptions": {
      "file_id": "The ID of the file to delete"
    }
  },
  "files.download": {
    "accessPath": [
      "filesDownload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}/download",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "owner",
      "expiry",
      "signature"
    ],
    "description": "Download a file",
    "parameterDescriptions": {
      "file_id": "The ID of the file to download",
      "owner": "The username of the user or organization that uploaded the file",
      "expiry": "A Unix timestamp with expiration date of this download URL",
      "signature": "A base64-encoded HMAC-SHA256 checksum of the string '{owner} {id} {expiry}' generated with the Files API signing secret"
    }
  },
  "hardware.list": {
    "accessPath": [
      "hardwareList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/hardware",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List available hardware for models"
  },
  "models.list": {
    "accessPath": [
      "modelsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sort_by",
      "sort_direction"
    ],
    "description": "List public models",
    "parameterDescriptions": {
      "sort_by": "Field to sort models by. Defaults to `latest_version_created_at`.\n",
      "sort_direction": "Sort direction. Defaults to `desc` (descending, newest first).\n"
    }
  },
  "models.create": {
    "accessPath": [
      "modelsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cover_image_url",
      "description",
      "github_url",
      "hardware",
      "license_url",
      "name",
      "owner",
      "paper_url",
      "visibility"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a model"
  },
  "models.get": {
    "accessPath": [
      "modelsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a model",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.update": {
    "accessPath": [
      "modelsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "github_url",
      "license_url",
      "paper_url",
      "readme",
      "weights_url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update metadata for a model",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.delete": {
    "accessPath": [
      "modelsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a model",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.examples.list": {
    "accessPath": [
      "modelsExamplesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/examples",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List examples for a model",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.predictions.create": {
    "accessPath": [
      "modelsPredictionsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input",
      "stream",
      "webhook",
      "webhook_events_filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Prefer",
      "Cancel-After"
    ],
    "method": "POST",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/predictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a prediction using an official model",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n",
      "Prefer": "Leave the request open and wait for the model to finish generating output. Set to `wait=n` where n is a number of seconds between 1 and 60.\n\nSee [sync mode](https://replicate.com/docs/topics/predictions/create-a-prediction#sync-mode) for more information.\n",
      "Cancel-After": "The maximum time the prediction can run before it is automatically canceled. The lifetime is measured from when the prediction is created.\n\nThe duration can be specified as string with an optional unit suffix:\n- `s` for seconds (e.g., `30s`, `90s`)\n- `m` for minutes (e.g., `5m`, `15m`)\n- `h` for hours (e.g., `1h`, `2h30m`)\n- defaults to seconds if no unit suffix is provided (e.g. `30` is the same as `30s`)\n\nYou can combine units for more precision (e.g., `1h30m45s`).\n\nThe minimum allowed duration is 5 seconds.\n"
    }
  },
  "models.readme.get": {
    "accessPath": [
      "modelsReadmeGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/readme",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a model's README",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.versions.list": {
    "accessPath": [
      "modelsVersionsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List model versions",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n"
    }
  },
  "models.versions.get": {
    "accessPath": [
      "modelsVersionsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/versions/{version_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name",
      "version_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a model version",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n",
      "version_id": "The ID of the version.\n"
    }
  },
  "models.versions.delete": {
    "accessPath": [
      "modelsVersionsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/versions/{version_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name",
      "version_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a model version",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n",
      "version_id": "The ID of the version.\n"
    }
  },
  "trainings.create": {
    "accessPath": [
      "trainingsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "destination",
      "input",
      "webhook",
      "webhook_events_filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/models/{model_owner}/{model_name}/versions/{version_id}/trainings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_owner",
      "model_name",
      "version_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a training",
    "parameterDescriptions": {
      "model_owner": "The name of the user or organization that owns the model.\n",
      "model_name": "The name of the model.\n",
      "version_id": "The ID of the version.\n"
    }
  },
  "predictions.list": {
    "accessPath": [
      "predictionsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/predictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "created_after",
      "created_before",
      "source"
    ],
    "description": "List predictions",
    "parameterDescriptions": {
      "created_after": "Include only predictions created at or after this date-time, in ISO 8601 format.",
      "created_before": "Include only predictions created before this date-time, in ISO 8601 format.",
      "source": "Filter predictions by how they were created. Currently only `web` is supported.\n\nIf no value is set, the API returns predictions from both API and web sources.\n\nWhen filtering by `source=web`, results are limited to predictions created in the last 14 days.\n"
    }
  },
  "predictions.create": {
    "accessPath": [
      "predictionsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input",
      "stream",
      "version",
      "webhook",
      "webhook_events_filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Prefer",
      "Cancel-After"
    ],
    "method": "POST",
    "routeTemplate": "/v1/predictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a prediction",
    "parameterDescriptions": {
      "Prefer": "Leave the request open and wait for the model to finish generating output. Set to `wait=n` where n is a number of seconds between 1 and 60.\n\nSee [sync mode](https://replicate.com/docs/topics/predictions/create-a-prediction#sync-mode) for more information.\n",
      "Cancel-After": "The maximum time the prediction can run before it is automatically canceled. The lifetime is measured from when the prediction is created.\n\nThe duration can be specified as string with an optional unit suffix:\n- `s` for seconds (e.g., `30s`, `90s`)\n- `m` for minutes (e.g., `5m`, `15m`)\n- `h` for hours (e.g., `1h`, `2h30m`)\n- defaults to seconds if no unit suffix is provided (e.g. `30` is the same as `30s`)\n\nYou can combine units for more precision (e.g., `1h30m45s`).\n\nThe minimum allowed duration is 5 seconds.\n"
    }
  },
  "predictions.get": {
    "accessPath": [
      "predictionsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/predictions/{prediction_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "prediction_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a prediction",
    "parameterDescriptions": {
      "prediction_id": "The ID of the prediction to get.\n"
    }
  },
  "predictions.cancel": {
    "accessPath": [
      "predictionsCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/predictions/{prediction_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "prediction_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a prediction",
    "parameterDescriptions": {
      "prediction_id": "The ID of the prediction to cancel.\n"
    }
  },
  "search": {
    "accessPath": [
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "limit"
    ],
    "description": "Search models, collections, and docs (beta)",
    "parameterDescriptions": {
      "query": "The search query string",
      "limit": "Maximum number of model results to return (1-50, defaults to 20)"
    }
  },
  "trainings.list": {
    "accessPath": [
      "trainingsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/trainings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List trainings"
  },
  "trainings.get": {
    "accessPath": [
      "trainingsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/trainings/{training_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "training_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a training",
    "parameterDescriptions": {
      "training_id": "The ID of the training to get.\n"
    }
  },
  "trainings.cancel": {
    "accessPath": [
      "trainingsCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/trainings/{training_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "training_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a training",
    "parameterDescriptions": {
      "training_id": "The ID of the training you want to cancel.\n"
    }
  },
  "webhooks.default.secret.get": {
    "accessPath": [
      "webhooksDefaultSecretGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/default/secret",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the signing secret for the default webhook"
  }
} satisfies ToolRuntimeMetadataMap;
