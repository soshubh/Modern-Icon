import { nativeFeedback } from "@/lib/native-feedback";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstallSnippet } from "@/components/InstallSnippet";
import { PlatformGuideLayout, guideSectionClass, guideHeadingClass, guideCodeClass } from "@/components/PlatformGuideLayout";
import { mobileGuides } from "@/lib/mobile-guides";
import { pageMetadata } from "@/lib/site";

type Platform = keyof typeof mobileGuides;

export function generateStaticParams() {
  return Object.keys(mobileGuides).map(platform => ({ platform }));
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  if (!Object.hasOwn(mobileGuides, platform)) return {};
  const guide = mobileGuides[platform as Platform];
  return pageMetadata({ title: `${guide.title} · Modern Icon`, description: guide.description, path: `/mobile/${platform}` });
}

const sections = [
  { id: "install", title: "Install" },
  { id: "usage", title: "Add an icon" },
  { id: "selection", title: "Selection and accessibility" },
  { id: "resources", title: "Resources" },
];

export default async function MobileGuide({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  if (!Object.hasOwn(mobileGuides, platform)) notFound();
  const guide = mobileGuides[platform as Platform];

  return (
    <PlatformGuideLayout platform={platform === "android-compose" ? "compose" : platform} title={`Modern Icon for ${guide.title}`} description={guide.description} sections={sections}>
      <section id="install" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Install</h2>
        {guide.steps.map((step, index) => (
          <div key={step} className="space-y-2">
            <p className="text-muted">{step}</p>
            {guide.commands[index] && <InstallSnippet value={guide.commands[index]} />}
          </div>
        ))}
        <a href={guide.link} className="inline-block text-sm text-accent hover:underline">{guide.linkLabel}</a>
      </section>
      <section id="usage" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Add an icon</h2>
        <p className="text-muted">Use this example to keep the saved state in your app and update it when the icon is tapped.</p>
        <pre className={guideCodeClass}><code>{guide.example}</code></pre>
      </section>
      <section id="selection" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Selection and accessibility</h2>
        <p className="text-muted">Pass the current selection through active and update it in the tap handler. Give interactive icons a clear accessibility label. Check the selected appearance and reduced-motion behavior on the target device.</p>
        <p className="text-muted">{nativeFeedback[platform as Platform]}</p>
      </section>
      <section id="resources" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Resources</h2>
        <a href={guide.link} className="block text-sm text-accent hover:underline">{guide.linkLabel}</a>
        <Link href="/documentation#mobile" className="text-sm text-accent hover:underline">View all installation guides ↗</Link>
      </section>
    </PlatformGuideLayout>
  );
}
