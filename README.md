# Dynamicbean APIs

A free public API directory built with Astro and Tailwind CSS. Every API from the community-curated [public-apis/public-apis](https://github.com/public-apis/public-apis) catalogue gets its own canonical, SEO-ready page with a real link to official documentation.

- **2,856 free APIs** across **51 categories** (1,423 require no authentication)
- **One dedicated page per API** with unique title, meta description, canonical URL, breadcrumbs, FAQ, and Schema.org JSON-LD
- **Category pages** with full static listings, instant filtering, and structured data
- **Client-side search** over a compact JSON index — no backend, no tracking scripts
- **Free tag** on the site, cards, detail pages, and social/Open Graph image
- **XML sitemap** and `robots.txt` generated for every canonical URL

## Data source and link policy

All API names, descriptions, documentation URLs, authentication, HTTPS and CORS values are extracted from [public-apis/public-apis](https://github.com/public-apis/public-apis) (MIT License) by `scripts/extract-apis.py` into `src/data/apis.json`. On the website itself, the source credits link to our fork, [dynamicbeanx/public-apis](https://github.com/dynamicbeanx/public-apis) (`SITE.source` in `src/config/site.ts`).

No demo links, placeholder URLs or invented endpoints are generated. Every external API link is copied verbatim from the upstream catalogue, and the only repository links on the site point to this repository and the upstream source.

## Getting started

Requires Node.js >= 20 and pnpm >= 9.

```bash
pnpm install
pnpm dev
```

Build and preview the static site:

```bash
pnpm build
pnpm preview
```

## Configuration

`astro.config.mjs` sets the canonical origin and base path used by canonical tags, the sitemap, Open Graph URLs and `robots.txt`:

- Default `site`: `https://dynamicbeanx.github.io/dynamicbean-apis/`
- Default `base`: `/dynamicbean-apis`

When connecting a custom domain, set environment variables at build time, for example:

```bash
SITE_URL=https://your-domain.example/ SITE_BASE=/ pnpm build
```

Update `SITE.name`, `SITE.repository` and `SITE.issues` in `src/config/site.ts` if the brand or repository location changes.

## Refreshing API data

```bash
python3 scripts/extract-apis.py
```

The script parses the upstream `README.md` (expected at `/tmp/public-apis-readme.md`; change `README` at the top of the script to point elsewhere), generates stable slugs, and writes `src/data/apis.json`. Then run `pnpm build` to regenerate all pages and the sitemap.

## Project structure

```text
scripts/extract-apis.py     Upstream catalogue extractor
scripts/generate-og.mjs     Branded Open Graph image generator (sharp)
src/data/apis.json          Generated API + category catalogue
src/data/catalog.ts         Catalogue helpers and SEO copy builders
src/config/site.ts          Brand name, repository and source links
src/layouts/Layout.astro    Canonical, meta, Open Graph, JSON-LD shell
src/pages/index.astro       Home: search, categories, featured APIs, FAQ
src/pages/api/[slug].astro  One static page per free API
src/pages/category/[slug].astro  One static page per category
src/pages/search/           Client-side search page (noindex)
src/pages/sitemap.xml.ts    Full canonical XML sitemap
public/robots.txt           Crawler rules and sitemap reference
.github/workflows/          CI build + GitHub Pages deployment
```

## Deployment

The included GitHub Pages workflow (`.github/workflows/deploy-pages.yml`) builds the site with pnpm and publishes `dist/` on pushes to `main`. For a custom domain, set `SITE_URL` and `SITE_BASE` in the workflow's build step and configure the domain in GitHub Pages settings.

## License

Site code: MIT — see [LICENSE](LICENSE). API catalogue data: [MIT (c) public-apis](https://github.com/public-apis/public-apis). Each listed API is owned and operated by its respective provider.
