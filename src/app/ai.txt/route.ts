import { changelog } from "@/lib/changelog";
import { instructions } from "@/lib/guide";
import { projectReference } from "@/lib/ai-reference";
import { siteOrigin } from "@/lib/site";

export function GET(request: Request) {
  const origin = siteOrigin(new URL(request.url).origin);
  const latest = changelog().flatMap(({ title, entries }) =>
    entries.slice(0, 1).filter(entry => entry.notes.length).map(({ version, notes }) => `${title} ${version} — ${notes.join(" ")}`)
  );
  return new Response(instructions(origin).trimEnd() + "\n\n" + projectReference() + `\n\nLatest source changes (check registry availability):\n${latest.join("\n")}\nPlatform changelog: ${origin}/changelog\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
