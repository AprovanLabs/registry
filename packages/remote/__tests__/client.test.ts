import type { PaginationHint, ToolDescriptor } from "@utdk/protocol";
import { describe, expect, it } from "vitest";
import { createRegistryClient } from "../src/client.js";
import { allPages } from "../src/paginate.js";
import { withPolicy } from "../src/policy.js";
import { createRegistryTransport } from "../src/transport.js";
import { TransportError, type Transport } from "../src/types.js";

type Handler = (url: URL, headers: Headers, body: any) => Response | Promise<Response>;

function fakeFetch(handler: Handler) {
  const seen: Array<{ url: URL; headers: Headers; body: any }> = [];
  const fetchImpl = (async (input: string, init: RequestInit) => {
    const url = new URL(input);
    const headers = new Headers(init.headers);
    const body = init.body ? JSON.parse(String(init.body)) : undefined;
    seen.push({ url, headers, body });
    return handler(url, headers, body);
  }) as unknown as typeof fetch;
  return { seen, fetchImpl };
}

const ok = (data: unknown) => Response.json({ data, meta: { requestId: "r", durationMs: 1 } });

function server(tools: Partial<ToolDescriptor>[], result: (args: any) => unknown) {
  return fakeFetch((url, _headers, body) => {
    if (url.pathname === "/tools") {
      return Response.json({
        tools: tools.map((tool) => ({
          namespace: "svc",
          summary: "s",
          effect: "observation",
          inputSchema: { type: "object" },
          ...tool,
        })),
      });
    }
    return ok(result(body.args));
  });
}

async function collect<T>(iterable: AsyncIterable<T>): Promise<T[]> {
  const out: T[] = [];
  for await (const item of iterable) out.push(item);
  return out;
}

describe("registry transport headers", () => {
  it("sends the protocol's auth, tenant, and source headers", async () => {
    const { seen, fetchImpl } = fakeFetch(() => ok(1));
    const transport = createRegistryTransport({
      baseUrl: "http://r",
      token: () => "secret",
      tenant: "t1",
      source: "widget",
      fetchImpl,
    });
    await transport.call("github", "repos.get", {});
    await transport.call("github", "repos.get", {}, { tenant: "t2" });
    expect(seen[0]!.headers.get("authorization")).toBe("Bearer secret");
    expect(seen[0]!.headers.get("x-registry-tenant")).toBe("t1");
    expect(seen[0]!.headers.get("x-registry-source")).toBe("widget");
    expect(seen[1]!.headers.get("x-registry-tenant")).toBe("t2");
  });

  it("can carry auth and scope in a host's own headers", async () => {
    const { seen, fetchImpl } = fakeFetch(() => ok(1));
    await createRegistryTransport({
      baseUrl: "http://host/api/gateway",
      token: "t",
      tenant: "ws",
      authHeader: "X-Host-Authorization",
      tenantHeader: "X-Host-Workspace",
      fetchImpl,
    }).call("github", "repos.get", {});
    expect(seen[0]!.url.pathname).toBe("/api/gateway/tools/github/repos.get");
    expect(seen[0]!.headers.get("x-host-authorization")).toBe("Bearer t");
    expect(seen[0]!.headers.get("x-host-workspace")).toBe("ws");
    expect(seen[0]!.headers.has("x-registry-tenant")).toBe(false);
  });

  it("preserves structured errors", async () => {
    const error = { code: "not_connected", message: "connect", status: 412, requestId: "q" };
    const { fetchImpl } = fakeFetch(() => Response.json({ error }, { status: 412 }));
    const failure = await createRegistryTransport({ baseUrl: "http://r", fetchImpl })
      .call("a", "b", {})
      .catch((e) => e);
    expect(failure).toBeInstanceOf(TransportError);
    expect(failure.error).toEqual(error);
  });
});

describe("retries", () => {
  const failing = (): Transport & { count: number } => {
    const transport = {
      count: 0,
      call: async () => {
        transport.count++;
        throw new TransportError("busy", 503);
      },
    };
    return transport;
  };

  it("never retries actions or calls of unknown effect", async () => {
    const transport = failing();
    const wrapped = withPolicy(transport, { retry: { attempts: 3, baseDelayMs: 1 } });
    await expect(wrapped.call("a", "b", {})).rejects.toThrow("busy");
    await expect(wrapped.call("a", "b", {}, { effect: "action" })).rejects.toThrow("busy");
    expect(transport.count).toBe(2);
    await expect(wrapped.call("a", "b", {}, { effect: "observation" })).rejects.toThrow("busy");
    expect(transport.count).toBe(5);
  });

  it("does not retry upstream_error", async () => {
    let count = 0;
    const wrapped = withPolicy(
      {
        call: async () => {
          count++;
          throw new TransportError("bad", 502);
        },
      },
      { retry: { attempts: 3, baseDelayMs: 1 } },
      { effectOf: () => "observation" },
    );
    await expect(wrapped.call("a", "b", {})).rejects.toThrow("bad");
    expect(count).toBe(1);
  });

  it("cancels during backoff", async () => {
    const controller = new AbortController();
    const wrapped = withPolicy(
      failing(),
      { retry: { attempts: 3, baseDelayMs: 10_000 } },
      { effectOf: () => "observation", onRetry: () => setTimeout(() => controller.abort(), 5) },
    );
    await expect(wrapped.call("a", "b", {}, { signal: controller.signal })).rejects.toMatchObject({
      code: "cancelled",
    });
  });
});

