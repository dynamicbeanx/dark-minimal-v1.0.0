// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// Canonical origin for SEO (canonical tags, sitemap, Open Graph, robots.txt).
// Set SITE_URL to your custom domain when you connect one, e.g.
//   SITE_URL=https://dynamicbeanapis.com pnpm build
// Default is the real GitHub Pages origin of this repository.
const site = process.env.SITE_URL || "https://dynamicbeanx.github.io/dynamicbean-apis/";
const base = process.env.SITE_BASE || "/dynamicbean-apis";

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [tailwind()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
    allowedHosts: true,
  },
});
