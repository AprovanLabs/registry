import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "ListSipTrunks": {
    "accessPath": [
      "listSipTrunks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sip-trunk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "starting_after",
      "ending_before",
      "trunk_name",
      "description",
      "enabled"
    ],
    "description": "/sip-trunk",
    "parameterDescriptions": {
      "limit": "Max results (1-100, default 20).",
      "trunk_name": "Substring match.",
      "description": "Substring match."
    }
  },
  "CreateSipTrunk": {
    "accessPath": [
      "createSipTrunk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "trunk_name",
      "description",
      "room_template",
      "notification",
      "trunk_config",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sip-trunk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-trunk"
  },
  "GetSipTrunk": {
    "accessPath": [
      "getSipTrunk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sip-trunk/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-trunk/{id}"
  },
  "UpdateSipTrunk": {
    "accessPath": [
      "updateSipTrunk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "room_template",
      "notification",
      "trunk_config",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/sip-trunk/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-trunk/{id}"
  },
  "DeleteSipTrunk": {
    "accessPath": [
      "deleteSipTrunk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/sip-trunk/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-trunk/{id}"
  },
  "ListSipClients": {
    "accessPath": [
      "listSipClients"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sip-clients",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "/sip-clients",
    "parameterDescriptions": {
      "limit": "Max results (1-100, default 50).",
      "offset": "Number of results to skip (default 0)."
    }
  },
  "CreateSipClient": {
    "accessPath": [
      "createSipClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "username",
      "password",
      "expires_in_seconds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sip-clients",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-clients"
  },
  "GetSipClient": {
    "accessPath": [
      "getSipClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/sip-clients/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-clients/{username}"
  },
  "DeleteSipClient": {
    "accessPath": [
      "deleteSipClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/sip-clients/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-clients/{username}"
  },
  "RotateSipClient": {
    "accessPath": [
      "rotateSipClient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "password"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/sip-clients/{username}/rotate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/sip-clients/{username}/rotate"
  },
  "ListRooms": {
    "accessPath": [
      "listRooms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/rooms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "ending_before",
      "starting_after"
    ],
    "description": "/rooms",
    "parameterDescriptions": {
      "limit": "Sets the number of rooms listed",
      "ending_before": "Returns room objects created before a provided room  id",
      "starting_after": "Returns room objects created after a provided room id"
    }
  },
  "CreateRoom": {
    "accessPath": [
      "createRoom"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "privacy",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/rooms"
  },
  "GetRoomConfig": {
    "accessPath": [
      "getRoomConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/rooms/{room_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name"
  },
  "SetRoomConfig": {
    "accessPath": [
      "setRoomConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "privacy",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name"
  },
  "DeleteRoom": {
    "accessPath": [
      "deleteRoom"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/rooms/{room_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name"
  },
  "GetRoomPresence": {
    "accessPath": [
      "getRoomPresence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/rooms/{room_name}/presence",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "userId",
      "userName"
    ],
    "description": "rooms/:name/presence",
    "parameterDescriptions": {
      "room_name": "The name of the room",
      "limit": "Sets the number of participants returned.",
      "userId": "Returns presence for the user with the given userId, if available. The userId is specified via a [meeting token](/products/rest-api/meeting-tokens/config#user_id).",
      "userName": "Returns presence for the user with the given name, if available."
    }
  },
  "SendAppMessage": {
    "accessPath": [
      "sendAppMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data",
      "recipient"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/send-app-message",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/send-app-message"
  },
  "GetSessionData": {
    "accessPath": [
      "getSessionData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/rooms/{room_name}/get-session-data",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/get-session-data"
  },
  "SetSessionData": {
    "accessPath": [
      "setSessionData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data",
      "mergeStrategy",
      "keysToDelete"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/set-session-data",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/set-session-data"
  },
  "Eject": {
    "accessPath": [
      "eject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ids",
      "user_ids",
      "ban"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/eject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/eject"
  },
  "UpdatePermissions": {
    "accessPath": [
      "updatePermissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/update-permissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/update-permissions"
  },
  "RoomRecordingsStart": {
    "accessPath": [
      "roomRecordingsStart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "width",
      "height",
      "fps",
      "videoBitrate",
      "audioBitrate",
      "minIdleTimeOut",
      "maxDuration",
      "backgroundColor",
      "instanceId",
      "type",
      "layout",
      "dataOutputs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/recordings/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/recordings/start"
  },
  "RoomRecordingsUpdate": {
    "accessPath": [
      "roomRecordingsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "width",
      "height",
      "fps",
      "videoBitrate",
      "audioBitrate",
      "minIdleTimeOut",
      "maxDuration",
      "backgroundColor",
      "instanceId",
      "type",
      "layout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/recordings/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/recordings/update"
  },
  "RoomRecordingsUpdateRawTracks": {
    "accessPath": [
      "roomRecordingsUpdateRawTracks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "participants",
      "instanceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/recordings/update-raw-tracks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/recordings/update-raw-tracks"
  },
  "RoomRecordingsStop": {
    "accessPath": [
      "roomRecordingsStop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/recordings/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/recordings/stop"
  },
  "RoomLivestreamingStart": {
    "accessPath": [
      "roomLivestreamingStart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "width",
      "height",
      "fps",
      "videoBitrate",
      "audioBitrate",
      "minIdleTimeOut",
      "maxDuration",
      "backgroundColor",
      "instanceId",
      "type",
      "layout",
      "dataOutputs",
      "rtmpUrl",
      "endpoints"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/live-streaming/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/live-streaming/start"
  },
  "RoomLivestreamingUpdate": {
    "accessPath": [
      "roomLivestreamingUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "width",
      "height",
      "fps",
      "videoBitrate",
      "audioBitrate",
      "minIdleTimeOut",
      "maxDuration",
      "backgroundColor",
      "instanceId",
      "type",
      "layout",
      "dataOutputs",
      "rtmpUrl",
      "endpoints"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/live-streaming/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/live-streaming/update"
  },
  "RoomLivestreamingAddEndpoints": {
    "accessPath": [
      "roomLivestreamingAddEndpoints"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoints",
      "instanceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/live-streaming/add-endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/live-streaming/add-endpoints"
  },
  "RoomLivestreamingRemoveEndpoints": {
    "accessPath": [
      "roomLivestreamingRemoveEndpoints"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoints",
      "instanceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/live-streaming/remove-endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/live-streaming/remove-endpoints"
  },
  "RoomLivestreamingStop": {
    "accessPath": [
      "roomLivestreamingStop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/live-streaming/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/live-streaming/stop"
  },
  "RoomTranscriptionStart": {
    "accessPath": [
      "roomTranscriptionStart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "language",
      "model",
      "tier",
      "profanity_filter",
      "punctuate",
      "endpointing",
      "redact",
      "extra",
      "includeRawResponse",
      "instanceId",
      "participants",
      "transcription_geo"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/transcription/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/transcription/start"
  },
  "RoomTranscriptionUpdate": {
    "accessPath": [
      "roomTranscriptionUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instanceId",
      "participants"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/transcription/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/transcription/update"
  },
  "RoomTranscriptionStop": {
    "accessPath": [
      "roomTranscriptionStop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instanceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/transcription/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/transcription/stop"
  },
  "RoomDialOutStart": {
    "accessPath": [
      "roomDialOutStart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sipUri",
      "phoneNumber",
      "extension",
      "waitBeforeExtensionDialSec",
      "displayName",
      "userId",
      "callerId",
      "callerName",
      "video",
      "videoSettings",
      "provider",
      "codecs",
      "permissions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/dialOut/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/dialOut/start"
  },
  "RoomDialOutSendDTMF": {
    "accessPath": [
      "roomDialOutSendDtmf"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sessionId",
      "tones",
      "digitDurationMs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/dialOut/sendDTMF",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/dialOut/sendDTMF"
  },
  "RoomDialOutStop": {
    "accessPath": [
      "roomDialOutStop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sessionId",
      "sipHeaders"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/dialOut/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/dialOut/stop"
  },
  "RoomDialInStop": {
    "accessPath": [
      "roomDialInStop"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sessionId",
      "scope",
      "sipHeaders"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/dialIn/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/dialIn/stop"
  },
  "RoomSipCallTransfer": {
    "accessPath": [
      "roomSipCallTransfer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sessionId",
      "toEndPoint",
      "sipHeaders",
      "callerId",
      "callerName",
      "waitBeforeExtensionDialSec",
      "extension"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/sipCallTransfer",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/sipCallTransfer"
  },
  "RoomSipRefer": {
    "accessPath": [
      "roomSipRefer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sessionId",
      "toEndPoint",
      "sipHeaders"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rooms/{room_name}/sipRefer",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "room_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "rooms/:name/sipRefer"
  },
  "CreateMeetingToken": {
    "accessPath": [
      "createMeetingToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/meeting-tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "meeting-tokens"
  },
  "ValidateMeetingToken": {
    "accessPath": [
      "validateMeetingToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meeting-tokens/{meeting_token}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_token"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ignoreNbf"
    ],
    "description": "meeting-tokens/:meeting_token",
    "parameterDescriptions": {
      "ignoreNbf": "Ignore the `nbf` in a JWT, if given"
    }
  },
  "ListRecordings": {
    "accessPath": [
      "listRecordings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/recordings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "ending_before",
      "starting_after",
      "room_name"
    ],
    "description": "/recordings"
  },
  "TestOciBucket": {
    "accessPath": [
      "testOciBucket"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/recordings/test-oci-bucket",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "property",
      "roomName"
    ],
    "description": "/recordings/test-oci-bucket",
    "parameterDescriptions": {
      "property": "Which bucket property to test. Defaults to `recordings_bucket`.",
      "roomName": "Test the property set on this room instead of the domain-level property. There is no fallback to the domain configuration: if the room does not set the property, the request returns a `400`."
    }
  },
  "GetRecordingInfo": {
    "accessPath": [
      "getRecordingInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/recordings/{recording_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "recordings/:id"
  },
  "DeleteRecording": {
    "accessPath": [
      "deleteRecording"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/recordings/{recording_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "recordings/:id"
  },
  "GetRecordingLink": {
    "accessPath": [
      "getRecordingLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/recordings/{recording_id}/access-link",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "valid_for_secs"
    ],
    "description": "recordings/:id/access-link",
    "parameterDescriptions": {
      "valid_for_secs": "How long the returned `download_link` remains valid, in seconds. Accepts 900 (15 minutes) through 43200 (12 hours). A value outside that range returns a `400`.\n\nRead the response's `expires` field rather than adding `valid_for_secs` to the current time. `expires` is the Unix timestamp at which the link stops working, and it is authoritative when Daily grants a shorter lifetime than the one requested.\n\nRecordings stored in your own Amazon S3 bucket have a maximum link lifetime of 3600 seconds. A larger `valid_for_secs` still returns a `200`, with `expires` set one hour out and `validity_capped` set to `true`. Request a new link when you need the file again. Recordings in Daily storage and in customer-owned OCI Object Storage buckets are not affected. See [Custom S3 storage](/docs/guides/features/recording/custom-s3-storage#download-link-lifetime)."
    }
  },
  "ListTranscript": {
    "accessPath": [
      "listTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "ending_before",
      "starting_after",
      "roomId",
      "room_name",
      "mtgSessionId"
    ],
    "description": "/transcript"
  },
  "GetTranscriptInfo": {
    "accessPath": [
      "getTranscriptInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/transcript/{transcriptId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcriptId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "transcript/:transcriptId"
  },
  "DeleteTranscript": {
    "accessPath": [
      "deleteTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/transcript/{transcriptId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcriptId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "transcript/:id"
  },
  "GetTranscriptLink": {
    "accessPath": [
      "getTranscriptLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/transcript/{transcriptId}/access-link",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcriptId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "transcript/:id/access-link"
  },
  "ListDomainDialinConfigs": {
    "accessPath": [
      "listDomainDialinConfigs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/domain-dialin-config",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "ending_before",
      "starting_after",
      "phone_number",
      "phone_numbers",
      "sip_username",
      "name_prefix",
      "type"
    ],
    "encodings": {
      "query:phone_numbers": {
        "explode": false
      }
    },
    "description": "/domain-dialin-config",
    "parameterDescriptions": {
      "phone_numbers": "a comma separated list of phone numbers to filter by. The filter will match any phone number that contains the provided numbers as a substring (partial match).",
      "sip_username": "The sip username associated with this dial-in config (only the username part of the sip uri)",
      "type": "The type of dial-in config. It can be pinless_dialin or pin_dialin."
    }
  },
  "CreateDomainDialConfigInfo": {
    "accessPath": [
      "createDomainDialConfigInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "phone_number",
      "name_prefix",
      "hmac",
      "room_creation_api",
      "hold_music_url",
      "timeout_config",
      "ivr_greeting"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/domain-dialin-config",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "create new config"
  },
  "GetDomainDialinConfigInfo": {
    "accessPath": [
      "getDomainDialinConfigInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/domain-dialin-config/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "domain-dialin-config/:id"
  },
  "UpdateDomainDialConfigInfo": {
    "accessPath": [
      "updateDomainDialConfigInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "phone_number",
      "name_prefix",
      "hmac",
      "room_creation_api",
      "hold_music_url",
      "timeout_config",
      "ivr_greeting"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/domain-dialin-config/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "domain-dialin-config/:id"
  },
  "DeleteDomainDialinConfig": {
    "accessPath": [
      "deleteDomainDialinConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/domain-dialin-config/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "domain-dialin-config/:id"
  },
  "GetWebhooks": {
    "accessPath": [
      "getWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/webhooks"
  },
  "CreateWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "basicAuth",
      "retryType",
      "eventTypes",
      "hmac"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/webhooks"
  },
  "GetWebhookConfig": {
    "accessPath": [
      "getWebhookConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "webhooks/:id"
  },
  "UpdateWebhookConfig": {
    "accessPath": [
      "updateWebhookConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "basicAuth",
      "retryType",
      "eventTypes",
      "hmac"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "webhooks/:id"
  },
  "DeleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "webhooks/:id"
  },
  "GetMeetingInfo": {
    "accessPath": [
      "getMeetingInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meetings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "room",
      "timeframe_start",
      "timeframe_end",
      "limit",
      "starting_after",
      "ending_before",
      "ongoing",
      "no_participants"
    ],
    "description": "/meetings",
    "parameterDescriptions": {
      "room": "A room name to filter meetings by. May be repeated (e.g. ?room=a&room=b) to filter by multiple rooms, up to a maximum of 100."
    }
  },
  "GetIndividualMeetingInfo": {
    "accessPath": [
      "getIndividualMeetingInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meetings/{meeting}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/meetings/:meeting",
    "parameterDescriptions": {
      "meeting": "the ID of the meeting session"
    }
  },
  "GetMeetingParticipants": {
    "accessPath": [
      "getMeetingParticipants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/meetings/{meeting}/participants",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "joined_after",
      "joined_before"
    ],
    "description": "/meetings/:meeting/participants",
    "parameterDescriptions": {
      "meeting": "the ID of the meeting session",
      "limit": "the largest number of participant records to return",
      "joined_after": "limit to participants who joined after the given participant, identified by `participant_id`",
      "joined_before": "limit to participants who joined before the given participant, identified by `participant_id`"
    }
  },
  "ListLogs": {
    "accessPath": [
      "listLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includeLogs",
      "includeMetrics",
      "userSessionId",
      "mtgSessionId",
      "logLevel",
      "order",
      "startTime",
      "endTime",
      "limit",
      "offset"
    ],
    "description": "/logs",
    "parameterDescriptions": {
      "includeLogs": "If true, you get a \"logs\" array in the results",
      "includeMetrics": "If true, results have \"metrics\" array",
      "userSessionId": "Filters by this user ID (aka \"participant ID\"). Required if `mtgSessionId` is not present in the request",
      "mtgSessionId": "Filters by this Session ID. Required if `userSessionId` is not present in the request",
      "logLevel": "Filters by the given log level name",
      "order": "ASC or DESC, case insensitive",
      "startTime": "A JS timestamp (ms since epoch in UTC)",
      "endTime": "A JS timestamp (ms since epoch), defaults to the current time",
      "limit": "Limit the number of logs and/or metrics returned",
      "offset": "Number of records to skip before returning results"
    }
  },
  "ListAPILogs": {
    "accessPath": [
      "listApiLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/api",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "starting_after",
      "ending_before",
      "limit",
      "source",
      "url"
    ],
    "description": "/logs/api",
    "parameterDescriptions": {
      "starting_after": "Given the log ID, will return all records after that ID. See [pagination docs](/docs/rest-api#pagination)",
      "ending_before": "Given the log ID, will return all records before that ID. See [pagination docs](/docs/rest-api#pagination)",
      "limit": "Limit the number of logs and/or metrics returned",
      "source": "The source of the given logs, either `\"api\"` or `\"webhook\"`",
      "url": "Either the webhook server URL, or the API endpoint that was logged"
    }
  },
  "GetPresence": {
    "accessPath": [
      "getPresence"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/presence",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/presence"
  },
  "BatchRoomCreate": {
    "accessPath": [
      "batchRoomCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "rooms"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/batch/rooms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/batch/rooms"
  },
  "BatchRoomDelete": {
    "accessPath": [
      "batchRoomDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/batch/rooms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/batch/rooms"
  },
  "ListAvailableNumbers": {
    "accessPath": [
      "listAvailableNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/list-available-numbers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "areacode",
      "region",
      "city",
      "contains",
      "starts_with",
      "ends_with"
    ],
    "description": "/list-available-numbers",
    "parameterDescriptions": {
      "areacode": "An areacode to search within.",
      "region": "A region or state to search within. Must be an ISO 3166-2 alpha-2 code, i.e. CA for California. Cannot be used in combination with areacode.",
      "city": "A specific City to search within. Example, New York. The string must be url encoded because it is a url parameter. Must be used in combination with region. Cannot be used in combination with areacode, starts_with, contains, or ends_with.",
      "contains": "A string of 3 to 7 digits that should appear somewhere in the number.",
      "starts_with": "A string of 3 to 7 digits that should be used as the start of a number. Cannot be used in combination with contains or ends_with.",
      "ends_with": "A string of 3 to 7 digits that should be used as the end of a number. Cannot be used in combination with starts_with or contains."
    }
  },
  "PurchasedPhoneNumbers": {
    "accessPath": [
      "purchasedPhoneNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/purchased-phone-numbers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "ending_before",
      "starting_after",
      "filter_name",
      "filter_number"
    ],
    "description": "/purchased-phone-numbers"
  },
  "BuyPhoneNumber": {
    "accessPath": [
      "buyPhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "number"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/buy-phone-number",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/buy-phone-number"
  },
  "ReleasePhoneNumber": {
    "accessPath": [
      "releasePhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/release-phone-number/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "release-phone-number/:id"
  },
  "PinlessCallUpdate": {
    "accessPath": [
      "pinlessCallUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "callId",
      "callDomain",
      "sipUri"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/dialin/pinlessCallUpdate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "/dialin/pinlessCallUpdate"
  },
  "GetDomainConfig": {
    "accessPath": [
      "getDomainConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get domain configuration"
  },
  "SetDomainConfig": {
    "accessPath": [
      "setDomainConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set domain configuration"
  }
} satisfies ToolRuntimeMetadataMap;
