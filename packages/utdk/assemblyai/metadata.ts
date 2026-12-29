import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "uploadFile": {
    "accessPath": [
      "uploadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/octet-stream",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/upload",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a media file"
  },
  "listTranscripts": {
    "accessPath": [
      "listTranscripts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "status",
      "created_on",
      "before_id",
      "after_id",
      "throttled_only"
    ],
    "description": "List transcripts",
    "parameterDescriptions": {
      "limit": "Maximum amount of transcripts to retrieve",
      "status": "Filter by transcript status",
      "created_on": "Only get transcripts created on this date",
      "before_id": "Get transcripts that were created before this transcript ID",
      "after_id": "Get transcripts that were created after this transcript ID",
      "throttled_only": "Only get throttled transcripts, overrides the status filter"
    }
  },
  "createTranscript": {
    "accessPath": [
      "createTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Transcribe audio"
  },
  "getTranscript": {
    "accessPath": [
      "getTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript"
    }
  },
  "deleteTranscript": {
    "accessPath": [
      "deleteTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/transcript/{transcript_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript"
    }
  },
  "getSubtitles": {
    "accessPath": [
      "getSubtitles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}/{subtitle_format}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id",
      "subtitle_format"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "chars_per_caption"
    ],
    "description": "Get subtitles for transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript",
      "subtitle_format": "The format of the captions",
      "chars_per_caption": "The maximum number of characters per caption"
    }
  },
  "getTranscriptSentences": {
    "accessPath": [
      "getTranscriptSentences"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}/sentences",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get sentences in transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript"
    }
  },
  "getTranscriptParagraphs": {
    "accessPath": [
      "getTranscriptParagraphs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}/paragraphs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get paragraphs in transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript"
    }
  },
  "wordSearch": {
    "accessPath": [
      "wordSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}/word-search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "words"
    ],
    "encodings": {
      "query:words": {
        "explode": false
      }
    },
    "description": "Search words in transcript",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript",
      "words": "Keywords to search for"
    }
  },
  "getRedactedAudio": {
    "accessPath": [
      "getRedactedAudio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/transcript/{transcript_id}/redacted-audio",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transcript_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get redacted audio",
    "parameterDescriptions": {
      "transcript_id": "ID of the transcript"
    }
  }
} satisfies ToolRuntimeMetadataMap;
