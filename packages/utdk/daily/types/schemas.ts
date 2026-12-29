/** What the SIP participant sees and hears. Pick a preset, then narrow it with participant references. A participant reference is a participant's `user_id` or session id; the `user_id` is matched first, so it survives a rejoin and may name a participant who has not joined yet. The SIP participant is named by the dial's `userId` (`user_id` in the `sip` room property). Their own camera is sent only when a reference names it, never through `*`, and their own audio is never sent back to them. Default: `sip-active` with one camera and everyone's audio. */
export type SipVideoLayout = {
  /** `sip-active`: the most recently active cameras, current speaker large. `sip-grid`: cameras in `participants.video` order, in a grid. `sip-single`: one participant's video and audio. `sip-portrait`: a 720x1280 composition unless `width` (up to 720) or `height` (up to 1280) is given, two cameras stacked or one full-frame with a small inset tile. */
  preset: "sip-active" | "sip-grid" | "sip-single" | "sip-portrait";
  /** Cameras to composite. `sip-active` and `sip-grid`: 1 to 4, default 4. `sip-portrait`: 1 to 2, default 2, and must be 2 with `insetParticipant`. Not allowed with `sip-single`. */
  maxCamStreams?: number;
  /** Who to include. Not allowed with `sip-single`. Entries are `*` (everyone), `owners`, or participant references, in order. */
  participants?: { video?: (string)[]; audio?: (string)[] };
  /** `sip-single` only, required. The participant whose video is sent; also the audio source unless `audioParticipant` is set. */
  videoParticipant?: string;
  /** `sip-single` only. The participant whose audio is sent instead of `videoParticipant`'s. */
  audioParticipant?: string;
  /** `sip-portrait` only. `vertical` stacks up to two cameras; `inset` shows one camera full-frame with the other in a small tile. */
  variant?: "vertical" | "inset";
  /** `sip-portrait` with `variant: "inset"` only. Pins a participant full-frame. Unpinned, the main slot follows the most recent speaker. */
  mainParticipant?: string;
  /** `sip-portrait` with `variant: "inset"` only. Pins a participant to the small tile; must differ from `mainParticipant`. Unpinned, the tile shows the first participant `participants.video` selects. */
  insetParticipant?: string;
};

/** Video settings for the SIP participant. Only applicable when `video` is `true`. */
export type SipVideoSettings = {
  /** Video width in pixels. Default and maximum: 1280, or 720 with `sip-portrait`. */
  width?: number;
  /** Video height in pixels. Default and maximum: 720, or 1280 with `sip-portrait`. */
  height?: number;
  /** Video frame rate. Default: 15. Maximum: 30. */
  fps?: number;
  /** Video bitrate in kbps. Default: 900. Maximum: 1000. */
  videoBitrate?: number;
  layout?: SipVideoLayout;
};

/** Daily uses signaling servers to manage all of the participants in a given call session. In an SFU/server mode call, the server will send and receive all audio and video from each participant. In a peer-to-peer call, each participant sends media directly to and from each other peer, but a signaling server still manages call state.  Daily runs servers in several different AWS regions to minimize latency for users around the world. The job of 'picking' a call server is handled when the first participant joins a room. The first participant's browser connects to a call server using Amazon's Route 53 DNS resolution, which chooses a server in the region closest to them.  This isn't always optimal. For example, if one person joins in London, and then ten more people join from Cape Town, the call will still be hosted out of `eu-west-2`. The majority of the participants will have higher latency to the server than if one of them had joined first and the call was being hosted in `af-south-1`. In cases like this, you may want to configure your domain (or a specific room) to always choose a call server in a specific AWS region.  Available regions: - `"af-south-1"` (Cape Town) - `"ap-northeast-2"` (Seoul) - `"ap-southeast-1"` (Singapore) - `"ap-southeast-2"` (Sydney) - `"ap-south-1"` (Mumbai) - `"eu-central-1"` (Frankfurt) - `"eu-west-2"` (London) - `"sa-east-1"` (São Paulo) - `"us-east-1"` (N. Virginia) - `"us-west-2"` (Oregon)  Daily also runs media servers in regions that aren't selectable with `geo`, including Canada (Montreal). The [IP list](https://ip-info.daily.co/ips/ip-info.json) tags every media server with its `region`, so you can see the full set there. If you need your calls hosted in Canada, that is set up at the domain level rather than with `geo`, so email [help@daily.co](mailto:help@daily.co) and we can turn it on.  To learn about additional region support for enterprises, email [help@daily.co](mailto:help@daily.co) to talk with a solutions engineer. If you need a region that isn't listed above, reach out and we can go over the options with you. */
export type Geo = string | null;

/** Used to select the region where an RTMP stream should originate. In cases where RTMP streaming services aren't available in the desired region, we'll attempt to fall back to the default region based on the SFU being used for the meeting.    Available regions:   - `"us-west-2"` (Oregon)   - `"eu-central-1"` (Frankfurt)   - `"ap-south-1"` (Mumbai)    The default regions are grouped based on the SFU region like so:   - RTMP region `"us-west-2"` includes SFU regions: `"us-west-2"`, `"us-east-1"`, `"sa-east-1"`   - RTMP region `"eu-central-1"` includes SFU regions: `"eu-central-1"`, `"eu-west-2"`, `"af-south-1"`   - RTMP region `"ap-south-1"` includes SFU regions: `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-northeast-2"`, `"ap-south-1"` */
export type RtmpGeo = string | null;

/** Disable the fall back behavior of rtmp_geo. When rtmp_geo is set, we first try to connect to a media server in desired region. If a media server is not available in the desired region, we fall back to default region based on SFU's region. This property disables this automatic fall back. When this property is set, we will trigger a recording/streaming error event when media worker is unavailable. Also, the client should retry recording/streaming. */
export type DisableRtmpGeoFallback = boolean;

/** Reduces the volume of log messages. This feature should be enabled when there are more than 200 participants in a meeting to help improve performance.  See our [guides for supporting large experiences](/guides/scaling-calls) for additional instruction. */
export type EnableTerseLogging = boolean;

/** Live transcriptions generated can be saved as WebVTT. This flag controls if transcription started with [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) should be saved or not. */
export type EnableTranscriptionStorage = boolean;

