"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Hsva = { h: number; s: number; v: number; a: number };
type Format = "hexa" | "rgba" | "hsla";

const FORMATS: { id: Format; label: string }[] = [
  { id: "hexa", label: "HEXA" },
  { id: "rgba", label: "RGBA" },
  { id: "hsla", label: "HSLA" },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const round = (n: number, digits = 0) => Number(n.toFixed(digits));
const CHECKER = "repeating-conic-gradient(#3a3a40 0 25%, #222226 0 50%) 0 0 / 8px 8px";

function toRgb({ h, s, v }: Hsva) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  };
  return { r: f(5), g: f(3), b: f(1) };
}

function fromRgb(r: number, g: number, b: number, a = 1): Hsva {
  [r, g, b] = [r / 255, g / 255, b / 255];
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max === 0 ? 0 : d / max, v: max, a: clamp(a) };
}

function toHsl(c: Hsva) {
  const l = c.v * (1 - c.s / 2);
  const s = l === 0 || l === 1 ? 0 : (c.v - l) / Math.min(l, 1 - l);
  return { h: c.h, s, l };
}

const hex2 = (n: number) => n.toString(16).padStart(2, "0").toUpperCase();

function toHex(c: Hsva) {
  const { r, g, b } = toRgb(c);
  return `#${hex2(r)}${hex2(g)}${hex2(b)}${c.a < 1 ? hex2(Math.round(c.a * 255)) : ""}`;
}

function format(c: Hsva, f: Format) {
  if (f === "hexa") return toHex(c);
  if (f === "rgba") {
    const { r, g, b } = toRgb(c);
    return `rgba(${r}, ${g}, ${b}, ${round(c.a, 2)})`;
  }
  const { h, s, l } = toHsl(c);
  return `hsla(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%, ${round(c.a, 2)})`;
}

function parse(text: string): Hsva | null {
  const value = text.trim().toLowerCase();
  const hex = value.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (hex) {
    let digits = hex[1];
    if (digits.length <= 4) digits = [...digits].map((d) => d + d).join("");
    const [r, g, b, a = 255] = digits.match(/../g)!.map((p) => parseInt(p, 16));
    return fromRgb(r, g, b, a / 255);
  }
  const fn = value.match(/^(rgba?|hsla?)\(([^)]+)\)$/);
  if (!fn) return null;
  const parts = fn[2].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  const [x, y, z, a = 1] = parts;
  if (fn[1].startsWith("rgb")) return fromRgb(clamp(x, 0, 255), clamp(y, 0, 255), clamp(z, 0, 255), a);
  const s = clamp(y / 100);
  const l = clamp(z / 100);
  const v = l + s * Math.min(l, 1 - l);
  return { h: ((x % 360) + 360) % 360, s: v === 0 ? 0 : 2 * (1 - l / v), v, a: clamp(a) };
}

function useDrag(onMove: (x: number, y: number) => void) {
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      const el = event.currentTarget;
      el.setPointerCapture(event.pointerId);
      const move = (e: { clientX: number; clientY: number }) => {
        const box = el.getBoundingClientRect();
        onMove(clamp((e.clientX - box.left) / box.width), clamp((e.clientY - box.top) / box.height));
      };
      move(event);
      const up = () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
    },
  };
}

function Slider({ label, value, track, thumb, onChange }: {
  label: string;
  value: number;
  track: string;
  thumb: string;
  onChange: (v: number) => void;
}) {
  const drag = useDrag((x) => onChange(x));
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 0.1 : 0.01;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") onChange(clamp(value + step));
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") onChange(clamp(value - step));
    else return;
    event.preventDefault();
  };
  return (
    <div
      {...drag}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      onKeyDown={onKeyDown}
      className="relative h-3 cursor-pointer touch-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      style={{ background: track }}
    >
      <span
        className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
        style={{ left: `${value * 100}%`, background: thumb }}
      />
    </div>
  );
}

