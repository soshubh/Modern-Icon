import { chromium } from "playwright-core";
import svgpath from "svgpath";
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ICONS } from "../src/lib/icons.ts";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const output = (path, content) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};

// Normalize SVG primitives and arcs once, before shipping the native packages.
function geometry({ tag, attrs: a }) {
  const { cx, cy, r, x, y, width: w, height: h } = a;
  const k = Math.min(a.rx, w / 2, h / 2);
  const arc = 'a' + k + ' ' + k + ' 0 0 1 ';
  const d = {
    path: a.d,
    line: `M${a.x1} ${a.y1}L${a.x2} ${a.y2}`,
    circle: `M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,
    rect: `M${x+k} ${y}h${w-2*k}${arc}${k} ${k}v${h-2*k}${arc}${-k} ${k}h${2*k-w}${arc}${-k} ${-k}v${2*k-h}${arc}${k} ${-k}Z`,
  }[tag];
  const path = svgpath(d).abs().unshort().unarc();
  if (a.transform) path.transform(a.transform);
  if (path.err) throw Error(path.err);
  path.iterate(([op, n], _, px, py) => {
    if (op === "H") return [["L", n, py]];
    if (op === "V") return [["L", px, n]];
  });
  path.round(4);
  const commands = path.segments.map(([op, ...args]) => {
    const id = "MLQCZ".indexOf(op.toUpperCase());
    if (id < 0 || !args.every(Number.isFinite)) throw Error("Invalid path " + d);
    return [id, ...args];
  });
  return { d: path.toString(), commands };
}

const chrome = await chromium.launch({ channel: "chrome" });
let catalog;
try {
  const page = await chrome.newPage({ reducedMotion: "no-preference" });
  await page.addScriptTag({ content: readFileSync("library/dist/web.js", "utf8"), type: "module" });
  catalog = await page.evaluate(async icons => {
    await customElements.whenDefined("modern-icon");
    const el = document.createElement("modern-icon");
    el.setAttribute("state", "click");
    el.setAttribute("stroke-width", "1");
    document.body.append(el);
    const result = {};
    for (const { slug, clickMs = 900 } of icons) {
      el.setAttribute("name", slug);
      const item = { ms: clickMs };
      for (const variant of ["outline", "filled"]) {
        el.setAttribute("variant", variant);
        const svg = el.shadowRoot.querySelector("svg");
        const animations = svg.getAnimations({ subtree: true });
        if (!animations.length) throw Error("Missing motion " + slug);
        animations.forEach(animation => animation.pause());
        const root = svg.querySelector(":scope > g");
        const groups = [...root.firstElementChild.children, ...svg.querySelectorAll("mask > g")];
        const layers = groups.map(g => ({
          cut: !!g.closest("mask"),
          shapes: Array.from(g.children, node => ({
            tag: node.localName,
            attrs: Object.fromEntries(Array.from(node.attributes, a =>
              [a.name, Number.isFinite(+a.value) ? +a.value : a.value])),
            fill: ["currentColor", "black"].includes(node.getAttribute("fill")),
            stroke: node.getAttribute("stroke") === "none" ? 0 : +(node.getAttribute("stroke-width") || 1),
          })),
          frames: [],
        }));
        const matrix = style => {
          const [x,y] = style.transformOrigin.split(" ").map(parseFloat);
          return new DOMMatrix().translate(x,y)
            .multiply(new DOMMatrix(style.transform === "none" ? undefined : style.transform))
            .translate(-x,-y);
        };
        // Frame zero is rest. Subsequent frames cover the full click including release.
        for (let i = -1; i <= 30; i++) {
          for (const a of animations) a.currentTime = i < 0 ? clickMs + 1 : clickMs * i / 30;
          const parent = getComputedStyle(root);
          const base = matrix(parent);
          groups.forEach((g, j) => {
            const style = getComputedStyle(g);
            const m = base.multiply(matrix(style));
            layers[j].frames.push([m.a,m.b,m.c,m.d,m.e,m.f,parent.opacity * style.opacity]
              .map(v => +v.toFixed(4)));
          });
        }
        item[variant] = layers.filter(l => l.shapes.length);
      }
      result[slug] = item;
    }
    return result;
  }, ICONS);
} finally {
  await chrome.close();
}

for (const icon of ICONS) {
  const item = catalog[icon.slug];
  for (const layers of [item.outline, item.filled]) {
    if (!layers.some(l => !l.cut)) throw Error(icon.name);
    for (const layer of layers) {
      if (layer.frames.every(f => String(f) === String(layer.frames[0]))) layer.frames.length = 1;
      for (const shape of layer.shapes) {
        Object.assign(shape, geometry(shape));
        delete shape.attrs;
        delete shape.tag;
      }
    }
  }
}
const json = skip => JSON.stringify(catalog, (key, value) => key === skip ? undefined : value);
const data = json("commands");
output("native/swift/Sources/ModernIcon/icons.json", json("d"));
output("native/compose/src/main/assets/modern_icon/icons.json", data);
output("native/flutter/assets/icons.json", data);
output("native/react-native/icons.json", data);
output("native/react-native/index.js", 'import { createIcon } from "./renderer";\n' +
  ICONS.map(({ name, slug }) => `export const ${name} = createIcon("${slug}");`).join("\n") + "\n");
output("native/react-native/index.d.ts", readFileSync("native/react-native/types.txt","utf8") +
  ICONS.map(({ name }) => `export declare const ${name}: ComponentType<IconProps>;`).join("\n") + "\n");
for (const dir of ["react-native","swift","compose","flutter"]) {
  for (const file of ["LICENSE","THIRD-PARTY-MARKS.md"]) copyFileSync(file, "native/" + dir + "/" + file);
}
console.log("Generated", ICONS.length, "native icons");
