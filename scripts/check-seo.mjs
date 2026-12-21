// Run after next build to catch missing pages and broken discovery links.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => readFileSync(".next/server/app/" + file, "utf8");
const urls = [...read("sitemap.xml.body").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.ok(urls.length);
assert.equal(new Set(urls).size, urls.length);
const origin = new URL(urls[0]).origin;
assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));
const index = read("llms.txt.body");
const titles = new Set();
const descriptions = new Set();
const catalog = read("documentation.html");
const directory = read("guides.html");
const comparisons = read("compare.html");
assert.ok(urls.filter(url => url.startsWith(origin + "/compare/")).length >= 10);
for (const page of [catalog, directory, read("index.html")]) assert.ok(page.includes('href="/compare"'));
for (const url of urls) {
  const { pathname } = new URL(url);
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  assert.ok(html.includes(`rel="canonical" href="${pathname === "/" ? origin : url}"`) ||
    html.includes(`rel="canonical" href="${url}"`), "Canonical mismatch " + url);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), "Missing or duplicate title " + url);
  assert.ok(description && !descriptions.has(description), "Missing or duplicate description " + url);
  titles.add(title);
  descriptions.add(description);
  assert.ok(index.includes(`](${url})`), "Missing index entry " + url);
  if (pathname.startsWith("/icons/")) assert.ok(catalog.includes(`href="${pathname}"`), url);
  if (pathname.startsWith("/compare/")) {
    assert.ok(comparisons.includes(`href="${pathname}"`), url);
    assert.match(html, /<table /);
    assert.ok(html.includes('"citation":["https:'), url);
    for (const [, href] of html.matchAll(/href="(\/icons\/[^"]+)"/g)) assert.ok(urls.includes(origin + href), href);
  }
  if (pathname.startsWith("/guides/")) {
    assert.ok(directory.includes(`href="${pathname}"`), url);
    assert.ok(html.includes('application/ld+json'), url);
  }
}
console.log("Verified metadata, discovery links and sitemap for", urls.length, "pages.");
