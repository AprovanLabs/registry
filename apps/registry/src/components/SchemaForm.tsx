import type { ToolArgs } from "@utdk/protocol";
import * as React from "react";
import { Field } from "@/components/FormParts";
import {
  fromDraft,
  parseArgs,
  toDraft,
  type Draft,
  type FieldErrors,
  type FormField,
} from "@/lib/schema-form";

const VISIBLE_OPTIONAL = 6;

/** Form and JSON views over one arguments object. */
export function useArgsEditor(fields: FormField[], initial: ToolArgs) {
  const [draft, setDraft] = React.useState<Draft>(() => toDraft(fields, initial));
  const [mode, setMode] = React.useState<"form" | "json">(fields.length ? "form" : "json");
  const [text, setText] = React.useState(() => JSON.stringify(initial, null, 2));
  const [showErrors, setShowErrors] = React.useState(false);

  const form = React.useMemo(() => fromDraft(fields, draft), [fields, draft]);
  const json = React.useMemo(() => parseArgs(text), [text]);
  const args = mode === "form" ? form.args : json.ok ? json.value : {};
  const errors: FieldErrors = showErrors
    ? form.errors
    : Object.fromEntries(
        Object.entries(form.errors).filter(([, message]) => message !== "Required.")
      );

  return {
    fields,
    draft,
    setDraft,
    mode,
    text,
    setText,
    args,
    errors,
    jsonError: mode === "json" && !json.ok ? json.error : null,
    switchTo(next: "form" | "json") {
      if (next === mode) return;
      if (next === "json") setText(JSON.stringify(form.args, null, 2));
      else if (json.ok) setDraft(toDraft(fields, json.value));
      else return;
      setMode(next);
    },
    reset(next: ToolArgs) {
      setDraft(toDraft(fields, next));
      setText(JSON.stringify(next, null, 2));
      setShowErrors(false);
    },
    /** The arguments to send, or null after revealing what is wrong. */
    submit(): ToolArgs | null {
      setShowErrors(true);
      if (mode === "json") return json.ok ? json.value : null;
      return Object.keys(form.errors).length ? null : form.args;
    },
  };
}

export type ArgsEditorState = ReturnType<typeof useArgsEditor>;

