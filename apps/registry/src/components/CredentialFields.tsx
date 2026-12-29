import { Field } from "@/components/FormParts";
import {
  fieldHint,
  fieldLabel,
  type CredentialMethod,
  type CredentialPlan,
  type SecretInput,
} from "@/lib/credential-form";
import type { Connection } from "@/lib/flows";

export const emptySecret = (connection?: Connection): SecretInput => ({
  values: {},
  host: {},
  header: connection?.legacyAuth.apiKeyHeader ?? "",
});

type Props = {
  plan: CredentialPlan;
  connection: Connection | undefined;
  value: SecretInput;
  onChange: (value: SecretInput) => void;
};

export function HostFields({ plan, connection, value, onChange }: Props) {
  if (!plan.hostParams.length) return null;
  const preview = connection?.baseUrl?.replace(
    /\{([^}]+)\}/gu,
    (all, name: string) => value.host[name]?.trim() || connection.hostDefaults[name] || all
  );
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {plan.hostParams.map((param) => (
          <Field key={param.id} label={param.id} mono optional={!param.required}>
            {(props) => (
              <input
                {...props}
                aria-required={param.required || undefined}
                autoComplete="off"
                className="field"
                onChange={(e) =>
                  onChange({ ...value, host: { ...value.host, [param.id]: e.target.value } })
                }
                placeholder={
                  param.placeholder
                    ? `${param.required ? "e.g." : "Default:"} ${param.placeholder}`
                    : ""
                }
                spellCheck={false}
                value={value.host[param.id] ?? ""}
              />
            )}
          </Field>
        ))}
      </div>
      {preview ? (
        <p className="font-mono text-xs wrap-anywhere text-muted-foreground">{preview}</p>
      ) : null}
    </div>
  );
}

/** The secret inputs for one credential method, generated from the provider's auth fields. */
export function SecretFields({ method, ...props }: Props & { method: CredentialMethod }) {
  const { plan, connection, value, onChange } = props;
  const set = (id: string, text: string) =>
    onChange({ ...value, values: { ...value.values, [id]: text } });
  const secret = (
    id: string,
    label: string,
    hint: string | undefined,
    optional = false,
    plain = false
  ) => (
    <Field hint={hint} key={id} label={label} optional={optional}>
      {(p) => (
        <input
          {...p}
          aria-required={!optional || undefined}
          autoComplete="off"
          className="field"
          onChange={(e) => set(id, e.target.value)}
          spellCheck={false}
          type={plain ? "text" : "password"}
          value={value.values[id] ?? ""}
        />
      )}
    </Field>
  );
  return (
    <div className="flex min-w-0 flex-col gap-3">
      {method === "declared" ? (
        <div className={plan.fields.length > 1 ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
          {plan.fields.map((field, index) =>
            secret(
              field.id,
              fieldLabel(plan, field),
              fieldHint(field, connection?.auth?.kind),
              Boolean(field.optional),
              connection?.auth?.kind === "basic" && index === 0
            )
          )}
        </div>
      ) : method === "bearer_token" ? (
        secret(
          "secret",
          "Token",
          connection?.hint ?? "Sent in the Authorization header as a bearer token."
        )
      ) : method === "api_key" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {secret("secret", "API key", undefined)}
          <Field label="Header name" optional>
            {(p) => (
              <input
                {...p}
                autoComplete="off"
                className="field"
                onChange={(e) => onChange({ ...value, header: e.target.value })}
                placeholder="X-Api-Key"
                spellCheck={false}
                value={value.header ?? ""}
              />
            )}
          </Field>
        </div>
      ) : null}
      <HostFields {...props} />
    </div>
  );
}
