import Link from "next/link";
import { comparisons, comparisonPath } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/site";

const title = "Compare icon libraries";
const description = "Compare Modern Icon with Lucide, Heroicons, Phosphor, Material Symbols and more. Choose by visual style, interaction, delivery format and project needs.";
export const metadata = pageMetadata({ title: title + " | Modern Icon", description, path: "/compare" });

export default function ComparePage() {
  return (
    <main className="pb-24 pt-16 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Start with the job your icons need to do. Each comparison covers where the other library shines, when Modern Icon fits and a control you can try.
      </p>
      <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium text-foreground [&_a:hover]:text-accent [&_a:focus-visible]:text-accent">
        <Link href="/#library">Try Modern Icon ↗</Link>
        <Link href="/iconography">Explore iconography ↗</Link>
        <Link href="/documentation">Installation guide ↗</Link>
      </div>
      <table className="mt-12 w-full table-fixed text-left text-sm leading-6 md:text-base">
        <caption className="sr-only">Icon libraries compared with Modern Icon by strength and example</caption>
        <thead className="border-b border-line-strong">
          <tr>
            <th scope="col" className="w-2/5 py-4 pr-3 sm:w-1/4">Library</th>
            <th scope="col" className="py-4 sm:pr-8">Where it shines</th>
            <th scope="col" className="hidden w-1/3 py-4 sm:table-cell">Example</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {comparisons.map(({ name, slug, strength, task }) => (
            <tr key={slug} className="align-top">
              <th scope="row" className="py-5 pr-3 font-medium">
                <Link className="text-foreground hover:text-accent focus-visible:text-accent hover:underline" href={comparisonPath(slug)} aria-label={`Modern Icon vs ${name}`}>{name} ↗</Link>
              </th>
              <td className="py-5 text-muted sm:pr-8">{strength}</td>
              <td className="hidden py-5 sm:table-cell">{task}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
        These comparisons are written by Modern Icon. Each page links to the other project’s own documentation. Iconify is included for teams choosing between a single family and a multi-library framework.
      </p>
    </main>
  );
}
