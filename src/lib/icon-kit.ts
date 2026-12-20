import type { IconDef, Role, Shape } from "./icon-model.ts";

export const OUT = "cubic-bezier(.22,1,.36,1)";
export const SPRING = "cubic-bezier(.34,1.56,.64,1)";

export const path = (d: string, role: Role = "fill"): Shape => ({ tag: "path", attrs: { d }, role });
export const circle = (cx: number, cy: number, r: number, role: Role = "fill"): Shape => ({
  tag: "circle",
  attrs: { cx, cy, r },
  role,
});
export const cornerRadii = { small: 1.75, medium: 3, large: 5 } as const;
export const rect = (
  x: number, y: number, width: number, height: number,
  radius: keyof typeof cornerRadii, role: Role = "fill",
): Shape => ({
  tag: "rect",
  attrs: { x, y, width, height, rx: cornerRadii[radius] },
  role,
});
export const line = (x1: number, y1: number, x2: number, y2: number, role: Role = "stroke"): Shape => ({
  tag: "line",
  attrs: { x1, y1, x2, y2 },
  role,
});

export const round = (n: number) => Math.round(n * 100) / 100;

export function polar(deg: number, r: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${round(12 + Math.cos(a) * r)} ${round(12 + Math.sin(a) * r)}`;
}

export function radial(count: number, r1: number, r2: number): Shape[] {
  return Array.from({ length: count }, (_, i) => {
    const deg = (i / count) * 360;
    const [x1, y1] = polar(deg, r1).split(" ").map(Number);
    const [x2, y2] = polar(deg, r2).split(" ").map(Number);
    return line(x1, y1, x2, y2);
  });
}

// Eight trapezoid teeth joined by arcs; the round stroke join softens every corner.
export function gear(inner: number, outer: number) {
  let d = "";
  for (let i = 0; i < 8; i++) {
    const t = i * 45;
    d += i === 0 ? `M${polar(t - 16, inner)}` : `A${inner} ${inner} 0 0 1 ${polar(t - 16, inner)}`;
    d += `L${polar(t - 9, outer)}L${polar(t + 9, outer)}L${polar(t + 16, inner)}`;
  }
  return `${d}A${inner} ${inner} 0 0 1 ${polar(-16, inner)}Z`;
}

export const disc = () => circle(12, 12, 8.5);
export const tile = () => rect(3.5, 3.5, 17, 17, "large");
export const cut = (d: string) => path(d, "knock");
export const groove = (d: string) => path(d, "knockLine");
export const wheel = (x: number) => circle(x, 18.25, 1.75);

export function moving(id: string, shapes: Shape[], hover: string, animation: string,
  origin = "12px 12px"): IconDef["parts"][number] {
  return { id, shapes, origin, hover, click: `mi-${animation} 720ms ease-in-out` };
}

export function symbol(name: string, tags: string[], parts: IconDef["parts"], fill?: IconDef["fill"]): IconDef {
  return { slug: name.toLowerCase(), name, tags, root: { press: "scale(.88)" }, parts, fill };
}

export const bloom = { type: "bloom", cx: 12, cy: 12, r: 12 } as const;
export const sweep = { type: "sweep" } as const;

export const grow = (k: number) => `translate(12 12) scale(${k}) translate(-12 -12)`;
export const plate = (): Shape => ({ ...tile(), role: "plate" });

export const ink = (d: string) => path(d, "stroke");
export const dot = (x: number, y: number) => circle(x, y, 1, "knock");

// Open strokes have no interior. Keep their outline and animate the same paths
// as cut-outs in the existing rounded plate when selected or filled.
export function platedSymbol(name: string, tags: string[], parts: IconDef["parts"]): IconDef {
  const marks = parts.map(part => ({
    ...part,
    shapes: part.shapes.map((shape): Shape => ({
      ...shape,
      role: "knockLine",
      attrs: { ...shape.attrs, transform: grow(0.7) },
      bare: "scale(1)",
    })),
  }));
  return symbol(name, tags, [{ id: "plate", shapes: [plate()] }, ...marks], bloom);
}
