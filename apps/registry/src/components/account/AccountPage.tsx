import { LogOutIcon, PlusIcon } from "lucide-react";
import * as React from "react";
import {
  ActivitySection,
  ApiKeysSection,
  WorkspaceAccessSection,
} from "@/components/account/AdminSections";
import { CredentialForm } from "@/components/account/CredentialForm";
import { credentialName, ProfilesSection } from "@/components/account/ProfilesSection";
import { SessionGate } from "@/components/account/SessionGate";
import { BrandLogo } from "@/components/BrandLogo";
import { ErrorPanel } from "@/components/ErrorPanel";
import { ConfirmButton, EmptyState, useAction } from "@/components/FormParts";
import {
  createAccountApi,
  safeReturn,
  type CredentialPayload,
  type CredentialRecord,
  type ProfileRecord,
} from "@/lib/account";
import { METHOD_LABELS } from "@/lib/credential-form";
import { toToolError } from "@/lib/errors";
import { fetchConnections, type ConnectionIndex } from "@/lib/flows";
import { HOSTED_MCP_URL } from "@/lib/links";
import { resolveSessionMode } from "@/lib/session";
import type { ReadySession } from "@/lib/session/use-session";
import { accountHref, apiHref, tryHref } from "@/lib/site";
import { cn } from "@/lib/utils";

type Tab = "credentials" | "profiles" | "keys" | "activity" | "access";

const TYPE_LABELS: Record<CredentialPayload["type"], string> = {
  fields: METHOD_LABELS.declared,
  bearer_token: METHOD_LABELS.bearer_token,
  api_key: "API key",
  oauth2_client: METHOD_LABELS.oauth2_client,
  oauth2_authcode: "OAuth",
};

// The product app sits beside the hosted MCP endpoint.
const PRODUCT_APP = `${new URL(HOSTED_MCP_URL).origin}/chat/?native=credentials`;

export function AccountPage() {
  return (
    <SessionGate caption="manage your credentials and profiles">
      {(session, signOut) => <Account key={session.scope.id} session={session} signOut={signOut} />}
    </SessionGate>
  );
}

