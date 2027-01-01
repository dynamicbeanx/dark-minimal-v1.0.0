import type { APIRoute } from "astro";
import { OWNER, SITE_ORIGIN, SOCIALS } from "../config/site";
import { TOTAL_APIS, TOTAL_CATEGORIES } from "../data/catalog";

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? SITE_ORIGIN).replace(/\/?$/, "/");
  const url = (path: string) => new URL(path, origin).toString();
  const socialLines = SOCIALS.map((s) => `- [${s.label}](${s.href}) — ${s.handle}`).join("\n");

  const body = `# Dynamicbean APIs

> A free public API directory built with Astro and Tailwind CSS. ${TOTAL_APIS.toLocaleString()} free APIs across ${TOTAL_CATEGORIES} categories, each with a dedicated canonical page, Schema.org structured data, and a real link to official documentation.

Owned and operated by ${OWNER.name} (${OWNER.brand} — ${OWNER.handle}), ${OWNER.role}. Every API listing is compiled into the Dynamicbean APIs catalogue; no invented endpoints, demo URLs or placeholder links.

## Key pages

- [Directory home](${url("")}) — search, category index, featured keyless APIs, FAQ
- [Category index](${url("#categories")}) — all ${TOTAL_CATEGORIES} topic categories
- [Search](${url("search/")}) — client-side full-catalogue search (noindex)
- [About](${url("about/")}) — owner, official accounts and disclaimer
- [Contact](${url("contact/")}) — issue tracker and corrections
- [Privacy policy](${url("privacy/")})
- [Terms of service](${url("terms/")})
- [XML sitemap](${url("sitemap.xml")}) — all canonical URLs

## Official accounts (${OWNER.brand} — ${OWNER.handle})

${socialLines}

## Stack

- Astro 7 — static pre-rendering of 2,900+ pages
- Tailwind CSS 3 — dark minimal styling
- TypeScript — strict type checking via astro check
- Sharp — Open Graph PNG generation
- pnpm — package manager

## SEO implementation

- Unique title and 150–160 character meta description per API and category page
- Canonical link on every page, driven by SITE_URL in astro.config.mjs / src/config/site.ts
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
