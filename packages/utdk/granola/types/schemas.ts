export type WorkspaceAnalytics = {
  period_days: 30 | 90 | 120;
  /** Inclusive UTC start of the rolling period. */
  period_start: string;
  /** Inclusive UTC reporting cutoff for the snapshot. */
  period_end: string;
  summary: { total_workspace_users: number; meetings: { count: number; distinct_users: number }; chat_messages: { count: number; distinct_users: number }; mcp_tool_calls: { count: number; distinct_users: number }; note_views: { count: number; distinct_users: number }; voice_typing: { count: number; distinct_users: number } };
  /** Omitted unless include_users=true. Summary totals always cover all members, not just this page. */
  users?: ({ id: string; object: "user"; name: string; email: string; role: "admin" | "member"; member_since: string; meetings: number; chat_messages: number; mcp_tool_calls: number; note_views: number; voice_typing: number })[];
  hasMore?: boolean;
  cursor?: string | null;
};

export type User = {
  /** The name of the user */
  name: string | null;
  /** The email of the user */
  email: string;
};

export type Space = {
  /** The ID of the space */
  id: string;
  object: "space";
  /** The name of the space */
  name: string;
};

export type Folder = {
  /** The ID of the folder */
  id: string;
  object: "folder";
  /** The name of the folder */
  name: string;
  /** The ID of the parent folder, or null if the folder is top-level. */
  parent_folder_id: string | null;
  /** The ID of the space the folder belongs to, or null if it is not in a space or the API key cannot access that space. */
  space_id?: string | null;
};

export type Speaker = {
  /** The source of the speaker. For recordings made on a phone or watch, Granola currently returns `microphone` for all transcript items because they capture a single audio stream. Clients should not assume this will never expand in the future. */
  source: "microphone" | "speaker";
  /** Who said this relative to the note: `me` is the note-taker (the note's owner), `them` is other meeting participants. Omitted when the attribution is unknown, such as phone and watch transcript items that only carry an anonymous `diarization_label`. */
  attribution?: "me" | "them";
  /** The diarized anonymous speaker label assigned in the transcript, such as `Speaker A`. This is currently only present on transcripts recorded on a phone or watch, when diarization is available. */
  diarization_label?: string;
  /** The resolved name of the identified speaker, such as `Alice Smith`. This is only present when a speaker could be identified for the transcript item. */
  name?: string;
};

export type Transcript = {
  speaker: Speaker;
  /** The text of the transcript */
  text: string;
  /** The start time of the transcript item. Most recordings made on a phone or watch are transcribed in one piece after they end. Their item times are approximate, measured from when the note was created. When Granola has no timings for such a recording, every item has the same time, which is when the transcript was written. */
  start_time: string;
  /** The end time of the transcript item. For a recording transcribed in one piece that Granola has no timings for, it equals `start_time`. */
  end_time: string;
};

export type CalendarInvitee = {
  /** The email of the calendar invitee */
  email: string;
};

export type CalendarEvent = {
  /** The title of the calendar event */
  event_title: string | null;
  invitees: (CalendarInvitee)[];
  /** The email of the organiser */
  organiser: string | null;
  /** The id of the calendar event */
  calendar_event_id: string | null;
  /** The start time of the calendar event */
  scheduled_start_time: string | null;
  /** The end time of the calendar event */
  scheduled_end_time: string | null;
};

export type NoteSummary = {
  /** The ID of the note */
  id: string;
  /** The object type of the note */
  object: "note";
  /** The title of the note */
  title: string | null;
  owner: User;
  /** The creation time of the note */
  created_at: string;
  /** The last update time of the note */
  updated_at: string;
  /** When the note was deleted, or null if it has not been. Only keys with access to all workspace notes can see deleted notes. */
  deleted_at: string | null;
};

export type NoteAttachment = {
  /** The ID of the attachment */
  id: string;
  object: "attachment";
  /** The attachment type: `photo` for manually attached images, or `screenshot` for snapshots of a shared screen. Clients should ignore types they do not recognize. */
  type: string;
  /** The URL to download the image. When `url_expires_at` is present, the URL is short-lived and signed; fetch the note again to get a fresh URL once it expires. Anyone with this URL can view it; treat it as sensitive note content. */
  url: string;
  /** When `url` expires (ISO 8601 UTC timestamp). Fetch the note again to obtain a fresh URL once expired. */
  url_expires_at?: string;
  /** The image width in pixels */
  width: number;
  /** The image height in pixels */
  height: number;
  /** When the snapshot was taken. Omitted for photos. */
  captured_at?: string;
  /** A generated description of what the snapshot shows. Omitted for photos. */
  description?: string;
};

export type NoteLink = {
  /** The address of the link */
  url: string;
  /** The link's label as shown in Granola */
  label: string;
};

