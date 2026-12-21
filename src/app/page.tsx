import { SITE_NAME, SITE_URL } from "@/lib/site";
import Link from "next/link";
import { CopyAiText } from "@/components/CopyAiText";
import { HeroInstall } from "@/components/HeroInstall";
import { mobileGuidePath, mobilePlatforms, packages } from "@/lib/guide";
import { IconLibrary } from "@/components/IconLibrary";
import { ICONS } from "@/lib/icons";

export default function Home() {
  return (
    <main id="library" className="scroll-mt-24 pb-24 pt-8 sm:pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL,
      }).replaceAll("<", "\\u003c") }} />
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="min-w-0 max-w-md">
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Icons that react.</h1>
          <div className="mt-3 space-y-3 text-pretty leading-relaxed text-foreground/75 sm:mt-4">
            <p className="text-balance text-lg text-foreground">
              Built-in motion for every interaction. Full control over every state.
            </p>
            <p>
              Explore {ICONS.length} free interactive icons. Download SVG or PNG, or use animated icons across eight web and native platforms.
            </p>
          </div>
        </div>
        <HeroInstall
          options={packages.toSorted((a, b) => Number(a.framework === "Web") - Number(b.framework === "Web"))}
          previews={mobilePlatforms.map(({ id, label, install, hint, link, href }) => ({ id, label, install, hint, link, href, guideHref: mobileGuidePath(id) }))}
        />
      </div>
      <IconLibrary />
      <section className="mt-[var(--section-space)] border-t border-line pt-6">
        <h2 className="text-xl font-semibold tracking-tight">Icon design guides</h2>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-medium text-accent">
          <Link className="hover:underline" href="/guides">All icon guides ↗</Link>
          <Link className="hover:underline" href="/iconography">What is iconography? ↗</Link>
          <Link className="hover:underline" href="/iconography#construction-guides">How to design an icon set ↗</Link>
          <Link className="hover:underline" href="/create">How to create interactive SVG icons ↗</Link>
        </div>
      </section>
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
