import { SearchIcon } from "lucide-react";
import * as React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { emptySecret, SecretFields } from "@/components/CredentialFields";
import { ErrorPanel } from "@/components/ErrorPanel";
import { Field, useAction } from "@/components/FormParts";
import { saveCredential, startOAuth, type AccountApi, type CredentialRecord } from "@/lib/account";
import {
  buildSecret,
  credentialPlan,
  declaredLabel,
  hostValues,
  METHOD_LABELS,
  type CredentialMethod,
} from "@/lib/credential-form";
import { terms } from "@/lib/browse";
import type { Connection, ConnectionIndex } from "@/lib/flows";
import { docHref, withBasePath } from "@/lib/site";

type Props = {
  api: AccountApi;
  index: ConnectionIndex;
  initialProvider: string | null;
  returnTo: string | null;
  admin: boolean;
  onSaved: (record: CredentialRecord) => void;
  onCancel: () => void;
};

const callbackUrl = () => `${window.location.origin}${withBasePath("/account/oauth-callback")}`;

export function CredentialForm(props: Props) {
  const { index, initialProvider, onCancel } = props;
  const [chosen, setChosen] = React.useState<string | null>(initialProvider);
  const [query, setQuery] = React.useState("");
  const connection = index.connections.find((c) => c.id === chosen);

  if (chosen) {
    return (
      <Fields
        {...props}
        connection={connection}
        key={chosen}
        onChange={() => setChosen(null)}
        provider={chosen}
      />
    );
  }
  const wanted = terms(query);
  const matches = index.connections.filter((c) => {
    if (c.auth?.kind === "none") return false;
    const text = `${terms(c.name).join(" ")} ${c.name.toLowerCase()} ${c.id}`;
    return wanted.every((w) => text.includes(w));
  });
  const custom = query.trim().toLowerCase();
  return (
    <section aria-labelledby="pick-api" className="panel flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold" id="pick-api">
          Choose an API to connect
        </h2>
        <button
          className="text-sm text-muted-foreground hover:text-foreground"
          onClick={onCancel}
          type="button"
        >
          Cancel
        </button>
      </div>
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          aria-label="Search APIs"
          autoFocus
          className="field pl-8!"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search APIs"
          type="search"
          value={query}
        />
      </div>
      <ul className="grid max-h-80 gap-1 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((c) => (
          <li key={c.id}>
            <button
              className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm hover:bg-muted"
              onClick={() => setChosen(c.id)}
              type="button"
            >
              <BrandLogo icon={c.icon} id={c.id} name={c.name} />
              <span className="min-w-0 truncate font-medium">{c.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {!matches.length ? (
        <p className="text-sm text-muted-foreground">No APIs match “{query}”.</p>
      ) : null}
      {/^[a-z0-9][a-z0-9._/-]*$/u.test(custom) &&
      !index.connections.some((c) => c.id === custom) ? (
        <button
          className="text-link self-start text-sm"
          onClick={() => setChosen(custom)}
          type="button"
        >
          Use custom provider ID “{custom}”
        </button>
      ) : null}
    </section>
  );
}

function Fields({
  api,
  index,
  connection,
  provider,
  returnTo,
  admin,
  onSaved,
  onCancel,
  onChange,
}: Props & {
  connection: Connection | undefined;
  provider: string;
  onChange: () => void;
}) {
  const plan = React.useMemo(() => credentialPlan(connection, api.mode), [connection, api.mode]);
  const [method, setMethod] = React.useState<CredentialMethod>(plan.methods[0] ?? "bearer_token");
  const [label, setLabel] = React.useState("");
  const [secret, setSecret] = React.useState(() => emptySecret(connection));
  const [oauth, setOauth] = React.useState({
    clientId: "",
    clientSecret: "",
    authUrl: plan.oauth.authUrl,
    tokenUrl: plan.oauth.tokenUrl,
    scopes: "",
  });
  const action = useAction();
  const name = connection?.name ?? provider;
  const isOAuth = method === "oauth2_client" || method === "oauth2_authcode";

  const oauthField = (
    key: keyof typeof oauth,
    text: string,
    extra: { secret?: boolean; hint?: string; optional?: boolean } = {}
  ) => (
    <Field hint={extra.hint} label={text} optional={extra.optional}>
      {(p) => (
        <input
          {...p}
          autoComplete="off"
          className="field"
          onChange={(e) => setOauth({ ...oauth, [key]: e.target.value })}
          spellCheck={false}
          type={extra.secret ? "password" : "text"}
          value={oauth[key]}
        />
      )}
    </Field>
  );

  async function submit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    await action.run(async () => {
      if (!connection && index.interfaces.some((i) => i.id === provider)) {
        throw new Error(`"${provider}" is an interface. Connect one of its providers instead.`);
      }
      const named = label.trim() ? { label: label.trim() } : {};
      if (method === "oauth2_client" || method === "oauth2_authcode") {
        const host = hostValues(plan, secret.host);
        const scopes = oauth.scopes.split(/[\s,]+/u).filter(Boolean);
        const fill = (url: string) =>
          url
            .trim()
            .replace(
              /\{([^}]+)\}/gu,
              (all, key: string) => host.hostParams?.[key] ?? connection?.hostDefaults[key] ?? all
            );
        const client = {
          clientId: oauth.clientId.trim(),
          clientSecret: oauth.clientSecret.trim(),
          tokenUrl: fill(oauth.tokenUrl),
          ...(scopes.length ? { scopes } : {}),
          ...host,
        };
        if (
          !client.clientId ||
          !client.clientSecret ||
          !client.tokenUrl ||
          (method === "oauth2_authcode" && !oauth.authUrl.trim())
        ) {
          throw new Error("Fill in the client ID, client secret, and OAuth URLs.");
        }
        if (method === "oauth2_authcode") {
          startOAuth(fill(oauth.authUrl), {
            provider,
            ...named,
            ...client,
            redirectUri: callbackUrl(),
            ...(returnTo ? { returnTo } : {}),
          });
          return;
        }
        onSaved(
          await saveCredential(
            api,
            { provider, ...named, payload: { type: "oauth2_client", ...client } },
            admin
          )
        );
        return;
      }
      const payload = buildSecret(method, plan, connection, api.mode, secret);
      onSaved(await saveCredential(api, { provider, ...named, payload }, admin));
    });
  }

  return (
    <form
      aria-labelledby="connect-title"
      className="panel flex flex-col gap-5 p-4 sm:p-5"
      noValidate
      onSubmit={(e) => void submit(e)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <BrandLogo icon={connection?.icon ?? null} id={provider} name={name} />
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold wrap-anywhere" id="connect-title">
            Connect {name}
          </h2>
          {connection?.page ? (
            <a className="text-link text-sm" href={docHref(connection.page, "authentication")}>
              Where to get credentials
            </a>
          ) : null}
        </div>
        <button className="text-link text-sm" onClick={onChange} type="button">
          Change API
        </button>
      </div>

      {plan.notice ? (
        <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
          {plan.notice}
        </p>
      ) : null}

      {plan.methods.length > 1 ? (
        <Field label="Credential type">
          {(p) => (
            <select
              {...p}
              className="field sm:max-w-xs"
              onChange={(e) => {
                setMethod(e.target.value as CredentialMethod);
                action.setError(null);
              }}
              value={method}
            >
              {plan.methods.map((m) => (
                <option key={m} value={m}>
                  {m === "declared" ? declaredLabel(connection) : METHOD_LABELS[m]}
                </option>
              ))}
            </select>
          )}
        </Field>
      ) : null}

      {isOAuth ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {oauthField("clientId", "Client ID")}
          {oauthField("clientSecret", "Client secret", { secret: true })}
          {method === "oauth2_authcode" ? oauthField("authUrl", "Authorization URL") : null}
          {oauthField("tokenUrl", "Token URL")}
          <div className="sm:col-span-2">
            {oauthField("scopes", "Scopes", {
              optional: true,
              hint: plan.oauth.scopes.length
                ? `Separate with spaces. For example: ${plan.oauth.scopes.slice(0, 4).join(" ")}`
                : "Separate with spaces.",
            })}
          </div>
          {method === "oauth2_authcode" ? (
            <p className="text-xs leading-5 wrap-anywhere text-muted-foreground sm:col-span-2">
              Register <code>{callbackUrl()}</code> as the callback URL in your OAuth app.
            </p>
          ) : null}
        </div>
      ) : null}
      <SecretFields
        connection={connection}
        method={method}
        onChange={setSecret}
        plan={plan}
        value={secret}
      />
      <Field label="Label" optional>
        {(p) => (
          <input
            {...p}
            className="field sm:max-w-xs"
            onChange={(e) => setLabel(e.target.value)}
            placeholder={`My ${name} account`}
            value={label}
          />
        )}
      </Field>

      {action.error ? <ErrorPanel compact error={action.error} /> : null}
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="site-btn site-btn-primary site-btn-sm"
          disabled={action.busy}
          type="submit"
        >
          {method === "oauth2_authcode"
            ? `Continue to ${name}`
            : action.busy
              ? "Saving…"
              : "Save credential"}
        </button>
        <button
          className="site-btn site-btn-secondary site-btn-sm"
          onClick={onCancel}
          type="button"
        >
          Cancel
        </button>
        <p className="text-xs text-muted-foreground sm:ml-auto">
          Secrets stay on the server and are never shown again.
        </p>
      </div>
    </form>
  );
}
