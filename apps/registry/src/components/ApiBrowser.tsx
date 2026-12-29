import { SearchIcon } from "lucide-react";
import * as React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { VerificationBadge } from "@/components/VerificationBadge";
import {
  filterApis,
  prepareIndex,
  searchOperations,
  type ApiCardData,
  type BrowseFilters,
  type OperationIndex,
  type PreparedIndex,
} from "@/lib/browse";
import { AUTH_LABELS, CATEGORIES, type CategoryId } from "@/lib/categories";
import { apiHref, docHref, operationAnchor, withBasePath } from "@/lib/site";
import { cn } from "@/lib/utils";
import { isVerificationStatus, VERIFICATION } from "@/lib/verification";

const DEFAULTS: BrowseFilters = {
  query: "",
  category: "all",
  auth: "all",
  status: "all",
  guides: false,
};

function readUrl(): BrowseFilters {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const auth = params.get("auth");
  const status = params.get("status");
  return {
    query: params.get("q") ?? "",
    category: CATEGORIES.some((c) => c.id === category) ? (category as CategoryId) : "all",
    auth: auth && auth in AUTH_LABELS ? auth : "all",
    status: isVerificationStatus(status) ? status : "all",
    guides: params.get("guides") === "1",
  };
}

function writeUrl(filters: BrowseFilters) {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("q", filters.query.trim());
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.auth !== "all") params.set("auth", filters.auth);
  if (filters.status !== "all") params.set("status", filters.status);
  if (filters.guides) params.set("guides", "1");
  const search = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
}

function Card({ api }: { api: ApiCardData }) {
  return (
    <a className="card-link" href={apiHref(api.id)}>
      <span className="flex items-center gap-3">
        <BrandLogo icon={api.icon} id={api.id} name={api.name} />
        <span className="min-w-0">
          <span className="block truncate font-medium">{api.name}</span>
          <span className="block text-xs text-muted-foreground">
            {api.operations.toLocaleString("en-US")}{" "}
            {api.operations === 1 ? "operation" : "operations"}
          </span>
        </span>
      </span>
      <span className="line-clamp-2 text-sm leading-6 text-muted-foreground">{api.summary}</span>
      <span className="mt-auto flex flex-wrap gap-1.5 pt-1">
        <VerificationBadge status={api.status} />
        {api.auth ? <span className="site-pill">{AUTH_LABELS[api.auth] ?? api.auth}</span> : null}
        {api.guides ? <span className="site-pill">{api.guides} guides</span> : null}
        {api.interfaces.map((id) => (
          <span className="site-pill font-mono" key={id}>
            {id}
          </span>
        ))}
      </span>
    </a>
  );
}

