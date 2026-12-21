import { DEFAULT_STROKE, type IconDef, type IconStatus } from "./icon-model.ts";
import { buildSvg, type ExportOptions } from "./svg.ts";
export { buildSvg, shapeToString } from "./svg.ts";

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSvg(svg: string, filename: string) {
  downloadBlob(new Blob([svg], { type: "image/svg+xml" }), filename);
}

export async function pngBlob(svg: string, size: number) {
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(img, 0, 0, size, size);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("PNG encoding failed");
  return blob;
}

export async function downloadPng(svg: string, size: number, filename: string) {
  downloadBlob(await pngBlob(svg, size), filename);
}

const camel = (attr: string) => attr.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

export function buildTsx(icon: IconDef, options: ExportOptions): string {
  const markup = buildSvg(icon, { ...options, size: 24 })
    .replace(/ xmlns="[^"]*"/, "")
    .replace(/ ([a-z]+(?:-[a-z]+)+)=/g, (_, attr: string) => ` ${camel(attr)}=`)
    .replace(' width="24" height="24"', " width={size} height={size}")
    .replace("<svg ", "<svg {...props} ")
    .replace(/></g, ">\n      <");
  return `import type { SVGProps } from "react";

export function ${icon.name}Icon({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    ${markup}
  );
}
`;
}

export type PreviewState = "default" | "active" | "disabled" | IconStatus;

export function buildReact(icon: IconDef, { variant, color, strokeWidth }: ExportOptions, state: PreviewState = "default"): string {
  const props = [`variant="${variant}"`, "size={24}"];
  if (strokeWidth !== DEFAULT_STROKE) props.push(`strokeWidth={${strokeWidth}}`);
  if (color !== "currentColor") props.push(`color="${color}"`);
  if (state === "active" || state === "disabled") props.push(state);
  else if (state !== "default") props.push(`status="${state}"`);
  return `import "modern-icon-react/styles.css";
import { ${icon.name} } from "modern-icon-react";

<${icon.name} ${props.join(" ")} />`;
}

export function buildPrompt(icon: IconDef, { variant, color, strokeWidth }: ExportOptions, origin: string): string {
  const style = [
    `${variant} variant`,
    color === "currentColor" ? "inheriting the text color" : `color ${color}`,
    `stroke width ${strokeWidth}`,
  ].join(", ");
  return `Add the Modern Icon "${icon.name}" (${icon.tags.join(", ")}) to this project: ${style}.
Use the package that matches the framework: <${icon.name} /> from modern-icon-react, modern-icon-vue or modern-icon-svelte, or <modern-icon name="${icon.slug}"> for plain HTML.
Follow the setup guide at ${origin}/ai.txt. Keep its hover, press and click animations. Bind active to the app’s selection. True keeps an outline filled and false keeps it outlined throughout the animation. The filled variant always stays filled. Give icon-only buttons an accessible label.`;
}
