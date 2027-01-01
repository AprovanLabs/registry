import { BrandLogo } from "@/components/BrandLogo";
import { VerificationBadge } from "@/components/VerificationBadge";
import type { ApiCardData } from "@/lib/browse";
import { AUTH_LABELS } from "@/lib/categories";
import { apiHref } from "@/lib/site";

/** One API in a grid. `detailed` adds the facts the catalog filters on. */
export function ApiCard({ api, detailed }: { api: ApiCardData; detailed?: boolean }) {
  return (
    <a className="card-link" href={apiHref(api.id)}>
      <span className="flex items-center gap-3">
        <BrandLogo icon={api.icon} id={api.id} name={api.name} />
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em]">
            {api.name}
          </span>
          <span className="block text-xs text-muted-foreground tabular-nums">
            {api.operations.toLocaleString("en-US")}{" "}
            {api.operations === 1 ? "operation" : "operations"}
          </span>
        </span>
      </span>
      <span className="line-clamp-2 text-sm leading-[1.55] text-muted-foreground">
        {api.summary}
      </span>
      <span className="mt-auto flex min-h-6 flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1">
        <VerificationBadge quiet status={api.status} />
        {detailed ? (
          <span className="ml-auto flex flex-wrap gap-1">
            {api.auth ? (
              <span className="site-pill">{AUTH_LABELS[api.auth] ?? api.auth}</span>
            ) : null}
            {api.guides ? (
              <span className="site-pill">
                {api.guides} {api.guides === 1 ? "guide" : "guides"}
              </span>
            ) : null}
            {api.interfaces.map((id) => (
              <span className="site-pill font-mono" key={id}>
                {id}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    </a>
  );
}
