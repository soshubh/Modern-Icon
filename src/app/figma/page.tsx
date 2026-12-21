import Link from "next/link";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { pageMetadata } from "@/lib/site";
import manifest from "../../../Modern Icon/manifest.json";

const description = "Find icons, preview their motion and insert editable vectors in Figma Design, FigJam, Slides and Buzz.";
export const metadata = pageMetadata({ title: "Figma Plugin for Editable SVG Icons | Modern Icon", description, path: "/figma" });

const sections = [
  { id: "plugin", title: "Figma plugin" },
  { id: "customize", title: "Customize an icon" },
  { id: "insert", title: "Insert a vector" },
  { id: "export", title: "Copy SVG or code" },
];

export default function FigmaPage() {
  return (
    <PlatformGuideLayout title="Modern Icon for Figma" description={description} sections={sections} showBackLink={false}>
      <section id="plugin" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Figma plugin</h2>
        <p><strong className="text-accent">In review.</strong> The Community listing may be unavailable until Figma approves the plugin. You can preview the interface below.</p>
        <video controls playsInline preload="metadata" aria-label="Modern Icon plugin walkthrough with on-screen instructions" className="aspect-video w-full rounded-xl border border-line-strong bg-surface" src="/modern-icon-walkthrough.mp4" />
        <div className="flex flex-wrap gap-6 text-sm font-medium text-accent">
          <a className="hover:underline" href={`https://www.figma.com/community/plugin/${manifest.id}`}>Figma Community ↗</a>
          <Link className="hover:underline" href="/#library">Browse icons ↗</Link>
        </div>
      </section>
      <section id="customize" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Customize an icon</h2>
        <p>Open Modern Icon from Plugins. Search by name or keyword, then select an icon. Try Hover, Press and Click to see how it responds. Choose Outline or Filled and adjust the size, stroke and color.</p>
        <p className="text-muted">Select the star to save a favorite. Favorites and recently inserted icons stay on your device. The plugin runs without a separate account or network connection.</p>
      </section>
      <section id="insert" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Insert a vector</h2>
        <p>Choose <strong>Insert icon</strong> to place a static vector with editable paths. In Design and FigJam it appears in the center of your view. In Slides, focus a slide first. In Buzz, select a frame.</p>
      </section>
      <section id="export" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Copy SVG or code</h2>
        <p>Choose SVG and select Copy to keep your custom styling. To bring the interaction into an app, choose a platform instead. Copy gives you an animated toggle example with default styling.</p>
        <Link href="/documentation#states" className="text-sm font-medium text-accent hover:underline">Explore interaction states ↗</Link>
      </section>
    </PlatformGuideLayout>
  );
}
