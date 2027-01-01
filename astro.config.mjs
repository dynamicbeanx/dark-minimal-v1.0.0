// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import { SITE_BASE, SITE_ORIGIN } from "./src/config/site.ts";

// Domain and base path come from src/config/site.ts (single source of
// truth), overridable at build time via SITE_URL / SITE_BASE env vars.

// https://astro.build/config
export default defineConfig({
  site: SITE_ORIGIN,
  base: SITE_BASE,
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
    sourcemap: false,
  },
  server: {
    host: true,
    port: 4321,
    allowedHosts: true,
  },
});
