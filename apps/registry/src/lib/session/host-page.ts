/** Applies the host session to the static parts of a page. */
import { sharedHostSession } from "./host";
import { accountHref } from "@/lib/site";

export function followHostSession(): void {
  const store = sharedHostSession();
  const apply = () => {
    document.documentElement.dataset.sessionState = store.get().state.status;
  };
  store.subscribe(apply);
  apply();

  // Static Connect links can't know the current URL, so add it here.
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[href]")) {
    const url = new URL(link.href);
    if (
      url.origin === window.location.origin &&
      url.pathname === accountHref() &&
      url.searchParams.has("provider") &&
      !url.searchParams.has("return")
    ) {
      url.searchParams.set("return", window.location.pathname + window.location.search);
      link.href = url.pathname + url.search;
    }
  }
}
