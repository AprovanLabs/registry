import type * as React from "react";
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
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs whitespace-nowrap ${TONE_CLASS[tone]}`}
      title={title}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const { label, tone, explanation } = VERIFICATION[status];
  return (
    <ToneBadge title={explanation} tone={tone}>
      {label}
    </ToneBadge>
  );
}
