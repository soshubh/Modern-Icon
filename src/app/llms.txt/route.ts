import { guideGroups } from "@/lib/topics";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import { ICONS } from "@/lib/icons";

export function GET() {
  const link = (label: string, href: string) => `- [${label}](${new URL(href, SITE_URL).href})`;
  const lines = [
    "# Modern Icon", "", `> ${SITE_DESCRIPTION}`, "",
    link("Interactive catalog", "/"), link("Icon guides", "/guides"), link("Integration reference", "/ai.txt"),
    ...guideGroups.flatMap(group => ["", "## " + group.title, "", ...group.links.map(item => link(item.label, item.href))]),
    "", "## Individual icon previews and downloads", "",
    ...ICONS.map(icon => link(icon.name, "/icons/" + icon.slug)),
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
