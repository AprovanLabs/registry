import type { AddLegalHoldCustodiansOutput, CreateTranscriptImportOutput, CreateWebhookEndpointOutput, DeleteNoteOutput, DeleteNoteTranscriptOutput, DeleteWebhookEndpointOutput, GetTranscriptImportOutput, GetTranscriptOutput, LegalHold, LegalHoldCustodianInput, ListFoldersOutput, ListLegalHoldCustodiansOutput, ListLegalHoldsOutput, ListNotesOutput, ListSpacesOutput, ListWebhookEndpointsOutput, Note, NoteSummary, ReleaseLegalHoldOutput, RemoveLegalHoldCustodianOutput, WebhookEndpoint, WorkspaceAnalytics } from "./schemas.js";

export type GranolaClient = {
  /**
   * Read a rolling usage snapshot for current workspace members. Requires an analytics API key. Summary only by default; include_users=true adds paginated member counts. Snapshots refresh approximately every six hours and recalculate the rolling period for current workspace members. Results may change when members leave or source data is deleted.
   */
  getV1Analytics: (input: {
    /** Rolling period in days, ending at the snapshot timestamp. */
    days?: "30" | "90" | "120";
    /** Include a page of members with their role and activity counts, including members with no recorded activity. */
    include_users?: "true" | "false";
    /** Maximum member rows per page when include_users=true. */
    page_size?: number;
    /** Continue the member breakdown with the same days and include_users=true. If the snapshot refreshes, restart without a cursor. */
    cursor?: string;
  }) => Promise<WorkspaceAnalytics>;

  /**
   * Lists the notes the API key can read, newest first by creation time. Only notes with a generated summary are returned.
   */
  listNotes: (input: {
    /** Return notes created before this date */
    created_before?: string | string;
    /** Return notes created after this date */
    created_after?: string | string;
    /** Return notes updated after this date */
    updated_after?: string | string;
    /** Return notes in this folder and any of its child folders. Folder IDs are case-insensitive. Use the list folders endpoint to discover folder IDs. */
    folder_id?: string;
    /** The cursor to continue from */
    cursor?: string;
    /** Maximum number of notes to return per page */
    page_size?: number;
    /** Return notes in this space. Space IDs are case-insensitive. Use the list spaces endpoint to discover space IDs. */
    space_id?: string;
  }) => Promise<ListNotesOutput>;

  /**
   * Returns one note with its summary, attendees, calendar event and folders. Pass `include=transcript` to add the transcript. A note the key cannot read, or one without a generated summary, returns `NOTE_NOT_FOUND`.
   */
  getNote: (input: {
    /** The ID of the note (case-insensitive) */
    note_id: string;
    /** Include the note transcript in the response. If a workspace admin has turned off transcript access over the API, `transcript` is null. If it is too large to return inline, Get Note returns `TRANSCRIPT_TOO_LARGE`; retrieve it in pages from `/v1/notes/{note_id}/transcript`. */
    include?: "transcript";
  }) => Promise<Note>;

  /**
   * Moves a note to the trash, as deleting it in Granola does. Trashed notes are permanently deleted after the trash retention period. Pass `permanent=true` to delete it permanently now, including its transcript and attachments. Personal API keys can delete only notes their owner created. Requires the Delete notes and transcripts permission on the key. Deleting a note that is already in the trash returns 200.
   */
  deleteNote: (input: {
    /** The ID of the note (case-insensitive) */
    note_id: string;
    /** Delete the note permanently instead of moving it to the trash: its transcript and attachments are destroyed and can't be restored. */
    permanent?: "true" | "false";
  }) => Promise<DeleteNoteOutput>;

  /**
   * Retrieve a meeting transcript in pages, including when Get Note returns `TRANSCRIPT_TOO_LARGE`. Pass `from_time` to start partway through, for example at an excerpt from Search transcripts.
   */
  getTranscript: (input: {
    /** The ID of the note (case-insensitive) */
    note_id: string;
    /** The opaque cursor returned by the previous page */
    cursor?: string;
    /** Start at the first transcript item that ends after this UTC timestamp, skipping everything earlier. Pass a passage's `start_time` from Search transcripts to read the conversation from that point. It only sets where the first page starts: it is ignored when `cursor` is set, so it is safe to send on every page. A recording transcribed in one piece that Granola has no timings for is returned from the beginning. */
    from_time?: string;
    /** The maximum number of transcript items to return */
    page_size?: number;
  }) => Promise<GetTranscriptOutput>;

  /**
   * Permanently deletes a note's transcript. The note and its summary are kept. The transcript can't be restored. It needs the Delete notes and transcripts permission. Personal API keys can delete only the transcripts of notes their owner created. Deleting a transcript that is already deleted returns 200.
   */
  deleteTranscript: (input: {
    /** The ID of the note (case-insensitive) */
    note_id: string;
  }) => Promise<DeleteNoteTranscriptOutput>;

  /**
   * Creates a private meeting note from transcript text (either `"Speaker name [mm:ss]: text"` lines or WebVTT/SRT subtitle text) and generates a summary in the background. Requires a Personal API key (`Personal notes` scope); workspace API keys are not supported. On Enterprise plans, workspace admins can turn off transcript imports in API access settings. Pass `source` for idempotent retries: re-importing the same source returns `200` with `outcome: "already_imported"`. By default (`on_duplicate: "skip"`), if a matching Granola note already exists for the meeting, returns `200` with `outcome: "existing_meeting"` and `status: "skipped"` without creating a new note; pass `on_duplicate: "allow"` to import anyway. When `status` is not `"skipped"`, poll `GET /v1/transcript-imports/{note_id}` until `status` is `"completed"` or `"failed"`. Once `"completed"`, the note is available from `GET /v1/notes/{note_id}`.
   */
  createTranscriptImport: (input: {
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
  }) => Promise<CreateTranscriptImportOutput>;

  /**
   * Returns the processing status of a transcript import created by the API key's owner (`queued`, `importing`, `retrying`, `generating_summary`, `completed`, or `failed`). Poll until `status` is `"completed"` or `"failed"`. Once `"completed"`, fetch the note and generated summary from `GET /v1/notes/{note_id}`.
   */
  getTranscriptImport: (input: {
    /** The ID of the note (case-insensitive) */
    note_id: string;
  }) => Promise<GetTranscriptImportOutput>;

  /**
   * Lists the folders the API key can read, ordered by name.
   */
  listFolders: (input: {
    /** The cursor to continue from */
    cursor?: string;
    /** Maximum number of folders to return per page */
    page_size?: number;
  }) => Promise<ListFoldersOutput>;

  /**
   * Lists the spaces the API key can access, ordered by name.
   */
  listSpaces: (input: {
    /** The cursor to continue from */
    cursor?: string;
    /** The number of spaces to return */
    page_size?: number;
  }) => Promise<ListSpacesOutput>;

  /**
   * Lists your workspace's audit events, newest first. Requires an Audit API key.
   */
  listAuditEvents: (input: {
    /** Return only events with this exact action, or events whose action starts with it followed by a dot (`workspace` returns `workspace.member_added` but not `workspace_automation.created`). Lowercase, as actions are. */
    action?: string;
    /** Return events that occurred before this date. Must fall within the one-year retention window; an earlier date is rejected. */
    occurred_before?: string | string;
    /** Return events that occurred after this date. Must fall within the one-year retention window; an earlier date is rejected. */
    occurred_after?: string | string;
    /** The cursor to continue from */
    cursor?: string;
    /** Maximum number of audit events to return per page */
    page_size?: number;
  }) => Promise<{ events: ({ id: string; object: "audit_event"; action: string; occurred_at: string; collected_at: string; actor: { object: "api_key"; id_suffix: string } | { object: "user"; id: string | null; email: string | null } | { object: "system" } | { object: "anonymous" }; data: { [key: string]: unknown }; context: { ip_address: string | null; user_agent: string | null; client_version: string | null } })[]; hasMore: boolean; cursor: string | null }>;

  /**
   * Lists the webhook endpoints the API key can manage, oldest first. A Workspace API key limited to selected spaces only lists endpoints created with that exact key. An unrestricted Workspace API key can also list endpoints created by other keys in the same workspace.
   */
  listWebhookEndpoints: () => Promise<ListWebhookEndpointsOutput>;

  /**
   * Registers an HTTPS URL to receive event deliveries. With a Workspace API key the endpoint is workspace-managed: pass `scopes: ["workspace"]`. Delivery follows that key's space limits, and `folder_ids` may only reference folders the key can list.
   */
  createWebhookEndpoint: (input: {
    /** The publicly reachable HTTPS URL to deliver events to */
    url: string;
    /** Which notes to receive events for. `personal` covers notes you own, notes shared directly with you, and notes in private folders shared with you. `public` covers notes visible to everyone in the workspace. Pass both for both sets of notes. Workspace admins can disable scopes for non-admin members in the workspace's API settings. With a Workspace API key, pass exactly `["workspace"]`; the endpoint uses that key's space limits. */
    scopes: ("personal" | "public" | "workspace")[];
    /** Event names to subscribe to. Omit to subscribe to all events. */
    events?: ("note.access_granted" | "note.edited" | "note.generated")[];
    /** Restrict delivery to notes in these folders or any of their subfolders. Accepts folder IDs returned by `GET /v1/folders`, in any casing. Omit to receive events for every note matching `scopes`. With a Workspace API key, folders must also be within that key's space limits. The same filter applies to all subscribed `events`. */
    folder_ids?: (string)[];
  }) => Promise<CreateWebhookEndpointOutput>;

  /**
   * Changes an endpoint's URL, scopes, events, folder filter or enabled state. Fields you leave out stay as they are. A space-limited Workspace API key can only update endpoints created with that exact key. A workspace-managed endpoint keeps its creating key's space limits, regardless of which authorized key edits it.
   */
  updateWebhookEndpoint: (input: {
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
    /** The ID of the webhook endpoint. Case-insensitive. */
    webhook_endpoint_id: string;
  }) => Promise<WebhookEndpoint>;

  /**
   * Deletes a webhook endpoint. Granola stops sending it events. A space-limited Workspace API key can only delete endpoints created with that exact key. An unrestricted Workspace API key can delete endpoints created by other keys in the same workspace.
   */
  deleteWebhookEndpoint: (input: {
    /** The ID of the webhook endpoint. Case-insensitive. */
    webhook_endpoint_id: string;
  }) => Promise<DeleteWebhookEndpointOutput>;

  /**
   * Lists every legal hold in your workspace, newest first. Released holds are returned alongside active ones, each carrying `released_at`.
   */
  listLegalHolds: (input: {
    /** The cursor to continue from */
    cursor?: string;
    /** Maximum number of legal holds to return per page */
    page_size?: number;
  }) => Promise<ListLegalHoldsOutput>;

  /**
   * Places a named legal hold on custodians in your workspace. Granola preserves a custodian's notes, transcripts and attachments while any hold covering them is active. Custodians see no change in the product.
   */
  createLegalHold: (input: {
    /** A name for the matter this hold preserves */
    name: string;
    /** Free text describing the matter */
    description?: string | null;
    /** Whether the hold covers every member of your workspace, current and future. Required: scope is never something a caller falls into. */
    covers_entire_workspace: boolean;
    /** Users to name individually when the hold is created */
    custodians?: (LegalHoldCustodianInput)[];
  }) => Promise<LegalHold>;

  /**
   * Returns one legal hold. A released hold is still returned, carrying `released_at`.
   */
  getLegalHold: (input: {
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
  }) => Promise<LegalHold>;

  /**
   * Renames or re-describes a hold, or widens and narrows its workspace-wide coverage. Toggling coverage never touches the custodians the hold names. A released hold cannot be updated.
   */
  updateLegalHold: (input: {
    /** A new name for the matter */
    name?: string;
    /** New free text for the matter, or null to clear it */
    description?: string | null;
    /** Whether the hold covers every member of your workspace. Toggling this never touches the custodians the hold names. */
    covers_entire_workspace?: boolean;
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
  }) => Promise<LegalHold>;

  /**
   * Releases a hold. Release is terminal: the hold is never deleted, there is no un-release, and a matter that reopens is a new hold. Releasing an already-released hold returns its original `released_at`.
   */
  releaseLegalHold: (input: {
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
  }) => Promise<ReleaseLegalHoldOutput>;

  /**
   * Lists the users a hold names, oldest first. Removed custodians are returned alongside active ones, each carrying `removed_at`.
   */
  listLegalHoldCustodians: (input: {
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
    /** The cursor to continue from */
    cursor?: string;
    /** Maximum number of custodians to return per page */
    page_size?: number;
  }) => Promise<ListLegalHoldCustodiansOutput>;

  /**
   * Names users on a hold, by email or by Granola user id. Idempotent: the response carries the request's full resolved set, whether each entry was newly added or already present.
   */
  addLegalHoldCustodians: (input: {
    /** Users to name on this hold */
    custodians: (LegalHoldCustodianInput)[];
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
  }) => Promise<AddLegalHoldCustodiansOutput>;

  /**
   * Removes a custodian from a hold. The record of who was held survives: the entry is returned by the list endpoint with `removed_at` set. A custodian id that was never issued returns 404.
   */
  removeLegalHoldCustodian: (input: {
    /** The legal hold id. Case-insensitive. */
    hold_id: string;
    /** The custodian entry id. Case-insensitive. */
    custodian_id: string;
  }) => Promise<RemoveLegalHoldCustodianOutput>;

  /**
   * Search notes by keyword in their titles and summaries, or filter them by participant, folder, space or date. Private notes and transcripts are not searched.  Recent notes can be missing until their summary is generated; use List notes for a complete listing. Keys with the Notes by ID scope get no results.
   */
  searchNotes: (input: {
    /** Words to search for in titles and summaries. An entry matches when all its words appear in the title or in the summary, in any order; a note needs only one entry to match. */
    keywords?: (string)[];
    /** Only meetings with this person or company on the calendar invite: a name, email, company or domain. It does not match names mentioned in the notes. */
    participant?: string;
    /** Only notes in this folder and its child folders. Use List folders to find folder IDs. */
    folder_id?: string;
    /** Only notes in this space and its folders. Use List spaces to find space IDs. Combines with folder_id. */
    space_id?: string;
    /** Only meetings that started at or after this date or UTC timestamp. A date means midnight UTC. Notes without a calendar event use their creation time. */
    from_date?: string | string;
    /** Only meetings that started at or before this date or UTC timestamp. A date means midnight UTC at the start of that day, so it leaves out meetings later that day. */
    to_date?: string | string;
    /** Only notes whose content or summary changed after this date or UTC timestamp. A date means midnight UTC. */
    updated_after?: string | string;
    /** Maximum number of notes to return per page */
    page_size?: number;
    /** The cursor from the previous response, to fetch the next page. Send it alone or with page_size. Cursors expire after 15 minutes. */
    cursor?: string;
  }) => Promise<{ notes: (NoteSummary & { meeting_at: string })[]; hasMore: boolean; cursor: string | null; completion_status: "more_available" | "exhausted" | "incomplete" }>;

  /**
   * Search meeting transcripts by keyword to find where something was said. Each result is a note with up to two short excerpts from its transcript; pass an excerpt's start_time to Get transcript as from_time to read the conversation from there.  Recent meetings can be missing until their note's summary is generated. Keys with the Notes by ID scope get no results.
   */
  searchTranscripts: (input: {
    /** Words to search for. Required unless cursor is set. An entry matches when all its words are said close together, in any order; a note needs only one entry to match. Synonyms and other spellings are not matched, so add them as separate entries. */
    keywords?: (string)[];
    /** Only search these notes. An ID is ignored when no note has it or the API key cannot read that note. */
    note_ids?: (string)[];
    /** Only meetings with this person or company on the calendar invite, or where they are named as a speaker: a name, email, company or domain. A meeting matched only by speaker name returns just the parts where they spoke. */
    participant?: string;
    /** Only meetings that started at or after this date or UTC timestamp. A date means midnight UTC. Notes without a calendar event use their creation time. */
    from_date?: string | string;
    /** Only meetings that started at or before this date or UTC timestamp. A date means midnight UTC at the start of that day, so it leaves out meetings later that day. */
    to_date?: string | string;
    /** Maximum number of notes to return per page */
    page_size?: number;
    /** The cursor from the previous response, to fetch the next page. Send it alone or with page_size. Cursors expire after 15 minutes. */
    cursor?: string;
  }) => Promise<{ notes: (NoteSummary & { meeting_at: string; passages: ({ text: string; start_time: string | null; matched_keywords: (string)[] })[] })[]; hasMore: boolean; cursor: string | null; completion_status: "more_available" | "exhausted" | "incomplete" }>;
};

export * from "./schemas.js";
