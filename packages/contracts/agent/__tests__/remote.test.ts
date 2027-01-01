import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { clientCall, registerConformance } from "@utdk/protocol/conformance";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { agentConformance } from "../conformance.js";
import {
  AgentError,
  agentToolDescriptors,
  assertRunSupported,
  NO_AGENT_CAPABILITIES,
  validateRunArgs,
  type AgentCapabilities,
  type AgentDriver,
  type AgentRun,
} from "../index.js";
import { createAgentHandler, createRemoteAgentClient } from "../remote.js";

const capabilities: AgentCapabilities = {
  ...NO_AGENT_CAPABILITIES,
  locality: "in-gateway",
  toolTransport: "yield",
  filesystem: true,
  resumable: true,
  cancellable: true,
  background: true,
  idempotent: true,
  mcp: true,
};

function fakeDriver(): AgentDriver & { started: number } {
  const runs = new Map<string, AgentRun>();
  const keys = new Map<string, string>();
  const files = new Map<string, string>();
  const entry = (path: string) => ({ path, hash: "h", size: files.get(path)!.length });
  const finish = (run: AgentRun): AgentRun => {
    const done: AgentRun = { id: run.id, startedAt: run.startedAt, status: "succeeded", output: "hello", stopReason: "completed" };
    runs.set(run.id, done);
    return done;
  };
  const driver = {
    capabilities,
    started: 0,
    async run(args) {
      const seen = args.idempotencyKey && keys.get(args.idempotencyKey);
      if (seen) return runs.get(seen)!;
      if (args.input === "explode") throw new Error("secret internals");
      const run: AgentRun = { id: `run/${++driver.started}`, status: "running", startedAt: new Date().toISOString() };
      runs.set(run.id, run);
      if (args.idempotencyKey) keys.set(args.idempotencyKey, run.id);
      if (args.tools?.length) {
        const paused: AgentRun = { ...run, status: "awaiting_tools", pending: [{ id: "c1", name: args.tools[0]!.name }] };
        runs.set(run.id, paused);
        return paused;
      }
      if (!args.background) return finish(run);
      setTimeout(() => runs.get(run.id)?.status === "running" && finish(run), 5);
      return run;
    },
    get: async ({ id }) => runs.get(id),
    async cancel({ id }) {
      const run = runs.get(id);
      if (run?.status !== "running") return { cancelled: false };
      runs.set(id, { ...run, status: "cancelled", stopReason: "cancelled" });
      return { cancelled: true };
    },
    submitToolResults: async ({ id }) => finish(runs.get(id)!),
    async writeFile({ path, content }) {
      files.set(path, content);
      return entry(path);
    },
    async readFile({ path }) {
      if (!files.has(path)) throw new AgentError("No such file", 404);
      return { ...entry(path), content: files.get(path)!, encoding: "utf8" as const };
    },
    listFiles: async () => [...files.keys()].map(entry),
  } satisfies AgentDriver & { started: number };
  return driver;
}

const mcp = [{ name: "workspace", url: "https://example.com/mcp", token: "lent-token" }];
const inProcess = (driver: AgentDriver, basePath = "") => {
  const handle = createAgentHandler(driver, { basePath });
  return ((input: string, init?: RequestInit) => handle(new Request(input, init))) as typeof fetch;
};
const connect = (driver: AgentDriver) => createRemoteAgentClient({ baseUrl: "http://agent.test/v1/", fetchImpl: inProcess(driver, "/v1") });

registerConformance(
  { describe, it },
  "remote agent",
  agentConformance(async () => ({ call: clientCall(await connect(fakeDriver())) }), { capabilities, mcp, pollMs: 2 }),
);

