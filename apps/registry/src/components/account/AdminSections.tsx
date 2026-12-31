import * as React from "react";
import { CopyButton } from "@/components/CopyButton";
import { ErrorPanel } from "@/components/ErrorPanel";
import { ConfirmButton, EmptyState, useResource } from "@/components/FormParts";
import { Button } from "@/components/ui/button";
import { ToneBadge } from "@/components/VerificationBadge";
import type { AccountApi } from "@/lib/account";

export const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

function AddRow({
  label,
  placeholder,
  submit,
  busy,
  onAdd,
}: {
  label: string;
  placeholder: string;
  submit: string;
  busy: boolean;
  onAdd: (value: string) => Promise<boolean>;
}) {
  const [value, setValue] = React.useState("");
  return (
    <form
      className="flex flex-wrap gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) void onAdd(value.trim()).then((ok) => ok && setValue(""));
      }}
    >
      <input
        aria-label={label}
        className="field min-w-48 flex-1 sm:max-w-sm"
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        value={value}
      />
      <button
        className="site-btn site-btn-secondary site-btn-sm"
        disabled={busy || !value.trim()}
        type="submit"
      >
        {submit}
      </button>
    </form>
  );
}

function Row({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
      <div className="min-w-0 flex-1 basis-48 wrap-anywhere">{children}</div>
      {action}
    </li>
  );
}

const Loading = () => <p className="text-sm text-muted-foreground">Loading…</p>;

export function ApiKeysSection({ api }: { api: AccountApi }) {
  const { data, error, busy, mutate } = useResource(api.listApiKeys);
  const [minted, setMinted] = React.useState<string | null>(null);
  const active = data?.filter((k) => !k.revokedAt) ?? [];
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-6 text-muted-foreground">
        API keys let scripts and MCP clients call this registry server when authentication is on.
      </p>
      <AddRow
        busy={busy}
        label="Key label"
        onAdd={(label) => mutate(async () => setMinted((await api.createApiKey(label)).plaintext))}
        placeholder="Key label, e.g. CI"
        submit="Create key"
      />
      {minted ? (
        <div
          className="flex flex-col gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"
          role="status"
        >
          <p>Copy this key now. It won't be shown again.</p>
          <code className="wrap-anywhere">{minted}</code>
          <div className="flex gap-2">
            <CopyButton idleLabel="Copy key" text={minted} />
            <Button onClick={() => setMinted(null)} size="sm" variant="ghost">
              Done
            </Button>
          </div>
        </div>
      ) : null}
      {error ? <ErrorPanel error={error} /> : null}
      {!data ? (
        error ? null : (
          <Loading />
        )
      ) : !active.length ? (
        <EmptyState title="No API keys yet" />
      ) : (
        <ul className="panel divide-y">
          {active.map((k) => (
            <Row
              action={
                <ConfirmButton
                  label="Revoke"
                  name={k.label ?? k.id}
                  onConfirm={() => void mutate(() => api.revokeApiKey(k.id))}
                />
              }
              key={k.id}
            >
              <p className="font-medium">{k.label ?? k.id}</p>
              <p className="text-xs text-muted-foreground">Created {when(k.createdAt)}</p>
            </Row>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ActivitySection({ api }: { api: AccountApi }) {
  const { data, error, busy, reload, run } = useResource(api.listAudit);
  const rows = [...(data ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">The 50 most recent calls.</p>
        <Button disabled={busy} onClick={() => void run(reload)} variant="outline">
          Refresh
        </Button>
      </div>
      {error ? <ErrorPanel error={error} /> : null}
      {!data ? (
        error ? null : (
          <Loading />
        )
      ) : !rows.length ? (
        <EmptyState title="No calls yet" />
      ) : (
        <ul className="panel divide-y">
          {rows.map((r) => (
            <Row
              action={<ToneBadge tone={r.status < 400 ? "good" : "bad"}>HTTP {r.status}</ToneBadge>}
              key={r.requestId}
            >
              <p className="font-mono text-[13px]">
                {r.namespace}.{r.operation}
              </p>
              <p className="text-xs text-muted-foreground">
                {r.principal} · {when(r.createdAt)}
                {r.durationMs !== undefined ? ` · ${r.durationMs} ms` : ""}
              </p>
            </Row>
          ))}
        </ul>
      )}
    </div>
  );
}
