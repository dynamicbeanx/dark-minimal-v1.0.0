import type { APIRoute } from "astro";
import { APIS, CATEGORIES } from "../data/catalog";

interface CompactApi {
  s: string; // slug
  n: string; // name
  d: string; // description
  c: string; // category name
  a: number; // 0 = no auth, 1 = auth required
  h: string; // https
  o: string; // cors
}

const index: CompactApi[] = APIS.map((api) => ({
  s: api.slug,
  n: api.name,
  d: api.description,
  c: api.categoryName,
  a: api.auth === "No" ? 0 : 1,
  h: api.https,
  o: api.cors,
}));

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ categories: CATEGORIES.map((c) => c.name), apis: index }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
