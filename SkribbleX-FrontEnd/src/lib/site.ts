// src/lib/site.ts
// Single source of truth for site-wide SEO values (metadata, JSON-LD, sitemap).
import type { Metadata } from "next";

export const SITE_URL = "https://skribblex.sfalter.de";
export const SITE_NAME = "SkribbleX";
export const GITHUB_URL = "https://github.com/PsydoV2/SkribbleX";

export const DEFAULT_TITLE = "SkribbleX – Free Multiplayer Drawing & Guessing Game";
export const DEFAULT_DESCRIPTION =
  "Free online drawing & guessing game for friends. Play right inside Discord as an Activity or in your browser — no account, no download, open source.";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "SkribbleX — Draw. Guess. Win.",
};

interface PageMetaInput {
  /** Full <title>; used as-is */
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/privacy/" */
  path: string;
  locale?: "en_US" | "de_DE";
  /** hreflang alternates, e.g. { en: "/", de: "/de/" } */
  languages?: Record<string, string>;
}

/**
 * Builds complete per-page metadata. Next.js merges `openGraph`/`twitter`
 * shallowly, so a page that sets them must repeat every field — this helper
 * does that, and adds the canonical URL.
 */
export function pageMetadata({ title, description, path, locale = "en_US", languages }: PageMetaInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      locale,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Serialises JSON-LD safely for a <script> tag (escapes "<"). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
