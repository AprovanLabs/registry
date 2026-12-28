import { SOURCE_HEADER, TENANT_HEADER } from "@utdk/protocol";
import { cors } from "hono/cors";
import type { MiddlewareHandler } from "hono";

export interface CorsOptions {
  /** Exact browser origins such as `https://registry.example`, or `"*"` for any. */
  origins: readonly string[];
  /** Extra request headers to allow beyond the protocol's. */
  allowHeaders?: readonly string[];
}

const PROTOCOL_HEADERS = [
  "Authorization",
  "Content-Type",
  "Accept",
  TENANT_HEADER,
  SOURCE_HEADER,
  "Mcp-Protocol-Version",
  "Mcp-Session-Id",
];

/** Answers preflight requests and marks responses for the allowed origins. */
export function registryCors(options: CorsOptions): MiddlewareHandler {
  const any = options.origins.includes("*");
  const allowed = new Set(options.origins.map((origin) => origin.replace(/\/+$/u, "")));
  return cors({
    origin: (origin) => (any ? "*" : allowed.has(origin) ? origin : null),
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: [...PROTOCOL_HEADERS, ...(options.allowHeaders ?? [])],
    exposeHeaders: ["Retry-After", "Mcp-Session-Id"],
    maxAge: 600,
  });
}