export function ApiBrowser({ apis }: { apis: ApiCardData[] }) {
  const [filters, setFilters] = React.useState<BrowseFilters>(DEFAULTS);
  const [index, setIndex] = React.useState<PreparedIndex | null>(null);
  const [indexError, setIndexError] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const loading = React.useRef(false);
  const names = React.useMemo(() => new Map(apis.map((api) => [api.id, api.name])), [apis]);

  const update = (patch: Partial<BrowseFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    writeUrl(next);
  };

  React.useEffect(() => {
    setFilters(readUrl());
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(target.tagName)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    const onHash = () => {
      if (window.location.hash === "#search") {
        inputRef.current?.focus();
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    onHash();
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const loadIndex = React.useCallback(() => {
    if (loading.current) return;
    loading.current = true;
    fetch(withBasePath("/search/operations.json"))
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<OperationIndex>;
      })
      .then((data) => setIndex(prepareIndex(data, names)))
      .catch(() => setIndexError(true));
  }, [names]);

  const query = filters.query.trim();
  const searching = query.length >= 2;
  React.useEffect(() => {
    if (searching) loadIndex();
  }, [searching, loadIndex]);

  const deferred = React.useDeferredValue(query);
  const results = React.useMemo(() => filterApis(apis, filters), [apis, filters]);
  const hits = React.useMemo(() => {
    if (!index || deferred.length < 2) return [];
    const allowed = new Set(filterApis(apis, { ...filters, query: "" }).map((api) => api.id));
    return searchOperations(index, deferred, allowed);
  }, [index, deferred, apis, filters]);

  const counts = new Map<CategoryId, number>();
  for (const api of apis) counts.set(api.category, (counts.get(api.category) ?? 0) + 1);
  const categories = CATEGORIES.filter((category) => counts.has(category.id));
  const authKinds = Object.keys(AUTH_LABELS).filter((kind) =>
    apis.some((api) => api.auth === kind)
  );
  const statuses = Object.keys(VERIFICATION).filter((s): s is keyof typeof VERIFICATION =>
    apis.some((api) => api.status === s)
  );
  const grouped = !query && filters.category === "all";
  const filtering =
    filters.category !== "all" ||
    filters.auth !== "all" ||
    filters.status !== "all" ||
    filters.guides ||
    Boolean(query);

  const chip = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
      active
        ? "border-foreground bg-foreground text-background"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    );

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative min-w-0 flex-1" role="search">
            <label className="sr-only" htmlFor="search">
              Search APIs and operations
            </label>
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              autoComplete="off"
              className="h-11 w-full scroll-mt-24 rounded-lg border border-foreground/15 bg-background pr-12 pl-10 text-sm outline-none focus-visible:border-syntax-fn focus-visible:ring-2 focus-visible:ring-syntax-fn/30"
              id="search"
              onChange={(event) => update({ query: event.target.value })}
              onFocus={loadIndex}
              placeholder="Search APIs and operations"
              ref={inputRef}
              type="search"
              value={filters.query}
            />
            {query ? null : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border px-1.5 text-xs text-muted-foreground sm:block"
              >
                /
              </kbd>
            )}
          </div>
          <div className="flex flex-wrap gap-3 sm:flex-nowrap">
            <label className="sr-only" htmlFor="auth-filter">
              Authentication
            </label>
            <select
              className="h-11 min-w-0 flex-1 basis-36 rounded-lg border border-foreground/15 bg-background px-3 text-sm sm:flex-none sm:basis-auto"
              id="auth-filter"
              onChange={(event) => update({ auth: event.target.value })}
              value={filters.auth}
            >
              <option value="all">Any authentication</option>
              {authKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {AUTH_LABELS[kind]}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="status-filter">
              Verification status
            </label>
            <select
              className="h-11 min-w-0 flex-1 basis-36 rounded-lg border border-foreground/15 bg-background px-3 text-sm sm:flex-none sm:basis-auto"
              id="status-filter"
              onChange={(event) => update({ status: event.target.value })}
              value={filters.status}
            >
              <option value="all">Any status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {VERIFICATION[status].label}
                </option>
              ))}
            </select>
            <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-foreground/15 px-3 text-sm">
              <input
                checked={filters.guides}
                className="size-4 accent-foreground"
                onChange={(event) => update({ guides: event.target.checked })}
                type="checkbox"
              />
              Has guides
            </label>
          </div>
        </div>
        <div
          aria-label="Categories"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="group"
        >
          <button
            aria-pressed={filters.category === "all"}
            className={chip(filters.category === "all")}
            onClick={() => update({ category: "all" })}
            type="button"
          >
            All <span className="text-xs">{apis.length}</span>
          </button>
          {categories.map((category) => (
            <button
              aria-pressed={filters.category === category.id}
              className={chip(filters.category === category.id)}
              key={category.id}
              onClick={() => update({ category: category.id })}
              type="button"
            >
              {category.label} <span className="text-xs">{counts.get(category.id)}</span>
            </button>
          ))}
        </div>
        <div className="flex min-h-6 items-center gap-3 text-sm text-muted-foreground">
          <p aria-live="polite">
            {results.length} {results.length === 1 ? "API" : "APIs"}
            {searching && hits.length > 0
              ? ` · ${hits.length} top operation ${hits.length === 1 ? "match" : "matches"}`
              : ""}
          </p>
          {filtering ? (
            <button
              className="font-medium text-syntax-fn hover:underline"
              onClick={() => update(DEFAULTS)}
              type="button"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {grouped ? (
        categories.map((category) => {
          const items = results.filter((api) => api.category === category.id);
          if (!items.length) return null;
          return (
            <section
              aria-labelledby={`category-${category.id}`}
              className="flex flex-col gap-3"
              key={category.id}
            >
              <h2 className="text-lg font-semibold tracking-tight" id={`category-${category.id}`}>
                {category.label}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((api) => (
                  <Card api={api} key={api.id} />
                ))}
              </div>
            </section>
          );
        })
      ) : results.length ? (
        <section aria-label="Matching APIs" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((api) => (
            <Card api={api} key={api.id} />
          ))}
        </section>
      ) : null}

      {searching && !(results.length && ((index && !hits.length) || indexError)) ? (
        <section aria-labelledby="operations-heading" className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold tracking-tight" id="operations-heading">
            Operations
          </h2>
          {indexError ? (
            <p className="text-sm text-muted-foreground">
              Operation search could not load. Reload to try again.
            </p>
          ) : !index ? (
            <p className="text-sm text-muted-foreground">Searching operations…</p>
          ) : hits.length ? (
            <ul className="divide-y overflow-hidden rounded-xl border">
              {hits.map((hit) => (
                <li key={`${hit.id}.${hit.operation}`}>
                  <a
                    className="flex min-w-0 flex-col gap-0.5 px-4 py-3 hover:bg-muted/50"
                    href={docHref(hit.id, `reference/${hit.slug}`, operationAnchor(hit.operation))}
                  >
                    <span className="font-mono text-sm wrap-anywhere">
                      <span className="text-muted-foreground">{names.get(hit.id)} · </span>
                      {hit.operation}
                    </span>
                    <span className="line-clamp-1 text-sm text-muted-foreground">
                      {hit.summary}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No operations match “{query}”.</p>
          )}
        </section>
      ) : null}

      {!results.length && !(searching && !indexError && (!index || hits.length)) ? (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <h2 className="font-medium">No APIs found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different search or clear the filters.
          </p>
        </div>
      ) : null}
    </div>
  );
}