export function ArgsEditor({ editor, noInputs }: { editor: ArgsEditorState; noInputs?: boolean }) {
  const { fields, mode, draft, errors } = editor;
  const tab = (value: "form" | "json", text: string) => (
    <button
      aria-pressed={mode === value}
      className={`rounded-md px-2.5 py-1 text-xs font-medium ${mode === value ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
      onClick={() => editor.switchTo(value)}
      type="button"
    >
      {text}
    </button>
  );
  const invalid = Object.keys(errors).length;
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">Input</h3>
        {fields.length ? (
          <div
            aria-label="Input mode"
            className="flex gap-0.5 rounded-lg bg-muted p-0.5"
            role="group"
          >
            {tab("form", "Form")}
            {tab("json", "JSON")}
          </div>
        ) : null}
      </div>
      {mode === "form" ? (
        <>
          <Fields
            draft={draft}
            errors={errors}
            fields={fields}
            onChange={editor.setDraft}
            prefix=""
          />
          {Object.keys(draft.extra).length ? (
            <p className="text-xs leading-5 wrap-anywhere text-muted-foreground">
              Also sending {Object.keys(draft.extra).join(", ")}. Switch to JSON to edit.
            </p>
          ) : null}
          {invalid ? (
            <p className="text-sm font-medium text-red-700" role="alert">
              Fix {invalid === 1 ? "1 input" : `${invalid} inputs`} before running.
            </p>
          ) : null}
        </>
      ) : (
        <Field
          error={editor.jsonError ?? undefined}
          hint={
            noInputs
              ? "This operation declares no input fields. Leave {} or add arguments as JSON."
              : undefined
          }
          label="Arguments (JSON)"
        >
          {(props) => (
            <textarea
              {...props}
              className="field"
              onChange={(e) => editor.setText(e.target.value)}
              rows={Math.min(16, Math.max(3, editor.text.split("\n").length + 1))}
              spellCheck={false}
              value={editor.text}
            />
          )}
        </Field>
      )}
    </div>
  );
}

function Fields({
  fields,
  draft,
  errors,
  prefix,
  onChange,
}: {
  fields: FormField[];
  draft: Draft;
  errors: FieldErrors;
  prefix: string;
  onChange: (draft: Draft) => void;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const required = fields.filter((f) => f.required);
  const optional = fields.filter((f) => !f.required);
  // Filled fields stay visible; the choice is fixed when the form mounts so typing never reorders it.
  const [pinned] = React.useState(() => {
    const filled = optional.filter((f) => draft.values[f.name] !== undefined).map((f) => f.name);
    const limit = prefix ? 3 : Math.max(filled.length, VISIBLE_OPTIONAL - required.length);
    return new Set(
      [...filled, ...optional.map((f) => f.name).filter((n) => !filled.includes(n))].slice(0, limit)
    );
  });
  const shown = [
    ...required,
    ...optional.filter((f) => expanded || pinned.has(f.name) || draft.values[f.name] !== undefined),
  ];
  const hidden = optional.filter(
    (f) => !pinned.has(f.name) && draft.values[f.name] === undefined
  ).length;
  const set = (name: string, value: string | Draft) => {
    const extra = { ...draft.extra };
    delete extra[name];
    onChange({ ...draft, values: { ...draft.values, [name]: value }, extra });
  };
  const toggled = [...optional].some((f) => !pinned.has(f.name));
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className={prefix ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        {shown.map((field) => (
          <Control
            draft={draft.values[field.name]}
            error={errors[prefix + field.name]}
            errors={errors}
            field={field}
            key={field.name}
            onChange={(value) => set(field.name, value)}
            path={prefix + field.name}
          />
        ))}
      </div>
      {toggled && (expanded || hidden > 0) ? (
        <button
          aria-expanded={expanded}
          className="text-link self-start text-sm"
          onClick={() => setExpanded(!expanded)}
          type="button"
        >
          {expanded
            ? "Show fewer fields"
            : `Show ${hidden} more optional ${hidden === 1 ? "field" : "fields"}`}
        </button>
      ) : null}
    </div>
  );
}

function Control({
  field,
  draft,
  error,
  errors,
  path,
  onChange,
}: {
  field: FormField;
  draft: string | Draft | undefined;
  error: string | undefined;
  errors: FieldErrors;
  path: string;
  onChange: (value: string | Draft) => void;
}) {
  const [open, setOpen] = React.useState(field.required || draft !== undefined);
  const aside = (
    <>
      {field.required ? <span className="text-xs font-medium text-red-700">required</span> : null}
      <span className="font-mono text-xs wrap-anywhere text-syntax-type">{field.typeLabel}</span>
    </>
  );
  if (field.kind === "object") {
    const value = draft && typeof draft !== "string" ? draft : { values: {}, extra: {} };
    return (
      <fieldset className="col-span-full min-w-0 rounded-lg border bg-muted/20 p-3">
        <legend className="flex flex-wrap items-baseline gap-x-2 px-1">
          <span className="font-mono text-[13px] font-medium wrap-anywhere">{field.name}</span>
          {aside}
        </legend>
        {field.description ? (
          <p className="mb-2 text-xs leading-5 text-muted-foreground">{field.description}</p>
        ) : null}
        {open ? (
          <Fields
            draft={value}
            errors={errors}
            fields={field.children!}
            onChange={onChange}
            prefix={`${path}.`}
          />
        ) : (
          <button className="text-link text-sm" onClick={() => setOpen(true)} type="button">
            Edit {field.name}
          </button>
        )}
      </fieldset>
    );
  }
  const value = typeof draft === "string" ? draft : "";
  const hint =
    field.kind === "list" && field.options.length
      ? `${field.description} Choices: ${field.options.slice(0, 8).join(", ")}${field.options.length > 8 ? ", …" : ""}`.trim()
      : field.description;
  const common = { "aria-required": field.required || undefined, name: path };
  return (
    <div className={field.kind === "json" ? "col-span-full min-w-0" : "min-w-0"}>
      <Field aside={aside} error={error} hint={hint || undefined} label={field.name} mono>
        {(props) => {
          if (field.kind === "enum" || field.kind === "boolean") {
            const options: Array<[string, string]> =
              field.kind === "boolean"
                ? [
                    ["true", "true"],
                    ["false", "false"],
                  ]
                : field.options.map((o) => [JSON.stringify(o), String(o)]);
            return (
              <select
                {...props}
                {...common}
                className="field"
                onChange={(e) => onChange(e.target.value)}
                value={value}
              >
                <option value="">
                  {field.placeholder.replace(/"/gu, "") || (field.required ? "Choose…" : "Not set")}
                </option>
                {options.map(([v, text]) => (
                  <option key={v} value={v}>
                    {text}
                  </option>
                ))}
              </select>
            );
          }
          if (field.kind === "json") {
            return (
              <textarea
                {...props}
                {...common}
                className="field"
                onChange={(e) => onChange(e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                spellCheck={false}
                value={value}
              />
            );
          }
          return (
            <input
              {...props}
              {...common}
              autoComplete="off"
              className="field"
              onChange={(e) => onChange(e.target.value)}
              placeholder={field.placeholder}
              spellCheck={false}
              type="text"
              value={value}
            />
          );
        }}
      </Field>
    </div>
  );
}
