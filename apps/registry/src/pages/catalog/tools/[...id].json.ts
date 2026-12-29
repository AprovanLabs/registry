import type { APIRoute } from "astro";
import { CATALOG_VERSION } from "@/lib/catalog";
import { getConnectionIndex, getToolFeed } from "@/lib/flow-data";

/** Tool descriptors for one provider's try-it console. */
export async function getStaticPaths() {
  const { connections } = await getConnectionIndex();
  return connections.filter((c) => c.tryable).map((c) => ({ params: { id: c.id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const feed = await getToolFeed(params.id ?? "");
  if (!feed) throw new Error(`No tools for ${params.id}`);
  return new Response(JSON.stringify({ schemaVersion: CATALOG_VERSION, ...feed }), {
    headers: { "Content-Type": "application/json" },
  });
};
