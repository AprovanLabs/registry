import * as React from "react";
import { CopyButton } from "@/components/CopyButton";
import { ErrorPanel } from "@/components/ErrorPanel";
import { ConfirmButton, EmptyState, useResource } from "@/components/FormParts";
import { Button } from "@/components/ui/button";
import { ToneBadge } from "@/components/VerificationBadge";
import type { AccountApi, ProfileRecord } from "@/lib/account";
import { toToolError } from "@/lib/errors";
import {
  createWorkspaceAccess,
  type Group,
  type Member,
  type WorkspaceAccess,
} from "@/lib/workspace-access";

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

const memberName = (m: Member) => m.name || m.email || m.userId;

/** Hosted-only workspace administration. */
export function WorkspaceAccessSection({
  api,
  profiles,
}: {
  api: AccountApi;
  profiles: ProfileRecord[];
}) {
  const access = React.useMemo(() => createWorkspaceAccess(api.client), [api]);
  const members = useResource(access.members);
  const groups = useResource(access.groups);
  const permissions = useResource(access.permissions);
  const [open, setOpen] = React.useState<string | null>(null);
  const [filter, setFilter] = React.useState("");
  const shown =
    permissions.data?.filter((p) =>
      `${p.callerId} ${p.provider}.${p.operation}`
        .toLowerCase()
        .includes(filter.trim().toLowerCase())
    ) ?? [];

  return (
    <div className="flex flex-col gap-10">
      <Block error={members.error} title="Members">
        {!members.data ? (
          members.error ? null : (
            <Loading />
          )
        ) : !members.data.length ? (
          <EmptyState title="No members" />
        ) : (
          <ul className="panel divide-y">
            {members.data.map((m) => (
              <Row
                action={
                  <ConfirmButton
                    label="Remove"
                    name={memberName(m)}
                    onConfirm={() => void members.mutate(() => access.removeMember(m.userId))}
                  />
                }
                key={m.userId}
              >
                <span className="font-medium">{memberName(m)}</span>{" "}
                <span className="site-pill ml-1">{m.role}</span>
              </Row>
            ))}
          </ul>
        )}
      </Block>
      <Block error={groups.error} title="Groups">
        <AddRow
          busy={groups.busy}
          label="Group name"
          onAdd={(name) => groups.mutate(() => access.createGroup(name))}
          placeholder="New group name"
          submit="Create group"
        />
        {!groups.data ? (
          groups.error ? null : (
            <Loading />
          )
        ) : !groups.data.length ? (
          <EmptyState title="No groups" />
        ) : (
          <ul className="flex flex-col gap-3">
            {groups.data.map((g) => (
              <li className="panel p-4" key={g.groupId}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-0 flex-1 font-medium wrap-anywhere">{g.name}</span>
                  <Button
                    aria-expanded={open === g.groupId}
                    aria-label={`Manage ${g.name}`}
                    onClick={() => setOpen(open === g.groupId ? null : g.groupId)}
                    variant="outline"
                  >
                    Manage
                  </Button>
                  <ConfirmButton
                    label="Delete"
                    name={g.name}
                    onConfirm={() => void groups.mutate(() => access.deleteGroup(g.groupId))}
                  />
                </div>
                {open === g.groupId ? (
                  <GroupDetail
                    access={access}
                    group={g}
                    members={members.data ?? []}
                    onRename={(name) => groups.mutate(() => access.renameGroup(g.groupId, name))}
                    profiles={profiles}
                  />
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </Block>
      <Block error={permissions.error} title="Permission grants">
        {!permissions.data ? (
          permissions.error ? null : (
            <Loading />
          )
        ) : !permissions.data.length ? (
          <EmptyState title="No permission grants" />
        ) : (
          <>
            <input
              aria-label="Filter grants"
              className="field sm:max-w-sm"
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter by caller or tool"
              type="search"
              value={filter}
            />
            <ul className="panel divide-y">
              {shown.map((p) => (
                <Row
                  action={
                    <ConfirmButton
                      label="Revoke"
                      name={`${p.provider}.${p.operation}`}
                      onConfirm={() => void permissions.mutate(() => access.revokePermission(p.id))}
                    />
                  }
                  key={p.id}
                >
                  <p className="font-mono text-[13px]">
                    {p.provider}.{p.operation}
                  </p>
                  <p className="text-xs text-muted-foreground">{p.callerId}</p>
                </Row>
              ))}
            </ul>
          </>
        )}
      </Block>
    </div>
  );
}

function Block({
  title,
  error,
  children,
}: {
  title: string;
  error: ReturnType<typeof useResource>["error"];
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {error ? <ErrorPanel compact error={error} /> : null}
      {children}
    </section>
  );
}

function GroupDetail({
  access,
  group,
  members,
  profiles,
  onRename,
}: {
  access: WorkspaceAccess;
  group: Group;
  members: Member[];
  profiles: ProfileRecord[];
  onRename: (name: string) => Promise<boolean>;
}) {
  const id = group.groupId;
  const users = useResource(React.useCallback(() => access.groupUsers(id), [access, id]));
  const attached = useResource(
    React.useCallback(
      () =>
        access
          .groupProfiles(id)
          .catch((error: unknown) =>
            toToolError(error).status === 501 ? null : Promise.reject(error)
          )
          .then((list) => ({ list })),
      [access, id]
    )
  );
  const name = (userId: string) => {
    const m = members.find((x) => x.userId === userId);
    return m ? memberName(m) : userId;
  };
  const available = members.filter((m) => !users.data?.includes(m.userId));
  const list = attached.data?.list;
  const free = profiles.filter((p) => !list?.some((a) => a.id === p.id));
  return (
    <div className="mt-4 flex flex-col gap-5 border-t pt-4 text-sm">
      <AddRow
        busy={false}
        label={`Rename ${group.name}`}
        onAdd={onRename}
        placeholder="New name"
        submit="Rename"
      />
      <div className="flex flex-col gap-2">
        <h3 className="font-medium">Members</h3>
        {users.error ? <ErrorPanel compact error={users.error} /> : null}
        <ul className="divide-y">
          {users.data?.map((u) => (
            <Row
              action={
                <ConfirmButton
                  label="Remove"
                  name={name(u)}
                  onConfirm={() => void users.mutate(() => access.removeGroupUser(id, u))}
                />
              }
              key={u}
            >
              {name(u)}
            </Row>
          ))}
        </ul>
        {available.length ? (
          <select
            aria-label="Add a workspace member"
            className="field sm:max-w-sm"
            onChange={(e) => {
              const v = e.target.value;
              if (v) void users.mutate(() => access.addGroupUser(id, v));
            }}
            value=""
          >
            <option value="">Add a member…</option>
            {available.map((m) => (
              <option key={m.userId} value={m.userId}>
                {memberName(m)}
              </option>
            ))}
          </select>
        ) : null}
        <AddRow
          busy={users.busy}
          label="User ID"
          onAdd={(u) => users.mutate(() => access.addGroupUser(id, u))}
          placeholder="User ID"
          submit="Add"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-medium">Profiles</h3>
        {attached.error ? <ErrorPanel compact error={attached.error} /> : null}
        {list === null ? (
          <p className="text-muted-foreground">
            Group profiles aren't available on this deployment.
          </p>
        ) : null}
        <ul className="divide-y">
          {list?.map((p) => (
            <Row
              action={
                <ConfirmButton
                  label="Remove"
                  name={`${p.target.id} / ${p.name}`}
                  onConfirm={() => void attached.mutate(() => access.detachProfile(id, p.id))}
                />
              }
              key={p.id}
            >
              {p.target.id} / {p.name}
            </Row>
          ))}
        </ul>
        {list && free.length ? (
          <select
            aria-label="Attach a profile"
            className="field sm:max-w-sm"
            onChange={(e) => {
              const v = e.target.value;
              if (v) void attached.mutate(() => access.attachProfile(id, v));
            }}
            value=""
          >
            <option value="">Attach a profile…</option>
            {free.map((p) => (
              <option key={p.id} value={p.id}>
                {p.targetId} / {p.name}
              </option>
            ))}
          </select>
        ) : null}
      </div>
    </div>
  );
}
