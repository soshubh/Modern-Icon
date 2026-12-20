import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const cwd = mkdtempSync(join(tmpdir(), "modern-icon-"));
const run = (command, args) => execFileSync(command, args, { cwd, stdio: "inherit" });
try {
  const archive = execFileSync("npm", ["pack", "./library", "--silent"], { encoding: "utf8" }).trim().split("\n").at(-1);
  writeFileSync(join(cwd, "package.json"), '{"type":"module","private":true}');
  run("npm", ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", resolve(archive)]);
  run(process.execPath, ["--input-type=module", "-e", "import 'modern-icon-react/web';"]);
  // Supply the host app's React peers without a registry connection.
  for (const pkg of ["react", "react-dom", "@types"]) {
    symlinkSync(resolve("node_modules", pkg), join(cwd, "node_modules", pkg), "junction");
  }
  writeFileSync(join(cwd, "example.tsx"), `
    import { Heart, type IconProps, useIconState } from "modern-icon-react";
    import { Bell } from "modern-icon-react/icons/bell";
    const props: IconProps = { variant: "filled", size: 32 };
    export function Example() {
      const { state, handlers } = useIconState();
      return <button {...handlers}><Heart {...props} state={state} /><Bell /></button>;
    }
    // @ts-expect-error Unsupported variants must fail type checking.
    const invalid = <Heart variant="solid" />;
  `);
  run(process.execPath, [resolve("node_modules/typescript/bin/tsc"), "--noEmit", "--strict", "--module", "NodeNext", "--jsx", "react-jsx", "--types", "react", "example.tsx"]);
  writeFileSync(join(cwd, "check.mjs"), `
    import assert from "node:assert/strict";
    import { readFileSync } from "node:fs";
    import { createElement } from "react";
    import { renderToStaticMarkup } from "react-dom/server";
    import * as icons from "modern-icon-react";
    const css = readFileSync(new URL(import.meta.resolve("modern-icon-react/styles.css")), "utf8");
    assert.ok(css.includes("prefers-reduced-motion"));
    const frames = [...css.matchAll(/@keyframes ([\\w-]+)/g)].map(match => match[1]);
    assert.deepEqual(frames.filter((name, i) => frames.indexOf(name) !== i), [], "Duplicate @keyframes names");
    const catalog = Object.keys(icons).filter(name => name !== "useIconState");
    assert.ok(catalog.length >= 16);
    for (const name of catalog) {
      const slug = name.toLowerCase();
      const entry = await import("modern-icon-react/icons/" + slug);
      assert.equal(entry[name], icons[name]);
      const selected = renderToStaticMarkup(createElement(entry[name], { active: true }));
      assert.ok(selected.includes("mi-liquid"), name + " needs a selectable fill");

      for (const variant of ["outline", "filled"]) {
        const url = import.meta.resolve("modern-icon-react/svg/" + variant + "/" + slug + ".svg");
        const svg = readFileSync(new URL(url), "utf8");
        assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"));
        const html = renderToStaticMarkup(createElement(icons[name], { title: name, variant, size: 32, state: "press" }));
        assert.ok(html.includes('width="32"') && html.includes('data-s="press"') && html.includes("<title>" + name + "</title>"));
        assert.equal(html.includes("<mask"), svg.includes("<mask"));
      }
    }
    console.log("Verified TypeScript, CSS, React rendering and SVGs for", catalog.length, "icons.");
  `);
  run(process.execPath, ["check.mjs"]);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
