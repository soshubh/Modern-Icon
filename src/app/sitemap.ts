import type { MetadataRoute } from "next";
import { mobileGuidePath, mobilePlatforms } from "@/lib/guide";
import { comparisons, comparisonPath } from "@/lib/comparisons";
import { ICONS } from "@/lib/icons";
import { topics } from "@/lib/topics";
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
    { path: "/guides", priority: 0.8 },
    { path: "/compare", priority: 0.8 },
    ...comparisons.map(({ slug }) => ({ path: comparisonPath(slug), priority: 0.7 })),
    ...topics.map(({ slug }) => ({ path: `/guides/${slug}`, priority: 0.7 })),
    ...ICONS.map(({ slug }) => ({ path: `/icons/${slug}`, priority: 0.7 })),
    ...mobilePlatforms.map(platform => ({ path: mobileGuidePath(platform.id), priority: 0.6 })),
  ];
  return pages.map(({ path, priority }) => ({ url: SITE_URL + path, changeFrequency: "weekly", priority }));
}
