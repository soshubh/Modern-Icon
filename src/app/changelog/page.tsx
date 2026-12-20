import { changelog } from "@/lib/changelog";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { pageMetadata } from "@/lib/site";

const description = "Changes to the gallery and icon packages. Native entries track source changes. Check the registry before installing a preview.";
export const metadata = pageMetadata({ title: "Changelog · Modern Icon", description, path: "/changelog" });

export default function Changelog() {
  const sections = changelog();
  return (
    <PlatformGuideLayout showBackLink={false} title="Changelog" description={description} sections={sections.map(({ id, title }) => ({ id, title }))}>
      {sections.map(({ id, title, entries, url }) => (
        <section key={id} id={id} className={guideSectionClass}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h2 className={guideHeadingClass}>{title}</h2>
            {url && <a className="ml-auto text-sm text-accent hover:underline" href={url}>Check published versions ↗</a>}
          </div>
          {entries.map(({ version, notes }) => (
            <div key={version} className="space-y-3 border-t border-line-strong pt-5">
              <h3 className="text-sm font-medium text-accent">{version}</h3>
              <ul className="list-disc space-y-2 pl-5 text-muted">
                {notes.map(note => <li key={note}>{note}</li>)}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </PlatformGuideLayout>
  );
}
