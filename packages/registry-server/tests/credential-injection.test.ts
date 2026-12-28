/**
 * Credentials stored through `/credentials` reach the provider where its auth
 * description says: basic auth, query parameters, several headers, and host
 * parameters, alongside the provider's default headers.
 */

import { existsSync, readFileSync } from "node:fs";
import { toolCallPath, type ProviderDefinition, type ProviderManifest, type ToolErrorResponse } from "@utdk/protocol";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createProviderModule, type ProviderTransport, type ToolRuntimeMetadata } from "../../utdk/client.js";
import { defaultCatalog } from "../src/catalog/default.js";
import { getCredentialCipher } from "../src/credentials/cipher.js";
import { getRegistryProviders } from "../src/executor/index.js";
import { createRegistryServer } from "../src/server.js";
import { DEFAULT_TENANT_ID } from "../src/tenancy/index.js";
import type { RegistryServer } from "../src/config/types.js";
import type { CredentialPayload } from "../src/credentials/types.js";

type Sent = { url: URL; headers: Headers };

let server: RegistryServer;
let sent: Sent[];
let link: string | undefined;

beforeEach(async () => {
  sent = [];
  link = undefined;
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    sent.push({ url: new URL(url), headers: new Headers(init.headers) });
    return Response.json({}, link ? { headers: { link } } : {});
  });
  server = await createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: { mode: "none" },
    tenancy: { mode: "single" },
    catalog: defaultCatalog(),
  });
});

afterEach(async () => {
  vi.unstubAllGlobals();
  await server.close();
});

const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

async function store(provider: string, payload: unknown): Promise<Response> {
  return server.router.request("/credentials", json({ provider, payload }));
}

async function connect(provider: string, payload: CredentialPayload): Promise<string> {
  const res = await store(provider, payload);
  expect(res.status, await res.clone().text()).toBe(201);
  return ((await res.json()) as { credential: { id: string } }).credential.id;
}

const call = (provider: string, operation = "list", body: Record<string, unknown> = {}) =>
  server.router.request(toolCallPath(provider, operation), json({ args: {}, ...body }));

async function ok(provider: string, operation = "list", body: Record<string, unknown> = {}): Promise<Sent> {
  const res = await call(provider, operation, body);
  expect(res.status, await res.clone().text()).toBe(200);
  return sent.at(-1)!;
}

async function refused(provider: string, operation = "list", body: Record<string, unknown> = {}) {
  const res = await call(provider, operation, body);
  const { error } = (await res.json()) as ToolErrorResponse;
  expect(error.code).toBe("invalid_argument");
  expect(sent).toHaveLength(0);
  return error.message;
}

/** Replaces a catalogue provider with a one-operation fixture. */
function fixture(transport: ProviderTransport, meta: Partial<ToolRuntimeMetadata> = {}): string {
  const name = "petstore";
  const manifest: ProviderManifest = {
    protocolVersion: 1,
    namespace: name,
    title: "Fixture",
    ...(transport.baseUrl ? { baseUrl: transport.baseUrl } : {}),
    ...(transport.auth ? { auth: transport.auth } : {}),
    tools: [{ namespace: name, operation: "list", summary: "List", effect: "observation", inputSchema: { type: "object" } }],
  };
  const op: ToolRuntimeMetadata = {
    accessPath: ["list"],
    bodyKind: "none",
    bodyPropertyKeys: [],
    headerParameterKeys: [],
    method: "GET",
    routeTemplate: "/items",
    pathConflictKeys: [],
    pathParameterKeys: [],
    queryConflictKeys: [],
    queryParameterKeys: ["page"],
    ...meta,
  };
  const definition = createProviderModule({
    name,
    transport,
    toolMetadata: { list: op },
    legacyClient: {},
    loadManifest: async () => manifest,
  });
  server.executor.setModuleForTesting(`@utdk/clients/${name}`, { default: definition });
  return name;
}

const fields = (values: Record<string, string>, hostParams?: Record<string, string>): CredentialPayload => ({
  type: "fields",
  fields: values,
  ...(hostParams ? { hostParams } : {}),
});

