import Link from "next/link";
import { version } from "../../packages/web/package.json";
import { HeroStrip } from "@/components/HeroStrip";
import { IconLibrary } from "@/components/IconLibrary";
import { ICONS } from "@/lib/icons";

export default function Home() {
  return (
    <main id="library" className="scroll-mt-24 pb-24 pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Icons that react.</h1>
          <p className="mt-4 text-lg font-light leading-relaxed text-foreground/75">
            {ICONS.length} animated icons for React, Vue, Svelte and the web.
          </p>
          <Link href="/documentation#install" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">Install v{version}</Link>
        </div>
        <HeroStrip />
      </div>
      <IconLibrary />
      <footer className="mt-[var(--section-space)] border-t border-line pt-6 text-center text-sm text-muted">
        Released under the <Link href="/documentation#install" className="text-accent hover:underline">MIT license</Link>.
      </footer>
      <nav aria-label="Choose audience" className="fixed bottom-5 left-1/2 z-40 flex w-fit -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-surface/95 p-1 text-xs font-medium uppercase tracking-wide text-muted shadow-lg backdrop-blur-md">
        <span aria-current="page" className="flex items-center gap-2 rounded-full bg-accent/10 px-3 py-2 text-accent">
          <span aria-hidden="true">◉</span> Human
        </span>
        <Link href="/ai" className="flex items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-accent">
          <span aria-hidden="true">◯</span> Machine
        </Link>
      </nav>
    </main>
  );
}
