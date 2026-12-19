import { build } from "esbuild";
import { compile } from "svelte/compiler";
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const baseline = new URL("../bundle-sizes.json", import.meta.url);
const update = process.argv.includes("--update");
const previous = update ? {} : JSON.parse(readFileSync(baseline, "utf8"));
const entries = {
  "modern-icon": 'import "modern-icon";',
  "modern-icon-heart": 'import "modern-icon/icons/heart";',
  "modern-icon-react": 'import "modern-icon-react/styles.css"; export { Heart } from "modern-icon-react";',
  "modern-icon-vue": 'export { Heart } from "modern-icon-vue";',
  "modern-icon-svelte": 'export { Heart } from "modern-icon-svelte";',
};

async function measure(contents) {
  const { outputFiles } = await build({
    stdin: { contents, resolveDir: process.cwd() },
    bundle: true,
    minify: true,
    write: false,
    outdir: "build/size",
    target: "es2020",
    format: "esm",
    external: ["react", "vue", "svelte"],
    conditions: ["browser", "svelte"],
    plugins: [{
      name: "svelte",
      setup(builder) {
        builder.onLoad({ filter: /\.svelte$/ }, ({ path }) => ({
          contents: compile(readFileSync(path, "utf8"), { filename: path }).js.code,
        }));
      },
    }],
  });
  // A browser downloads JS and CSS as separate compressed responses.
  const sizes = { minified: 0, gzip: 0 };
  for (const { contents } of outputFiles) {
    sizes.minified += contents.length;
    sizes.gzip += gzipSync(contents, { level: 9 }).length;
  }
  if (!sizes.minified) throw new Error("Empty consumer bundle");
  return sizes;
}

const sizes = {};
const report = [
  "### Modern Icon bundle sizes (bytes)",
  "| Package | Minified | Gzip | Gzip change | Gzip limit | Result |",
  "| --- | ---: | ---: | ---: | ---: | --- |",
];
for (const [name, contents] of Object.entries(entries)) {
  const { minified, gzip } = sizes[name] = await measure(contents);
  const reference = update ? gzip : previous[name]?.gzip;
  if (!Number.isSafeInteger(reference) || reference <= 0) throw new Error("Missing size baseline for " + name);
  const limit = Math.ceil(reference * 1.1);
  const delta = gzip - reference;
  const failed = gzip > limit;
  if (failed) process.exitCode = 1;
  report.push(`| ${name} | ${minified} | ${gzip} | ${delta > 0 ? "+" : ""}${delta} | ${limit} | ${failed ? "OVER" : "OK"} |`);
}
if (update) writeFileSync(baseline, JSON.stringify(sizes, null, 2) + "\n");
const markdown = report.join("\n") + "\n";
console.log(markdown);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