/** Configures an S3 bucket in which to store transcriptions. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information.  Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom OCI storage guide](/docs/guides/features/recording/custom-oci-storage) for the OCI setup process. */
export type TranscriptionBucket = {
  /** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store transcriptions in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage guide](/docs/guides/features/recording/custom-oci-storage). OCI buckets are not self-serve: Daily must provision credentials for your domain first. */
  storage_provider?: "aws" | "oci";
  /** The name of the Amazon S3 bucket to use for transcription storage. */
  bucket_name?: string;
  /** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
  bucket_region?: string;
  /** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
  namespace?: string;
  /** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the transcription in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
  assume_role_arn?: string;
  /** Whether the transcription should be accessible using Daily's API. */
  allow_api_access?: boolean;
};

/** Cloud recordings are stored in either Daily's S3 bucket or the customer's own S3 bucket. By default recordings are stored as `{domain_name}/{room_name}/{epoch_time}`. Sometimes, the use case may call for custom recording file names to be used (for example, if you'd like to enforce the presence of the .mp4 extension in the file name).  `recordings_template` is made up of a replacement string with prefixes, suffixes, or both. The currently supported replacements are:   - `epoch_time`: The epoch time in milliseconds (mandatory)   - `domain_name`: Your Daily domain (optional)   - `room_name`: The name of the room which is getting recorded (optional)   - `mtg_session_id`: The ID of the meeting session which is getting recorded (optional)   - `instance_id`: The instance ID of the recording (optional)   - `recording_id`: The recording ID of the recording (optional)    The restrictions for defining a recording template are as follows:   - The `epoch_time` tag is mandatory to ensure the recording file name is unique under all conditions   - The maximum size of the template is 1024 characters   - Each replacement parameter should be placed within a curly bracket (e.g., `{domain_name}`)   - Only alphanumeric characters `(0-9, A-Z, a-z)` and `.`, `/`, `-`, `_` are valid within the template   - `.mp4` is the only valid extension  Examples - Example domain: "myDomain" - Example room: "myRoom"  Example 1: - Template: `myprefix-{domain_name}-{epoch_time}.mp4` - Resulting file name: `myprefix-myDomain-1675842936274.mp4`  Example 2: - Template: `{room_name}/{instance_id}/{epoch_time}` - Resulting room name: `myRoom/d529cd2f-fbcc-4fb7-b2c0-c4995b1162b6/1675842936274` */
export type RecordingsTemplate = string | null;

/** transcriptions can be stored in either Daily's S3 bucket or the customer's own S3 bucket. By default transcriptions are stored as `{domain_name}/{room_name}/{epoch_time}.vtt`. Sometimes, the use case may call for custom file path to be used (for example, if you'd like to map stored transcription to mtgSessionId).  `transcription_template` is made up of a replacement string with prefixes, suffixes, or both. The currently supported replacements are:   - `epoch_time`: The epoch time in seconds (mandatory)   - `domain_name`: Your Daily domain (optional)   - `room_name`: The name of the room which is getting transcribed (optional)   - `mtg_session_id`: The ID of the meeting session which is getting transcribed (optional)   - `instance_id`: The instance ID of the transcription (optional)   - `transcript_id`: The transcript ID of the transcription (optional)    The restrictions for defining a transcription template are as follows:   - The `epoch_time` tag is mandatory to ensure the transcription file name is unique under all conditions   - The maximum size of the template is 1024 characters   - Each replacement parameter should be placed within a curly bracket (e.g., `{domain_name}`)   - Only alphanumeric characters `(0-9, A-Z, a-z)` and `.`, `/`, `-`, `_` are valid within the template  Examples - Example domain: "myDomain" - Example room: "myRoom"  Example 1: - Template: `myprefix-{domain_name}-{epoch_time}.mp4` - Resulting file name: `myprefix-myDomain-1675842936274.mp4`  Example 2: - Template: `{room_name}/{instance_id}/{epoch_time}` - Resulting room name: `myRoom/d529cd2f-fbcc-4fb7-b2c0-c4995b1162b6/1675842936274` */
export type TranscriptionTemplate = string | null;

/** Configures a room to use multiple SFUs for a call's media. This feature enables calls to scale to large sizes and to reduce latency between participants. It is recommended specifically for interactive live streaming.  See our [guide for interactive live streaming](/guides/scaling-calls/interactive-live-streaming-rtmp-output#daily-prebuilt-configurations-to-support-100-000-participants) for additional instruction. */
export type EnableMeshSfu = boolean;

/** Dictates the participant count after which room topology automatically switches from Peer-to-Peer (P2P) to Selective Forwarding Unit (SFU) mode, or vice versa.  For example, if `sfu_switchover` is set to `2` and the current network topology is P2P, the topology will switch to SFU mode when the _third_ participant joins the call. If the current topology is SFU, it will switch to P2P mode when the participant count decreases from `2` to `1`.  We recommend specifying an integer value for this property except for cases where you would like the room to switch to SFU mode as soon as the first participant joins. In this case, set `sfu_switchover` to `0.5`.  While `enable_adaptive_simulcast` is `true` (the default), calls always use SFU mode and this threshold is ignored. To keep a call on P2P, also set `enable_adaptive_simulcast` to `false`. This also turns off [Daily Adaptive Bitrate](/docs/guides/architecture-and-monitoring/adaptive-bitrate).  Note that in P2P mode, Daily's servers can't enforce the `canSend` and `canReceive` [permissions](/docs/daily-js/guides/permissions).  See our [guide about video call architecture](/guides/architecture-and-monitoring/intro-to-video-arch#the-architecture-of-a-room-p2p-vs-sfu-calls) for additional information. */
export type SfuSwitchover = number;

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will continually adapt send settings to the current network conditions. `allowAdaptiveLayers` is `true` by default; if you haven't modified that setting, then setting `enable_adaptive_simulcast` to `true` will enable Daily Adaptive Bitrate for 1:1 calls.  While `enable_adaptive_simulcast` is `true`, calls always use SFU mode and `sfu_switchover` is ignored. See our [guide about video call architecture](/guides/architecture-and-monitoring/intro-to-video-arch#the-architecture-of-a-room-p2p-vs-sfu-calls) for additional information. */
export type EnableAdaptiveSimulcast = boolean;

/** Configures a domain or room to disallow multiple participants from having the same `user_id`. This feature can be enabled to prevent users from "sharing" meeting tokens. When enabled, a participant joining or reconnecting to a meeting will cause existing participants with the same user_id to be ejected. */
export type EnforceUniqueUserIds = boolean;

