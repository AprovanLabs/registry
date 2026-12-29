import type { APIRoute } from "astro";
import { CATALOG_VERSION } from "@/lib/catalog";
import { getConnectionIndex } from "@/lib/flow-data";

/** Providers a visitor can connect, with their declared credential fields. */
export const GET: APIRoute = async () =>
  new Response(
    JSON.stringify({ schemaVersion: CATALOG_VERSION, ...(await getConnectionIndex()) }),
    {
      headers: { "Content-Type": "application/json" },
    }
  );
