import * as React from "react";
import { hostForwardTarget } from "@/lib/session/host";
import { useCatalogSession } from "@/lib/session/use-session";
import { withBasePath } from "@/lib/site";

/** `/account/` in host mode: sends the visitor on to the host's account or connect page. */
export function HostForward() {
  const { state } = useCatalogSession();
  const target = hostForwardTarget(state, window.location.href, document.referrer);

  React.useEffect(() => {
    if (target) window.location.replace(target);
  }, [target]);

  return (
    <div className="flex flex-col items-start gap-4 text-sm text-muted-foreground">
      <p role="status">Opening your account…</p>
      <div className="flex flex-wrap gap-2">
        {target ? (
          <a className="site-btn site-btn-primary site-btn-sm" href={target}>
            Continue
          </a>
        ) : null}
        <a className="site-btn site-btn-secondary site-btn-sm" href={withBasePath("/apis/")}>
          Browse APIs
        </a>
      </div>
    </div>
  );
}
