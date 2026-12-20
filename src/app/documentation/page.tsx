import { guide, instructions, mobilePlatforms, objective, offlineInstall, packages, script } from "@/lib/guide";
import { CopyInstructions } from "./CopyInstructions";

export const metadata = { title: "Documentation · Modern Icon" };

export default function Documentation() {
  const sections = guide();
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Build with Modern Icon</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Paste these instructions into your coding assistant. It can inspect your project, choose the right integration and test the icons.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <CopyInstructions template={instructions("{{ORIGIN}}")} />
        <a href="#mobile" className="text-sm font-medium text-accent hover:underline">Mobile previews ↓</a>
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
          {sections.map(({id,title,paragraphs,code}) => (
            <section key={id} id={id} className="scroll-mt-8 space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
              {paragraphs.map(text => {
                const platform = id === "mobile" && mobilePlatforms.find(item => item.setup === text);
                return platform ? (
                  <div key={platform.id} id={platform.id} className="scroll-mt-8">
                    <h3 className="font-medium text-accent">{platform.label}</h3>
                    <code className="my-2 block break-all rounded-xl border border-line-strong bg-surface px-4 py-2 font-mono text-sm">{platform.install}</code>
                    <p className="break-words text-muted">{text}</p>
                    <a href={platform.href} className="text-sm text-accent hover:underline">{platform.link}</a>
                  </div>
                ) : <p key={text} className="break-words text-muted">{text}</p>;
              })}
              {id === "install" && (
                <div className="divide-y divide-line-strong rounded-xl border border-line-strong bg-surface">
                  {packages.map(({ label, name, npmUrl, install }) => (
                    <a key={name} href={npmUrl} className="flex items-center justify-between gap-3 px-4 py-3 hover:text-accent">
                      <span>
                        <span className="block text-sm font-medium">{label}</span>
                        <code className="break-all text-xs text-muted">{install}</code>
                      </span>
                      <span className="text-sm text-accent">npm ↗</span>
                    </a>
                  ))}
                </div>
              )}
              {id === "install" && (
                <details className="text-sm">
                  <summary className="cursor-pointer font-medium hover:text-accent">Offline or local installation</summary>
                  <p className="my-3 text-muted">{offlineInstall}</p>
                  {packages.map(({ name, archive }) => (
                    <a key={name} href={archive} download className="block py-1 font-mono text-accent hover:underline">
                      {archive.slice(1)} ↓
                    </a>
                  ))}
                </details>
              )}
              {id !== "install" && code && (
                <pre className="overflow-x-auto rounded-xl border border-line-strong bg-surface p-5 font-mono text-sm leading-6"><code>{code}</code></pre>
              )}
              {id === "html" && <a href={script} download className="text-sm text-accent">Download browser module ↓</a>}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
