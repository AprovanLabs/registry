/**
 * Outbound HTTP for addresses that users or outside servers supply: OAuth
 * token endpoints, OAuth discovery, and remote MCP servers. Requests reach
 * public https addresses only. The address is checked when the socket
 * connects, so a DNS answer cannot change between check and use. Redirects
 * are returned to the caller and never followed here.
 */

import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import { Agent as HttpAgent, request as httpRequest, type IncomingMessage } from "node:http";
import { Agent as HttpsAgent, request as httpsRequest } from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import { Readable } from "node:stream";
import { createBrotliDecompress, createGunzip, createInflate } from "node:zlib";

export interface OutboundRequest {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  signal?: AbortSignal;
}

/** Sends one request. Must not follow redirects. */
export type OutboundFetch = (url: string, init?: OutboundRequest) => Promise<Response>;

export interface OutboundOptions {
  /**
   * Replaces the built-in transport, for tests or a host with its own egress
   * proxy. The replacement is responsible for refusing private addresses.
   * Response size limits still apply.
   */
  fetch?: OutboundFetch;
  /** Largest MCP response read, in bytes. Default 2 MiB. */
  maxResponseBytes?: number;
}

export const DEFAULT_MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const MAX_URL_LENGTH = 2048;

export class BlockedAddressError extends Error {
  readonly status = 400;
  constructor(message: string) {
    super(message);
    this.name = "BlockedAddressError";
  }
}

export class ResponseTooLargeError extends Error {
  constructor(readonly limit: number) {
    super(`The response is larger than ${Math.round(limit / 1024)} KiB`);
    this.name = "ResponseTooLargeError";
  }
}

const blockedV4 = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 3],
] as const) blockedV4.addSubnet(net, bits, "ipv4");

// Only global unicast IPv6 is public, minus ranges that tunnel or are reserved.
const globalV6 = new BlockList();
globalV6.addSubnet("2000::", 3, "ipv6");
const blockedV6 = new BlockList();
for (const [net, bits] of [
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["3fff::", 20],
] as const) blockedV6.addSubnet(net, bits, "ipv6");

/** Whether an IP address is on the public internet. */
export function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return !blockedV4.check(address, "ipv4");
  if (family === 6) return globalV6.check(address, "ipv6") && !blockedV6.check(address, "ipv6");
  return false;
}

const hostOf = (url: URL): string => url.hostname.replace(/^\[|\]$/gu, "").replace(/\.$/u, "").toLowerCase();

/** Parses a URL that may be requested, refusing what is visibly private. */
export function checkOutboundUrl(raw: string): URL {
  let url: URL;
  try {
    if (typeof raw !== "string" || raw.length > MAX_URL_LENGTH) throw new Error();
    url = new URL(raw);
  } catch {
    throw new BlockedAddressError("Expected an https URL");
  }
  if (url.protocol !== "https:") throw new BlockedAddressError("Only https URLs are allowed");
  if (url.username || url.password) throw new BlockedAddressError("URLs may not contain a user name or password");
  const host = hostOf(url);
  const refused = isIP(host)
    ? !isPublicAddress(host)
    : !host.includes(".") || /(^|\.)(localhost|local|internal|localdomain|home\.arpa)$/u.test(host);
  if (refused) throw new BlockedAddressError(`${host} is a private or local address`);
  return url;
}

type Resolver = (host: string, done: (err: NodeJS.ErrnoException | null, found: LookupAddress[]) => void) => void;
const systemResolver: Resolver = (host, done) => dnsLookup(host, { all: true }, done);

function guardedLookup(resolve: Resolver): LookupFunction {
  return (host, options, callback) => {
    resolve(host, (err, found) => {
      if (err) return callback(err, "", 4);
      if (found.length === 0 || found.some((entry) => !isPublicAddress(entry.address))) {
        return callback(new BlockedAddressError(`${host} resolves to a private or local address`), "", 4);
      }
      if (options.all) return callback(null, found);
      return callback(null, found[0]!.address, found[0]!.family);
    });
  };
}

function decoded(res: IncomingMessage): Readable {
  const encoding = String(res.headers["content-encoding"] ?? "identity").toLowerCase().trim();
  const decoder =
    encoding === "gzip" || encoding === "x-gzip"
      ? createGunzip()
      : encoding === "deflate"
        ? createInflate()
        : encoding === "br"
          ? createBrotliDecompress()
          : undefined;
  if (!decoder) return res;
  res.on("error", (err) => decoder.destroy(err));
  decoder.on("close", () => res.destroy());
  return res.pipe(decoder);
}

