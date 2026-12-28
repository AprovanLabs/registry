/** Local stand-ins for the vendors behind each contract implementation. */

import { createHash } from "node:crypto";
import { createServer, type IncomingHttpHeaders } from "node:http";
import { createServer as createNetServer, type AddressInfo } from "node:net";
import { createRequire } from "node:module";

export interface FixtureRequest {
  method: string;
  url: URL;
  headers: IncomingHttpHeaders;
  body: Buffer;
  json: () => Record<string, any>;
}

export interface FixtureReply {
  status?: number;
  headers?: Record<string, string>;
  body?: unknown;
  raw?: string | Buffer | Buffer[];
  xml?: string;
}

export interface FixtureServer {
  url: string;
  requests: FixtureRequest[];
  close: () => Promise<void>;
}

export async function serve(handler: (req: FixtureRequest) => FixtureReply | Promise<FixtureReply>): Promise<FixtureServer> {
  const requests: FixtureRequest[] = [];
  const server = createServer(async (incoming, outgoing) => {
    const chunks: Buffer[] = [];
    for await (const chunk of incoming) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks);
    const req: FixtureRequest = {
      method: incoming.method ?? "GET",
      url: new URL(incoming.url ?? "/", "http://fixture"),
      headers: incoming.headers,
      body,
      json: () => (body.length ? JSON.parse(body.toString("utf8")) : {}),
    };
    requests.push(req);
    let reply: FixtureReply;
    try {
      reply = await handler(req);
    } catch (err) {
      reply = { status: 500, body: { message: String(err) } };
    }
    const headers: Record<string, string> = { ...reply.headers };
    if (reply.xml !== undefined) headers["content-type"] = "application/xml";
    else if (reply.raw === undefined) headers["content-type"] ??= "application/json";
    outgoing.writeHead(reply.status ?? 200, headers);
    if (Array.isArray(reply.raw)) {
      for (const chunk of reply.raw) {
        outgoing.write(chunk);
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      outgoing.end();
      return;
    }
    outgoing.end(reply.xml ?? reply.raw ?? JSON.stringify(reply.body ?? {}));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    requests,
    close: () =>
      new Promise((resolve) => {
        server.closeAllConnections();
        server.close(() => resolve());
      }),
  };
}

export const md5 = (data: Buffer | string) => createHash("md5").update(data).digest("hex");
export const sha256 = (data: Buffer | string) => createHash("sha256").update(data).digest("hex");

export function llmVendor(req: FixtureRequest): FixtureReply {
  if (req.url.pathname.endsWith("/models")) {
    // Anthropic-style listing, without `object`.
    return { body: { data: [{ id: "model-a", owned_by: null }] } };
  }
  const body = req.json();
  return {
    body: {
      id: "chat-1",
      object: "chat.completion",
      created: 1_700_000_000,
      model: body["model"],
      choices: [{ index: 0, message: { role: "assistant", content: "hello" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 2, completion_tokens: 1, total_tokens: 3 },
    },
  };
}

export function responsesVendor() {
  const runs = new Map<string, Record<string, unknown>>();
  return (req: FixtureRequest): FixtureReply => {
    const id = req.url.pathname.split("/").at(-1)!;
    if (req.method === "GET") {
      const run = runs.get(id);
      return run ? { body: run } : { status: 404, body: { error: { message: "missing" } } };
    }
    const body = req.json();
    const tools = (body["tools"] ?? []) as Array<{ name: string }>;
    const wantsTool = tools.length > 0 && !body["previous_response_id"];
    const run = {
      id: `resp_${runs.size + 1}`,
      status: "completed",
      created_at: 1_700_000_000,
      model: body["model"],
      tools,
      output: wantsTool
        ? [{ type: "function_call", call_id: "call_1", name: tools[0]!.name, arguments: '{"text":"hi"}' }]
        : [{ type: "message", content: [{ type: "output_text", text: "hello" }] }],
      usage: { input_tokens: 2, output_tokens: 1, total_tokens: 3 },
    };
    runs.set(run.id, run);
    return { body: run };
  };
}

export function githubVendor() {
  const repo = { owner: { login: "acme" }, name: "app", full_name: "acme/app", description: "App", default_branch: "main", private: false, html_url: "https://github.com/acme/app" };
  const pull = (number: number, extra: Record<string, unknown> = {}) => ({
    number,
    title: "Change",
    state: "open",
    body: null,
    user: { login: "dev" },
    head: { ref: "feature" },
    base: { ref: "main" },
    draft: false,
    html_url: `https://github.com/acme/app/pull/${number}`,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    merged_at: null,
    ...extra,
  });
  const pulls = [pull(1)];
  return (req: FixtureRequest): FixtureReply => {
    const path = req.url.pathname.replace("/repos/acme/app", "");
    const body = req.json();
    if (path === "") return { body: repo };
    if (path.startsWith("/branches/")) return { body: { name: path.slice(10), commit: { sha: "abc123" }, protected: true } };
    if (path.startsWith("/contents/")) {
      return { body: { type: "file", sha: "blob1", content: Buffer.from("# App\n").toString("base64") } };
    }
    if (path === "/pulls" && req.method === "POST") {
      const created = pull(pulls.length + 1, { title: body["title"], head: { ref: body["head"] }, base: { ref: body["base"] } });
      pulls.push(created);
      return { status: 201, body: created };
    }
    if (path === "/pulls") return { body: pulls };
    if (/^\/issues\/\d+\/comments$/u.test(path)) {
      return { status: 201, body: { id: 7, body: body["body"], user: { login: "dev" }, html_url: "https://github.com/c/7", created_at: "2026-01-01T00:00:00Z" } };
    }
    if (/^\/pulls\/\d+\/reviews$/u.test(path)) {
      return { body: { id: 9, state: "COMMENTED", body: body["body"] ?? "", html_url: "https://github.com/r/9" } };
    }
    const found = pulls.find((one) => path === `/pulls/${one.number}`);
    if (!found) return { status: 404, body: { message: "Not Found" } };
    if (req.headers["accept"]?.includes("diff")) return { raw: "diff --git a/README b/README\n+hello\n" };
    return { body: found };
  };
}

export function s3Vendor() {
  const objects = new Map<string, Buffer>();
  const etag = (data: Buffer) => `"${md5(data)}"`;
  const missing = { status: 404, xml: "<Error><Code>NoSuchKey</Code><Message>missing</Message></Error>" };
  return (req: FixtureRequest): FixtureReply => {
    const key = decodeURIComponent(req.url.pathname.replace(/^\/bucket\/?/u, ""));
    if (req.url.searchParams.get("list-type") === "2") {
      const prefix = req.url.searchParams.get("prefix") ?? "";
      const delimiter = req.url.searchParams.get("delimiter");
      const max = Number(req.url.searchParams.get("max-keys") ?? 1000);
      const files: string[] = [];
      const dirs = new Set<string>();
      for (const name of [...objects.keys()].sort()) {
        if (!name.startsWith(prefix)) continue;
        const rest = name.slice(prefix.length);
        if (delimiter && rest.includes(delimiter)) dirs.add(prefix + rest.slice(0, rest.indexOf(delimiter) + 1));
        else files.push(name);
      }
      return {
        xml:
          `<ListBucketResult><IsTruncated>false</IsTruncated>` +
          files.slice(0, max).map((name) => `<Contents><Key>${name}</Key><Size>${objects.get(name)!.length}</Size><ETag>${etag(objects.get(name)!)}</ETag><LastModified>2026-01-01T00:00:00Z</LastModified></Contents>`).join("") +
          [...dirs].map((dir) => `<CommonPrefixes><Prefix>${dir}</Prefix></CommonPrefixes>`).join("") +
          `</ListBucketResult>`,
      };
    }
    const current = objects.get(key);
    if (req.method === "PUT") {
      const ifMatch = req.headers["if-match"];
      if (ifMatch && (!current || (ifMatch !== "*" && ifMatch !== etag(current)))) {
        return { status: 412, xml: "<Error><Code>PreconditionFailed</Code><Message>precondition</Message></Error>" };
      }
      objects.set(key, decodeChunked(req));
      return { headers: { etag: etag(objects.get(key)!) }, raw: "" };
    }
    if (req.method === "DELETE") {
      objects.delete(key);
      return { status: 204, raw: "" };
    }
    if (!current) return missing;
    const headers = { etag: etag(current), "content-length": String(current.length), "last-modified": "Thu, 01 Jan 2026 00:00:00 GMT" };
    return { headers, raw: req.method === "HEAD" ? "" : current };
  };
}

function decodeChunked(req: FixtureRequest): Buffer {
  if (!String(req.headers["content-encoding"] ?? "").includes("aws-chunked")) return req.body;
  const out: Buffer[] = [];
  let offset = 0;
  for (;;) {
    const end = req.body.indexOf("\r\n", offset);
    const size = parseInt(req.body.subarray(offset, end).toString(), 16);
    if (!size) return Buffer.concat(out);
    out.push(req.body.subarray(end + 2, end + 2 + size));
    offset = end + 2 + size + 2;
  }
}

type Item = Record<string, { S?: string; N?: string; [kind: string]: unknown }>;

export function dynamoVendor() {
  const items = new Map<string, Item>();
  const id = (key: Item) => `${key["PK"]!.S}\0${key["SK"]!.S}`;
  return (req: FixtureRequest): FixtureReply => {
    const operation = String(req.headers["x-amz-target"]).split(".")[1];
    const body = req.json();
    const reply = (value: unknown): FixtureReply => ({ headers: { "content-type": "application/x-amz-json-1.0" }, raw: JSON.stringify(value) });
    switch (operation) {
      case "GetItem": {
        const found = items.get(id(body["Key"]));
        return reply(found ? { Item: found } : {});
      }
      case "PutItem":
        items.set(id(body["Item"]), body["Item"]);
        return reply({});
      case "DeleteItem": {
        const found = items.get(id(body["Key"]));
        items.delete(id(body["Key"]));
        return reply(found ? { Attributes: found } : {});
      }
      default: {
        const values = body["ExpressionAttributeValues"] as Item;
        const prefix = values[":skPrefix"]?.S ?? "";
        const start = body["ExclusiveStartKey"] ? id(body["ExclusiveStartKey"]) : undefined;
        const matching = [...items.entries()]
          .filter(([key, item]) => item["PK"]!.S === values[":pk"]!.S && item["SK"]!.S!.startsWith(prefix) && (!start || key > start))
          .sort(([a], [b]) => (a < b ? -1 : 1))
          .map(([, item]) => item);
        const page = matching.slice(0, body["Limit"]);
        const last = page.at(-1);
        return reply({
          Items: page,
          ...(page.length < matching.length && last ? { LastEvaluatedKey: { PK: last["PK"], SK: last["SK"] } } : {}),
        });
      }
    }
  };
}

export function sqsVendor() {
  const messages: Array<{ MessageId: string; Body: string }> = [];
  return (req: FixtureRequest): FixtureReply => {
    const operation = String(req.headers["x-amz-target"]).split(".")[1];
    const body = req.json();
    const reply = (value: unknown): FixtureReply => ({ headers: { "content-type": "application/x-amz-json-1.0" }, raw: JSON.stringify(value) });
    if (operation === "SendMessage") {
      const MessageId = `m${messages.length}`;
      messages.push({ MessageId, Body: body["MessageBody"] });
      return reply({ MessageId, MD5OfMessageBody: md5(body["MessageBody"]) });
    }
    const page = messages.slice(0, body["MaxNumberOfMessages"]);
    return reply({ Messages: page.map((message) => ({ ...message, MD5OfBody: md5(message.Body) })) });
  };
}

interface Box {
  id: string;
  files: Map<string, Buffer>;
}

function boxes() {
  const store = new Map<string, Box>();
  const create = (name: string) => {
    const box = { id: name, files: new Map<string, Buffer>() };
    store.set(name, box);
    return box;
  };
  return { store, create };
}

const decode = (data: Buffer) => {
  try {
    return { content: new TextDecoder("utf-8", { fatal: true }).decode(data), encoding: "utf8" };
  } catch {
    return { content: data.toString("base64"), encoding: "base64" };
  }
};

export function sandboxRpcVendor() {
  const { store, create } = boxes();
  const instance = (box: Box) => ({ id: box.id, status: "running", workdir: "/work", createdAt: "2026-01-01T00:00:00Z" });
  const entry = (path: string, data: Buffer) => ({ path, hash: sha256(data), size: data.length });
  return (req: FixtureRequest): FixtureReply => {
    const { op, args } = req.json() as { op: string; args: Record<string, any> };
    const reply = (data: unknown): FixtureReply => ({ body: { data } });
    const box = store.get(args["id"])!;
    switch (op) {
      case "create":
        return reply(instance(create(args["name"])));
      case "get":
        return box ? reply(instance(box)) : { body: {} };
      case "list":
        return reply([...store.values()].map(instance));
      case "destroy":
        return reply({ destroyed: store.delete(args["id"]) });
      case "exec":
        return reply({ exitCode: 0, stdout: `${String(args["command"]).replace(/^echo /u, "")}\n`, stderr: "", durationMs: 1, truncated: false });
      case "writeFile": {
        const data = Buffer.from(args["content"], args["encoding"] === "base64" ? "base64" : "utf8");
        box.files.set(args["path"], data);
        return reply(entry(args["path"], data));
      }
      case "readFile": {
        const data = box.files.get(args["path"]);
        return data ? reply({ ...entry(args["path"], data), ...decode(data) }) : { status: 404, body: { error: "missing" } };
      }
      case "deleteFile":
        return reply({ deleted: box.files.delete(args["path"]) });
      case "listFiles":
        return reply([...box.files].map(([path, data]) => entry(path, data)));
      default:
        return reply({ url: `https://${args["port"]}-${args["id"]}.example` });
    }
  };
}

export function spritesVendor() {
  const { store, create } = boxes();
  const sprite = (box: Box) => ({ name: box.id, status: "running", url: `https://${box.id}.sprites.app`, created_at: "2026-01-01T00:00:00Z" });
  const rel = (path: string) => path.replace("/home/sprite/", "");
  return (req: FixtureRequest): FixtureReply => {
    const [, , name, ...rest] = req.url.pathname.split("/");
    const action = rest.join("/");
    if (!name) {
      if (req.method === "POST") return { body: sprite(create(req.json()["name"])) };
      return { body: { sprites: [...store.values()].map(sprite) } };
    }
    const box = store.get(name);
    if (!box) return { status: 404, body: { error: "missing" } };
    const path = rel(req.url.searchParams.get("path") ?? "");
    switch (action) {
      case "":
        if (req.method === "DELETE") store.delete(name);
        return { body: sprite(box) };
      case "fs/write":
        box.files.set(path, req.body);
        return { raw: "" };
      case "fs/read": {
        const data = box.files.get(path);
        return data ? { raw: data } : { status: 404, raw: "missing" };
      }
      case "fs/delete":
        box.files.delete(rel(req.json()["path"]));
        return { status: 204, raw: "" };
      default: {
        const command = req.url.searchParams.getAll("cmd").at(-1) ?? "";
        const stdout = command.includes("sha256sum")
          ? [...box.files].map(([file, data]) => `${sha256(data)}  ./${file}\n`).join("")
          : `${command.replace(/^echo /u, "")}\n`;
        const frames = stdout ? [Buffer.concat([Buffer.from([1]), Buffer.from(stdout)])] : [];
        return { headers: { "content-type": "application/octet-stream" }, raw: [...frames, Buffer.from([3, 0])] };
      }
    }
  };
}

export async function deepgramVendor(): Promise<FixtureServer> {
  const require = createRequire(new URL("../../utdk/package.json", import.meta.url));
  const { WebSocketServer } = require("ws");
  const server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  server.on("connection", (socket) => {
    socket.on("message", (data, isBinary) => {
      if (isBinary) {
        socket.send(JSON.stringify({ type: "Results", is_final: true, start: 0, duration: 0.01, channel: { alternatives: [{ transcript: "hello" }] } }));
      } else if (String(data).includes("CloseStream")) {
        socket.send(JSON.stringify({ type: "Metadata" }));
      }
    });
  });
  await new Promise((resolve) => server.once("listening", resolve));
  return {
    url: `ws://127.0.0.1:${(server.address() as AddressInfo).port}`,
    requests: [],
    close: () =>
      new Promise((resolve) => {
        for (const client of server.clients) client.terminate();
        server.close(() => resolve());
      }),
  };
}

/** Speaks just enough of the Postgres protocol to answer `SELECT 1 AS value`. */
export async function postgresVendor(): Promise<FixtureServer> {
  const message = (type: string, body: Buffer = Buffer.alloc(0)) => {
    const head = Buffer.alloc(5);
    head.write(type, 0);
    head.writeInt32BE(body.length + 4, 1);
    return Buffer.concat([head, body]);
  };
  const int32 = (value: number) => {
    const out = Buffer.alloc(4);
    out.writeInt32BE(value);
    return out;
  };
  const int16 = (value: number) => {
    const out = Buffer.alloc(2);
    out.writeInt16BE(value);
    return out;
  };
  const cstr = (value: string) => Buffer.from(`${value}\0`);
  const sockets = new Set<import("node:net").Socket>();
  const server = createNetServer((socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => undefined);
    let buffer = Buffer.alloc(0);
    let started = false;
    socket.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (!started) {
        if (buffer.length < 4 || buffer.length < buffer.readInt32BE(0)) return;
        buffer = buffer.subarray(buffer.readInt32BE(0));
        started = true;
        socket.write(Buffer.concat([message("R", int32(0)), message("Z", Buffer.from("I"))]));
      }
      while (buffer.length >= 5 && buffer.length >= buffer.readInt32BE(1) + 1) {
        const type = String.fromCharCode(buffer[0]!);
        buffer = buffer.subarray(buffer.readInt32BE(1) + 1);
        if (type === "X") socket.end();
        if (type === "Q") {
          socket.write(
            Buffer.concat([
              message("T", Buffer.concat([int16(1), cstr("value"), int32(0), int16(0), int32(23), int16(4), int32(-1), int16(0)])),
              message("D", Buffer.concat([int16(1), int32(1), Buffer.from("1")])),
              message("C", cstr("SELECT 1")),
              message("Z", Buffer.from("I")),
            ]),
          );
        }
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: `postgres://user:pass@127.0.0.1:${(server.address() as AddressInfo).port}/db`,
    requests: [],
    close: () =>
      new Promise((resolve) => {
        for (const socket of sockets) socket.destroy();
        server.close(() => resolve());
      }),
  };
}