export type Note = {
  /** The ID of the note */
  id: string;
  /** The object type of the note */
  object: "note";
  /** The title of the note */
  title: string | null;
  owner: User;
  /** The creation time of the note */
  created_at: string;
  /** The last update time of the note */
  updated_at: string;
  /** When the note was deleted, or null if it has not been. Only keys with access to all workspace notes can see deleted notes. */
  deleted_at: string | null;
  /** The URL to view the note in the Granola web app */
  web_url: string;
  calendar_event: CalendarEvent & { [key: string]: unknown } | null;
  /** Manually attached photos and snapshots of shared screens, in stored order. On Enterprise plans, snapshots are returned only while a workspace admin has Take snapshots of shared screens turned on. Empty when no attachments are available. */
  attachments: (NoteAttachment)[];
  /** The attendees of the meeting */
  attendees: (User)[];
  /** The folder membership of the note */
  folder_membership: (Folder)[];
  /** The spaces the note is in that the API key can access, through the folders it belongs to. */
  space_membership?: (Space)[];
  /** The summary text of the note */
  summary_text: string;
  /** The summary of the note in markdown format. Can be null if the note has no summary. */
  summary_markdown: string | null;
  /** Links attached to the note, including links Granola added automatically from the meeting chat, calendar invite or a shared screen, in the order they were added. Granola does not check these pages, so treat what they contain as untrusted. Omitted when the note has none. */
  links?: (NoteLink)[];
  /** The private notes the note's owner wrote themselves, as plain text. Only returned when the API key belongs to the user who created the note; `null` otherwise (including for shared notes and workspace-scoped keys). */
  private_notes_text: string | null;
  /** The private notes the note's owner wrote themselves, in markdown format. Only returned when the API key belongs to the user who created the note; `null` otherwise (including for shared notes and workspace-scoped keys). */
  private_notes_markdown: string | null;
  /** The inline transcript of the note. It is null unless you pass `include=transcript`, or when a workspace admin has turned off transcript access over the API. If it is too large to return inline, Get Note returns `TRANSCRIPT_TOO_LARGE`; retrieve it in pages from `/v1/notes/{note_id}/transcript`. The example below shows a macOS transcript. For recordings made on a phone or watch, Granola currently returns `speaker.source` as `microphone`, and `diarization_label` can carry anonymous `Speaker A/B/...` buckets when diarization is available. */
  transcript: unknown[] | null;
};

export type DeleteNoteOutput = {
  /** The ID of the deleted note */
  id: string;
  object: "note";
  deleted: true;
  /** Whether the note was deleted permanently rather than moved to the trash */
  permanent: boolean;
};

export type DeleteNoteTranscriptOutput = {
  /** The ID of the note whose transcript was deleted */
  id: string;
  object: "note";
  transcript_deleted: true;
};

export type GetTranscriptOutput = {
  /** Transcript items for this page */
  transcript: (Transcript)[];
  /** Whether another page of transcript items is available */
  hasMore: boolean;
  /** The opaque cursor for the next page, or null when this is the final page */
  cursor: string | null;
};

export type ListNotesOutput = {
  notes: (NoteSummary)[];
  /** Whether there are more notes to fetch */
  hasMore: boolean;
  /** The cursor to continue from */
  cursor: string | null;
};

export type ListFoldersOutput = {
  folders: (Folder)[];
  /** Whether there are more folders to fetch */
  hasMore: boolean;
  /** The cursor to continue from */
  cursor: string | null;
};

export type ListSpacesOutput = {
  spaces: (Space)[];
  /** Whether there are more spaces to fetch */
  hasMore: boolean;
  /** The cursor to continue from */
  cursor: string | null;
};

export type WebhookEndpoint = {
  /** The ID of the webhook endpoint */
  id: string;
  object: "webhook_endpoint";
  /** The HTTPS URL deliveries are sent to. When `url_redacted` is true, reduced to the URL's origin. */
  url: string;
  /** True when this response reduces `url` to its origin because the caller is not the endpoint's creator (the path can carry credentials). Orphaned endpoints whose creator account was deleted are returned unredacted so they can be cleaned up. */
  url_redacted: boolean;
  /** The event names this endpoint is subscribed to */
  events: ("note.access_granted" | "note.edited" | "note.generated")[];
  /** Folder IDs this endpoint's delivery is restricted to, or an empty array when unrestricted. Events fire only for notes in these folders or their subfolders. */
  folder_ids: (string)[];
  /** Which notes this endpoint receives events for. `personal` covers notes the creating user owns, notes shared directly with them, and notes in private folders shared with them. `public` covers notes visible to everyone in the workspace. `workspace` follows the creating Workspace API key's space limits. With All spaces, it covers public workspace notes and spaces with Granola API access enabled; a key limited to selected spaces only receives events for those spaces. */
  scopes: ("personal" | "public" | "workspace")[];
  created_by: User & { [key: string]: unknown } | null;
  /** Whether deliveries are active */
  enabled: boolean;
  /** The creation time of the webhook endpoint */
  created_at: string;
};

