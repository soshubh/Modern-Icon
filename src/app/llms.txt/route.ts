import { guideGroups } from "@/lib/topics";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import { comparisons, comparisonPath } from "@/lib/comparisons";
import { ICONS } from "@/lib/icons";

export function GET() {
  const link = (label: string, href: string) => `- [${label}](${new URL(href, SITE_URL).href})`;
  const lines = [
    "# Modern Icon", "", `> ${SITE_DESCRIPTION}`, "",
    link("Interactive catalog", "/"), link("Icon guides", "/guides"), link("Integration reference", "/ai.txt"),
    ...guideGroups.flatMap(group => ["", "## " + group.title, "", ...group.links.map(item => link(item.label, item.href))]),
    "", "## Icon library comparisons", "",
    ...comparisons.map(({ name, slug }) => link(`Modern Icon vs ${name}`, comparisonPath(slug))),
    "", "## Individual icon previews and downloads", "",
    ...ICONS.map(icon => link(icon.name, "/icons/" + icon.slug)),
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
