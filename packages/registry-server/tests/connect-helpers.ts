import { createRegistryServer } from "../src/server.js";
import { adminCtx, ctx, TEST_CATALOG } from "./helpers.js";
import type { RegistryServer, RegistryServerOptions } from "../src/config/types.js";
import type { OutboundFetch } from "../src/net/outbound.js";

export const admin = adminCtx({ principal: "admin" });
export const member = ctx({ groupIds: ["agents"] });
export const agents = { kind: "group" as const, id: "agents" };
export const redirectUri = "https://app.example.com/connect/callback";

export function startServer(fetch: OutboundFetch | undefined, overrides: Partial<RegistryServerOptions> = {}) {
  return createRegistryServer({
    storage: { driver: "sqlite", url: "file::memory:" },
    auth: {
      mode: "api-key",
      init: async () => undefined,
      authenticate: async (req) => ({ sub: req.header("authorization") ?? "", claims: {} }),
    },
    tenancy: {
      mode: "external",
      resolve: async ({ sub }) => ({
        tenantId: sub === "other" ? "t2" : "t1",
        role: sub === "member" ? "member" : "admin",
        groupIds: sub === "member" ? ["agents"] : [],
      }),
    },
    catalog: TEST_CATALOG,
    ...(fetch ? { outbound: { fetch } } : {}),
    ...overrides,
  });
}

export async function http(server: RegistryServer, who: string, method: string, path: string, body?: unknown) {
  const res = await server.router.request(path, {
    method,
    headers: { authorization: who, "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: res.status, body: (await res.json()) as any };
}

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });

export const failure = (promise: Promise<unknown>): Promise<any> =>
  promise.then(
    () => {
      throw new Error("expected a failure");
    },
    (err) => err,
  );
