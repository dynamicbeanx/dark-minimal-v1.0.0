export const SITE = {
  name: "Dynamicbean APIs",
  shortName: "Dynamicbean",
  tagline: "Free public APIs, organized for developers.",
  description:
    "Browse 2,800+ free public APIs with direct documentation links, authentication details, HTTPS and CORS status, and dedicated SEO-friendly pages for every API.",
  repository: "https://github.com/dynamicbeanx/dark-minimal-v1.0.0",
  // The catalogue this site is built from, forked into the dynamicbeanx
  // account so visitors land on our copy. Upstream original:
  // https://github.com/public-apis/public-apis (MIT License).
  source: "https://github.com/dynamicbeanx/public-apis",
  sourceName: "dynamicbeanx/public-apis",
  upstream: "https://github.com/public-apis/public-apis",
  upstreamName: "public-apis/public-apis",
  issues: "https://github.com/dynamicbeanx/dark-minimal-v1.0.0/issues",
  year: 2027,
} as const;

export const DEFAULT_ORIGIN = "https://dynamicbeanx.github.io/dynamicbean-apis/";

export function absoluteUrl(path: string, origin: string = DEFAULT_ORIGIN): string {
  const base = origin.replace(/\/?$/, "/");
  return new URL(path.replace(/^\/+/, ""), base).toString();
}