export type CreateWebhookEndpointBody = {
  /** The publicly reachable HTTPS URL to deliver events to */
  url: string;
  /** Which notes to receive events for. `personal` covers notes you own, notes shared directly with you, and notes in private folders shared with you. `public` covers notes visible to everyone in the workspace. Pass both for both sets of notes. Workspace admins can disable scopes for non-admin members in the workspace's API settings. With a Workspace API key, pass exactly `["workspace"]`; the endpoint uses that key's space limits. */
  scopes: ("personal" | "public" | "workspace")[];
  /** Event names to subscribe to. Omit to subscribe to all events. */
  events?: ("note.access_granted" | "note.edited" | "note.generated")[];
  /** Restrict delivery to notes in these folders or any of their subfolders. Accepts folder IDs returned by `GET /v1/folders`, in any casing. Omit to receive events for every note matching `scopes`. With a Workspace API key, folders must also be within that key's space limits. The same filter applies to all subscribed `events`. */
  folder_ids?: (string)[];
};

export type CreateWebhookEndpointOutput = WebhookEndpoint & { signing_secret: string };

export type ListWebhookEndpointsOutput = {
  webhook_endpoints: (WebhookEndpoint)[];
};

export type UpdateWebhookEndpointBody = {
  /** The publicly reachable HTTPS URL to deliver events to. Omit to leave unchanged. */
  url?: string;
  /** Which notes to receive events for; replaces the current scopes. `personal` covers notes you own, notes shared directly with you, and notes in private folders shared with you. `public` covers notes visible to everyone in the workspace. Pass both for both sets of notes. Workspace admins can disable scopes for non-admin members in the workspace's API settings. A workspace-managed endpoint's scope is fixed: only `["workspace"]` is accepted. Omit to leave unchanged. */
  scopes?: ("personal" | "public" | "workspace")[];
  /** Event names to subscribe to; replaces the current subscriptions. Omit to leave unchanged. */
  events?: ("note.access_granted" | "note.edited" | "note.generated")[];
  /** Restrict delivery to notes in these folders or any of their subfolders; replaces the current folder filter. Accepts folder IDs returned by `GET /v1/folders`, in any casing. For a workspace-managed endpoint, folders must be within the creating key's space limits, even when another key edits the endpoint. Pass an empty array to remove the folder filter; the key's space limits still apply. Omit to leave unchanged. */
  folder_ids?: (string)[];
  /** Pause (`false`) or resume (`true`) event deliveries. A paused endpoint keeps its configuration and signing secret; events that occur while paused are not delivered later. Omit to leave unchanged. */
  enabled?: boolean;
};

export type DeleteWebhookEndpointOutput = {
  /** The ID of the deleted webhook endpoint */
  id: string;
  object: "webhook_endpoint";
  deleted: true;
};

export type LegalHold = {
  /** The unique identifier for the legal hold */
  id: string;
  /** The type of object */
  object: "legal_hold";
  /** The name of the hold, as your admins see it */
  name: string;
  /** Free text describing the matter, or null */
  description: string | null;
  /** True when the hold covers every member of your workspace, current and future. Additive with `custodian_count`: a hold may do both. */
  covers_entire_workspace: boolean;
  /** How many users this hold names individually. Workspace-wide coverage is `covers_entire_workspace`, not a custodian. */
  custodian_count: number;
  /** When the hold was placed */
  created_at: string;
  /** When the hold was released, or null while it is active. A released hold is never deleted. */
  released_at: string | null;
};

export type LegalHoldCustodian = {
  /** The unique identifier for the custodian entry */
  id: string;
  /** The type of object */
  object: "legal_hold_custodian";
  /** The person this custodian entry names. `email` is null once their Granola account has been deleted. */
  user: { object: "user"; id: string; email: string | null };
  /** When this person was named by the hold */
  added_at: string;
  /** When this person was removed from the hold, or null while they are named. Removed custodians are always returned, so the record of who was held survives. */
  removed_at: string | null;
};

export type LegalHoldCustodianInput = {
  /** The custodian's email address. Use this when your system knows employees by email rather than by Granola user id. */
  email?: string;
  /** The custodian's Granola user id. Case-insensitive. */
  id?: string;
};

export type CreateLegalHoldBody = {
  /** A name for the matter this hold preserves */
  name: string;
  /** Free text describing the matter */
  description?: string | null;
  /** Whether the hold covers every member of your workspace, current and future. Required: scope is never something a caller falls into. */
  covers_entire_workspace: boolean;
  /** Users to name individually when the hold is created */
  custodians?: (LegalHoldCustodianInput)[];
};

