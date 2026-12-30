import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { OpenAPIV3 } from "openapi-types";
import type { ProviderAuth, ProviderManifest } from "@utdk/protocol";
import { compileOAuth } from "./oauth.js";
import { applyProviderOpenApiOptions } from "./openapi.js";
import { DEFAULT_OUTPUT_ROOT, loadRegistryProviders } from "./provider.js";
import { loadProviderConfig } from "./provider-config.js";
import { normalizeOpenApiDocument } from "./spec.js";

const bearer: ProviderAuth = { kind: "oauth2", fields: [] };
const spec = (flow: Record<string, unknown>) =>
  ({
    components: { securitySchemes: { o: { type: "oauth2", flows: { authorizationCode: { scopes: {}, ...flow } } } } },
  }) as unknown as OpenAPIV3.Document;
const read = (file: string) => JSON.parse(readFileSync(file, "utf8"));

describe("compileOAuth", () => {
  const flow = { authorizationUrl: "https://id.acme.dev/a", tokenUrl: "https://id.acme.dev/t", scopes: { x: "", y: "" } };

  it("reads the spec and lets registry data and config override it", () => {
    expect(compileOAuth(spec(flow), { name: "acme" }, bearer, undefined, undefined)).toEqual({
      authorizationUrl: flow.authorizationUrl,
      tokenUrl: flow.tokenUrl,
      scopes: ["x", "y"],
    });
    const provider = { name: "acme", options: { auth: [{ auth_type: "oauth2", token_url: "https://id.acme.dev/t2", scope: "x y" }] } };
    expect(compileOAuth(spec(flow), provider, bearer, undefined, { readScopes: ["x"] })).toMatchObject({
      tokenUrl: "https://id.acme.dev/t2",
      defaultScopes: ["x", "y"],
      readScopes: ["x"],
    });
    expect(compileOAuth(spec(flow), provider, bearer, undefined, false)).toBeUndefined();
  });

  it("resolves relative endpoints and skips unusable ones", () => {
    const relative = spec({ authorizationUrl: "/a", tokenUrl: "/t" });
    const auth = { ...bearer, hostParams: ["team"] };
    expect(compileOAuth(relative, { name: "acme" }, auth, "https://{team}.acme.dev/v1", undefined)?.tokenUrl).toBe(
      "https://{team}.acme.dev/t"
    );
    expect(compileOAuth(spec({ ...flow, tokenUrl: "http://id.acme.dev/t" }), { name: "a" }, bearer, undefined, undefined)).toBeUndefined();
    expect(compileOAuth(spec(flow), { name: "a" }, { kind: "basic", fields: [] }, undefined, undefined)).toBeUndefined();
    expect(() => compileOAuth(spec({}), { name: "a" }, bearer, undefined, {})).toThrow(/oauth needs/u);
  });

  it("asks Google for offline access", () => {
    const google = spec({ authorizationUrl: "https://accounts.google.com/o/oauth2/auth", tokenUrl: "https://accounts.google.com/o/oauth2/token" });
    expect(compileOAuth(google, { name: "google/x" }, bearer, undefined, undefined)).toMatchObject({
      tokenUrl: "https://oauth2.googleapis.com/token",
      authorizationParams: { access_type: "offline" },
    });
  });

  it("matches the shipped manifests", async () => {
    const providers = await loadRegistryProviders();
    const names = Object.keys(read(path.join(DEFAULT_OUTPUT_ROOT, "registry.json")).providers);
    let count = 0;
    for (const name of names) {
      const dir = path.join(DEFAULT_OUTPUT_ROOT, name);
      if (!existsSync(path.join(dir, "manifest.json")) || !existsSync(path.join(dir, "openapi.json"))) continue;
      const manifest = read(path.join(dir, "manifest.json")) as ProviderManifest;
      const config = await loadProviderConfig(name);
      if (!manifest.oauth && !config.oauth) continue;
      const provider = providers.find((p) => p.name === name) ?? { name, url: "" };
      const document = normalizeOpenApiDocument(applyProviderOpenApiOptions(read(path.join(dir, "openapi.json")), provider));
      const oauth = compileOAuth(document, provider, manifest.auth!, manifest.baseUrl, config.oauth);
      expect(manifest.oauth, name).toEqual(oauth);
      for (const scope of [...(oauth?.defaultScopes ?? []), ...(oauth?.readScopes ?? [])]) {
        if (oauth!.scopes.length) expect(oauth!.scopes, name).toContain(scope);
      }
      if (oauth) count++;
    }
    expect(count).toBeGreaterThan(20);
  }, 60_000);
});
