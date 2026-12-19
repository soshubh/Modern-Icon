import Link from "next/link";
import { guide, instructions, objective, packages, script } from "@/lib/guide";
import { CopyInstructions } from "./CopyInstructions";

export const metadata = { title: "Machine · Modern Icon" };

export default async function AiGuide({ searchParams }: PageProps<"/ai">) {
  const { view } = await searchParams;
  if (view === "documentation") return <Documentation />;
  return (
    <main className="mx-auto min-h-[75vh] max-w-4xl py-24 md:py-36">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Modern Icon · Machine</p>
      <h1 className="mt-8 max-w-3xl text-5xl font-medium leading-[1.04] tracking-tight md:text-7xl">A clear interface for every state.</h1>
      <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-muted md:text-xl">
        One icon system for products and agents. Explore a complete library of animated symbols, consistent construction rules, and ready-to-use packages for React, Vue, Svelte and the web.
      </p>
      <div className="mt-12 flex flex-wrap gap-4">
        <a href="/ai?view=documentation" className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85">Read the documentation <span aria-hidden="true">↗</span></a>
        <Link href="/#library" className="rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface">Explore the icon library</Link>
      </div>
      <p className="mt-20 border-t border-line-strong pt-5 font-mono text-xs uppercase tracking-widest text-muted">Designed once · Used everywhere</p>
    </main>
  );
}

function Documentation() {
  const sections = guide();
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Build with Modern Icon</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Paste these instructions into your coding assistant. It can inspect your project, choose the right integration and test the icons.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <CopyInstructions template={instructions("{{ORIGIN}}")} />
        <a href="/llms-full.txt" className="text-sm font-medium hover:text-accent">View raw text ↗</a>
      </div>
      <div className="mt-14 grid items-start gap-12 border-t border-line-strong pt-10 md:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="sticky top-8 hidden space-y-3 text-sm md:block">
          <h2 className="mb-4 font-semibold">On this page</h2>
          {sections.map(({id,title}) => <a key={id} href={`#${id}`} className="block text-muted hover:text-accent">{title}</a>)}
          <div className="mt-6 space-y-3 border-t border-line-strong pt-5">
            <a className="block hover:text-accent" href="/llms.txt">llms.txt ↗</a>
            <a className="block hover:text-accent" href="#install">Packages ↓</a>
            <a className="block hover:text-accent" href={script} download>Browser module ↓</a>
          </div>
        </nav>
        <article className="min-w-0 space-y-10 leading-7">
          <p className="border-l-2 border-accent pl-5">{objective}</p>
          {sections.map(({id,title,paragraphs,code,markup}) => (
            <section key={id} id={id} className="scroll-mt-8 space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
              {paragraphs.map(text => <p key={text} className="break-words text-muted">{text}</p>)}
              {id === "install" && (
                <div className="divide-y divide-line-strong rounded-xl border border-line-strong bg-surface">
                  {packages.map(({ label, name, archive }) => (
                    <a key={name} href={archive} download className="flex items-center justify-between gap-3 px-4 py-3 hover:text-accent">
                      <span>
                        <span className="block text-sm font-medium">{label}</span>
                        <code className="text-xs text-muted">{name}</code>
                      </span>
                      <span className="text-sm text-accent">Download ↓</span>
                    </a>
                  ))}
                </div>
              )}
              {[code,markup].map(block => block && (
                <pre key={block} className="overflow-x-auto rounded-xl border border-line-strong bg-surface p-5 font-mono text-sm leading-6"><code>{block}</code></pre>
              ))}
              {id === "html" && <a href={script} download className="text-sm text-accent">Download browser module ↓</a>}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
