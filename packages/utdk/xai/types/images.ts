import type { GeneratedImageResponse, GetDeferredImageResponse, ImageAspectRatio, ImageOutput, ImageResolution, ImageUrl, StorageOptions } from "./schemas.js";

export type ImagesOperations = {
  /**
   * Edit an image based on a prompt. This is the endpoint for making edit requests to image generation models.
   */
  createEdits: (input: {
    aspect_ratio?: null | ImageAspectRatio;
    /** If set, the request returns immediately with a `request_id` and the edit is generated in the background. Poll `GET /v1/images/{request_id}` for the result. Only `response_format: "url"` is supported in this mode. */
    deferred?: boolean | null;
    image?: null | ImageUrl;
    /** List of input images for multi-reference editing. Mutually exclusive with `image`. When multiple images are provided, refer to them as \<IMAGE_0\>, \<IMAGE_1\>, etc. in the prompt. */
    images?: (ImageUrl)[];
    /** Model to be used. */
    model?: string | null;
    /** Number of image edits to be generated. */
    n?: number | null;
    output?: null | ImageOutput;
    /** Prompt for image editing. */
    prompt: string;
    resolution?: null | ImageResolution;
    /** Response format to return the image in. Can be `url` or `b64_json`. If `b64_json` is specified, the image will be returned as a base64-encoded string instead of a url to the generated image file. */
    response_format?: string | null;
    storage_options?: null | StorageOptions;
    /** A unique identifier representing your end-user, which can help xAI to monitor and detect abuse. */
    user?: string | null;
  }) => Promise<GeneratedImageResponse>;

  /**
   * Generate an image based on a prompt. This is the endpoint for making generation requests to image generation models.
   */
  createGenerations: (input: {
    aspect_ratio?: null | ImageAspectRatio;
    /** If set, the request returns immediately with a `request_id` and the image is generated in the background. Poll `GET /v1/images/{request_id}` for the result. Only `response_format: "url"` is supported in this mode. */
    deferred?: boolean | null;
    /** Model to be used. */
    model?: string | null;
    /** Number of images to be generated */
    n?: number | null;
    output?: null | ImageOutput;
    /** Prompt for image generation. */
    prompt?: string;
    resolution?: null | ImageResolution;
    /** Response format to return the image in. Can be url or b64_json. If b64_json is specified, the image will be returned as a base64-encoded string instead of a url to the generated image file. */
    response_format?: string | null;
    storage_options?: null | StorageOptions;
    /** A unique identifier representing your end-user, which can help xAI to monitor and detect abuse. */
    user?: string | null;
  }) => Promise<GeneratedImageResponse>;

  /**
   * `GET /v1/images/{request_id}`: 202 while pending, 200 with `data` when done or with `error` when failed (a failed generation is a body, not an HTTP error, so pollers do not retry-storm).
   */
  get: (input: {
    /** The deferred request id returned by a previous image request. */
    request_id: string;
  }) => Promise<GetDeferredImageResponse>;
};
