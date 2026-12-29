/**
 * Catalog host for registry-ui CredentialManager.
 */

import {
  CredentialManager,
  type CatalogProviderSummary,
} from "@aprovan/registry-ui";
import * as React from "react";
import { SessionGate } from "@/components/account/SessionGate";
import { fetchCatalogProviders } from "@/lib/catalog";
import { resolveSessionMode } from "@/lib/session";
import { withBasePath } from "@/lib/site";

const loadCatalogProviders = (): Promise<CatalogProviderSummary[]> =>
  fetchCatalogProviders();

const PRODUCT_CREDENTIALS_URL = "https://aprovan.com/chat/?native=credentials";

/**
 * registry-ui 0.6 stores `initialProvider` without showing it in the picker
 * or prefilling its auth details, so choose that entry in the picker once.
 */
function usePreselectProvider(
  host: React.RefObject<HTMLDivElement | null>,
  provider: string | undefined
) {
  React.useEffect(() => {
    const root = host.current;
    if (!root || !provider) return;
    let done = false;
    let frame = 0;
    void fetchCatalogProviders().then(
      (providers) => {
        const entry = providers.find((candidate) => candidate.id === provider);
        if (!entry) return;
        const attempt = (left: number) => {
          if (done || left <= 0) return;
          const option = [
            ...root.querySelectorAll<HTMLButtonElement>('[role="listbox"] button'),
          ].find((button) => button.lastElementChild?.textContent === entry.id);
          const input = root.querySelector<HTMLInputElement>(
            'form input[placeholder^="Search providers"]'
          );
          if (option) {
            done = true;
            option.click();
            return;
          }
          if (input && input.value !== entry.id) {
            const setter = Object.getOwnPropertyDescriptor(
              HTMLInputElement.prototype,
              "value"
            )?.set;
            setter?.call(input, entry.id);
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
          frame = requestAnimationFrame(() => attempt(left - 1));
        };
        frame = requestAnimationFrame(() => attempt(60));
      },
      () => undefined
    );
    return () => {
      done = true;
      cancelAnimationFrame(frame);
    };
  }, [host, provider]);
}

export function CredentialsHost() {
  // Static pages have no query string at build time, so read it here.
  const [initialProvider] = React.useState(
    () => new URLSearchParams(window.location.search).get("provider") ?? undefined
  );
  const oauthRedirectPath = React.useMemo(() => withBasePath("/account/oauth-callback"), []);
  const hosted = resolveSessionMode() === "hosted";

  return (
    <SessionGate caption="manage your provider credentials">
      {(client) => (
        <Connected provider={initialProvider}>
          {hosted ? (
            <p className="text-sm text-muted-foreground">
              Prefer the workspace app?{" "}
              <a
                className="font-medium underline underline-offset-2 hover:text-foreground"
                href={PRODUCT_CREDENTIALS_URL}
              >
                Open in workspace app
              </a>
            </p>
          ) : null}
          <CredentialManager
            client={client}
            initialProvider={initialProvider}
            loadCatalogProviders={loadCatalogProviders}
            oauthRedirectPath={oauthRedirectPath}
          />
        </Connected>
      )}
    </SessionGate>
  );
}

function Connected({
  provider,
  children,
}: {
  provider: string | undefined;
  children: React.ReactNode;
}) {
  const host = React.useRef<HTMLDivElement>(null);
  usePreselectProvider(host, provider);
  return (
    <div className="flex flex-col gap-3" ref={host}>
      {children}
    </div>
  );
}
