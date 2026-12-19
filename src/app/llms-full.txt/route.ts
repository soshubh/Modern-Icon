import { instructions } from "@/lib/guide";

export function GET(request: Request) {
  return new Response(instructions(new URL(request.url).origin, false), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
