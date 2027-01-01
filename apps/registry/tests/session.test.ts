import { afterEach, describe, expect, it, vi } from "vitest";
import { renderSiteDoc, selectDocBlocks, SITE_DOCS } from "@/lib/docs";
import { isInviteOnly, offersSignIn, resolveSessionMode, type SessionMode } from "@/lib/session";
import { clearSession, loadSession, saveSession } from "@/lib/session/client";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

function memoryStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  };
}

describe("session mode", () => {
  it("comes only from PUBLIC_SESSION_MODE", () => {
    vi.stubEnv("PUBLIC_SESSION_MODE", "");
    expect(resolveSessionMode()).toBe("standalone");
    expect(offersSignIn()).toBe(true);
    vi.stubEnv("PUBLIC_SESSION_MODE", "catalog");
    expect(resolveSessionMode()).toBe("catalog");
    expect(offersSignIn()).toBe(false);
    vi.stubEnv("PUBLIC_SESSION_MODE", "hosted");
    expect(() => resolveSessionMode()).toThrow(/Unknown PUBLIC_SESSION_MODE/u);
  });

  it("is invite-only only in host builds that say so", () => {
    vi.stubEnv("PUBLIC_HOST_INVITE_ONLY", "1");
    vi.stubEnv("PUBLIC_SESSION_MODE", "standalone");
    expect(isInviteOnly()).toBe(false);
    vi.stubEnv("PUBLIC_SESSION_MODE", "host");
    vi.stubEnv("PUBLIC_HOST_URL", "https://host.example.com");
    expect(isInviteOnly()).toBe(true);
    vi.stubEnv("PUBLIC_HOST_INVITE_ONLY", "");
    expect(isInviteOnly()).toBe(false);
  });

  it("ignores a stored session and makes no requests in catalog mode", async () => {
    vi.stubGlobal("sessionStorage", memoryStorage());
    saveSession("stale", "ws_old");
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    vi.stubEnv("PUBLIC_SESSION_MODE", "catalog");
    vi.resetModules();
    const { useCatalogSession } = await import("@/lib/session/use-session");
    const session = useCatalogSession();
    await session.signIn();
    session.retry();
    session.signOut();
    expect(session.state).toEqual({ status: "unavailable" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("stores the standalone session under its existing keys", () => {
    const storage = memoryStorage();
    vi.stubGlobal("sessionStorage", storage);
    expect(loadSession()).toBeNull();
    saveSession("t", "w");
    expect(storage.getItem("utdk_gateway_token")).toBe("t");
    expect(storage.getItem("utdk_gateway_workspace")).toBe("w");
    expect(loadSession()).toEqual({ token: "t", tenantId: "w" });
    clearSession();
    expect(loadSession()).toBeNull();
  });
});

describe("site docs", () => {
  it("keeps only the blocks for the site's mode", () => {
    const source = "a\n<!-- account -->\nb\n<!-- end -->\n<!-- catalog -->\nc\n<!-- end -->\nd\n";
    expect(selectDocBlocks(source, "standalone")).toBe("a\nb\nd\n");
    expect(selectDocBlocks(source, "catalog")).toBe("a\nc\nd\n");
  });

  it("mentions invites only in invite-only host builds", () => {
    expect(renderSiteDoc("getting-started", "host", true).html).toContain("invite-only");
    expect(renderSiteDoc("getting-started", "host", true).html).not.toContain("<!--");
    expect(renderSiteDoc("getting-started", "host", false).html).not.toContain("invite-only");
    expect(renderSiteDoc("getting-started", "catalog", true).html).not.toContain("invite-only");
  });

  it("links to the account page only when the site offers it", () => {
    const render = (mode: SessionMode) =>
      SITE_DOCS.map((doc) => renderSiteDoc(doc.slug, mode).html).join("\n");
    expect(render("standalone")).toContain('href="/account/"');
    const host = render("host");
    expect(host).toContain('href="/account/"');
    expect(host).not.toContain("<!--");
    expect(host).not.toContain("?tab=");
    const catalog = render("catalog");
    expect(catalog).not.toContain("/account/");
    expect(catalog).not.toContain("<!--");
    expect(catalog).not.toContain("/api/mcp");
  });
});
