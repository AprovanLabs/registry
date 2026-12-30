import { createHash } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { optionsFromEnv } from "../src/config/env.js";
import type { RegistryServer } from "../src/config/types.js";
import type { OAuth2AuthCodePayload } from "../src/credentials/types.js";
import type { OutboundRequest } from "../src/net/outbound.js";
import { admin, agents, failure, http, json, member, redirectUri, startServer } from "./connect-helpers.js";
import { adminCtx, fakeProviderModule } from "./helpers.js";

let server: RegistryServer;
let sent: Array<{ url: string; form: URLSearchParams; init: OutboundRequest }>;
let answer: (form: URLSearchParams) => Response;
let fake: ReturnType<typeof fakeProviderModule>;
const app = { clientId: "cid", clientSecret: "csecret" };

beforeEach(async () => {
  sent = [];
  answer = () => json({ access_token: "at-1", refresh_token: "rt-1", expires_in: 3600 });
  server = await startServer(
    async (url, init = {}) => {
      const form = new URLSearchParams(init.body);
      sent.push({ url, form, init });
      return answer(form);
    },
    { oauth: { redirectUri, clients: { google: app, github: app, slack: app, notion: app, salesforce: app, zendesk: app } } },
  );
  fake = fakeProviderModule("createGithubClient");
  server.executor.setModuleForTesting("@utdk/clients/github", fake.mod);
});
afterEach(async () => {
  vi.useRealTimers();
  await server.close();
});

const stored = async (id: string) => (await server.resolveDeps.credentials.getPayload("t1", id)) as OAuth2AuthCodePayload;
const connect = async (provider = "github") => {
  const { state } = await server.oauth.start(admin, { provider });
  return server.oauth.finish(admin, { state, code: "code-1" });
};
const expire = async (id: string) =>
  server.resolveDeps.credentials.updatePayload("t1", id, { ...(await stored(id)), expiresAt: Date.now() - 1 });

