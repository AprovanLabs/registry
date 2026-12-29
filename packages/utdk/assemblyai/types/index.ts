import type { ParagraphsResponse, RedactedAudioResponse, SentencesResponse, SubtitleFormat, Transcript, TranscriptList, TranscriptParams, TranscriptStatus, UploadedFile, WordSearchResponse } from "./schemas.js";

export type AssemblyaiClient = {
  /**
   * Upload a media file to AssemblyAI's servers.  <Note>To upload a media file to our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> <Warning>Requests to transcribe uploaded files must use an API key from the same project as the key that was used to upload the file. If you use an API key from a different project you will get a `403` error and "Cannot access uploaded file" message.</Warning> 
   */
  uploadFile: (input: {
    body?: string;
  }) => Promise<UploadedFile>;

  /**
   * <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Retrieve a list of transcripts you created. Transcripts are sorted from newest to oldest. The previous URL always points to a page with older transcripts.  **Pagination**  This endpoint returns paginated results. The response includes a `page_details` object with the following properties: - `page_details.limit` - Maximum number of transcripts per page. - `page_details.result_count` - Total number of transcripts returned on the current page. - `page_details.current_url` - URL to the current page. - `page_details.prev_url` - URL to the previous page of older transcripts. - `page_details.next_url` - URL to the next page of newer transcripts. 
   */
  listTranscripts: (input: {
    /** Maximum amount of transcripts to retrieve */
    limit?: number;
    status?: TranscriptStatus;
    /** Only get transcripts created on this date */
    created_on?: string;
    /** Get transcripts that were created before this transcript ID */
    before_id?: string;
    /** Get transcripts that were created after this transcript ID */
    after_id?: string;
    /** Only get throttled transcripts, overrides the status filter */
    throttled_only?: boolean;
  }) => Promise<TranscriptList>;

  /**
   * <Note>To use our EU server for transcription, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Create a transcript from a media file that is accessible via a URL. 
   */
  createTranscript: (input: {
    body: TranscriptParams;
  }) => Promise<Transcript>;

  /**
   * <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Get the transcript resource. The transcript is ready when the "status" is "completed".  Requests to this endpoint are limited to 60 per minute for each API key and transcript combination. If you exceed this limit, the API returns a `429` response with a `Retry-After` header that indicates how many seconds to wait before retrying. To avoid polling, use [webhooks](/pre-recorded-audio/webhooks). 
   */
  getTranscript: (input: {
    /** ID of the transcript */
    transcript_id: string;
  }) => Promise<Transcript>;

  /**
   * <Note>To delete your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Remove the data from the transcript and mark it as deleted. <Warning>Files uploaded via the `/upload` endpoint are immediately deleted alongside the transcript when you make a DELETE request, ensuring your data is removed from our systems right away.</Warning> 
   */
  deleteTranscript: (input: {
    /** ID of the transcript */
    transcript_id: string;
  }) => Promise<Transcript>;

  /**
   * <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Export your transcript in SRT or VTT format to use with a video player for subtitles and closed captions. 
   */
  getSubtitles: (input: {
    /** ID of the transcript */
    transcript_id: string;
    subtitle_format: SubtitleFormat;
    /** The maximum number of characters per caption */
    chars_per_caption?: number;
  }) => Promise<string>;

  /**
   * <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Get the transcript split by sentences. The API will attempt to semantically segment the transcript into sentences to create more reader-friendly transcripts. 
   */
  getTranscriptSentences: (input: {
    /** ID of the transcript */
    transcript_id: string;
  }) => Promise<SentencesResponse>;

  /**
   * <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Get the transcript split by paragraphs. The API will attempt to semantically segment your transcript into paragraphs to create more reader-friendly transcripts. 
   */
  getTranscriptParagraphs: (input: {
    /** ID of the transcript */
    transcript_id: string;
  }) => Promise<ParagraphsResponse>;

  /**
   * <Note>To search through a transcription created on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Search through the transcript for keywords. You can search for individual words, numbers, or phrases containing up to five words or numbers. 
   */
  wordSearch: (input: {
    /** ID of the transcript */
    transcript_id: string;
    /** Keywords to search for */
    words: (string)[];
  }) => Promise<WordSearchResponse>;

  /**
   * <Note>To retrieve the redacted audio on the EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com` in the `GET` request above.</Note> <Note>Redacted audio files are only available for 24 hours. Make sure to download the file within this time frame.</Note> Retrieve the redacted audio object containing the status and URL to the redacted audio. 
   */
  getRedactedAudio: (input: {
    /** ID of the transcript */
    transcript_id: string;
  }) => Promise<RedactedAudioResponse>;
};

export * from "./schemas.js";
