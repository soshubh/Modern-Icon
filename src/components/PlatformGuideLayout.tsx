import { PlatformMark } from "./PlatformMark";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionNavigation, type SectionLink } from "./SectionNavigation";

export function PlatformGuideLayout({ title, description, sections, platform, showBackLink = true, children }: {
  title: string;
  platform?: string;
  description: string;
  sections: readonly SectionLink[];
  showBackLink?: boolean;
  children: ReactNode;
}) {
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <header className="space-y-4">
        {showBackLink && (
          <Link href="/documentation#mobile" className="text-sm text-accent hover:underline">← Installation documentation</Link>
        )}
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{platform && <span className="mr-3"><PlatformMark id={platform} size={36} /></span>}{title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted">{description}</p>
      </header>
      <div className="mt-14 grid items-start gap-12 border-t border-line-strong pt-10 md:grid-cols-[13rem_minmax(0,1fr)]">
        <SectionNavigation sections={sections} />
        <article className="min-w-0 space-y-10 leading-7">{children}</article>
      </div>
    </main>
  );
}

export const guideSectionClass = "scroll-mt-8 space-y-4";
export const guideHeadingClass = "text-xl font-semibold tracking-tight";
export const guideCodeClass = "overflow-x-auto rounded-xl border border-line-strong bg-surface p-5 font-mono text-sm leading-6";
