import { buildAdapters } from "./build-adapters.mjs";
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const dist = "library/dist";
rmSync(dist, { recursive: true, force: true });
execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "-p", "library"], { stdio: "inherit" });

const { ICONS, DEFAULT_STROKE } = await import("../library/dist/lib/icons.js");
const { buildSvg } = await import("../library/dist/lib/export.js");
for (const file of ["icons", "export", "icon-kit"]) {
  for (const ext of ["js", "d.ts"]) rmSync(`${dist}/lib/${file}.${ext}`, { force: true });
}
rmSync(`${dist}/lib/icon-sets`, { recursive: true, force: true });
copyFileSync("src/components/motion.css", `${dist}/styles.css`);
const variants = ["outline", "filled"];
for (const dir of ["icons", ...variants.map(v => "svg/" + v)]) {
  mkdirSync(`${dist}/${dir}`, { recursive: true });
}

const index = ['export { useIconState } from "./components/useIconState.js";'];
const names = new Set();
const slugs = new Set();
for (const icon of ICONS) {
  const { name, slug } = icon;
  if (!/^[A-Z]\w*$/.test(name) || !/^[a-z][a-z0-9-]*$/.test(slug) || names.has(name) || slugs.has(slug)) {
    throw new Error(`Invalid or duplicate icon: ${name} (${slug})`);
  }
  names.add(name);
  slugs.add(slug);
  const path = `${dist}/icons/${slug}`;
  writeFileSync(path + ".js", `"use client";
import { createIcon } from "../components/createIcon.js";
export const ${name} = /* @__PURE__ */ createIcon(${JSON.stringify(icon)});
`);
  writeFileSync(path + ".d.ts", `import type { createIcon } from "../components/createIcon.js";
export declare const ${name}: ReturnType<typeof createIcon>;
`);
  index.push(`export { ${name} } from "./icons/${slug}.js";`);
  for (const variant of variants) {
    const svg = buildSvg(icon, { variant, color: "currentColor", strokeWidth: DEFAULT_STROKE });
    writeFileSync(`${dist}/svg/${variant}/${slug}.svg`, svg);
  }
}
writeFileSync(`${dist}/index.js`, index.join("\n") + "\n");
index.push('export type { IconProps } from "./components/AnimatedIcon.js";',
  'export type { IconState, IconStatus, Variant } from "./lib/icon-model.js";');
writeFileSync(`${dist}/index.d.ts`, index.join("\n") + "\n");

await build({
  absWorkingDir: process.cwd(),
  entryPoints: {
    web: "src/lib/web.ts",
    runtime: "src/lib/web-runtime.ts",
  },
  bundle: true,
  format: "esm",
  target: "es2020",
  loader: { ".css": "text" },
  outdir: dist,
  minify: true,
});
writeFileSync(dist + "/web.d.ts", `export {};
declare global {
  interface HTMLElementTagNameMap {
    "modern-icon": HTMLElement;
  }
}
`);

buildAdapters(ICONS);