describe("descriptor pagination", () => {
  const cases: Array<[string, PaginationHint, Record<string, unknown>, (args: any) => unknown, unknown[], Record<string, unknown>?]> = [
    [
      "offset",
      { type: "offset", offsetParam: "offset", limitParam: "limit" },
      { limit: 2 },
      (args) => ({ total: 5, items: [1, 2, 3, 4, 5].slice(args.offset ?? 0, (args.offset ?? 0) + 2) }),
      [1, 2, 3, 4, 5],
    ],
    [
      "page",
      { type: "page", pageParam: "page", limitParam: "per_page" },
      { per_page: 2 },
      (args) => (args.page === 2 ? [3] : args.page ? [] : [1, 2]),
      [1, 2, 3],
    ],
    [
      "cursor",
      { type: "cursor", cursorParam: "pageToken", nextCursorKey: "nextPageToken", resultsKey: "files" },
      {},
      (args) =>
        args.pageToken === "b"
          ? { errors: [], files: [3] }
          : { errors: [], files: [1, 2], nextPageToken: "b" },
      [1, 2, 3],
    ],
    [
      "cursor named by the input schema",
      { type: "cursor", nextCursorKey: "next_page_token" },
      {},
      (args) => (args.next_page_token ? { voices: [2] } : { voices: [1], next_page_token: "x" }),
      [1, 2],
      { next_page_token: { type: "string" } },
    ],
    [
      "item cursor",
      { type: "cursor", cursorParam: "starting_after" },
      {},
      (args) =>
        args.starting_after === "b"
          ? { data: [{ id: "c" }], has_more: false }
          : { data: [{ id: "a" }, { id: "b" }], has_more: true },
      [{ id: "a" }, { id: "b" }, { id: "c" }],
    ],
    [
      "nested cursor",
      { type: "cursor", cursorParam: "cursor" },
      {},
      (args) => ({ channels: [args.cursor ?? "a"], response_metadata: { next_cursor: args.cursor ? "" : "b" } }),
      ["a", "b"],
    ],
    [
      "repeated cursor",
      { type: "cursor", cursorParam: "cursor", nextCursorKey: "cursor" },
      {},
      () => ({ items: [1], cursor: "same" }),
      [1, 1],
    ],
  ];

  it.each(cases)("%s", async (_name, pagination, args, result, expected, properties = {}) => {
    const { fetchImpl } = server([{ operation: "list", pagination, inputSchema: { type: "object", properties } }], result);
    const client = createRegistryClient({ baseUrl: "http://r", fetchImpl });
    expect(await collect(client.paginate("svc", "list", args))).toEqual(expected);
  });

  it("refuses operations without pagination metadata", async () => {
    const { fetchImpl } = server([{ operation: "get" }], () => ({}));
    const client = createRegistryClient({ baseUrl: "http://r", fetchImpl });
    await expect(collect(client.paginate("svc", "get"))).rejects.toMatchObject({ code: "invalid_argument" });
  });

  it("still pages raw callables by heuristic", async () => {
    const items = await allPages(async (args: any) => [args.page], { page: 1 }, { maxPages: 3 });
    expect(items).toEqual([1, 2, 3]);
  });
});

describe("discovery and streams", () => {
  it("follows nextCursor across tool pages", async () => {
    const { fetchImpl, seen } = fakeFetch((url) =>
      Response.json(
        url.searchParams.get("cursor")
          ? { tools: [{ operation: "b" }] }
          : { tools: [{ operation: "a" }], nextCursor: "c2" },
      ),
    );
    const tools = await createRegistryClient({ baseUrl: "http://r", fetchImpl }).allTools();
    expect(tools.map((tool) => tool.operation)).toEqual(["a", "b"]);
    expect(seen).toHaveLength(2);
  });

  it("parses server-sent events split across chunks", async () => {
    const { fetchImpl, seen } = fakeFetch(() => {
      const chunks = [": keepalive\n\n", 'data: {"n"', ":1}\r\n\r\nda", "ta: text\n\n", "data: [DONE]\n\n"];
      return new Response(
        new ReadableStream({
          start(controller) {
            for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
            controller.close();
          },
        }),
        { headers: { "content-type": "text/event-stream" } },
      );
    });
    const client = createRegistryClient({ baseUrl: "http://r", fetchImpl });
    expect(await collect(client.stream("llm", "chat", {}))).toEqual([{ n: 1 }, "text"]);
    expect(seen[0]!.body.stream).toBe(true);
  });
});

describe("RegistryClient.request", () => {
  it("sends method, body, auth, and tenant and surfaces structured errors", async () => {
    const seen: Array<{ method?: string; headers: Headers; body: unknown }> = [];
    const replies = [
      Response.json({ profile: { id: "p1" } }),
      new Response(null, { status: 204 }),
      Response.json({ error: { code: "conflict", message: "taken", status: 409 } }, { status: 409 }),
    ];
    const fetchImpl = (async (_input: string, init: RequestInit) => {
      seen.push({ method: init.method, headers: new Headers(init.headers), body: init.body });
      return replies.shift()!;
    }) as unknown as typeof fetch;
    const client = createRegistryClient({ baseUrl: "http://r", token: "t", tenant: "acme", fetchImpl });
    expect(await client.request("/profiles/p1", { method: "PATCH", body: { name: "work" } })).toEqual({
      profile: { id: "p1" },
    });
    expect(seen[0]!.method).toBe("PATCH");
    expect(seen[0]!.body).toBe('{"name":"work"}');
    expect(seen[0]!.headers.get("authorization")).toBe("Bearer t");
    expect(seen[0]!.headers.get("x-registry-tenant")).toBe("acme");
    expect(await client.request("/profiles/p1", { method: "DELETE" })).toBeUndefined();
    expect(seen[1]!.method).toBe("DELETE");
    await expect(client.request("/credentials", { body: {} })).rejects.toMatchObject({ code: "conflict" });
    await expect(client.request("https://elsewhere.test")).rejects.toMatchObject({ code: "invalid_argument" });
  });
});
