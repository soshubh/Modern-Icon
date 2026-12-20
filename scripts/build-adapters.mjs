import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const props = `export interface IconProps {
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  variant?: "outline" | "filled";
  delay?: string;
  state?: "idle" | "hover" | "press" | "click";
  active?: boolean;
  disabled?: boolean;
  status?: "loading" | "success" | "error";
}`;

export function buildAdapters(icons) {
  // Each archive can be installed independently, including before npm publication.
  for (const target of ["web", "vue", "svelte"]) {
    const dir = `packages/${target}/dist`;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    copyFileSync("library/dist/runtime.js", dir + "/runtime.js");
    mkdirSync(`${dir}/icons/data`, { recursive: true });
    for (const icon of icons) writeFileSync(`${dir}/icons/data/${icon.slug}.js`, `export default ${JSON.stringify(icon)};\n`);
  }
  copyFileSync("library/dist/web.js", "packages/web/dist/web.js");
  copyFileSync("library/dist/web.d.ts", "packages/web/dist/web.d.ts");
  for (const { slug } of icons) {
    writeFileSync(`packages/web/dist/icons/${slug}.js`, `import { registerIcon } from "../runtime.js";\nimport data from "./data/${slug}.js";\nregisterIcon(data);\n`);
  }

  // `active` stays an attribute when false so the fill can drain instead of being removed.
  const vueIndex = [];
  const vueTypes = ['import type { FunctionalComponent, HTMLAttributes } from "vue";', props];
  const svelte = [];
  const svelteTypes = ['import type { Component } from "svelte";',
    'import type { HTMLAttributes } from "svelte/elements";', props];
  for (const { name, slug } of icons) {
    writeFileSync(`packages/vue/dist/${name}.js`, `import { h } from "vue";\nimport { registerIcon } from "./runtime.js";\nimport data from "./icons/data/${slug}.js";\nregisterIcon(data);\nexport const ${name} = ({ strokeWidth, active, ...attrs }) => h("modern-icon", { ...attrs, name: "${slug}", "stroke-width": strokeWidth ?? attrs["stroke-width"], active: active === undefined ? undefined : String(active) });\n`);
    vueIndex.push(`export { ${name} } from "./${name}.js";`);
    vueTypes.push(`export declare const ${name}: FunctionalComponent<IconProps & HTMLAttributes>;`);
    writeFileSync(`packages/svelte/dist/${name}.svelte`, `<script>
  import { registerIcon } from "./runtime.js";
  import data from "./icons/data/${slug}.js";
  registerIcon(data);
  let { strokeWidth, active, ...attrs } = $props();
</script>

<modern-icon {...attrs} name="${slug}" stroke-width={strokeWidth ?? attrs["stroke-width"]} active={active === undefined ? undefined : String(active)}></modern-icon>
`);
    svelte.push(`export { default as ${name} } from "./${name}.svelte";`);
    svelteTypes.push(`export declare const ${name}: Component<IconProps & HTMLAttributes<HTMLElement>>;`);
  }
  writeFileSync("packages/vue/dist/index.js", vueIndex.join("\n") + "\n");
  writeFileSync("packages/vue/dist/index.d.ts", vueTypes.join("\n") + "\n");
  writeFileSync("packages/svelte/dist/index.js", svelte.join("\n") + "\n");
  writeFileSync("packages/svelte/dist/index.d.ts", svelteTypes.join("\n") + "\n");
}
