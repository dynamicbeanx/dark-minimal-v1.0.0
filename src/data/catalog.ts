import raw from "./apis.json";
import { SITE } from "../config/site";

export interface ApiEntry {
  slug: string;
  name: string;
  description: string;
  url: string;
  auth: string;
  https: string;
  cors: string;
  category: string;
  categoryName: string;
}

export interface Category {
  slug: string;
  name: string;
  count: number;
}

interface CatalogData {
  source: string;
  totalApis: number;
  totalCategories: number;
  categories: Category[];
  apis: ApiEntry[];
}

const data = raw as CatalogData;

export const CATALOG_SOURCE = data.source;
export const APIS: ApiEntry[] = data.apis;
export const CATEGORIES: Category[] = data.categories;
export const TOTAL_APIS = data.totalApis;
export const TOTAL_CATEGORIES = data.totalCategories;
export const NO_AUTH_COUNT = APIS.filter((api) => api.auth === "No").length;

const nameCounts = new Map<string, number>();
for (const api of APIS) {
  const key = `${api.name.toLowerCase()}|${api.category}`;
  nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
}

export function providerHost(api: ApiEntry): string {
  try {
    return new URL(api.url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function isDuplicateName(api: ApiEntry): boolean {
  return (nameCounts.get(`${api.name.toLowerCase()}|${api.category}`) ?? 0) > 1;
}

export function apiH1(api: ApiEntry): string {
  const host = providerHost(api);
  return isDuplicateName(api) && host ? `${api.name} API (${host})` : `${api.name} API`;
}

const bySlug = new Map(APIS.map((api) => [api.slug, api]));
const categoryBySlug = new Map(CATEGORIES.map((cat) => [cat.slug, cat]));
const byCategory = new Map<string, ApiEntry[]>();

for (const api of APIS) {
  const list = byCategory.get(api.category) ?? [];
  list.push(api);
  byCategory.set(api.category, list);
}

export function getApi(slug: string): ApiEntry | undefined {
  return bySlug.get(slug);
}

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}

export function getCategoryApis(slug: string): ApiEntry[] {
  return byCategory.get(slug) ?? [];
}

export function getRelatedApis(api: ApiEntry, limit = 6): ApiEntry[] {
  const same = getCategoryApis(api.category).filter((item) => item.slug !== api.slug);
  if (same.length >= limit) return same.slice(0, limit);
  const index = APIS.findIndex((item) => item.slug === api.slug);
  const extras = APIS.slice(index + 1).filter(
    (item) => item.category !== api.category && item.slug !== api.slug
  );
  return [...same, ...extras].slice(0, limit);
}

export function authLabel(auth: string): string {
  switch (auth) {
    case "No":
      return "No authentication";
    case "apiKey":
      return "API key";
    case "OAuth":
      return "OAuth";
    case "User-Agent":
      return "User-Agent header";
    case "X-Mashape-Key":
      return "X-Mashape-Key";
    default:
      return auth;
  }
}

export function corsLabel(cors: string): string {
  if (cors === "Yes") return "CORS enabled";
  if (cors === "No") return "No CORS";
  return "CORS unknown";
}

export function sentence(text: string): string {
  return text.replace(/\s+/g, " ").trim().replace(/[.]+$/, "");
}

export function trunc(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

/** Unique, intent-matched title tag (50–60 characters where practical). */
export function apiTitle(api: ApiEntry): string {
  const host = providerHost(api);
  if (isDuplicateName(api) && host) {
    return `${api.name} API (${host}) | Dynamicbean APIs`;
  }
  return `${api.name} API — Free ${api.categoryName} API | Dynamicbean APIs`;
}

export function apiDescription(api: ApiEntry): string {
  const label = isDuplicateName(api) ? `${api.name} (${providerHost(api)})` : api.name;
  const base = `${label} is a free ${api.categoryName.toLowerCase()} API. ${sentence(api.description)}.`;
  const facts = api.auth === "No" ? "No auth required." : `Auth: ${authLabel(api.auth)}.`;
  const suffix = ` ${facts} Verified HTTPS, CORS and official docs link on Dynamicbean APIs.`;
  return trunc(`${base}${suffix}`, 158);
}

export function categoryTitle(category: Category): string {
  return `Free ${category.name} APIs (${category.count}) | Dynamicbean APIs`;
}

export function categoryDescription(category: Category): string {
  const names = getCategoryApis(category.slug)
    .slice(0, 6)
    .map((api) => api.name)
    .join(", ");
  return trunc(
    `Explore ${category.count} free ${category.name.toLowerCase()} APIs with direct docs links, auth and CORS details. Includes ${names} and more on Dynamicbean APIs.`,
    158
  );
}

export function apiFaqs(api: ApiEntry) {
  return [
    {
      q: `Is the ${api.name} API free to use?`,
      a: `Yes. ${api.name} is listed in the Dynamicbean APIs free public API directory. Review the provider's documentation at the official link below for rate limits, commercial-use rules and terms of service.`,
    },
    {
      q: `Does the ${api.name} API require authentication?`,
      a:
        api.auth === "No"
          ? `No. The ${api.name} API is listed as requiring no authentication, so you can call it without an API key or OAuth token.`
          : `Yes. The ${api.name} API is listed with ${authLabel(api.auth)} authentication. Check the provider's documentation for how to obtain credentials.`,
    },
    {
      q: `Does the ${api.name} API support HTTPS and CORS?`,
      a: `The ${api.name} API is listed with HTTPS: ${api.https === "Yes" ? "Yes" : "No"} and CORS: ${api.cors === "Yes" ? "Yes" : api.cors === "No" ? "No" : "Unknown"}. ${api.cors === "No" ? "Browser-side requests may require a server-side proxy." : "Verify current behaviour in the official documentation."}`,
    },
    {
      q: `Where is the official ${api.name} API documentation?`,
      a: `${sentence(api.description)}. Use the "Open official docs" link on this page to visit the provider's real documentation: ${api.url}`,
    },
  ];
}

export function categoryFaqs(category: Category) {
  return [
    {
      q: `Are all ${category.name} APIs free?`,
      a: `Yes. Every entry in this ${category.name} category is a free public API curated in ${SITE.sourceName}, our fork of the community public-apis catalogue. Free tiers, rate limits and commercial-use terms are set by each provider.`,
    },
    {
      q: `How many free ${category.name} APIs are listed?`,
      a: `There are ${category.count} free ${category.name} APIs listed on this page, each with its own dedicated page, authentication details, HTTPS and CORS status, and a direct link to official documentation.`,
    },
    {
      q: `Which ${category.name} API needs no authentication?`,
      a: `${getCategoryApis(category.slug).filter((a) => a.auth === "No").length} of the ${category.count} ${category.name} APIs are listed with no authentication required. Use the "No auth" filter above to see them instantly.`,
    },
  ];
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