export function ColorPicker({ value, onChange, selected }: {
  value: string;
  onChange: (hex: string) => void;
  selected: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState<Hsva>(() => parse(value) ?? { h: 0, s: 1, v: 1, a: 1 });
  const [mode, setMode] = useState<Format>("hexa");
  const [draft, setDraft] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof globalThis.KeyboardEvent ? event.key === "Escape" : !root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const update = (next: Hsva) => {
    setColor(next);
    setDraft(null);
    onChange(toHex(next));
  };
  const area = useDrag((x, y) => update({ ...color, s: x, v: 1 - y }));
  const opaque = toHex({ ...color, a: 1 });
  const pure = toHex({ h: color.h, s: 1, v: 1, a: 1 });

  const commit = () => {
    const next = draft === null ? null : parse(draft);
    if (next) update(next);
    setDraft(null);
  };

  const onAreaKey = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 0.1 : 0.02;
    const moves: Record<string, Partial<Hsva>> = {
      ArrowLeft: { s: clamp(color.s - step) },
      ArrowRight: { s: clamp(color.s + step) },
      ArrowUp: { v: clamp(color.v + step) },
      ArrowDown: { v: clamp(color.v - step) },
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    update({ ...color, ...moves[event.key] });
  };

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label="Custom color"
        aria-expanded={open}
        aria-pressed={selected}
        onClick={() => {
          if (!open) {
            const current = parse(value);
            if (current) setColor(current);
            setDraft(null);
          }
          setOpen(!open);
        }}
        className={`size-6 cursor-pointer rounded-full inset-ring inset-ring-line-strong transition-transform hover:scale-110 ${
          selected ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""
        }`}
        style={{
          background: selected
            ? `linear-gradient(${value}, ${value}), ${CHECKER}`
            : "conic-gradient(#f43f5e, #f59e0b, #c8f560, #22d3ee, #3b82f6, #a855f7, #f43f5e)",
        }}
      />
      {open && (
        <div role="dialog" aria-label="Color picker" className="absolute right-0 top-full z-20 mt-3 w-64 space-y-3 rounded-2xl border border-line-strong bg-surface p-3 shadow-2xl shadow-black/60">
          <div
            {...area}
            role="slider"
            tabIndex={0}
            aria-label="Saturation and brightness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(color.s * 100)}
            aria-valuetext={`Saturation ${Math.round(color.s * 100)}%, brightness ${Math.round(color.v * 100)}%`}
            onKeyDown={onAreaKey}
            className="relative h-36 cursor-crosshair touch-none rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pure})` }}
          >
            <span
              className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
              style={{ left: `${color.s * 100}%`, top: `${(1 - color.v) * 100}%`, background: opaque }}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="size-9 shrink-0 rounded-full inset-ring inset-ring-line-strong" style={{ background: `linear-gradient(${toHex(color)}, ${toHex(color)}), ${CHECKER}` }} />
            <div className="flex-1 space-y-2.5">
              <Slider
                label="Hue"
                value={color.h / 360}
                track="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
                thumb={pure}
                onChange={(h) => update({ ...color, h: h * 360 })}
              />
              <Slider
                label="Opacity"
                value={color.a}
                track={`linear-gradient(to right, transparent, ${opaque}), ${CHECKER}`}
                thumb={opaque}
                onChange={(a) => update({ ...color, a })}
              />
            </div>
          </div>
          <input
            aria-label={`Color in ${mode.toUpperCase()}`}
            spellCheck={false}
            value={draft ?? format(color, mode)}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => event.key === "Enter" && commit()}
            className="w-full rounded-xl border border-line-strong bg-background px-3 py-2 font-mono text-[13px] outline-none focus:border-accent"
          />
          <div className="grid grid-cols-3 gap-1.5">
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={mode === f.id}
                onClick={() => {
                  setMode(f.id);
                  setDraft(null);
                }}
                className={`cursor-pointer rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  mode === f.id ? "bg-foreground text-background" : "bg-surface-2 text-muted hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
