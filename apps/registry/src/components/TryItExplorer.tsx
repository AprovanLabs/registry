import { SearchIcon } from "lucide-react";
import * as React from "react";
import { TryItConsole, useTryContext } from "@/components/TryItConsole";
import { terms } from "@/lib/browse";
import { fetchToolFeed, type Connection, type ToolFeed, type TryTool } from "@/lib/flows";
import { cn } from "@/lib/utils";

const PAGE = 80;

/** The try-it console for one known operation, embedded in a docs page. */
export function InlineTryIt({ connection, tool }: { connection: Connection; tool: TryTool }) {
  const context = useTryContext(connection);
  return <TryItConsole connection={connection} context={context} inline tool={tool} />;
}

export function TryItExplorer({ provider }: { provider: string }) {
  const [feed, setFeed] = React.useState<ToolFeed | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [attempt, setAttempt] = React.useState(0);
  React.useEffect(() => {
    setError(null);
    fetchToolFeed(provider).then(setFeed, (reason: unknown) =>
      setError(reason instanceof Error ? reason.message : String(reason))
    );
  }, [provider, attempt]);
  if (error) {
    return (
      <div className="flex flex-col items-start gap-3" role="alert">
        <p className="text-sm text-red-700">{error}</p>
        <button
          className="site-btn site-btn-secondary site-btn-sm"
          onClick={() => setAttempt(attempt + 1)}
          type="button"
        >
          Try again
        </button>
      </div>
    );
  }
  if (!feed) return <p className="text-sm text-muted-foreground">Loading operations…</p>;
  return <Explorer feed={feed} />;
}

function Explorer({ feed }: { feed: ToolFeed }) {
  const context = useTryContext(feed.connection);
  const byName = React.useMemo(() => new Map(feed.tools.map((t) => [t.operation, t])), [feed]);
  const fromUrl = React.useCallback(() => {
    const requested = new URLSearchParams(window.location.search).get("op");
    return requested && byName.has(requested) ? requested : feed.defaultOperation;
  }, [byName, feed]);
  const [active, setActive] = React.useState(fromUrl);
  const [query, setQuery] = React.useState("");
  const [onlyReads, setOnlyReads] = React.useState(false);
  const [limit, setLimit] = React.useState(PAGE);
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const main = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const sync = () => setActive(fromUrl());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [fromUrl]);

  const deferred = React.useDeferredValue(query);
  const groups = React.useMemo(() => {
    const wanted = terms(deferred);
    return feed.groups
      .map((group) => ({
        title: group.title,
        tools: group.operations
          .map((op) => byName.get(op))
          .filter((t): t is TryTool => {
            if (!t || (onlyReads && t.effect !== "observation")) return false;
            if (!wanted.length) return true;
            const haystack = `${terms(t.operation).join(" ")} ${t.operation.toLowerCase()} ${t.summary.toLowerCase()} ${(t.http ?? "").toLowerCase()} ${group.title.toLowerCase()}`;
            return wanted.every((w) => haystack.includes(w));
          }),
      }))
      .filter((g) => g.tools.length);
  }, [feed, byName, deferred, onlyReads]);
  const total = groups.reduce((n, g) => n + g.tools.length, 0);

  let left = limit;
  const visible = groups.flatMap((g) => {
    if (left <= 0) return [];
    const tools = g.tools.slice(0, left);
    left -= tools.length;
    return [{ ...g, tools }];
  });

  function choose(operation: string) {
    setActive(operation);
    setPickerOpen(false);
    window.history.pushState(null, "", `?op=${encodeURIComponent(operation)}`);
    if ((main.current?.getBoundingClientRect().top ?? 0) < 0 || window.innerWidth < 1024) {
      requestAnimationFrame(() => main.current?.scrollIntoView({ block: "start" }));
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <nav
        aria-label="Operations"
        className="panel flex min-w-0 flex-col lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)]"
      >
        <button
          aria-controls="operation-picker"
          aria-expanded={pickerOpen}
          className="flex items-center justify-between gap-3 p-3 text-left text-sm lg:hidden"
          onClick={() => setPickerOpen(!pickerOpen)}
          type="button"
        >
          <span className="min-w-0 truncate font-mono">{active}</span>
          <span className="shrink-0 font-medium text-syntax-fn">
            {pickerOpen ? "Close" : "Change operation"}
          </span>
        </button>
        <div
          className={cn(
            "min-h-0 flex-col",
            pickerOpen ? "flex border-t lg:border-t-0" : "hidden lg:flex"
          )}
          id="operation-picker"
        >
          <div className="flex flex-col gap-2 border-b p-3">
            <div className="relative">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                aria-label="Search operations"
                className="field pl-8!"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(PAGE);
                }}
                placeholder={`Search ${feed.tools.length.toLocaleString("en-US")} operations`}
                type="search"
                value={query}
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                checked={onlyReads}
                className="size-4 accent-foreground"
                onChange={(e) => setOnlyReads(e.target.checked)}
                type="checkbox"
              />
              Read operations only
              <span className="ml-auto">{total.toLocaleString("en-US")}</span>
            </label>
          </div>
          <div className="max-h-[55vh] min-h-0 flex-1 overflow-y-auto p-2 lg:max-h-none">
            {visible.length === 0 ? (
              <p className="p-2 text-sm text-muted-foreground">No operations match.</p>
            ) : null}
            {visible.map((group) => (
              <div className="mb-3" key={group.title}>
                <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                  {group.title}
                </p>
                <ul>
                  {group.tools.map((tool) => (
                    <li key={tool.operation}>
                      <button
                        aria-current={tool.operation === active ? "true" : undefined}
                        className={cn(
                          "flex w-full min-w-0 flex-col gap-0.5 rounded-md px-2 py-1.5 text-left hover:bg-muted",
                          tool.operation === active && "bg-muted"
                        )}
                        onClick={() => choose(tool.operation)}
                        type="button"
                      >
                        <span
                          className={cn(
                            "w-full truncate font-mono text-[13px]",
                            tool.operation === active && "font-semibold text-syntax-fn"
                          )}
                        >
                          {tool.operation}
                        </span>
                        <span className="w-full truncate text-xs text-muted-foreground">
                          {tool.effect === "action" ? "Write · " : ""}
                          {tool.summary}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {total > limit ? (
              <button
                className="text-link px-2 py-2 text-sm"
                onClick={() => setLimit(limit + PAGE * 2)}
                type="button"
              >
                Show more operations
              </button>
            ) : null}
          </div>
        </div>
      </nav>
      <div className="min-w-0 scroll-mt-24" ref={main}>
        <TryItConsole
          connection={feed.connection}
          context={context}
          key={active}
          tool={byName.get(active)!}
        />
      </div>
    </div>
  );
}
