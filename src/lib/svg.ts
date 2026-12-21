import { hasKnock, shapeAttributes, type IconDef, type Shape, type Variant } from "./icon-model.ts";

export type ExportOptions = {
  variant: Variant;
  color: string;
  strokeWidth: number;
  size?: number;
};

export function shapeToString(s: Shape, mode: Variant | "mask", sw: number, color: string): string {
  const attrs = shapeAttributes(s, mode, sw);
  if (!attrs) return "";

  const serialized = Object.entries(attrs)
    .map(([k, v]) => {
      const key = k === "strokeWidth" ? "stroke-width" : k;
      const value = v === "currentColor" ? color : v === "black" ? "#000" : v;
      return `${key}="${value}"`;
    })
    .join(" ");
  return `<${s.tag} ${serialized}/>`;
}

export function buildSvg(icon: IconDef, { variant, color, strokeWidth, size = 24 }: ExportOptions): string {
  const filled = variant === "filled";
  const parts = icon.parts.filter((p) => !p.fx);
  const knocks = filled && hasKnock(icon);

  const body = parts.flatMap((p) => p.shapes.map((s) => shapeToString(s, variant, strokeWidth, color))).join("");
  const mask = knocks
    ? `<defs><mask id="mi-cut-${icon.slug}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/>${parts
        .flatMap((p) => p.shapes.map((s) => shapeToString(s, "mask", strokeWidth, color)))
        .join("")}</mask></defs>`
    : "";

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    mask,
    knocks ? `<g mask="url(#mi-cut-${icon.slug})">${body}</g>` : body,
    `</svg>`,
  ].join("");
}
