import { changelog } from "@/lib/changelog";
import { instructions } from "@/lib/guide";
import { projectReference } from "@/lib/ai-reference";
import { readFileSync } from "node:fs";
import { SITE_URL } from "@/lib/site";

export function GET() {
  const origin = SITE_URL;
  // Only the managed Next.js guidance is public. Keep local agent notes private.
  const rules = readFileSync("AGENTS.md", "utf8")
    .match(/<!-- BEGIN:(nextjs-agent-(?:rules|upgrade)) -->[\s\S]*?<!-- END:\1 -->/g);
  const header = rules?.join("\n\n") ?? "";
  const latest = changelog().flatMap(({ title, entries }) =>
    entries.slice(0, 1).filter(entry => entry.notes.length).map(({ version, notes, heading }) => `${title} ${heading && title === "Universal" ? heading + " · " + version : heading ?? version} — ${notes.join(" ")}`)
  );
  return new Response(header + "\n\n<!-- BEGIN:modern-icon-reference -->\n" + instructions(origin).trimEnd() + "\n\n" + projectReference() + `\n\nLatest source changes (check registry availability):\n${latest.join("\n")}\nIcon guides: ${origin}/guides\nTopic and icon index: ${origin}/llms.txt\nFigma plugin guide: ${origin}/figma\nPlatform changelog: ${origin}/changelog\n<!-- END:modern-icon-reference -->\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