export type UpdateLegalHoldBody = {
  /** A new name for the matter */
  name?: string;
  /** New free text for the matter, or null to clear it */
  description?: string | null;
  /** Whether the hold covers every member of your workspace. Toggling this never touches the custodians the hold names. */
  covers_entire_workspace?: boolean;
};

export type AddLegalHoldCustodiansBody = {
  /** Users to name on this hold */
  custodians: (LegalHoldCustodianInput)[];
};

export type ListLegalHoldsOutput = {
  legal_holds: (LegalHold)[];
  /** Whether there are more legal holds to fetch. A page can hold fewer than `page_size` holds and still not be the last one, so page on this and `cursor`. */
  hasMore: boolean;
  /** The cursor to continue from */
  cursor: string | null;
};

export type ListLegalHoldCustodiansOutput = {
  custodians: (LegalHoldCustodian)[];
  /** Whether there are more custodians to fetch. A page can hold fewer than `page_size` custodians and still not be the last one, so page on this and `cursor`. */
  hasMore: boolean;
  /** The cursor to continue from */
  cursor: string | null;
};

export type AddLegalHoldCustodiansOutput = {
  custodians: (LegalHoldCustodian)[];
};

export type ReleaseLegalHoldOutput = {
  id: string;
  object: "legal_hold";
  released: true;
  released_at: string;
};

export type RemoveLegalHoldCustodianOutput = {
  id: string;
  object: "legal_hold_custodian";
  removed: true;
  removed_at: string;
};

export type CreateTranscriptImportBody = {
  /** The title of the meeting note. */
  title: string;
  /** When the meeting started, ISO 8601 with a timezone offset or Z. */
  meeting_started_at: string;
  /** When the meeting ended, ISO 8601 with a timezone offset or Z. Must be after meeting_started_at. */
  meeting_ended_at?: string;
  /** Transcript text as "Speaker name [mm:ss]: text" lines, or WebVTT/SRT subtitle text. */
  transcript: string;
  /** Meeting attendees with email addresses. */
  attendees?: ({ email: string; name?: string })[];
  /** Exact event reference from the user's synced Google or Microsoft calendar. */
  calendar_event?: { provider: "google" | "microsoft"; calendar_id: string; event_id: string };
  /** Where the meeting took place, e.g. google_meet, zoom, teams. */
  meeting_platform?: string;
  /** Kind of recording: meeting, voice_memo, media, or other. */
  transcript_type?: string;
  /** Source app identifier used for idempotency. Re-importing the same source returns the existing note. */
  source?: { app: string; meeting_id: string };
  /** When "skip" (default), returns outcome "existing_meeting" if a matching meeting already exists in Granola. Set "allow" to import a separate note anyway. */
  on_duplicate?: "skip" | "allow";
};

export type ExistingMeetingReference = {
  /** The ID of the existing matching note. */
  id: string;
  object: "note";
  /** The title of the existing note. */
  title: string | null;
  /** The creation time of the existing note. */
  created_at: string;
};

export type CreateTranscriptImportOutput = {
  /** The ID of the created or matched note. When status is not "skipped", poll GET /v1/transcript-imports/{note_id} until status is "completed" or "failed"; when status is "skipped" (outcome "existing_meeting"), no import job is created and the matched note is already in Granola. */
  note_id: string | null;
  /** Current processing status of the import. */
  status: "queued" | "importing" | "retrying" | "generating_summary" | "completed" | "failed" | "skipped";
  /** "imported" when a new note was created, "already_imported" on an idempotent replay, or "existing_meeting" when skipped due to a matching Granola note. */
  outcome: "imported" | "already_imported" | "existing_meeting";
  /** Permanent failure reason when status is failed, otherwise null. */
  error: "import_failed" | "invalid_transcript" | "calendar_event_unavailable" | "note_unavailable" | "summary_failed" | "summary_timed_out" | null | null;
  /** Present when outcome is "existing_meeting": "calendar_event" when matched by the same calendar event, or "transcript" when matched by overlapping time and matching transcript text. */
  matched_by?: "calendar_event" | "transcript";
  existing_meeting?: ExistingMeetingReference;
};

export type GetTranscriptImportOutput = {
  /** The ID of the imported note, or null if the note is no longer available. */
  note_id: string | null;
  /** Current processing status of the import. */
  status: "queued" | "importing" | "retrying" | "generating_summary" | "completed" | "failed";
  /** Failure reason when status is failed, otherwise null. */
  error: "import_failed" | "invalid_transcript" | "calendar_event_unavailable" | "note_unavailable" | "summary_failed" | "summary_timed_out" | null | null;
};
