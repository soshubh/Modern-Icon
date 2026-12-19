import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build } from "esbuild";
import { chromium } from "playwright-core";
import { compile } from "svelte/compiler";

const cwd = mkdtempSync(join(tmpdir(), "modern-packages-"));
const run = (cmd, args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
const archives = ["web", "vue", "svelte"].map(target => {
  const { name, version } = JSON.parse(readFileSync(`packages/${target}/package.json`));
  return resolve(`${name}-${version}.tgz`);
});
const examples = {
  web: `import "modern-icon";
    document.body.innerHTML = '<button><modern-icon name="heart" size="32" stroke-width="2" variant="filled"></modern-icon></button>';`,
  vue: `import { createApp, h } from "vue";
    import { Heart } from "modern-icon-vue";
    createApp({ render: () => h("button", [h(Heart, { size: 32, strokeWidth: 2, variant: "filled" })]) }).mount("#app");`,
  svelte: `import { mount } from "svelte";
    import Example from "./Example.svelte";
    mount(Example, {target: document.querySelector("#app")});`,
};
let browser;
try {
  writeFileSync(join(cwd, "package.json"), '{"private":true,"type":"module"}');
  run("npm", ["install", "--offline", "--legacy-peer-deps", "--ignore-scripts", "--no-audit", "--no-fund", ...archives]);
  run(process.execPath, ["--input-type=module", "-e", 'import "modern-icon";']);
  for (const peer of ["vue", "svelte"]) {
    symlinkSync(resolve("node_modules", peer), join(cwd, "node_modules", peer), "junction");
  }
  writeFileSync(join(cwd, "Example.svelte"), `<script>
    import { Heart } from "modern-icon-svelte";
  </script>
  <button><Heart size={32} strokeWidth={2} variant="filled" /></button>`);
  writeFileSync(join(cwd, "example.ts"), `
    import "modern-icon";
    import { Heart as VueHeart, type IconProps } from "modern-icon-vue";
    import { Heart as SvelteHeart } from "modern-icon-svelte";
    const props: IconProps = { variant: "filled", size: 32 };
    // @ts-expect-error invalid variant
    const bad: IconProps = { variant: "solid" };
  `);
  run(process.execPath, [resolve("node_modules/typescript/bin/tsc"), "--strict", "--noEmit", "--module", "ESNext", "--moduleResolution", "bundler", "--target", "ES2022", "example.ts"]);
  browser = await chromium.launch({ channel: "chrome" });
  for (const [target, contents] of Object.entries(examples)) {
    const result = await build({
      stdin: { contents, resolveDir: cwd }, bundle: true, write: false, conditions: ["browser", "svelte"],
      define: { "process.env.NODE_ENV": '"production"' },
      plugins: [{
        name: "svelte",
        setup(builder) {
          builder.onLoad({ filter: /\.svelte$/ }, ({path}) => ({
            contents: compile(readFileSync(path, "utf8"), { filename: path }).js.code,
          }));
        },
      }],
    });
    const page = await browser.newPage();
    page.setDefaultTimeout(4000);
    await page.setContent('<main id="app"></main>');
    await page.addScriptTag({ content: result.outputFiles[0].text });
    const svg = page.locator("modern-icon svg");
    assert.equal(await svg.getAttribute("width"), "32");
    assert.equal(await svg.getAttribute("stroke-width"), "2");
    assert.equal(await svg.locator("path").first().getAttribute("fill"), "currentColor");
    await page.locator("button").click();
    assert.equal(await svg.getAttribute("data-s"), "click");
    assert.equal(await svg.locator("g").first().evaluate(node => getComputedStyle(node).animationName), "mi-beat");
    // Automatic motion must preserve the app's selection through click → idle.
    await page.mouse.move(0, 0);
    const icon = page.locator("modern-icon");
    await icon.evaluate(el => {
      el.setAttribute("variant", "outline");
      el.setAttribute("active", "true");
    });
    await page.locator("button").focus();
    for (const active of ["true", "false"]) {
      await icon.evaluate((el, value) => el.setAttribute("active", value), active);
      await page.keyboard.down("Space");
      assert.equal(await svg.getAttribute("data-active"), active, target + " press");
      await page.keyboard.up("Space");
      assert.equal(await svg.getAttribute("data-s"), "click");
      assert.equal(await svg.getAttribute("data-active"), active, target + " click");
      await icon.locator('svg[data-s="idle"]').waitFor();
      assert.equal(await svg.getAttribute("data-active"), active, target + " idle");
    }
    await page.close();
    console.log(target, "rendered and animated from the installed archive");
  }
} finally {
  await browser?.close();
  rmSync(cwd, { recursive: true, force: true });
}
