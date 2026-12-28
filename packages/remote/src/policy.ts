/**
 * Execution policy layer — retries, backoff, rate limiting, and timeouts on
 * top of any {@link Transport}.
 *
 * Policy is declared once on the manifest (globally and per provider) and can
 * be overridden per call, so the same knobs work for a registry playground
 * run, a patchwork widget, or a server-side script host.
 */

import { isRetryableError, type ToolEffect } from "@utdk/protocol";
import { cancelledError } from "./transport.js";
import {
  RuntimeTimeoutError,
  TransportError,
  type ManifestPolicy,
  type RateLimitPolicy,
  type RetryPolicy,
  type RuntimePolicy,
  type Transport,
  type TransportCallOptions,
} from "./types.js";

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_RETRY: Required<RetryPolicy> = {
  attempts: 1,
  baseDelayMs: 250,
  maxDelayMs: 10_000,
};

/** Fields resolved per-call: per-call > per-provider > global > defaults. */
export function resolvePolicy(
  manifest: ManifestPolicy | undefined,
  provider: string,
  perCall?: RuntimePolicy,
): { timeoutMs: number; retry: Required<RetryPolicy>; rateLimit?: RateLimitPolicy } {
  const layers = [manifest, manifest?.providers?.[provider], perCall];

  let timeoutMs = DEFAULT_TIMEOUT_MS;
  let retry = { ...DEFAULT_RETRY };
  let rateLimit: RateLimitPolicy | undefined;

  for (const layer of layers) {
    if (!layer) continue;
    if (layer.timeoutMs !== undefined) timeoutMs = layer.timeoutMs;
    if (layer.retry) retry = { ...retry, ...layer.retry };
    if (layer.rateLimit) rateLimit = layer.rateLimit;
  }

  return { timeoutMs, retry, rateLimit };
}

// ---------------------------------------------------------------------------
// Token-bucket rate limiter (per provider)
// ---------------------------------------------------------------------------

class TokenBucket {
  private tokens: number;
  private lastRefill = Date.now();

  constructor(
    private readonly rps: number,
    private readonly burst: number,
  ) {
    this.tokens = burst;
  }

  /** Milliseconds to wait before a token is available; takes the token. */
  take(): number {
    const now = Date.now();
    this.tokens = Math.min(this.burst, this.tokens + ((now - this.lastRefill) / 1000) * this.rps);
    this.lastRefill = now;

    if (this.tokens >= 1) {
      this.tokens -= 1;
      return 0;
    }
    const waitMs = ((1 - this.tokens) / this.rps) * 1000;
    this.tokens -= 1; // reserve the future token
    return waitMs;
  }
}

// ---------------------------------------------------------------------------
// Retry classification
// ---------------------------------------------------------------------------

function isRetryable(error: unknown): boolean {
  if (error instanceof RuntimeTimeoutError || error instanceof TransportError) {
    return isRetryableError(error.error);
  }
  return false;
}

function backoffDelayMs(attempt: number, retry: Required<RetryPolicy>, error: unknown): number {
  if (error instanceof TransportError && error.retryAfterMs !== undefined) {
    return Math.min(error.retryAfterMs, retry.maxDelayMs);
  }
  const exponential = retry.baseDelayMs * 2 ** (attempt - 1);
  const jittered = exponential * (0.5 + Math.random() * 0.5);
  return Math.min(jittered, retry.maxDelayMs);
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(cancelledError(signal.reason));
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(cancelledError(signal?.reason));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// ---------------------------------------------------------------------------
// Policy wrapper
// ---------------------------------------------------------------------------

export interface PolicyHooks {
  /**
   * Looks up an operation's effect when the call names none. Only
   * `observation` calls are retried; an unknown effect counts as an action.
   */
  effectOf?: (
    provider: string,
    operation: string,
    options?: TransportCallOptions,
  ) => ToolEffect | undefined | Promise<ToolEffect | undefined>;
  onRetry?: (info: {
    callId: string | undefined;
    provider: string;
    operation: string;
    attempt: number;
    delayMs: number;
    reason: string;
  }) => void;
}

/**
 * Wrap a transport in the manifest's execution policy. Rate-limit buckets are
 * shared across calls for the lifetime of the wrapped transport (one bucket
 * per provider).
 */
export function withPolicy(
  transport: Transport,
  manifestPolicy?: ManifestPolicy,
  hooks?: PolicyHooks,
): Transport {
  const buckets = new Map<string, TokenBucket>();

  function bucketFor(provider: string, rateLimit: RateLimitPolicy): TokenBucket {
    let bucket = buckets.get(provider);
    if (!bucket) {
      bucket = new TokenBucket(rateLimit.rps, rateLimit.burst ?? rateLimit.rps);
      buckets.set(provider, bucket);
    }
    return bucket;
  }

  async function isObservation(provider: string, operation: string, options?: TransportCallOptions) {
    if (options?.effect) return options.effect === "observation";
    try {
      return (await hooks?.effectOf?.(provider, operation, options)) === "observation";
    } catch {
      return false;
    }
  }

  return {
    async call(provider, operation, args, options?: TransportCallOptions) {
      const policy = resolvePolicy(manifestPolicy, provider, options?.policy);
      const attempts = Math.max(1, policy.retry.attempts);
      const signal = options?.signal;

      let lastError: unknown;
      for (let attempt = 1; attempt <= attempts; attempt++) {
        if (signal?.aborted) throw cancelledError(signal.reason);
        if (policy.rateLimit) {
          const waitMs = bucketFor(provider, policy.rateLimit).take();
          if (waitMs > 0) await sleep(waitMs, signal);
        }

        const controller = new AbortController();
        try {
          return await withTimeout(
            Promise.resolve().then(() =>
              transport.call(provider, operation, args, { ...options, signal: controller.signal }),
            ),
            controller,
            policy.timeoutMs,
            signal,
          );
        } catch (error) {
          lastError = error;
          if (attempt >= attempts || !isRetryable(error)) throw error;
          if (!(await isObservation(provider, operation, options))) throw error;

          const delayMs = backoffDelayMs(attempt, policy.retry, error);
          hooks?.onRetry?.({
            callId: options?.callId,
            provider,
            operation,
            attempt,
            delayMs,
            reason: error instanceof Error ? error.message : String(error),
          });
          await sleep(delayMs, signal);
        }
      }

      throw lastError;
    },
  };
}

/** Races a call against its timeout and the caller's signal, aborting `controller` when either fires. */
function withTimeout<T>(
  promise: Promise<T>,
  controller: AbortController,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const settle = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    };
    const stop = (error: Error) => {
      settle();
      reject(error);
      controller.abort(error);
    };
    const onAbort = () => stop(cancelledError(signal?.reason));
    const timer = setTimeout(() => stop(new RuntimeTimeoutError(timeoutMs)), timeoutMs);
    signal?.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        clearTimeout(timer);
        // A stream handed back stays cancellable through the caller's signal.
        if (!(typeof ReadableStream !== "undefined" && value instanceof ReadableStream)) settle();
        resolve(value);
      },
      (error: unknown) => {
        settle();
        reject(error instanceof Error ? error : new Error(String(error)));
      },
    );
  });
}
