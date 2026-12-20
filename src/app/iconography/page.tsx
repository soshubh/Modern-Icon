import Link from "next/link";
import { ICONS } from "@/lib/icons";
import { pageMetadata } from "@/lib/site";
import { DesignStandards } from "./DesignStandards";
import { Construction } from "./Construction";
import { DesignProcess } from "./DesignProcess";
import { Introduction } from "./Introduction";

export const metadata = pageMetadata({
  title: "Iconography · Modern Icon",
  description: "Explore the geometry, strokes, fills and animations behind each Modern Icon on an interactive SVG grid.",
  path: "/iconography",
});

export default function IconographyPage() {
  return (
    <main className="pb-24 pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Iconography</h1>
      <Introduction />
      <Construction />
      <DesignStandards />
      <DesignProcess />
      <Link className="mx-auto mt-16 block w-fit text-sm font-medium text-accent hover:underline md:mt-24" href="/#library">Explore all {ICONS.length} icons</Link>
    </main>
  );
}
