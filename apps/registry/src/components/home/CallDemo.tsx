import { ArrowRight, KeyRound, Play, ScrollText, Send, ShieldCheck } from "lucide-react";
import type * as React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useTabs } from "@/components/home/Tabs";
import type { CallExample } from "@/lib/home";
import { withBasePath } from "@/lib/site";
import { cn } from "@/lib/utils";

function Step({
  icon: Icon,
  index,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li
      className="rise relative flex gap-3 pb-4 last:pb-0 [&:last-child>i]:hidden"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <i aria-hidden="true" className="absolute top-7 bottom-0 left-3.5 w-px bg-border" />
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-background text-foreground/70"
      >
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 pt-1">
        <p className="text-sm leading-5 font-medium">{title}</p>
        <p className="mt-0.5 text-[13px] leading-5 text-muted-foreground">{children}</p>
      </div>
    </li>
  );
}

const mono = "font-mono text-xs wrap-anywhere text-foreground/80";

/** Walks through what Registry does with one call. Nothing here is sent. */
export function CallDemo({ examples }: { examples: CallExample[] }) {
  const tabs = useTabs(examples.length);
  const call = examples[tabs.active];
  if (!call) return null;

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border bg-card shadow-float">
      <div
        {...tabs.list}
        aria-label="Example calls"
        className="flex gap-1 overflow-x-auto border-b bg-surface p-1.5 [scrollbar-width:none]"
      >
        {examples.map((example, index) => (
          <button
            {...tabs.tab(index)}
            aria-label={example.name}
            className={cn(
              "flex h-10 min-w-9 flex-auto items-center justify-center gap-2 rounded-[10px] border border-transparent px-1.5 sm:px-2 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-syntax-fn",
              index === tabs.active && "border-border bg-background text-foreground shadow-card"
            )}
            key={example.id}
            title={example.name}
          >
            <BrandLogo icon={example.icon} id={example.id} name={example.name} small />
            {index === tabs.active ? <span className="max-sm:hidden">{example.name}</span> : null}
          </button>
        ))}
      </div>

      <div {...tabs.panel}>
        <div className="border-b px-5 pt-4 pb-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[13px] text-muted-foreground">
              <span className="font-medium text-foreground">{call.task}</span>
              <span className="max-sm:hidden"> · your code or agent</span>
              <span className="sm:hidden"> · {call.name}</span>
            </p>
            <span className="site-pill">{call.read ? "Read" : "Write"}</span>
          </div>
          <pre
            className="code-block rise border-0 bg-transparent p-0 text-[12.5px] sm:text-[13px]"
            data-static
            key={call.id}
          >
            <code dangerouslySetInnerHTML={{ __html: call.code }} />
          </pre>
        </div>

        <div className="bg-surface px-5 py-4">
          <p className="mb-3.5 flex items-center gap-2 text-[13px] font-medium">
            <img
              alt=""
              className="size-5 rounded-[5px]"
              height="20"
              src={withBasePath("/icon-192.png")}
              width="20"
            />
            What Registry does
          </p>
          <ol key={call.id}>
            <Step icon={ShieldCheck} index={0} title="Checks permission">
              {call.read
                ? "Read-only and full access both allow it."
                : "Allowed only with full access. Read-only callers are refused."}
            </Step>
            <Step icon={KeyRound} index={1} title="Adds your key on the server">
              <span className={mono}>{call.credential}</span>
            </Step>
            <Step icon={Send} index={2} title={`Calls ${call.name}`}>
              <span className={mono}>{call.request}</span>
            </Step>
            <Step icon={ScrollText} index={3} title="Logs the call">
              Who called, which operation, the outcome, and how long it took.
            </Step>
          </ol>
        </div>

        <div className="flex min-h-13 items-center justify-between gap-3 border-t px-5 py-2.5 text-[13px]">
          <span className="text-muted-foreground">Example call</span>
          {call.tryHref ? (
            <a className="more-link text-[13px]" href={call.tryHref}>
              <Play aria-hidden="true" className="size-3.5! translate-x-0!" />
              Run it live
            </a>
          ) : (
            <a className="more-link text-[13px]" href={call.href}>
              See the docs <ArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
