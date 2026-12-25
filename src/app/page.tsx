import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import Link from "next/link";
import { CopyAiText } from "@/components/CopyAiText";
import { HeroStrip } from "@/components/HeroStrip";
import { HeroInstall } from "@/components/HeroInstall";
import { mobileGuidePath, mobilePlatforms, packages } from "@/lib/guide";
import { IconLibrary } from "@/components/IconLibrary";
import { GuideCards } from "@/components/GuideCards";
import { ICONS } from "@/lib/icons";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, alternateName: ["ModernIcon", "modern-icon", "Modern Icons"], url: SITE_URL, description: SITE_DESCRIPTION, publisher: { "@id": `${SITE_URL}/#whim` } },
    { "@type": "Organization", "@id": `${SITE_URL}/#whim`, name: "Whim", url: "https://whimsaas.online", sameAs: ["https://linkedin.com/company/whimsaas"] },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      alternateName: "modern-icon",
      url: SITE_URL,
      description: `${ICONS.length} free interactive and animated SVG icons for React, Vue, Svelte, web components, React Native, SwiftUI, Android Compose and Flutter.`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, iOS, Android, macOS",
      license: "https://opensource.org/license/mit",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#whim` },
      sameAs: ["https://github.com/soshubh/Modern-Icon", "https://www.npmjs.com/package/modern-icon-react", "https://pub.dev/packages/modern_icon"],
    },
  ],
};

export default function Home() {
  return (
    <main id="library" className="scroll-mt-24 pb-24 pt-8 sm:pt-16 md:pt-24 [--section-space:--spacing(12)] md:[--section-space:--spacing(16)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }} />
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="min-w-0 max-w-md">
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Icons that react.</h1>
          <div className="mt-3 space-y-3 text-pretty leading-relaxed text-foreground/75 sm:mt-4">
            <p className="text-balance text-lg text-foreground">
              Built-in motion for every interaction. Full control over every state.
            </p>
            <p>
              Modern Icon is a free, open-source library of {ICONS.length} interactive icons. Download SVG or PNG, or use animated icons across eight web and native platforms.
            </p>
          </div>
          <HeroStrip />
        </div>
        <HeroInstall
          options={packages.toSorted((a, b) => Number(a.framework === "Web") - Number(b.framework === "Web"))}
          previews={mobilePlatforms.map(({ id, label, install, hint, link, href }) => ({ id, label, install, hint, link, href, guideHref: mobileGuidePath(id) }))}
        />
      </div>
      <IconLibrary />
      <section aria-labelledby="guides-heading" className="mt-[var(--section-space)] border-t border-line py-8 md:py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="guides-heading" className="text-xl font-semibold tracking-tight">Icon design guides</h2>
          <Link className="text-sm font-medium text-accent hover:underline" href="/compare">Compare libraries ↗</Link>
        </div>
        <GuideCards />
      </section>
      <footer className="border-t border-line pt-6 text-center text-sm text-muted">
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
