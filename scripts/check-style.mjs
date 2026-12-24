// Checks icons against ICON-STYLE.md: node scripts/check-style.mjs [--set <name>] [--all]
// Errors fail the run. Warnings flag drawings to compare side by side in review.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const setName = args.includes("--set") ? args[args.indexOf("--set") + 1] : null;
const showAll = args.includes("--all");

const { ICONS } = await import(resolve(root, "src/lib/icons.ts"));
const { buildSvg } = await import(resolve(root, "src/lib/svg.ts"));
const target = setName ? (await import(resolve(root, `src/lib/icon-sets/${setName}.ts`))).icons : ICONS;
const keyframes = new Set(readFileSync(resolve(root, "src/components/motion.css"), "utf8").match(/(?<=@keyframes )mi-[\w-]+/g));
const marks = readFileSync(resolve(root, "THIRD-PARTY-MARKS.md"), "utf8").toLowerCase().replace(/\s+/g, " ");

const report = new Map();
const add = (icon, level, rule, detail) => {
  if (!report.has(icon.slug)) report.set(icon.slug, []);
  report.get(icon.slug).push({ level, rule, detail });
};

const keyframe = click => click?.split(" ")[0];
const shapesOf = icon => icon.parts.flatMap(part => part.shapes);
const isLogo = shape => String(shape.attrs.transform ?? "").startsWith("translate(6 6) scale(.5)");

for (const icon of target) {
  const parts = icon.parts.filter(part => !part.fx);
  const clicks = [icon.root?.click, ...icon.parts.map(part => part.click)].filter(Boolean).map(keyframe);

  // Motion: each icon needs its own movement, not a shared settle.
  const generic = clicks.filter(name => /^mi-accent-\d+$/.test(name));
  if (generic.length) add(icon, "error", "motion-generic", `${generic.length} part(s) use the shared ${[...new Set(generic)].join(", ")} keyframes; write mi-${icon.slug}-<part> keyframes`);
  const missing = clicks.filter(name => !keyframes.has(name));
  if (missing.length) add(icon, "error", "motion-missing", `${[...new Set(missing)].join(", ")} not defined in motion.css`);
  // Brand marks must be declared and sourced.
  if (shapesOf(icon).some(isLogo)) {
    const words = icon.name.replace(/Logo$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
    if (!marks.includes(words) && !marks.includes(words.replace(/ /g, ""))) {
      add(icon, "error", "brand-source", `"${words}" is not listed in THIRD-PARTY-MARKS.md; use the brand's official path and list it`);
    }
  }

  // Plates are for open strokes only (arrows, chevrons, connectors, brand marks).
  const plated = icon.parts.some(part => part.id === "plate");
  const closed = shapesOf(icon).some(shape => shape.role === "fill" && !isLogo(shape));
  if (plated && closed) add(icon, "warn", "plate-closed", "plated icon also draws a closed fill shape; drop the plate");
  if (!parts.length) add(icon, "error", "parts", "no visible parts");
}

// Size and placement, measured in Chrome like scripts/preview-set.mjs.
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.setContent(target.map(icon => `<div data-slug="${icon.slug}">${buildSvg(icon, { variant: "outline", color: "#000", strokeWidth: 1.25 })}</div>`).join(""));
  const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-slug]")].map(el => {
    const b = el.querySelector("svg").getBBox();
    return { slug: el.dataset.slug, w: b.width, h: b.height, cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
  }));
  for (const box of boxes) {
    const icon = target.find(i => i.slug === box.slug);
    const size = Math.max(box.w, box.h);
    // Brand marks keep their own proportions inside the plate.
    if (size < 13 && icon.slug !== "dot" && !shapesOf(icon).some(isLogo)) {
      add(icon, "error", "optical-size", `artwork is ${size.toFixed(1)} units; the set uses 14–17 inside 3.5–20.5`);
    }
    if (Math.hypot(box.cx - 12, box.cy - 12) > 2.25) add(icon, "warn", "centre", `artwork centre is ${(box.cx - 12).toFixed(1)}, ${(box.cy - 12).toFixed(1)} off the grid centre`);
  }
} finally {
  await browser.close();
}

let errors = 0, warnings = 0;
const byRule = {};
for (const [slug, items] of report) {
  for (const item of items) {
    if (item.level === "error") errors++;
    else warnings++;
    byRule[item.rule] = (byRule[item.rule] ?? 0) + 1;
  }
  if (showAll || items.some(item => item.level === "error")) {
    console.log(`${slug}\n${items.map(item => `  ${item.level === "error" ? "✗" : "!"} ${item.rule}: ${item.detail}`).join("\n")}`);
  }
}
const clean = target.length - report.size;
console.log(`\n${target.length} icons · ${clean} clean · ${errors} errors · ${warnings} warnings`);
console.log(Object.entries(byRule).map(([rule, n]) => `  ${rule}: ${n}`).join("\n"));
process.exitCode = errors ? 1 : 0;
