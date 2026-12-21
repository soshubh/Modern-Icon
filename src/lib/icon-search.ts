import MiniSearch from "minisearch";
import { ICONS } from "./icons.ts";

function words(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const aliases: Record<string, string> = {
  bookmark: "save for later",
  arrowleft: "go back",
};

function buildIndex() {
  const index = new MiniSearch({
    fields: ["name", "parts", "keywords"],
    tokenize: text => words(text).split(" ").filter(Boolean),
    searchOptions: {
      combineWith: "AND",
      boost: { name: 4, parts: 2 },
    },
  });
  index.addAll(ICONS.map(({ name, slug, tags }, id) => ({
    id,
    name: slug,
    parts: name.replace(/([a-z0-9])([A-Z])/g, "$1 $2"),
    keywords: [...tags, aliases[slug]].join(" "),
  })));
  return index;
}

let index: ReturnType<typeof buildIndex> | undefined;

export function searchIcons(query: string) {
  if (!query.trim()) return ICONS;
  const q = words(query);
  if (!q || q.length > 128) return [];

  index ??= buildIndex();
  const matches = index.search(q, { prefix: true });
  const scores = new Map<number, number>(matches.map(hit => [hit.id, hit.score]));

  // MiniSearch counts a transposition as two edits. Try explicit swaps before
  // widening the search so "haert" finds Heart without matching Chart.
  if (!matches.length) {
    const queries = q.split(" ").map(term => ({
      combineWith: "OR" as const,
      queries: [term, ...transpositions(term)],
    }));
    const swapped = index.search({ combineWith: "AND", queries });
    const fallback = swapped.length ? swapped : index.search(q, {
      fuzzy: term => term.length >= 8 ? 2 : term.length >= 3 ? 1 : false,
    });
    for (const { id, score } of fallback) scores.set(id, score);
  }

  // Equal keyword matches retain catalog order. Keep partial matches like "art".
  const rank = ICONS.map(({ slug, tags }, id) => {
    if (slug === q) return Infinity;
    if (tags.includes(q)) return Number.MAX_VALUE;
    if (scores.has(id)) return scores.get(id)!;
    return slug.includes(q) || tags.some(tag => tag.includes(q)) ? 0 : -1;
  });
  return ICONS.map((_, id) => id)
    .filter(id => rank[id] >= 0)
    .sort((a, b) => rank[b] - rank[a])
    .map(id => ICONS[id]);
}

function transpositions(term: string) {
  const alternatives: string[] = [];
  if (term.length < 4 || term.length > 32) return alternatives;
  for (let i = 1; i < term.length; i++) {
    if (term[i] !== term[i - 1]) {
      alternatives.push(term.slice(0, i - 1) + term[i] + term[i - 1] + term.slice(i + 1));
    }
  }
  return alternatives;
}
