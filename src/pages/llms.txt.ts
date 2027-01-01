import type { APIRoute } from "astro";
import { SITE } from "../config/site";
import { TOTAL_APIS, TOTAL_CATEGORIES } from "../data/catalog";

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? "https://dynamicbeanx.github.io/dynamicbean-apis/").replace(
    /\/?$/,
    "/",
  );
  const url = (path: string) => new URL(path, origin).toString();

  const body = `# ${SITE.name}

> A free public API directory built with Astro and Tailwind CSS. ${TOTAL_APIS.toLocaleString()} free APIs across ${TOTAL_CATEGORIES} categories, each with a dedicated canonical page, Schema.org structured data, and a real link to official documentation.

Data is extracted from ${SITE.source} (MIT License) by scripts/extract-apis.py into src/data/apis.json. No invented endpoints, demo URLs or placeholder links.

## Key pages

- [Directory home](${url("")}) — search, category index, featured keyless APIs, FAQ
- [Category index](${url("#categories")}) — all ${TOTAL_CATEGORIES} topic categories
- [Search](${url("search/")}) — client-side full-catalogue search (noindex)
- [About](${url("about/")}) — data source, page structure and disclaimer
- [Contact](${url("contact/")}) — issue tracker and upstream corrections
- [Privacy policy](${url("privacy/")})
- [Terms of service](${url("terms/")})
- [XML sitemap](${url("sitemap.xml")}) — all canonical URLs

## Stack

- Astro 7 — static pre-rendering of 2,900+ pages
- Tailwind CSS 3 — dark minimal styling
- TypeScript — strict type checking via astro check
- Sharp — Open Graph PNG generation
- pnpm — package manager

## SEO implementation

- Unique title and 150–160 character meta description per API and category page
- Canonical link on every page, driven by SITE_URL in astro.config.mjs
- JSON-LD: WebSite + SearchAction, CollectionPage, SoftwareApplication (price 0), FAQPage, BreadcrumbList
- Static XML sitemap and robots.txt
- Descriptive H1/H2 hierarchy, direct answer in the first paragraph, semantic HTML tables
- Internal links from home -> category -> API -> related APIs, with no orphan pages
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
