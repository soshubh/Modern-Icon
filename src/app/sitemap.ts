import type { MetadataRoute } from "next";
import { mobileGuidePath, mobilePlatforms } from "@/lib/guide";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/documentation", priority: 0.9 },
    { path: "/mcp", priority: 0.8 },
    { path: "/figma", priority: 0.8 },
    { path: "/changelog", priority: 0.7 },
    { path: "/iconography", priority: 0.7 },
    { path: "/create", priority: 0.6 },
    ...mobilePlatforms.map(platform => ({ path: mobileGuidePath(platform.id), priority: 0.6 })),
  ];
  return pages.map(({ path, priority }) => ({ url: SITE_URL + path, changeFrequency: "weekly", priority }));
}
