import Link from "next/link";
import { CopyAiText } from "@/components/CopyAiText";
import { HeroInstall } from "@/components/HeroInstall";
import { mobileGuidePath, mobilePlatforms, packages } from "@/lib/guide";
import { IconLibrary } from "@/components/IconLibrary";
import { ICONS } from "@/lib/icons";

export default function Home() {
  return (
    <main id="library" className="scroll-mt-24 pb-24 pt-8 sm:pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="min-w-0 max-w-md">
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Icons that react.</h1>
          <div className="mt-3 space-y-3 text-pretty leading-relaxed text-foreground/75 sm:mt-4">
            <p className="text-balance text-lg text-foreground">
              Built-in motion for every interaction. Full control over every state.
            </p>
            <p>
              Modern Icon gives you {ICONS.length} animated SVG icons for buttons, tabs, and menus.
              A bookmark can animate on click and stay filled while the page is saved.
            </p>
          </div>
        </div>
        <HeroInstall
          options={packages.toSorted((a, b) => Number(a.framework === "Web") - Number(b.framework === "Web"))}
          previews={mobilePlatforms.map(({ id, label, install, hint, link, href }) => ({ id, label, install, hint, link, href, guideHref: mobileGuidePath(id) }))}
        />
      </div>
      <IconLibrary />
      <footer className="mt-[var(--section-space)] border-t border-line pt-6 text-center text-sm text-muted">
        Released under the <Link href="/documentation#install" className="text-accent hover:underline">MIT license</Link>.
      </footer>
      <nav aria-label="Choose audience" className="fixed bottom-5 left-1/2 z-40 flex w-fit -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-surface/95 p-1 text-xs font-medium uppercase tracking-wide text-muted shadow-lg backdrop-blur-md">
        <span aria-current="page" className="flex items-center gap-2 rounded-full bg-accent/10 px-3 py-2 text-accent">
          <span aria-hidden="true">◉</span> Human
        </span>
        <a href="/ai.txt" target="_blank" rel="noopener noreferrer" className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 sm:gap-2 sm:px-3 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-accent">
          <span aria-hidden="true">◯</span> Machine
        </a>
        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-line-strong sm:mx-1" />
        <CopyAiText />
      </nav>
    </main>
  );
}
