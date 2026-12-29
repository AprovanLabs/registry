/** Runs one try-it call through `@utdk/remote`, or directly for a public read when no gateway can. */
import type { ToolArgs, ToolError } from "@utdk/protocol";
import type { RegistryClient, TransportCallOptions } from "@utdk/remote";
import { routeKey } from "@/lib/credential-free";
import { createDirectTransport, type CredentialFreeRoutes } from "@/lib/direct-dispatch";
import { toToolError } from "@/lib/errors";
import type { TryTool } from "@/lib/flows";

export type RunMode = "once" | "pages";

export type TryOutcome =
  | {
      ok: true;
      data: unknown;
      durationMs: number;
      requestId?: string;
      via: "gateway" | "browser";
      note?: string;
    }
  | { ok: false; error: ToolError; durationMs: number };

const MAX_PAGES = 3;
const MAX_EVENTS = 200;

/** Without a gateway session, an allowlisted public read runs from the browser. */
export async function runTool(input: {
  client: RegistryClient | null;
  routes: CredentialFreeRoutes;
  namespace: string;
  tool: TryTool;
  args: ToolArgs;
  options?: Pick<TransportCallOptions, "profile" | "credential" | "signal">;
  mode?: RunMode;
}): Promise<TryOutcome> {
  const { client, routes, namespace, tool, args, options = {}, mode = "once" } = input;
  const started = Date.now();
  const elapsed = () => Date.now() - started;
  try {
    if (!client) {
      const data = await createDirectTransport(routes).call(
        namespace,
        tool.operation,
        args,
        options
      );
      return { ok: true, data: data ?? null, durationMs: elapsed(), via: "browser" };
    }
    const callOptions: TransportCallOptions = { ...options, effect: tool.effect };
    if (tool.streaming === "response") {
      const events: unknown[] = [];
      for await (const event of client.stream(namespace, tool.operation, args, callOptions)) {
        events.push(event);
        if (events.length >= MAX_EVENTS) break;
      }
      return {
        ok: true,
        data: events,
        durationMs: elapsed(),
        via: "gateway",
        note: `${events.length} stream events`,
      };
    }
    if (mode === "pages" && tool.pagination) {
      const items: unknown[] = [];
      for await (const item of client.paginate(namespace, tool.operation, args, {
        pagination: tool,
        maxPages: MAX_PAGES,
        call: callOptions,
        ...(options.signal ? { signal: options.signal } : {}),
      })) {
        items.push(item);
      }
      return {
        ok: true,
        data: items,
        durationMs: elapsed(),
        via: "gateway",
        note: `${items.length} items from up to ${MAX_PAGES} pages`,
      };
    }
    const result = await client.callWithMeta(namespace, tool.operation, args, callOptions);
    let data = result.data;
    if (data instanceof ReadableStream) {
      const text = await new Response(data).text();
      data = text;
    }
    const decision =
      !result.meta.requestId && data && typeof data === "object"
        ? (data as { decision?: unknown }).decision
        : undefined;
    return {
      ok: true,
      data,
      durationMs: result.meta.requestId ? result.meta.durationMs : elapsed(),
      ...(result.meta.requestId ? { requestId: result.meta.requestId } : {}),
      ...(decision === "queue" || decision === "ask"
        ? { note: "Waiting for approval in your workspace" }
        : {}),
      via: "gateway",
    };
  } catch (error) {
    return { ok: false, error: toToolError(error), durationMs: elapsed() };
  }
}

export const hasPublicRoute = (
  routes: CredentialFreeRoutes,
  namespace: string,
  operation: string
) => routes.has(routeKey(namespace, operation));
