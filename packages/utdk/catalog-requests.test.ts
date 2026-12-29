/** Pins the requests that corrected provider operations send. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import datadog from "./datadog/index.js";
import drive from "./google/drive/index.js";
import gmail from "./google/gmail/index.js";
import linear, { createLinearClient } from "./linear/index.js";
import salesforce from "./salesforce/index.js";
import type { ProviderClientOptions, ProviderDefinition } from "@utdk/protocol";

type Sent = { url: string; method: string; headers: Headers; body: any };
let sent: Sent[] = [];
let reply: unknown = {};

beforeEach(() => {
  sent = [];
  reply = {};
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    sent.push({
      url,
      method: init.method!,
      headers: new Headers(init.headers),
      body: typeof init.body === "string" ? JSON.parse(init.body) : init.body,
    });
    return Response.json(reply);
  });
});
afterEach(() => vi.unstubAllGlobals());

async function send(
  provider: ProviderDefinition,
  operation: string,
  args: Record<string, unknown> = {},
  options?: ProviderClientOptions
): Promise<Sent> {
  const client = await provider.createClient(options);
  await client.call(operation, args);
  return sent.at(-1)!;
}

const origin = "https://gmail.googleapis.com/gmail/v1/users/me";
const message = { raw: "VG86IG1lQGV4YW1wbGUuY29t" };
const draft = { message };
const file = { name: "Plans", mimeType: "application/vnd.google-apps.folder" };

describe("Google request bodies", () => {
  it.each([
    ["gmailUsersMessagesSend", "POST", "/messages/send", { userId: "me" }, message],
    ["gmailUsersMessagesInsert", "POST", "/messages", { userId: "me" }, message],
    ["gmailUsersMessagesImport", "POST", "/messages/import", { userId: "me" }, message],
    ["gmailUsersDraftsCreate", "POST", "/drafts", { userId: "me" }, draft],
    ["gmailUsersDraftsSend", "POST", "/drafts/send", { userId: "me" }, { id: "d1" }],
    ["gmailUsersDraftsUpdate", "PUT", "/drafts/d1", { userId: "me", pathId: "d1" }, draft],
  ] as const)("%s is JSON", async (operation, method, path, args, body) => {
    const request = await send(gmail, operation, { ...args, ...body });
    expect(request.url).toBe(`${origin}${path}`);
    expect(request.method).toBe(method);
    expect(request.headers.get("content-type")).toBe("application/json");
    expect(request.body).toEqual(body);
  });

  it.each([
    ["driveFilesCreate", "POST", "https://www.googleapis.com/drive/v3/files", {}],
    ["driveFilesUpdate", "PATCH", "https://www.googleapis.com/drive/v3/files/f1", { fileId: "f1" }],
  ])("%s is JSON", async (operation, method, url, args) => {
    const request = await send(drive, operation, { ...args, ...file });
    expect(request.url).toBe(url);
    expect(request.method).toBe(method);
    expect(request.headers.get("content-type")).toBe("application/json");
    expect(request.body).toEqual(file);
  });
});

describe("Datadog hosts", () => {
  const eu = { hostParams: { site: "datadoghq.eu" } };
  const cases: Array<[string, Record<string, unknown>, string, string, string]> = [
    ["listUsers", {}, "api.datadoghq.com", "api.datadoghq.eu", "/api/v2/users"],
    [
      "submitLog",
      { body: [{ message: "hi" }] },
      "http-intake.logs.datadoghq.com",
      "http-intake.logs.datadoghq.eu",
      "/api/v2/logs",
    ],
    [
      "createEvent",
      { data: {} },
      "event-management-intake.datadoghq.com",
      "event-management-intake.datadoghq.eu",
      "/api/v2/events",
    ],
    [
      "submitProductAnalyticsEvent",
      {},
      "browser-intake-datadoghq.com",
      "browser-intake-datadoghq.eu",
      "/api/v2/prodlytics",
    ],
    [
      "createOnCallPage",
      {},
      "navy.oncall.datadoghq.com",
      "beige.oncall.datadoghq.eu",
      "/api/v2/on-call/pages",
    ],
    [
      "acknowledgeOnCallPage",
      { page_id: "p1" },
      "navy.oncall.datadoghq.com",
      "beige.oncall.datadoghq.eu",
      "/api/v2/on-call/pages/p1/acknowledge",
    ],
    [
      "escalateOnCallPage",
      { page_id: "p1" },
      "navy.oncall.datadoghq.com",
      "beige.oncall.datadoghq.eu",
      "/api/v2/on-call/pages/p1/escalate",
    ],
    [
      "resolveOnCallPage",
      { page_id: "p1" },
      "navy.oncall.datadoghq.com",
      "beige.oncall.datadoghq.eu",
      "/api/v2/on-call/pages/p1/resolve",
    ],
  ];

  it.each(cases)("%s follows the configured site", async (operation, args, us, europe, path) => {
    expect((await send(datadog, operation, args)).url).toBe(`https://${us}${path}`);
    expect((await send(datadog, operation, args, eu)).url).toBe(`https://${europe}${path}`);
  });

  it("maps regional sites to their own intake host", async () => {
    const options = { hostParams: { site: "us5.datadoghq.com" } };
    expect(
      new URL((await send(datadog, "submitProductAnalyticsEvent", {}, options)).url).host
    ).toBe("browser-intake-us5-datadoghq.com");
    expect(new URL((await send(datadog, "createOnCallPage", {}, options)).url).host).toBe(
      "coral.oncall.datadoghq.com"
    );
  });

  it("refuses a site with no host for the operation", async () => {
    await expect(
      send(datadog, "submitProductAnalyticsEvent", {}, { hostParams: { site: "ddog-gov.com" } })
    ).rejects.toThrow(/not available/u);
    expect(sent).toEqual([]);
  });

  it("honors an explicit base URL", async () => {
    const request = await send(
      datadog,
      "submitLog",
      { body: [] },
      { baseUrl: "https://proxy.test" }
    );
    expect(request.url).toBe("https://proxy.test/api/v2/logs");
  });
});

describe("Linear", () => {
  const hook = { url: "https://hooks.test/linear", resourceTypes: ["Issue"], allPublicTeams: true };
  const link = { issueId: "ENG-1", url: "https://design.test/1", title: "Design" };

  it.each([
    ["listWebhooks", "query", "webhooks", { first: 5, after: "c1" }, "observation"],
    ["getWebhook", "query", "webhook", { id: "w1" }, "observation"],
    ["createWebhook", "mutation", "webhookCreate", hook, "action"],
    ["updateWebhook", "mutation", "webhookUpdate", { id: "w1", enabled: false }, "action"],
    ["deleteWebhook", "mutation", "webhookDelete", { id: "w1" }, "action"],
    ["createAttachment", "mutation", "attachmentCreate", link, "action"],
  ])("%s runs over GraphQL", async (operation, kind, field, args, effect) => {
    reply = { data: { [field]: { ok: true } } };
    const client = await linear.createClient();
    await expect(client.call(operation, args)).resolves.toEqual({ ok: true });
    const [request] = sent;
    expect(request!.url).toBe("https://api.linear.app/graphql");
    expect(request!.method).toBe("POST");
    expect(request!.headers.get("content-type")).toBe("application/json");
    expect(request!.body.query).toMatch(new RegExp(`^${kind} .*\\{ ${field}\\(`, "u"));
    for (const name of Object.keys(args))
      expect(request!.body.query).toContain(`${name}: $${name}`);
    expect(request!.body.variables).toEqual(args);
    const tool = (await linear.manifest()).tools.find((t) => t.operation === operation);
    expect(tool?.effect).toBe(effect);
  });

  it("sends an empty variable set and works on the typed client", async () => {
    reply = { data: { webhooks: { nodes: [] } } };
    const client = await createLinearClient();
    await expect(client.listWebhooks({})).resolves.toEqual({ nodes: [] });
    expect(sent[0]!.body.variables).toEqual({});
  });

  it("throws GraphQL errors carried in a 200 response", async () => {
    reply = { data: null, errors: [{ message: "Nope", extensions: { type: "forbidden" } }] };
    await expect(send(linear, "getWebhook", { id: "w1" })).rejects.toMatchObject({
      error: { code: "permission_denied", message: "GraphQL request failed: Nope" },
    });
    reply = {};
    await expect(send(linear, "getWebhook", { id: "w1" })).rejects.toMatchObject({
      error: { code: "upstream_error" },
    });
  });

  it("rejects arguments the document does not declare", async () => {
    await expect(send(linear, "listWebhooks", { limit: 5 })).rejects.toThrow(
      /Unknown argument limit/u
    );
    expect(sent).toEqual([]);
  });

  it("leaves executeGraphQl responses untouched", async () => {
    reply = { data: {}, errors: [{ message: "partial" }] };
    const client = await linear.createClient();
    await expect(client.call("executeGraphQl", { query: "{ viewer { id } }" })).resolves.toEqual(
      reply
    );
  });

  const auth = async (options: ProviderClientOptions) =>
    (await send(linear, "executeGraphQl", { query: "{ viewer { id } }" }, options)).headers.get(
      "authorization"
    );

  it("sends personal API keys bare and OAuth tokens as bearer tokens", async () => {
    expect(await auth({ credentials: { token: "lin_api_abc" } })).toBe("lin_api_abc");
    expect(await auth({ headers: { Authorization: "Bearer lin_api_abc" } })).toBe("lin_api_abc");
    expect(await auth({ headers: { authorization: "lin_api_abc" } })).toBe("lin_api_abc");
    expect(await auth({ credentials: { token: "lin_oauth_abc" } })).toBe("Bearer lin_oauth_abc");
    expect(await auth({ headers: { Authorization: "Bearer lin_oauth_abc" } })).toBe(
      "Bearer lin_oauth_abc"
    );
  });
});

it("Salesforce describeSObject calls /describe", async () => {
  const options = { hostParams: { instance: "acme" } };
  const base = "https://acme.salesforce.com/services/data/v58.0/sobjects/Account";
  const describeCall = await send(
    salesforce,
    "describeSObject",
    { sObjectName: "Account" },
    options
  );
  expect([describeCall.method, describeCall.url]).toEqual(["GET", `${base}/describe`]);
  const create = await send(
    salesforce,
    "createRecord",
    { sObjectName: "Account", body: { Name: "A" } },
    options
  );
  expect([create.method, create.url]).toEqual(["POST", base]);
});
