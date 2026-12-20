// Renders a new icon set for review: node scripts/preview-set.mjs <set>
// Reads src/lib/icon-sets/<set>.ts (export const icons) and <set>.css (its keyframes).
import { build } from "esbuild";
import { chromium } from "playwright-core";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const set = process.argv[2];
if (!set) throw Error("Usage: node scripts/preview-set.mjs <set>");
const setTs = resolve(root, `src/lib/icon-sets/${set}.ts`);
const setCss = resolve(root, `src/lib/icon-sets/${set}.css`);
const motion = readFileSync(resolve(root, "src/components/motion.css"), "utf8");
const extra = existsSync(setCss) ? readFileSync(setCss, "utf8") : "";

const problems = [];
const frameNames = css => [...css.matchAll(/@keyframes ([\w-]+)/g)].map(m => m[1]);
const known = new Set(frameNames(motion));
for (const name of frameNames(extra)) {
  if (known.has(name)) problems.push(`keyframes ${name} already exists`);
  known.add(name);
}

const { icons } = await import(setTs);
const { ICONS } = await import(resolve(root, "src/lib/icons.ts"));
const taken = new Set(ICONS.filter(icon => !icons.includes(icon)).map(icon => icon.slug));
for (const icon of icons) {
  if (taken.has(icon.slug)) problems.push(`${icon.slug} already exists in the library`);
  if (icon.tags.some(tag => tag.includes("social") || tag.includes("life")) || icon.slug.includes("life")) {
    problems.push(`${icon.slug} uses a reserved search word (social or life)`);
  }
  const fills = icon.parts.some(part => !part.fx && part.shapes.some(shape => shape.role === "fill" || shape.role === "plate"));
  if (!fills) problems.push(`${icon.slug} has no fill or plate shape for the active state`);
  const clicks = [icon.root, ...icon.parts].map(part => part.click).filter(Boolean);
  if (!clicks.length) problems.push(`${icon.slug} has no click animation`);
  for (const click of clicks) {
    const name = click.split(" ")[0];
    if (!known.has(name)) problems.push(`${icon.slug} uses undefined keyframes ${name}`);
  }
}

const { outputFiles } = await build({
  stdin: {
    contents: `import { registerIcons } from ${JSON.stringify(resolve(root, "src/lib/web-runtime.ts"))};
import { icons } from ${JSON.stringify(setTs)};
registerIcons(icons);`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  write: false,
  plugins: [{
    name: "motion",
    setup(b) {
      b.onLoad({ filter: /motion\.css$/ }, () => ({ contents: motion + "\n" + extra, loader: "text" }));
    },
  }],
});
const script = outputFiles[0].text;

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 200 }, deviceScaleFactor: 1 });
  const S = 72;
  const rows = icons.map(icon => `<div class="row" data-slug="${icon.slug}">
    <div class="name">${icon.name}</div>
    <modern-icon name="${icon.slug}" size="${S}" state="idle"></modern-icon>
    <modern-icon name="${icon.slug}" size="${S}" state="idle" variant="filled"></modern-icon>
    <modern-icon name="${icon.slug}" size="${S}" state="idle" active="false" data-activate></modern-icon>
    <span class="sep"></span>
    ${Array.from({ length: 6 }, (_, i) => `<modern-icon name="${icon.slug}" size="${S}" state="idle" data-frame="${i}"></modern-icon>`).join("")}
  </div>`).join("");
  await page.setContent(`<style>
    body{margin:0;padding:12px;background:#0b0b0b;color:#e8e8e8;font:12px system-ui}
    .row{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #222}
    .name{width:110px}.sep{width:1px;height:${S}px;background:#333;margin:0 6px}
    modern-icon{background:#141414;border-radius:8px}
    .head{display:flex;gap:10px;color:#777;padding-left:120px}
  </style><div class="head">outline · filled · active | click frames 0 → 700ms</div>${rows}`);
  await page.addScriptTag({ type: "module", content: script });
  await page.waitForFunction(n => document.querySelectorAll("modern-icon").length === n &&
    [...document.querySelectorAll("modern-icon")].every(el => el.shadowRoot?.querySelector("svg")), icons.length * 9);

  const margins = await page.evaluate(() => {
    const out = [];
    for (const row of document.querySelectorAll(".row")) {
      const icon = row.querySelector("modern-icon");
      for (const variant of ["outline", "filled"]) {
        icon.setAttribute("variant", variant);
        for (let width = 1; width <= 2.5; width += 0.25) {
          icon.setAttribute("stroke-width", String(width));
          const svg = icon.shadowRoot.querySelector("svg");
          for (const shape of svg.querySelectorAll(":scope > g .mi-part:not(.mi-fx) > :is(path,circle,rect,line)")) {
            let { x, y, width: w, height: h } = shape.getBBox();
            const matrix = shape.transform.baseVal.consolidate()?.matrix;
            if (matrix) {
              const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => new DOMPoint(px, py).matrixTransform(matrix));
              x = Math.min(...pts.map(p => p.x)); y = Math.min(...pts.map(p => p.y));
              w = Math.max(...pts.map(p => p.x)) - x; h = Math.max(...pts.map(p => p.y)) - y;
            }
            const style = getComputedStyle(shape);
            const pad = style.stroke === "none" ? 0 : parseFloat(style.strokeWidth) / 2;
            const margin = Math.min(x, y, 24 - x - w, 24 - y - h) - pad;
            if (margin < 2 - 0.001) out.push(`${row.dataset.slug} ${variant} stroke ${width}: margin ${margin.toFixed(2)}`);
          }
        }
      }
      icon.setAttribute("variant", "outline");
      icon.removeAttribute("stroke-width");
    }
    return [...new Set(out.map(line => line.replace(/ stroke [\d.]+/, "")))];
  });
  problems.push(...margins);

  await page.evaluate(() => document.querySelectorAll("[data-activate]").forEach(el => el.setAttribute("active", "true")));
  await page.waitForTimeout(900);
  const height = await page.evaluate(() => document.body.scrollHeight);
  await page.setViewportSize({ width: 1100, height });
  // Frames: start every click together, then freeze each frame column at its own time.
  await page.evaluate(() => document.querySelectorAll("[data-frame]").forEach(el => el.setAttribute("state", "click")));
  const times = [0, 120, 240, 360, 500, 680];
  const start = Date.now();
  for (let i = 0; i < times.length; i++) {
    while (Date.now() - start < times[i]) await page.waitForTimeout(4);
    await page.evaluate(i => document.querySelectorAll(`[data-frame="${i}"]`).forEach(el => {
      for (const a of el.shadowRoot.getAnimations({ subtree: true })) a.pause();
    }), i);
  }
  const out = `/tmp/preview-${set}.png`;
  await page.screenshot({ path: out, fullPage: true });
  console.log(`Preview: ${out}`);
} finally {
  await browser.close();
}
console.log(problems.length ? "Problems:\n- " + problems.join("\n- ") : "No problems found.");
