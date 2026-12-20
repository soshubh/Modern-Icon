import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://icon.whimsaas.online";
export const siteOrigin = (local: string) => (process.env.NODE_ENV === "production" ? SITE_URL : local);
export const SITE_NAME = "Modern Icon";
export const SITE_TAGLINE = "Icons that react";
export const SITE_DESCRIPTION =
  "An icon library with outline and filled variants, built-in hover, press and click animations, and an active state that fills selected icons. Download as SVG or PNG.";
const SHARE_IMAGE = { width: 1200, height: 630, alt: `${SITE_NAME}: ${SITE_TAGLINE}`, type: "image/png" };

export function pageMetadata({ title, description = SITE_DESCRIPTION, path }: { title: string; description?: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [{ ...SHARE_IMAGE, url: "/opengraph-image" }] },
    twitter: { card: "summary_large_image", title, description, images: [{ ...SHARE_IMAGE, url: "/twitter-image" }] },
  };
}
