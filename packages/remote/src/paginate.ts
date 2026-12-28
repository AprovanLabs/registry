/**
 * Pagination over tool calls.
 *
 * A descriptor's `pagination` hint decides where the items are and how to
 * reach the next page. Without a hint, common field names are used.
 * `getItems` and `nextArgs` override either behavior.
 */

import { cancelledError } from "./transport.js";
import type { PaginationHint, ResponsePagination, ToolArgs, ToolDescriptor } from "@utdk/protocol";

type PageFn = (args?: ToolArgs) => Promise<unknown>;

export interface PaginateOptions {
  /** The operation's descriptor or its pagination metadata. */
  pagination?: PaginationHint | Pick<ToolDescriptor, "pagination" | "inputSchema">;
  /** Extract the page's items. */
  getItems?: (page: unknown) => unknown[];
  /** Compute the next call's args from the previous page, or null to stop. */
  nextArgs?: (page: unknown, previousArgs: ToolArgs) => ToolArgs | null;
  /** Hard cap on fetched pages (default 20). */
  maxPages?: number;
  signal?: AbortSignal;
}

const RESULT_KEYS = ["data", "items", "results", "values", "records", "entries", "list", "resources", "objects"];
const CURSOR_KEYS = [
  "next_cursor",
  "nextCursor",
  "next_page_token",
  "nextPageToken",
  "next_token",
  "nextToken",
  "starting_after",
  "after",
  "cursor",
  "page_token",
  "pageToken",
  "next_page",
  "nextPage",
  "next",
];
const NESTED_KEYS = ["response_metadata", "meta", "pagination", "paging", "_meta", "page_info", "pageInfo"];

type Rec = Record<string, unknown>;

const isRecord = (value: unknown): value is Rec =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function resolveHint(pagination: PaginateOptions["pagination"]): {
  hint?: PaginationHint;
  params: string[];
} {
  if (!pagination) return { params: [] };
  if ("type" in pagination && typeof pagination.type === "string") return { hint: pagination, params: [] };
  const descriptor = pagination as Pick<ToolDescriptor, "pagination" | "inputSchema">;
  const properties = descriptor.inputSchema?.["properties"];
  return {
    ...(descriptor.pagination ? { hint: descriptor.pagination } : {}),
    params: isRecord(properties) ? Object.keys(properties) : [],
  };
}

function field(page: unknown, path: string): unknown {
  if (isRecord(page) && path in page) return page[path];
  return path.split(".").reduce<unknown>((node, key) => (isRecord(node) ? node[key] : undefined), page);
}

function itemsOf(page: unknown, hint?: PaginationHint): unknown[] {
  if (hint?.resultsKey) {
    const items = field(page, hint.resultsKey);
    if (Array.isArray(items)) return items;
  }
  if (Array.isArray(page)) return page;
  if (!isRecord(page)) return [];
  for (const key of RESULT_KEYS) {
    const value = page[key];
    if (Array.isArray(value)) return value;
  }
  for (const value of Object.values(page)) {
    if (Array.isArray(value)) return value;
  }
  return [];
}

