import { PlatformMark } from "@/components/PlatformMark";
import Link from "next/link";
import { McpSetup } from "@/components/McpSetup";
import { guide, mobileGuidePath, mobilePlatforms, objective, offlineInstall, packages, script } from "@/lib/guide";
import { InstallSnippet } from "@/components/InstallSnippet";
import { DocumentationIconCatalog } from "@/components/DocumentationIconCatalog";
import { ICONS } from "@/lib/icons";
import { SectionNavigation } from "@/components/SectionNavigation";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Documentation · Modern Icon",
  description: "Install Modern Icon in React, Vue, Svelte, JavaScript, React Native, SwiftUI, Android Compose or Flutter, and learn the props for variants, motion and the active state.",
  path: "/documentation",
});

export default function Documentation() {
  const sections = guide();
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Build with Modern Icon</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Install Modern Icon, choose your platform and explore icon usage, motion and accessibility.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <a href="#mobile" className="text-sm font-medium text-accent hover:underline">Mobile apps ↓</a>
        <Link href="/guides" className="text-sm font-medium text-accent hover:underline">Icon guides ↗</Link>
        <Link href="/compare" className="text-sm font-medium text-accent hover:underline">Compare libraries ↗</Link>
        <a href="/mcp" className="text-sm font-medium text-accent hover:underline">MCP server ↗</a>
        <a href="/figma" className="text-sm font-medium text-accent hover:underline">Figma plugin ↗</a>
        <a href="/changelog" className="text-sm font-medium text-accent hover:underline">Changelog ↗</a>
      </div>
      <div className="mt-14 grid items-start gap-12 border-t border-line-strong pt-10 md:grid-cols-[13rem_minmax(0,1fr)]">
        <SectionNavigation sections={sections}>
          <div className="mt-6 space-y-3 border-t border-line-strong pt-5">
            <a className="block hover:text-accent" href="#install">Packages ↓</a>
            <a className="block hover:text-accent" href={script} download>Browser module ↓</a>
          </div>
        </SectionNavigation>
        <article className="min-w-0 space-y-10 leading-7">
          <p className="border-l-2 border-accent pl-5">{objective}</p>
          {sections.map(({id,title,paragraphs,code}) => (
            <section key={id} id={id} className="scroll-mt-8 space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
              {id === "mcp" ? <McpSetup /> : paragraphs.map(text => {
                const platform = id === "mobile" && mobilePlatforms.find(item => item.setup === text);
                return platform ? (
                  <div key={platform.id} id={platform.id} className="scroll-mt-8 space-y-2">
                    <h3 className="flex items-center gap-2 font-medium text-accent"><PlatformMark id={platform.id} />{platform.label}</h3>
                    <InstallSnippet value={platform.install} />
                    <p className="break-words text-muted">{text}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-accent">
                      <a href={mobileGuidePath(platform.id)} target="_blank" rel="noopener noreferrer" className="hover:underline">Install guide ↗</a>
                      {platform.href !== mobileGuidePath(platform.id) && <a href={platform.href} className="hover:underline">{platform.link}</a>}
                    </div>
                  </div>
                ) : <p key={text} className="break-words text-muted">{text}</p>;
              })}
              {id === "mcp" && (
                <a href="/mcp" className="text-sm font-medium text-accent hover:underline">Explore MCP tools and prompts ↗</a>
              )}
              {id === "install" && (
                <div className="divide-y divide-line-strong rounded-xl border border-line-strong bg-surface">
                  {packages.map(({ label, name, npmUrl, install, framework }) => (
                    <a key={name} href={npmUrl} className="flex items-center justify-between gap-3 px-4 py-3 hover:text-accent">
                      <span>
                        <span className="flex items-center gap-2 text-sm font-medium"><PlatformMark id={framework} />{label}</span>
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
              {id === "catalog" && <DocumentationIconCatalog icons={ICONS.map(({ name, slug, tags }) => ({ name, slug, tags }))} />}
              {id !== "install" && id !== "catalog" && code && (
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
