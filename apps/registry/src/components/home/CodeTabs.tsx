import { ArrowRight } from "lucide-react";
import { useTabs } from "@/components/home/Tabs";

export type CodeSample = {
  label: string;
  note: string;
  /** Highlighted HTML. */
  code: string;
  href: string;
  action: string;
};

export function CodeTabs({ label, samples }: { label: string; samples: CodeSample[] }) {
  const tabs = useTabs(samples.length);
  const sample = samples[tabs.active]!;
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border bg-card shadow-lift">
      <div className="border-b p-2">
        <div {...tabs.list} aria-label={label} className="tabs">
          {samples.map((item, index) => (
            <button {...tabs.tab(index)} className="tab" key={item.label}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div {...tabs.panel}>
        <pre
          className="code-block rise min-h-72 rounded-none border-0 p-5 text-[12.5px]"
          data-static
          key={sample.label}
          tabIndex={0}
        >
          <code dangerouslySetInnerHTML={{ __html: sample.code }} />
        </pre>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-5 py-3.5 text-[13px]">
          <p className="text-muted-foreground">{sample.note}</p>
          <a className="more-link text-[13px]" href={sample.href}>
            {sample.action} <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
