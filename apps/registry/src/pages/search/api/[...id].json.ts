import type { APIRoute } from "astro";
import { getApiEntries, operationIndex } from "@/lib/apis";
import type { ReferenceIndex } from "@/lib/browse";

/** One API's reference operations, loaded when a visitor expands a reference group. */
export async function getStaticPaths() {
  const entries = (await getApiEntries()).filter((entry) => entry.api.groups.length);
  return operationIndex(entries).map((index, i) => ({
    params: { id: index.id },
    props: {
      ...index,
      titles: entries[i]!.api.groups.map((group) => group.title),
    } satisfies ReferenceIndex,
  }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props), { headers: { "Content-Type": "application/json" } });
