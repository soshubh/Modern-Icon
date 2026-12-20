import { changelog } from "@/lib/changelog";
import { instructions } from "@/lib/guide";
import { projectReference } from "@/lib/ai-reference";
import { siteOrigin } from "@/lib/site";

export function GET(request: Request) {
  const origin = siteOrigin(new URL(request.url).origin);
  const latest = changelog().flatMap(({ title, entries, id }) => {
    const seen = new Set<string>();
    return entries.flatMap(({ version, notes }) => {
      const platform = id === "web" ? version.split(" — ")[0] : title;
      if (seen.has(platform)) return [];
      seen.add(platform);
      return [`${title} ${version} — ${notes.join(" ")}`];
    });
  });
  return new Response(instructions(origin).trimEnd() + "\n\n" + projectReference() + `\n\nLatest source changes (check registry availability):\n${latest.join("\n")}\nPlatform changelog: ${origin}/changelog\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
