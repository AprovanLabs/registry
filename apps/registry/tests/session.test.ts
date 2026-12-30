import { afterEach, describe, expect, it, vi } from "vitest";
import { renderSiteDoc, selectDocBlocks, SITE_DOCS } from "@/lib/docs";
import { offersSignIn, resolveSessionMode } from "@/lib/session";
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
    expect(selectDocBlocks(source, true)).toBe("a\nb\nd\n");
    expect(selectDocBlocks(source, false)).toBe("a\nc\nd\n");
  });

  it("links to the account page only when the site offers it", () => {
    const render = (signIn: boolean) =>
      SITE_DOCS.map((doc) => renderSiteDoc(doc.slug, signIn).html).join("\n");
    expect(render(true)).toContain('href="/account/"');
    const catalog = render(false);
    expect(catalog).not.toContain("/account/");
    expect(catalog).not.toContain("<!--");
    expect(catalog).not.toContain("/api/mcp");
  });
});
