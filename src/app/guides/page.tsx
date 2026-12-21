import Link from "next/link";
import { guideGroups } from "@/lib/topics";
import { pageMetadata } from "@/lib/site";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";

const description = "Learn how to design icons, compare SVG and PNG, build accessible controls and add motion to web and mobile apps.";
export const metadata = pageMetadata({ title: "Icon Design and Development Guides | Modern Icon", description, path: "/guides" });
const sections = guideGroups.map(({ title }) => ({ title, id: title.toLowerCase().replaceAll(" ", "-") }));

export default function Guides() {
  return (
    <PlatformGuideLayout title="Icon guides" description={description} sections={sections} showBackLink={false}>
      {guideGroups.map(({ title, links }, index) => (
        <section key={title} id={sections[index].id} className={guideSectionClass}>
          <h2 className={guideHeadingClass}>{title}</h2>
          <ul className="divide-y divide-line">
            {links.map(({ href, label }) => (
              <li key={href}><Link className="flex justify-between gap-4 py-4 hover:text-accent" href={href}>
                {label}<span aria-hidden="true" className="text-accent">↗</span>
              </Link></li>
            ))}
          </ul>
        </section>
      ))}
    </PlatformGuideLayout>
  );
}