describe("OAuth connect", () => {
  it("lists providers from their manifests", async () => {
    const all = await server.oauth.providers();
    const gmail = all.find((p) => p.provider === "google/gmail");
    expect(gmail).toMatchObject({ configured: true, readScopes: ["https://www.googleapis.com/auth/gmail.readonly"] });
    expect(all.find((p) => p.provider === "linear")?.configured).toBe(false);
    expect(all.find((p) => p.provider === "zendesk")?.hostParams).toEqual(["subdomain"]);
    expect(all.find((p) => p.provider === "salesforce")?.hostParams).toEqual([]);
    expect(JSON.stringify(all)).not.toContain("csecret");
  });

  it("runs the flow with PKCE and stores a shared credential", async () => {
    const started = await server.oauth.start(admin, {
      provider: "google/gmail",
      access: "read",
      label: "Mail",
      binding: "session-1",
      context: { access: "read" },
    });
    const q = new URL(started.authorizationUrl).searchParams;
    expect(q.get("client_id")).toBe("cid");
    expect(q.get("redirect_uri")).toBe(redirectUri);
    expect(q.get("state")).toBe(started.state);
    expect(q.get("scope")).toBe("https://www.googleapis.com/auth/gmail.readonly");
    expect(q.get("access_type")).toBe("offline");
    expect(q.get("code_challenge_method")).toBe("S256");

    const done = await server.oauth.finish(admin, { state: started.state, code: "code-1", binding: "session-1" });
    const { url, form } = sent[0]!;
    expect(url).toBe("https://oauth2.googleapis.com/token");
    expect(form.get("code")).toBe("code-1");
    expect(form.get("client_secret")).toBe("csecret");
    expect(createHash("sha256").update(form.get("code_verifier")!).digest("base64url")).toBe(q.get("code_challenge"));

    expect(done.context).toEqual({ access: "read" });
    expect(done.credential).toMatchObject({ provider: "google/gmail", level: "workspace-oauth", label: "Mail" });
    expect(done.profile?.credentialId).toBe(done.credential.id);
    const payload = await stored(done.credential.id);
    expect(payload).toMatchObject({ accessToken: "at-1", refreshToken: "rt-1", clientOrigin: "host", code: "" });
    expect(JSON.stringify(payload)).not.toContain("csecret");
    expect(payload.codeVerifier).toBeUndefined();
  });

  it("accepts a state once, from the same caller, before it expires", async () => {
    const { state } = await server.oauth.start(admin, { provider: "github" });
    await connect();
    await server.oauth.finish(admin, { state, code: "c" });
    expect((await failure(server.oauth.finish(admin, { state, code: "c" }))).status).toBe(400);

    for (const [who, binding] of [
      [adminCtx({ principal: "someone" }), "b"],
      [adminCtx({ principal: "admin", tenantId: "t2" }), "b"],
      [admin, "wrong"],
      [admin, undefined],
    ] as const) {
      const s = await server.oauth.start(admin, { provider: "github", binding: "b" });
      await failure(server.oauth.finish(who, { state: s.state, code: "c", ...(binding ? { binding } : {}) }));
      await failure(server.oauth.finish(admin, { state: s.state, code: "c", binding: "b" }));
    }

    const late = await server.oauth.start(admin, { provider: "github" });
    vi.useFakeTimers({ now: Date.now() + 11 * 60_000, toFake: ["Date"] });
    await failure(server.oauth.finish(admin, { state: late.state, code: "c" }));
    expect(sent).toHaveLength(2);
  });

  it("is for admins and reports refusals", async () => {
    expect((await http(server, "member", "POST", "/oauth/start", { provider: "github" })).status).toBe(403);
    expect((await failure(server.oauth.start(member, { provider: "github" }))).status).toBe(403);
    const { body } = await http(server, "admin", "POST", "/oauth/start", { provider: "github" });
    const denied = await http(server, "admin", "POST", "/oauth/finish", { state: body.state, error: "access_denied" });
    expect(denied.status).toBe(403);

    answer = () => json({ error: "invalid_grant" }, 400);
    expect((await failure(connect())).status).toBe(502);
    expect(await server.resolveDeps.credentials.list("t1")).toHaveLength(0);
    expect((await failure(server.oauth.start(admin, { provider: "openai" }))).status).toBe(404);
    expect((await failure(server.oauth.start(admin, { provider: "linear" }))).status).toBe(400);
  });

  it("follows provider quirks", async () => {
    const slack = new URL((await server.oauth.start(admin, { provider: "slack" })).authorizationUrl);
    expect(slack.searchParams.get("scope")).toBe("channels:read,chat:write,users:read");
    expect(slack.searchParams.has("code_challenge")).toBe(false);

    await connect("notion");
    expect(JSON.parse(sent[0]!.init!.body!)).toMatchObject({ grant_type: "authorization_code" });
    expect(sent[0]!.init.headers!["Authorization"]).toMatch(/^Basic /u);

    answer = () => json({ access_token: "sf", instance_url: "https://acme.my.salesforce.com" });
    expect((await stored((await connect("salesforce")).credential.id)).hostParams).toEqual({ instance: "acme.my" });
    answer = () => json({ access_token: "sf", instance_url: "https://evil.example" });
    expect((await failure(connect("salesforce"))).status).toBe(502);

    await failure(server.oauth.start(admin, { provider: "zendesk" }));
    await failure(server.oauth.start(admin, { provider: "zendesk", hostParams: { subdomain: "evil.com/x" } }));
    await failure(server.oauth.start(admin, { provider: "zendesk", hostParams: { subdomain: "a.b" } }));
    const z = await server.oauth.start(admin, { provider: "zendesk", hostParams: { subdomain: "acme" } });
    expect(new URL(z.authorizationUrl).host).toBe("acme.zendesk.com");
  });

  it("uses a caller's own app and reconnects in place", async () => {
    const s = await server.oauth.start(admin, { provider: "linear", client: { clientId: "mine", clientSecret: "mysecret" } });
    const { credential } = await server.oauth.finish(admin, { state: s.state, code: "c" });
    expect(await stored(credential.id)).toMatchObject({ clientOrigin: "tenant", clientSecret: "mysecret" });

    answer = () => json({ access_token: "at-2" });
    const again = await server.oauth.start(admin, { credentialId: credential.id });
    expect(new URL(again.authorizationUrl).searchParams.get("client_id")).toBe("mine");
    const done = await server.oauth.finish(admin, { state: again.state, code: "c" });
    expect(done.credential.id).toBe(credential.id);
    expect((await stored(credential.id)).accessToken).toBe("at-2");
  });

  it("never sends a configured secret elsewhere", async () => {
    const forged = { type: "oauth2_authcode", clientOrigin: "host", clientId: "cid", tokenUrl: "https://evil.example/t", code: "c", redirectUri };
    expect((await http(server, "admin", "POST", "/credentials", { provider: "github", payload: forged })).status).toBe(400);
    const { credential } = await connect();
    await server.resolveDeps.credentials.updatePayload("t1", credential.id, {
      ...(await stored(credential.id)),
      tokenUrl: "https://evil.example/t",
      expiresAt: 0,
    });
    await failure(server.dispatch(admin, "github", "repos.get", {}));
    expect(sent).toHaveLength(1);
  });

  it("reads apps from the environment", () => {
    const { options } = optionsFromEnv({
      REGISTRY_OAUTH_REDIRECT_URI: redirectUri,
      REGISTRY_OAUTH_GOOGLE_CLIENT_ID: "g",
      REGISTRY_OAUTH_GOOGLE_CLIENT_SECRET: "s",
      REGISTRY_OAUTH_GOOGLE_DRIVE_CLIENT_ID: "d",
      REGISTRY_OAUTH_GOOGLE_DRIVE_SCOPES: "a b",
    });
    expect(options.oauth?.clients).toEqual({
      google: { clientId: "g", clientSecret: "s" },
      "google/drive": { clientId: "d", scopes: ["a", "b"] },
    });
  });
});

