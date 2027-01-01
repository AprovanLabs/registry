import type * as React from "react";
import { cn } from "@/lib/utils";
import { TONE_CLASS, VERIFICATION, type Tone, type VerificationStatus } from "@/lib/verification";

export function ToneBadge({
  tone,
  children,
  title,
}: {
  tone: Tone;
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-1.5 py-px text-xs font-medium whitespace-nowrap ${TONE_CLASS[tone]}`}
      title={title}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

const DOT_CLASS: Record<Tone, string> = {
  good: "bg-emerald-500",
  ok: "bg-sky-500",
  neutral: "bg-zinc-400",
  bad: "bg-red-500",
};

/** `quiet` drops the fill, for lists where many badges sit together. */
export function VerificationBadge({
  status,
  quiet,
}: {
  status: VerificationStatus;
  quiet?: boolean;
}) {
  const { label, tone, explanation } = VERIFICATION[status];
  if (quiet) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-xs whitespace-nowrap",
          tone === "bad" ? "text-red-700" : "text-muted-foreground"
        )}
        title={explanation}
      >
        <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_CLASS[tone])} />
        {label}
      </span>
    );
  }
  return (
    <ToneBadge title={explanation} tone={tone}>
      {label}
    </ToneBadge>
  );
}
