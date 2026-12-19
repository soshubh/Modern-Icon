import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const props = `export interface IconProps {
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  variant?: "outline" | "filled";
  delay?: string;
  state?: "idle" | "hover" | "press" | "click";
  active?: boolean;
}`;

export function buildAdapters(icons) {
  // Each archive can be installed independently, including before npm publication.
  for (const target of ["web", "vue", "svelte"]) {
    const dir = `packages/${target}/dist`;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const file of ["web.js", "web.d.ts"]) {
      copyFileSync("library/dist/" + file, dir + "/" + file);
    }
  }

  // `active` stays an attribute when false so the fill can drain instead of being removed.
  const vue = ['import "./web.js";', 'import { h } from "vue";', `
function icon(name) {
  return ({ strokeWidth, active, ...attrs }) =>
    h("modern-icon", {
      ...attrs,
      name,
      "stroke-width": strokeWidth ?? attrs["stroke-width"],
      active: active === undefined ? undefined : String(active),
    });
}`];
  const vueTypes = ['import type { FunctionalComponent, HTMLAttributes } from "vue";', props];
  const svelte = [];
  const svelteTypes = ['import type { Component } from "svelte";',
    'import type { HTMLAttributes } from "svelte/elements";', props];
  for (const { name, slug } of icons) {
    vue.push(`export const ${name} = /* @__PURE__ */ icon("${slug}");`);
    vueTypes.push(`export declare const ${name}: FunctionalComponent<IconProps & HTMLAttributes>;`);
    writeFileSync(`packages/svelte/dist/${name}.svelte`, `<script>
  import "./web.js";
  let { strokeWidth, active, ...attrs } = $props();
</script>

<modern-icon {...attrs} name="${slug}" stroke-width={strokeWidth ?? attrs["stroke-width"]} active={active === undefined ? undefined : String(active)}></modern-icon>
`);
    svelte.push(`export { default as ${name} } from "./${name}.svelte";`);
    svelteTypes.push(`export declare const ${name}: Component<IconProps & HTMLAttributes<HTMLElement>>;`);
  }
  for (const [target, js, types] of [["vue", vue, vueTypes], ["svelte", svelte, svelteTypes]]) {
    writeFileSync(`packages/${target}/dist/index.js`, js.join("\n") + "\n");
    writeFileSync(`packages/${target}/dist/index.d.ts`, types.join("\n") + "\n");
  }
}