const basic = (user: string, pass: string) => `Basic ${Buffer.from(`${user}:${pass}`).toString("base64")}`;

const basicAuth = {
  kind: "basic" as const,
  fields: [
    { id: "username", label: "Username", in: "header" as const, name: "Authorization", prefix: "Basic " },
    { id: "password", label: "Password", in: "header" as const, name: "Authorization", prefix: "Basic " },
  ],
};

const tenantTransport: ProviderTransport = {
  baseUrl: "https://{subdomain}.{region}.fixture.test",
  hostDefaults: { subdomain: "example", region: "us" },
  auth: { ...basicAuth, hostParams: ["subdomain", "region"], requiredHostParams: ["subdomain"] },
};

describe("credential injection", () => {
  it("sends basic auth", async () => {
    const provider = fixture({ baseUrl: "https://api.fixture.test", auth: basicAuth });
    const id = await connect(provider, fields({ username: "acme", password: "s3cret" }));
    expect((await server.stores.credentials.get(DEFAULT_TENANT_ID, id))?.level).toBe("workspace-token");
    const request = await ok(provider);
    expect(request.headers.get("authorization")).toBe(basic("acme", "s3cret"));
  });

  it("sends query parameters without leaking them through pagination", async () => {
    const provider = fixture(
      {
        baseUrl: "https://api.fixture.test",
        auth: { kind: "api_key", fields: [{ id: "apiKey", label: "Key", in: "query", name: "api_key" }] },
      },
      { queryParameterKeys: ["page", "api_key"] },
    );
    await connect(provider, fields({ apiKey: "k 1" }));
    link = '<https://api.fixture.test/items?page=2&api_key=k%201>; rel="next"';
    const res = await call(provider, "list", { args: { api_key: "caller" } });
    const body = (await res.json()) as { meta: { pagination: unknown } };
    expect(sent[0]!.url.searchParams.getAll("api_key")).toEqual(["k 1"]);
    expect(body.meta.pagination).toEqual({ next: { page: "2" } });
  });

  it("sends several headers with the provider's default headers", async () => {
    const provider = fixture(
      {
        baseUrl: "https://api.fixture.test",
        auth: {
          kind: "fields",
          fields: [
            { id: "clientId", label: "Client", in: "header", name: "X-Client" },
            { id: "secret", label: "Secret", in: "header", name: "X-Secret", prefix: "Key " },
            { id: "tenant", label: "Tenant", in: "query", name: "tenant", optional: true },
          ],
          defaultHeaders: { "X-Version": "2024-01" },
        },
      },
      { headerParameterKeys: ["X-Secret", "X-Version"] },
    );
    await connect(provider, fields({ clientId: "cid", secret: "sec" }));
    const request = await ok(provider, "list", { args: { "X-Secret": "override" } });
    expect(request.headers.get("x-client")).toBe("cid");
    expect(request.headers.get("x-secret")).toBe("Key sec");
    expect(request.headers.get("x-version")).toBe("2024-01");
    expect(request.url.search).toBe("");
    const overridden = await ok(provider, "list", { args: { "X-Version": "2025-01" } });
    expect(overridden.headers.get("x-version")).toBe("2025-01");
  });

  it("fills host parameters from the credential or the profile", async () => {
    const provider = fixture(tenantTransport);
    const id = await connect(provider, fields({ username: "u", password: "p" }));
    expect(await refused(provider)).toContain("subdomain");

    const profile = await server.stores.profiles.getByName(DEFAULT_TENANT_ID, "provider", provider, "default");
    const patch = await server.router.request(`/profiles/${profile!.id}`, {
      ...json({ options: { hostParams: { subdomain: "fromprofile", region: "eu" } } }),
      method: "PATCH",
    });
    expect(patch.status, await patch.clone().text()).toBe(200);
    const fromProfile = await ok(provider);
    expect(fromProfile.url.href).toBe("https://fromprofile.eu.fixture.test/items");

    await server.resolveDeps.credentials.updatePayload(DEFAULT_TENANT_ID, id, fields({ username: "u", password: "p" }, { subdomain: "acme" }));
    expect((await ok(provider)).url.href).toBe("https://acme.eu.fixture.test/items");
  });

  it("keeps host parameters on OAuth credentials", async () => {
    const provider = fixture({
      ...tenantTransport,
      auth: {
        kind: "oauth2",
        fields: [{ id: "token", label: "Token", in: "header", name: "Authorization", prefix: "Bearer " }],
        hostParams: ["subdomain", "region"],
        requiredHostParams: ["subdomain"],
      },
    });
    await connect(provider, {
      type: "oauth2_authcode",
      clientId: "c",
      clientSecret: "s",
      tokenUrl: "https://issuer.test/token",
      code: "",
      redirectUri: "https://app.test/cb",
      accessToken: "live",
      hostParams: { subdomain: "org" },
    });
    const request = await ok(provider);
    expect(request.url.host).toBe("org.us.fixture.test");
    expect(request.headers.get("authorization")).toBe("Bearer live");
  });

  it("rejects missing, unknown, and malformed values", async () => {
    const provider = fixture(tenantTransport);
    expect((await store(provider, { type: "fields", fields: {} })).status).toBe(400);
    expect((await store(provider, { type: "fields", fields: { username: 1 } })).status).toBe(400);
    expect((await store(provider, { type: "bearer_token", token: "t", hostParams: { subdomain: "" } })).status).toBe(400);

    expect(await refused(provider, "list", { credential: fields({ username: "u" }, { subdomain: "a" }) })).toContain("password");
    expect(await refused(provider, "list", { credential: fields({ user: "u" }) })).toContain('no credential field "user"');
    const escape = await refused(provider, "list", {
      credential: fields({ username: "u", password: "hunter2" }, { subdomain: "evil.test/x" }),
    });
    expect(escape).toContain("hostParams.subdomain");
    expect(escape).not.toContain("hunter2");
  });

  it("accepts a one-off fields credential", async () => {
    const provider = fixture(tenantTransport);
    const request = await ok(provider, "list", {
      credential: fields({ username: "u", password: "p", subdomain: "once" }),
    });
    expect(request.url.host).toBe("once.us.fixture.test");
  });

  it("reads credentials stored before multi-field support", async () => {
    const provider = fixture({
      baseUrl: "https://api.fixture.test",
      auth: { kind: "api_key", fields: [{ id: "key", label: "Key", in: "header", name: "X-Fixture-Key" }] },
    });
    const { credential } = await server.stores.provisionCredential(DEFAULT_TENANT_ID, {
      provider,
      type: "api_key",
      payload: await getCredentialCipher().encrypt(JSON.stringify({ type: "api_key", value: "old", headerName: "X-Old" })),
      createdBy: "local",
    });
    expect((await ok(provider)).headers.get("x-old")).toBe("old");

    await server.resolveDeps.credentials.updatePayload(DEFAULT_TENANT_ID, credential.id, { type: "api_key", value: "old" });
    expect((await ok(provider)).headers.get("x-fixture-key")).toBe("old");

    await server.resolveDeps.credentials.updatePayload(DEFAULT_TENANT_ID, credential.id, { type: "bearer_token", token: "t" });
    expect((await ok(provider)).headers.get("authorization")).toBe("Bearer t");
  });
});