function lookup(page: unknown, keys: readonly string[]): unknown {
  if (!isRecord(page)) return undefined;
  for (const key of keys) {
    const value = page[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  for (const nested of NESTED_KEYS) {
    const node = page[nested];
    if (!isRecord(node)) continue;
    for (const key of keys) {
      const value = node[key];
      if (value !== undefined && value !== null && value !== "") return value;
    }
  }
  return undefined;
}

function hasNoMore(page: unknown): boolean {
  return lookup(page, ["has_more", "hasMore", "has_next_page", "hasNextPage"]) === false ||
    lookup(page, ["is_last", "isLast"]) === true;
}

function scalar(value: unknown): string | number | undefined {
  if (typeof value === "string" && value !== "") return value;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  return undefined;
}

function queryOf(url: string, param: string): string | undefined {
  if (!/^(https?:)?\/\/|^\//u.test(url) || !url.includes("?")) return undefined;
  try {
    return new URL(url, "http://localhost").searchParams.get(param) ?? undefined;
  } catch {
    return undefined;
  }
}

function cursorParamFor(hint: PaginationHint | undefined, params: string[]): string | undefined {
  if (hint?.cursorParam) return hint.cursorParam;
  const candidates = [...(hint?.nextCursorKey ? [hint.nextCursorKey] : []), ...CURSOR_KEYS];
  const match = candidates.find((name) => params.includes(name));
  if (match) return match;
  return hint ? undefined : "cursor";
}

function nextCursorArgs(
  page: unknown,
  items: unknown[],
  previous: ToolArgs,
  hint: PaginationHint | undefined,
  params: string[],
): ToolArgs | null {
  const param = cursorParamFor(hint, params);
  if (!param) return null;

  let value: unknown;
  if (hint?.nextCursorKey) {
    value = field(page, hint.nextCursorKey);
    if (isRecord(value)) value = lookup(value, CURSOR_KEYS);
  } else {
    value = lookup(page, hint ? CURSOR_KEYS : ["next_cursor", "nextCursor", "next"]);
    if (value === undefined && hint && param === "starting_after") {
      const last = items[items.length - 1];
      if (isRecord(last) && lookup(page, ["has_more", "hasMore"]) === true) value = last["id"];
    }
  }

  let cursor = scalar(value);
  if (cursor === undefined) return null;
  if (typeof cursor === "string") cursor = queryOf(cursor, param) ?? cursor;
  if (cursor === previous[param]) return null;
  return { ...previous, [param]: cursor };
}

function numberArg(args: ToolArgs, key: string | undefined): number | undefined {
  if (!key || args[key] === undefined) return undefined;
  const value = Number(args[key]);
  return Number.isFinite(value) ? value : undefined;
}

function nextArgsFor(
  page: unknown,
  items: unknown[],
  previous: ToolArgs,
  hint: PaginationHint | undefined,
  params: string[],
): ToolArgs | null {
  if (hasNoMore(page)) return null;

  if (!hint) {
    const cursor = nextCursorArgs(page, items, previous, undefined, params);
    if (cursor) return cursor;
    const current = previous["page"];
    return typeof current === "number" && items.length > 0 ? { ...previous, page: current + 1 } : null;
  }

  if (hint.type === "cursor") return nextCursorArgs(page, items, previous, hint, params);
  if (items.length === 0) return null;
  const limit = numberArg(previous, hint.limitParam);
  if (limit !== undefined && items.length < limit) return null;

  if (hint.type === "offset") {
    const key = hint.offsetParam ?? "offset";
    const next = (numberArg(previous, key) ?? 0) + items.length;
    const total = lookup(page, ["total", "total_count", "totalCount", "total_results"]);
    if (typeof total === "number" && next >= total) return null;
    return { ...previous, [key]: next };
  }

  const key = hint.pageParam ?? "page";
  const current = numberArg(previous, key) ?? 1;
  const total = lookup(page, ["total_pages", "totalPages", "last_page", "pageCount"]);
  if (typeof total === "number" && current >= total) return null;
  return { ...previous, [key]: current + 1 };
}

function linkedArgs(linked: ResponsePagination, previous: ToolArgs, hint: PaginationHint): ToolArgs | null {
  if (!linked.next) return null;
  const keys = [hint.cursorParam, hint.offsetParam, hint.pageParam, hint.limitParam].filter(
    (key): key is string => key !== undefined,
  );
  const next: ToolArgs = { ...previous };
  for (const key of keys) {
    const value = linked.next[key];
    if (value === undefined) continue;
    next[key] = key !== hint.cursorParam && /^\d+$/u.test(value) ? Number(value) : value;
  }
  return next;
}

/** Iterate every item across pages: `for await (const repo of paginate(github.repos.list, { page: 1 }))`. */
export function paginate(
  operation: PageFn,
  args: ToolArgs = {},
  options: PaginateOptions = {},
): AsyncGenerator<unknown, void, undefined> {
  return iteratePages(async (next) => ({ page: await operation(next) }), args, options);
}

/** Pagination over a fetcher that can also report header-borne next pages. */
export async function* iteratePages(
  fetchPage: (args: ToolArgs) => Promise<{ page: unknown; linked?: ResponsePagination }>,
  args: ToolArgs,
  options: PaginateOptions,
): AsyncGenerator<unknown, void, undefined> {
  const { hint, params } = resolveHint(options.pagination);
  const maxPages = options.maxPages ?? 20;

  let currentArgs: ToolArgs = args;
  const seen = new Set<string>([JSON.stringify(args)]);
  for (let pageIndex = 0; pageIndex < maxPages; pageIndex++) {
    if (options.signal?.aborted) throw cancelledError(options.signal.reason);
    const { page, linked } = await fetchPage(currentArgs);
    const items = options.getItems ? options.getItems(page) : itemsOf(page, hint);
    if (items.length === 0 && pageIndex > 0) return;
    yield* items;
    const next = options.nextArgs
      ? options.nextArgs(page, currentArgs)
      : linked && hint?.linkHeader
        ? linkedArgs(linked, currentArgs, hint)
        : nextArgsFor(page, items, currentArgs, hint, params);
    if (!next) return;
    const key = JSON.stringify(next);
    if (seen.has(key)) return;
    seen.add(key);
    currentArgs = next;
  }
}

/** Collect every paginated item into one array. */
export async function allPages(
  operation: PageFn,
  args: ToolArgs = {},
  options: PaginateOptions = {},
): Promise<unknown[]> {
  const items: unknown[] = [];
  for await (const item of paginate(operation, args, options)) {
    items.push(item);
  }
  return items;
}
