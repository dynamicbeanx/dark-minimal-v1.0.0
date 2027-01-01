import type { APIRoute } from "astro";
import { APIS, CATEGORIES } from "../data/catalog";

const STATIC_PAGES = ["", "about/", "contact/", "privacy/", "terms/"];

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? "https://dynamicbeanx.github.io/dynamicbean-apis/").replace(/\/?$/, "/");
  const paths = [
    ...STATIC_PAGES,
    ...CATEGORIES.map((c) => `category/${c.slug}/`),
    ...APIS.map((a) => `api/${a.slug}/`),
  ];
  const urls = paths
    .map((p) => `  <url><loc>${new URL(p, origin).toString()}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
