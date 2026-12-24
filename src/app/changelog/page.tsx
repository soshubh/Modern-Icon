import { changelog, entryHeader } from "@/lib/changelog";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { pageMetadata } from "@/lib/site";

const description = "Explore updates to the website, MCP server, Figma plugin and all eight icon platforms.";
export const metadata = pageMetadata({ title: "Changelog · Modern Icon", description, path: "/changelog" });

export default function Changelog() {
  const sections = changelog();
  return (
    <PlatformGuideLayout showBackLink={false} title="Changelog" description={description} sections={sections.map(({ id, title }) => ({ id, title }))}>
      {sections.map(({ id, title, entries, url, linkLabel }) => (
        <section key={id} id={id} className={guideSectionClass}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h2 className={guideHeadingClass}>{title}</h2>
            {url && <a className="ml-auto text-sm text-accent hover:underline" href={url}>{linkLabel ?? "Check published versions"} ↗</a>}
          </div>
          {entries.map((entry, index) => {
            const { version, notes } = entry;
            if (!notes.length) return null;
            const { label, date, prefix } = entryHeader(id, entry);
            return (
            <div key={version} className="space-y-3 border-t border-line-strong pt-5">
              <h3 className="flex flex-wrap items-center gap-2 text-sm font-medium text-accent">
                {index === 0 && !label.toLowerCase().includes("planned") && !version.endsWith("(pending)") && !version.startsWith("Unreleased") && (
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold">New</span>
                )}
                <span>{label}</span>
                {date && (
                  <time dateTime={date} className="ml-auto whitespace-nowrap text-right font-normal tabular-nums text-muted">
                    {prefix} {date}
                  </time>
                )}
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-muted">
                {notes.map(note => <li key={note}>{note}</li>)}
              </ul>
              {id === "universal" && <p className="text-sm leading-relaxed text-muted">{version}</p>}
            </div>
            );
          })}
        </section>
      ))}
    </PlatformGuideLayout>
  );
}
