/** Client-safe view of the verification report in `data/verification.json`. */

export type VerificationStatus =
  | "live-verified"
  | "reachable"
  | "conformant"
  | "failed"
  | "broken"
  | "unchecked";

export type OperationStatus = "conformant" | "live-verified" | "live-failed" | "failed";

export type Tone = "good" | "ok" | "neutral" | "bad";

export const VERIFICATION: Record<
  VerificationStatus,
  { label: string; tone: Tone; explanation: string }
> = {
  "live-verified": {
    label: "Live verified",
    tone: "good",
    explanation: "Read operations succeeded against the real API.",
  },
  reachable: {
    label: "Reachable",
    tone: "ok",
    explanation: "Every operation builds a valid request and the real API host answered.",
  },
  conformant: {
    label: "Request-checked",
    tone: "neutral",
    explanation: "Every operation builds a valid request in offline checks.",
  },
  failed: {
    label: "Checks failing",
    tone: "bad",
    explanation: "One or more verification checks failed.",
  },
  broken: {
    label: "Known issue",
    tone: "bad",
    explanation: "This API has a known issue that stops it from working.",
  },
  unchecked: {
    label: "Not checked yet",
    tone: "neutral",
    explanation: "No verification results are recorded for this API.",
  },
};

export const OPERATION_VERIFICATION: Record<OperationStatus, { label: string; tone: Tone }> = {
  "live-verified": { label: "Live verified", tone: "good" },
  conformant: { label: "Request-checked", tone: "neutral" },
  "live-failed": { label: "Live check failed", tone: "bad" },
  failed: { label: "Check failed", tone: "bad" },
};

export const TONE_CLASS: Record<Tone, string> = {
  good: "border-emerald-600/15 bg-emerald-50 text-emerald-800",
  ok: "border-sky-600/15 bg-sky-50 text-sky-800",
  neutral: "border-transparent bg-muted text-muted-foreground",
  bad: "border-red-600/15 bg-red-50 text-red-800",
};

export type VerificationRow = { label: string; result: string; tone: Tone; detail?: string };

export type ProviderVerification = {
  status: VerificationStatus;
  rows: VerificationRow[];
  checkedAt: string | null;
};

type Counts = { operation: string; status: string; detail?: string };

export type ProviderReport = {
  kind?: string;
  status: string;
  conformance?: { status: string; operations: number; failed: number; problems?: string[] };
  reachability?: {
    status: string;
    host?: string;
    reason?: string;
    checkedAt?: string;
    probes?: Array<{ operation: string; httpStatus?: number; error?: string }>;
  };
  live?: { status: string; reason?: string; checkedAt?: string; checks?: Counts[] };
  operations?: Record<string, OperationStatus>;
};

export type VerificationReport = {
  version: number;
  generatedAt?: string;
  providers?: Record<string, ProviderReport>;
  contracts?: {
    checkedAt?: string;
    results?: Record<
      string,
      { implementations?: Record<string, { status: string; cases?: number; detail?: string }> }
    >;
  };
  unregistered?: Record<string, string>;
};

const count = (n: number, noun: string) =>
  `${n.toLocaleString("en-US")} ${noun}${n === 1 ? "" : "s"}`;

export function isVerificationStatus(value: unknown): value is VerificationStatus {
  return typeof value === "string" && Object.hasOwn(VERIFICATION, value);
}

export function summarizeVerification(
  id: string,
  report: VerificationReport | null
): ProviderVerification {
  const entry = report?.providers?.[id];
  if (!entry || !isVerificationStatus(entry.status)) {
    const reason = report?.unregistered?.[id];
    return {
      status: "unchecked",
      checkedAt: null,
      rows: reason
        ? [{ label: "Status", result: "Not registered", tone: "neutral", detail: reason }]
        : [],
    };
  }
  const rows: VerificationRow[] = [];

  const { conformance, reachability, live } = entry;
  if (conformance) {
    const passed = conformance.status === "passed";
    rows.push({
      label: "Offline checks",
      result: passed
        ? `${count(conformance.operations, "operation")} passed`
        : conformance.failed
          ? `${count(conformance.failed, "operation")} failed`
          : "Failed",
      tone: passed ? "good" : "bad",
      ...(conformance.problems?.length ? { detail: conformance.problems[0] } : {}),
    });
  }
  if (reachability) {
    const probe = reachability.probes?.[0];
    const host = reachability.host ?? "The API host";
    const where = probe?.httpStatus
      ? `${host} answered an unauthenticated request (HTTP ${probe.httpStatus}).`
      : host;
    const row: Record<string, Omit<VerificationRow, "label">> = {
      reachable: { result: "Host reachable", tone: "good", detail: where },
      unreachable: {
        result: "Host unreachable",
        tone: "bad",
        detail: reachability.reason ?? probe?.error ?? where,
      },
      "known-broken": {
        result: "Known issue",
        tone: "bad",
        detail: reachability.reason ?? where,
      },
      "not-applicable": {
        result: "Not applicable",
        tone: "neutral",
        ...(reachability.reason ? { detail: reachability.reason } : {}),
      },
    };
    const match = row[reachability.status];
    if (match) rows.push({ label: "Reachability", ...match });
  }
  if (live) {
    const checks = live.checks ?? [];
    const ops = (status: string) =>
      new Set(checks.filter((c) => c.status === status).map((c) => c.operation)).size;
    const failure = checks.find((c) => c.status === "failed");
    if (live.status === "passed") {
      rows.push({
        label: "Live checks",
        result: `${count(ops("passed"), "operation")} passed`,
        tone: "good",
      });
    } else if (live.status === "failed") {
      rows.push({
        label: "Live checks",
        result: `${count(ops("failed"), "operation")} failed`,
        tone: "bad",
        ...(failure
          ? { detail: `${failure.operation}${failure.detail ? `: ${failure.detail}` : ""}` }
          : {}),
      });
    } else {
      rows.push({
        label: "Live checks",
        result: "Not run",
        tone: "neutral",
        ...(checks.length
          ? {
              detail: `${count(checks.length, "check")} planned. They run once test credentials are available.`,
            }
          : live.reason
            ? { detail: live.reason }
            : {}),
      });
    }
  }
  return {
    status: entry.status,
    rows,
    checkedAt: live?.checkedAt ?? reachability?.checkedAt ?? report?.generatedAt ?? null,
  };
}
