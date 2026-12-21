import Link from "next/link";
import { notFound } from "next/navigation";
import { InstallSnippet } from "@/components/InstallSnippet";
import { guideCodeClass, guideHeadingClass } from "@/components/PlatformGuideLayout";
import { guide, script } from "@/lib/guide";
import { ICONS } from "@/lib/icons";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { topics, topicPackage } from "@/lib/topics";
import { Example } from "../Example";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

async function getTopic(params: Props["params"]) {
  const { slug } = await params;
  return topics.find(topic => topic.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const topic = await getTopic(params);
  return pageMetadata({ title: `${topic.title} | Modern Icon`, description: topic.answer, path: `/guides/${topic.slug}` });
}

export default async function TopicPage({ params }: Props) {
  const topic = await getTopic(params);
  const pkg = topicPackage(topic);
  const snippet = topic.section && guide().find(item => item.id === topic.section);
  const related = topics.filter(item => item !== topic && item.icons.some(slug => topic.icons.includes(slug))).slice(0, 3);
  const url = `${SITE_URL}/guides/${topic.slug}`;
  const article = {
    "@context": "https://schema.org", "@type": "TechArticle", headline: topic.title,
    description: topic.answer, url, mainEntityOfPage: url, inLanguage: "en",
    author: { "@type": "Organization", name: "Modern Icon", url: SITE_URL },
  };
  return (
    <main className="mx-auto w-full max-w-3xl py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replaceAll("<", "\\u003c") }} />
      <Link href="/guides" className="text-sm text-foreground hover:text-accent focus-visible:text-accent hover:underline">All icon guides ↗</Link>
      <article className="mt-5 space-y-8 leading-7">
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">{topic.title}</h1>
        <p className="text-lg leading-relaxed">{topic.answer}</p>
        <p className="text-muted">{topic.example}</p>
        <div className="grid grid-cols-3 gap-3">
          {topic.icons.map(slug => {
            const icon = ICONS.find(item => item.slug === slug);
            if (!icon) throw new Error(`Missing guide icon: ${slug}`);
            return <Example key={slug} icon={icon} />;
          })}
        </div>
        <section className="space-y-3">
          <h2 className={guideHeadingClass}>Try it yourself</h2>
          <p className="text-muted">Press a symbol to toggle its fill. Select its name for the full preview and downloads.</p>
          <p>{topic.test}</p>
        </section>
        {snippet && snippet.code && (
          <section className="space-y-4">
            <h2 className={guideHeadingClass}>{snippet.title}</h2>
            {pkg && topic.section !== "html" && <InstallSnippet value={pkg.install} />}
            {topic.section === "html" && (
              <p><a href={script} download className="text-accent hover:underline">Download modern-icon.js</a> and place it at the root of your public assets before loading this example.</p>
            )}
            <pre className={guideCodeClass}><code>{snippet.code}</code></pre>
            <Link href={`/documentation#${snippet.id}`} className="text-sm text-foreground hover:text-accent focus-visible:text-accent hover:underline">Full documentation ↗</Link>
          </section>
        )}
      </article>
      <nav aria-label="Related guides" className="mt-12 grid gap-4 border-t border-line pt-6 text-foreground [&_a:hover]:text-accent [&_a:focus-visible]:text-accent">
        {related.map(item => <Link className="hover:underline" key={item.slug} href={`/guides/${item.slug}`}>{item.title} ↗</Link>)}
        <Link className="hover:underline" href="/guides">Browse all guides ↗</Link>
      </nav>
    </main>
  );
}
