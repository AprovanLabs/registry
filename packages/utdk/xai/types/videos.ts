import type { AudioUrl, ImageUrl, StartDeferredResponse, StorageOptions, VideoAspectRatio, VideoKeyframe, VideoOutput, VideoResolution, VideoResponse, VideoUrl } from "./schemas.js";

export type VideosOperations = {
  /**
   * Edit a video based on a prompt. This is an asynchronous operation that returns a request_id for polling.
   */
  createEdits: (input: {
    /** Model to be used. */
    model?: string | null;
    output?: null | VideoOutput;
    /** Prompt for video editing. */
    prompt: string;
    storage_options?: null | StorageOptions;
    /** A unique identifier representing your end-user. */
    user?: string | null;
    /** Input video to perform edit on. */
    video: VideoUrl;
  }) => Promise<StartDeferredResponse>;

  /**
   * Extend a video by generating continuation content. This is an asynchronous operation that returns a request_id for polling.
   */
  createExtensions: (input: {
    /** Duration of the extension segment to generate in seconds (2-10). Defaults to 6 seconds if not specified. */
    duration?: number | null;
    /** Model to be used. */
    model?: string | null;
    output?: null | VideoOutput;
    /** Prompt describing what should happen next in the video. */
    prompt: string;
    storage_options?: null | StorageOptions;
    /** Input video to extend. The extension continues from the end of this video. Input video must be between 2 and 15 seconds long. */
    video: VideoUrl;
  }) => Promise<StartDeferredResponse>;

  /**
   * Generate a video from a text prompt and optionally an image. This is an asynchronous operation that returns a request_id for polling.
   */
  createGenerations: (input: {
    aspect_ratio?: null | VideoAspectRatio;
    /** Video duration in seconds. Range: [1, 15]. Default: 8. Also accepts `seconds` for OpenAI API compatibility. Accepts both number (8) and string ("8") values. */
    duration?: number | null;
    image?: null | ImageUrl;
    /** Optional mid-video keyframe anchors, strictly between the endpoint pins (`image` as the first frame, `last_frame` as the last). Each entry pins an image to appear literally at its timestamp. Only supported by select video models; at most 4 entries. */
    keyframes?: (VideoKeyframe)[];
    /** Model to be used. */
    model?: string | null;
    output?: null | VideoOutput;
    /** Prompt for video generation. Required for text-to-video (T2V) and reference-to-video (R2V). Optional for image-to-video (I2V) — when omitted, the model generates a video from the image alone. */
    prompt?: string;
    /** Optional reference audio clips (voice identity) for reference-to-video generation. Each entry supplies a clip via `url` or selects a voice via `voice_id`; caller-supplied clips must be at most 15 seconds long. Only supported by select video models; at most 3 entries. May be provided without `reference_images` (audio-only reference-to-video) — at least one reference of either kind selects the reference-to-video mode. */
    reference_audios?: (AudioUrl)[];
    /** Optional reference images for reference-to-video (R2V) generation. When provided generates video using these images as style/content references. */
    reference_images?: (ImageUrl)[];
    resolution?: null | VideoResolution;
    storage_options?: null | StorageOptions;
    /** A unique identifier representing your end-user. */
    user?: string | null;
  }) => Promise<StartDeferredResponse>;

  /**
   * Returns the current status of a video generation job. When the job completes successfully the response contains the generated video URL. When the job fails the response contains a structured `error` object with a machine-readable `code` and a human-readable `message`.  Both successful and failed completions return HTTP 200 — use the `status` field (`"done"` or `"failed"`) to distinguish between the two.
   */
  get: (input: {
    /** The deferred request id returned by a previous video generation request. */
    request_id: string;
  }) => Promise<VideoResponse>;
};
