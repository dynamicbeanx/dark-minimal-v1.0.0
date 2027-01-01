import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? "https://dynamicbeanx.github.io/dynamicbean-apis/").replace(
    /\/?$/,
    "/",
  );
  const basePath = new URL(origin).pathname.replace(/\/?$/, "/");
  const body = [
    "User-agent: *",
    `Allow: ${basePath}`,
    `Disallow: ${basePath}search/`,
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