describe("run options", () => {
  const status = (fn: () => void) => {
    try {
      fn();
    } catch (err) {
      return (err as AgentError).status;
    }
    return 200;
  };
  it("are validated and refused where unsupported", () => {
    for (const extra of [{ background: true }, { idempotencyKey: "k" }, { mcp }]) {
      expect(status(() => validateRunArgs({ input: "x", ...extra }))).toBe(200);
      expect(status(() => assertRunSupported(NO_AGENT_CAPABILITIES, "p", { input: "x", ...extra }))).toBe(501);
    }
    expect(status(() => assertRunSupported(NO_AGENT_CAPABILITIES, "p", { input: "x", background: false, mcp: [] }))).toBe(200);
    for (const extra of [
      { background: "yes" },
      { idempotencyKey: "k".repeat(201) },
      { mcp: {} },
      { mcp: [{ name: "Bad", url: "https://a.b" }] },
      { mcp: [{ name: "a", url: "https://u:p@a.b" }] },
      { mcp: [{ name: "a", url: "https://a.b", token: "x\ny" }] },
    ])
      expect(status(() => validateRunArgs({ input: "x", ...(extra as object) }))).toBe(400);
  });
  it("are described only where supported", () => {
    const props = (c?: AgentCapabilities) =>
      Object.keys(agentToolDescriptors("agent", c ? { capabilities: c } : {})[0]!.inputSchema["properties"] as object);
    expect(props()).not.toContain("idempotencyKey");
    expect(props(capabilities)).toEqual(expect.arrayContaining(["background", "idempotencyKey", "mcp"]));
  });
});

describe("remote agent", () => {
  it("maps missing runs, files, and failures", async () => {
    const client = await connect(fakeDriver());
    expect(client.capabilities.locality).toBe("remote");
    expect(await client.get({ id: "nope" })).toBeUndefined();
    await expect(client.get({ id: ".." })).rejects.toMatchObject({ status: 400 });
    await client.writeFile!({ id: "r", path: "a b/c.md", content: "hi" });
    expect((await client.readFile!({ id: "r", path: "a b/c.md" })).content).toBe("hi");
    expect(await client.listFiles!({ id: "r" })).toHaveLength(1);
    await expect(client.readFile!({ id: "r", path: "none" })).rejects.toMatchObject({ status: 404 });
    await expect(client.run({ input: "explode" })).rejects.toMatchObject({ status: 500, message: "The agent server failed" });
  });

  it("checks requests on the server too", async () => {
    const handle = createAgentHandler({ ...fakeDriver(), capabilities: NO_AGENT_CAPABILITIES });
    const post = (body: string) => handle(new Request("http://a/runs", { method: "POST", body }));
    expect((await post("{")).status).toBe(400);
    expect((await post(JSON.stringify({ input: "x", background: true }))).status).toBe(501);
    expect((await handle(new Request("http://a/other"))).status).toBe(404);
  });

  describe("over a socket", () => {
    let server: Server;
    let url = "";
    beforeAll(async () => {
      const handle = createAgentHandler(fakeDriver());
      server = createServer(async (req, res) => {
        if (req.url?.startsWith("/moved")) return res.writeHead(302, { location: "/capabilities" }).end();
        if (req.headers.authorization !== "Bearer k") return res.writeHead(401).end();
        let body = "";
        for await (const chunk of req) body += chunk;
        const out = await handle(new Request(`http://local${req.url}`, { method: req.method!, ...(body ? { body } : {}) }));
        res.writeHead(out.status, { "content-type": "application/json" }).end(await out.text());
      });
      await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
      url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    });
    afterAll(() => void server.close());

    it("sends credentials and refuses redirects", async () => {
      const client = await createRemoteAgentClient({ baseUrl: url, headers: { Authorization: "Bearer k" } });
      const run = await client.run({ input: "hi", background: true });
      expect((await client.get({ id: run.id }))?.id).toBe(run.id);
      await expect(createRemoteAgentClient({ baseUrl: url })).rejects.toMatchObject({ status: 401 });
      await expect(createRemoteAgentClient({ baseUrl: `${url}/moved` })).rejects.toMatchObject({ status: 502 });
      await expect(createRemoteAgentClient({ baseUrl: "http://127.0.0.1:1" })).rejects.toMatchObject({ status: 502 });
    });
  });
});
