import type { APIRoute } from "astro";
import { getApiEntries, operationIndex } from "@/lib/apis";

/** Operation search index for the API browser, fetched when a visitor starts searching. */
export const GET: APIRoute = async () =>
  new Response(JSON.stringify(operationIndex(await getApiEntries())), {
    headers: { "Content-Type": "application/json" },
  });