function Account({ session, signOut }: { session: ReadySession; signOut: () => void }) {
  const mode = resolveSessionMode();
  const api = React.useMemo(() => createAccountApi(session.client, mode), [session.client, mode]);
  const admin = session.identity.role === "admin" || Boolean(session.local);
  const canEditCredentials = mode === "standalone" || admin;

  const tabs: Array<[Tab, string]> = [
    ["credentials", "Credentials"],
    ["profiles", "Profiles"],
    ...(mode === "hosted"
      ? admin
        ? ([["access", "Access"]] as Array<[Tab, string]>)
        : []
      : ([["activity", "Activity"], ...(admin ? [["keys", "API keys"]] : [])] as Array<
          [Tab, string]
        >)),
  ];
  const [params] = React.useState(() => new URLSearchParams(window.location.search));
  const readTab = (): Tab => {
    const wanted = new URLSearchParams(window.location.search).get("tab");
    const mapped = mode === "standalone" && wanted === "access" ? "profiles" : wanted;
    return tabs.find(([id]) => id === mapped)?.[0] ?? "credentials";
  };
  const [tab, setTab] = React.useState<Tab>(readTab);
  const [adding, setAdding] = React.useState<string | null>(params.get("provider"));
  const returnTo = safeReturn(params.get("return"));
  const [saved, setSaved] = React.useState<CredentialRecord | null>(null);

  const [index, setIndex] = React.useState<ConnectionIndex>({ connections: [], interfaces: [] });
  const [indexReady, setIndexReady] = React.useState(false);
  const [data, setData] = React.useState<{
    credentials: CredentialRecord[];
    profiles: ProfileRecord[];
    profilesAvailable: boolean;
  } | null>(null);
  const loading = useAction();
  const action = useAction();

  const reload = React.useCallback(async () => {
    const [credentials, profiles] = await Promise.all([
      api.listCredentials(),
      api.listProfiles().catch((error: unknown) => {
        // Some hosted deployments have no profile storage.
        if ([404, 501].includes(toToolError(error).status)) return null;
        throw error;
      }),
    ]);
    setData({ credentials, profiles: profiles ?? [], profilesAvailable: profiles !== null });
  }, [api]);
  const { run } = loading;
  React.useEffect(() => {
    void run(reload);
    fetchConnections()
      .then(setIndex, () => undefined)
      .finally(() => setIndexReady(true));
  }, [run, reload]);
  React.useEffect(() => {
    const sync = () => setTab(readTab());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  });

  const go = (next: Tab) => {
    setTab(next);
    setAdding(null);
    setSaved(null);
    action.setError(null);
    window.history.pushState(null, "", accountHref(next));
  };
  const close = () => {
    setAdding(null);
    window.history.replaceState(null, "", accountHref());
  };
  const lookup = (id: string) => index.connections.find((c) => c.id === id);
  const savedConnection = saved ? lookup(saved.provider) : undefined;
  const nextHref = !saved
    ? null
    : returnTo && saved.provider === params.get("provider")
      ? returnTo
      : savedConnection?.tryable
        ? tryHref(saved.provider)
        : null;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p className="min-w-0 wrap-anywhere">
          {session.local ? (
            <>
              Connected to a local registry server · tenant{" "}
              <span className="font-medium text-foreground">{session.scope.id}</span>
            </>
          ) : (
            <>
              Signed in as{" "}
              <span className="font-medium text-foreground">{session.identity.principal}</span> ·{" "}
              {session.identity.role} · {session.scope.kind}{" "}
              <span className="font-mono text-xs">{session.scope.id}</span>
            </>
          )}
        </p>
        <div className="flex items-center gap-4">
          {mode === "hosted" ? (
            <a className="text-link" href={PRODUCT_APP}>
              Open in workspace app
            </a>
          ) : null}
          {session.local ? null : (
            <button
              className="inline-flex items-center gap-1.5 hover:text-foreground"
              onClick={signOut}
              type="button"
            >
              <LogOutIcon aria-hidden="true" className="size-4" /> Sign out
            </button>
          )}
        </div>
      </div>

      <nav
        aria-label="Account"
        className="flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_var(--border)]"
      >
        {tabs.map(([id, label]) => (
          <a
            aria-current={tab === id ? "page" : undefined}
            className={cn(
              "border-b-2 px-3 py-2 text-sm whitespace-nowrap",
              tab === id
                ? "border-foreground font-medium"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            href={accountHref(id)}
            key={id}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey) return;
              e.preventDefault();
              go(id);
            }}
          >
            {label}
            {data && (id === "credentials" || (id === "profiles" && data.profilesAvailable)) ? (
              <span className="ml-1.5 text-xs text-muted-foreground">{data[id].length}</span>
            ) : null}
          </a>
        ))}
      </nav>

      {loading.error ? (
        <ErrorPanel error={loading.error}>
          <button
            className="site-btn site-btn-secondary site-btn-sm"
            onClick={() => void run(reload)}
            type="button"
          >
            Try again
          </button>
        </ErrorPanel>
      ) : null}
      {(!data || !indexReady) && !loading.error ? (
        <p className="text-sm text-muted-foreground">Loading your account…</p>
      ) : null}

      {data && indexReady && tab === "credentials" ? (
        <section aria-label="Credentials" className="flex flex-col gap-4">
          {saved ? (
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
              role="status"
            >
              <p>
                <strong>{savedConnection?.name ?? saved.provider}</strong> is connected.
              </p>
              {nextHref ? (
                <a className="site-btn site-btn-primary site-btn-sm" href={nextHref}>
                  Try a call
                </a>
              ) : null}
            </div>
          ) : null}
          {adding !== null && canEditCredentials ? (
            <CredentialForm
              admin={admin}
              api={api}
              index={index}
              initialProvider={adding || null}
              onCancel={close}
              onSaved={(record) => {
                setSaved(record);
                close();
                void run(reload);
              }}
              returnTo={returnTo}
            />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {canEditCredentials
                  ? "Save a credential once and every call to that API can use it."
                  : "Only workspace admins can add or remove credentials."}
              </p>
              {canEditCredentials ? (
                <button
                  className="site-btn site-btn-primary site-btn-sm"
                  onClick={() => {
                    setSaved(null);
                    setAdding("");
                  }}
                  type="button"
                >
                  <PlusIcon aria-hidden="true" className="size-4" /> Add credential
                </button>
              ) : null}
            </div>
          )}
          {action.error ? <ErrorPanel error={action.error} /> : null}
          {!data.credentials.length ? (
            adding === null ? (
              <EmptyState title="No credentials yet">Add one to start calling APIs.</EmptyState>
            ) : null
          ) : (
            <ul aria-label="Saved credentials" className="panel divide-y">
              {data.credentials.map((c) => {
                const connection = lookup(c.provider);
                const name = connection?.name ?? c.provider;
                return (
                  <li className="flex flex-wrap items-center gap-3 p-4" key={c.id}>
                    <BrandLogo icon={connection?.icon ?? null} id={c.provider} name={name} />
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="font-medium wrap-anywhere">
                        {connection?.page ? (
                          <a className="hover:underline" href={apiHref(connection.page)}>
                            {name}
                          </a>
                        ) : (
                          name
                        )}
                        {c.label ? (
                          <span className="font-normal text-muted-foreground"> · {c.label}</span>
                        ) : null}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {TYPE_LABELS[c.type] ?? c.type} · Added{" "}
                        {new Date(c.createdAt).toLocaleDateString(undefined, {
                          dateStyle: "medium",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {connection?.tryable ? (
                        <a
                          aria-label={`Try ${name}`}
                          className="text-link text-sm"
                          href={tryHref(c.provider)}
                        >
                          Try it
                        </a>
                      ) : null}
                      {canEditCredentials ? (
                        <ConfirmButton
                          disabled={action.busy}
                          label="Delete"
                          name={credentialName(c)}
                          onConfirm={() =>
                            void action.run(async () => {
                              setSaved(null);
                              await api.deleteCredential(c.id);
                              await reload();
                            })
                          }
                        />
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : null}
      {data && indexReady && tab === "profiles" ? (
        <section aria-label="Profiles">
          {data.profilesAvailable ? (
            <ProfilesSection
              admin={admin}
              api={api}
              credentials={data.credentials}
              index={index}
              profiles={data.profiles}
              reload={reload}
            />
          ) : (
            <EmptyState title="Profiles aren't available on this deployment">
              Credentials still work as usual.
            </EmptyState>
          )}
        </section>
      ) : null}
      {tab === "keys" ? <ApiKeysSection api={api} /> : null}
      {tab === "activity" ? <ActivitySection api={api} /> : null}
      {tab === "access" ? (
        <WorkspaceAccessSection api={api} profiles={data?.profiles ?? []} />
      ) : null}
    </div>
  );
}
