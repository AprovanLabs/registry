import { CircleCheck, CircleX } from "lucide-react";
import * as React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  name: string;
  icon: string | null;
  rows: Array<{ operation: string; read: boolean }>;
};

const LEVELS = [
  { id: "read", label: "Read only" },
  { id: "all", label: "Full access" },
] as const;

/** Shows which operations each access level admits. */
export function AccessDemo({ id, name, icon, rows }: Props) {
  const [level, setLevel] = React.useState<"read" | "all">("read");
  return (
    <div className="overflow-hidden rounded-xl border bg-background shadow-lift">
      <div className="flex flex-wrap items-center gap-2.5 border-b px-4 py-3 text-sm">
        <BrandLogo icon={icon} id={id} name={name} small />
        <span className="font-medium">{name}</span>
        <div aria-label="Access level" className="tabs ml-auto" role="group">
          {LEVELS.map((item) => (
            <button
              aria-pressed={level === item.id}
              className="tab h-7"
              key={item.id}
              onClick={() => setLevel(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <ul aria-live="polite" className="divide-y text-[13px]">
        {rows.map((row) => {
          const allowed = level === "all" || row.read;
          const Icon = allowed ? CircleCheck : CircleX;
          return (
            <li className="flex items-center justify-between gap-3 px-4 py-3" key={row.operation}>
              <code className="truncate">{row.operation}</code>
              <span
                className={cn(
                  "flex shrink-0 items-center gap-1.5 transition-colors",
                  allowed ? "text-emerald-700" : "text-rose-700"
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {allowed ? "Allowed" : "Refused"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
