import Link from "next/link";
import { ICONS } from "@/lib/icons";
import { pageMetadata } from "@/lib/site";
import { DesignStandards } from "./DesignStandards";
import { Construction } from "./Construction";
import { DesignProcess } from "./DesignProcess";
import { Introduction } from "./Introduction";

export const metadata = pageMetadata({
  title: "What Is Iconography? UI Icon Design and Examples | Modern Icon",
  description: "Learn what iconography means in UI design and how to create a consistent icon set. Explore grids, stroke weights, fills and motion with interactive examples.",
  path: "/iconography",
});

export default function IconographyPage() {
  return (
    <main className="pb-24 pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <h1 className="text-4xl font-medium tracking-tight md:text-6xl">What is iconography?</h1>
      <Introduction />
      <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium text-accent">
        <Link href="#construction-guides" className="hover:underline">Design an icon set ↓</Link>
        <Link href="/create" className="hover:underline">Create an interactive SVG icon ↗</Link>
      </div>
      <Construction />
      <DesignStandards />
      <DesignProcess />
      <Link className="mx-auto mt-16 block w-fit text-sm font-medium text-accent hover:underline md:mt-24" href="/#library">Explore all {ICONS.length} icons</Link>
    </main>
  );
}
