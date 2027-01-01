// Single source of truth for site identity, ownership, social links and
// domain. Change the domain here — or set SITE_URL / SITE_BASE in the
// build environment (e.g. Vercel project settings) — and every canonical
// URL, sitemap, robots.txt and llms.txt follows automatically.
// No page hard-codes the domain.

const envOrigin = process.env.SITE_URL;
export const SITE_ORIGIN = `${(envOrigin ?? "https://dynamicbean-apis.vercel.app/").replace(/\/+$/, "")}/`;

const envBase = process.env.SITE_BASE;
export const SITE_BASE = (envBase ?? "/").replace(/\/?$/, "/");

/** Website owner. Shown across the site (footer, About, Contact, Terms, schema). */
export const OWNER = {
  name: "Ajayi Praise Taye",
  brand: "DynamicBean",
  handle: "@dynamicbeanx",
  role: "Technology Creator & Digital Creative",
  website: "https://dynamicbean.name.ng/",
  email: "ajayipraise8642@gmail.com",
} as const;

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

/** Official DynamicBean accounts (mirrors dynamicbean.name.ng/about). */
export const SOCIALS: SocialLink[] = [
  { label: "GitHub", handle: "@dynamicbeanx", href: "https://github.com/dynamicbeanx" },
  { label: "LinkedIn", handle: "dynamicbeanx", href: "https://www.linkedin.com/in/dynamicbeanx/" },
  { label: "YouTube", handle: "@dynamicbeanx", href: "https://www.youtube.com/@dynamicbeanx" },
  { label: "Instagram", handle: "@dynamicbeanx", href: "https://www.instagram.com/dynamicbeanx/" },
  { label: "TikTok", handle: "@dynamicbeanx", href: "https://www.tiktok.com/@dynamicbeanx" },
  { label: "X (Twitter)", handle: "@dynamicbeanx", href: "https://x.com/dynamicbeanx" },
  { label: "Facebook", handle: "@dynamicbeanx", href: "https://www.facebook.com/dynamicbeanx" },
  {
    label: "WhatsApp Channel",
    handle: "DynamicBean Channel",
    href: "https://whatsapp.com/channel/0029Vb9O7To0wajt3zfTzN2h",
  },
  { label: "WhatsApp", handle: "Chat with DynamicBean", href: "https://wa.me/2349163088057" },
  { label: "Email", handle: "ajayipraise8642@gmail.com", href: "mailto:ajayipraise8642@gmail.com" },
  { label: "Website", handle: "dynamicbean.name.ng", href: "https://dynamicbean.name.ng/" },
];

export const SITE = {
  name: "Dynamicbean APIs",
  shortName: "Dynamicbean",
  tagline: "Free public APIs, organized for developers.",
  description:
    "Browse 2,800+ free public APIs with direct documentation links, authentication details, HTTPS and CORS status, and dedicated SEO-friendly pages for every API.",
  github: "https://github.com/dynamicbeanx",
  repository: "https://github.com/dynamicbeanx/dark-minimal-v1.0.0",
  issues: "https://github.com/dynamicbeanx/dark-minimal-v1.0.0/issues",
  year: 2027,
} as const;

export function absoluteUrl(path: string, origin: string = SITE_ORIGIN): string {
  const base = origin.replace(/\/?$/, "/");
  return new URL(path.replace(/^\/+/, ""), base).toString();
}