function toResponse(res: IncomingMessage, method: string): Response {
  const status = res.statusCode ?? 502;
  if (status < 200 || status > 599) {
    res.destroy();
    throw new Error(`Unexpected HTTP status ${status}`);
  }
  const headers = new Headers();
  for (const [key, value] of Object.entries(res.headers)) {
    if (value === undefined || key === "content-encoding") continue;
    try {
      headers.set(key, Array.isArray(value) ? value.join(", ") : value);
    } catch {
      // A header fetch cannot represent is of no use here.
    }
  }
  if (method === "HEAD" || status === 204 || status === 205 || status === 304) {
    res.resume();
    return new Response(null, { status, headers });
  }
  return new Response(Readable.toWeb(decoded(res)) as ReadableStream<Uint8Array>, { status, headers });
}

interface TransportOptions {
  /** Tests only. */
  resolve?: Resolver;
  /** Tests only: reach a local server over plain http. */
  allowLocal?: boolean;
}

/** Builds the guarded transport. */
export function createGuardedFetch(options: TransportOptions = {}): OutboundFetch {
  const lookup = options.allowLocal ? undefined : guardedLookup(options.resolve ?? systemResolver);
  const pool = { keepAlive: true, maxSockets: 16, maxFreeSockets: 4 };
  const secure = new HttpsAgent(pool);
  const plain = options.allowLocal ? new HttpAgent(pool) : undefined;

  return async (raw, init = {}) => {
    const url = options.allowLocal ? new URL(raw) : checkOutboundUrl(raw);
    const method = init.method ?? "GET";
    const headers: Record<string, string> = {
      "user-agent": "utdk-registry",
      "accept-encoding": "gzip, deflate, br",
    };
    for (const [key, value] of Object.entries(init.headers ?? {})) headers[key.toLowerCase()] = value;
    if (init.body !== undefined) headers["content-length"] = String(Buffer.byteLength(init.body));
    const local = url.protocol === "http:" && plain;
    return new Promise<Response>((resolve, reject) => {
      const req = (local ? httpRequest : httpsRequest)(
        {
          host: hostOf(url),
          port: url.port || undefined,
          path: url.pathname + url.search,
          method,
          headers,
          agent: local || secure,
          ...(lookup ? { lookup } : {}),
          ...(init.signal ? { signal: init.signal } : {}),
        },
        (res) => {
          try {
            resolve(toResponse(res, method));
          } catch (err) {
            reject(err);
          }
        },
      );
      req.on("error", reject);
      req.end(init.body);
    });
  };
}

let fallback: OutboundFetch | undefined;

/** The process-wide guarded transport. */
export const guardedFetch: OutboundFetch = (url, init) => (fallback ??= createGuardedFetch())(url, init);

/** Tests: replace the process-wide transport. */
export function setGuardedFetchForTesting(fetch: OutboundFetch | undefined): void {
  fallback = fetch;
}

/** One server's outbound access. */
export interface Outbound {
  fetch: OutboundFetch;
  /** Validates a URL before it is stored or shown to a person. */
  check(url: string): URL;
  maxResponseBytes: number;
}

export function createOutbound(options: OutboundOptions = {}): Outbound {
  const custom = options.fetch;
  return {
    fetch: custom ?? guardedFetch,
    check: custom ? (raw) => checkShape(raw) : checkOutboundUrl,
    maxResponseBytes: options.maxResponseBytes && options.maxResponseBytes > 0 ? options.maxResponseBytes : DEFAULT_MAX_RESPONSE_BYTES,
  };
}

function checkShape(raw: string): URL {
  let url: URL | undefined;
  try {
    if (typeof raw === "string" && raw.length <= MAX_URL_LENGTH) url = new URL(raw);
  } catch {
    // Reported below.
  }
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) {
    throw new BlockedAddressError("Expected an http or https URL without credentials");
  }
  return url;
}

/** Reads a body as text chunks, failing once it passes `limit` bytes. */
export async function* readChunks(res: Response, limit: number): AsyncGenerator<string> {
  if (!res.body) return;
  const declared = Number(res.headers.get("content-length"));
  if (declared > limit) {
    await discard(res);
    throw new ResponseTooLargeError(limit);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let seen = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      seen += value.byteLength;
      if (seen > limit) throw new ResponseTooLargeError(limit);
      yield decoder.decode(value, { stream: true });
    }
    const rest = decoder.decode();
    if (rest) yield rest;
  } finally {
    await reader.cancel().catch(() => undefined);
  }
}

export async function readText(res: Response, limit: number): Promise<string> {
  let text = "";
  for await (const chunk of readChunks(res, limit)) text += chunk;
  return text;
}

export async function discard(res: Response): Promise<void> {
  await res.body?.cancel().catch(() => undefined);
}

/** A signal that aborts after `ms` or when `signal` does. */
export function deadline(ms: number, signal?: AbortSignal): AbortSignal {
  const timer = AbortSignal.timeout(ms);
  return signal ? AbortSignal.any([signal, timer]) : timer;
}
