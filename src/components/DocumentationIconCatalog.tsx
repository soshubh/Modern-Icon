"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Entry = { name: string; slug: string; tags: readonly string[] };

export function DocumentationIconCatalog({ icons }: { icons: readonly Entry[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return icons.filter(({ name, slug, tags }) => {
      const searchable = [name, slug, ...tags].join(" ").toLowerCase();
      return terms.every(term => searchable.includes(term));
    });
  }, [icons, query]);

  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-surface">
      <div className="border-b border-line-strong p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor="catalog-search" className="text-sm font-medium">Search icon names</label>
          <p role="status" className="text-xs text-muted">{results.length} of {icons.length} icons</p>
        </div>
        <input id="catalog-search" type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="Search by name or keyword"
          className="w-full rounded-xl border border-line-strong bg-background px-3 py-2 text-sm placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent" />
      </div>
      <div className="max-h-96 overflow-y-auto">
        {results.length ? (
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-surface-2">
              <tr>
                <th scope="col" className="px-4 py-2 font-medium">Component</th>
                <th scope="col" className="px-4 py-2 font-medium">Icon name</th>
              </tr>
            </thead>
            <tbody>
              {results.map(({ name, slug }) => (
                <tr key={slug} className="border-t border-line">
                  <td className="px-4 py-2 font-mono"><Link prefetch={false} href={`/icons/${slug}`} className="text-accent hover:underline">{name}</Link></td>
                  <td className="px-4 py-2 font-mono text-muted">{slug}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="p-5 text-sm text-muted">No matching icons. Try another name or keyword.</p>}
      </div>
    </div>
  );
}
