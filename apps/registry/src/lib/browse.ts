/** Client-safe API browsing and search. */
import type { CategoryId } from "@/lib/categories";
import type { VerificationStatus } from "@/lib/verification";

export type ApiCardData = {
  id: string;
  name: string;
  icon: string | null;
  summary: string;
  category: CategoryId;
  operations: number;
  auth: string | null;
  status: VerificationStatus;
  guides: number;
  interfaces: string[];
};

/** Compact operation index: one row per reference group. */
export type OperationIndex = Array<{
  id: string;
  groups: Array<[slug: string, operations: Array<[string, string]>]>;
}>;

export type OperationHit = {
  id: string;
  slug: string;
  operation: string;
  summary: string;
  score: number;
};

export type BrowseFilters = {
  query: string;
  category: CategoryId | "all";
  auth: string;
  status: string;
  guides: boolean;
};

const normalize = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export const terms = (query: string) => normalize(query).split(" ").filter(Boolean);

function score(fields: Array<[string, number]>, query: string[]): number {
  let total = 0;
  for (const term of query) {
    let best = 0;
    for (const [field, weight] of fields) {
      if (field.includes(term))
        best = Math.max(best, field.startsWith(term) ? weight * 1.5 : weight);
    }
    if (best === 0) return 0;
    total += best;
  }
  return total;
}

export function filterApis(apis: ApiCardData[], filters: BrowseFilters): ApiCardData[] {
  const query = terms(filters.query);
  const kept = apis.filter(
    (api) =>
      (filters.category === "all" || api.category === filters.category) &&
      (filters.auth === "all" || api.auth === filters.auth) &&
      (filters.status === "all" || api.status === filters.status) &&
      (!filters.guides || api.guides > 0)
  );
  if (!query.length) return kept;
  return kept
    .map((api) => ({
      api,
      score: score(
        [
          [normalize(`${api.name} ${api.id}`), 10],
          [normalize(api.summary), 3],
          [normalize(`${api.category} ${api.interfaces.join(" ")}`), 2],
        ],
        query
      ),
    }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.api);
}

export type PreparedIndex = Array<
  Omit<OperationHit, "score"> & { fields: Array<[string, number]> }
>;

export function prepareIndex(index: OperationIndex, names: Map<string, string>): PreparedIndex {
  return index.flatMap(({ id, groups }) => {
    const owner = normalize(`${names.get(id) ?? ""} ${id}`);
    return groups.flatMap(([slug, operations]) =>
      operations.map(([operation, summary]) => ({
        id,
        slug,
        operation,
        summary,
        fields: [
          [normalize(operation), 6],
          [normalize(summary), 3],
          [owner, 1],
        ] as Array<[string, number]>,
      }))
    );
  });
}

export function searchOperations(
  index: PreparedIndex,
  query: string,
  allowed: Set<string>,
  limit = 12
): OperationHit[] {
  const wanted = terms(query);
  if (!wanted.length) return [];
  const hits: OperationHit[] = [];
  for (const { fields, ...hit } of index) {
    if (!allowed.has(hit.id)) continue;
    const value = score(fields, wanted);
    // Require at least one term to match the operation itself.
    if (
      value > 0 &&
      wanted.some((term) => fields[0]![0].includes(term) || fields[1]![0].includes(term))
    ) {
      hits.push({ ...hit, score: value - hit.operation.length / 1000 });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  // Spread results so one large API does not fill the whole list.
  const perApi = new Map<string, number>();
  const first: OperationHit[] = [];
  const rest: OperationHit[] = [];
  for (const hit of hits) {
    const seen = perApi.get(hit.id) ?? 0;
    perApi.set(hit.id, seen + 1);
    (seen < 3 ? first : rest).push(hit);
  }
  return [...first, ...rest].slice(0, limit);
}

export type ReferenceIndex = OperationIndex[number] & { titles: string[] };
