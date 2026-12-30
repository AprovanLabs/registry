/**
 * Caps how much of a provider response is read. Provider modules call the
 * global `fetch`, so the cap follows the async context of one execution and
 * leaves every other request in the process alone.
 */
import { AsyncLocalStorage } from "node:async_hooks";

interface Cap {
  limit: number;
  exceeded: () => Error;
}

const scope = new AsyncLocalStorage<Cap>();
const MARK = Symbol.for("registry.responseCap");

function capped(response: Response, cap: Cap): Response {
  if (!response.body) return response;
  const declared = Number(response.headers.get("content-length"));
  if (declared > cap.limit) {
    void response.body.cancel().catch(() => undefined);
    throw cap.exceeded();
  }
  let seen = 0;
  const body = response.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, out) {
        seen += chunk.byteLength;
        if (seen > cap.limit) out.error(cap.exceeded());
        else out.enqueue(chunk);
      },
    }),
  );
  const copy = new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
  Object.defineProperties(copy, {
    url: { value: response.url },
    redirected: { value: response.redirected },
    type: { value: response.type },
  });
  return copy;
}

function install(): void {
  const inner = globalThis.fetch as typeof fetch & { [MARK]?: true };
  if (inner[MARK]) return;
  const wrapped = (async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
    const cap = scope.getStore();
    const response = await inner(input, init);
    return cap ? capped(response, cap) : response;
  }) as typeof fetch & { [MARK]?: true };
  wrapped[MARK] = true;
  globalThis.fetch = wrapped;
}

/** Runs `work` with every fetch response limited to `limit` bytes. */
export function withResponseCap<T>(limit: number | undefined, exceeded: () => Error, work: () => Promise<T>): Promise<T> {
  if (!limit) return work();
  install();
  return scope.run({ limit, exceeded }, work);
}
