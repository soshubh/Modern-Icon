import { changelog, entryHeader } from "@/lib/changelog";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { NewBadge } from "@/components/SectionNavigation";
import { pageMetadata } from "@/lib/site";

const description = "Explore updates to the website, MCP server, Figma plugin and all eight icon platforms.";
export const metadata = pageMetadata({ title: "Changelog · Modern Icon", description, path: "/changelog" });

export default function Changelog() {
  const sections = changelog();
  const latestDate = entryHeader("universal", sections[0].entries[0]).date;
  const links = sections.map(({ id, title, entries }) => {
    const first = entries.find(entry => entry.notes.length);
    const isNew = !!first && !!latestDate && entryHeader(id, first).date === latestDate &&
      !/Unreleased|pending|planned/i.test(first.version);
    return { id, title, isNew };
  });
  return (
    <PlatformGuideLayout showBackLink={false} title="Changelog" description={description} sections={links}>
      {sections.map(({ id, title, entries, url, linkLabel }, sectionIndex) => (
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
                {index === 0 && links[sectionIndex].isNew && <NewBadge />}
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
