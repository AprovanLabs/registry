import type { ToolError } from "@utdk/protocol";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { toToolError } from "@/lib/errors";

/** A labelled control. The hint and error are attached for screen readers. */
export function Field({
  label,
  hint,
  error,
  optional,
  mono,
  aside,
  children,
}: {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: string | undefined;
  optional?: boolean;
  mono?: boolean;
  aside?: React.ReactNode;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
  }) => React.ReactNode;
}) {
  const id = React.useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <label
          className={`text-sm font-medium wrap-anywhere ${mono ? "font-mono text-[13px]" : ""}`}
          htmlFor={id}
        >
          {label}
        </label>
        {optional ? <span className="text-xs text-muted-foreground">optional</span> : null}
        {aside}
      </div>
      {children({
        id,
        ...(described ? { "aria-describedby": described } : {}),
        ...(error ? { "aria-invalid": true } : {}),
      })}
      {error ? (
        <p className="text-xs font-medium wrap-anywhere text-red-700" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
      {hint ? (
        <p className="text-xs leading-5 wrap-anywhere text-muted-foreground" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** A button that asks for a second click before a destructive action. */
export function ConfirmButton({
  label,
  name,
  onConfirm,
  disabled,
}: {
  label: string;
  name: string;
  onConfirm: () => void;
  disabled?: boolean;
}) {
  const [armed, setArmed] = React.useState(false);
  React.useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 5000);
    return () => clearTimeout(timer);
  }, [armed]);
  return (
    <Button
      aria-label={`${armed ? "Confirm" : label} ${name}`}
      disabled={disabled}
      onClick={() => {
        if (armed) {
          setArmed(false);
          onConfirm();
        } else setArmed(true);
      }}
      type="button"
      variant={armed ? "destructive" : "ghost"}
    >
      {armed ? "Confirm" : label}
    </Button>
  );
}

/** Runs one mutation at a time and keeps its failure. */
export function useAction() {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<ToolError | null>(null);
  const run = React.useCallback(async (work: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await work();
      return true;
    } catch (reason) {
      setError(toToolError(reason, "invalid_argument"));
      return false;
    } finally {
      setBusy(false);
    }
  }, []);
  return { busy, error, setError, run };
}

/** Loads data once per `load` identity and reloads after mutations. */
export function useResource<T>(load: () => Promise<T>) {
  const [data, setData] = React.useState<T | null>(null);
  const action = useAction();
  const { run } = action;
  const reload = React.useCallback(async () => setData(await load()), [load]);
  React.useEffect(() => {
    void run(reload);
  }, [run, reload]);
  const mutate = (work: () => Promise<unknown>) =>
    run(async () => {
      await work();
      await reload();
    });
  return { data, busy: action.busy, error: action.error, reload, mutate, run };
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed p-8 text-center">
      <p className="font-medium">{title}</p>
      {children ? <p className="mt-1 text-sm text-muted-foreground">{children}</p> : null}
    </div>
  );
}