describe("OAuth refresh", () => {
  it("refreshes once for concurrent calls and lets granted members call", async () => {
    const { credential, profile } = await connect();
    await server.resolveDeps.profileService.grant(admin, profile!.id, agents, "read");
    await expire(credential.id);
    const before = server.resolveDeps.credentials.revision;
    answer = () => json({ access_token: "at-2", refresh_token: "rt-2", expires_in: "3600" });
    await Promise.all([1, 2, 3].map(() => server.dispatch(member, "github", "repos.get", {})));
    expect(sent).toHaveLength(2);
    expect(sent[1]!.form.get("refresh_token")).toBe("rt-1");
    expect(sent[1]!.form.get("client_secret")).toBe("csecret");
    expect(fake.calls.map((c) => c.headers["Authorization"])).toEqual(Array(3).fill("Bearer at-2"));
    expect(await stored(credential.id)).toMatchObject({ refreshToken: "rt-2" });
    expect(server.resolveDeps.credentials.revision).toBeGreaterThan(before);
  });

  it("asks for a new sign-in when the grant is gone", async () => {
    const { credential } = await connect();
    await expire(credential.id);
    answer = () => json({ error: "invalid_grant" }, 400);
    const err = await failure(server.dispatch(admin, "github", "repos.get", {}));
    expect(err.error.code).toBe("not_connected");
  });

  it("renews once after the provider answers 401", async () => {
    const { credential } = await connect();
    const seen: string[] = [];
    server.executor.setModuleForTesting("@utdk/clients/github", {
      createGithubClient: async (o: { headers: Record<string, string> }) => ({
        ping: async () => {
          seen.push(o.headers["Authorization"]!);
          if (seen.length === 1) throw Object.assign(new Error("expired"), { status: 401 });
          return "pong";
        },
      }),
    });
    answer = () => json({ access_token: "at-2" });
    expect(await server.dispatch(admin, "github", "ping", {})).toMatchObject({ data: "pong" });
    expect(seen).toEqual(["Bearer at-1", "Bearer at-2"]);
    expect((await stored(credential.id)).refreshToken).toBe("rt-1");
  });
});
