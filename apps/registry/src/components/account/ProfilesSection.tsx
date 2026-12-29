import { PlusIcon } from "lucide-react";
import * as React from "react";
import { ErrorPanel } from "@/components/ErrorPanel";
import { ConfirmButton, EmptyState, Field, useAction, useResource } from "@/components/FormParts";
import { Button } from "@/components/ui/button";
import {
  profileProvider,
  type AccountApi,
  type CredentialRecord,
  type GrantKind,
  type GrantRecord,
  type ProfileLimits,
  type ProfileRecord,
} from "@/lib/account";
import type { ConnectionIndex } from "@/lib/flows";
import { parseArgs } from "@/lib/schema-form";
import { deriveGlobalAlias } from "@utdk/protocol";

type Shared = {
  api: AccountApi;
  index: ConnectionIndex;
  credentials: CredentialRecord[];
  admin: boolean;
};

export const credentialName = (c: CredentialRecord) => c.label || c.provider;

export function ProfilesSection({
  profiles,
  reload,
  ...shared
}: Shared & { profiles: ProfileRecord[]; reload: () => Promise<void> }) {
  const { api, index, credentials, admin } = shared;
  const [editing, setEditing] = React.useState<string | null>(null);
  const [sharing, setSharing] = React.useState<string | null>(null);
  const action = useAction();
  const sorted = [...profiles].sort(
    (a, b) =>
      a.targetId.localeCompare(b.targetId) ||
      (a.name === "default" ? -1 : b.name === "default" ? 1 : a.name.localeCompare(b.name))
  );
  const done = async () => {
    await reload();
    setEditing(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          A profile picks the credential and settings for calls. <code>default</code> answers plain
          calls; pin another with <code className="wrap-anywhere">tools.github.client("work")</code>
          .
        </p>
        {admin && editing !== "new" ? (
          <button
            className="site-btn site-btn-primary site-btn-sm"
            onClick={() => setEditing("new")}
            type="button"
          >
            <PlusIcon aria-hidden="true" className="size-4" /> New profile
          </button>
        ) : null}
      </div>
      {!admin ? (
        <p className="text-sm text-muted-foreground">Only admins can change profiles.</p>
      ) : null}
      {editing === "new" ? (
        <ProfileForm {...shared} onCancel={() => setEditing(null)} onDone={done} />
      ) : null}
      {action.error ? <ErrorPanel error={action.error} /> : null}
      {!sorted.length && editing !== "new" ? (
        <EmptyState title="No profiles yet">
          {api.mode === "standalone"
            ? "Connecting an API creates its default profile."
            : "Create one to choose a credential or bind an interface."}
        </EmptyState>
      ) : null}
      <ul className="flex flex-col gap-3">
        {sorted.map((profile) => {
          const credential = credentials.find((c) => c.id === profile.credentialId);
          const missing = profile.credentialId && !credential && !profile.credentialLabel;
          const title = `${profile.targetId} / ${profile.name}`;
          const options = Object.keys(profile.options ?? {});
          return (
            <li className="min-w-0" key={profile.id}>
              {editing === profile.id ? (
                <ProfileForm
                  {...shared}
                  onCancel={() => setEditing(null)}
                  onDone={done}
                  profile={profile}
                />
              ) : (
                <div className="panel p-4">
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="min-w-0 flex-1 basis-60">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="font-medium wrap-anywhere">{profile.name}</span>
                        <span className="site-pill font-mono">{profile.targetId}</span>
                        {profile.targetKind === "interface" && profile.provider ? (
                          <span className="text-sm text-muted-foreground">
                            uses {profile.provider}
                          </span>
                        ) : null}
                      </p>
                      <p
                        className={`mt-1 text-sm wrap-anywhere ${missing ? "text-red-700" : "text-muted-foreground"}`}
                      >
                        {credential
                          ? `Credential: ${credentialName(credential)}`
                          : profile.credentialId
                            ? profile.credentialLabel
                              ? `Credential: ${profile.credentialLabel}`
                              : "Its credential was deleted. Edit the profile to choose another."
                            : "Credential: chosen automatically"}
                        {options.length ? ` · Options: ${options.join(", ")}` : ""}
                        {profile.limits && Object.keys(profile.limits).length
                          ? ` · Limits: ${Object.entries(profile.limits)
                              .map(([k, v]) => `${k} ${v}`)
                              .join(", ")}`
                          : ""}
                      </p>
                      {profile.name !== "default" && profile.targetKind !== "path" ? (
                        <code className="mt-1 block text-xs wrap-anywhere text-syntax-fn">
                          {`tools.${[...index.connections, ...index.interfaces].find((n) => n.id === profile.targetId)?.alias ?? deriveGlobalAlias(profile.targetId)}.client(${JSON.stringify(profile.name)})`}
                        </code>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      {api.mode === "standalone" ? (
                        <Button
                          aria-expanded={sharing === profile.id}
                          aria-label={`Access to ${title}`}
                          onClick={() => setSharing(sharing === profile.id ? null : profile.id)}
                          variant="ghost"
                        >
                          Access
                        </Button>
                      ) : null}
                      {admin && profile.targetKind !== "path" ? (
                        <Button
                          aria-label={`Edit ${title}`}
                          onClick={() => setEditing(profile.id)}
                          variant="outline"
                        >
                          Edit
                        </Button>
                      ) : null}
                      {admin ? (
                        <ConfirmButton
                          disabled={action.busy}
                          label="Delete"
                          name={title}
                          onConfirm={() =>
                            void action.run(async () => {
                              await api.deleteProfile(profile.id);
                              await reload();
                            })
                          }
                        />
                      ) : null}
                    </div>
                  </div>
                  {sharing === profile.id ? (
                    <Grants admin={admin} api={api} profileId={profile.id} />
                  ) : null}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const KINDS: GrantKind[] = ["user", "group", "app", "workflow", "agent"];

function Grants({ api, profileId, admin }: { api: AccountApi; profileId: string; admin: boolean }) {
  const load = React.useCallback(
    (): Promise<GrantRecord[]> => api.listGrants(profileId),
    [api, profileId]
  );
  const { data: grants, busy, error, mutate } = useResource(load);
  const [kind, setKind] = React.useState<GrantKind>("user");
  const [subject, setSubject] = React.useState("");
  return (
    <div className="mt-4 flex flex-col gap-3 border-t pt-4 text-sm">
      <p className="font-medium">Who can use this profile</p>
      {error ? <ErrorPanel compact error={error} /> : null}
      {grants === null ? (
        error ? null : (
          <p className="text-muted-foreground">Loading…</p>
        )
      ) : grants.length ? (
        <ul className="divide-y rounded-lg border">
          {grants.map((g) => (
            <li
              className="flex items-center gap-2 px-3 py-1.5"
              key={`${g.subjectKind}:${g.subjectId}`}
            >
              <span className="site-pill">{g.subjectKind}</span>
              <span className="min-w-0 flex-1 font-mono text-xs wrap-anywhere">{g.subjectId}</span>
              {admin ? (
                <ConfirmButton
                  label="Remove"
                  name={g.subjectId}
                  onConfirm={() =>
                    void mutate(() => api.removeGrant(profileId, g.subjectKind, g.subjectId))
                  }
                />
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">No one has been granted access.</p>
      )}
      {admin ? (
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!subject.trim()) return;
            void mutate(async () => {
              await api.addGrant(profileId, kind, subject.trim());
              setSubject("");
            });
          }}
        >
          <select
            aria-label="Grantee type"
            className="field w-auto!"
            onChange={(e) => setKind(e.target.value as GrantKind)}
            value={kind}
          >
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <input
            aria-label="Grantee ID"
            className="field min-w-40 flex-1"
            onChange={(e) => setSubject(e.target.value)}
            placeholder="ID"
            value={subject}
          />
          <button
            className="site-btn site-btn-secondary site-btn-sm"
            disabled={busy || !subject.trim()}
            type="submit"
          >
            Grant access
          </button>
        </form>
      ) : null}
    </div>
  );
}

const LIMITS: Array<[keyof ProfileLimits, string]> = [
  ["rps", "Calls per second"],
  ["burst", "Burst"],
  ["budget", "Calls per day"],
];

function ProfileForm({
  api,
  index,
  credentials,
  profile,
  onDone,
  onCancel,
}: Shared & {
  profile?: ProfileRecord;
  onDone: () => Promise<void>;
  onCancel: () => void;
}) {
  const [name, setName] = React.useState(profile?.name ?? "");
  const [kind, setKind] = React.useState<"provider" | "interface">(
    profile?.targetKind === "interface" ? "interface" : "provider"
  );
  const [target, setTarget] = React.useState(profile?.targetId ?? credentials[0]?.provider ?? "");
  const [impl, setImpl] = React.useState(profile?.provider ?? "");
  const [credentialId, setCredentialId] = React.useState(
    profile?.credentialId && credentials.some((c) => c.id === profile.credentialId)
      ? profile.credentialId
      : ""
  );
  const [options, setOptions] = React.useState(JSON.stringify(profile?.options ?? {}, null, 2));
  const [limits, setLimits] = React.useState<Record<string, string>>(
    Object.fromEntries(LIMITS.map(([k]) => [k, profile?.limits?.[k]?.toString() ?? ""]))
  );
  const action = useAction();

  const targetId = target.trim();
  const provider = profileProvider({ targetKind: kind, targetId, provider: impl.trim() });
  const choice = index.interfaces.find((i) => i.id === targetId);
  const choices = (choice?.providers ?? []).filter((p) => api.mode === "hosted" || !p.host);
  const targets: Array<[string, string]> =
    kind === "interface"
      ? index.interfaces.map((i) => [i.id, `${i.label} (${i.id})`])
      : [
          ...[...new Set(credentials.map((c) => c.provider))].map((id): [string, string] => [
            id,
            `${index.connections.find((c) => c.id === id)?.name ?? id} (connected)`,
          ]),
          ...index.connections
            .filter((c) => !credentials.some((x) => x.provider === c.id))
            .map((c): [string, string] => [c.id, c.name]),
        ];
  const usable = credentials.filter((c) => c.provider === provider);
  const suggested = choices.find((p) => p.id === impl)?.options ?? [];
  const parsed = parseArgs(options);

  const submit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    void action.run(async () => {
      if (!name.trim()) throw new Error("Enter a profile name.");
      if (!targetId)
        throw new Error(kind === "interface" ? "Choose an interface." : "Choose an API.");
      if (kind === "interface" && !impl.trim())
        throw new Error("Choose the provider that runs this interface.");
      if (!parsed.ok) throw new Error(parsed.error);
      const parsedLimits: ProfileLimits = {};
      for (const [key, text] of LIMITS) {
        if (!limits[key]?.trim()) continue;
        const n = Number(limits[key]);
        if (!Number.isFinite(n) || n <= 0) throw new Error(`${text} must be a positive number.`);
        parsedLimits[key] = n;
      }
      const hasLimits = Object.keys(parsedLimits).length > 0;
      const common = {
        name: name.trim(),
        ...(kind === "interface" ? { provider: impl.trim() } : {}),
      };
      if (profile) {
        await api.updateProfile(profile.id, {
          ...common,
          credentialId: credentialId || null,
          options: parsed.value,
          limits: hasLimits ? parsedLimits : null,
        });
      } else {
        await api.createProfile({
          ...common,
          targetKind: kind,
          targetId,
          ...(credentialId ? { credentialId } : {}),
          ...(Object.keys(parsed.value).length ? { options: parsed.value } : {}),
          ...(hasLimits ? { limits: parsedLimits } : {}),
        });
      }
      await onDone();
    });
  };

  return (
    <form
      aria-label={profile ? `Edit ${profile.name}` : "New profile"}
      className="panel flex flex-col gap-4 p-4 sm:p-5"
      noValidate
      onSubmit={submit}
    >
      <h3 className="font-semibold">
        {profile ? `Edit ${profile.targetId} / ${profile.name}` : "New profile"}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Profile name">
          {(p) => (
            <input
              {...p}
              className="field"
              onChange={(e) => setName(e.target.value)}
              placeholder={kind === "interface" ? "default" : "work"}
              value={name}
            />
          )}
        </Field>
        {!profile ? (
          <>
            <Field label="For">
              {(p) => (
                <select
                  {...p}
                  className="field"
                  onChange={(e) => {
                    const next = e.target.value as "provider" | "interface";
                    setKind(next);
                    setTarget(next === "provider" ? (credentials[0]?.provider ?? "") : "");
                    setImpl("");
                    setCredentialId("");
                  }}
                  value={kind}
                >
                  <option value="provider">An API</option>
                  <option value="interface">An interface</option>
                </select>
              )}
            </Field>
            <Field label={kind === "interface" ? "Interface" : "API"}>
              {(p) => (
                <select
                  {...p}
                  className="field"
                  onChange={(e) => {
                    setTarget(e.target.value);
                    setImpl("");
                    setCredentialId("");
                  }}
                  value={target}
                >
                  <option value="">Choose…</option>
                  {targets.map(([id, text]) => (
                    <option key={id} value={id}>
                      {text}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </>
        ) : null}
        {kind === "interface" ? (
          <Field label="Provider">
            {(p) =>
              choices.length ? (
                <select
                  {...p}
                  className="field"
                  onChange={(e) => {
                    setImpl(e.target.value);
                    setCredentialId("");
                  }}
                  value={impl}
                >
                  <option value="">Choose…</option>
                  {impl && !choices.some((c) => c.id === impl) ? (
                    <option value={impl}>{impl}</option>
                  ) : null}
                  {choices.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...p}
                  className="field"
                  onChange={(e) => setImpl(e.target.value)}
                  value={impl}
                />
              )
            }
          </Field>
        ) : null}
        <Field label="Credential">
          {(p) => (
            <select
              {...p}
              className="field"
              onChange={(e) => setCredentialId(e.target.value)}
              value={credentialId}
            >
              <option value="">Choose automatically</option>
              {usable.map((c) => (
                <option key={c.id} value={c.id}>
                  {credentialName(c)}
                </option>
              ))}
              {credentialId && !usable.some((c) => c.id === credentialId) ? (
                <option value={credentialId}>{credentialId}</option>
              ) : null}
            </select>
          )}
        </Field>
      </div>
      <Field
        error={parsed.ok ? undefined : parsed.error}
        hint={
          suggested.length
            ? `Settings for ${impl}: ${suggested.join(", ")}`
            : "Settings applied to every call through this profile."
        }
        label="Options (JSON)"
        optional
      >
        {(p) => (
          <textarea
            {...p}
            className="field"
            onChange={(e) => setOptions(e.target.value)}
            rows={Math.min(12, Math.max(3, options.split("\n").length))}
            spellCheck={false}
            value={options}
          />
        )}
      </Field>
      <details open={profile?.limits ? true : undefined}>
        <summary className="cursor-pointer text-sm font-medium">Rate limits</summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LIMITS.map(([key, text]) => (
            <Field key={key} label={text}>
              {(p) => (
                <input
                  {...p}
                  className="field"
                  inputMode="decimal"
                  onChange={(e) => setLimits({ ...limits, [key]: e.target.value })}
                  placeholder="No limit"
                  value={limits[key]}
                />
              )}
            </Field>
          ))}
        </div>
      </details>
      {action.error ? <ErrorPanel compact error={action.error} /> : null}
      <div className="flex gap-2">
        <button
          className="site-btn site-btn-primary site-btn-sm"
          disabled={action.busy}
          type="submit"
        >
          {action.busy ? "Saving…" : "Save profile"}
        </button>
        <button
          className="site-btn site-btn-secondary site-btn-sm"
          onClick={onCancel}
          type="button"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
