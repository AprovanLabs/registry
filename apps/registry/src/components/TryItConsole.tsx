/** Runs one operation with a form built from its input schema. */
import type { ToolArgs } from "@utdk/protocol";
import type { TransportCallOptions } from "@utdk/remote";
import { Loader2Icon, PlayIcon } from "lucide-react";
import * as React from "react";
import { CopyButton } from "@/components/CopyButton";
import { emptySecret, SecretFields } from "@/components/CredentialFields";
import { ErrorPanel } from "@/components/ErrorPanel";
import { ArgsEditor, useArgsEditor } from "@/components/SchemaForm";
import { sessionMessage, SignInAction } from "@/components/SignInAction";
import { ToneBadge } from "@/components/VerificationBadge";
import {
  loadProviderAccess,
  sessionConnectHref,
  tryClient,
  UNKNOWN_ACCESS,
  type ProviderAccess,
} from "@/lib/access";
import { buildSecret, credentialPlan } from "@/lib/credential-form";
import {
  fetchCredentialFreeRoutes,
  NO_ROUTES,
  type CredentialFreeRoutes,
} from "@/lib/direct-dispatch";
import type { Connection, TryTool } from "@/lib/flows";
import { highlight } from "@/lib/markdown";
import { handOffToPlayground } from "@/lib/handoff";
import { callCode, schemaFields } from "@/lib/schema-form";
import { NO_STREAMING } from "@/lib/session/host";
import type { CatalogSession } from "@/lib/session/types";
import { useCatalogSession, type ReadySession } from "@/lib/session/use-session";
import { hasPublicRoute, runTool, type RunMode, type TryOutcome } from "@/lib/try-it";
import { OPERATION_VERIFICATION } from "@/lib/verification";

const ONE_OFF = "\u0000once";
const MAX_OUTPUT = 60_000;

export type TryContext = {
  session: CatalogSession;
  ready: ReadySession | null;
  routes: CredentialFreeRoutes;
  routesLoaded: boolean;
  access: ProviderAccess;
  accessLoaded: boolean;
};

/** Session, saved access, and public routes for one provider. Loaded once per page. */
export function useTryContext(connection: Connection): TryContext {
  const session = useCatalogSession();
  const ready = session.state.status === "ready" ? session.state : null;
  const [loadedRoutes, setRoutes] = React.useState<CredentialFreeRoutes | null>(null);
  const [saved, setSaved] = React.useState<{ of: ReadySession; access: ProviderAccess } | null>(
    null
  );

  React.useEffect(() => {
    void fetchCredentialFreeRoutes().then(setRoutes);
  }, []);
  React.useEffect(() => {
    if (!ready) return;
    let stale = false;
    void loadProviderAccess(ready, connection.id).then((access) => {
      if (!stale) setSaved({ of: ready, access });
    });
    return () => {
      stale = true;
    };
  }, [ready, connection.id]);
  const access = saved && saved.of === ready ? saved.access : null;
  return {
    session,
    ready,
    routes: loadedRoutes ?? NO_ROUTES,
    routesLoaded: loadedRoutes !== null,
    access: access ?? UNKNOWN_ACCESS,
    accessLoaded: access !== null,
  };
}

