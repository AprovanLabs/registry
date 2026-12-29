import type { DailyStreamingEndpoint, DailyStreamingLayoutConfig, DisableRtmpGeoFallback, DomainDialinConfigCreateReq, DomainDialinConfigInfoRes, EnableAdaptiveSimulcast, EnableMeshSfu, EnableMultipartyAdaptiveSimulcast, EnableTerseLogging, EnableTranscriptionStorage, EnforceUniqueUserIds, Geo, MeetingParticipantsGetRes, MeetingsMeetingGetRes, Permissions, PinDialin, PinlessDialin, Properties, RecordingsBucket, RecordingsTemplate, RoomProperties, RoomsRoomNameGetRes, RoomsRoomNamePresenceGetRes, RtmpGeo, SfuSwitchover, SignedRecordingLink, SignedTranscriptLink, SipVideoSettings, TranscriptionBucket, TranscriptionTemplate, Webhook } from "./schemas.js";

export type DailyClient = {
  /**
   * List the SIP trunks for your domain (paginated).
   */
  listSipTrunks: (input: {
    /** Max results (1-100, default 20). */
    limit?: number;
    starting_after?: string;
    ending_before?: string;
    /** Substring match. */
    trunk_name?: string;
    /** Substring match. */
    description?: string;
    enabled?: boolean;
  }) => Promise<{ total_count?: number; data?: ({ id?: string; description?: string; trunk_name?: string; sip_uri?: string; enabled?: boolean; config?: { [key: string]: unknown } })[] }>;

  /**
   * Create a SIP trunk for your domain. Returns the `sip_uri` to point your carrier at, plus the generated `hmac`. `notification.webhook_url` is required and must be LIVE: create sends a signed one-shot `sip_trunk.test` POST that must return 2xx, or the create fails with 400. A trunk must be gated by `allowed_ips`/`credential` or explicitly `is_open: true`.
   */
  createSipTrunk: (input: {
    /** Lowercase alphanumeric, 3-63 chars, no hyphens; the combined `<domain>-<trunk_name>` label must be <= 63 chars. Immutable after create. */
    trunk_name: string;
    /** Free text (max 2048). Echoed to your webhook as trunk.description. */
    description?: string;
    /** Room-creation properties, passed to room create. An optional `sip` block (applied at dial-in start) may set display name, codecs, video_settings, dialin_config, etc. Trunk rooms always use the Daily SIP provider, so `sip.provider`, if set, must be `"daily"`. Absolute `exp`/`nbf` are rejected - use trunk_config.exp_offset. */
    room_template: { [key: string]: unknown };
    notification: { webhook_url: string; hmac?: string };
    trunk_config?: { allowed_ips?: (string)[]; credential?: { username?: string; password?: string }; is_open?: boolean; exp_offset?: number };
    enabled?: boolean;
  }) => Promise<{ id?: string; description?: string; trunk_name?: string; sip_uri?: string; enabled?: boolean; config?: { [key: string]: unknown } }>;

  /**
   * Fetch one SIP trunk by id.
   */
  getSipTrunk: (input: {
    id: string;
  }) => Promise<{ id?: string; description?: string; trunk_name?: string; sip_uri?: string; enabled?: boolean; config?: { [key: string]: unknown } }>;

  /**
   * Update a SIP trunk (partial overlay). `trunk_name` is immutable. In `notification`, `hmac: null` ROTATES the secret (Daily regenerates a fresh one); a value sets it; omit to keep the current one. Any update touching `notification` re-sends the signed `sip_trunk.test` probe (with the final hmac) - the endpoint must return 2xx. `trunk_config.credential: null` clears the credential. Admission must remain valid (gated XOR is_open).
   */
  updateSipTrunk: (input: {
    description?: string;
    room_template?: { [key: string]: unknown };
    notification?: { webhook_url?: string; hmac?: string | null };
    trunk_config?: { allowed_ips?: (string)[]; credential?: { username?: string; password?: string } | null; is_open?: boolean; exp_offset?: number };
    enabled?: boolean;
    id: string;
  }) => Promise<{ id?: string; description?: string; trunk_name?: string; sip_uri?: string; enabled?: boolean; config?: { [key: string]: unknown } }>;

  /**
   * Delete a SIP trunk (and its Kamailio credential, if any).
   */
  deleteSipTrunk: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * List the SIP clients registered for your domain (paginated). Passwords are never returned.
   */
  listSipClients: (input: {
    /** Max results (1-100, default 50). */
    limit?: number;
    /** Number of results to skip (default 0). */
    offset?: number;
  }) => Promise<{ sip_clients?: ({ username?: string; domain?: string; sip_uri?: string; expires_at?: string | null })[]; total?: number; limit?: number; offset?: number }>;

  /**
   * Register a plain SIP client for your domain. Returns the client's SIP URI and a generated `password`, shown ONCE and never returned again. Provide a `username` (a room-style name, optionally suffixed with `.<number>`); supply your own `password` or let one be generated. The client is removed automatically after its TTL: 24 hours by default, or `expires_in_seconds` to choose another (up to 30 days). Subject to a per-domain client limit.
   */
  createSipClient: (input: {
    /** SIP username: letters, digits, '-' and '_' (a room name), optionally followed by .<number> (e.g. myroom.0). Up to 64 chars. Must be unique within your domain. */
    username: string;
    /** Optional. 12-64 chars with at least one letter and one digit. If omitted, a password is generated and returned once in the response. */
    password?: string;
    /** TTL in seconds (60-2592000). The client is removed automatically after it elapses. Defaults to 86400 (24 hours). */
    expires_in_seconds?: number;
  }) => Promise<{ username?: string; domain?: string; sip_uri?: string; password?: string; expires_at?: string | null }>;

  /**
   * Fetch one SIP client by username. The password is never returned.
   */
  getSipClient: (input: {
    username: string;
  }) => Promise<{ username?: string; domain?: string; sip_uri?: string; expires_at?: string | null }>;

  /**
   * Delete a SIP client. After deletion it can no longer register or place calls.
   */
  deleteSipClient: (input: {
    username: string;
  }) => Promise<{ status?: string }>;

  /**
   * Rotate a SIP client's password. Supply a new `password` or let one be generated; the new password is returned ONCE. The client's SIP URI and expiry are unchanged.
   */
  rotateSipClient: (input: {
    /** Optional. 12-64 chars with at least one letter and one digit. If omitted, a new password is generated. */
    password?: string;
    username: string;
  }) => Promise<{ username?: string; domain?: string; sip_uri?: string; password?: string; expires_at?: string | null }>;

  /**
   * List rooms
   */
  listRooms: (input: {
    /** Sets the number of rooms listed */
    limit?: number;
    /** Returns room objects created before a provided room  id */
    ending_before?: string;
    /** Returns room objects created after a provided room id */
    starting_after?: string;
  }) => Promise<{ total_count?: number; data?: ({ id?: string; name?: string; api_created?: boolean; privacy?: string; url?: string; created_at?: string; config?: { start_video_off?: boolean } })[] }>;

  /**
   * Create a room
   */
  createRoom: (input: {
    name?: string;
    privacy?: string;
    properties?: RoomProperties;
  }) => Promise<{ id?: string; name?: string; api_created?: boolean; privacy?: string; url?: string; created_at?: string; config?: RoomsRoomNameGetRes }>;

  /**
   * Get info about a room
   */
  getRoomConfig: (input: {
    room_name: string;
  }) => Promise<RoomsRoomNameGetRes>;

  /**
   * Set a room's privacy and config properties
   */
  setRoomConfig: (input: {
    privacy?: string;
    properties?: RoomProperties;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Delete a room
   */
  deleteRoom: (input: {
    room_name: string;
  }) => Promise<{ deleted?: boolean; name?: string }>;

  /**
   * Get a presence snapshot for a room
   */
  getRoomPresence: (input: {
    /** The name of the room */
    room_name: string;
    /** Sets the number of participants returned. */
    limit?: number;
    /** Returns presence for the user with the given userId, if available. The userId is specified via a [meeting token](/products/rest-api/meeting-tokens/config#user_id). */
    userId?: string;
    /** Returns presence for the user with the given name, if available. */
    userName?: string;
  }) => Promise<RoomsRoomNamePresenceGetRes>;

  /**
   * Send a message to participants in a room
   */
  sendAppMessage: (input: {
    /** A javascript object that can be serialized into JSON. Data sent must be within the 4kb size limit. */
    data?: { [key: string]: unknown };
    /** Determines who will recieve the message. It can be either a participant session_id, or `*`. The `*` value is the default, and means that the message is a "broadcast" message intended for all participants. */
    recipient?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Gets meeting session data
   */
  getSessionData: (input: {
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Sets meeting session data
   */
  setSessionData: (input: {
    /** A javascript object that can be serialized into JSON. Defaults to `{}`. */
    data?: { [key: string]: unknown };
    /** `replace` to replace the existing meeting session data object or `shallow-merge` to merge with it. */
    mergeStrategy?: "replace" | "shallow-merge";
    /** Optional list of keys to delete from the existing meeting session data object when using `shallow-merge`. */
    keysToDelete?: (string)[];
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Ejects participants from a room
   */
  eject: (input: {
    /** List of participant ids (max 100) to eject from the existing meeting session. */
    ids?: (string)[];
    /** List of user_ids (max 100) to eject from the existing meeting session. */
    user_ids?: (string)[];
    /** If true, participants are prevented from (re)joining with the given user_ids. */
    ban?: boolean;
    room_name: string;
  }) => Promise<{ ejectedIds?: (string)[] }>;

  /**
   * Modifies permissions for one or more participants in a room
   */
  updatePermissions: (input: {
    data?: { [key: string]: { hasPresence?: boolean; canSend?: boolean | (string)[]; canReceive?: { [key: string]: unknown }; canAdmin?: boolean | (string)[] } | undefined };
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Start a recording in a room
   */
  roomRecordingsStart: (input: {
    /** Property that specifies the output width of the given stream. */
    width?: number;
    /** Property that specifies the output height of the given stream. */
    height?: number;
    /** Property that specifies the video frame rate per second. */
    fps?: number;
    /** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
    videoBitrate?: number;
    /** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
    audioBitrate?: number;
    /** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be shut down. */
    minIdleTimeOut?: number;
    /** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
    maxDuration?: number;
    /** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
    backgroundColor?: string;
    /** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
    instanceId?: string;
    /** The type of recording that will be started. */
    type?: "cloud" | "cloud-audio-only" | "raw-tracks";
    /** An object specifying the way participants’ videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
    layout?: DailyStreamingLayoutConfig;
    /** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
    dataOutputs?: (string)[];
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Update a recording in a room. To change which participants a raw-tracks recording keeps, use `rooms/:name/recordings/update-raw-tracks`.
   */
  roomRecordingsUpdate: (input: {
    /** Property that specifies the output width of the given stream. */
    width?: number;
    /** Property that specifies the output height of the given stream. */
    height?: number;
    /** Property that specifies the video frame rate per second. */
    fps?: number;
    /** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
    videoBitrate?: number;
    /** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
    audioBitrate?: number;
    /** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be shut down. */
    minIdleTimeOut?: number;
    /** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
    maxDuration?: number;
    /** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
    backgroundColor?: string;
    /** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
    instanceId?: string;
    /** specify type of recording (`cloud`, `raw-tracks`, `local`) to start. Particular recording type must be enabled for the room or domain with enable_recording property. */
    type?: string;
    /** An object specifying the way participants’ videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
    layout?: DailyStreamingLayoutConfig;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Change which participants an active raw-tracks recording keeps. The new selection replaces the current one: a deselected participant's files are finalised, a newly selected participant gets new files, and a participant who joins later is recorded as soon as they match. Entries are participant `session_id` values, `"owners"`, or `"*"`; a missing list means everyone, and an empty list means nobody. `{"video": [], "audio": []}` stops every track: the current files are finalised and the recording keeps running with no tracks until participants are selected again or it is stopped. For an audio-only recording only `audio` is allowed.
   */
  roomRecordingsUpdateRawTracks: (input: {
    /** Who to record. At least one of `video` and `audio` is required. */
    participants: { video?: (string)[]; audio?: (string)[] };
    /** The recording instance to update. Omit to update the default raw-tracks instance. */
    instanceId?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Stop a recording in a room
   */
  roomRecordingsStop: (input: {
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Start a live stream in a room
   */
  roomLivestreamingStart: (input: {
    /** Property that specifies the output width of the given stream. */
    width?: number;
    /** Property that specifies the output height of the given stream. */
    height?: number;
    /** Property that specifies the video frame rate per second. */
    fps?: number;
    /** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
    videoBitrate?: number;
    /** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
    audioBitrate?: number;
    /** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be shut down. */
    minIdleTimeOut?: number;
    /** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
    maxDuration?: number;
    /** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
    backgroundColor?: string;
    /** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
    instanceId?: string;
    /** The type of recording that will be started. */
    type?: "cloud" | "cloud-audio-only" | "raw-tracks";
    /** An object specifying the way participants' videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
    layout?: DailyStreamingLayoutConfig;
    /** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
    dataOutputs?: (string)[];
    rtmpUrl?: string | (string)[];
    endpoints?: (DailyStreamingEndpoint)[];
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Update the layout of a live stream that is running in a room.  The update is asynchronous. A `200` means the request was accepted and forwarded to the live stream, not that it has taken effect. The [`streaming.updated`](/reference/rest-api/webhooks/events/streaming-updated) webhook confirms the request was processed; anything the media server rejects or fails to apply later arrives as a [`streaming.warning`](/reference/rest-api/webhooks/events/streaming-warning) webhook, or as a [`live-streaming-warning`](/reference/daily-js/events/error-events#live-streaming-warning) event in daily-js.
   */
  roomLivestreamingUpdate: (input: {
    /** Property that specifies the output width of the given stream. */
    width?: number;
    /** Property that specifies the output height of the given stream. */
    height?: number;
    /** Property that specifies the video frame rate per second. */
    fps?: number;
    /** Property that specifies the video bitrate for the output video in kilobits per second (kbps). */
    videoBitrate?: number;
    /** Property that specifies the audio bitrate for the output audio in kilobits per second (kbps). */
    audioBitrate?: number;
    /** Amount of time in seconds to wait before ending a recording or live stream when the room is idle (e.g. when all users have muted video and audio). Default: 300 (seconds). Note: Once the timeout has been reached, it typically takes an additional 1-3 minutes for the recording or live stream to be shut down. */
    minIdleTimeOut?: number;
    /** Maximum duration in seconds after which recording/streaming is forcefully stopped. Default: \`15000\` seconds (3 hours). This is a preventive circuit breaker to prevent billing surprises in case a user starts recording/streaming and leaves the room. */
    maxDuration?: number;
    /** Specifies the background color of the stream, formatted as \#rrggbb or \#aarrggbb string. */
    backgroundColor?: string;
    /** UUID for a streaming or recording session. Used when multiple streaming or recording sessions are running for single room. */
    instanceId?: string;
    /** The type of recording that will be started. */
    type?: "cloud" | "cloud-audio-only" | "raw-tracks";
    /** An object specifying the way participants' videos are laid out in the live stream. See given layout configs for description of fields. Preset must be defined. */
    layout?: DailyStreamingLayoutConfig;
    /** Specifies the types of recording-associated data outputs ("event-json", "transcript-webvtt", "chat-webvtt") to start. Value must be an array listing the requested data outputs. */
    dataOutputs?: (string)[];
    rtmpUrl?: string | (string)[];
    endpoints?: (DailyStreamingEndpoint)[];
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Add RTMP destinations to a live stream that is already running in a room. Each `endpoint` must be the `name` of an `rtmp` entry in the room's [`streaming_endpoints`](/reference/rest-api/rooms/config#streaming_endpoints) property; unknown names are rejected with a `400`. This is the REST counterpart of daily-js [`addLiveStreamingEndpoints()`](/reference/daily-js/instance-methods/add-live-streaming-endpoints).  The update is asynchronous. A `200` means the request was accepted and forwarded to the live stream, not that it has taken effect. The [`streaming.updated`](/reference/rest-api/webhooks/events/streaming-updated) webhook confirms the request was processed; anything the media server rejects or fails to apply later arrives as a [`streaming.warning`](/reference/rest-api/webhooks/events/streaming-warning) webhook, or as a [`live-streaming-warning`](/reference/daily-js/events/error-events#live-streaming-warning) event in daily-js.
   */
  roomLivestreamingAddEndpoints: (input: {
    /** The destinations to add or remove. Each `endpoint` is the `name` of an `rtmp` entry in the room's `streaming_endpoints` property. */
    endpoints: (DailyStreamingEndpoint)[];
    /** UUID of the live streaming instance to change. Required when several live streams are running in the room; otherwise the default instance is used. */
    instanceId?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Remove RTMP destinations from a live stream that is running in a room. Each `endpoint` must be the `name` of an `rtmp` entry in the room's [`streaming_endpoints`](/reference/rest-api/rooms/config#streaming_endpoints) property; unknown names are rejected with a `400`. This is the REST counterpart of daily-js [`removeLiveStreamingEndpoints()`](/reference/daily-js/instance-methods/remove-live-streaming-endpoints). A stream cannot be left with no destination: a request that would remove every endpoint is rejected by the media server and reported as a `streaming.warning`; stop the live stream instead.  The update is asynchronous. A `200` means the request was accepted and forwarded to the live stream, not that it has taken effect. The [`streaming.updated`](/reference/rest-api/webhooks/events/streaming-updated) webhook confirms the request was processed; anything the media server rejects or fails to apply later arrives as a [`streaming.warning`](/reference/rest-api/webhooks/events/streaming-warning) webhook, or as a [`live-streaming-warning`](/reference/daily-js/events/error-events#live-streaming-warning) event in daily-js.
   */
  roomLivestreamingRemoveEndpoints: (input: {
    /** The destinations to add or remove. Each `endpoint` is the `name` of an `rtmp` entry in the room's `streaming_endpoints` property. */
    endpoints: (DailyStreamingEndpoint)[];
    /** UUID of the live streaming instance to change. Required when several live streams are running in the room; otherwise the default instance is used. */
    instanceId?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Stop a live stream in a room
   */
  roomLivestreamingStop: (input: {
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Start a transcription in a room
   */
  roomTranscriptionStart: (input: {
    /** See Deepgram's documentation for [`language`](https://developers.deepgram.com/docs/language) */
    language?: string;
    /** See Deepgram's documentation for [`model`](https://developers.deepgram.com/docs/model) */
    model?: string;
    /** This field is deprecated, use `model` instead */
    tier?: string;
    /** See Deepgram's documentation for [`profanity filter`](https://developers.deepgram.com/docs/profanity-filter) */
    profanity_filter?: boolean;
    /** See Deepgram's documentation for [`punctuate`](https://developers.deepgram.com/docs/punctuation) */
    punctuate?: boolean;
    /** See Deepgram's documentation for [`endpointing`](https://developers.deepgram.com/docs/endpointing) */
    endpointing?: number | boolean;
    /** See Deepgram's documentation for [`redact`](https://developers.deepgram.com/docs/redaction) */
    redact?: boolean | (string)[] | (boolean)[];
    /** Specify any Deepgram parameters. See Deepgram's documentation for [available streaming options](https://developers.deepgram.com/docs/features-overview) */
    extra?: { [key: string]: unknown };
    /** Whether Deepgram's raw response should be included in all transcription messages */
    includeRawResponse?: boolean;
    /** A developer provided ID of an instance, which is used for multi-instance transcription. */
    instanceId?: string;
    /** A list of participant IDs to be transcribed. Only the participant IDs included in this array will be processed. */
    participants?: (string)[];
    /** The geographic region where transcription is processed. Set to `eu` to ensure transcription data stays within the European Union. */
    transcription_geo?: "global" | "eu";
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Update the set of participants being transcribed
   */
  roomTranscriptionUpdate: (input: {
    /** instanceId to be updated. */
    instanceId?: string;
    /** A list of participant IDs to be transcribed. Only the participant IDs included in this array will be processed */
    participants?: (string)[];
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Stop a transcription in a room
   */
  roomTranscriptionStop: (input: {
    instanceId?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Start a dial-out in a room
   */
  roomDialOutStart: (input: {
    /** sipUri to call. uri should start with `sip:`. Query parameters appended to the sipUri will appear as SIP Headers in the INTIVE message at the remote SIP endpoint. Headers must start with "X-", e.g. to append a header "myexampleHeader" it is appended to sipUri as "sip:<dialout_sip_uri>?X-header-1=val-1&X-header-2=val-2". */
    sipUri?: string;
    /** phone number to call. number must start with country code e.g `+1` */
    phoneNumber?: string;
    /** the extension to dial after dialed number is connected. e.g. `1234` */
    extension?: string;
    /** number of seconds to wait before dialing the extension, once dialed number is connected. */
    waitBeforeExtensionDialSec?: number;
    /** The sipUri or The phone participant is shown with this name in the web UI. */
    displayName?: string;
    /** userId to assign to the participant. default `userId` is null. */
    userId?: string;
    /** The `id` of a [purchased phone number](/reference/rest-api/phone-numbers/list-purchased) on the domain, not the phone number itself. The phone number associated with this `id` is displayed as the caller ID on the called phone. */
    callerId?: string;
    /** SIP only. The name the called device shows for the incoming call: the display-name of the SIP `From` header. Independent of `displayName`, which names the participant inside the room. Max 70 characters; `"`, `\` and control characters are rejected. Not allowed with `phoneNumber`. A back-to-back user agent (B2BUA) between Daily and the device decides what its own leg shows; see [caller name on the called device](/docs/guides/features/dial-in-dial-out/sip#caller-name-on-the-called-device). */
    callerName?: string;
    /** Enable SIP video in the room, only available for sipUri. */
    video?: boolean;
    videoSettings?: SipVideoSettings;
    /** The SIP provider for this dial-out. Applies to `sipUri` dial-out only. `"daily"` dials the `sipUri` through the Daily SIP provider, the recommended choice for SIP dial-out. A `phoneNumber` dial-out with `"daily"` returns `400`. See [SIP providers](/docs/guides/features/dial-in-dial-out#sip-providers). */
    provider?: "signalwire" | "daily";
    /** Specify the codecs to use for dial-out. */
    codecs?: { audio?: ("OPUS" | "G722" | "PCMU" | "PCMA")[]; video?: ("H264" | "VP8")[] };
    /** Sets which media the dialed participant can receive. */
    permissions?: { canReceive: { [key: string]: unknown } };
    room_name: string;
  }) => Promise<undefined>;

  /**
   * send DTMF digits on the dial-out
   */
  roomDialOutSendDtmf: (input: {
    /** The participant ID of the dialOut session */
    sessionId: string;
    /** Combined string of DTMF tones to send (e.g., "1234#"). Maximum 20 characters. */
    tones: string;
    /** Duration in milliseconds that Daily signals for each DTMF digit. This is not the gap between digits: when several tones are sent in one request over SIP INFO, Daily waits a fixed 100ms between them and that gap is not configurable. Must be between 50 and 2000. The default duration is 500ms. */
    digitDurationMs?: number;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Stop a dial out in a room. A dial-in sessionId returns a 400; use POST /rooms/{room_name}/dialIn/stop to end a dial-in. sipHeaders puts headers on the BYE of a SIP dial-out.
   */
  roomDialOutStop: (input: {
    sessionId?: string;
    /** SIP calls only. Headers for the BYE that ends the call: `User-to-User` or `X-` names to string values. At most 10 headers, each value at most 256 characters. Daily SIP provider only: rejected on the `signalwire` provider. */
    sipHeaders?: { [key: string]: string | undefined };
    room_name: string;
  }) => Promise<undefined>;

  /**
   * Hang up a dial-in call (scope "call") or stop a dial-in session (scope "endpoint"). sipHeaders puts headers on the BYE of a SIP dial-in.
   */
  roomDialInStop: (input: {
    /** The dial-in session, from the dialin.ready or dialin.connected webhook. */
    sessionId: string;
    /** "call" hangs up the connected caller and keeps a SIP dial-in endpoint ready for the next call; "endpoint" stops the dial-in session. */
    scope?: "call" | "endpoint";
    /** SIP calls only. Headers for the BYE that ends the call: `User-to-User` or `X-` names to string values. At most 10 headers, each value at most 256 characters. Daily SIP provider only: rejected on the `signalwire` provider. */
    sipHeaders?: { [key: string]: string | undefined };
    room_name: string;
  }) => Promise<undefined>;

  /**
   * transfer sip/pstn call. Not supported for a session on the Daily SIP provider (`provider: "daily"`); use `sipRefer` for those sessions.
   */
  roomSipCallTransfer: (input: {
    sessionId?: string;
    /** the SIP/phoneNumber endpoint to transfer the call to. */
    toEndPoint?: string;
    /** Call context for the destination, as `{ name: value }`: `User-to-User` or headers named `X-*`. Escaped and added to the destination SIP address; with `/sipRefer` they travel in the REFER's `Refer-To` and the system receiving the REFER decides whether to copy them onto its new call, with `/sipCallTransfer` they are headers on the INVITE to the destination. SIP destinations only. At most 10 headers, each value 1 to 256 characters, 1024 bytes in total once escaped; other header names, Daily's own `X-Daily*` and `X-SignalWire*` headers, and control characters are rejected. See [passing call context](/docs/guides/features/dial-in-dial-out/transfers#passing-call-context). */
    sipHeaders?: { [key: string]: string | undefined };
    /** The `id` of a [purchased phone number](/reference/rest-api/phone-numbers/list-purchased) on the domain, not the phone number itself. The phone number associated with this `id` is displayed as the caller ID on the called phone. */
    callerId?: string;
    /** The name the destination device shows for the incoming call: the display-name of the SIP `From` header. Only valid when `toEndPoint` is a SIP address, and not accepted by `/sipRefer`. Max 70 characters; `"`, `\` and control characters are rejected. A back-to-back user agent (B2BUA) between Daily and the device decides what its own leg shows; see [caller name on the called device](/docs/guides/features/dial-in-dial-out/sip#caller-name-on-the-called-device). */
    callerName?: string;
    /** number of seconds to wait before dialing the extension, once dialed number is connected. */
    waitBeforeExtensionDialSec?: number;
    /** the extension to dial after dialed number is connected. e.g. `1234` */
    extension?: string;
    room_name: string;
  }) => Promise<undefined>;

  /**
   * refer a sip call to other sip endpoint. Works with both SIP providers. An error means the REFER could not be sent. Once it is sent, the result arrives in the [`calltransfer.completed`](/reference/rest-api/webhooks/events/calltransfer-completed) webhook.
   */
  roomSipRefer: (input: {
    sessionId?: string;
    toEndPoint?: string;
    /** Call context for the destination, as `{ name: value }`: `User-to-User` or headers named `X-*`. Escaped and added to the destination SIP address; with `/sipRefer` they travel in the REFER's `Refer-To` and the system receiving the REFER decides whether to copy them onto its new call, with `/sipCallTransfer` they are headers on the INVITE to the destination. SIP destinations only. At most 10 headers, each value 1 to 256 characters, 1024 bytes in total once escaped; other header names, Daily's own `X-Daily*` and `X-SignalWire*` headers, and control characters are rejected. See [passing call context](/docs/guides/features/dial-in-dial-out/transfers#passing-call-context). */
    sipHeaders?: { [key: string]: string | undefined };
    room_name: string;
  }) => Promise<{ error?: string; info?: string }>;

  /**
   * Create a meeting token
   */
  createMeetingToken: (input: {
    properties?: Properties;
  }) => Promise<{ token?: string }>;

  /**
   * Validate meeting tokens
   */
  validateMeetingToken: (input: {
    meeting_token: string;
    /** Ignore the `nbf` in a JWT, if given */
    ignoreNbf?: boolean;
  }) => Promise<{ room_name?: string; is_owner?: boolean; user_name?: string; start_video_off?: boolean; start_audio_off?: boolean; lang?: string }>;

  /**
   * List recordings
   */
  listRecordings: (input: {
    limit?: number;
    ending_before?: string;
    starting_after?: string;
    room_name?: string;
  }) => Promise<{ total_count?: number; data?: ({ id?: string; start_ts?: number; status?: string; max_participants?: number; share_token?: string; s3key?: string; mtgSessionId?: string; storage_provider?: "aws" | "oci" })[] }>;

  /**
   * Verify that an OCI bucket configuration works, by uploading a small test file (`daily-co-test-upload.txt`) to it through the OCI S3 compatibility API.  Unlike S3 buckets, an OCI bucket configuration is **not** checked when you set it — the `Admit` policy may not have propagated yet (see the [custom OCI storage guide](/docs/guides/features/recording/custom-oci-storage)). Setting the property therefore succeeds even when the bucket is not usable, and this endpoint is how you confirm the setup before relying on it.  Only OCI buckets can be tested. Calling this against a bucket whose `storage_provider` is `aws` returns a `400`.  On success the response echoes the tested configuration under a key matching the `property` query parameter — `recordings_bucket` by default, or `transcription_bucket`. A `download_link` and `expires` are returned only when the configuration has `allow_api_access` set to `true`; the link is valid for one hour. Storage credentials are never included in the response.
   */
  testOciBucket: (input: {
    /** Which bucket property to test. Defaults to `recordings_bucket`. */
    property?: "recordings_bucket" | "transcription_bucket";
    /** Test the property set on this room instead of the domain-level property. There is no fallback to the domain configuration: if the room does not set the property, the request returns a `400`. */
    roomName?: string;
  }) => Promise<{ success?: boolean; recordings_bucket?: RecordingsBucket; transcription_bucket?: TranscriptionBucket; test_file_key?: string; download_link?: string; expires?: number }>;

  /**
   * Get info about a recording
   */
  getRecordingInfo: (input: {
    recording_id: string;
  }) => Promise<{ id?: string; room_name?: string; start_ts?: number; status?: "finished" | "in-progress" | "canceled"; max_participants?: number; duration?: number; share_token?: string; s3key?: string; mtgSessionId?: string; tracks?: ({ size?: number; type?: "audio" | "video"; s3key?: string })[]; storage_provider?: "aws" | "oci" }>;

  /**
   * Delete a recording
   */
  deleteRecording: (input: {
    recording_id: string;
  }) => Promise<{ deleted?: boolean; id?: string; s3_bucket?: string; s3_region?: string; s3_key?: string; storage_provider?: "aws" | "oci" }>;

  /**
   * Generate an access link for a recording. The `download_link` is a short-lived signed URL: see the [access links guide](/docs/rest-api/access-links) for more information.
   */
  getRecordingLink: (input: {
    recording_id: string;
    /** How long the returned `download_link` remains valid, in seconds. Accepts 900 (15 minutes) through 43200 (12 hours). A value outside that range returns a `400`.  Read the response's `expires` field rather than adding `valid_for_secs` to the current time. `expires` is the Unix timestamp at which the link stops working, and it is authoritative when Daily grants a shorter lifetime than the one requested.  Recordings stored in your own Amazon S3 bucket have a maximum link lifetime of 3600 seconds. A larger `valid_for_secs` still returns a `200`, with `expires` set one hour out and `validity_capped` set to `true`. Request a new link when you need the file again. Recordings in Daily storage and in customer-owned OCI Object Storage buckets are not affected. See [Custom S3 storage](/docs/guides/features/recording/custom-s3-storage#download-link-lifetime). */
    valid_for_secs?: number;
  }) => Promise<{ download_link?: SignedRecordingLink; expires?: number; storage_provider?: "aws" | "oci"; validity_capped?: boolean }>;

  /**
   * List transcripts
   */
  listTranscript: (input: {
    limit?: number;
    ending_before?: string;
    starting_after?: string;
    roomId?: string;
    room_name?: string;
    mtgSessionId?: string;
  }) => Promise<{ total_count?: number; data?: ({ transcriptId?: string; domainId?: string; roomId?: string; mtgSessionId?: string; status?: "t_finished" | "t_in_progress" | "t_error" | "t_deleted"; isVttAvailable?: boolean; duration?: number; created_at?: string; updated_at?: string })[] }>;

  /**
   * Get info about a Transcript
   */
  getTranscriptInfo: (input: {
    transcriptId: string;
  }) => Promise<{ transcriptId?: string; domainId?: string; roomId?: string; mtgSessionId?: string; status?: "t_finished" | "t_in_progress" | "t_error" | "t_deleted"; isVttAvailable?: boolean; duration?: number; outParams?: { s3key?: string; bucket?: string; region?: string; storage_provider?: "aws" | "oci" }; error?: string; created_at?: string; updated_at?: string }>;

  /**
   * Delete a transcript
   */
  deleteTranscript: (input: {
    transcriptId: string;
  }) => Promise<{ transcriptId?: string; domainId?: string; roomId?: string; mtgSessionId?: string; status?: "t_finished" | "t_in_progress" | "t_error" | "t_deleted"; isVttAvailable?: boolean; duration?: number; outParams?: { s3key?: string; bucket?: string; region?: string; storage_provider?: "aws" | "oci" }; created_at?: string }>;

  /**
   * Generate an access link for a transcript. The `link` is a short-lived signed URL: see the [access links guide](/docs/rest-api/access-links) for more information.
   */
  getTranscriptLink: (input: {
    transcriptId: string;
  }) => Promise<{ transcriptId?: string; link?: SignedTranscriptLink; outParams?: { s3key?: string; bucket?: string; region?: string; storage_provider?: "aws" | "oci" } }>;

  /**
   * List all the pinless_dialin and pin_dialin configs for the domain, with pagination
   */
  listDomainDialinConfigs: (input: {
    limit?: number;
    ending_before?: string;
    starting_after?: string;
    phone_number?: string;
    /** a comma separated list of phone numbers to filter by. The filter will match any phone number that contains the provided numbers as a substring (partial match). */
    phone_numbers?: string;
    /** The sip username associated with this dial-in config (only the username part of the sip uri) */
    sip_username?: string;
    name_prefix?: string;
    /** The type of dial-in config. It can be pinless_dialin or pin_dialin. */
    type?: string;
  }) => Promise<{ total_count?: number; data?: ({ id?: string; type?: "pinless_dialin" | "pin_dialin"; config?: DomainDialinConfigCreateReq })[] }>;

  /**
   * create a new pinless_dialin or pin_dialin config
   */
  createDomainDialConfigInfo: (input: {
    /** The type of dial-in configuration to create. */
    type: "pin_dialin" | "pinless_dialin";
    /** The phone number to configure for pinless_dialin or pin_dialin, in E.164 format (e.g. "+18058700061"). If the same number is used by any other config then the API will fail. Required for pinless_dialin, optional for pin_dialin. */
    phone_number: string;
    /** friendly name for the configuration. */
    name_prefix?: string;
    /** The [HMAC signature](/guides/products/dial-in-dial-out/dialin-pinless#hmac) used to verify the webhook called to "room_creation_api". (only for pinless_dialin type) */
    hmac?: string;
    /** The API to request when a call is received on configured phoneNumber or sip_uri. (only for pinless_dialin type). flow is described [here](/guides/products/dial-in-dial-out/dialin-pinless#quick-overview) */
    room_creation_api?: string;
    /** The URL to the hold music to play when the call is received, (only for pinless_dialin type). The hold music must be a publicly accessible URL in MP3 format. The hold music must be less than 10MB in size and less than 60 seconds in duration. In pinless_dialin, the hold music will be played twice. */
    hold_music_url?: string;
    /** The timeout configuration for the dial-in config. */
    timeout_config?: { message?: string };
    /** configuration when the call is received on phone number (only for pin_dialin). */
    ivr_greeting?: { message?: string };
  }) => Promise<DomainDialinConfigInfoRes>;

  /**
   * Get info about an existing pinless_dialin or pin_dialin config
   */
  getDomainDialinConfigInfo: (input: {
    id: string;
  }) => Promise<DomainDialinConfigInfoRes>;

  /**
   * update an existing pinless_dialin or pin_dialin config
   */
  updateDomainDialConfigInfo: (input: {
    /** The phone number to update to the existing dial-in config, in E.164 format (e.g. "+18058700061"). If the same number is used by any other config then the API will fail. */
    phone_number?: string;
    /** Update the name_prefix of an existing config. */
    name_prefix?: string;
    /** The [HMAC signature](/guides/products/dial-in-dial-out/dialin-pinless#hmac) used to verify the webhook called to "room_creation_api". (only for pinless_dialin type). */
    hmac?: string;
    /** The URL to call when a call is received on configured phoneNumber or sip_uri. (only for pinless_dialin type). flow is described [here](/guides/products/dial-in-dial-out/dialin-pinless#quick-overview) */
    room_creation_api?: string;
    /** The URL to the hold music to play when the call is received, (only for pinless_dialin type). The hold music must be a publicly accessible URL in MP3 format. The hold music must be less than 10MB in size and less than 60 seconds in duration. In pinless_dialin, the hold music will be played twice. */
    hold_music_url?: string;
    /** The timeout configuration for the dial-in config. */
    timeout_config?: { message?: string };
    /** configuration when the call is received on phone number (only for pin_dialin). */
    ivr_greeting?: { message?: string };
    id: string;
  }) => Promise<DomainDialinConfigInfoRes>;

  /**
   * Delete a given pinless_dialin or pin_dialin config
   */
  deleteDomainDialinConfig: (input: {
    id: string;
  }) => Promise<{ status?: string }>;

  /**
   * Get Webhooks
   */
  getWebhooks: () => Promise<(Webhook)[]>;

  /**
   * Create a webhook
   */
  createWebhook: (input: {
    /** The webhook server endpoint that was provided. */
    url?: string;
    /** The basic auth credentials that will be used to POST to the webhook URL. */
    basicAuth?: string;
    /** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
    retryType?: "circuit-breaker" | "exponential";
    /** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id` rather than on `id`. See the [webhooks overview](/reference/rest-api/webhooks) for details. */
    eventTypes?: ("recording.ready-to-download" | "recording.started" | "recording.error" | "streaming.started" | "streaming.updated" | "streaming.ended" | "streaming.error" | "streaming.warning" | "meeting.started" | "meeting.ended" | "participant.joined" | "participant.left" | "waiting-participant.joined" | "waiting-participant.left" | "batch-processor.job-finished" | "batch-processor.error" | "dialout.connected" | "dialout.error" | "dialout.stopped" | "dialout.warning" | "dialout.answered" | "dialin.ready" | "dialin.connected" | "dialin.error" | "dialin.stopped" | "dialin.warning" | "transcript.ready-to-download" | "transcript.started" | "transcript.error" | "calltransfer.triggered" | "calltransfer.initiated" | "calltransfer.answered" | "calltransfer.completed")[];
    /** A secret that can be used to verify the signature of the webhook. If not provided, an hmac will be provisioned for you and returned. */
    hmac?: string;
  }) => Promise<Webhook>;

  /**
   * Get info about a webhook
   */
  getWebhookConfig: (input: {
    id: string;
  }) => Promise<(Webhook)[]>;

  /**
   * Update webhook config
   */
  updateWebhookConfig: (input: {
    /** The webhook server endpoint that was provided. */
    url?: string;
    /** The basic auth credentials that will be used to POST to the webhook URL. */
    basicAuth?: string;
    /** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
    retryType?: "circuit-breaker" | "exponential";
    /** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id` rather than on `id`. See the [webhooks overview](/reference/rest-api/webhooks) for details. */
    eventTypes?: ("recording.ready-to-download" | "recording.started" | "recording.error" | "streaming.started" | "streaming.updated" | "streaming.ended" | "streaming.error" | "streaming.warning" | "meeting.started" | "meeting.ended" | "participant.joined" | "participant.left" | "waiting-participant.joined" | "waiting-participant.left" | "batch-processor.job-finished" | "batch-processor.error" | "dialout.connected" | "dialout.error" | "dialout.stopped" | "dialout.warning" | "dialout.answered" | "dialin.ready" | "dialin.connected" | "dialin.error" | "dialin.stopped" | "dialin.warning" | "transcript.ready-to-download" | "transcript.started" | "transcript.error" | "calltransfer.triggered" | "calltransfer.initiated" | "calltransfer.answered" | "calltransfer.completed")[];
    /** A secret that can be used to verify the signature of the webhook. */
    hmac?: string;
    id: string;
  }) => Promise<Webhook>;

  /**
   * Delete a webhook
   */
  deleteWebhook: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * retrieve meeting analytics
   */
  getMeetingInfo: (input: {
    /** A room name to filter meetings by. May be repeated (e.g. ?room=a&room=b) to filter by multiple rooms, up to a maximum of 100. */
    room?: (string)[];
    timeframe_start?: number;
    timeframe_end?: number;
    limit?: number;
    starting_after?: string;
    ending_before?: string;
    ongoing?: boolean;
    no_participants?: boolean;
  }) => Promise<{ total_count?: number; data?: ({ id?: string; room?: string; start_time?: number; duration?: number; ongoing?: boolean; max_participants?: number; participants?: ({ user_id?: string | null; participant_id?: string; user_name?: string | null; join_time?: number; duration?: number })[] })[] }>;

  /**
   * retrieve info about a particular meeting
   */
  getIndividualMeetingInfo: (input: {
    /** the ID of the meeting session */
    meeting: string;
  }) => Promise<MeetingsMeetingGetRes>;

  /**
   * retrieve info about the participants in a particular meeting
   */
  getMeetingParticipants: (input: {
    /** the ID of the meeting session */
    meeting: string;
    /** the largest number of participant records to return */
    limit?: number;
    /** limit to participants who joined after the given participant, identified by `participant_id` */
    joined_after?: string;
    /** limit to participants who joined before the given participant, identified by `participant_id` */
    joined_before?: string;
  }) => Promise<MeetingParticipantsGetRes>;

  /**
   * /logs
   */
  listLogs: (input: {
    /** If true, you get a "logs" array in the results */
    includeLogs?: boolean;
    /** If true, results have "metrics" array */
    includeMetrics?: boolean;
    /** Filters by this user ID (aka "participant ID"). Required if `mtgSessionId` is not present in the request */
    userSessionId?: string;
    /** Filters by this Session ID. Required if `userSessionId` is not present in the request */
    mtgSessionId?: string;
    /** Filters by the given log level name */
    logLevel?: "ERROR" | "INFO" | "DEBUG";
    /** ASC or DESC, case insensitive */
    order?: string;
    /** A JS timestamp (ms since epoch in UTC) */
    startTime?: number;
    /** A JS timestamp (ms since epoch), defaults to the current time */
    endTime?: number;
    /** Limit the number of logs and/or metrics returned */
    limit?: number;
    /** Number of records to skip before returning results */
    offset?: number;
  }) => Promise<{ logs?: ({ time?: string; clientTime?: string; message?: string; mtgSessionId?: string; userSessionId?: string; peerId?: string | null; domainName?: string; level?: number; code?: number | null })[] }>;

  /**
   * /logs/api
   */
  listApiLogs: (input: {
    /** Given the log ID, will return all records after that ID. See [pagination docs](/docs/rest-api#pagination) */
    starting_after?: string;
    /** Given the log ID, will return all records before that ID. See [pagination docs](/docs/rest-api#pagination) */
    ending_before?: string;
    /** Limit the number of logs and/or metrics returned */
    limit?: number;
    /** The source of the given logs, either `"api"` or `"webhook"` */
    source?: string;
    /** Either the webhook server URL, or the API endpoint that was logged */
    url?: string;
  }) => Promise<({ id?: string; userId?: string; domainId?: string; source?: string; ip?: string; method?: string; url?: string; status?: number; createdAt?: string; request?: string | null; response?: string | null })[]>;

  /**
   * /presence
   */
  getPresence: () => Promise<{ [key: string]: ({ room?: string; id?: string; userId?: string | null; userName?: string | null; mtgSessionId?: string; joinTime?: string; duration?: number })[] | undefined }>;

  /**
   * Create rooms in bulk
   */
  batchRoomCreate: (input: {
    rooms?: ({ name?: string; privacy?: string; properties?: RoomProperties })[];
  }) => Promise<(RoomsRoomNameGetRes)[]>;

  /**
   * Delete rooms in bulk
   */
  batchRoomDelete: () => Promise<{ deleted_count?: number }>;

  /**
   * Search for available phone numbers to purchase
   */
  listAvailableNumbers: (input: {
    /** An areacode to search within. */
    areacode?: string;
    /** A region or state to search within. Must be an ISO 3166-2 alpha-2 code, i.e. CA for California. Cannot be used in combination with areacode. */
    region?: string;
    /** A specific City to search within. Example, New York. The string must be url encoded because it is a url parameter. Must be used in combination with region. Cannot be used in combination with areacode, starts_with, contains, or ends_with. */
    city?: string;
    /** A string of 3 to 7 digits that should appear somewhere in the number. */
    contains?: string;
    /** A string of 3 to 7 digits that should be used as the start of a number. Cannot be used in combination with contains or ends_with. */
    starts_with?: string;
    /** A string of 3 to 7 digits that should be used as the end of a number. Cannot be used in combination with starts_with or contains. */
    ends_with?: string;
  }) => Promise<undefined>;

  /**
   * List the purchased phone numbers for this domain
   */
  purchasedPhoneNumbers: (input: {
    limit?: number;
    ending_before?: string;
    starting_after?: string;
    filter_name?: string;
    filter_number?: string;
  }) => Promise<undefined>;

  /**
   * This will buy a phone number. In the POST request you can either provide the phone number you want to buy, or leave it empty. If the specified `number` is still available, it will be bought or the API will return a failure. Alternatively, if you skipped the `number` field, a random phone number from California (CA) will be bought.
   */
  buyPhoneNumber: (input: {
    /** The phone number to purchase, in E.164 format (e.g. "+18058700061"). If not provided, a random US number will be purchased. */
    number?: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Release a purchased number. The number is referenced by its id. A number cannot be deleted within the 14 days of purchase. Calling this API before this period expires results in an error.
   */
  releasePhoneNumber: (input: {
    id: string;
  }) => Promise<{ status?: string }>;

  /**
   * Direct a SIP or PSTN call on hold to a specified SIP URI associated to a Daily Room.
   */
  pinlessCallUpdate: (input: {
    /** CallId is represented by UUID and represents the sessionId in the SIP Network. This is obtained from the [webhook payload](/guides/features/dial-in-dial-out/sip-interconnect-pinless). */
    callId?: string;
    /** Call Domain is represented by UUID and represents your Daily Domain on the SIP Network. This is obtained from the [webhook payload](/guides/features/dial-in-dial-out/sip-interconnect-pinless). */
    callDomain?: string;
    /** This SIP URI is associated to the Daily Room that you want to forward the SIP Interconnect call to. */
    sipUri?: string;
  }) => Promise<undefined>;

  /**
   * Get top-level configuration of your domain
   */
  getDomainConfig: () => Promise<{ domain_name?: string; domain_id?: string; config?: { hide_daily_branding?: boolean; redirect_on_meeting_exit?: string; redirect_on_meeting_exit_allowed_hosts?: (string)[]; meeting_join_hook?: string; hipaa?: boolean; intercom_auto_record?: boolean; intercom_manual_record?: string; sfu_impl?: string; sfu_switchover?: number; switchover_impl?: string; lang?: string; webhook_meeting_end?: string; recordings_bucket?: { bucket_name?: string; bucket_region?: string }; max_live_streams?: number; max_streaming_instances_per_room?: number; enable_daily_logger?: boolean; enable_prejoin_ui?: boolean; enable_live_captions_ui?: boolean; enable_network_ui?: boolean; disable_rate_limiting?: boolean; attach_callobject_to_window?: boolean; enable_raw_tracks_transcoded_audio?: "aac" | "wav" | "wav-48k" | "wav-48k-stereo" | "wav-48k-mono" | "wav-44k1" | "wav-44k1-stereo" | "wav-44k1-mono" | "" } }>;

  /**
   * Set top-level configuration options for your domain
   */
  setDomainConfig: (input: {
    properties?: { enable_advanced_chat?: boolean; enable_people_ui?: boolean; enable_cpu_warning_notifications?: boolean; enable_pip_ui?: boolean; enable_emoji_reactions?: boolean; enable_hand_raising?: boolean; enable_prejoin_ui?: boolean; enable_breakout_rooms?: boolean; enable_live_captions_ui?: boolean; enable_network_ui?: boolean; enable_noise_cancellation_ui?: boolean; enable_video_processing_ui?: boolean; hide_daily_branding?: boolean; redirect_on_meeting_exit?: string; redirect_on_meeting_exit_allowed_hosts?: (string)[]; hipaa?: boolean; intercom_auto_record?: boolean; lang?: "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "jp" | "ka" | "nl" | "no" | "pt" | "pt-BR" | "pl" | "ru" | "sv" | "tr" | "user"; meeting_join_hook?: string | null; geo?: Geo; rtmp_geo?: RtmpGeo; disable_rtmp_geo_fallback?: DisableRtmpGeoFallback; enable_terse_logging?: EnableTerseLogging; enable_transcription_storage?: EnableTranscriptionStorage; transcription_bucket?: TranscriptionBucket; recordings_template?: RecordingsTemplate; transcription_template?: TranscriptionTemplate; enable_mesh_sfu?: EnableMeshSfu; sfu_switchover?: SfuSwitchover; enable_adaptive_simulcast?: EnableAdaptiveSimulcast; enable_multiparty_adaptive_simulcast?: EnableMultipartyAdaptiveSimulcast; enforce_unique_user_ids?: EnforceUniqueUserIds; recordings_bucket?: RecordingsBucket; permissions?: Permissions; batch_processor_bucket?: { [key: string]: unknown }; enable_opus_fec?: boolean; pinless_dialin?: PinlessDialin; pin_dialin?: PinDialin; enable_raw_tracks_transcoded_audio?: "aac" | "wav" | "wav-48k" | "wav-48k-stereo" | "wav-48k-mono" | "wav-44k1" | "wav-44k1-stereo" | "wav-44k1-mono" | "" };
  }) => Promise<undefined>;
};

export * from "./schemas.js";
