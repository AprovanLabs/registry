import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listTailnetDevices": {
    "accessPath": [
      "listTailnetDevices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/devices",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "<field>=<value> filters"
    ],
    "description": "List tailnet devices",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "fields": "Optionally controls whether the response returns **all** fields or only a predefined subset of fields.\nCurrently, there are two supported options:\n\n- **`all`:** return all fields in the response\n- **`default`:** return the following fields\n  - `addresses`\n  - `id`\n  - `nodeId`\n  - `user`\n  - `name`\n  - `hostname`\n  - `clientVersion`\n  - `updateAvailable`\n  - `os`\n  - `created`\n  - `connectedToControl`\n  - `lastSeen`\n  - `keyExpiryDisabled`\n  - `expires`\n  - `authorized`\n  - `isExternal`\n  - `machineKey`\n  - `nodeKey`\n  - `blocksIncomingConnections`\n  - `tailnetLockKey`\n  - `tailnetLockError`\n  - `tags`\n  - `isEphemeral`\n\nIf the `fields` parameter is not supplied, then the default (limited fields) option is used.\n",
      "<field>=<value> filters": "This endpoint supports server-side filtering of devices by specifying one\nor more filters in the form `<field>=<value>`. Fields must be a top-level\ndevice property - e.g. `isEphemeral`, `tags`, `hostname`, etc. Values are\nmatched as _exact_ matches. Properties with simple types (strings, numbers,\ndates, etc) and lists are supported. Properties that are complex objects\n(e.g. `clientConnectivity`) are not supported. When multiple parameters are\nprovided, the server performs a logical `AND` across all filter parameters\nbefore returning results. For example,\n`isEphemeral=true&tags=tag:prod&tags=tag:subnetrouter` would return devices\nwhere `isEphemeral` is `true` and `tags` contains both `tag:prod` and\n`tag:subnetrouter`.\n"
    }
  },
  "deleteTailnet": {
    "accessPath": [
      "deleteTailnet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tailnet/{tailnet}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a tailnet",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "batchUpdateCustomDevicePostureAttributes": {
    "accessPath": [
      "batchUpdateCustomDevicePostureAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "nodes",
      "comment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/device-attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Batch update custom device posture attributes",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getDevice": {
    "accessPath": [
      "getDevice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/device/{deviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get a device",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n",
      "fields": "Optionally controls whether the response returns **all** fields or only a predefined subset of fields.\nCurrently, there are two supported options:\n\n- **`all`:** return all fields in the response\n- **`default`:** return the following fields\n  - `addresses`\n  - `id`\n  - `nodeId`\n  - `user`\n  - `name`\n  - `hostname`\n  - `clientVersion`\n  - `updateAvailable`\n  - `os`\n  - `created`\n  - `connectedToControl`\n  - `lastSeen`\n  - `keyExpiryDisabled`\n  - `expires`\n  - `authorized`\n  - `isExternal`\n  - `machineKey`\n  - `nodeKey`\n  - `blocksIncomingConnections`\n  - `tailnetLockKey`\n  - `tailnetLockError`\n  - `tags`\n  - `isEphemeral`\n\nIf the `fields` parameter is not supplied, then the default (limited fields) option is used.\n"
    }
  },
  "deleteDevice": {
    "accessPath": [
      "deleteDevice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/device/{deviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a device",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "expireDeviceKey": {
    "accessPath": [
      "expireDeviceKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/expire",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Expire a device's key",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "listDeviceRoutes": {
    "accessPath": [
      "listDeviceRoutes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/device/{deviceId}/routes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List device routes",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "setDeviceRoutes": {
    "accessPath": [
      "setDeviceRoutes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "routes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/routes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set device routes",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "authorizeDevice": {
    "accessPath": [
      "authorizeDevice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "authorized"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/authorized",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Authorize device",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "setDeviceName": {
    "accessPath": [
      "setDeviceName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/name",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set device name",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "setDeviceTags": {
    "accessPath": [
      "setDeviceTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set device tags",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "updateDeviceKey": {
    "accessPath": [
      "updateDeviceKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "keyExpiryDisabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/key",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update device key",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "setDeviceIp": {
    "accessPath": [
      "setDeviceIp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ipv4"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/ip",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set device IPv4 address",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "getDevicePostureAttributes": {
    "accessPath": [
      "getDevicePostureAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/device/{deviceId}/attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get device posture attributes",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "setCustomDevicePostureAttributes": {
    "accessPath": [
      "setCustomDevicePostureAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "value",
      "expiry",
      "comment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/attributes/{attributeKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId",
      "attributeKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set custom device posture attributes",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n",
      "attributeKey": "The name of the posture attribute to set.\nThis must be prefixed with `custom`:\n\nKeys have a maximum length of 128 characters including the namespace,\nand can only contain letters, numbers, underscores, and colon.\n\nKeys are case-sensitive. Keys must be unique,\nbut are checked for uniqueness in a case-insensitive manner.\nFor example, `custom:MyAttribute` and `custom:myattribute` cannot both be set within a single tailnet.\n\nAll values for a given key need to be of the same type,\nwhich is determined when the first value is written for a given key.\nFor example, `custom:myattribute` cannot have a numeric value (`87`) for one node and a string value (`\"78\"`)\nfor another node within the same tailnet.\n"
    }
  },
  "deleteCustomDevicePostureAttributes": {
    "accessPath": [
      "deleteCustomDevicePostureAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/device/{deviceId}/attributes/{attributeKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId",
      "attributeKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete custom device posture attributes",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n",
      "attributeKey": "The name of the posture attribute to set.\nThis must be prefixed with `custom`:\n\nKeys have a maximum length of 128 characters including the namespace,\nand can only contain letters, numbers, underscores, and colon.\n\nKeys are case-sensitive. Keys must be unique,\nbut are checked for uniqueness in a case-insensitive manner.\nFor example, `custom:MyAttribute` and `custom:myattribute` cannot both be set within a single tailnet.\n\nAll values for a given key need to be of the same type,\nwhich is determined when the first value is written for a given key.\nFor example, `custom:myattribute` cannot have a numeric value (`87`) for one node and a string value (`\"78\"`)\nfor another node within the same tailnet.\n"
    }
  },
  "listDeviceInvites": {
    "accessPath": [
      "listDeviceInvites"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/device/{deviceId}/device-invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List device invites",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "createDeviceInvites": {
    "accessPath": [
      "createDeviceInvites"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device/{deviceId}/device-invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create device invites",
    "parameterDescriptions": {
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "listUserInvites": {
    "accessPath": [
      "listUserInvites"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/user-invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List user invites",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "createUserInvites": {
    "accessPath": [
      "createUserInvites"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/user-invites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create user invites",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getUserInvite": {
    "accessPath": [
      "getUserInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/user-invites/{userInviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a user invite",
    "parameterDescriptions": {
      "userInviteId": "ID of the user invite."
    }
  },
  "deleteUserInvite": {
    "accessPath": [
      "deleteUserInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/user-invites/{userInviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a user invite",
    "parameterDescriptions": {
      "userInviteId": "ID of the user invite."
    }
  },
  "resendUserInvite": {
    "accessPath": [
      "resendUserInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/user-invites/{userInviteId}/resend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resend a user invite",
    "parameterDescriptions": {
      "userInviteId": "ID of the user invite."
    }
  },
  "getDeviceInvite": {
    "accessPath": [
      "getDeviceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/device-invites/{deviceInviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a device invite",
    "parameterDescriptions": {
      "deviceInviteId": "ID of the device invite."
    }
  },
  "deleteDeviceInvite": {
    "accessPath": [
      "deleteDeviceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/device-invites/{deviceInviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a device invite",
    "parameterDescriptions": {
      "deviceInviteId": "ID of the device invite."
    }
  },
  "resendDeviceInvite": {
    "accessPath": [
      "resendDeviceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device-invites/{deviceInviteId}/resend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "deviceInviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resend a device invite",
    "parameterDescriptions": {
      "deviceInviteId": "ID of the device invite."
    }
  },
  "acceptDeviceInvite": {
    "accessPath": [
      "acceptDeviceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "invite"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/device-invites/-/accept",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Accept a device invite"
  },
  "listConfigurationAuditLogs": {
    "accessPath": [
      "listConfigurationAuditLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "actor",
      "target",
      "event"
    ],
    "description": "List configuration audit logs",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "start": "The start of the time window for which to retrieve logs, in RFC 3339 format.",
      "end": "The end of the time window for which to retrieve logs, in RFC 3339 format.",
      "actor": "List of filters on actors, either exact actor IDs or a wildcard search on login name or display name indicated as `~search`.",
      "target": "List of target elements for which to filter, attempts to match any part of any of the targets to any of the given strings.",
      "event": "List of events for which to filter."
    }
  },
  "listNetworkFlowLogs": {
    "accessPath": [
      "listNetworkFlowLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/network",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end"
    ],
    "description": "List network flow logs",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "start": "The start of the time window for which to retrieve logs, in RFC 3339 format.",
      "end": "The end of the time window for which to retrieve logs, in RFC 3339 format."
    }
  },
  "getLogStreamingStatus": {
    "accessPath": [
      "getLogStreamingStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/{logType}/stream/status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "logType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get log streaming status",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "logType": "The type of log."
    }
  },
  "getLogStreamingConfiguration": {
    "accessPath": [
      "getLogStreamingConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/{logType}/stream",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "logType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get log streaming configuration",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "logType": "The type of log."
    }
  },
  "setLogStreamingConfiguration": {
    "accessPath": [
      "setLogStreamingConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "logType",
      "destinationType",
      "url",
      "user",
      "uploadPeriodMinutes",
      "compressionFormat",
      "token",
      "s3Bucket",
      "s3Region",
      "s3KeyPrefix",
      "s3AuthenticationType",
      "s3AccessKeyId",
      "s3SecretAccessKey",
      "s3RoleArn",
      "gcsBucket",
      "gcsKeyPrefix",
      "gcsScopes",
      "gcsCredentials"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/{logType}/stream",
    "pathConflictKeys": [
      "logType"
    ],
    "pathParameterKeys": [
      "tailnet",
      "logType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "argumentNames": {
      "path:logType": "pathLogType"
    },
    "description": "Set log streaming configuration",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "logType": "The type of log."
    }
  },
  "disableLogStreaming": {
    "accessPath": [
      "disableLogStreaming"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/logging/{logType}/stream",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "logType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disable log streaming",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "logType": "The type of log."
    }
  },
  "getAwsExternalId": {
    "accessPath": [
      "getAwsExternalId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reusable"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/aws-external-id",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or get AWS external id",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "validateAwsExternalId": {
    "accessPath": [
      "validateAwsExternalId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "roleArn"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/aws-external-id/{id}/validate-aws-trust-policy",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate external ID integration with IAM role trust policy",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "id": "The AWS external ID to validate."
    }
  },
  "listDnsNameservers": {
    "accessPath": [
      "listDnsNameservers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/nameservers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List DNS nameservers",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "setDnsNameservers": {
    "accessPath": [
      "setDnsNameservers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "dns"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/nameservers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set DNS nameservers",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getDnsPreferences": {
    "accessPath": [
      "getDnsPreferences"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/preferences",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get DNS preferences",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "setDnsPreferences": {
    "accessPath": [
      "setDnsPreferences"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "magicDNS"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/preferences",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set DNS preferences",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "listDnsSearchPaths": {
    "accessPath": [
      "listDnsSearchPaths"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/searchpaths",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List DNS search paths",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "setDnsSearchPaths": {
    "accessPath": [
      "setDnsSearchPaths"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "searchPaths"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/searchpaths",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set DNS search paths",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getSplitDns": {
    "accessPath": [
      "getSplitDns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/split-dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get split DNS",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "setSplitDns": {
    "accessPath": [
      "setSplitDns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/split-dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set split DNS",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "updateSplitDns": {
    "accessPath": [
      "updateSplitDns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/split-dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update split DNS",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getDnsConfiguration": {
    "accessPath": [
      "getDnsConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get DNS configuration",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "setDnsConfiguration": {
    "accessPath": [
      "setDnsConfiguration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "nameservers",
      "splitDNS",
      "searchPaths",
      "preferences"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/dns/configuration",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set DNS configuration",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "listTailnetKeys": {
    "accessPath": [
      "listTailnetKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "all"
    ],
    "description": "List tailnet keys",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "all": "If set to true, this will return all auth keys, API access tokens and OAuth clients for the tailnet."
    }
  },
  "createKey": {
    "accessPath": [
      "createKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "keyType",
      "description",
      "capabilities",
      "expirySeconds",
      "scopes",
      "tags",
      "issuer",
      "subject",
      "audience",
      "customClaimRules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/keys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an auth key or trust credential",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getKey": {
    "accessPath": [
      "getKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/keys/{keyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "keyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get key",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "keyId": "The id of the key.\nThe key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).\n"
    }
  },
  "setKey": {
    "accessPath": [
      "setKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "keyType",
      "description",
      "scopes",
      "tags",
      "issuer",
      "subject",
      "audience",
      "customClaimRules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/keys/{keyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "keyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set key",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "keyId": "The id of the key.\nThe key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).\n"
    }
  },
  "deleteKey": {
    "accessPath": [
      "deleteKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/keys/{keyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "keyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete key",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "keyId": "The id of the key.\nThe key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).\n"
    }
  },
  "getPolicyFile": {
    "accessPath": [
      "getPolicyFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Accept"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/acl",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "details"
    ],
    "description": "Get policy file",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "Accept": "Response is encoded as JSON if `application/json` is requested, otherwise HuJSON will be returned.",
      "details": "Request a detailed description of the tailnet policy file by providing `details=true` in the URL query string.\nSupplying any other value for `details`, or not sending the param, is treated as sending `details=false`.\nIf using this, do not supply an `Accept` parameter in the header.\n\nThe response will contain a JSON object with the fields:\n- `acl`: a base64-encoded string representation of the huJSON format.\n- `warnings`: array of strings for syntactically valid but nonsensical entries.\n- `errors`: an array of strings for parsing failures.\n"
    }
  },
  "setPolicyFile": {
    "accessPath": [
      "setPolicyFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Accept",
      "If-Match"
    ],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/acl",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set policy file",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "Accept": "Response is encoded as JSON if `application/json` is requested, otherwise HuJSON will be returned.",
      "If-Match": "This is a safety mechanism to avoid overwriting other users' updates to the tailnet policy file.\n\n- Set the `If-Match` value to that of the `ETag` header returned in a `GET` request to `/api/v2/tailnet/{tailnet}/acl`.\n  Tailscale compares the `ETag` value in your request to that of the current tailnet file and only replaces the file if there's a match.\n  (A mismatch indicates that another update has been made to the file.) For example: `-H \"If-Match: \\\"e0b2816b418\\\"\"`.\n- Alternately, set the `If-Match` value to `ts-default` to ensure that the policy file is replaced *only if the current policy file is still the untouched default created automatically* for each tailnet.\n  For example: `-H \"If-Match: \\\"ts-default\\\"\"`.\n"
    }
  },
  "previewRuleMatches": {
    "accessPath": [
      "previewRuleMatches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/acl/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "previewFor"
    ],
    "description": "Preview rule matches",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "type": "Specify for which type of resource (user or IP port) matching rules are to be fetched.\nRead about [previewing changes in the admin console](https://tailscale.com/docs/features/tailnet-policy-file/manage-tailnet-policies#preview-changes).\n\nOAuth Scope: `policy_file:read`.\n",
      "previewFor": "- If `type` is `user`, provide the email of a valid user with registered machines.\n- If `type` is `ipport`, provide an IP address + port: `10.0.0.1:80`.\n\nThe supplied policy file is queried with this parameter to determine which rules match.\n"
    }
  },
  "validateAndTestPolicyFile": {
    "accessPath": [
      "validateAndTestPolicyFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/acl/validate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Validate and test policy file",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getPostureIntegrations": {
    "accessPath": [
      "getPostureIntegrations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/posture/integrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all posture integrations",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "createPostureIntegration": {
    "accessPath": [
      "createPostureIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "provider",
      "cloudId",
      "clientId",
      "tenantId",
      "clientSecret"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/posture/integrations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a posture integration",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getPostureIntegration": {
    "accessPath": [
      "getPostureIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/posture/integrations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a posture integration",
    "parameterDescriptions": {
      "id": "Unique identifier for a posture integration."
    }
  },
  "updatePostureIntegration": {
    "accessPath": [
      "updatePostureIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "provider",
      "cloudId",
      "clientId",
      "tenantId",
      "clientSecret"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/posture/integrations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a posture integration",
    "parameterDescriptions": {
      "id": "Unique identifier for a posture integration."
    }
  },
  "deletePostureIntegration": {
    "accessPath": [
      "deletePostureIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/posture/integrations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a posture integration",
    "parameterDescriptions": {
      "id": "Unique identifier for a posture integration."
    }
  },
  "listUsers": {
    "accessPath": [
      "listUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "role"
    ],
    "description": "List users",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "type": "Allows for filtering the output by user type.\n",
      "role": "Allows for filtering the output by user role. Learn more about [user roles](/docs/reference/user-roles).\n"
    }
  },
  "getUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/users/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a user",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "updateUserRole": {
    "accessPath": [
      "updateUserRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/{userId}/role",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update user role",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "approveUser": {
    "accessPath": [
      "approveUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/{userId}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve a user",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "suspendUser": {
    "accessPath": [
      "suspendUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/{userId}/suspend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Suspend a user",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "restoreUser": {
    "accessPath": [
      "restoreUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/{userId}/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore a user",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "deleteUser": {
    "accessPath": [
      "deleteUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/users/{userId}/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a user",
    "parameterDescriptions": {
      "userId": "ID of the user.\n"
    }
  },
  "getContacts": {
    "accessPath": [
      "getContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get contacts",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "updateContact": {
    "accessPath": [
      "updateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/contacts/{contactType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "contactType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update contact",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "contactType": "Type of contact."
    }
  },
  "resendContactVerificationEmail": {
    "accessPath": [
      "resendContactVerificationEmail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/contacts/{contactType}/resend-verification-email",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "contactType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resend verification email",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "contactType": "Type of contact."
    }
  },
  "listWebhooks": {
    "accessPath": [
      "listWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhooks",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpointUrl",
      "providerType",
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/webhooks/{endpointId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "endpointId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get webhook",
    "parameterDescriptions": {
      "endpointId": "ID for the webhook endpoint.\n"
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/webhooks/{endpointId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "endpointId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update webhook",
    "parameterDescriptions": {
      "endpointId": "ID for the webhook endpoint.\n"
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/webhooks/{endpointId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "endpointId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete webhook",
    "parameterDescriptions": {
      "endpointId": "ID for the webhook endpoint.\n"
    }
  },
  "testWebhook": {
    "accessPath": [
      "testWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/webhooks/{endpointId}/test",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "endpointId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Test a webhook",
    "parameterDescriptions": {
      "endpointId": "ID for the webhook endpoint.\n"
    }
  },
  "rotateWebhookSecret": {
    "accessPath": [
      "rotateWebhookSecret"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/webhooks/{endpointId}/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "endpointId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rotate webhook secret",
    "parameterDescriptions": {
      "endpointId": "ID for the webhook endpoint.\n"
    }
  },
  "getTailnetSettings": {
    "accessPath": [
      "getTailnetSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get tailnet settings",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "updateTailnetSettings": {
    "accessPath": [
      "updateTailnetSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "aclsExternallyManagedOn",
      "aclsExternalLink",
      "adminConsoleSessionTimeoutMinutes",
      "devicesApprovalOn",
      "devicesAutoUpdatesOn",
      "devicesKeyDurationDays",
      "usersApprovalOn",
      "usersRoleAllowedToJoinExternalTailnets",
      "networkFlowLoggingOn",
      "routeSelection",
      "postureIdentityCollectionOn",
      "httpsEnabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update tailnet settings",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "listServices": {
    "accessPath": [
      "listServices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all Services",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getService": {
    "accessPath": [
      "getService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a Service",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n"
    }
  },
  "updateService": {
    "accessPath": [
      "updateService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "addrs",
      "name",
      "displayName",
      "comment",
      "ports",
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a Service",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n"
    }
  },
  "deleteService": {
    "accessPath": [
      "deleteService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Service",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n"
    }
  },
  "listServiceHosts": {
    "accessPath": [
      "listServiceHosts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}/devices",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List devices hosting a Service",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n"
    }
  },
  "getServiceDeviceApproval": {
    "accessPath": [
      "getServiceDeviceApproval"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName",
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get approval status of Service on a device",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n",
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "updateServiceDeviceApproval": {
    "accessPath": [
      "updateServiceDeviceApproval"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "approved"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "serviceName",
      "deviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update approval status of Service on a device",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "serviceName": "The unique name of a Service. The name should be prefixed with \"svc:\". It should be unique\nacross the tailnet, so names already used for a machine cannot be reused for a Service.\n",
      "deviceId": "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.\n"
    }
  },
  "listOAuthApps": {
    "accessPath": [
      "listOAuthApps"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/oauth-apps",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List OAuth apps",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "createOAuthApp": {
    "accessPath": [
      "createOAuthApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "redirectURIs",
      "scopes",
      "allowedNodeAttributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/oauth-apps",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an OAuth app",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n"
    }
  },
  "getOAuthApp": {
    "accessPath": [
      "getOAuthApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/oauth-apps/{appId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "appId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get OAuth app",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "appId": "The ID of the OAuth app.\n"
    }
  },
  "updateOAuthApp": {
    "accessPath": [
      "updateOAuthApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "redirectURIs",
      "scopes",
      "allowedNodeAttributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/oauth-apps/{appId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "appId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update OAuth app",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "appId": "The ID of the OAuth app.\n"
    }
  },
  "deleteOAuthApp": {
    "accessPath": [
      "deleteOAuthApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/tailnet/{tailnet}/oauth-apps/{appId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tailnet",
      "appId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete OAuth app",
    "parameterDescriptions": {
      "tailnet": "The tailnet ID. \n\nTailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.\n\nWhen specifying a tailnet in the API, you can:\n\n- Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.\n  This is the best option for most users.\n  Your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/-/...\"\n  ```\n\n- Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**\n  page of the Tailscale admin console.\n\n  For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:\n\n  ```sh\n  curl \"https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/...\"\n  ```\n\n  Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).\n",
      "appId": "The ID of the OAuth app.\n"
    }
  },
  "listOrganizationTailnets": {
    "accessPath": [
      "listOrganizationTailnets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/organizations/{organization}/tailnets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List tailnets",
    "parameterDescriptions": {
      "organization": "The organization identifier.\n\nUse a dash (`-`) to reference the organization of the access token being used to make the API call.\n",
      "limit": "Maximum number of tailnets to return per page; defaults to the maximum of 100.",
      "cursor": "Opaque pagination cursor from a previous response."
    }
  },
  "createOrganizationTailnet": {
    "accessPath": [
      "createOrganizationTailnet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "displayName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/organizations/{organization}/tailnets",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a tailnet",
    "parameterDescriptions": {
      "organization": "The organization identifier.\n\nUse a dash (`-`) to reference the organization of the access token being used to make the API call.\n"
    }
  }
} satisfies ToolRuntimeMetadataMap;