export function TryItConsole({
  context,
  connection,
  tool,
  inline,
}: {
  context: TryContext;
  connection: Connection;
  tool: TryTool;
  inline?: boolean;
}) {
  const { session, ready, routes, routesLoaded, access: saved, accessLoaded } = context;
  const { connected, profiles, primary } = saved;
  const host = ready?.host;
  const fields = React.useMemo(() => schemaFields(tool.inputSchema), [tool]);
  const editor = useArgsEditor(fields, tool.example ?? {});
  const plan = React.useMemo(() => credentialPlan(connection), [connection]);
  const keyless = connection.auth?.kind === "none";
  const oneOff =
    !host &&
    !keyless &&
    (plan.methods[0] === "declared" ||
      plan.methods[0] === "bearer_token" ||
      plan.methods[0] === "api_key")
      ? plan.methods[0]
      : null;
  const [access, setAccess] = React.useState("");
  const [secret, setSecret] = React.useState(() => emptySecret(connection));
  const [secretError, setSecretError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState<{ args: ToolArgs; mode: RunMode } | null>(null);
  const [running, setRunning] = React.useState(false);
  const [outcome, setOutcome] = React.useState<TryOutcome | null>(null);
  const controller = React.useRef<AbortController | null>(null);
  const output = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => () => controller.current?.abort(), []);

  const isPublic = hasPublicRoute(routes, connection.id, tool.operation);
  const noServer = session.state.status === "unavailable";
  const loading =
    session.state.status === "loading" ||
    (noServer && !routesLoaded) ||
    (Boolean(host) && !(routesLoaded && accessLoaded));
  const client = tryClient(ready, saved, isPublic);
  const noStreaming = Boolean(host) && Boolean(tool.streaming);
  const canRun = !loading && !noStreaming && (Boolean(client) || isPublic);
  const profile = access && access !== ONE_OFF ? access : undefined;
  const readOnly = tool.effect === "action" && Boolean(saved.readOnly?.(profile));
  const code = callCode(connection.alias, tool.operation, editor.args, profile ?? primary);
  const verification = tool.verification ? OPERATION_VERIFICATION[tool.verification] : null;
  const connect = sessionConnectHref(
    session.state,
    connection.id,
    window.location.pathname + window.location.search
  );
  const reveal = (
    <a className="site-btn site-btn-secondary site-btn-sm" href={connect}>
      Connect {connection.name}
    </a>
  );

  function options(): Pick<TransportCallOptions, "profile" | "credential"> | null {
    setSecretError(null);
    if (access !== ONE_OFF || !oneOff) return profile ? { profile } : {};
    try {
      return { credential: buildSecret(oneOff, plan, secret) };
    } catch (error) {
      setSecretError(error instanceof Error ? error.message : String(error));
      return null;
    }
  }

  async function execute(args: ToolArgs, runMode: RunMode) {
    setPending(null);
    const chosen = options();
    if (!chosen) return;
    const abort = new AbortController();
    controller.current = abort;
    setRunning(true);
    setOutcome(null);
    const result = await runTool({
      client,
      routes,
      namespace: connection.id,
      tool,
      args,
      options: { ...chosen, signal: abort.signal },
      mode: runMode,
    });
    setRunning(false);
    setOutcome(result);
    requestAnimationFrame(() => {
      const box = output.current?.getBoundingClientRect();
      if (box && box.top > window.innerHeight - 120)
        output.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function submit(runMode: RunMode) {
    if (running || !canRun) return;
    const args = editor.submit();
    if (!args || !options()) return;
    if (tool.effect === "action") setPending({ args, mode: runMode });
    else void execute(args, runMode);
  }

  const repeats =
    !inline && Boolean(tool.description?.startsWith(tool.summary.replace(/[.…]$/u, "")));
  const needsMessage = sessionMessage(session);
  const text = outcome?.ok
    ? typeof outcome.data === "string"
      ? outcome.data
      : JSON.stringify(outcome.data, null, 2)
    : "";
  const suggestConnect =
    outcome &&
    !outcome.ok &&
    client &&
    // A host may want a connection even for an API that needs no key.
    (!keyless || host) &&
    (outcome.error.code === "not_connected" ||
      (outcome.error.code === "unauthenticated" &&
        Boolean(outcome.error.upstream) &&
        connected === false));

  return (
    <form
      aria-label={`Run ${tool.operation}`}
      className="panel flex flex-col"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("once");
      }}
    >
      <header className="flex flex-col gap-2 rounded-t-xl border-b bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <ToneBadge tone={tool.effect === "action" ? "neutral" : "ok"}>
            {tool.effect === "action" ? "Write" : "Read"}
          </ToneBadge>
          {verification ? (
            <ToneBadge tone={verification.tone}>{verification.label}</ToneBadge>
          ) : null}
          {tool.deprecated ? <span className="site-pill">Deprecated</span> : null}
          {tool.streaming ? <span className="site-pill">Stream</span> : null}
        </div>
        <h2 className="font-mono text-base font-semibold wrap-anywhere">
          <span className="font-normal text-muted-foreground">tools.{connection.alias}.</span>
          <span className="text-syntax-fn">{tool.operation}</span>
        </h2>
        {repeats ? (
          <p className="text-sm leading-6 wrap-anywhere">{tool.description}</p>
        ) : (
          <>
            <p className="text-sm leading-6">{tool.summary}</p>
            {!inline && tool.description ? (
              <p className="text-sm leading-6 wrap-anywhere text-muted-foreground">
                {tool.description}
              </p>
            ) : null}
          </>
        )}
        {tool.http ? (
          <p className="font-mono text-xs wrap-anywhere text-muted-foreground">{tool.http}</p>
        ) : null}
      </header>

      <div className="flex min-w-0 flex-col gap-5 p-4 sm:p-5">
        <ArgsEditor editor={editor} noInputs={!fields.length} />
        {tool.example ? (
          <div className="-mt-2 flex gap-4 text-xs">
            <button className="text-link" onClick={() => editor.reset(tool.example!)} type="button">
              Reset to example
            </button>
            <button className="text-link" onClick={() => editor.reset({})} type="button">
              Clear
            </button>
          </div>
        ) : null}

        <div
          className="flex flex-col gap-3 rounded-lg border bg-surface p-3 text-sm"
          data-testid="access"
        >
          {noStreaming ? (
            <p>{NO_STREAMING}</p>
          ) : ready && !loading ? (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <p className="min-w-0 flex-1 basis-56">
                  {keyless && !(host && connected)
                    ? "This API needs no credential."
                    : connected === null
                      ? host && isPublic
                        ? "Could not check your connections. This read runs from your browser."
                        : `Runs with your saved ${connection.name} credential.`
                      : connected
                        ? readOnly
                          ? `${connection.name} is connected with read-only access. Change its access in your account to run writes.`
                          : `${connection.name} is connected.`
                        : isPublic
                          ? host
                            ? `${connection.name} isn't connected. This read runs from your browser.`
                            : "No credential saved. This read runs as a public request."
                          : host
                            ? `${connection.name} isn't connected yet.`
                            : `No ${connection.name} credential saved yet.`}
                </p>
                {connected === false && !keyless ? reveal : null}
                {host && readOnly ? (
                  <a className="site-btn site-btn-secondary site-btn-sm" href={host.accountUrl}>
                    Open account
                  </a>
                ) : null}
                {profiles.length || oneOff ? (
                  <label className="flex min-w-0 items-center gap-2">
                    <span className="text-muted-foreground">Use</span>
                    <select
                      aria-label="Credentials to use"
                      className="field w-auto! max-w-full"
                      onChange={(e) => setAccess(e.target.value)}
                      value={access}
                    >
                      <option value="">{primary ? `Profile: ${primary}` : "Default"}</option>
                      {profiles.map((name) => (
                        <option key={name} value={name}>
                          Profile: {name}
                        </option>
                      ))}
                      {oneOff ? <option value={ONE_OFF}>One-time credential</option> : null}
                    </select>
                  </label>
                ) : null}
              </div>
              {access === ONE_OFF && oneOff ? (
                <div className="flex flex-col gap-2 border-t pt-3">
                  <p className="text-xs text-muted-foreground">
                    Used for this call only and never saved.
                  </p>
                  <SecretFields
                    connection={connection}
                    method={oneOff}
                    onChange={setSecret}
                    plan={plan}
                    value={secret}
                  />
                  {secretError ? (
                    <p className="text-sm font-medium text-red-700" role="alert">
                      {secretError}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : loading ? (
            <p className="text-muted-foreground">
              {noServer ? "Checking this call…" : "Checking your session…"}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <p className="min-w-0 flex-1 basis-56 wrap-anywhere">
                {isPublic
                  ? "This public read runs from your browser without an account."
                  : needsMessage}
              </p>
              {noServer && isPublic ? null : <SignInAction session={session} />}
            </div>
          )}
        </div>

        {pending ? (
          <div
            className="flex flex-col gap-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"
            role="alertdialog"
            aria-label="Confirm write"
          >
            <p>
              <strong>This call can change data in {connection.name}.</strong> Run{" "}
              <code className="wrap-anywhere">{tool.operation}</code> for real?
            </p>
            <div className="flex gap-2">
              <button
                autoFocus
                className="site-btn site-btn-primary site-btn-sm"
                onClick={() => void execute(pending.args, pending.mode)}
                type="button"
              >
                Run anyway
              </button>
              <button
                className="site-btn site-btn-secondary site-btn-sm"
                onClick={() => setPending(null)}
                type="button"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {running ? (
              <>
                <span className="site-btn site-btn-primary site-btn-sm opacity-70" role="status">
                  <Loader2Icon aria-hidden="true" className="size-4 animate-spin" /> Running…
                </span>
                <button
                  className="site-btn site-btn-secondary site-btn-sm"
                  onClick={() => controller.current?.abort()}
                  type="button"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="site-btn site-btn-primary site-btn-sm"
                  disabled={!canRun}
                  type="submit"
                >
                  <PlayIcon aria-hidden="true" className="size-4" /> Run
                </button>
                {client && !loading && tool.pagination && tool.effect === "observation" && !tool.streaming ? (
                  <button
                    className="site-btn site-btn-secondary site-btn-sm"
                    onClick={() => submit("pages")}
                    type="button"
                  >
                    Fetch up to 3 pages
                  </button>
                ) : null}
              </>
            )}
          </div>
        )}

        <div
          aria-live="polite"
          className="min-w-0 scroll-mt-24 empty:hidden"
          data-testid="outcome"
          ref={output}
        >
          {outcome?.ok ? (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <ToneBadge tone="good">Success</ToneBadge>
                <span className="text-muted-foreground">
                  {outcome.durationMs} ms{outcome.via === "browser" ? " · direct from browser" : ""}
                  {outcome.note ? ` · ${outcome.note}` : ""}
                </span>
                <CopyButton className="ml-auto" idleLabel="Copy response" size="xs" text={text} />
              </div>
              <pre
                aria-label="Response"
                className="code-block max-h-[32rem] overflow-auto"
                tabIndex={0}
              >
                {text.length > MAX_OUTPUT
                  ? `${text.slice(0, MAX_OUTPUT)}\n… (copy to get the full response)`
                  : text}
              </pre>
              {outcome.requestId ? (
                <p className="font-mono text-xs wrap-anywhere text-muted-foreground">
                  Request {outcome.requestId}
                </p>
              ) : null}
            </div>
          ) : outcome ? (
            <ErrorPanel error={outcome.error}>
              {suggestConnect ? reveal : null}
              {suggestConnect && oneOff && access !== ONE_OFF ? (
                <button
                  className="site-btn site-btn-secondary site-btn-sm"
                  onClick={() => setAccess(ONE_OFF)}
                  type="button"
                >
                  Use a one-time credential
                </button>
              ) : null}
            </ErrorPanel>
          ) : null}
        </div>

        {!inline ? (
          <details className="min-w-0 border-t pt-4" open>
            <summary className="cursor-pointer text-sm font-semibold">Call from code</summary>
            <pre className="code-block mt-3 max-h-64 overflow-auto" tabIndex={0}>
              <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
            </pre>
            <div className="mt-2 flex flex-wrap gap-2">
              <CopyButton idleLabel="Copy code" text={code} />
              <button
                className="site-btn site-btn-secondary h-7! px-2.5! text-[0.8rem]!"
                onClick={() => handOffToPlayground(code)}
                type="button"
              >
                Open in playground
              </button>
            </div>
          </details>
        ) : null}
      </div>
    </form>
  );
}