async function firstTool(provider: string): Promise<{ operation: string; args: Record<string, string> }> {
  const { toolMetadata } = (await import(`../../utdk/${provider}/metadata.ts`)) as {
    toolMetadata: Record<string, ToolRuntimeMetadata>;
  };
  const meta = Object.values(toolMetadata).find((m) => m.method === "GET" && m.pathParameterKeys.length === 0)
    ?? Object.values(toolMetadata)[0]!;
  const args = Object.fromEntries(
    meta.pathParameterKeys.map((key) => [meta.argumentNames?.[`path:${key}`] ?? key, "x"]),
  );
  return { operation: meta.accessPath.join("."), args };
}

async function callCatalog(provider: string, payload: CredentialPayload): Promise<Sent> {
  await connect(provider, payload);
  const { operation, args } = await firstTool(provider);
  return ok(provider, operation, { args });
}

describe("catalog providers", () => {
  it("places twilio basic auth", async () => {
    const request = await callCatalog("twilio", fields({ username: "AC1", password: "pw" }));
    expect(request.headers.get("authorization")).toBe(basic("AC1", "pw"));
  });

  it("places the pipedrive query token", async () => {
    const request = await callCatalog("pipedrive", fields({ apiToken: "pd" }));
    expect(request.url.searchParams.get("api_token")).toBe("pd");
  });

  it("places both plaid headers", async () => {
    const request = await callCatalog("plaid", fields({ clientId: "c", secret: "s" }));
    expect(request.headers.get("plaid-client-id")).toBe("c");
    expect(request.headers.get("plaid-secret")).toBe("s");
  });

  it("places datadog keys on the chosen site", async () => {
    const request = await callCatalog("datadog", fields({ ddApiKey: "a", ddApplicationKey: "b" }, { site: "datadoghq.eu" }));
    expect(request.url.host).toBe("api.datadoghq.eu");
    expect(request.headers.get("dd-application-key")).toBe("b");
    expect(request.headers.has("authorization")).toBe(false);
  });

  it("places jira credentials on the tenant site", async () => {
    const request = await callCatalog("jira", fields({ username: "e", password: "t", site: "acme" }));
    expect(request.url.host).toBe("acme.atlassian.net");
    expect(request.headers.get("authorization")).toBe(basic("e", "t"));
  });

  it("treats the telegram bot token as a path credential on a fixed host", async () => {
    const { default: definition } = await server.executor.getModule("telegram");
    const auth = (definition as ProviderDefinition).auth!;
    expect(auth.fields).toEqual([{ id: "token", label: "Bot token", in: "path", name: "token" }]);
    expect(auth.hostParams).toBeUndefined();
    expect(auth.requiredHostParams).toBeUndefined();

    const { operation, args } = await firstTool("telegram");
    const asHost = await refused("telegram", operation, {
      args,
      credential: { type: "bearer_token", token: "123:abc", hostParams: { token: "other" } },
    });
    expect(asHost).toContain("not a host parameter");

    const request = await callCatalog("telegram", fields({ token: "123:abc" }));
    expect(request.url.host).toBe("api.telegram.org");
    expect(request.url.pathname.startsWith("/bot123:abc/")).toBe(true);
    expect(request.headers.has("token")).toBe(false);
    const legacy = await ok("telegram", operation, { args, credential: { type: "bearer_token", token: "456:def" } });
    expect(legacy.url.pathname.startsWith("/bot456:def/")).toBe(true);
    expect(legacy.headers.has("authorization")).toBe(false);
  });

  it("only requires host parameters that select a host", async () => {
    const required: string[] = [];
    for (const provider of getRegistryProviders()) {
      const file = new URL(`../../utdk/${provider}/manifest.json`, import.meta.url);
      if (!existsSync(file)) continue;
      const manifest = JSON.parse(readFileSync(file, "utf8")) as ProviderManifest;
      const host = manifest.baseUrl?.match(/^[a-z]+:\/\/([^/]*)/iu)?.[1] ?? "";
      for (const param of manifest.auth?.requiredHostParams ?? []) {
        expect(host, `${provider}.${param}`).toContain(`{${param}}`);
        required.push(`${provider}.${param}`);
      }
    }
    expect(required.sort()).toEqual(["jira.site", "salesforce.instance", "zendesk.subdomain"]);
  });

  it("sends notion's default version header", async () => {
    const request = await callCatalog("notion", { type: "bearer_token", token: "n" });
    expect(request.headers.get("notion-version")).toBe("2022-06-28");
    expect(request.headers.get("authorization")).toBe("Bearer n");
  });

  it("places an unnamed elevenlabs api key in its declared header", async () => {
    const request = await callCatalog("elevenlabs", { type: "api_key", value: "el" });
    expect(request.headers.get("xi-api-key")).toBe("el");
  });
});
