"use client";

import { useState } from "react";
import type { IconDef, Variant } from "@/lib/icons";
import { buildPrompt, buildReact, buildSvg, buildTsx, downloadBlob, downloadSvg, pngBlob, type PreviewState } from "@/lib/export";
import { siteOrigin } from "@/lib/site";

type Mode = "copy" | "download";
type Format = "svg" | "prompt" | "tsx" | "react" | "png";

const FORMATS: Record<Mode, { id: Format; label: string }[]> = {
  copy: [
    { id: "svg", label: "SVG" },
    { id: "prompt", label: "Prompt" },
    { id: "tsx", label: "TSX" },
    { id: "react", label: "React" },
    { id: "png", label: "PNG" },
  ],
  download: [
    { id: "svg", label: "SVG" },
    { id: "tsx", label: "TSX" },
    { id: "png", label: "PNG" },
  ],
};

const PNG_BASE = 64;

export function Select<T extends string>({ label, value, options, onChange, fit = false }: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
  /** Size to the longest option instead of filling the row. */
  fit?: boolean;
}) {
  return (
    <label className={`relative flex items-center ${fit ? "flex-none" : "min-w-0 flex-1"}`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent py-2.5 pl-3.5 pr-6 text-[13px] font-medium outline-none focus-visible:text-accent"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-2 text-muted">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}

export function ExportControls({ icon, variant, color, strokeWidth, state }: {
  icon: IconDef;
  variant: Variant;
  color: string;
  strokeWidth: number;
  state: PreviewState;
}) {
  const [mode, setMode] = useState<Mode>("copy");
  const [format, setFormat] = useState<Format>("svg");
  const [scale, setScale] = useState(4);
  const [status, setStatus] = useState<string | null>(null);

  const options = { variant, color, strokeWidth };
  const file = `${icon.slug}-${variant}`;
  const pngSize = PNG_BASE * scale;
  const png = () => pngBlob(buildSvg(icon, { ...options, size: pngSize }), pngSize);

  const changeMode = (next: Mode) => {
    setMode(next);
    if (!FORMATS[next].some((f) => f.id === format)) setFormat("svg");
  };

  const flash = (message: string) => {
    setStatus(message);
    setTimeout(() => setStatus(null), 1600);
  };

  const run = async () => {
    try {
      if (mode === "download") {
        if (format === "svg") downloadSvg(buildSvg(icon, options), `${file}.svg`);
        else if (format === "tsx") downloadBlob(new Blob([buildTsx(icon, options)], { type: "text/plain" }), `${icon.name}Icon.tsx`);
        else downloadBlob(await png(), `${file}-${pngSize}.png`);
        flash("Saved");
        return;
      }
      if (format === "png") {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": png() })]);
      } else {
        const text = {
          svg: () => buildSvg(icon, options),
          prompt: () => buildPrompt(icon, options, siteOrigin(location.origin)),
          tsx: () => buildTsx(icon, options),
          react: () => buildReact(icon, options, state),
        }[format]();
        await navigator.clipboard.writeText(text);
      }
      flash("Copied");
    } catch {
      flash("Failed");
    }
  };

  return (
    <div className="mt-6 space-y-3">
      {format === "png" && (
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-muted">Resolution</span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted">{pngSize} × {pngSize}px</span>
            <label className="flex w-16 items-center rounded-full bg-surface pr-3 focus-within:ring-1 focus-within:ring-line-strong">
              <span className="sr-only">Resolution multiplier, {pngSize} pixels</span>
              <input
                type="number"
                min={1}
                max={16}
                value={scale}
                onChange={(event) => setScale(Math.min(16, Math.max(1, Math.round(Number(event.target.value)) || 1)))}
                className="w-full min-w-0 bg-transparent py-1.5 pl-3.5 text-sm font-medium outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span aria-hidden className="text-xs text-muted">@</span>
            </label>
          </div>
        </div>
      )}
      <span className="block text-sm text-muted">Export</span>
      <div className="flex items-stretch gap-2">
        <div className="flex min-w-0 flex-1 divide-x divide-line-strong rounded-full bg-surface focus-within:ring-1 focus-within:ring-line-strong">
          <Select
            label="Export action"
            value={mode}
            onChange={changeMode}
            options={[{ id: "copy", label: "Copy as" }, { id: "download", label: "Download as" }]}
          />
          <Select label="Export format" value={format} onChange={setFormat} options={FORMATS[mode]} fit />
        </div>
        <button
          type="button"
          onClick={run}
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <span aria-live="polite">{status ?? (mode === "copy" ? "Copy" : "Download")}</span>
          <svg aria-hidden viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            {mode === "copy"
              ? <path d="M9 9h9a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 18 21H9a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 9 9ZM4.5 15V5A1.5 1.5 0 0 1 6 3.5h10" />
              : <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
