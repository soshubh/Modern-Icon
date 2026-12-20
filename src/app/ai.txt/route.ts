import { instructions } from "@/lib/guide";
import { projectReference } from "@/lib/ai-reference";
import { siteOrigin } from "@/lib/site";

export function GET(request: Request) {
  const origin = siteOrigin(new URL(request.url).origin);
  return new Response(instructions(origin).trimEnd() + "\n\n" + projectReference() + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
