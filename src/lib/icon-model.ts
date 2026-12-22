export const DEFAULT_STROKE = 1.25;

export type IconState = "idle" | "hover" | "press" | "click";
export type IconStatus = "loading" | "success" | "error";
export type Variant = "outline" | "filled";

/**
 * fill      – stroked in outline, solid in filled, receives the liquid fill
 * stroke    – always a stroke (rays, handles, shackles)
 * knock     – solid dot in outline, punched out of the filled variant
 * knockLine – stroke in outline, punched out of the filled variant
 */
export type Role = "fill" | "stroke" | "knock" | "knockLine" | "plate";

export type Shape = {
  tag: "path" | "circle" | "rect" | "line";
  attrs: Record<string, string | number>;
  role: Role;
  swMul?: number;
  /** Transform used in outline, where the mark stands without its plate. */
  bare?: string;
  /** Renders in one variant only; masks count as filled. */
  only?: Variant;
};

export type Motion = {
  origin?: string;
  hover?: string;
  press?: string;
  click?: string;
};

export type Part = Motion & {
  id: string;
  shapes: Shape[];
  /** Effect-only layer: hidden at rest and excluded from exports. */
  fx?: boolean;
};

/** How the solid colour enters the shape when the icon becomes active. */
export type Fill =
  | { type: "liquid"; from?: "top" | "bottom" }
  | { type: "bloom"; cx: number; cy: number; r: number }
  | { type: "sweep" };

export type IconDef = {
  slug: string;
  name: string;
  tags: string[];
  root?: Motion;
  parts: Part[];
  fill?: Fill;
  clickMs?: number;
};

export const isKnock = (s: Shape) => s.role === "knock" || s.role === "knockLine";
export const hasKnock = (icon: IconDef) => icon.parts.some((p) => p.shapes.some(isKnock));
export const fillShapes = (part: Part) => (part.fx ? [] : part.shapes.filter((s) => s.role === "fill" || s.role === "plate"));

export function motionStyle(m?: Motion) {
  return {
    transformOrigin: m?.origin ?? "12px 12px",
    "--h": m?.hover ?? "none",
    "--p": m?.press ?? m?.hover ?? "none",
    "--c": m?.click ?? "none",
  };
}

export function liquidShape(fill: Fill = { type: "liquid" }): {
  tag: "circle" | "rect";
  attrs: Record<string, number>;
  style: Record<string, string>;
  skew: boolean;
} {
  switch (fill.type) {
    case "bloom":
      return {
        tag: "circle" as const,
        attrs: { cx: fill.cx, cy: fill.cy, r: fill.r },
        style: { transformBox: "fill-box", transformOrigin: "center", "--mi-enter": "400ms cubic-bezier(.2,1.45,.45,1)", "--off": "scale(0)" },
        skew: false,
      };
    case "sweep":
      return {
        tag: "rect" as const,
        attrs: { x: 2, y: 0, width: 28, height: 24 },
        style: { transformBox: "fill-box", transformOrigin: "center", "--mi-enter": "360ms cubic-bezier(.42,0,.18,1)", "--off": "translateX(-30px)" },
        skew: true,
      };
    default:
      return {
        tag: "rect" as const,
        attrs: { x: 0, y: 3, width: 24, height: 18 },
        style: {
          transformBox: "fill-box",
          transformOrigin: fill.from === "top" ? "50% 0%" : "50% 100%",
          "--mi-enter": fill.from === "top" ? "430ms cubic-bezier(.32,0,.24,1)" : "510ms cubic-bezier(.34,1.4,.64,1)",
          "--off": "scaleY(0)",
        },
        skew: false,
      };
  }
}

/** Keep each clip attached to its moving part, even when tiles enter separately. */
export function selectionLayers(icon: IconDef) {
  const fill = liquidShape(icon.fill);
  const separate = ["grid", "users", "userplus", "server", "qrcode"].includes(icon.slug);
  const layers = icon.parts.flatMap(part => {
    const shapes = fillShapes(part);
    if (!shapes.length) return [];
    return (separate ? shapes.map(shape => [shape]) : [shapes]).map((group, i) => ({
      part, shapes: group, id: part.id + "-" + i,
    }));
  });
  return layers.map((layer, index) => {
    // Let the body lead upward into the head.
    const step = ["user", "users", "userplus"].includes(icon.slug) ? layers.length - 1 - index : index;
    const shape = layer.shapes[0];
    // Each grid tile blooms from its own centre, rather than the gap between tiles.
    const level = icon.slug === "grid" && shape.tag === "rect"
      ? liquidShape({ type: "bloom", cx: Number(shape.attrs.x) + 3, cy: Number(shape.attrs.y) + 3, r: 5 })
      : fill;
    return {
      ...layer,
      fill: {
        ...level,
        style: {
          ...level.style,
          "--mi-step": String(Math.min(step, 3)),
          "--mi-reverse": String(Math.min(layers.length - 1 - step, 3)),
        },
      },
    };
  });
}

const cssTransform = (t: string) => t.replace(/translate\(([-\d.]+) ([-\d.]+)\)/g, "translate($1px, $2px)");

/** Lets a bare outline mark shrink into its cut-out when the plate fills. */
export function bareStyle(s: Shape): Record<string, string> | undefined {
  if (!s.bare) return undefined;
  const mark = s.attrs.transform;
  return { "--bare": cssTransform(s.bare), "--mark": mark ? cssTransform(String(mark)) : "none" };
}

export function shapeAttributes(s: Shape, mode: Variant | "mask", sw: number) {
  if (s.only && s.only !== (mode === "mask" ? "filled" : mode)) return null;
  const attrs: Record<string, string | number> = { ...s.attrs };
  if (mode === "mask") {
    if (!isKnock(s)) return null;
    attrs.fill = s.role === "knock" ? "black" : "none";
    attrs.stroke = s.role === "knock" ? "none" : "black";
  } else if (mode === "filled") {
    if (isKnock(s)) return null;
    if (s.role === "fill" || s.role === "plate") attrs.fill = "currentColor";
  } else if (s.role === "plate") {
    return null;
  } else if (s.role === "knock") {
    attrs.fill = "currentColor";
    attrs.stroke = "none";
  }
  if (mode === "outline" && s.bare) attrs.transform = s.bare;
  if (s.swMul) attrs.strokeWidth = sw * s.swMul;
  return attrs;
}
