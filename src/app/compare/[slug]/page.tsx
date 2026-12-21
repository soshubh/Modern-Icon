import Link from "next/link";
import { notFound } from "next/navigation";
import { Example } from "@/app/guides/Example";
import { comparisons, comparisonPath, comparisonSlug } from "@/lib/comparisons";
import { ICONS } from "@/lib/icons";
import { pageMetadata, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return comparisons.map(({ slug }) => ({ slug: comparisonSlug(slug) }));
}

async function lookup(params: Props["params"]) {
  const { slug } = await params;
  return comparisons.find(item => comparisonSlug(item.slug) === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const item = await lookup(params);
  return pageMetadata({
    title: `Modern Icon vs ${item.name} | Icon Library Comparison`,
    description: `Compare Modern Icon with ${item.name}. ${item.task} and try the interactive examples before choosing a library.`,
    path: comparisonPath(item.slug),
  });
}

export default async function ComparisonPage({ params }: Props) {
  const item = await lookup(params);
  const { name, strength, modern, rows, task, advice, icons, next, sources } = item;
  const { workflow } = item;
  const features: [string, string, string, string?][] = [
    ["Interaction", "Hover, press or click to play motion designed for each icon. Bind the fill to your app’s selected state.", workflow.motion, "/#library"],
    ["Web packages", "Four packages cover React, Vue, Svelte and plain JavaScript via a custom element.", workflow.web, "/documentation#install"],
    ["Mobile packages", "Four alpha packages bring tap animations and selection to React Native, Flutter, SwiftUI and Android Compose.", workflow.mobile, "/documentation#mobile"],
    ["Figma", "Preview motion, insert editable static vectors or copy animated code. The Community plugin is in review.", workflow.figma, "/figma"],
    ["AI setup", "The local MCP server searches the catalog and returns SVGs or interactive code for all eight platforms.", workflow.assistant, "/mcp"],
    ...rows,
  ];
  const title = `Modern Icon vs ${name}`;
  const related = comparisons.filter(other => other !== item)
    .sort((a, b) => overlap(b.icons) - overlap(a.icons)).slice(0, 3);
  function overlap(list: string[]) {
    return list.filter(slug => icons.includes(slug)).length;
  }
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title,
    url: SITE_URL + comparisonPath(item.slug), citation: sources.map(([, url]) => url),
    author: { "@type": "Organization", name: "Modern Icon", url: SITE_URL },
  };

  return (
    <main className="pb-24 pt-16 md:pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replaceAll("<", "\\u003c") }} />
      <Link className="text-sm text-foreground hover:text-accent focus-visible:text-accent hover:underline" href="/compare">All comparisons ↗</Link>
      <article className="mt-5 space-y-12 md:space-y-16">
        <header>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
          <dl className="mt-8 grid gap-6 leading-7 sm:grid-cols-2 sm:gap-12">
            <div>
              <dt className="font-semibold">When to choose Modern Icon</dt>
              <dd className="mt-2 text-muted">{modern}</dd>
            </div>
            <div>
              <dt className="font-semibold">Where {name} shines</dt>
              <dd className="mt-2 text-muted">{strength}.</dd>
            </div>
          </dl>
        </header>
        <section>
          <h2 className="mb-3 text-2xl font-semibold tracking-tight">From design to code</h2>
          <p className="mb-4 max-w-2xl leading-7 text-muted">Modern Icon pairs eight platform packages with a Figma plugin and a local MCP server. Try the icons below or open a feature for setup instructions.</p>
          <table className="w-full table-fixed text-left text-sm leading-6 sm:text-base sm:leading-7">
            <caption className="sr-only">{title} feature comparison</caption>
            <thead className="border-b border-line-strong">
              <tr className="max-sm:grid max-sm:grid-cols-2">
                <th scope="col" className="max-sm:sr-only py-4 pr-2 sm:w-1/5">Feature</th>
                <th scope="col" className="py-4 pr-3 text-accent">Modern Icon</th>
                <th scope="col" className="py-4">{name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line [overflow-wrap:anywhere]">
              {features.map(([feature, ours, theirs, href]) => (
                <tr key={feature} className="align-top max-sm:grid max-sm:grid-cols-2">
                  <th scope="row" className="py-5 pr-2 font-medium max-sm:col-span-2 max-sm:pb-0 sm:pr-6">
                    {href ? <Link href={href} className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:text-accent">{feature}</Link> : feature}
                  </th>
                  <td className="py-5 max-sm:pt-2 pr-3 text-muted sm:pr-8">{ours}</td>
                  <td className="py-5 max-sm:pt-2 text-muted">{theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm leading-6 text-muted">The AI row shows one way to use each library with an assistant. Other integrations may be available.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <span className="text-muted">Official references</span>
            <Link href="/documentation" className="text-foreground hover:text-accent focus-visible:text-accent hover:underline">Modern Icon docs ↗</Link>
            {sources.map(([label, url]) => <a key={url} className="text-foreground hover:text-accent focus-visible:text-accent hover:underline" href={url}>{label} ↗</a>)}
          </div>
        </section>
        <section className="grid items-center gap-8 border-y border-line-strong py-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">{task}</h2>
            <p className="leading-7 text-muted">{advice}</p>
            <Link href={next[1]} className="inline-block text-sm text-accent hover:underline">{next[0]} ↗</Link>
          </div>
          <div>
            <h3 className="mb-4 font-medium">Try Modern Icon</h3>
            <div className="grid grid-cols-3 gap-2">
              {icons.map(slug => {
                const icon = ICONS.find(candidate => candidate.slug === slug);
                if (!icon) throw new Error(`Unknown comparison icon: ${slug}`);
                return <Example key={slug} icon={icon} />;
              })}
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">Press a symbol to toggle its fill. Open its name for state previews and SVG or PNG downloads.</p>
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Explore Modern Icon</h2>
          <p className="max-w-2xl leading-7 text-muted">
            Browse the <Link href="/#library" className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:text-accent">icon gallery</Link> or inspect the <Link href="/iconography" className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:text-accent">design grid</Link>.
            For handoff, preview the <Link href="/figma" className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:text-accent">Figma plugin</Link> or use the <Link href="/mcp" className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:text-accent">MCP server</Link> to get code from your assistant.
          </p>
        </section>
      </article>
      <nav aria-label="More comparisons" className="mt-10 flex flex-wrap gap-5 border-t border-line pt-6 text-sm text-foreground [&_a:hover]:text-accent [&_a:focus-visible]:text-accent">
        {related.map(other => <Link key={other.slug} className="hover:underline" href={comparisonPath(other.slug)}>Modern Icon vs {other.name} ↗</Link>)}
      </nav>
    </main>
  );
}
