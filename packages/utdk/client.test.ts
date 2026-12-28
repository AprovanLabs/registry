import { afterEach, describe, expect, it, vi } from "vitest";
import { assembleRequest, createClient, createLazyClient, createProviderModule, type ProviderTransport, type ToolRuntimeMetadata } from "./client.js";

const metadata: ToolRuntimeMetadata = {
  accessPath: ["example", "call"],
  bodyKind: "properties",
  bodyPropertyKeys: ["id", "qux"],
  contentType: "application/json",
  headerParameterKeys: ["x-trace-id"],
  method: "POST",
  routeTemplate: "/v1/{id}/example",
  pathConflictKeys: ["id"],
  pathParameterKeys: ["id"],
  queryConflictKeys: ["id"],
  queryParameterKeys: ["id", "buzz"],
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("assembleRequest", () => {
  it("separates body, path, query, and headers for conflicting keys", () => {
    const request = assembleRequest(
      metadata,
      {
        id: "body-id",
        qux: "payload",
        buzz: "input-buzz",
      },
      {
        params: { id: "path-id" },
        query: { id: "query-id" },
        headers: { "x-trace-id": "trace-123" },
      },
    );

    expect(request).toEqual({
      body: {
        id: "body-id",
        qux: "payload",
      },
      headers: {
        "x-trace-id": "trace-123",
      },
      pathParams: {
        id: "path-id",
      },
      queryParams: {
        id: "query-id",
        buzz: "input-buzz",
      },
    });
  });

  it("keeps legacy explicit body wrappers working with transport params", () => {
    const legacyMetadata: ToolRuntimeMetadata = {
      ...metadata,
      queryConflictKeys: [],
      queryParameterKeys: ["buzz"],
    };

    const request = assembleRequest(legacyMetadata, {
      body: {
        id: "body-id",
        qux: "payload",
      },
      id: "path-id",
      buzz: "query-buzz",
    });

    expect(request).toEqual({
      body: {
        id: "body-id",
        qux: "payload",
      },
      headers: {},
      pathParams: {
        id: "path-id",
      },
      queryParams: {
        buzz: "query-buzz",
      },
    });
  });

  it("keeps unknown top-level keys in the body when promoted bodies allow additional properties", () => {
    const request = assembleRequest(
      {
        accessPath: ["spotify", "createPlaylist"],
        bodyAllowsAdditionalProperties: true,
        bodyKind: "properties",
        bodyPropertyKeys: ["name", "public"],
        contentType: "application/json",
        headerParameterKeys: [],
        method: "POST",
        routeTemplate: "/users/{user_id}/playlists",
        pathConflictKeys: [],
        pathParameterKeys: ["user_id"],
        queryConflictKeys: [],
        queryParameterKeys: ["market"],
      },
      {
        user_id: "alice",
        name: "Road Trip",
        collaborative: true,
        market: "US",
      },
    );

    expect(request).toEqual({
      body: {
        collaborative: true,
        name: "Road Trip",
      },
      headers: {},
      pathParams: {
        user_id: "alice",
      },
      queryParams: {
        market: "US",
      },
    });
  });
});

describe("createClient", () => {
  it("supports calling input-less methods without an empty object", async () => {
    const openApiDocument = {
      openapi: "3.0.0",
      info: { title: "Example", version: "1.0.0" },
      servers: [{ url: "https://api.example.com" }],
      paths: {
        "/queue": {
          get: {
            operationId: "get-queue",
            responses: {
              "200": {
                description: "ok",
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        ok: { type: "boolean" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        "/inspect": {
          get: {
            operationId: "inspect",
            parameters: [{ in: "header", name: "x-api-key", required: true, schema: { type: "string" } }],
            responses: {
              "200": {
                description: "ok",
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        ok: { type: "boolean" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    } as const;
    const getQueueToolName = "get-queue";
    const inspectToolName = "inspect";

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    vi.stubGlobal("fetch", fetchMock);

    const client = await createClient<{
      getQueue: () => Promise<{ ok: boolean }>;
      inspect: (options: { headers: { "x-api-key": string } }) => Promise<{ ok: boolean }>;
    }>({
      name: "example",
      openApiDocument,
      toolMetadata: {
        [getQueueToolName]: {
          accessPath: ["getQueue"],
          bodyKind: "none",
          bodyPropertyKeys: [],
          contentType: "application/json",
          headerParameterKeys: [],
          method: "GET",
          routeTemplate: "/queue",
          pathConflictKeys: [],
          pathParameterKeys: [],
          queryConflictKeys: [],
          queryParameterKeys: [],
        },
        [inspectToolName]: {
          accessPath: ["inspect"],
          bodyKind: "none",
          bodyPropertyKeys: [],
          contentType: "application/json",
          headerParameterKeys: ["x-api-key"],
          method: "GET",
          routeTemplate: "/inspect",
          pathConflictKeys: [],
          pathParameterKeys: [],
          queryConflictKeys: [],
          queryParameterKeys: [],
        },
      },
      baseUrl: "https://api.example.com",
    });

    await client.getQueue();
    await client.inspect({ headers: { "x-api-key": "secret" } });

    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      "https://api.example.com/queue",
      expect.objectContaining({
        method: "GET",
      }),
    );
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "https://api.example.com/inspect",
      expect.objectContaining({
        headers: {
          "x-api-key": "secret",
        },
        method: "GET",
      }),
    );
  });
});

describe("request encoding", () => {
  const base: ToolRuntimeMetadata = {
    accessPath: ["op"],
    bodyKind: "none",
    bodyPropertyKeys: [],
    headerParameterKeys: [],
    method: "GET",
    routeTemplate: "/v1/items",
    pathConflictKeys: [],
    pathParameterKeys: [],
    queryConflictKeys: [],
    queryParameterKeys: [],
  };

  async function send(meta: Partial<ToolRuntimeMetadata>, args: Record<string, unknown>, transport?: ProviderTransport) {
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) => Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);
    const client = await createClient<{ op: (args: Record<string, unknown>) => Promise<unknown> }>({
      name: "example",
      transport: transport ?? { baseUrl: "https://api.example.com/v1" },
      toolMetadata: { op: { ...base, ...meta } },
    });
    await client.op(args);
    const [url, init] = fetchMock.mock.calls[0]!;
    return { url: decodeURIComponent(url), init, headers: init.headers as Record<string, string> };
  }

  it("encodes query styles", async () => {
    const { url } = await send(
      {
        queryParameterKeys: ["a", "b", "c", "d"],
        encodings: {
          "query:a": { explode: false },
          "query:b": { style: "pipeDelimited" },
          "query:c": { style: "deepObject", explode: true },
        },
      },
      { a: [1, 2], b: [3, 4], c: { gte: 5 }, d: [6, 7] },
    );
    expect(url).toBe("https://api.example.com/v1/items?a=1,2&b=3|4&c[gte]=5&d=6&d=7");
  });

  it("keeps slashes in multi-segment path values", async () => {
    const meta = { routeTemplate: "/v1/{name}", pathParameterKeys: ["name"], encodings: { "path:name": { multiSegment: true } } };
    await send(meta, { name: "projects/a b" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.example.com/v1/projects/a%20b");
    await expect(send(meta, { name: "../admin" })).rejects.toThrow(/relative segment/u);
  });

  it("form-encodes bodies", async () => {
    const sent = await send(
      { method: "POST", bodyKind: "properties", bodyPropertyKeys: ["meta", "ids"], contentType: "application/x-www-form-urlencoded", bodyEncodings: { ids: { style: "deepObject" } } },
      { meta: { k: "v" }, ids: [1] },
    );
    expect(String(sent.init.body)).toBe("meta%5Bk%5D=v&ids%5B0%5D=1");
    expect(sent.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
  });

  it("sends multipart, text, and binary bodies", async () => {
    const multipart = await send(
      { method: "POST", bodyKind: "properties", bodyPropertyKeys: ["file", "purpose"], contentType: "multipart/form-data" },
      { file: new Uint8Array([1, 2]), purpose: "x" },
    );
    expect(multipart.init.body).toBeInstanceOf(FormData);
    expect((multipart.init.body as FormData).get("purpose")).toBe("x");
    expect(multipart.headers["Content-Type"]).toBeUndefined();

    const text = await send({ method: "POST", bodyKind: "raw", contentType: "text/plain" }, { body: "hi" });
    expect(text.init.body).toBe("hi");
    expect(text.headers["Content-Type"]).toBe("text/plain");

    const bytes = new Uint8Array([9]);
    const binary = await send({ method: "PUT", bodyKind: "raw", contentType: "application/octet-stream" }, { body: bytes });
    expect(binary.init.body).toBe(bytes);
  });

  it("reads headers and colliding parameters from the arguments", async () => {
    const sent = await send(
      {
        method: "PUT",
        routeTemplate: "/v1/items/{id}",
        pathParameterKeys: ["id"],
        pathConflictKeys: ["id"],
        headerParameterKeys: ["X-Trace"],
        argumentNames: { "path:id": "pathId" },
        bodyKind: "properties",
        bodyPropertyKeys: ["id"],
        contentType: "application/json",
      },
      { pathId: "p", id: "b", "X-Trace": "t" },
      { baseUrl: "https://api.example.com/v1", auth: { kind: "none", fields: [], defaultHeaders: { "X-Version": "2" } } },
    );
    expect(sent.url).toBe("https://api.example.com/v1/items/p");
    expect(sent.init.body).toBe('{"id":"b"}');
    expect(sent.headers).toMatchObject({ "X-Trace": "t", "X-Version": "2" });
  });

  it("exposes a provider definition that injects credentials and honours cancellation", async () => {
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) => Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);
    const transport: ProviderTransport = {
      baseUrl: "https://{site}.example.com",
      hostDefaults: { site: "us" },
      auth: { kind: "api_key", fields: [{ id: "key", label: "Key", in: "query", name: "api_key" }] },
    };
    const provider = createProviderModule({
      name: "example",
      transport,
      toolMetadata: { op: { ...base, accessPath: ["items", "list"] } },
      legacyClient: createLazyClient(() => createClient<{ items: { list: () => Promise<unknown> } }>({ name: "example", transport, toolMetadata: { op: { ...base, accessPath: ["items", "list"] } } })),
      loadManifest: async () => ({ protocolVersion: 1, namespace: "example", title: "Example", tools: [] }),
    });
    const client = await provider.createClient({ credentials: { key: "k" }, hostParams: { site: "eu" } });
    const controller = new AbortController();
    await client.call("items.list", {}, { signal: controller.signal });
    expect(fetchMock.mock.calls[0]![0]).toBe("https://eu.example.com/v1/items?api_key=k");
    expect(fetchMock.mock.calls[0]![1].signal).toBe(controller.signal);
    await provider.items.list();
    expect(fetchMock.mock.calls[1]![0]).toBe("https://us.example.com/v1/items");
    await expect(client.call("missing", {})).rejects.toThrow(/Unknown operation/);
  });

  it("throws structured errors and reports Link-header pagination", async () => {
    const manifest = { protocolVersion: 1 as const, namespace: "example", title: "Example", tools: [] };
    const op: ToolRuntimeMetadata = {
      ...metadata,
      accessPath: ["list"],
      method: "GET",
      routeTemplate: "/items/{id}",
      bodyKind: "none",
      bodyPropertyKeys: [],
      pathConflictKeys: [],
      queryConflictKeys: [],
      queryParameterKeys: ["page"],
    };
    const provider = createProviderModule({
      name: "example",
      transport: { baseUrl: "https://api.example.com" },
      toolMetadata: { op },
      legacyClient: {},
      loadManifest: async () => manifest,
    });
    const client = await provider.createClient();
    await expect(client.call("list", {})).rejects.toMatchObject({ error: { code: "invalid_argument" } });
    await expect(client.call("nope", {})).rejects.toMatchObject({ error: { code: "not_found" } });

    vi.stubGlobal("fetch", async () => Response.json({ m: 1 }, { status: 429, headers: { "retry-after": "3" } }));
    await expect(client.call("list", { id: 1 })).rejects.toMatchObject({
      error: { code: "rate_limited", retryAfterMs: 3000, upstream: { status: 429, body: { m: 1 } } },
    });

    const seen: unknown[] = [];
    vi.stubGlobal("fetch", async () =>
      Response.json([], { headers: { link: '<https://api.example.com/items/1?page=2&x=1>; rel="next"' } }),
    );
    await client.call("list", { id: 1 }, { onPagination: (value) => seen.push(value) });
    vi.stubGlobal("fetch", async () =>
      Response.json([], { headers: { link: '<https://api.example.com/items/1?page=1>; rel="prev"' } }),
    );
    await client.call("list", { id: 1 }, { onPagination: (value) => seen.push(value) });
    expect(seen).toEqual([{ next: { page: "2" } }, { next: null }]);
  });
});
