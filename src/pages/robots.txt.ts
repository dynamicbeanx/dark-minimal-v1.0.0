import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "../config/site";

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? SITE_ORIGIN).replace(/\/?$/, "/");
  const basePath = new URL(origin).pathname.replace(/\/?$/, "/");
  const body = [
    "User-agent: *",
    `Allow: ${basePath}`,
    `Disallow: ${basePath}search/`,
    `Disallow: ${basePath}search-index.json`,
    "",
    `Sitemap: ${new URL("sitemap.xml", origin).toString()}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