/** Configures an S3 bucket in which to store recordings. See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information.  Properties:  Supports both Amazon S3 and OCI Object Storage; select with `storage_provider`. See the [custom OCI storage guide](/docs/guides/features/recording/custom-oci-storage) for the OCI setup process. */
export type RecordingsBucket = {
  /** Which storage provider the bucket belongs to. Defaults to `aws` when omitted, so existing configurations are unaffected. Set to `oci` to store recordings in an Oracle Cloud Infrastructure Object Storage bucket — see the [custom OCI storage guide](/docs/guides/features/recording/custom-oci-storage). OCI buckets are not self-serve: Daily must provision credentials for your domain first. */
  storage_provider?: "aws" | "oci";
  /** The name of the Amazon S3 bucket to use for recording storage. */
  bucket_name?: string;
  /** The region which the specified S3 bucket is located in. When `storage_provider` is `oci` this must be an OCI region such as `us-ashburn-1`, not an AWS region. */
  bucket_region?: string;
  /** **OCI only.** Your OCI Object Storage namespace. Required when `storage_provider` is `oci`, and rejected when it is `aws`. Find it in the OCI Console under Tenancy details. */
  namespace?: string;
  /** **AWS only.** The Amazon Resource Name (ARN) of the role Daily should assume when storing the recording in the specified bucket. Required when `storage_provider` is `aws`, and rejected when it is `oci`. */
  assume_role_arn?: string;
  /** Controls whether the recording will be accessible using Daily's API. */
  allow_api_access?: boolean;
  /** Specifies which [`Content-Disposition`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition) response header the recording link retrieved from the [access-link](/products/rest-api/recordings/get-recording-link) REST API endpoint will have. If `allow_streaming_from_bucket` is `false`, the header will be `Content-Dispostion: attachment`. If `allow_streaming_from_bucket` is `true`, the header will be `Content-Disposition: inline`. To play the recording link directly in the browser or embed it in a video player, set this property to `true`. Defaults to `false` */
  allow_streaming_from_bucket?: boolean;
};

/** A short-lived signed download URL that must be used exactly as returned. See the [access links guide](/docs/rest-api/access-links) for more information. */
export type SignedRecordingLink = string;

/** A short-lived signed download URL that must be used exactly as returned. See the [access links guide](/docs/rest-api/access-links) for more information. */
export type SignedTranscriptLink = string;

/** Specifies the initial default permissions for a non-[meeting-owner](/guides/configurations-and-settings/controlling-who-joins-a-meeting#meeting-owner-privileges) participant joining a call.  Each permission (i.e. each of the properties listed below) can be configured in the meeting token, the room, and/or the domain, in decreasing order of precedence.  Participant admins (those with the `'participants'` value in their `canAdmin` permission) can also change participants' permissions on the fly during a call using [`updateParticipant()`](/products/daily-js/instance-methods/update-participant#param-update-permissions) or [`updateParticipants()`](/products/daily-js/instance-methods/update-participants). */
export type Permissions = {
  /** Whether the participant appears as "present" in the call, i.e. whether they appear in [`participants()`](/products/daily-js/instance-methods/participants). */
  hasPresence?: boolean;
  /** Which types of media a participant should be permitted to send.  Can be: - An Array containing any of `'video'`, `'audio'`, `'screenVideo'`, and `'screenAudio'` - `true` (meaning "all") - `false` (meaning "none") */
  canSend?: boolean | (string)[];
  /** Which media the participant should be permitted to receive.   [See here for `canReceive` object format](/products/daily-js/instance-methods/participants#permissionscanreceive-properties). */
  canReceive?: { [key: string]: unknown };
  /** Which admin tasks a participant is permitted to do.  Can be: - An array containing any of `'participants'`, `'streaming'`, or `'transcription'` - `true` (meaning "all") - `false` (meaning "none") */
  canAdmin?: boolean | (string)[];
};

/** **Deprecated:** Use [domain dial-in config](/rest-api/domainDialinConfig) instead.  [SIP Interconnect and Pinless Dialin](/guides/products/dial-in-dial-out/dialin-pinless#provisioning-sip-interconnect-and-pinless-dialin-workflow),i.e., without entering a PIN code when dialling a phone number or directly calling a Daily SIP Interconnect address. In this case you dont need a SIP address associated to a particular Daily Room.   When a call comes in to this phone number or to the sip interconnect address, it will trigger a webhook, where you'll need to create the Daily room and forward the call to the `sipUri` assocaited to the newly created room.   The Pinless Dialin only works with purchased phone numbers, because the call is not intended for a particular Daily room. Read more details on our [dosc-site](/guides/products/dial-in-dial-out/dialin-pinless). */
export type PinlessDialin = ({ phone_number?: string; room_creation_api?: string; name_prefix?: string; sip_uri?: string; hold_music_url?: string; timeout_config?: { message?: string } })[];

/** **Deprecated:** Use [domain dial-in config](/rest-api/domainDialinConfig) instead.  Dialin with a [PIN code](/guides/products/dial-in-dial-out/dialin-pin). This works with both the Global phone numbers and any number that you purchased. When a call comes into one of the phone numbers, the dialer must enter the PIN code. If the code is correct, the user will be connected to the Daily Room. Otherwise the incoming call will be disconnected if an incorrect PIN code is entered. */
export type PinDialin = ({ phone_number?: string; name_prefix?: string; ivr_greeting?: { message?: string } })[];

