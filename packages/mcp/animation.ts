import css from "../../src/components/motion.css";
import { motionStyle, DEFAULT_STROKE, type IconDef, type Motion } from "../../src/lib/icon-model";
import { shapeToString } from "../../src/lib/export";

const frames = new Map(Array.from(css.matchAll(/@keyframes\s+([\w-]+)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g),
  match => [match[1], match[0]]));

export function animation(icon: IconDef) {
  const names = new Set([icon.root, ...icon.parts].flatMap(part => part?.click?.match(/mi-[\w-]+/g) ?? []));
  return {
    root: icon.root ?? {}, parts: icon.parts, fill: icon.fill ?? { type: "liquid" },
    clickMs: icon.clickMs ?? 900,
    keyframes: [...names].map(name => frames.get(name)).join("\n"),
  };
}

// Script-free outline preview. Scope selectors so inline previews cannot style other SVGs.
export function preview(icon: IconDef, size: number) {
  const scope = ".mi-preview-" + icon.slug;
  function group(motion: Motion | undefined, body: string, fx = false) {
    const { transformOrigin, ...vars } = motionStyle(motion);
    const style = Object.entries(vars).map(([key, value]) => key + ":" + value).join(";");
    return `<g class="mi-preview-part" style="transform-origin:${transformOrigin};${style}${fx ? ";opacity:0" : ""}">${body}</g>`;
  }
  const parts = icon.parts.map(part => group(part, part.shapes.map(shape =>
    shapeToString(shape, "outline", DEFAULT_STROKE, "currentColor") ?? "").join(""), part.fx)).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${scope.slice(1)}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${DEFAULT_STROKE}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${icon.name}">
<style>
${animation(icon).keyframes}
@media (prefers-reduced-motion: no-preference) {
  ${scope} .mi-preview-part { transform-box:view-box; animation:var(--c); transition:transform 520ms cubic-bezier(.34,1.56,.64,1),opacity 300ms ease }
  ${scope}:hover .mi-preview-part { transform:var(--h) }
  ${scope}:active .mi-preview-part { animation:none; transform:var(--p); transition:transform 160ms cubic-bezier(.2,.8,.2,1) }
}
</style>
${group(icon.root, parts)}
</svg>`;
}
