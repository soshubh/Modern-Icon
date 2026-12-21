import Link from "next/link";
import { notFound } from "next/navigation";
import { IconInspector } from "@/components/IconLibrary";
import { ICONS } from "@/lib/icons";
import { pageMetadata } from "@/lib/site";
import { notes } from "../../iconography/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ICONS.map(({ slug }) => ({ slug }));
}

async function getIcon(params: Props["params"]) {
  const { slug } = await params;
  return ICONS.find(icon => icon.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const icon = await getIcon(params);
  return pageMetadata({
    title: `${icon.name} Icon – Animated SVG & PNG Download | Modern Icon`,
    description: `Preview the interactive ${icon.name} icon. ${notes[icon.slug]?.motion ?? "Try hover, press and click."} Customize the outline or fill and download SVG or PNG.`,
    path: `/icons/${icon.slug}`,
  });
}

export default async function IconPage({ params }: Props) {
  const icon = await getIcon(params);
  const detail = notes[icon.slug];
  const related = ICONS.filter(other => other !== icon)
    .map(other => ({ other, score: other.tags.filter(tag => icon.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score).slice(0, 5);
  return (
    <main className="grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-20">
      <div className="space-y-5">
        <Link href="/#library" className="text-sm text-foreground hover:text-accent focus-visible:text-accent hover:underline">All icons ↗</Link>
        <h1 className="break-words text-4xl font-semibold tracking-tight md:text-6xl">{icon.name} icon</h1>
        <p className="text-lg leading-relaxed">{detail?.motion} Hover, press or click the preview to try it.</p>
        <p className="leading-7 text-muted">Download a static SVG or PNG, or copy React code to keep the animation.</p>
      </div>
      <IconInspector icon={icon} />
      <div className="space-y-4 leading-7 lg:col-start-1">
        <h2 className="text-xl font-semibold">Shape and fill</h2>
        <p className="text-muted">{detail?.scale} {detail?.fill ?? "Switch between outline and filled styles in the preview."}</p>
        <div className="flex flex-wrap gap-5 text-sm text-foreground [&_a:hover]:text-accent [&_a:focus-visible]:text-accent">
          <Link href="/guides">Icon guides ↗</Link>
          <Link href="/documentation#install">Installation guide ↗</Link>
          <Link href="/figma">Figma plugin ↗</Link>
          <Link href="/mcp">MCP server ↗</Link>
        </div>
        <h2 className="border-t border-line pt-6 text-xl font-semibold">Explore more icons</h2>
        <div className="flex flex-wrap gap-4 text-foreground [&_a:hover]:text-accent [&_a:focus-visible]:text-accent">
          {related.map(({ other }) => <Link key={other.slug} className="hover:underline" href={`/icons/${other.slug}`}>{other.name} ↗</Link>)}
        </div>
      </div>
    </main>
  );
}