export type Domain = {
  properties?: { enable_advanced_chat?: boolean; enable_people_ui?: boolean; enable_cpu_warning_notifications?: boolean; enable_pip_ui?: boolean; enable_emoji_reactions?: boolean; enable_hand_raising?: boolean; enable_prejoin_ui?: boolean; enable_breakout_rooms?: boolean; enable_live_captions_ui?: boolean; enable_network_ui?: boolean; enable_noise_cancellation_ui?: boolean; enable_video_processing_ui?: boolean; hide_daily_branding?: boolean; redirect_on_meeting_exit?: string; redirect_on_meeting_exit_allowed_hosts?: (string)[]; hipaa?: boolean; intercom_auto_record?: boolean; lang?: "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "jp" | "ka" | "nl" | "no" | "pt" | "pt-BR" | "pl" | "ru" | "sv" | "tr" | "user"; meeting_join_hook?: string | null; geo?: Geo; rtmp_geo?: RtmpGeo; disable_rtmp_geo_fallback?: DisableRtmpGeoFallback; enable_terse_logging?: EnableTerseLogging; enable_transcription_storage?: EnableTranscriptionStorage; transcription_bucket?: TranscriptionBucket; recordings_template?: RecordingsTemplate; transcription_template?: TranscriptionTemplate; enable_mesh_sfu?: EnableMeshSfu; sfu_switchover?: SfuSwitchover; enable_adaptive_simulcast?: EnableAdaptiveSimulcast; enable_multiparty_adaptive_simulcast?: EnableMultipartyAdaptiveSimulcast; enforce_unique_user_ids?: EnforceUniqueUserIds; recordings_bucket?: RecordingsBucket; permissions?: Permissions; batch_processor_bucket?: { [key: string]: unknown }; enable_opus_fec?: boolean; pinless_dialin?: PinlessDialin; pin_dialin?: PinDialin; enable_raw_tracks_transcoded_audio?: "aac" | "wav" | "wav-48k" | "wav-48k-stereo" | "wav-48k-mono" | "wav-44k1" | "wav-44k1-stereo" | "wav-44k1-mono" | "" };
};

/** Configures a domain or room to use [Daily Adaptive Bitrate](/guides/building-additional-features/daily-adaptive-bitrate). When enabled, along with configuring the client to [`allowAdaptiveLayers`](/products/daily-js/instance-methods/update-send-settings#sendsettings), the Daily client will continually adapt send settings to the current network conditions. `allowAdaptiveLayers` is `true` by default; if you haven't modified that setting, then setting `enable_multiparty_adaptive_simulcast` to `true` will enable Daily Adaptive Bitrate for multi-party calls. To use this feature, `enable_adaptive_simulcast` must also be set to `true`. */
export type EnableMultipartyAdaptiveSimulcast = boolean;

/** Options to use when `auto_start_transcription` is true. See [`startTranscription()`](/products/daily-js/instance-methods/start-transcription) for available options. */
export type AutoTranscriptionSettings = { [key: string]: unknown };

export type RoomProperties = {
  /** "Not before". This is a [unix timestamp](https://stackoverflow.com/questions/20822821/what-is-a-unix-timestamp-and-why-use-it) (seconds since the epoch.) Users cannot join a meeting in this room before this time. */
  nbf?: number;
  /** "Expires". This is a unix timestamp (seconds since the epoch.) Users cannot join a meeting in this room after this time.  More resources: - [Add advanced security to video chats with the Daily API](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/) */
  exp?: number;
  /** How many people are allowed in a room at the same time.  ⚠️ [Contact us](https://www.daily.co/contact) if you need to set the limit above 200. */
  max_participants?: number;
  /** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays the People UI. When set to true, a People button in the call tray reveals a People tab in the call sidebar. The tab lists all participants, and next to each name indicates audio status and an option to pin the participant. When `enable_people_ui` is set to false, the button and tab are hidden.  ⚠️ Has no effect on custom calls built on the Daily [call object](/guides/products/call-object). */
  enable_people_ui?: boolean;
  /** Determines if [Daily Prebuilt](/guides/products/prebuilt) displays CPU warning notifications. When set to true, snackbar notifications appear when high CPU usage is detected. When set to false, these notifications are hidden.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_cpu_warning_notifications?: boolean;
  /** Sets whether the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s Picture in Picture controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle the Picture in Picture feature.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_pip_ui?: boolean;
  /** Determines if [Daily Prebuilt](https://www.daily.co/prebuilt) displays the Emoji Reactions UI. When set to `true`, a Reactions button appears in the call tray. This button allows users to select and send a reaction into the call. When set to `false`, the Reactions button is hidden and the feature is disabled.  Usage: This feature is a good fit for meetings when a host or presenter would benefit from receiving nonverbal cues from the audience. It's also great to keep meetings fun.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_emoji_reactions?: boolean;
  /** Sets whether the participants in the room can use [Daily Prebuilt](https://www.daily.co/prebuilt)'s hand raising controls. When set to `true`, an additional button will be available in Daily Prebuilt's UI to toggle a hand raise.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_hand_raising?: boolean;
  /** Determines whether participants enter a waiting room with a camera, mic, and browser check before joining a call.  ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_prejoin_ui`. */
  enable_prejoin_ui?: boolean;
  /** Sets whether participants in a room see a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally.  When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions button is hidden from the call tray.  Note: Transcription must be enabled for the room or users must have permission to start transcription for this feature to be enabled. View the [transcription guide](/guides/products/transcription) for more details.  ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_live_captions_ui`. */
  enable_live_captions_ui?: boolean;
  /** Determines whether the network button, and the network panel it reveals on click, appears in this room.  ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_network_ui`. */
  enable_network_ui?: boolean;
  /** Determines whether Daily Prebuilt displays noise cancellation controls. When set to `true`, a participant can enable microphone noise cancellation during a Daily Prebuilt call. ⚠️ This flag only applies to [Daily Prebuilt](https://daily.co/prebuilt). It has no effect when building custom video applications with the Daily call object. To learn more about adding noise cancellation to a custom application, see the [`updateInputSettings()` docs](/products/daily-js/instance-methods/update-input-settings). */
  enable_noise_cancellation_ui?: boolean;
  /** Sets whether [Daily Prebuilt](https://www.daily.co/prebuilt)’s breakout rooms feature is enabled. When set to `true`, an owner in a Prebuilt call can create breakout rooms to divide participants into smaller, private groups.   ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_breakout_rooms`.  ⚠️ This property is in beta. */
  enable_breakout_rooms?: boolean;
  /** Turns on a lobby experience for private rooms. A participant without a corresponding [meeting token](/products/rest-api/meeting-tokens/config) can request to be admitted to the meeting with a "knock", and wait for the meeting owner to admit them. */
  enable_knocking?: boolean;
  /** Sets whether users in a room can screen share during a session. This property cannot be changed after a session starts. For dynamic control over permissions, use the [`updateParticipant()`](/reference/daily-js/instance-methods/update-participant#param-update-permissions) method to control user permissions. */
  enable_screenshare?: boolean;
  /** Determines whether Daily Prebuilt displays background blur controls. When set to `true`, a participant can enable blur during a Daily Prebuilt call.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_video_processing_ui?: boolean;
  /** This property is one of [multiple ways to add chat to Daily video calls](https://www.daily.co/blog/three-ways-to-add-chat-to-your-video-calls-with-the-daily-api/). */
  enable_chat?: boolean;
  /** When enabled, newly joined participants in Prebuilt calls will request chat history from remote peers, in order to view chat messages from before they joined. */
  enable_shared_chat_history?: boolean;
  /** Disable the default behavior of automatically turning on a participant's camera on a direct `join()` (i.e. without `startCamera()` first). */
  start_video_off?: boolean;
  /** Disable the default behavior of automatically turning on a participant's microphone on a direct `join()` (i.e. without `startCamera()` first). */
  start_audio_off?: boolean;
  /** Jump to [recording docs](/products/rest-api/recordings). */
  enable_recording?: "cloud" | "cloud-audio-only" | "local" | "raw-tracks" | ("cloud" | "cloud-audio-only" | "local" | "raw-tracks")[] | null | null;
  /** Enable gapless transcoded audio for `raw-tracks` recordings. When set, each participant's audio track is decoded, gaps (muted mic, idle periods, packet loss) are filled with silence, and the track is re-encoded as a continuous file. Affects audio tracks only; video tracks still record as `.webm`. Can be set on a room or domain, and a room value takes priority over the domain value.  Supported values:  * `aac`: AAC at 160 kbps, 48 kHz stereo, in an MP4 container. * `wav-48k-stereo` (aliases `wav` and `wav-48k`): 16-bit PCM WAV, 48 kHz stereo. * `wav-48k-mono`: 16-bit PCM WAV, 48 kHz mono. * `wav-44k1-stereo` (alias `wav-44k1`): 16-bit PCM WAV, 44.1 kHz stereo. * `wav-44k1-mono`: 16-bit PCM WAV, 44.1 kHz mono.  Leave unset to keep the default Opus audio in a `.webm` container. See the [recording guide](/docs/guides/features/recording#gapless-transcoded-audio). */
  enable_raw_tracks_transcoded_audio?: "aac" | "wav" | "wav-48k" | "wav-48k-stereo" | "wav-48k-mono" | "wav-44k1" | "wav-44k1-stereo" | "wav-44k1-mono" | "";
  /** If there's a meeting going on at room `exp` time, end the meeting by kicking everyone out. This behavior can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
  eject_at_room_exp?: boolean;
  /** Eject a meeting participant this many seconds after the participant joins the meeting. You can use this is a default length limit to prevent long meetings. This can be overridden by setting `eject` properties of a [meeting token](/products/rest-api/meeting-tokens). */
  eject_after_elapsed?: number;
  /** Property that gives end users a richer chat experience. This includes:  * Emoji reactions to chat messages * Emoji picker in the chat input form * Ability to send a Giphy chat message  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  enable_advanced_chat?: boolean;
  /** When enabled, non-owner users join a meeting with a hidden presence, meaning they won't appear as a named participant in the meeting and have no [participant events](/reference/daily-js/events/participant-events) associated to them. Additionally, these participants can _only_ receive media tracks from owner participants.  Hidden participants can be tracked using the [`participantCounts()`](/products/daily-js/instance-methods/participant-counts) method. Hidden participants do _not_ have entries in the [`participants()`](/products/daily-js/instance-methods/participants) method return value.  When used with [Daily Prebuilt](/guides/products/prebuilt), hidden participants are included in the participant count available in the UI; however, are _not_ included in the People panel and can only read chat messages.  This property should be used to support hosting large meetings. See our [guide on interactive live streaming](/guides/scaling-calls/interactive-live-streaming-rtmp-output#interactive-live-streaming-up-to-100-000-participants) for additional instruction. */
  enable_hidden_participants?: boolean;
  enable_mesh_sfu?: EnableMeshSfu;
  sfu_switchover?: SfuSwitchover;
  enable_adaptive_simulcast?: EnableAdaptiveSimulcast;
  enable_multiparty_adaptive_simulcast?: EnableMultipartyAdaptiveSimulcast;
  enforce_unique_user_ids?: EnforceUniqueUserIds;
  /** Enables Daily Prebuilt to support group calls of over 1,000 participants.  When set to true, Daily Prebuilt will: - Automatically mute the local user on joining - Update grid view to show a maximum of 12 users in the grid at a time - Allow only 16 users to be unmuted at the same time. When more than 16 users are unmuted, the oldest active speaker will be automatically muted.  See our [guide on large real-time calls](/guides/scaling-calls/large-real-time-calls) for additional instruction.  ⚠️ This flag only applies to Daily Prebuilt. It has no effect when building custom video applications with the Daily call object. */
  experimental_optimize_large_calls?: boolean;
  /** The default language of the [Daily prebuilt video call UI](/guides/products/prebuilt#daily-prebuilt-ui), for this room.  Setting the language at the room level will override any domain-level language settings you have.  `*` Norwegian `"no"` and Russian `"ru"` are only available in the new Daily Prebuilt.  See [language settings](/products/prebuilt/language) for all supported values and priority order. */
  lang?: "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "jp" | "ka" | "nl" | "no" | "pt" | "pt-BR" | "pl" | "ru" | "sv" | "tr" | "user";
  /** Sets a URL that will receive a webhook when a user joins a room. Default is NULL. Character limit for webhook URL is 255.  ⚠️ In place of the `meeting_join_hook`, we recommend setting up a [webhook](/products/rest-api/webhooks) and listening for the [`participant.joined`](/products/rest-api/webhooks/events/participant-joined) event. */
  meeting_join_hook?: string;
  geo?: Geo;
  rtmp_geo?: RtmpGeo;
  disable_rtmp_geo_fallback?: DisableRtmpGeoFallback;
  recordings_bucket?: RecordingsBucket;
  enable_terse_logging?: EnableTerseLogging;
  auto_transcription_settings?: AutoTranscriptionSettings;
  enable_transcription_storage?: EnableTranscriptionStorage;
  transcription_bucket?: TranscriptionBucket;
  recordings_template?: RecordingsTemplate;
  transcription_template?: TranscriptionTemplate;
  /** Allow [dial-out](/products/daily-js/instance-methods/start-dial-out) API from the room. */
  enable_dialout?: boolean;
  /** Allow configuring [dial-out](/products/daily-js/instance-methods/start-dial-out) behaviour. */
  dialout_config?: { allow_room_start?: boolean; dialout_geo?: string; max_idle_timeout_sec?: number; max_idle_timeout_post_conversation_sec?: number };
  /** An array of stream endpoint configuration objects, which allows configurations to be pre-defined without having to pass them into [`startLiveStreaming()`](/products/daily-js/instance-methods/start-live-streaming) at runtime. For example, an RTMP endpoint can be set up for YouTube as a `streaming_endpoints` configuration along with another configuration for HLS storage.  HLS output can only be stored on a customer's S3, not in Daily's storage infrastructure. The stream configuration defines which S3 bucket to store the HLS output. (See the [S3 bucket guide](/guides/products/live-streaming-recording/storing-recordings-in-a-custom-s3-bucket) for more information.)  Example:  ```json  {   "properties": {     // ... add additional room properties here     "streaming_endpoints": [       {         "name": "rtmp_youtube",         "type": "rtmp",         "rtmp_config": {           "url": "rtmps://exampleYouTubeServer.com:443/stream"         }       },        {         "name": "rtmp_ivs",         "type": "rtmp",         "rtmp_config": {           "url": "rtmps://811111111111.global-contribute.live-video.net:443/app/"         }       },        {         "name": "hls_akamai",         "type": "hls",         "hls_config": {         "save_hls_recording": true/false,           "storage": {             "bucket_name": "daily-hls-streams",             "bucket_region": "us-west-2",             "assume_role_arn": "arn:aws:iam::999999999999:role/DailyS3AccessRole",             "path_template": "testHarness/{live_streaming_id}/{instance_id}"           },           "variant" : [               {                 "width": 1920,                 "height": 1080,                 "fps": 30,                 "bitrate": 3500,                 "iframe_only": false               },               {                 "width": 1280,                 "height": 720,                 "fps": 30,                 "bitrate": 2500,                 "iframe_only": false               },               {                 "width": 640,                 "height": 360,                 "fps": 30,                 "bitrate": 780,                 "iframe_only": true               }           ]         }       }     ]   } } ```  To reset the `streaming_endpoints` property, pass `null` instead of an array.  When calling `startLiveStreaming()`, the pre-defined `streaming_endpoints` `name` can be used:  ```javascript await callObject.startLiveStreaming({   endpoints: [{"endpoint":"rtmp_youtube"},{"endpoint":"rtmp_fb"}],   width: 1280,   height: 720, }); ``` Properties: */
  streaming_endpoints?: ({ name?: string; type?: string; "hls_config['storage']['path']"?: string; "hls_config['storage']['path_template']"?: string; "hls_config['save_hls_recording']"?: boolean; "hls_config['variants']"?: ({ width?: number; height?: number; fps?: number; bitrate?: number; iframe_only?: boolean })[] })[];
  permissions?: Permissions;
  /** Configures SIP dial-in for the room. When set, Daily provisions a SIP endpoint and returns a `sip_uri` you can use to route inbound SIP calls into the room. */
  sip?: { display_name: string; sip_mode: "dial-in"; video?: boolean; video_settings?: SipVideoSettings; num_endpoints?: number; codecs?: { audio?: ("OPUS" | "G722" | "PCMU" | "PCMA")[]; video?: ("H264" | "VP8")[] }; provider?: "signalwire" | "daily"; user_id?: string; permissions?: { canReceive: { [key: string]: unknown } } };
};

export type RoomsRoomNameGetRes = {
  id?: string;
  name?: string;
  api_created?: boolean;
  privacy?: string;
  url?: string;
  created_at?: string;
  config?: { nbf?: number; exp?: number; max_participants?: number; enable_people_ui?: boolean; enable_cpu_warning_notifications?: boolean; enable_pip_ui?: boolean; enable_emoji_reactions?: boolean; enable_hand_raising?: boolean; enable_prejoin_ui?: boolean; enable_live_captions_ui?: boolean; enable_network_ui?: boolean; enable_noise_cancellation_ui?: boolean; enable_breakout_rooms?: boolean; enable_knocking?: boolean; enable_screenshare?: boolean; enable_video_processing_ui?: boolean; enable_chat?: boolean; enable_shared_chat_history?: boolean; start_video_off?: boolean; start_audio_off?: boolean; enable_recording?: "cloud" | "cloud-audio-only" | "local" | "raw-tracks" | ("cloud" | "cloud-audio-only" | "local" | "raw-tracks")[]; enable_raw_tracks_transcoded_audio?: "aac" | "wav" | "wav-48k" | "wav-48k-stereo" | "wav-48k-mono" | "wav-44k1" | "wav-44k1-stereo" | "wav-44k1-mono" | ""; eject_at_room_exp?: boolean; eject_after_elapsed?: number; enable_advanced_chat?: boolean; enable_hidden_participants?: boolean; enable_mesh_sfu?: EnableMeshSfu; sfu_switchover?: SfuSwitchover; enable_adaptive_simulcast?: EnableAdaptiveSimulcast; enable_multiparty_adaptive_simulcast?: EnableMultipartyAdaptiveSimulcast; enforce_unique_user_ids?: EnforceUniqueUserIds; experimental_optimize_large_calls?: boolean; lang?: "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "jp" | "ka" | "nl" | "no" | "pt" | "pt-BR" | "pl" | "ru" | "sv" | "tr" | "user"; meeting_join_hook?: string; geo?: Geo; rtmp_geo?: RtmpGeo; disable_rtmp_geo_fallback?: DisableRtmpGeoFallback; recordings_bucket?: RecordingsBucket; enable_terse_logging?: EnableTerseLogging; auto_transcription_settings?: AutoTranscriptionSettings; enable_transcription_storage?: EnableTranscriptionStorage; transcription_bucket?: TranscriptionBucket; recordings_template?: RecordingsTemplate; transcription_template?: TranscriptionTemplate; enable_dialout?: boolean; dialout_config?: { allow_room_start?: boolean; dialout_geo?: string; max_idle_timeout_sec?: number; max_idle_timeout_post_conversation_sec?: number }; streaming_endpoints?: ({ name?: string; type?: string; "hls_config['storage']['path']"?: string; "hls_config['storage']['path_template']"?: string; "hls_config['save_hls_recording']"?: boolean; "hls_config['variants']"?: ({ width?: number; height?: number; fps?: number; bitrate?: number; iframe_only?: boolean })[] })[]; permissions?: Permissions; sip_uri?: { endpoint?: string; extra_endpoints?: (string)[] } };
};

export type RoomsRoomNamePresenceGetRes = {
  total_count?: number;
  data?: ({ id?: string; room?: string; userId?: string; userName?: string; mtgSessionId?: string; joinTime?: string; duration?: number })[];
};

export type DailyStreamingDefaultLayoutConfig = {
  preset: "default";
  max_cam_streams?: number;
};

export type DailyStreamingSingleParticipantLayoutConfig = {
  preset: "single-participant";
  session_id: string;
};

export type DailyStreamingActiveParticipantLayoutConfig = {
  preset: "active-participant";
};

export type DailyStreamingPortraitLayoutVariant = "vertical" | "inset";

export type DailyStreamingPortraitLayoutConfig = {
  preset: "portrait";
  variant?: DailyStreamingPortraitLayoutVariant;
  max_cam_streams?: number;
};

export type DailyStreamingCustomLayoutConfig = {
  preset: "custom";
  composition_id: string;
  composition_params?: { [key: string]: boolean | number | string | undefined };
  session_assets?: { [key: string]: string | undefined };
};

export type DailyStreamingLayoutConfig = DailyStreamingDefaultLayoutConfig | DailyStreamingSingleParticipantLayoutConfig | DailyStreamingActiveParticipantLayoutConfig | DailyStreamingPortraitLayoutConfig | DailyStreamingCustomLayoutConfig;

export type RecordingStreamingOptions = {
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
};

export type DailyStreamingOptions = {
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
};

export type DailyStreamingEndpoint = {
  endpoint: string;
};

export type DailyLiveStreamingOptions = {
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
};

export type DailyLiveStreamingEndpointsOptions = {
  /** The destinations to add or remove. Each `endpoint` is the `name` of an `rtmp` entry in the room's `streaming_endpoints` property. */
  endpoints: (DailyStreamingEndpoint)[];
  /** UUID of the live streaming instance to change. Required when several live streams are running in the room; otherwise the default instance is used. */
  instanceId?: string;
};

export type TranscriptionProperties = {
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
};

export type DialoutProperties = {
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
};

export type Properties = {
  /** The room for which this token is valid. If `room_name` isn't set, the token is valid for all rooms in your domain. *You should always set `room_name` if you are using this token to control access to a meeting. */
  room_name?: string;
  /** Kick this user out of the meeting at the time this meeting token expires. If either this property or `eject_after_elapsed` are set for the token, the room's `eject` properties are overridden.  _See an example in our [advanced security tutorial](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/)_. */
  eject_at_token_exp?: boolean;
  /** Kick this user out of the meeting this many seconds after they join the meeting. If either this property or `eject_at_token_exp` are set for the token, the room's `eject` properties are overridden.  _See an example in our [advanced security tutorial](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/)_. */
  eject_after_elapsed?: number;
  /** "Not before". This is a [unix timestamp](https://stackoverflow.com/questions/20822821/what-is-a-unix-timestamp-and-why-use-it) (seconds since the epoch.) Users cannot join a meeting in with this token before this time. */
  nbf?: number;
  /** "Expires". This is a unix timestamp (seconds since the epoch.) Users cannot join a meeting with this token after this time.  Daily strongly recommends adding an `exp` value to all meeting tokens. Learn more in our Daily blog post: [Add advanced security to video chats with the Daily API](https://www.daily.co/blog/add-advanced-security-features-to-video-chats-with-the-daily-api/) */
  exp?: number;
  /** The user has [meeting owner privileges](/docs/guides/privacy-and-security/controlling-who-joins-a-meeting#meeting-owner-privileges). For example, this user can send video, audio, and screenshare, and can perform administrative actions like muting other participants. */
  is_owner?: boolean;
  /** The user's name in this meeting. The name displays in the user interface when the user is muted or has turned off the camera, and in the chat window. This username is also saved in the meeting events log (meeting events are retrievable using the [analytics](/products/rest-api/meetings) API methods.) */
  user_name?: string;
  /** The user's ID for this meeting session. During a session, this ID is retrievable in the [`participants()`](/products/daily-js/instance-methods/participants) method and [related participant events](/products/daily-js/events/participant-events). Either during or after a session concludes, this ID is retrievable using the [/meetings](/products/rest-api/meetings) REST API endpoint. You can use `user_id` to map between your user database and meeting events/attendance.  For domains configured for [HIPAA compliance](/guides/privacy-and-security/hipaa), if the `user_id` value is a [UUID](https://www.ietf.org/rfc/rfc4122.txt) (for example, `f81d4fae-7dec-11d0-a765-00a0c91e6bf6`), then the UUID will be returned for the participant in the [`/meetings`](/products/rest-api/meetings) REST API endpoint. Otherwise, the string `hipaa` will be returned in order to remove potential PHI. During a session, the provided `user_id` will always be returned through the `participants()` method and related events, regardless of the `user_id` value.  The `user_id` has a limit of 36 characters. */
  user_id?: string;
  /** Sets whether or not the user is allowed to screen share. This setting applies for the duration of the meeting. If you're looking to dynamically control whether a user can screen share during a meeting, then use the [`permissions`](/products/rest-api/meeting-tokens/config#permissions) token property. */
  enable_screenshare?: boolean;
  /** Disable the default behavior of automatically turning on a participant's camera on a direct `join()` (i.e. without `startCamera()` first). */
  start_video_off?: boolean;
  /** Disable the default behavior of automatically turning on a participant's microphone on a direct `join()` (i.e. without `startCamera()` first). */
  start_audio_off?: boolean;
  /** Jump to [recording docs](/products/rest-api/recordings). */
  enable_recording?: "cloud" | "cloud-audio-only" | "local" | "raw-tracks" | ("cloud" | "cloud-audio-only" | "local" | "raw-tracks")[];
  /** Determines whether the participant using the meeting token enters a waiting room with a camera, mic, and browser check before joining a call. If this property is also set in the room or domain's configuration, the meeting token's configuration will take priority.  ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_prejoin_ui`. */
  enable_prejoin_ui?: boolean;
  /** Sets whether the participant sees a closed captions button in their Daily Prebuilt call tray. When the closed caption button is clicked, closed captions are displayed locally.  When set to `true`, a closed captions button appears in the call tray. When set to `false`, the closed captions button is hidden from the call tray.  Note: Transcription must be enabled for the room or users must have permission to start transcription for this feature to be enabled. View the [transcription guide](/guides/products/transcription) for more details.  ⚠️ You must be using [Daily Prebuilt](https://daily.co/blog/daily-prebuilt-video-chat) to use `enable_live_captions_ui`. */
  enable_live_captions_ui?: boolean;
  /** Determines whether the participant using the meeting token can see the Recording button in Daily Prebuilt's UI, which can be found in the video call tray. If this value is `false`, the button will not be included in the tray. If it's `true`, the Recording button will be displayed.  This option is useful when only specific call participants should have recording permissions.   ⚠️ You must be using [Daily Prebuilt](https://daily.co/prebuilt) to use `enable_recording_ui`. */
  enable_recording_ui?: boolean;
  enable_terse_logging?: EnableTerseLogging;
  /** Requires the `enable_knocking` property to be set on the room. By default, if a user joins a room with `enable_knocking` set, and with a token, they will bypass the waiting screen and join the room directly. If this property is set to `true`, the user will be required to request access, and the owner will need to accept them before they can join. */
  knocking?: boolean;
  /** Start cloud recording when the user joins the room. This can be used to always record and archive meetings, for example in a customer support context.  Note: This requires the `enable_recording` property of the room or token to be set to `cloud`. If you want to automatically record calls with other recording modes, use `callObject.startRecording()` after `await callObject.join()` in your code. */
  start_cloud_recording?: boolean;
  /** Options for use when `start_cloud_recording` is `true`. See [`startRecording`](/products/daily-js/instance-methods/start-recording) for available options.  ⚠️ Specifying too many options may cause the token size to be very large. It is recommended to use token less than 2048 characters. For complex usecases, use the daily-js API. */
  start_cloud_recording_opts?: { [key: string]: unknown };
  /** Start transcription when an owner joins the room. This property can be used to always transcribe meetings once an owner joins. */
  auto_start_transcription?: boolean;
  /** (For meetings that open in a separate browser tab.) When a user leaves a meeting using the button in the in-call menu bar, the browser tab closes. This can be a good way, especially on mobile, for users to be returned to a previous website flow after a call. */
  close_tab_on_exit?: boolean;
  /** (For meetings that open in a separate browser tab.) When a user leaves a meeting using the button in the in-call menu bar, the browser loads this URL. A query string that includes a parameter of the form `recent-call=<domain>/<room>` is appended to the URL. On mobile, you can redirect to a deep link to bring a user back into your app.  If the [`redirect_on_meeting_exit_allowed_hosts`](/reference/rest-api/domain/set-domain-config#body-properties-redirect-on-meeting-exit-allowed-hosts) domain property is set, this destination must be permitted by that allowlist, or the redirect is dropped and the participant is not redirected on leaving. This applies to [self-signed tokens](/docs/guides/privacy-and-security/self-signing-tokens) as well as tokens created through this API. */
  redirect_on_meeting_exit?: string;
  /** The default language of the [Daily prebuilt video call UI](/products/prebuilt), for this room.   Setting the language at the token level will override any room or domain-level language settings you have.  `*` Norwegian `"no"` and Russian `"ru"` are only available in the new Daily Prebuilt.  See [language settings](/products/prebuilt/language) for all supported values and priority order. */
  lang?: "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "jp" | "ka" | "nl" | "no" | "pt" | "pt-BR" | "pl" | "ru" | "sv" | "tr" | "user";
  permissions?: Permissions;
};

/** the configuration object passed to the POST API that creates the dial-in config. */
export type DomainDialinConfigCreateReq = {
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
};

export type DomainDialinConfigInfoRes = {
  /** A unique, opaque ID for this object. You can use this ID in API calls, and in paginated list operations. */
  id?: string;
  /** describes the type of configuration. It can be pinless_dialin or pin_dialin. */
  type?: "pinless_dialin" | "pin_dialin";
  config?: DomainDialinConfigCreateReq;
};

/** the configuration object passed to update an existing pinless or pin dial-in. */
export type DomainDialinConfigUpdateReq = {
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
};

export type Webhook = {
  /** The unique identifier for this webhook. */
  uuid?: string;
  /** The webhook server endpoint that was provided. */
  url: string;
  /** A secret that can be used to verify the signature of the webhook. */
  hmac?: string;
  /** The basic auth credentials that will be used to POST to the webhook URL. */
  basicAuth?: string;
  /** The retry configuration for this webhook endpoint to use. The default is circuit-breaker. */
  retryType?: "circuit-breaker" | "exponential";
  /** The set of event types this webhook is subscribed to. Deliveries can be duplicated, and in rare cases a duplicate `participant.joined` or `participant.left` delivery carries a different `id` than the original. Deduplicate those two events on the event `type` plus the payload's `session_id` rather than on `id`. See the [webhooks overview](/reference/rest-api/webhooks) for details. */
  eventTypes?: ("recording.ready-to-download" | "recording.started" | "recording.error" | "streaming.started" | "streaming.updated" | "streaming.ended" | "streaming.error" | "streaming.warning" | "meeting.started" | "meeting.ended" | "participant.joined" | "participant.left" | "waiting-participant.joined" | "waiting-participant.left" | "batch-processor.job-finished" | "batch-processor.error" | "dialout.connected" | "dialout.error" | "dialout.stopped" | "dialout.warning" | "dialout.answered" | "dialin.ready" | "dialin.connected" | "dialin.error" | "dialin.stopped" | "dialin.warning" | "transcript.ready-to-download" | "transcript.started" | "transcript.error" | "calltransfer.triggered" | "calltransfer.initiated" | "calltransfer.answered" | "calltransfer.completed")[];
  /** The current state of the webhook. "FAILED" | "ACTIVE" */
  state?: string;
  /** The number of consecutive failures this webhook has made. */
  failedCount?: number;
  /** The ISO 8601 time of the last moment an event was pushed to the webhook server. */
  lastMomentPushed?: string;
  /** The domain ID this webhook is associated with. */
  domainId?: string;
  /** The ISO 8601 time of when this webhook was created. */
  createdAt?: string;
  /** The ISO 8601 time of when this webhook was last updated. */
  updatedAt?: string;
};

export type PostWebhook = {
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
};

export type UpdateWebhook = {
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
};

export type MeetingsMeetingGetRes = {
  id?: string;
  room?: string;
  start_time?: number;
  duration?: number;
  ongoing?: boolean;
  max_participants?: number;
};

export type MeetingParticipantsGetRes = {
  data?: ({ id?: string; room?: string; start_time?: number; duration?: number; ongoing?: boolean; max_participants?: number })[];
};
